function Kd_(e) {
  const t = TZ(98),
    {
      environment: n,
      showLabel: i,
      dialogOpen: r,
      menuItems: s,
      onAuthenticate: o,
      onCancelAuth: a,
      onLogout: c,
      onShowOutput: l,
      onRetry: u,
      onRemove: h,
      onRename: p
    } = e,
    [g, f] = cNe(!1),
    [v, b] = cNe("view"),
    [y, w] = cNe(n.accountKey ?? "");
  let E, x;
  t[0] !== r ? (E = () => {
    r || b("view");
  }, x = [r], t[0] = r, t[1] = E, t[2] = x) : (E = t[1], x = t[2]), Aqt(E, x);
  let A;
  t[3] !== g ? (A = (de, pe) => {
    g || (f(!0), Promise.resolve(de()).then(pe).catch(Xd_).finally(() => f(!1)));
  }, t[3] = g, t[4] = A) : A = t[4];
  const M = A,
    D = n.canRemove === !0 && h !== void 0,
    L = p !== void 0 && (n.canRename === !0 || n.canRename !== !1 && n.kind === "cloud" && n.canRemove === !0);
  let O;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (O = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1a02dak cursor-ui-17wnvr4 cursor-ui-euugli"
  }, t[5] = O) : O = t[5];
  const F = O,
    H = n.label;
  if (v === "rename") {
    let de;
    t[6] !== y || t[7] !== n || t[8] !== p || t[9] !== M ? (de = () => {
      const Be = y.trim().toLowerCase(),
        dt = (n.accountKey ?? "").trim().toLowerCase();
      if (Be === "" || Be === dt || oHs(Be)) {
        b("view");
        return;
      }
      M(() => p?.(n, Be), () => b("view"));
    }, t[6] = y, t[7] = n, t[8] = p, t[9] = M, t[10] = de) : de = t[10];
    const pe = de,
      fe = F.className,
      me = F.style;
    let Ce;
    t[11] !== y ? (Ce = S_h(y), t[11] = y, t[12] = Ce) : Ce = t[12];
    let ye;
    t[13] !== Ce ? (ye = {
      width: Ce,
      minWidth: "8ch",
      maxWidth: "100%"
    }, t[13] = Ce, t[14] = ye) : ye = t[14];
    const ke = `Rename ${H} account`;
    let Re;
    t[15] === Symbol.for("react.memo_cache_sentinel") ? (Re = Be => w(Be.target.value), t[15] = Re) : Re = t[15];
    let Ne;
    t[16] !== pe ? (Ne = Be => {
      Be.key === "Enter" && (Be.preventDefault(), pe()), Be.key === "Escape" && (Be.preventDefault(), Be.stopPropagation(), b("view"));
    }, t[16] = pe, t[17] = Ne) : Ne = t[17];
    let Ke;
    t[18] !== y || t[19] !== ke || t[20] !== Ne ? (Ke = Qc(tte, {
      size: "md",
      autoFocus: !0,
      "aria-label": ke,
      value: y,
      onChange: Re,
      onKeyDown: Ne
    }), t[18] = y, t[19] = ke, t[20] = Ne, t[21] = Ke) : Ke = t[21];
    let qe;
    t[22] !== Ke || t[23] !== ye ? (qe = Qc("div", {
      style: ye,
      children: Ke
    }), t[22] = Ke, t[23] = ye, t[24] = qe) : qe = t[24];
    let je;
    t[25] !== g || t[26] !== pe ? (je = Qc(Sr, {
      variant: "text",
      tone: "accent",
      size: "sm",
      frame: "content",
      disabled: g,
      onClick: pe,
      children: "Save"
    }), t[25] = g, t[26] = pe, t[27] = je) : je = t[27];
    let it;
    t[28] === Symbol.for("react.memo_cache_sentinel") ? (it = () => b("view"), t[28] = it) : it = t[28];
    let Ge;
    t[29] !== g ? (Ge = Qc(Sr, {
      variant: "text",
      size: "sm",
      frame: "content",
      disabled: g,
      onClick: it,
      children: "Cancel"
    }), t[29] = g, t[30] = Ge) : Ge = t[30];
    let Xe;
    return t[31] !== qe || t[32] !== je || t[33] !== Ge ? (Xe = K_("div", {
      className: fe,
      style: me,
      "data-testid": "mcp-environment-status",
      children: [qe, je, Ge]
    }), t[31] = qe, t[32] = je, t[33] = Ge, t[34] = Xe) : Xe = t[34], Xe;
  }
  if (v === "confirmRemove") {
    let de;
    t[35] !== H ? (de = K_($s, {
      size: "xs",
      color: "tertiary",
      truncate: !0,
      children: ["Remove ", H, "?"]
    }), t[35] = H, t[36] = de) : de = t[36];
    const pe = `Confirm removing ${H} account`;
    let fe;
    t[37] !== n || t[38] !== h || t[39] !== M ? (fe = () => M(() => h?.(n), () => b("view")), t[37] = n, t[38] = h, t[39] = M, t[40] = fe) : fe = t[40];
    let me;
    t[41] !== g || t[42] !== pe || t[43] !== fe ? (me = Qc(Sr, {
      variant: "text",
      tone: "danger",
      size: "sm",
      frame: "content",
      disabled: g,
      "aria-busy": g,
      "aria-label": pe,
      onClick: fe,
      children: "Remove"
    }), t[41] = g, t[42] = pe, t[43] = fe, t[44] = me) : me = t[44];
    let Ce;
    t[45] === Symbol.for("react.memo_cache_sentinel") ? (Ce = () => b("view"), t[45] = Ce) : Ce = t[45];
    let ye;
    t[46] !== g ? (ye = Qc(Sr, {
      variant: "text",
      size: "sm",
      frame: "content",
      disabled: g,
      onClick: Ce,
      children: "Cancel"
    }), t[46] = g, t[47] = ye) : ye = t[47];
    let ke;
    return t[48] !== ye || t[49] !== de || t[50] !== me ? (ke = K_("div", {
      className: F.className,
      style: F.style,
      "data-testid": "mcp-environment-status",
      children: [de, me, ye]
    }), t[48] = ye, t[49] = de, t[50] = me, t[51] = ke) : ke = t[51], ke;
  }
  let B;
  t[52] !== L || t[53] !== n.accountKey ? (B = L ? [{
    id: "rename",
    label: "Rename",
    onSelect: () => {
      w(n.accountKey ?? ""), b("rename");
    }
  }] : [], t[52] = L, t[53] = n.accountKey, t[54] = B) : B = t[54];
  let G;
  t[55] !== D ? (G = D ? [{
    id: "remove",
    label: "Remove",
    onSelect: () => b("confirmRemove")
  }] : [], t[55] = D, t[56] = G) : G = t[56];
  let j;
  t[57] !== s || t[58] !== B || t[59] !== G ? (j = [...B, ...G, ...s], t[57] = s, t[58] = B, t[59] = G, t[60] = j) : j = t[60];
  const q = j,
    z = n.connectProgressLabel !== void 0;
  let Y;
  e: {
    if (n.canReopenAuth === !0 && o !== void 0) {
      let de;
      t[61] !== n || t[62] !== o || t[63] !== M ? (de = {
        label: "Reopen",
        onClick: () => M(() => o(n))
      }, t[61] = n, t[62] = o, t[63] = M, t[64] = de) : de = t[64], Y = de;
      break e;
    }
    if (z) {
      let de;
      t[65] !== n || t[66] !== a ? (de = a === void 0 ? void 0 : {
        label: "Cancel",
        onClick: () => a(n)
      }, t[65] = n, t[66] = a, t[67] = de) : de = t[67], Y = de;
      break e;
    }
    if (n.statusType === "error" && n.canRetry === !0 && u !== void 0) {
      let de;
      t[68] !== n || t[69] !== u ? (de = {
        label: "Retry",
        onClick: () => u(n)
      }, t[68] = n, t[69] = u, t[70] = de) : de = t[70], Y = de;
      break e;
    }
    if (n.statusType === "error" && l !== void 0) {
      let de;
      t[71] !== l ? (de = {
        label: "Show Output",
        onClick: l
      }, t[71] = l, t[72] = de) : de = t[72], Y = de;
      break e;
    }
    if (n.canAuthenticate && o !== void 0) {
      let de;
      t[73] !== n || t[74] !== o || t[75] !== M ? (de = {
        label: "Sign in",
        onClick: () => M(() => o(n))
      }, t[73] = n, t[74] = o, t[75] = M, t[76] = de) : de = t[76], Y = de;
      break e;
    }
    if (n.canLogout && n.statusType !== "needsAuth" && c !== void 0) {
      let de;
      t[77] !== n || t[78] !== c || t[79] !== M ? (de = {
        label: "Sign out",
        onClick: () => M(() => c(n))
      }, t[77] = n, t[78] = c, t[79] = M, t[80] = de) : de = t[80], Y = de;
      break e;
    }
    Y = void 0;
  }
  const Z = Y,
    X = z ? n.connectProgressLabel : n.statusLabel,
    K = i ? `${H} \xB7 ${X}` : X,
    Q = n.statusType === "error" && n.errorDetail !== void 0 ? n.errorDetail : "",
    te = Q !== "" ? `${K} \xB7 ${Q}` : K;
  let ee;
  t[81] !== te ? (ee = Qc($s, {
    size: "xs",
    color: "tertiary",
    truncate: !0,
    children: te
  }), t[81] = te, t[82] = ee) : ee = t[82];
  const ne = ee;
  let oe;
  t[83] !== Q || t[84] !== ne ? (oe = Q !== "" ? Qc(Zh, {
    content: Q,
    placement: "top",
    children: ne
  }) : ne, t[83] = Q, t[84] = ne, t[85] = oe) : oe = t[85];
  let ce;
  t[86] !== Z || t[87] !== n.label || t[88] !== g ? (ce = Z !== void 0 ? K_(n5n, {
    children: [Qc($s, {
      size: "xs",
      color: "tertiary",
      "aria-hidden": !0,
      children: "\xB7"
    }), Qc(Sr, {
      variant: "text",
      tone: "accent",
      size: "sm",
      frame: "content",
      disabled: g,
      "aria-busy": g,
      "aria-label": `${Z.label} (${n.label})`,
      onClick: Z.onClick,
      children: Z.label
    })]
  }) : null, t[86] = Z, t[87] = n.label, t[88] = g, t[89] = ce) : ce = t[89];
  let le;
  t[90] !== q || t[91] !== H || t[92] !== g ? (le = q.length > 0 ? K_(Pi, {
    returnFocusOnSelect: !1,
    children: [Qc(Pi.Trigger, {
      children: Qc(Sr, {
        variant: "ghost",
        size: "sm",
        frame: "content",
        disabled: g,
        "aria-label": `More actions for ${H}`,
        children: Qc(RX, {
          name: "ellipsis",
          "aria-hidden": !0
        })
      })
    }), Qc(Pi.Content, {
      "aria-label": `${H} actions`,
      width: 180,
      children: q.map(Yd_)
    })]
  }) : null, t[90] = q, t[91] = H, t[92] = g, t[93] = le) : le = t[93];
  let ue;
  return t[94] !== oe || t[95] !== ce || t[96] !== le ? (ue = K_("div", {
    className: F.className,
    style: F.style,
    "data-testid": "mcp-environment-status",
    children: [oe, ce, le]
  }), t[94] = oe, t[95] = ce, t[96] = le, t[97] = ue) : ue = t[97], ue;
}
function Yd_(e) {
  return Qc(Pi.Item, {
    onSelect: e.onSelect,
    children: e.label
  }, e.id);
}
function Xd_() {}
function Zd_(e) {
  const t = TZ(12),
    {
      server: n,
      onMoveToAccount: i
    } = e,
    [r, s] = cNe(!1);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[0] = o) : o = t[0];
  const a = o;
  let c;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, t[1] = c) : c = t[1];
  const l = c;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-uk3077 cursor-ui-137clkk cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, t[3] = p) : p = t[3];
  const g = p;
  let f;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = Qc("div", {
    className: l.className,
    style: l.style,
    children: Qc(ki, {
      name: "cloud",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), t[4] = f) : f = t[4];
  let v;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (v = K_("div", {
    className: h.className,
    style: h.style,
    children: [Qc($s, {
      size: "sm",
      weight: "medium",
      truncate: !0,
      children: "Run it from your Cursor account"
    }), Qc($s, {
      size: "xs",
      color: "tertiary",
      children: "It moves to Cursor's servers and leaves this computer's mcp.json."
    })]
  }), t[5] = v) : v = t[5];
  let b;
  t[6] !== i || t[7] !== n ? (b = () => {
    s(!0), Promise.resolve(i(n)).finally(() => s(!1));
  }, t[6] = i, t[7] = n, t[8] = b) : b = t[8];
  let y;
  return t[9] !== r || t[10] !== b ? (y = K_("div", {
    className: a.className,
    style: a.style,
    children: [f, v, Qc("div", {
      className: g.className,
      style: g.style,
      children: Qc(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: r,
        "aria-busy": r,
        onClick: b,
        children: "Move to my Cursor account"
      })
    })]
  }), t[9] = r, t[10] = b, t[11] = y) : y = t[11], y;
}
function w_h(e) {
  const t = TZ(34),
    {
      dialogOpen: n,
      onAdd: i,
      openedFromMenu: r,
      onClose: s
    } = e,
    [o, a] = cNe(r === !0 ? "" : null);
  let c;
  t[0] !== s ? (c = G => {
    a(G), G === null && s?.();
  }, t[0] = s, t[1] = c) : c = t[1];
  const l = c;
  let u, h;
  t[2] !== n ? (u = () => {
    n || a(null);
  }, h = [n], t[2] = n, t[3] = u, t[4] = h) : (u = t[3], h = t[4]), Aqt(u, h);
  const p = o ?? "";
  let g;
  t[5] !== p ? (g = p.trim(), t[5] = p, t[6] = g) : g = t[6];
  const f = g;
  let v;
  t[7] !== i || t[8] !== l || t[9] !== f ? (v = () => {
    f === "" || oHs(f) || (i(f), l(null));
  }, t[7] = i, t[8] = l, t[9] = f, t[10] = v) : v = t[10];
  const b = v;
  let y;
  t[11] !== l || t[12] !== b ? (y = G => {
    G.key === "Enter" && (G.preventDefault(), b()), G.key === "Escape" && (G.preventDefault(), G.stopPropagation(), l(null));
  }, t[11] = l, t[12] = b, t[13] = y) : y = t[13];
  const w = y;
  if (o === null) {
    let G;
    t[14] === Symbol.for("react.memo_cache_sentinel") ? (G = {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
    }, t[14] = G) : G = t[14];
    const j = G;
    let q;
    return t[15] !== l ? (q = Qc("div", {
      className: j.className,
      style: j.style,
      children: Qc(Sr, {
        variant: "text",
        tone: "secondary",
        size: "sm",
        align: "left",
        fullWidth: !0,
        onClick: () => l(""),
        leadingIcon: "plus",
        children: "Add Another Account"
      })
    }), t[15] = l, t[16] = q) : q = t[16], q;
  }
  let E;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (E = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[17] = E) : E = t[17];
  const x = E;
  let A;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli"
  }, t[18] = A) : A = t[18];
  const M = A;
  let D;
  t[19] !== l ? (D = G => l(G.target.value), t[19] = l, t[20] = D) : D = t[20];
  let L;
  t[21] !== o || t[22] !== w || t[23] !== D ? (L = Qc("div", {
    className: M.className,
    style: M.style,
    children: Qc(tte, {
      size: "md",
      autoFocus: !0,
      "aria-label": "Account Label",
      placeholder: "Label this account",
      value: o,
      onChange: D,
      onKeyDown: w
    })
  }), t[21] = o, t[22] = w, t[23] = D, t[24] = L) : L = t[24];
  const O = f === "";
  let F;
  t[25] !== b || t[26] !== O ? (F = Qc(Sr, {
    variant: "primary",
    size: "sm",
    disabled: O,
    onClick: b,
    children: "Authorize"
  }), t[25] = b, t[26] = O, t[27] = F) : F = t[27];
  let H;
  t[28] !== l ? (H = Qc(Sr, {
    variant: "ghost",
    size: "sm",
    onClick: () => l(null),
    children: "Cancel"
  }), t[28] = l, t[29] = H) : H = t[29];
  let B;
  return t[30] !== L || t[31] !== F || t[32] !== H ? (B = K_("div", {
    className: x.className,
    style: x.style,
    children: [L, F, H]
  }), t[30] = L, t[31] = F, t[32] = H, t[33] = B) : B = t[33], B;
}
function Qd_(e) {
  if (e !== void 0) return {
    reads: e.reads ?? [],
    writes: e.writes ?? []
  };
}
function Jd_(e, t, n) {
  return e === "writes" && n.length > 0 && n.every(r => r.lockReason === "admin") ? {
    selector: "off",
    adminLocked: !0
  } : {
    selector: t[e],
    adminLocked: !1
  };
}
function eh_(e, t) {
  return e.lockReason === "admin" ? !1 : t === "all" ? !0 : t === "off" ? !1 : e.enabled;
}
function C_h(e) {
  const t = TZ(21),
    {
      serverName: n,
      tool: i,
      selector: r,
      canChange: s,
      onChange: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[0] = a) : a = t[0];
  const c = a;
  let l;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[1] = l) : l = t[1];
  const u = l;
  let h;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli cursor-ui-hayvgc"
  }, t[2] = h) : h = t[2];
  const p = h;
  let g;
  t[3] !== r || t[4] !== i ? (g = r === void 0 ? i.enabled : eh_(i, r), t[3] = r, t[4] = i, t[5] = g) : g = t[5];
  const f = g,
    v = r !== void 0 && i.lockReason === "admin";
  let b;
  t[6] !== i.name ? (b = Qc($s, {
    size: "sm",
    truncate: !0,
    className: p.className,
    style: p.style,
    children: i.name
  }), t[6] = i.name, t[7] = b) : b = t[7];
  let y;
  t[8] !== v ? (y = v ? Qc($s, {
    size: "xs",
    color: "tertiary",
    children: "Disabled by admin"
  }) : null, t[8] = v, t[9] = y) : y = t[9];
  let w;
  t[10] !== b || t[11] !== y ? (w = K_("div", {
    className: u.className,
    style: u.style,
    children: [b, y]
  }), t[10] = b, t[11] = y, t[12] = w) : w = t[12];
  const E = !s,
    x = `${f ? "Disable" : "Enable"} ${i.name} for ${n}`;
  let A;
  t[13] !== f || t[14] !== o || t[15] !== E || t[16] !== x ? (A = Qc(hb, {
    checked: f,
    disabled: E,
    size: "md",
    "aria-label": x,
    onCheckedChange: o
  }), t[13] = f, t[14] = o, t[15] = E, t[16] = x, t[17] = A) : A = t[17];
  let M;
  return t[18] !== A || t[19] !== w ? (M = K_("div", {
    className: c.className,
    style: c.style,
    children: [w, A]
  }), t[18] = A, t[19] = w, t[20] = M) : M = t[20], M;
}
function T_h(e) {
  const t = TZ(38),
    {
      group: n,
      title: i,
      tools: r,
      policy: s,
      server: o,
      onToggleTool: a,
      onChangeToolGroupPolicy: c
    } = e;
  let l;
  t[0] !== n || t[1] !== s || t[2] !== r ? (l = Jd_(n, s, r), t[0] = n, t[1] = s, t[2] = r, t[3] = l) : l = t[3];
  const {
    selector: u,
    adminLocked: h
  } = l;
  let p;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa cursor-ui-euugli cursor-ui-13ly8rp cursor-ui-1jkygx cursor-ui-cnij5n cursor-ui-1o7kk3e"
  }, t[4] = p) : p = t[4];
  const g = p;
  let f;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "cursor-ui-1jkygx cursor-ui-cnij5n cursor-ui-1o7kk3e"
  }, t[5] = f) : f = t[5];
  const v = f,
    b = u === "custom";
  let y;
  t[6] !== i ? (y = Qc($s, {
    size: "sm",
    weight: "medium",
    children: i
  }), t[6] = i, t[7] = y) : y = t[7];
  const w = h || c === void 0;
  let E;
  t[8] !== h || t[9] !== n || t[10] !== c || t[11] !== o ? (E = O => {
    O === null || h || c?.(o, n, O);
  }, t[8] = h, t[9] = n, t[10] = c, t[11] = o, t[12] = E) : E = t[12];
  let x;
  t[13] !== u || t[14] !== w || t[15] !== E || t[16] !== i ? (x = Qc(_1, {
    "aria-label": i,
    size: "md",
    value: u,
    disabled: w,
    options: j_h,
    labelStyle: P7e.toolGroupSelectorLabel,
    contentWidth: "fit-content",
    onValueChange: E
  }), t[13] = u, t[14] = w, t[15] = E, t[16] = i, t[17] = x) : x = t[17];
  let A;
  t[18] !== y || t[19] !== x ? (A = K_("div", {
    className: g.className,
    style: g.style,
    children: [y, x]
  }), t[18] = y, t[19] = x, t[20] = A) : A = t[20];
  let M;
  t[21] !== h ? (M = h ? Qc("div", {
    className: v.className,
    style: v.style,
    children: Qc($s, {
      size: "xs",
      color: "tertiary",
      children: "Disabled by admin"
    })
  }) : null, t[21] = h, t[22] = M) : M = t[22];
  let D;
  if (t[23] !== b || t[24] !== a || t[25] !== u || t[26] !== o || t[27] !== r) {
    let O;
    t[29] !== b || t[30] !== a || t[31] !== u || t[32] !== o ? (O = (F, H) => K_("div", {
      children: [H > 0 ? Qc(q0t, {}) : null, Qc(C_h, {
        serverName: o.name,
        tool: F,
        selector: u,
        canChange: b && a !== void 0 && !F.configLocked && F.lockReason !== "admin",
        onChange: () => a?.(o, F.name)
      })]
    }, F.name), t[29] = b, t[30] = a, t[31] = u, t[32] = o, t[33] = O) : O = t[33], D = r.map(O), t[23] = b, t[24] = a, t[25] = u, t[26] = o, t[27] = r, t[28] = D;
  } else D = t[28];
  let L;
  return t[34] !== D || t[35] !== A || t[36] !== M ? (L = K_("div", {
    children: [A, M, D]
  }), t[34] = D, t[35] = A, t[36] = M, t[37] = L) : L = t[37], L;
}
function th_(e) {
  const t = TZ(149),
    {
      open: n,
      onOpenChange: i,
      server: r,
      tools: s,
      toolGroups: o,
      toolGroupPolicy: a,
      canReload: c,
      uninstallPluginName: l,
      onUninstallPlugin: u,
      onToggleSourceEnabled: h,
      onOpenSourceFile: p,
      onReload: g,
      onShowOutput: f,
      onToggleTool: v,
      onChangeToolGroupPolicy: b,
      onAuthenticateEnvironment: y,
      onCancelAuthEnvironment: w,
      onLogoutEnvironment: E,
      onRetryEnvironment: x,
      onAddCloudAccount: A,
      onAddToComputer: M,
      onRemoveCloudAccount: D,
      onRenameCloudAccount: L,
      placement: O,
      onSetPlacement: F,
      onSignInOnServer: H,
      onResetPlacement: B,
      onOpenPlacementDeclaration: G,
      runLocally: j,
      onSetRunLocally: q,
      compactEnvironments: z,
      onMoveToAccount: Y,
      canEdit: Z,
      onEdit: X,
      canDelete: K,
      onDelete: Q,
      deleteLabel: te
    } = e,
    [ee, ne] = cNe(!1);
  let oe;
  t[0] !== o ? (oe = Qd_(o), t[0] = o, t[1] = oe) : oe = t[1];
  const ce = oe,
    le = a ?? V_h,
    ue = ce !== void 0 && (ce.reads.length > 0 || ce.writes.length > 0),
    de = ce === void 0 && s !== void 0 && s.length > 0;
  let pe;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (pe = {
    className: "cursor-ui-2lwn1j"
  }, t[2] = pe) : pe = t[2];
  const fe = pe;
  let me;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (me = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-euugli cursor-ui-1dbef6d"
  }, t[3] = me) : me = t[3];
  const Ce = me;
  let ye;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (ye = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[4] = ye) : ye = t[4];
  const ke = ye;
  let Re;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (Re = {
    className: "cursor-ui-1ji7a8m"
  }, t[5] = Re) : Re = t[5];
  const Ne = Re;
  let Ke;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (Ke = {
    className: "cursor-ui-t9g0qb cursor-ui-10cfkro cursor-ui-20eq2h cursor-ui-193t4r6"
  }, t[6] = Ke) : Ke = t[6];
  const qe = Ke;
  let je;
  if (t[7] === Symbol.for("react.memo_cache_sentinel")) {
    const Er = {
      className: "cursor-ui-6ikm8r cursor-ui-gcucsy cursor-ui-10wlt62 cursor-ui-1shir73"
    };
    je = {
      className: ri("ui-mcp-server-actions-menu__section-body", Er.className),
      style: Er.style
    }, t[7] = je;
  } else je = t[7];
  const it = je;
  let Ge;
  t[8] !== u || t[9] !== r.sources ? (Ge = u !== void 0 && r.sources.length > 0 && r.sources.every(ih_), t[8] = u, t[9] = r.sources, t[10] = Ge) : Ge = t[10];
  const Xe = Ge;
  let Be;
  t[11] !== j ? (Be = j === void 0 ? void 0 : qd_(j), t[11] = j, t[12] = Be) : Be = t[12];
  const dt = Be;
  let et;
  t[13] !== i || t[14] !== G || t[15] !== r ? (et = G === void 0 ? void 0 : () => {
    G(r), i(!1);
  }, t[13] = i, t[14] = G, t[15] = r, t[16] = et) : et = t[16];
  const Qe = et,
    lt = z === !0 && r.environments !== void 0 && r.environments.length > 0 ? r.environments : void 0,
    [xe, rt] = cNe(!1);
  let Ue, mt;
  t[17] !== n ? (Ue = () => {
    n || rt(!1);
  }, mt = [n], t[17] = n, t[18] = Ue, t[19] = mt) : (Ue = t[18], mt = t[19]), Aqt(Ue, mt);
  let at;
  t[20] !== A ? (at = A !== void 0 ? [{
    id: "add-account",
    label: "Add account",
    onSelect: () => rt(!0)
  }] : [], t[20] = A, t[21] = at) : at = t[21];
  let Je;
  t[22] !== M || t[23] !== r ? (Je = M !== void 0 ? [{
    id: "add-to-computer",
    label: "Add to this computer",
    onSelect: () => void M(r)
  }] : [], t[22] = M, t[23] = r, t[24] = Je) : Je = t[24];
  let ht;
  t[25] !== at || t[26] !== Je ? (ht = [...at, ...Je], t[25] = at, t[26] = Je, t[27] = ht) : ht = t[27];
  const Ot = ht;
  let Tt;
  t[28] !== r.sources ? (Tt = r.sources.findIndex(nh_), t[28] = r.sources, t[29] = Tt) : Tt = t[29];
  const Wt = Math.max(0, Tt);
  let Ht;
  t[30] !== xe || t[31] !== lt || t[32] !== Ot || t[33] !== A || t[34] !== y || t[35] !== w || t[36] !== E || t[37] !== D || t[38] !== L || t[39] !== x || t[40] !== f || t[41] !== n || t[42] !== dt || t[43] !== r ? (Ht = lt === void 0 && dt?.kind !== "caption" ? void 0 : K_(n5n, {
    children: [lt?.map((Er, so) => Qc(Kd_, {
      environment: Er,
      showLabel: lt.length > 1,
      dialogOpen: n,
      menuItems: so === lt.length - 1 ? Ot : [],
      onAuthenticate: y === void 0 ? void 0 : ss => y(r, ss),
      onCancelAuth: w === void 0 ? void 0 : ss => w(r, ss),
      onLogout: E === void 0 ? void 0 : ss => E(r, ss),
      onShowOutput: f === void 0 ? void 0 : () => f(r),
      onRetry: x === void 0 ? void 0 : ss => x(r, ss),
      onRemove: D === void 0 ? void 0 : ss => D(r, ss),
      onRename: L === void 0 ? void 0 : (ss, ra) => L(r, ss, ra)
    }, Er.id)), lt !== void 0 && xe && A !== void 0 ? Qc(w_h, {
      dialogOpen: n,
      openedFromMenu: !0,
      onClose: () => rt(!1),
      onAdd: Er => A(r, Er)
    }) : null, dt?.kind === "caption" ? Qc($s, {
      size: "xs",
      color: "tertiary",
      "data-testid": "mcp-run-locally-caption",
      children: dt.caption
    }) : null]
  }), t[30] = xe, t[31] = lt, t[32] = Ot, t[33] = A, t[34] = y, t[35] = w, t[36] = E, t[37] = D, t[38] = L, t[39] = x, t[40] = f, t[41] = n, t[42] = dt, t[43] = r, t[44] = Ht) : Ht = t[44];
  const Pt = Ht,
    Kt = `Configure ${r.name} MCP server`,
    gt = fe.className,
    st = Ce.className,
    tt = Ce.style;
  let St;
  t[45] !== r.iconDataUri || t[46] !== r.isPluginManaged || t[47] !== r.name ? (St = Qc(Rd_, {
    name: r.name,
    iconDataUri: r.iconDataUri,
    isPluginManaged: r.isPluginManaged
  }), t[45] = r.iconDataUri, t[46] = r.isPluginManaged, t[47] = r.name, t[48] = St) : St = t[48];
  const kt = ke.className,
    bt = ke.style;
  let Bt;
  t[49] !== r.name ? (Bt = K_($s, {
    as: "h2",
    size: "lg",
    weight: "regular",
    color: "primary",
    children: ["Configure ", r.name]
  }), t[49] = r.name, t[50] = Bt) : Bt = t[50];
  let Xt;
  t[51] !== r ? (Xt = Dd_(r), t[51] = r, t[52] = Xt) : Xt = t[52];
  let tn;
  t[53] !== Xt ? (tn = Qc($s, {
    size: "sm",
    color: "tertiary",
    children: Xt
  }), t[53] = Xt, t[54] = tn) : tn = t[54];
  let ln;
  t[55] !== Bt || t[56] !== tn ? (ln = K_("div", {
    className: kt,
    style: bt,
    children: [Bt, tn]
  }), t[55] = Bt, t[56] = tn, t[57] = ln) : ln = t[57];
  let an;
  t[58] !== St || t[59] !== ln ? (an = K_("div", {
    className: st,
    style: tt,
    children: [St, ln]
  }), t[58] = St, t[59] = ln, t[60] = an) : an = t[60];
  let pn;
  t[61] === Symbol.for("react.memo_cache_sentinel") ? (pn = Qc(Ql.Close, {}), t[61] = pn) : pn = t[61];
  let In;
  t[62] !== an ? (In = K_(Ql.Header, {
    rootStyle: P7e.header,
    children: [an, pn]
  }), t[62] = an, t[63] = In) : In = t[63];
  const Nn = Ne.className,
    Ln = qe.className,
    Ni = it.className;
  let Hi;
  t[64] !== i || t[65] !== p || t[66] !== h || t[67] !== u || t[68] !== r || t[69] !== Xe || t[70] !== Pt || t[71] !== Wt || t[72] !== l ? (Hi = r.sources.map((Er, so) => {
    const ss = h !== void 0 && Er.canToggleEnabled !== !1;
    return K_("div", {
      children: [so > 0 ? Qc(q0t, {}) : null, Qc(Pd_, {
        serverName: r.name,
        source: Er,
        canChange: ss,
        onUninstallPlugin: Xe && Er.kind === "plugin" ? () => u(r) : void 0,
        uninstallPluginName: l,
        extra: so === Wt ? Pt : void 0,
        onChange: ra => h?.(r, Er, ra),
        onOpenFile: ra => {
          p !== void 0 && (p(r, ra), i(!1));
        }
      })]
    }, Er.id);
  }), t[64] = i, t[65] = p, t[66] = h, t[67] = u, t[68] = r, t[69] = Xe, t[70] = Pt, t[71] = Wt, t[72] = l, t[73] = Hi) : Hi = t[73];
  let Qn;
  t[74] !== Hi ? (Qn = Qc(Vv, {
    title: "Source",
    description: "Choose which source configures this MCP server.",
    bodyClassName: Ni,
    children: Hi
  }), t[74] = Hi, t[75] = Qn) : Qn = t[75];
  let Bn;
  t[76] !== Y || t[77] !== r ? (Bn = Y !== void 0 ? Qc(Vv, {
    title: "Cursor account",
    bodyClassName: it.className,
    children: Qc(Zd_, {
      server: r,
      onMoveToAccount: Y
    })
  }) : null, t[76] = Y, t[77] = r, t[78] = Bn) : Bn = t[78];
  let Ti;
  t[79] !== B || t[80] !== F || t[81] !== q || t[82] !== H || t[83] !== Qe || t[84] !== O || t[85] !== j || t[86] !== dt || t[87] !== r ? (Ti = j !== void 0 ? dt?.kind === "switch" ? Qc(Vv, {
    bodyClassName: it.className,
    children: Qc(zd_, {
      server: r,
      model: j,
      view: dt,
      onSetRunLocally: q,
      onOpenDeclaration: Qe
    })
  }) : null : O !== void 0 ? Qc(Vv, {
    title: "Placement",
    description: "Where this server's tool calls run.",
    bodyClassName: it.className,
    children: Qc(Vd_, {
      server: r,
      placement: O,
      onSetPlacement: F,
      onSignInOnServer: H,
      onResetPlacement: B,
      onOpenDeclaration: Qe
    })
  }) : null, t[79] = B, t[80] = F, t[81] = q, t[82] = H, t[83] = Qe, t[84] = O, t[85] = j, t[86] = dt, t[87] = r, t[88] = Ti) : Ti = t[88];
  let cr;
  t[89] !== lt || t[90] !== A || t[91] !== M || t[92] !== y || t[93] !== w || t[94] !== E || t[95] !== D || t[96] !== L || t[97] !== x || t[98] !== f || t[99] !== n || t[100] !== r ? (cr = lt === void 0 && r.environments !== void 0 && r.environments.length > 0 ? K_(Vv, {
    title: "Environments",
    bodyClassName: it.className,
    children: [r.environments.map((Er, so) => K_("div", {
      children: [so > 0 ? Qc(q0t, {}) : null, Qc(Ld_, {
        environment: Er,
        dialogOpen: n,
        onAuthenticate: y === void 0 ? void 0 : ss => y(r, ss),
        onCancelAuth: w === void 0 ? void 0 : ss => w(r, ss),
        onLogout: E === void 0 ? void 0 : ss => E(r, ss),
        onShowOutput: f === void 0 ? void 0 : () => f(r),
        onRetry: x === void 0 ? void 0 : ss => x(r, ss),
        onRequestRemove: D === void 0 ? void 0 : ss => D(r, ss),
        onRename: L === void 0 ? void 0 : (ss, ra) => L(r, ss, ra)
      })]
    }, Er.id)), A !== void 0 ? K_("div", {
      children: [r.environments.length > 0 ? Qc(q0t, {}) : null, Qc(w_h, {
        dialogOpen: n,
        onAdd: Er => A(r, Er)
      })]
    }) : null, M !== void 0 ? K_("div", {
      children: [Qc(q0t, {}), Qc(jd_, {
        server: r,
        onAddToComputer: M
      })]
    }) : null]
  }) : null, t[89] = lt, t[90] = A, t[91] = M, t[92] = y, t[93] = w, t[94] = E, t[95] = D, t[96] = L, t[97] = x, t[98] = f, t[99] = n, t[100] = r, t[101] = cr) : cr = t[101];
  let _r;
  t[102] !== b || t[103] !== v || t[104] !== le || t[105] !== ce || t[106] !== r || t[107] !== de || t[108] !== ue || t[109] !== s ? (_r = ue || de ? Qc(Vv, {
    title: "Tools",
    description: "Enable or disable individual tools.",
    bodyClassName: it.className,
    children: ue && ce !== void 0 ? K_(n5n, {
      children: [ce.reads.length > 0 ? Qc(T_h, {
        group: "reads",
        title: "Reads",
        tools: ce.reads,
        policy: le,
        server: r,
        onToggleTool: v,
        onChangeToolGroupPolicy: b
      }) : null, ce.reads.length > 0 && ce.writes.length > 0 ? Qc(q0t, {}) : null, ce.writes.length > 0 ? Qc(T_h, {
        group: "writes",
        title: "Writes",
        tools: ce.writes,
        policy: le,
        server: r,
        onToggleTool: v,
        onChangeToolGroupPolicy: b
      }) : null]
    }) : s?.map((Er, so) => K_("div", {
      children: [so > 0 ? Qc(q0t, {}) : null, Qc(C_h, {
        serverName: r.name,
        tool: Er,
        canChange: v !== void 0 && !Er.configLocked,
        onChange: () => v?.(r, Er.name)
      })]
    }, Er.name))
  }) : null, t[102] = b, t[103] = v, t[104] = le, t[105] = ce, t[106] = r, t[107] = de, t[108] = ue, t[109] = s, t[110] = _r) : _r = t[110];
  let Qr;
  t[111] !== Qn || t[112] !== Bn || t[113] !== Ti || t[114] !== cr || t[115] !== _r ? (Qr = K_(n0, {
    className: Nn,
    viewportClassName: Ln,
    contentStyle: P7e.dialogSections,
    children: [Qn, Bn, Ti, cr, _r]
  }), t[111] = Qn, t[112] = Bn, t[113] = Ti, t[114] = cr, t[115] = _r, t[116] = Qr) : Qr = t[116];
  let Dr;
  t[117] !== c || t[118] !== g || t[119] !== r ? (Dr = g !== void 0 ? Qc(Sr, {
    variant: "ghost",
    size: "md",
    className: "cursor-ui-11t971q",
    disabled: c === !1 || r.isRefreshing === !0,
    onClick: () => g(r),
    leadingIcon: r.isRefreshing === !0 ? {
      name: "refresh",
      modifier: "spin"
    } : "refresh",
    children: "Reload"
  }) : null, t[117] = c, t[118] = g, t[119] = r, t[120] = Dr) : Dr = t[120];
  let si;
  t[121] !== K || t[122] !== te || t[123] !== ee || t[124] !== Q || t[125] !== g || t[126] !== r ? (si = Q !== void 0 && K !== !1 ? Qc(Sr, {
    variant: "secondary",
    tone: "danger",
    size: "md",
    className: g === void 0 ? "cursor-ui-11t971q" : void 0,
    disabled: ee,
    "aria-busy": ee,
    onClick: () => {
      ne(!0), Promise.resolve(Q(r)).finally(() => ne(!1));
    },
    children: te ?? "Delete"
  }) : null, t[121] = K, t[122] = te, t[123] = ee, t[124] = Q, t[125] = g, t[126] = r, t[127] = si) : si = t[127];
  let Pr;
  t[128] !== K || t[129] !== Z || t[130] !== Q || t[131] !== X || t[132] !== g || t[133] !== r ? (Pr = X !== void 0 && Z !== !1 ? Qc(Sr, {
    variant: "ghost",
    size: "md",
    className: g === void 0 && (Q === void 0 || K === !1) ? "cursor-ui-11t971q" : void 0,
    "aria-label": "Edit MCP server",
    onClick: () => X(r),
    children: "Edit"
  }) : null, t[128] = K, t[129] = Z, t[130] = Q, t[131] = X, t[132] = g, t[133] = r, t[134] = Pr) : Pr = t[134];
  let Tr;
  t[135] !== i ? (Tr = Qc(Sr, {
    variant: "primary",
    size: "md",
    onClick: () => i(!1),
    children: "Done"
  }), t[135] = i, t[136] = Tr) : Tr = t[136];
  let wr;
  t[137] !== Dr || t[138] !== si || t[139] !== Pr || t[140] !== Tr ? (wr = K_(Ql.Footer, {
    children: [Dr, si, Pr, Tr]
  }), t[137] = Dr, t[138] = si, t[139] = Pr, t[140] = Tr, t[141] = wr) : wr = t[141];
  let gs;
  return t[142] !== i || t[143] !== n || t[144] !== Kt || t[145] !== In || t[146] !== Qr || t[147] !== wr ? (gs = K_(Ql, {
    open: n,
    onOpenChange: i,
    size: "md",
    "aria-label": Kt,
    className: gt,
    children: [In, Qr, wr]
  }), t[142] = i, t[143] = n, t[144] = Kt, t[145] = In, t[146] = Qr, t[147] = wr, t[148] = gs) : gs = t[148], gs;
}
function nh_(e) {
  return e.isSelected;
}
function ih_(e) {
  return e.kind === "plugin" && !e.isEnabled;
}