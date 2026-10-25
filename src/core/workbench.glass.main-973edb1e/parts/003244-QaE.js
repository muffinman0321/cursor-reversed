function QaE(t) {
  const e = $Dt(4),
    {
      message: n
    } = t;
  let i;
  e[0] !== n ? (i = n.map(ZaE), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i ? (r = GE("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-1wm8ruf glass-spwq11",
    children: i
  }), e[2] = i, e[3] = r) : r = e[3], r;
}
function ZaE(t) {
  if (t.className === Vci) return GE(KaE, {
    text: t.message
  }, t.message);
  if (YaE(t)) return GE(XaE, {
    message: t
  }, `${t.type}:${t.value}`);
  const e = t.type === "callout",
    n = e ? t.icon : void 0,
    i = e ? t.iconColor : void 0,
    r = {
      0: {},
      2: {
        className: "glass-197sbye"
      },
      1: {
        className: "glass-1e1y6u3 glass-1kusq0n glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-78zum5 glass-6s0dn4 glass-ehausa"
      },
      3: {
        className: "glass-197sbye glass-1e1y6u3 glass-1kusq0n glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-78zum5 glass-6s0dn4 glass-ehausa"
      }
    }[!!t.isDeemphasized << 1 | !!e << 0],
    s = {
      className: "glass-2lah0s"
    },
    o = typeof t.style == "string" ? Object.fromEntries(t.style.split(";").filter(Boolean).map(JaE)) : t.style;
  return Mlb("div", {
    ...r,
    className: pi(r.className, t.className),
    key: t.message,
    style: o
  }, n && GE(VGs, {
    className: s.className,
    icon: n,
    size: "sm",
    style: {
      ...s.style,
      color: i ?? "var(--vscode-notificationsInfoIcon-foreground)"
    }
  }), GE("span", {
    children: t.message
  }));
}
function JaE(t) {
  const [e, ...n] = t.split(":");
  return [e.trim(), n.join(":").trim()];
}
function elE(t) {
  const e = $Dt(15),
    {
      button: n,
      disabled: i,
      logService: r,
      onResolve: s,
      resolveContext: o
    } = t;
  let a;
  e[0] !== n.type ? (a = Dlb(n.type), e[0] = n.type, e[1] = a) : a = e[1];
  const {
      variant: l,
      tone: c
    } = a,
    u = n.align === "left" ? "text" : l;
  let d;
  e[2] !== n || e[3] !== r || e[4] !== s || e[5] !== o ? (d = () => {
    (async () => {
      try {
        n.onClick && (await n.onClick(o)), s(n.id);
      } catch (f) {
        const g = f;
        r.error(`Error in button ${n.id} onClick:`, g);
      }
    })();
  }, e[2] = n, e[3] = r, e[4] = s, e[5] = o, e[6] = d) : d = e[6];
  const h = d;
  let p;
  return e[7] !== n.hoverTooltip || e[8] !== n.keybinding || e[9] !== n.label || e[10] !== i || e[11] !== u || e[12] !== h || e[13] !== c ? (p = GE(Fn, {
    tone: c,
    disabled: i,
    kbs: n.keybinding,
    onClick: h,
    title: n.hoverTooltip,
    variant: u,
    children: n.label
  }), e[7] = n.hoverTooltip, e[8] = n.keybinding, e[9] = n.label, e[10] = i, e[11] = u, e[12] = h, e[13] = c, e[14] = p) : p = e[14], p;
}
function tlE(t) {
  const e = $Dt(136),
    {
      data: n,
      logService: i,
      onResolve: r,
      reactiveStorageService: s
    } = t,
    [o, a] = Ern(!1),
    l = j5c(!1),
    [c, u] = Ern(!1),
    [d, h] = Ern(n.checkbox?.checked ?? !1);
  let p;
  e[0] !== n.inputs ? (p = () => n.inputs?.map(slE) ?? [], e[0] = n.inputs, e[1] = p) : p = e[1];
  const [f, g] = Ern(p),
    [_, b] = Ern(n.checkbox),
    [y, S] = Ern(n.inputs);
  (_ !== n.checkbox || y !== n.inputs) && (b(n.checkbox), S(n.inputs), h(n.checkbox?.checked ?? !1), g(n.inputs?.map(rlE) ?? []));
  let k;
  e[2] !== n.checkbox || e[3] !== n.inputs || e[4] !== d || e[5] !== f ? (k = () => ({
    checkboxChecked: n.checkbox ? d : void 0,
    values: n.inputs ? f : void 0
  }), e[2] = n.checkbox, e[3] = n.inputs, e[4] = d, e[5] = f, e[6] = k) : k = e[6];
  const w = k;
  let T;
  e[7] !== n.dialogKey || e[8] !== n.saveDontAskAgainOnCancel || e[9] !== o || e[10] !== s ? (T = (Ke, nt) => {
    const ze = !nt || n.saveDontAskAgainOnCancel === !0;
    if (o && n.dialogKey && ze) {
      const ct = s.applicationUserPersistentStorage.dialogDontAskAgainPreferences ?? {};
      s.setApplicationUserPersistentStorage("dialogDontAskAgainPreferences", {
        ...ct,
        [n.dialogKey]: Ke
      });
    }
  }, e[7] = n.dialogKey, e[8] = n.saveDontAskAgainOnCancel, e[9] = o, e[10] = s, e[11] = T) : T = e[11];
  const I = T;
  let A;
  e[12] !== r || e[13] !== I ? (A = (Ke, nt) => {
    I(Ke, nt ?? !1), r(Ke);
  }, e[12] = r, e[13] = I, e[14] = A) : A = e[14];
  const P = A;
  let M;
  e[15] !== n || e[16] !== P || e[17] !== i || e[18] !== w ? (M = async () => {
    try {
      n.onCancel && (await n.onCancel(w())), n.cancelButton ? P(n.cancelButton.id, !0) : P(j_l, !0);
    } catch (Ke) {
      const nt = Ke;
      i.error("Error in dialog onCancel:", nt);
    }
  }, e[15] = n, e[16] = P, e[17] = i, e[18] = w, e[19] = M) : M = e[19];
  const N = M;
  let O;
  e[20] !== n || e[21] !== P || e[22] !== i || e[23] !== w ? (O = async () => {
    try {
      n.onAccept && (await n.onAccept(w())), P(n.primaryButton.id);
    } catch (Ke) {
      const nt = Ke;
      i.error("Error in dialog onAccept:", nt);
    }
  }, e[20] = n, e[21] = P, e[22] = i, e[23] = w, e[24] = O) : O = e[24];
  const U = O;
  let j;
  e[25] !== U ? (j = () => void U(), e[25] = U, e[26] = j) : j = e[26];
  const $ = j;
  let H;
  e[27] !== N ? (H = Ke => {
    Ke || N();
  }, e[27] = N, e[28] = H) : H = e[28];
  const W = H;
  let z;
  e: {
    const Ke = n.requireConfirmationCheckbox;
    if (Ke) {
      const nt = Ke.appliesToButtonIds;
      if ((!nt || nt.length === 0 || nt.includes(n.primaryButton.id)) && !c) {
        z = !0;
        break e;
      }
    }
    z = !!n.primaryButton.isLoading;
  }
  const K = z;
  let G;
  e[29] !== c || e[30] !== n.requireConfirmationCheckbox ? (G = Ke => {
    const nt = n.requireConfirmationCheckbox;
    if (!nt) return !1;
    const ze = nt.appliesToButtonIds;
    return !ze || ze.length === 0 ? !1 : ze.includes(Ke.id) && !c;
  }, e[29] = c, e[30] = n.requireConfirmationCheckbox, e[31] = G) : G = e[31];
  const Y = G;
  let Q;
  e[32] !== n.extraButtons ? (Q = n.extraButtons?.find(ilE), e[32] = n.extraButtons, e[33] = Q) : Q = e[33];
  const X = Q;
  let ee, te;
  e[34] !== n.noEnterToSubmit || e[35] !== n.primaryButton.id ? (ee = () => {
    if (n.noEnterToSubmit) return;
    const Ke = n.primaryButton.id,
      nt = setTimeout(() => {
        const ze = document.querySelector(`[${$5c}="true"]`),
          ct = ze instanceof HTMLElement ? ze : document.getElementById(Ke);
        ct instanceof HTMLElement && ct.focus();
      }, 0);
    return () => clearTimeout(nt);
  }, te = [n.noEnterToSubmit, n.primaryButton.id], e[34] = n.noEnterToSubmit, e[35] = n.primaryButton.id, e[36] = ee, e[37] = te) : (ee = e[36], te = e[37]), U5c(ee, te);
  let ie, re;
  e[38] !== n.noEnterToSubmit || e[39] !== N || e[40] !== U || e[41] !== P || e[42] !== K || e[43] !== i || e[44] !== w || e[45] !== X ? (ie = () => {
    const Ke = nt => {
      if (!l.current) {
        if (nt.key === "Escape") {
          N();
          return;
        }
        if (nt.key === "Enter" && nt.shiftKey) {
          X && (nt.preventDefault(), (async () => {
            try {
              X.onClick && (await X.onClick(w())), P(X.id);
            } catch (ze) {
              const ct = ze;
              i.error(`Error in button ${X.id} onClick:`, ct);
            }
          })());
          return;
        }
        nt.key === "Enter" && !nt.ctrlKey && !nt.altKey && !nt.metaKey && !n.noEnterToSubmit && !K && !zaE(nt) && (nt.preventDefault(), nt.stopPropagation(), U());
      }
    };
    return window.addEventListener("keydown", Ke, !0), () => window.removeEventListener("keydown", Ke, !0);
  }, re = [X, P, N, n.noEnterToSubmit, K, U, i, w], e[38] = n.noEnterToSubmit, e[39] = N, e[40] = U, e[41] = P, e[42] = K, e[43] = i, e[44] = w, e[45] = X, e[46] = ie, e[47] = re) : (ie = e[46], re = e[47]), U5c(ie, re);
  const se = n.checkbox || n.requireConfirmationCheckbox || n.shouldShowDontAskAgain && !n.checkboxAtBottom,
    oe = Array.isArray(n.message) && n.message.length > 0 || !!n.inputs?.length,
    le = !oe && !!se && !n.checkboxAtBottom && (n.extraButtons?.length ?? 0) > 0,
    ce = !oe && se && !le,
    ae = ce && n.shouldShowDontAskAgain && !n.checkboxAtBottom || n.checkboxAtBottom && n.shouldShowDontAskAgain,
    {
      footerRef: de,
      isOverflowing: ue
    } = GaE();
  let pe;
  e[48] !== N ? (pe = () => void N(), e[48] = N, e[49] = pe) : pe = e[49];
  const me = pe;
  let fe;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (fe = (Ke, nt) => {
    g(ze => {
      const ct = [...ze];
      return ct[Ke] = nt, ct;
    });
  }, e[50] = fe) : fe = e[50];
  const be = fe;
  let ge;
  if (e[51] !== n.inputs || e[52] !== f) {
    const Ke = new Map();
    ge = (n.inputs ?? []).map((nt, ze) => {
      const ct = `${nt.type ?? "text"}:${nt.placeholder ?? ""}:${nt.value ?? ""}`,
        ht = Ke.get(ct) ?? 0;
      return Ke.set(ct, ht + 1), {
        input: nt,
        key: `${ct}:${ht}`,
        handleChange: xe => be(ze, xe.target.value),
        value: f[ze] ?? ""
      };
    }), e[51] = n.inputs, e[52] = f, e[53] = ge;
  } else ge = e[53];
  const _e = ge,
    Ee = n.title;
  let ye;
  e[54] !== n.title ? (ye = GE(xr.Title, {
    children: n.title
  }), e[54] = n.title, e[55] = ye) : ye = e[55];
  let Te;
  e[56] !== n.message ? (Te = typeof n.message == "string" && GE(xr.Description, {
    children: n.message
  }), e[56] = n.message, e[57] = Te) : Te = e[57];
  let Ce;
  e[58] !== ye || e[59] !== Te ? (Ce = ufe("div", {
    className: "glass-78zum5 glass-euugli glass-dt5ytf glass-11twubx",
    children: [ye, Te]
  }), e[58] = ye, e[59] = Te, e[60] = Ce) : Ce = e[60];
  let De;
  e[61] === Symbol.for("react.memo_cache_sentinel") ? (De = GE(xr.Close, {}), e[61] = De) : De = e[61];
  let Re;
  e[62] !== Ce ? (Re = ufe(xr.Header, {
    children: [Ce, De]
  }), e[62] = Ce, e[63] = Re) : Re = e[63];
  let Me;
  e[64] !== c || e[65] !== n.checkbox || e[66] !== n.checkboxAtBottom || e[67] !== n.dontAskAgainLabel || e[68] !== n.dontAskAgainTooltip || e[69] !== n.message || e[70] !== n.requireConfirmationCheckbox || e[71] !== n.shouldShowDontAskAgain || e[72] !== d || e[73] !== o || e[74] !== oe || e[75] !== _e || e[76] !== le ? (Me = oe || le ? ufe(xr.Content, {
    rootStyle: oe ? Irn.contentHeavy : Irn.contentCompact,
    children: [Array.isArray(n.message) && n.message.length > 0 && GE(QaE, {
      message: n.message
    }), _e.map(nlE), (oe || le) && n.checkbox && ufe("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o",
      children: [GE(X3, {
        checked: d,
        onCheckedChange: h,
        size: "sm"
      }), GE("span", {
        className: "glass-spwq11",
        children: n.checkbox.label
      })]
    }), (oe || le) && n.requireConfirmationCheckbox && ufe("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o",
      children: [GE(X3, {
        checked: c,
        onCheckedChange: u,
        size: "sm"
      }), GE("span", {
        className: "glass-spwq11",
        children: n.requireConfirmationCheckbox.label
      })]
    }), (oe || le) && n.shouldShowDontAskAgain && !n.checkboxAtBottom && ufe("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o",
      title: n.dontAskAgainTooltip,
      children: [GE(X3, {
        checked: o,
        onCheckedChange: a,
        size: "sm"
      }), GE("span", {
        className: "glass-spwq11",
        children: n.dontAskAgainLabel ?? "Don't Ask Again"
      })]
    })]
  }) : null, e[64] = c, e[65] = n.checkbox, e[66] = n.checkboxAtBottom, e[67] = n.dontAskAgainLabel, e[68] = n.dontAskAgainTooltip, e[69] = n.message, e[70] = n.requireConfirmationCheckbox, e[71] = n.shouldShowDontAskAgain, e[72] = d, e[73] = o, e[74] = oe, e[75] = _e, e[76] = le, e[77] = Me) : Me = e[77];
  let Fe;
  e[78] !== n.dontAskAgainLabel || e[79] !== n.dontAskAgainTooltip || e[80] !== o || e[81] !== ae || e[82] !== ue ? (Fe = ae && ue && GE("div", {
    className: "glass-ack27t glass-2lah0s",
    children: GE(VaE, {
      checked: o,
      label: n.dontAskAgainLabel ?? "Don't Ask Again",
      onChange: a,
      openRef: l,
      tooltip: n.dontAskAgainTooltip
    })
  }), e[78] = n.dontAskAgainLabel, e[79] = n.dontAskAgainTooltip, e[80] = o, e[81] = ae, e[82] = ue, e[83] = Fe) : Fe = e[83];
  let we;
  e[84] !== c || e[85] !== n.checkbox || e[86] !== n.checkboxAtBottom || e[87] !== n.dontAskAgainLabel || e[88] !== n.dontAskAgainTooltip || e[89] !== n.requireConfirmationCheckbox || e[90] !== n.shouldShowDontAskAgain || e[91] !== d || e[92] !== o || e[93] !== ue || e[94] !== ce ? (we = ce && ufe("div", {
    className: "glass-ack27t glass-78zum5 glass-2lah0s glass-dt5ytf glass-ehausa",
    children: [n.checkbox && ufe("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o",
      children: [GE(X3, {
        checked: d,
        onCheckedChange: h,
        size: "sm"
      }), GE("span", {
        className: "glass-spwq11",
        children: n.checkbox.label
      })]
    }), n.requireConfirmationCheckbox && ufe("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o",
      children: [GE(X3, {
        checked: c,
        onCheckedChange: u,
        size: "sm"
      }), GE("span", {
        className: "glass-spwq11",
        children: n.requireConfirmationCheckbox.label
      })]
    }), n.shouldShowDontAskAgain && !n.checkboxAtBottom && !ue && ufe("label", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o glass-ack27t glass-uxw1ft",
      title: n.dontAskAgainTooltip,
      children: [GE(X3, {
        checked: o,
        onCheckedChange: a,
        size: "sm"
      }), GE("span", {
        className: "glass-spwq11",
        children: n.dontAskAgainLabel ?? "Don't Ask Again"
      })]
    })]
  }), e[84] = c, e[85] = n.checkbox, e[86] = n.checkboxAtBottom, e[87] = n.dontAskAgainLabel, e[88] = n.dontAskAgainTooltip, e[89] = n.requireConfirmationCheckbox, e[90] = n.shouldShowDontAskAgain, e[91] = d, e[92] = o, e[93] = ue, e[94] = ce, e[95] = we) : we = e[95];
  let $e;
  e[96] !== n.checkboxAtBottom || e[97] !== n.dontAskAgainLabel || e[98] !== n.dontAskAgainTooltip || e[99] !== n.shouldShowDontAskAgain || e[100] !== o || e[101] !== ue ? ($e = n.checkboxAtBottom && n.shouldShowDontAskAgain && !ue && ufe("label", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-19aaqeu glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-87ps6o glass-ack27t glass-uxw1ft",
    title: n.dontAskAgainTooltip,
    children: [GE(X3, {
      checked: o,
      onCheckedChange: a,
      size: "sm"
    }), GE("span", {
      className: "glass-spwq11",
      children: n.dontAskAgainLabel ?? "Don't Ask Again"
    })]
  }), e[96] = n.checkboxAtBottom, e[97] = n.dontAskAgainLabel, e[98] = n.dontAskAgainTooltip, e[99] = n.shouldShowDontAskAgain, e[100] = o, e[101] = ue, e[102] = $e) : $e = e[102];
  let Le;
  e[103] !== n.cancelButton || e[104] !== me ? (Le = n.cancelButton && GE(Fn, {
    onClick: me,
    size: "sm",
    variant: "text",
    children: n.cancelButton.label
  }), e[103] = n.cancelButton, e[104] = me, e[105] = Le) : Le = e[105];
  let qe;
  e[106] !== n.extraButtons || e[107] !== P || e[108] !== Y || e[109] !== i || e[110] !== w ? (qe = n.extraButtons?.map(Ke => Mlb("div", {
    ...{
      0: {},
      1: {
        className: "glass-ack27t"
      }
    }[(Ke.align === "left") << 0],
    key: Ke.id
  }, GE(elE, {
    button: Ke,
    disabled: Y(Ke),
    logService: i,
    onResolve: P,
    resolveContext: w()
  }))), e[106] = n.extraButtons, e[107] = P, e[108] = Y, e[109] = i, e[110] = w, e[111] = qe) : qe = e[111];
  let Ue;
  e[112] === Symbol.for("react.memo_cache_sentinel") ? (Ue = {
    [$5c]: "true"
  }, e[112] = Ue) : Ue = e[112];
  let Pe;
  e[113] !== n.primaryButton.type ? (Pe = Dlb(n.primaryButton.type), e[113] = n.primaryButton.type, e[114] = Pe) : Pe = e[114];
  const Oe = !n.noEnterToSubmit && !n.primaryButton.isLoading && !K ? "\u23CE" : void 0;
  let Je;
  e[115] !== n.primaryButton.hoverTooltip || e[116] !== n.primaryButton.label || e[117] !== $ || e[118] !== K || e[119] !== Pe.tone || e[120] !== Oe ? (Je = GE(Fn, {
    ...Ue,
    tone: Pe.tone,
    disabled: K,
    kbs: Oe,
    onClick: $,
    title: n.primaryButton.hoverTooltip,
    variant: "primary",
    children: n.primaryButton.label
  }), e[115] = n.primaryButton.hoverTooltip, e[116] = n.primaryButton.label, e[117] = $, e[118] = K, e[119] = Pe.tone, e[120] = Oe, e[121] = Je) : Je = e[121];
  let it;
  e[122] !== de || e[123] !== Fe || e[124] !== we || e[125] !== $e || e[126] !== Le || e[127] !== qe || e[128] !== Je ? (it = GE(xr.Footer, {
    children: ufe("div", {
      className: "glass-78zum5 glass-h8yej3 glass-6s0dn4 glass-13a6bvl glass-ehausa",
      ref: de,
      children: [Fe, we, $e, Le, qe, Je]
    })
  }), e[122] = de, e[123] = Fe, e[124] = we, e[125] = $e, e[126] = Le, e[127] = qe, e[128] = Je, e[129] = it) : it = e[129];
  let rt;
  return e[130] !== n.title || e[131] !== W || e[132] !== Re || e[133] !== Me || e[134] !== it ? (rt = ufe(xr, {
    "aria-label": Ee,
    closeOnEscape: !1,
    onOpenChange: W,
    open: !0,
    rootStylexStyles: Irn.dialogRoot,
    size: "sm",
    children: [Re, Me, it]
  }), e[130] = n.title, e[131] = W, e[132] = Re, e[133] = Me, e[134] = it, e[135] = rt) : rt = e[135], rt;
}
function nlE(t, e) {
  return GE(ww, {
    "aria-label": t.input.placeholder ?? `Dialog input ${e + 1}`,
    autoFocus: e === 0,
    onChange: t.handleChange,
    placeholder: t.input.placeholder,
    type: t.input.type ?? "text",
    value: t.value
  }, t.key);
}
function ilE(t) {
  return t.keybinding === "\u21E7\u23CE";
}
function rlE(t) {
  return t.value ?? "";
}
function slE(t) {
  return t.value ?? "";
}
function olE() {
  const t = $Dt(7),
    e = Qe(Y_),
    n = Qe(ia),
    i = Qe(Lc),
    r = YO(e.dialogData);
  let s;
  t[0] !== e ? (s = l => {
    e.dialogResolve?.(l);
  }, t[0] = e, t[1] = s) : s = t[1];
  const o = s;
  if (!r) return null;
  let a;
  return t[2] !== r || t[3] !== o || t[4] !== i || t[5] !== n ? (a = GE(tlE, {
    data: r,
    logService: i,
    onResolve: o,
    reactiveStorageService: n
  }), t[2] = r, t[3] = o, t[4] = i, t[5] = n, t[6] = a) : a = t[6], a;
}
var $5c,
  H5c,
  Irn,
  alE = L({
    "pretty-dialog-glass.react.js"() {
      "use strict";

      E(), Rt(), Ja(), OE(), Yy(), T1e(), Yn(), Cu(), l5c(), $5c = "data-pretty-dialog-primary", H5c = "data-pretty-dialog-copyable", Irn = {
        dialogRoot: {
          kzqmXN: "glass-jczgjd",
          $$css: !0
        },
        promptPreview: {
          keoZOQ: "glass-19snzy6",
          kfSwDN: "glass-1hx0egp",
          kkrTdU: "glass-1ed109x",
          kEafiO: "glass-178xt8z",
          kPef9Z: "glass-13fuv20",
          kLZC3w: "glass-1aeic0j",
          ke9TFa: "glass-1lun4ml",
          k8ry5P: "glass-18b5jzi",
          kBCPoo: "glass-5q6521",
          kt9PQ7: "glass-so031l",
          kfdmCh: "glass-1q0q8m5",
          kL6WhQ: "glass-17fyfba",
          k2ei4v: "glass-pilrb4",
          kVhnKS: "glass-1t7ytsu",
          kGJrpR: "glass-4n2izg",
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        },
        copyableValueIcon: {
          kMwMTN: "glass-1wd3ewq",
          kmuXW: "glass-2lah0s",
          kSiTet: "glass-190dgpg glass-1whxy5m",
          $$css: !0
        },
        copyableValueIconCopied: {
          kMwMTN: "glass-1w5rjie",
          kSiTet: "glass-1hc1fzr glass-14wzkxu",
          $$css: !0
        },
        contentHeavy: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-1oot3zn",
          $$css: !0
        },
        contentCompact: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-ehausa",
          kGO01o: "glass-1xlntvz",
          $$css: !0
        }
      };
    }
  }),
  Nlb = {};
fa(Nlb, {
  LocalAgentConfigurationDialog: () => ulE
});
import { useCallback as W5c, useEffect as llE, useRef as Llb, useState as a8e } from "./react-runtime/react/esm-index-production.js";
import { jsx as I1e, jsxs as l8e, Fragment as clE } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ulE() {
  const t = Qe(Y_),
    e = Qe(ts),
    n = Qe(ia),
    i = Qe(Vu),
    r = Qe(LE),
    s = Qe(Ql),
    o = Qe(hk),
    a = Qe(MEi),
    l = Qe(Tlt),
    c = Qe(eb),
    u = YO(t.localAgentConfigurationModal),
    d = Rl.localMode && u,
    h = AYt(e.getTeamId()),
    p = h?.extraText,
    f = p?.link,
    [g, _] = a8e(oPn),
    [b, y] = a8e(""),
    S = Llb(!1),
    k = Llb(!1),
    [w, T] = a8e(void 0),
    [I, A] = a8e(!1),
    [P, M] = a8e(!1),
    [N, O] = a8e("Import data from existing Cursor installation"),
    [U, j] = a8e(),
    [$, H] = a8e(!1),
    [W, z] = a8e(),
    [K, G] = a8e(),
    [Y, Q] = a8e(!1);
  if (Y !== d && (Q(d), d)) {
    const ie = n.applicationUserPersistentStorage,
      re = e.openAIKey(),
      se = Qps({
        openAIBaseUrl: ie.openAIBaseUrl,
        openAIKey: re,
        teamId: e.getTeamId()
      });
    _(se.baseUrl), y(se.apiKey), S.current = !1, k.current = !1, T(void 0), M(!1), j(void 0), z(void 0), G(void 0);
  }
  llE(() => {
    if (!d) return;
    let ie = !1;
    const re = n.applicationUserPersistentStorage,
      se = e.openAIKey(),
      oe = {
        hasCompletedImport: i.getBoolean(Til, qo.APPLICATION, !1),
        gatewayWasConfigured: !!re.openAIBaseUrl?.trim() && !!se?.trim()
      };
    return A(!1), Promise.all([l.getShellEnv(), a.getAvailability()]).then(([le, ce]) => {
      if (ie) return;
      const ae = Qps({
        openAIBaseUrl: re.openAIBaseUrl,
        openAIKey: se,
        localAgentBaseUrl: le.CURSOR_LOCAL_AGENT_BASE_URL,
        localAgentApiKey: le.CURSOR_LOCAL_AGENT_API_KEY,
        teamId: e.getTeamId()
      });
      _(ue => Zps({
        wasEdited: S.current,
        currentValue: ue,
        resolvedValue: ae.baseUrl
      })), y(ue => Zps({
        wasEdited: k.current,
        currentValue: ue,
        resolvedValue: ae.apiKey
      }));
      const de = ue => {
        const pe = i4f({
          ...oe,
          replacedChatCount: ue
        });
        M(pe.checkedByDefault), O(pe.label), j(pe.warning), A(!0);
      };
      switch (ce.kind) {
        case "available":
          de(ce.replacedChatCount);
          return;
        case "unavailable":
          M(!1);
          return;
        case "error":
          de(ce.replacedChatCount), T(ce.message);
          return;
        default:
          return ce;
      }
    }), () => {
      ie = !0;
    };
  }, [e, a, d, n, l, i]);
  const X = W5c(() => {
      t.closeLocalAgentConfigurationModal();
    }, [t]),
    ee = W5c(ie => {
      !ie && !$ && X();
    }, [X, $]),
    te = W5c(async () => {
      H(!0), T(void 0), z(P ? "Saving gateway settings\u2026" : void 0);
      try {
        if (!I || !P) {
          const re = await s4f({
            auth: e,
            storage: n,
            aiSettingsService: r,
            aiService: s
          }, {
            apiKey: b,
            baseUrl: g
          });
          if (re !== void 0) {
            T(re);
            return;
          }
          n4f({
            teamId: e.getTeamId(),
            storageService: i,
            setAutoRun: o.setComposerAutoRun.bind(o),
            setFullAutoRun: o.setComposerFullAutoRun.bind(o),
            setSmartModeAutoRun: o.setComposerSmartModeAutoRun.bind(o)
          }), X();
          return;
        }
        let ie = K;
        if (ie === void 0) {
          const re = await o4f({
            auth: e,
            reactiveStorage: n,
            storage: i
          }, {
            apiKey: b,
            baseUrl: g
          });
          if (re !== void 0) {
            z(void 0), T(re);
            return;
          }
          z("Importing data\u2026");
          const se = await a.stageImport({
            baseUrl: g,
            apiKey: b,
            defaultAgentRunMode: h?.defaultAgentRunMode
          });
          switch (se.kind) {
            case "staged":
              ie = se.relaunchToken, G(ie);
              break;
            case "source-running":
              z(void 0), T("Quit existing Cursor, then select Save again.");
              return;
            case "source-missing":
              z(void 0), A(!1), M(!1), T("No Cursor user data was found to import.");
              return;
            case "error":
              z(void 0), T(se.message);
              return;
            default:
              return se;
          }
        }
        z("Restarting Cursor\u2026"), await a.relaunchPreparedImport(ie), z(void 0), T("Restart was canceled. Select Save to try again.");
        return;
      } catch (ie) {
        z(void 0), T(ie instanceof Error ? ie.message : String(ie));
      } finally {
        H(!1);
      }
    }, [s, r, b, e, g, X, o, I, a, K, n, P, i]);
  return Rl.localMode ? l8e(xr, {
    "aria-label": "Configure local agent",
    backdropStylexStyles: uqs.dialogBackdrop,
    onOpenChange: ee,
    open: d,
    rootStylexStyles: uqs.dialogRoot,
    size: "xl",
    children: [l8e(xr.Header, {
      children: [l8e("div", {
        children: [I1e(xr.Title, {
          children: "Configure local agent"
        }), I1e(xr.Description, {
          children: Jps
        })]
      }), I1e(xr.Close, {})]
    }), l8e(xr.Content, {
      rootStyle: uqs.content,
      children: [l8e("div", {
        className: "glass-78zum5 glass-dt5ytf glass-ehausa",
        children: [I1e("div", {
          className: "glass-1wm8ruf glass-spwq11",
          children: "Base URL"
        }), I1e(ww, {
          "aria-label": "Base URL",
          disabled: $ || K !== void 0,
          onChange: ie => {
            S.current = !0, _(ie.target.value);
          },
          placeholder: oPn,
          spellCheck: !1,
          value: g
        })]
      }), l8e("div", {
        className: "glass-78zum5 glass-dt5ytf glass-ehausa",
        children: [I1e("div", {
          className: "glass-1wm8ruf glass-spwq11",
          children: "API Key"
        }), I1e(ww, {
          "aria-label": "API Key",
          disabled: $ || K !== void 0,
          onChange: ie => {
            k.current = !0, y(ie.target.value);
          },
          placeholder: "Enter your API key",
          spellCheck: !1,
          type: "password",
          value: b
        })]
      }), I ? l8e("label", {
        children: [I1e(X3, {
          "aria-label": N,
          checked: P,
          disabled: $ || K !== void 0,
          onCheckedChange: M,
          size: "sm"
        }), " ", N]
      }) : null, I && U ? I1e("div", {
        className: "glass-1wm8ruf glass-spwq11 glass-3wu3k6",
        children: U
      }) : null, W ? l8e("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
        children: [I1e(Ig, {
          "aria-hidden": !0,
          indeterminate: !0,
          size: "sm",
          variant: "ring"
        }), W]
      }) : null, w ? I1e("div", {
        className: "glass-1wm8ruf glass-spwq11 glass-13v7rt4",
        children: w
      }) : null, p ? l8e(xr.Description, {
        children: [p.text, f ? l8e(clE, {
          children: [" ", I1e("a", {
            href: f.url,
            onClick: ie => {
              ie.preventDefault(), c.open(st.parse(f.url), {
                openExternal: !0
              });
            },
            children: f.label
          })]
        }) : null]
      }) : null]
    }), l8e(xr.Footer, {
      children: [I1e(Fn, {
        disabled: $,
        onClick: X,
        variant: "secondary",
        children: "Cancel"
      }), I1e(Fn, {
        disabled: $,
        onClick: () => void te(),
        variant: "primary",
        children: "Save"
      })]
    })]
  }) : null;
}
var uqs,
  dlE = L({
    "local-agent-configuration-dialog.react.js"() {
      "use strict";

      E(), Rt(), Sn(), ym(), DEi(), Ja(), ME(), P2i(), jc(), NA(), Rs(), pIt(), Yy(), T1e(), Yn(), Bb(), fu(), uqs = {
        dialogBackdrop: {
          kY2c9j: "glass-ots6le",
          $$css: !0
        },
        dialogRoot: {
          kY2c9j: "glass-1wgdfok",
          $$css: !0
        },
        content: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-1jlwbde",
          $$css: !0
        }
      };
    }
  }),
  Olb = {};
fa(Olb, {
  InviteTeamMembersDialog: () => flE
});
import { useCallback as xrn, useEffect as hlE, useMemo as plE, useRef as Flb, useState as nqi } from "./react-runtime/react/esm-index-production.js";
import { jsx as L3e, jsxs as HDt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mlE(t) {
  return /\S+@\S+\.\S+/.test(t);
}
function flE({
  workspace: t
}) {
  const e = Qe(Y_),
    n = Qe(ts),
    i = Qe(Sb),
    r = ji(t, Zr),
    s = ji(t, Lc),
    o = YO(e.inviteModal),
    a = Flb(null),
    [l, c] = nqi(null),
    [u, d] = nqi(null),
    [h, p] = nqi(""),
    [f, g] = nqi(null),
    [_, b] = nqi(!1),
    [y, S, k] = Yie(2e3),
    w = n.getTeamId(),
    T = plE(() => h.split(",").map(H => H.trim()).filter(H => H.length > 0 && mlE(H)), [h]),
    I = _ || !w || T.length === 0;
  hlE(() => {
    if (!o || !w) return;
    let H = !1;
    return (async () => {
      try {
        const z = await (await n.dashboardClient()).getTeamInviteLink({
          teamId: w
        });
        if (H) return;
        z.inviteLink ? c(z.inviteLink) : d("Failed to fetch invite link.");
      } catch {
        H || d("Failed to fetch invite link.");
      }
    })(), () => {
      H = !0;
    };
  }, [o, n, w]);
  const A = Flb(0),
    P = xrn(() => {
      A.current += 1, c(null), d(null), p(""), g(null), b(!1), k(), e.closeInviteModal();
    }, [k, e]),
    M = xrn(H => {
      H || P();
    }, [P]),
    N = xrn(async () => {
      if (l) try {
        await i.writeText(l), S(), r.trackEvent("ide_settings.team_invite.link_copied", {
          source: "invite_modal"
        });
      } catch {}
    }, [r, i, l]),
    O = xrn(async () => {
      if (!w) return;
      const H = T;
      if (H.length === 0) return;
      b(!0), g(null);
      const W = Date.now(),
        z = A.current;
      try {
        const K = await n.dashboardClient();
        await Promise.all(H.map(Y => K.sendTeamInvite({
          teamId: w,
          email: Y,
          role: k2.MEMBER
        })));
        const G = Date.now() - W;
        G < 200 && (await new Promise(Y => setTimeout(Y, 200 - G))), r.trackEvent("ide_settings.team_invite.invites_sent", {
          source: "invite_modal",
          email_count: H.length,
          recipient_emails: H.join(",")
        }), A.current === z && P();
      } catch (K) {
        s.error("[glass] Failed to send team invites:", K), A.current === z && g("Failed to send invite(s). Please try again.");
      } finally {
        A.current === z && b(!1);
      }
    }, [r, n, P, s, w, T]),
    U = xrn(() => {
      O();
    }, [O]),
    j = xrn(H => {
      p(H.target.value);
    }, []),
    $ = xrn(H => {
      H.key === "Enter" && !I && U();
    }, [U, I]);
  return HDt(xr, {
    "aria-label": "Invite team members",
    backdropStylexStyles: G5c.dialogBackdrop,
    initialFocus: a,
    onOpenChange: M,
    open: o,
    rootStylexStyles: G5c.dialogRoot,
    size: "lg",
    children: [HDt(xr.Header, {
      children: [HDt("div", {
        children: [L3e(xr.Title, {
          children: "Invite team members"
        }), L3e(xr.Description, {
          children: "Share an invite link or send invites by email."
        })]
      }), L3e(xr.Close, {})]
    }), L3e(xr.Content, {
      children: HDt("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1jlwbde",
        children: [HDt("div", {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa",
          children: [L3e("div", {
            className: "glass-1wm8ruf glass-spwq11",
            children: "Invite link"
          }), HDt("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
            children: [L3e(ww, {
              "aria-label": "Invite link",
              readOnly: !0,
              value: w ? u ?? l ?? "Loading..." : "No team found for current account."
            }), L3e(Fn, {
              disabled: !l,
              onClick: N,
              variant: "secondary",
              children: y ? "Copied" : "Copy"
            })]
          })]
        }), HDt("div", {
          className: "glass-78zum5 glass-dt5ytf glass-ehausa",
          children: [L3e("div", {
            className: "glass-1wm8ruf glass-spwq11",
            children: "Invite by email"
          }), HDt("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
            children: [L3e(ww, {
              "aria-label": "Email addresses",
              onChange: j,
              onKeyDown: $,
              placeholder: "Email, comma separated",
              ref: a,
              value: h
            }), L3e(Fn, {
              disabled: I,
              onClick: U,
              variant: "primary",
              children: _ ? "Sending..." : "Send Invite"
            })]
          }), h.length > 0 && T.length === 0 && L3e("div", {
            className: "glass-17t3aaf glass-1wm8ruf glass-spwq11",
            children: "Enter at least one valid email address."
          }), f && L3e("div", {
            className: "glass-17t3aaf glass-1wm8ruf glass-spwq11",
            children: f
          })]
        })]
      })
    })]
  });
}
var G5c,
  glE = L({
    "invite-team-members-dialog.react.js"() {
      "use strict";

      E(), Rt(), Mu(), Ss(), Rs(), Yy(), T1e(), Yn(), _Be(), S1(), Cu(), G5c = {
        dialogBackdrop: {
          kY2c9j: "glass-ots6le",
          $$css: !0
        },
        dialogRoot: {
          kY2c9j: "glass-1wgdfok",
          kzqmXN: "glass-kea9vy",
          $$css: !0
        }
      };
    }
  }),
  Blb = {};
fa(Blb, {
  ManageSharingDialog: () => _lE
});
import { useCallback as q5c, useId as vlE, useState as WDt } from "./react-runtime/react/esm-index-production.js";
import { jsx as WU, jsxs as GDt } from "./react-runtime/react/esm-jsx-runtime-production.js";