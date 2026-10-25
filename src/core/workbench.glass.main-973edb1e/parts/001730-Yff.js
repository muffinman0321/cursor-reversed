function Yff(t) {
  const e = Kjk(103),
    {
      allowlist: n,
      disabled: i,
      errorMessage: r,
      focusRequestVersion: s,
      hasTeam: o,
      inheritedSettingsLabel: a,
      isLockedByAdmin: l,
      isSaving: c,
      mode: u,
      onClearMode: d,
      onManageTeamSettings: h,
      onManageUserSettings: p,
      onSaveAllowlist: f,
      onSelectMode: g,
      suggestedDomains: _,
      teamMode: b
    } = t,
    y = l && b !== void 0 ? b : u,
    S = y ?? void 0;
  let k;
  e[0] !== S || e[1] !== l ? (k = !l && gjk(S), e[0] = S, e[1] = l, e[2] = k) : k = e[2];
  const w = k,
    T = i || c || l;
  let I;
  e[3] !== n || e[4] !== _ ? (I = Pff(DPe([...n, ..._])), e[3] = n, e[4] = _, e[5] = I) : I = e[5];
  const A = I,
    [P, M] = das(A),
    [N, O] = das(!1),
    [U, j] = das(!1),
    [$, H] = das(void 0),
    W = Kff(null),
    z = Kff(null),
    K = N ? P : A;
  let G;
  e[6] !== K ? (G = fjk(K), e[6] = K, e[7] = G) : G = e[7];
  const Y = G;
  let Q;
  e[8] !== n || e[9] !== Y ? (Q = Mff(n, Y), e[8] = n, e[9] = Y, e[10] = Q) : Q = e[10];
  const X = !Q,
    ee = y ?? has;
  let te;
  e[11] !== a ? (te = {
    label: a,
    value: has
  }, e[11] = a, e[12] = te) : te = e[12];
  let ie;
  if (e[13] !== a || e[14] !== te) {
    let mt;
    e[16] !== a ? (mt = bt => ({
      label: vjk(bt, a),
      value: bt
    }), e[16] = a, e[17] = mt) : mt = e[17], ie = [te, ...Xff.map(mt)], e[13] = a, e[14] = te, e[15] = ie;
  } else ie = e[15];
  const re = ie;
  let se;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (se = mt => {
    const bt = mt?.querySelector("button");
    if (!(bt instanceof HTMLButtonElement)) return;
    const It = bt.getBoundingClientRect().width;
    H(Et => Et === It ? Et : It);
  }, e[18] = se) : se = e[18];
  const oe = se;
  let le;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (le = mt => {
    z.current = mt, oe(mt);
  }, e[19] = le) : le = e[19];
  const ce = le;
  let ae;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (ae = mt => {
    mt && oe(z.current);
  }, e[20] = ae) : ae = e[20];
  const de = ae;
  let ue;
  e[21] !== d || e[22] !== g ? (ue = mt => {
    if (mt === has) {
      d();
      return;
    }
    g(mt);
  }, e[21] = d, e[22] = g, e[23] = ue) : ue = e[23];
  const pe = ue;
  let me, fe;
  e[24] !== s ? (me = () => {
    if (s === 0) return;
    W.current?.scrollIntoView({
      block: "nearest"
    });
    const mt = z.current?.querySelector("button");
    mt instanceof HTMLButtonElement && mt.focus();
  }, fe = [s], e[24] = s, e[25] = me, e[26] = fe) : (me = e[25], fe = e[26]), Yjk(me, fe);
  let be;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (be = yJ(Jt, {
    color: "primary",
    size: "md",
    children: "Network Access Settings"
  }), e[27] = be) : be = e[27];
  let ge;
  e[28] !== l ? (ge = l ? yJ(Jt, {
    color: "secondary",
    size: "sm",
    children: "Locked by admin"
  }) : null, e[28] = l, e[29] = ge) : ge = e[29];
  let _e;
  e[30] !== ge ? (_e = aEt("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa cursor-ui-4jlmx6",
    children: [be, ge]
  }), e[30] = ge, e[31] = _e) : _e = e[31];
  let Ee;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (Ee = {
    className: "cursor-ui-h8yej3 cursor-ui-1fgtraw cursor-ui-exx8yu cursor-ui-18d9i69"
  }, e[32] = Ee) : Ee = e[32];
  let ye;
  e[33] !== pe ? (ye = mt => {
    mt !== null && pe(mt);
  }, e[33] = pe, e[34] = ye) : ye = e[34];
  let Te;
  e[35] !== T || e[36] !== re || e[37] !== ee || e[38] !== $ || e[39] !== ye ? (Te = yJ("div", {
    ref: ce,
    className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1t1x2f9 cursor-ui-euugli",
    children: yJ(F1, {
      "aria-label": "Network access mode",
      className: Ee.className,
      contentWidth: $,
      disabled: T,
      hug: !1,
      onValueChange: ye,
      onOpenChange: de,
      options: re,
      size: "lg",
      value: ee,
      variant: "outline"
    })
  }), e[35] = T, e[36] = re, e[37] = ee, e[38] = $, e[39] = ye, e[40] = Te) : Te = e[40];
  let Ce;
  e[41] !== T || e[42] !== w ? (Ce = w ? yJ(Fn, {
    className: "cursor-ui-1fgtraw",
    disabled: T,
    onClick: () => j(!0),
    size: "md",
    variant: "outline",
    children: "Edit Allowlist"
  }) : null, e[41] = T, e[42] = w, e[43] = Ce) : Ce = e[43];
  let De;
  e[44] !== Te || e[45] !== Ce ? (De = aEt("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-1nhvcw1 cursor-ui-h8yej3",
    children: [Te, Ce]
  }), e[44] = Te, e[45] = Ce, e[46] = De) : De = e[46];
  const Re = o ? "Builds on user or team network access. Manage in" : "Builds on user network access. Manage in";
  let Me;
  e[47] !== Re ? (Me = yJ(Jt, {
    color: "secondary",
    size: "sm",
    children: Re
  }), e[47] = Re, e[48] = Me) : Me = e[48];
  let Fe;
  e[49] !== p ? (Fe = yJ("button", {
    onClick: p,
    type: "button",
    className: "cursor-ui-1717udv cursor-ui-c342km cursor-ui-ng3xce cursor-ui-1r7ld26 cursor-ui-jbqb8w cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-1wm8ruf cursor-ui-t0b8zv",
    children: "user settings"
  }), e[49] = p, e[50] = Fe) : Fe = e[50];
  let we;
  e[51] !== o || e[52] !== h ? (we = o ? aEt(Vjk, {
    children: [yJ(Jt, {
      color: "secondary",
      size: "sm",
      children: "or"
    }), yJ("button", {
      onClick: h,
      type: "button",
      className: "cursor-ui-1717udv cursor-ui-c342km cursor-ui-ng3xce cursor-ui-1r7ld26 cursor-ui-jbqb8w cursor-ui-1wd3ewq cursor-ui-1ypdohk cursor-ui-1wm8ruf cursor-ui-t0b8zv",
      children: "team settings"
    })]
  }) : null, e[51] = o, e[52] = h, e[53] = we) : we = e[53];
  let $e;
  e[54] === Symbol.for("react.memo_cache_sentinel") ? ($e = yJ(Jt, {
    color: "secondary",
    size: "sm",
    children: "."
  }), e[54] = $e) : $e = e[54];
  let Le;
  e[55] !== Me || e[56] !== Fe || e[57] !== we ? (Le = aEt("div", {
    className: "cursor-ui-78zum5 cursor-ui-1pha0wt cursor-ui-11twubx cursor-ui-1a02dak",
    children: [Me, Fe, we, $e]
  }), e[55] = Me, e[56] = Fe, e[57] = we, e[58] = Le) : Le = e[58];
  let qe;
  e[59] !== r ? (qe = r !== void 0 ? yJ(Jt, {
    color: "red",
    size: "sm",
    children: r
  }) : null, e[59] = r, e[60] = qe) : qe = e[60];
  const Ue = !c,
    Pe = !c;
  let Oe;
  e[61] !== A || e[62] !== c ? (Oe = mt => {
    !mt && !c && (O(!1), M(A), j(!1));
  }, e[61] = A, e[62] = c, e[63] = Oe) : Oe = e[63];
  let Je;
  e[64] === Symbol.for("react.memo_cache_sentinel") ? (Je = yJ(xr.Header, {
    title: "Domain Allowlist",
    children: yJ(xr.Close, {})
  }), e[64] = Je) : Je = e[64];
  let it;
  e[65] === Symbol.for("react.memo_cache_sentinel") ? (it = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn"
  }, e[65] = it) : it = e[65];
  let rt;
  e[66] === Symbol.for("react.memo_cache_sentinel") ? (rt = mt => {
    O(!0), M(mt.currentTarget.value);
  }, e[66] = rt) : rt = e[66];
  let Ke;
  e[67] !== K ? (Ke = yJ(Fu.Textarea, {
    "aria-label": "Domain allowlist",
    autoResize: !0,
    maxRows: 4,
    minRows: 4,
    onChange: rt,
    placeholder: `api.example.com
*.example.com`,
    spellCheck: !1,
    value: K
  }), e[67] = K, e[68] = Ke) : Ke = e[68];
  let nt;
  e[69] !== c || e[70] !== Ke ? (nt = yJ(Fu.Root, {
    disabled: c,
    layout: "textarea",
    size: "lg",
    children: Ke
  }), e[69] = c, e[70] = Ke, e[71] = nt) : nt = e[71];
  let ze;
  e[72] === Symbol.for("react.memo_cache_sentinel") ? (ze = yJ(Jt, {
    color: "secondary",
    size: "sm",
    children: "One domain per line. Wildcards are supported."
  }), e[72] = ze) : ze = e[72];
  let ct;
  e[73] !== nt ? (ct = aEt(xr.Content, {
    className: it.className,
    children: [nt, ze]
  }), e[73] = nt, e[74] = ct) : ct = e[74];
  let ht;
  e[75] !== A ? (ht = () => {
    O(!1), M(A), j(!1);
  }, e[75] = A, e[76] = ht) : ht = e[76];
  let xe;
  e[77] !== c || e[78] !== ht ? (xe = yJ(Fn, {
    disabled: c,
    onClick: ht,
    size: "md",
    variant: "secondary",
    children: "Cancel"
  }), e[77] = c, e[78] = ht, e[79] = xe) : xe = e[79];
  const lt = c || !X;
  let He;
  e[80] !== f || e[81] !== Y ? (He = () => {
    f(Y), O(!1), M(Pff(Y)), j(!1);
  }, e[80] = f, e[81] = Y, e[82] = He) : He = e[82];
  const Ne = c ? "Saving..." : "Save";
  let tt;
  e[83] !== lt || e[84] !== He || e[85] !== Ne ? (tt = yJ(Fn, {
    disabled: lt,
    onClick: He,
    size: "md",
    variant: "primary",
    children: Ne
  }), e[83] = lt, e[84] = He, e[85] = Ne, e[86] = tt) : tt = e[86];
  let ot;
  e[87] !== xe || e[88] !== tt ? (ot = aEt(xr.Footer, {
    children: [xe, tt]
  }), e[87] = xe, e[88] = tt, e[89] = ot) : ot = e[89];
  let gt;
  e[90] !== U || e[91] !== Ue || e[92] !== Pe || e[93] !== Oe || e[94] !== ct || e[95] !== ot ? (gt = aEt(xr, {
    closeOnBackdropClick: Ue,
    closeOnEscape: Pe,
    onOpenChange: Oe,
    open: U,
    size: "md",
    children: [Je, ct, ot]
  }), e[90] = U, e[91] = Ue, e[92] = Pe, e[93] = Oe, e[94] = ct, e[95] = ot, e[96] = gt) : gt = e[96];
  let pt;
  return e[97] !== _e || e[98] !== De || e[99] !== Le || e[100] !== qe || e[101] !== gt ? (pt = aEt("section", {
    ref: W,
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-ehausa cursor-ui-h8yej3",
    children: [_e, De, Le, qe, gt]
  }), e[97] = _e, e[98] = De, e[99] = Le, e[100] = qe, e[101] = gt, e[102] = pt) : pt = e[102], pt;
}
var has,
  Xff,
  Qff = L({
    "EnvironmentSetupNetworkSection.js"() {
      "use strict";

      E(), Rt(), _al(), has = "__inherit_settings__", Xff = ["allow_all", "parent_plus_network_settings", "default_with_network_settings", "network_settings_only"];
    }
  });
import { jsx as Bat, jsxs as Zff } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Xjk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Qjk } from "./react-runtime/react/esm-index-production.js";
function Zjk(t) {
  const e = Xjk(14);
  let n, i, r;
  e[0] !== t ? ({
    closeOnEscape: r,
    onClose: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = r === void 0 ? !0 : r,
    o = Qjk(null);
  let a;
  e[4] !== s ? (a = {
    enabled: s,
    targetRef: o
  }, e[4] = s, e[5] = a) : a = e[5], ESi(n, a);
  let l;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (l = Bat(gi.HeaderContent, {
    children: Bat(gi.HeaderTitle, {
      tone: "muted",
      truncate: !0,
      children: "Network Access"
    })
  }), e[6] = l) : l = e[6];
  let c;
  e[7] !== n ? (c = Zff(gi.Header, {
    children: [l, Bat(gi.HeaderTrailing, {
      children: Bat(gi.HeaderCloseButton, {
        "aria-label": "Close network access tray",
        onClick: n
      })
    })]
  }), e[7] = n, e[8] = c) : c = e[8];
  let u;
  e[9] !== i ? (u = Bat(gi.Body, {
    children: Bat("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-t7dq6l cursor-ui-2lwn1j cursor-ui-b3r6kr",
      children: Bat("div", {
        className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1t1x2f9 cursor-ui-dt5ytf cursor-ui-1jlwbde cursor-ui-2lwn1j cursor-ui-1rea2x4 cursor-ui-1t8xvyj cursor-ui-usxwy5",
        children: Bat(Yff, {
          ...i
        })
      })
    })
  }), e[9] = i, e[10] = u) : u = e[10];
  let d;
  return e[11] !== c || e[12] !== u ? (d = Bat("div", {
    ref: o,
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-h8yej3 cursor-ui-t7dq6l cursor-ui-cwfpss cursor-ui-2lwn1j",
    children: Zff(gi.Root, {
      maxHeight: 360,
      size: "content",
      children: [c, u]
    })
  }), e[11] = c, e[12] = u, e[13] = d) : d = e[13], d;
}
var Jjk = L({
  "EnvironmentSetupNetworkTray.js"() {
    "use strict";

    E(), Rt(), Qff();
  }
});
import { jsx as aze, jsxs as Jff } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as wal } from "./react-runtime/react/esm-compiler-runtime-production.js";
function egf(t) {
  const e = wal(13),
    {
      disabled: n,
      frame: i,
      hug: r,
      onChange: s,
      showBuildSecret: o,
      size: a,
      value: l,
      variant: c
    } = t,
    u = r === void 0 ? !1 : r,
    d = a === void 0 ? "lg" : a;
  let h;
  e[0] !== o ? (h = Sjk(o).map(e$k), e[0] = o, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== s ? (f = _ => {
    _ !== null && s(_);
  }, e[2] = s, e[3] = f) : f = e[3];
  let g;
  return e[4] !== n || e[5] !== i || e[6] !== u || e[7] !== p || e[8] !== d || e[9] !== f || e[10] !== l || e[11] !== c ? (g = aze(F1, {
    contentWidth: 160,
    disabled: n,
    frame: i,
    hug: u,
    onValueChange: f,
    options: p,
    size: d,
    value: l,
    variant: c
  }), e[4] = n, e[5] = i, e[6] = u, e[7] = p, e[8] = d, e[9] = f, e[10] = l, e[11] = c, e[12] = g) : g = e[12], g;
}
function e$k(t) {
  return {
    label: t.label,
    value: t.value,
    tooltip: aze(tgf, {
      level: t.value
    })
  };
}
function t$k(t) {
  const e = wal(13),
    {
      level: n
    } = t;
  let i;
  e[0] !== n ? (i = FVt(n), e[0] = n, e[1] = i) : i = e[1];
  const r = `About ${i}`;
  let s;
  e[2] !== n ? (s = aze(tgf, {
    level: n
  }), e[2] = n, e[3] = s) : s = e[3];
  let o;
  e[4] !== n ? (o = FVt(n), e[4] = n, e[5] = o) : o = e[5];
  const a = `About ${o}`;
  let l;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (l = aze($t, {
    color: "tertiary",
    name: "info",
    size: "sm"
  }), e[6] = l) : l = e[6];
  let c;
  e[7] !== a ? (c = aze("span", {
    "aria-label": a,
    role: "img",
    className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4",
    children: l
  }), e[7] = a, e[8] = c) : c = e[8];
  let u;
  return e[9] !== r || e[10] !== s || e[11] !== c ? (u = aze(vB, {
    "aria-label": r,
    content: s,
    placement: "right",
    surfaceStyle: ngf.previewCardSurface,
    width: "max-content",
    children: c
  }), e[9] = r, e[10] = s, e[11] = c, e[12] = u) : u = e[12], u;
}
function tgf(t) {
  const e = wal(16),
    {
      level: n
    } = t;
  let i, r, s, o, a;
  if (e[0] !== n) {
    const u = yjk(n);
    i = to, o = FVt(n);
    const d = bjk(n);
    e[6] !== d ? (a = aze(Jt, {
      color: "secondary",
      size: "sm",
      children: d
    }), e[6] = d, e[7] = a) : a = e[7], r = "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-11twubx cursor-ui-1om1abp", s = u.map(n$k), e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a;
  } else i = e[1], r = e[2], s = e[3], o = e[4], a = e[5];
  let l;
  e[8] !== r || e[9] !== s ? (l = aze("div", {
    className: r,
    children: s
  }), e[8] = r, e[9] = s, e[10] = l) : l = e[10];
  let c;
  return e[11] !== i || e[12] !== o || e[13] !== a || e[14] !== l ? (c = Jff(i, {
    title: o,
    children: [a, l]
  }), e[11] = i, e[12] = o, e[13] = a, e[14] = l, e[15] = c) : c = e[15], c;
}
function n$k(t) {
  return Jff("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx",
    children: [aze($t, {
      "aria-hidden": !0,
      color: t.enabled ? "green" : "tertiary",
      name: t.enabled ? "check" : "x",
      size: "sm"
    }), aze(Jt, {
      color: "secondary",
      size: "sm",
      children: t.label
    })]
  }, t.key);
}
var ngf,
  igf = L({
    "EnvironmentSetupSecretLevelSelect.js"() {
      "use strict";

      E(), Rt(), cas(), ngf = {
        previewCardSurface: {
          ks0D6T: "cursor-ui-w5ewwj",
          $$css: !0
        }
      };
    }
  });
import { jsxs as lze, jsx as DE, Fragment as Cal } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Tal } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rgf(t) {
  const e = Tal(109),
    {
      allowSaveWithoutEntries: n,
      applyToRepos: i,
      environmentName: r,
      errorMessage: s,
      existingSecretNames: o,
      hasTeam: a,
      isOpen: l,
      isSaveDisabled: c,
      isSaving: u,
      isTeamPermissionRestricted: d,
      onApplyToReposChange: h,
      onClose: p,
      onOpenDocs: f,
      onPermissionChange: g,
      onRowsChange: _,
      onSave: b,
      parsedEntriesCount: y,
      permission: S,
      presentation: k,
      repoOptions: w,
      rows: T,
      showBuildSecret: I
    } = t,
    A = n === void 0 ? !1 : n,
    P = c === void 0 ? !1 : c,
    M = d === void 0 ? !1 : d,
    N = k === void 0 ? "dialog" : k,
    O = S === "environment",
    U = !O && i !== null && i.length === 0,
    j = !P && !u && !U && (y > 0 || A);
  let $;
  e[0] !== a || e[1] !== M ? ($ = a && !M ? [{
    label: "Team",
    value: "team"
  }] : [], e[0] = a, e[1] = M, e[2] = $) : $ = e[2];
  let H;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (H = {
    label: "Personal",
    value: "personal"
  }, e[3] = H) : H = e[3];
  let W;
  e[4] !== r ? (W = r !== void 0 ? [{
    label: "Environment",
    value: "environment"
  }] : [], e[4] = r, e[5] = W) : W = e[5];
  let z;
  e[6] !== $ || e[7] !== W ? (z = [...$, H, ...W], e[6] = $, e[7] = W, e[8] = z) : z = e[8];
  const K = z;
  let G;
  e[9] !== _ || e[10] !== T ? (G = (nt, ze) => {
    const ct = T.map(ht => ht.id === nt ? {
      ...ht,
      ...ze
    } : ht);
    _(ct);
  }, e[9] = _, e[10] = T, e[11] = G) : G = e[11];
  const Y = G;
  let Q;
  e[12] !== _ || e[13] !== T ? (Q = nt => {
    _(T.filter(ze => ze.id !== nt));
  }, e[12] = _, e[13] = T, e[14] = Q) : Q = e[14];
  const X = Q;
  let ee;
  e[15] !== _ || e[16] !== T ? (ee = (nt, ze) => {
    const ct = ze.clipboardData.getData("text");
    if (!ct.includes("=")) return;
    const ht = Ijk(ct);
    ht.length !== 0 && (ze.preventDefault(), _(kjk(T, nt, ht)));
  }, e[15] = _, e[16] = T, e[17] = ee) : ee = e[17];
  const te = ee;
  let ie;
  e[18] !== j || e[19] !== b ? (ie = nt => {
    nt.key !== "Enter" || nt.shiftKey || nt.altKey || nt.ctrlKey || nt.metaKey || nt.nativeEvent.isComposing || !j || (nt.preventDefault(), b());
  }, e[18] = j, e[19] = b, e[20] = ie) : ie = e[20];
  const re = ie;
  let se;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (se = DE(Jt, {
    className: "cursor-ui-1xlntvz",
    color: "secondary",
    size: "sm",
    children: "Name"
  }), e[21] = se) : se = e[21];
  let oe;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (oe = DE(Jt, {
    className: "cursor-ui-1xlntvz",
    color: "secondary",
    size: "sm",
    children: "Value"
  }), e[22] = oe) : oe = e[22];
  let le, ce;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (le = DE(Jt, {
    className: "cursor-ui-1xlntvz",
    color: "secondary",
    size: "sm",
    children: "Type"
  }), ce = DE("span", {
    className: "cursor-ui-1xlntvz"
  }), e[23] = le, e[24] = ce) : (le = e[23], ce = e[24]);
  let ae;
  if (e[25] !== o || e[26] !== te || e[27] !== re || e[28] !== u || e[29] !== X || e[30] !== T || e[31] !== I || e[32] !== Y) {
    let nt;
    e[34] !== o || e[35] !== te || e[36] !== re || e[37] !== u || e[38] !== X || e[39] !== I || e[40] !== Y ? (nt = ze => {
      const ct = !u && o.has(ze.name.trim());
      return DE(i$k, {
        isDuplicate: ct,
        isSaving: u,
        onDelete: () => X(ze.id),
        onInputKeyDown: re,
        onLevelChange: ht => Y(ze.id, {
          level: ht
        }),
        onNameChange: ht => Y(ze.id, {
          name: ht
        }),
        onNamePaste: ht => te(ze.id, ht),
        onValueChange: ht => Y(ze.id, {
          value: ht
        }),
        row: ze,
        showBuildSecret: I
      }, ze.id);
    }, e[34] = o, e[35] = te, e[36] = re, e[37] = u, e[38] = X, e[39] = I, e[40] = Y, e[41] = nt) : nt = e[41], ae = T.map(nt), e[25] = o, e[26] = te, e[27] = re, e[28] = u, e[29] = X, e[30] = T, e[31] = I, e[32] = Y, e[33] = ae;
  } else ae = e[33];
  let de;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (de = DE(Jt, {
    className: "cursor-ui-427cgg cursor-ui-13ly8rp cursor-ui-1xpa7k cursor-ui-1xlntvz cursor-ui-1uhho1l",
    color: "tertiary",
    size: "sm",
    children: "Tip: you can paste your .env into the name input"
  }), e[42] = de) : de = e[42];
  let ue;
  e[43] !== ae ? (ue = lze("div", {
    className: "cursor-ui-rvj5dj cursor-ui-o7z09w cursor-ui-7a106z cursor-ui-4r3nzd cursor-ui-xs79tx",
    children: [se, oe, le, ce, ae, de]
  }), e[43] = ae, e[44] = ue) : ue = e[44];
  let pe;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (pe = DE(Jt, {
    color: "primary",
    size: "md",
    children: "Permission"
  }), e[45] = pe) : pe = e[45];
  let me;
  e[46] !== u || e[47] !== g || e[48] !== S || e[49] !== K ? (me = lze("div", {
    className: "cursor-ui-rvj5dj cursor-ui-97mirn cursor-ui-6s0dn4 cursor-ui-1oot3zn",
    children: [pe, K.length > 1 ? DE(F1, {
      disabled: u,
      hug: !1,
      onValueChange: nt => {
        nt !== null && g(nt);
      },
      options: K,
      size: "lg",
      value: S
    }) : DE(Jt, {
      color: "secondary",
      size: "md",
      children: K[0]?.label ?? "Personal"
    })]
  }), e[46] = u, e[47] = g, e[48] = S, e[49] = K, e[50] = me) : me = e[50];
  const fe = U ? "Select at least one repository." : void 0;
  let be;
  e[51] !== i || e[52] !== O || e[53] !== u || e[54] !== h || e[55] !== w || e[56] !== fe ? (be = DE(r$k, {
    applyToRepos: i,
    disabled: u,
    errorMessage: fe,
    isEnvironmentScoped: O,
    onChange: h,
    repoOptions: w
  }), e[51] = i, e[52] = O, e[53] = u, e[54] = h, e[55] = w, e[56] = fe, e[57] = be) : be = e[57];
  let ge;
  e[58] !== s ? (ge = s !== void 0 ? DE(Jt, {
    color: "red",
    size: "sm",
    children: s
  }) : null, e[58] = s, e[59] = ge) : ge = e[59];
  let _e;
  e[60] !== ue || e[61] !== me || e[62] !== be || e[63] !== ge ? (_e = lze(Cal, {
    children: [ue, me, be, ge]
  }), e[60] = ue, e[61] = me, e[62] = be, e[63] = ge, e[64] = _e) : _e = e[64];
  const Ee = _e;
  let ye;
  e[65] !== f ? (ye = DE(Fn, {
    onClick: f,
    size: "sm",
    variant: "text",
    children: "View docs"
  }), e[65] = f, e[66] = ye) : ye = e[66];
  const Te = ye;
  let Ce;
  e[67] !== u || e[68] !== p ? (Ce = DE(Fn, {
    disabled: u,
    onClick: p,
    size: "md",
    variant: "secondary",
    children: "Cancel"
  }), e[67] = u, e[68] = p, e[69] = Ce) : Ce = e[69];
  const De = Ce,
    Re = !j,
    Me = u ? "Saving..." : "Save";
  let Fe;
  e[70] !== b || e[71] !== Re || e[72] !== Me ? (Fe = DE(Fn, {
    disabled: Re,
    onClick: b,
    size: "md",
    variant: "primary",
    children: Me
  }), e[70] = b, e[71] = Re, e[72] = Me, e[73] = Fe) : Fe = e[73];
  const we = Fe;
  let $e;
  e[74] !== De || e[75] !== we || e[76] !== Te ? ($e = lze(Cal, {
    children: [Te, De, we]
  }), e[74] = De, e[75] = we, e[76] = Te, e[77] = $e) : $e = e[77];
  const Le = $e;
  if (N === "tray") {
    if (!l) return null;
    let nt;
    e[78] === Symbol.for("react.memo_cache_sentinel") ? (nt = DE(gi.HeaderContent, {
      children: DE(gi.HeaderTitle, {
        tone: "muted",
        children: "Add Secrets"
      })
    }), e[78] = nt) : nt = e[78];
    let ze;
    e[79] !== u || e[80] !== p ? (ze = lze(gi.Header, {
      children: [nt, DE(gi.HeaderTrailing, {
        children: DE(gi.HeaderCloseButton, {
          "aria-label": "Close add secrets",
          disabled: u,
          onClick: p
        })
      })]
    }), e[79] = u, e[80] = p, e[81] = ze) : ze = e[81];
    let ct;
    e[82] !== Ee ? (ct = DE(gi.Body, {
      children: DE("div", {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn cursor-ui-13ly8rp cursor-ui-1xlntvz",
        children: Ee
      })
    }), e[82] = Ee, e[83] = ct) : ct = e[83];
    let ht;
    e[84] !== De || e[85] !== we || e[86] !== Te ? (ht = DE(gi.Footer, {
      showBorder: !0,
      primaryAction: we,
      secondaryAction: De,
      tertiaryAction: Te
    }), e[84] = De, e[85] = we, e[86] = Te, e[87] = ht) : ht = e[87];
    let xe;
    return e[88] !== l || e[89] !== ze || e[90] !== ct || e[91] !== ht ? (xe = lze(gi.Root, {
      maxHeight: 520,
      size: "content",
      visible: l,
      children: [ze, ct, ht]
    }), e[88] = l, e[89] = ze, e[90] = ct, e[91] = ht, e[92] = xe) : xe = e[92], xe;
  }
  const qe = !u,
    Ue = !u;
  let Pe;
  e[93] !== u || e[94] !== p ? (Pe = nt => {
    !nt && !u && p();
  }, e[93] = u, e[94] = p, e[95] = Pe) : Pe = e[95];
  let Oe;
  e[96] === Symbol.for("react.memo_cache_sentinel") ? (Oe = DE(xr.Header, {
    title: "Add Secrets",
    children: DE(xr.Close, {})
  }), e[96] = Oe) : Oe = e[96];
  let Je;
  e[97] === Symbol.for("react.memo_cache_sentinel") ? (Je = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn"
  }, e[97] = Je) : Je = e[97];
  let it;
  e[98] !== Ee ? (it = DE(xr.Content, {
    className: Je.className,
    children: Ee
  }), e[98] = Ee, e[99] = it) : it = e[99];
  let rt;
  e[100] !== Le ? (rt = DE(xr.Footer, {
    children: Le
  }), e[100] = Le, e[101] = rt) : rt = e[101];
  let Ke;
  return e[102] !== l || e[103] !== qe || e[104] !== Ue || e[105] !== Pe || e[106] !== it || e[107] !== rt ? (Ke = lze(xr, {
    closeOnBackdropClick: qe,
    closeOnEscape: Ue,
    onOpenChange: Pe,
    open: l,
    size: "xxl",
    children: [Oe, it, rt]
  }), e[102] = l, e[103] = qe, e[104] = Ue, e[105] = Pe, e[106] = it, e[107] = rt, e[108] = Ke) : Ke = e[108], Ke;
}
function i$k(t) {
  const e = Tal(45),
    {
      isDuplicate: n,
      isSaving: i,
      onDelete: r,
      onInputKeyDown: s,
      onLevelChange: o,
      onNameChange: a,
      onNamePaste: l,
      onValueChange: c,
      row: u,
      showBuildSecret: d
    } = t;
  let h;
  e[0] !== u ? (h = las(u), e[0] = u, e[1] = h) : h = e[1];
  const p = h;
  let f;
  e[2] !== u.level || e[3] !== d ? (f = Dff({
    level: u.level,
    showBuildSecret: d
  }), e[2] = u.level, e[3] = d, e[4] = f) : f = e[4];
  const g = f;
  let _;
  e[5] !== a ? (_ = O => a(O.currentTarget.value), e[5] = a, e[6] = _) : _ = e[6];
  let b;
  e[7] !== s || e[8] !== l || e[9] !== u.name || e[10] !== _ ? (b = DE(Fu.Input, {
    "aria-label": "Secret name",
    "data-1p-ignore": !0,
    "data-form-type": "other",
    "data-lpignore": "true",
    onChange: _,
    onKeyDown: s,
    onPaste: l,
    placeholder: "SECRET_NAME",
    spellCheck: !1,
    value: u.name
  }), e[7] = s, e[8] = l, e[9] = u.name, e[10] = _, e[11] = b) : b = e[11];
  let y;
  e[12] !== i || e[13] !== b ? (y = DE(Fu.Root, {
    disabled: i,
    mono: !0,
    size: "md",
    variant: "unfilled",
    children: b
  }), e[12] = i, e[13] = b, e[14] = y) : y = e[14];
  let S;
  e[15] !== n ? (S = n ? DE(Cs, {
    content: "A secret with this name already exists in this scope.",
    placement: "top",
    children: DE("span", {
      "aria-label": "A secret with this name already exists in this scope.",
      role: "img",
      children: DE($t, {
        color: "yellow",
        name: "info",
        size: "sm"
      })
    })
  }) : null, e[15] = n, e[16] = S) : S = e[16];
  let k;
  e[17] !== y || e[18] !== S ? (k = lze("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-e0p6wg cursor-ui-6s0dn4 cursor-ui-kh2ocl cursor-ui-11twubx cursor-ui-13ly8rp cursor-ui-1xlntvz",
    children: [y, S]
  }), e[17] = y, e[18] = S, e[19] = k) : k = e[19];
  let w;
  e[20] !== c ? (w = O => c(O.currentTarget.value), e[20] = c, e[21] = w) : w = e[21];
  let T;
  e[22] !== s || e[23] !== u.value || e[24] !== w ? (T = DE(Fu.Input, {
    "aria-label": "Secret value",
    autoComplete: "one-time-code",
    "data-1p-ignore": !0,
    "data-form-type": "other",
    "data-lpignore": "true",
    onChange: w,
    onKeyDown: s,
    placeholder: "Secret value",
    type: "password",
    value: u.value
  }), e[22] = s, e[23] = u.value, e[24] = w, e[25] = T) : T = e[25];
  let I;
  e[26] !== i || e[27] !== T ? (I = DE("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-e0p6wg cursor-ui-6s0dn4 cursor-ui-kh2ocl cursor-ui-11twubx cursor-ui-13ly8rp cursor-ui-1xlntvz",
    children: DE(Fu.Root, {
      disabled: i,
      size: "md",
      variant: "unfilled",
      children: T
    })
  }), e[26] = i, e[27] = T, e[28] = I) : I = e[28];
  let A;
  e[29] !== i || e[30] !== o || e[31] !== d || e[32] !== g ? (A = DE("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-e0p6wg cursor-ui-6s0dn4 cursor-ui-kh2ocl cursor-ui-11twubx cursor-ui-13ly8rp cursor-ui-1xlntvz",
    children: DE(egf, {
      disabled: i,
      frame: "content",
      hug: !0,
      onChange: o,
      showBuildSecret: d,
      size: "md",
      value: g,
      variant: "text"
    })
  }), e[29] = i, e[30] = o, e[31] = d, e[32] = g, e[33] = A) : A = e[33];
  let P;
  e[34] !== p || e[35] !== i || e[36] !== r ? (P = p ? null : DE(co, {
    "aria-label": "Delete row",
    disabled: i,
    frame: "content",
    icon: "minus",
    onClick: r,
    size: "md",
    iconSize: "base",
    variant: "ghost"
  }), e[34] = p, e[35] = i, e[36] = r, e[37] = P) : P = e[37];
  let M;
  e[38] !== P ? (M = DE("div", {
    className: "cursor-ui-euugli cursor-ui-kh2ocl cursor-ui-11twubx cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-78zum5 cursor-ui-l56j7k cursor-ui-6s0dn4 cursor-ui-e0p6wg",
    children: P
  }), e[38] = P, e[39] = M) : M = e[39];
  let N;
  return e[40] !== I || e[41] !== A || e[42] !== M || e[43] !== k ? (N = lze(Cal, {
    children: [k, I, A, M]
  }), e[40] = I, e[41] = A, e[42] = M, e[43] = k, e[44] = N) : N = e[44], N;
}
function r$k(t) {
  const e = Tal(8),
    {
      applyToRepos: n,
      disabled: i,
      errorMessage: r,
      isEnvironmentScoped: s,
      onChange: o,
      repoOptions: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = DE(Jt, {
    color: "primary",
    size: "md",
    children: "Apply to"
  }), e[0] = l) : l = e[0];
  let c;
  return e[1] !== n || e[2] !== i || e[3] !== r || e[4] !== s || e[5] !== o || e[6] !== a ? (c = lze("div", {
    className: "cursor-ui-rvj5dj cursor-ui-97mirn cursor-ui-6s0dn4 cursor-ui-1oot3zn",
    children: [l, s ? DE(jff, {}) : DE($ff, {
      disabled: i,
      errorMessage: r,
      onChange: o,
      repoOptions: a,
      selectedRepos: n
    })]
  }), e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = c) : c = e[7], c;
}
var s$k = L({
  "EnvironmentSetupSecretsEditorModal.js"() {
    "use strict";

    E(), Rt(), Hff(), igf(), cas();
  }
});
function Eal(t) {
  switch (t.type) {
    case "add_secrets":
    case "add_test_login":
      return "secrets";
    case "add_egress_allowlist_domain":
      return "egress";
    case "external_action":
      return `external:${t.id}`;
    default:
      return t;
  }
}
function o$k(t) {
  const e = new Set();
  for (const n of t) {
    if (n.type === "add_secrets") {
      for (const i of n.secrets) {
        const r = i.name.trim();
        r && e.add(r);
      }
      continue;
    }
    if (n.type === "add_test_login") for (const i of [n.usernameSecretName, n.passwordSecretName, n.otpSeedSecretName]) {
      const r = i?.trim();
      r && e.add(r);
    }
  }
  return e.size;
}
function a$k(t) {
  const e = Math.max(o$k(t), 1);
  return e === 1 ? "Add 1 missing secret" : `Add ${e} missing secrets`;
}
function l$k(t) {
  const e = new Set();
  for (const n of t) {
    if (n.type !== "add_egress_allowlist_domain") continue;
    const i = n.domain.trim();
    i && e.add(i);
  }
  return e.size;
}
function c$k(t) {
  const e = Math.max(l$k(t), 1);
  return e === 1 ? "Review 1 network access domain" : `Review ${e} network access domains`;
}
function u$k(t) {
  return t.instructions.trim() || "Complete external action";
}
function d$k(t, e = {}) {
  const n = [],
    i = t.filter(s => s.type === "add_secrets" || s.type === "add_test_login"),
    r = t.filter(s => s.type === "add_egress_allowlist_domain");
  if (i.length > 0) {
    const s = i.every(o => o.type === "add_test_login");
    n.push({
      key: "secrets",
      label: s ? "Add test login" : a$k(i),
      primaryLabel: s ? "Add test login" : "Enter secrets",
      secondaryLabel: "Skip",
      secondaryResolveDisposition: "skipped",
      target: "secrets"
    });
  }
  r.length > 0 && n.push({
    key: "egress",
    label: c$k(r),
    primaryLabel: "Review",
    ...(e.isEgressLockedByAdmin ? {
      primaryDisabledReason: sgf
    } : {}),
    secondaryLabel: "Reject",
    secondaryResolveDisposition: "rejected",
    target: "egress"
  });
  for (const s of t) s.type === "external_action" && n.push({
    key: Eal(s),
    label: u$k(s),
    primaryLabel: "Mark as Done",
    primaryResolveDisposition: "completed",
    secondaryLabel: "Skip",
    secondaryResolveDisposition: "skipped",
    target: null
  });
  return n;
}
function h$k(t, e) {
  switch (t.type) {
    case "add_secrets":
    case "add_test_login":
      return "Secrets";
    case "add_egress_allowlist_domain":
      return "Network access";
    case "external_action":
      return `External action ${e}`;
    default:
      return t;
  }
}
function p$k(t, e) {
  switch (t.type) {
    case "add_secrets":
    case "add_test_login":
      return e === "completed" ? "The user completed the requested secret entry." : e === "rejected" ? "The user rejected entering the requested secrets." : "The user skipped entering the requested secrets.";
    case "add_egress_allowlist_domain":
      return e === "completed" ? "The user approved the requested network access." : e === "rejected" ? "The user rejected the requested network access." : "The user skipped reviewing the requested network access.";
    case "external_action":
      return e === "completed" ? "The user completed the requested external action." : e === "rejected" ? "The user rejected the requested external action." : "The user skipped the requested external action.";
    default:
      return t;
  }
}
function m$k(t, e) {
  const n = ["Env setup action status:"],
    i = new Set();
  let r = 0;
  for (const s of t.actions) {
    const o = Eal(s);
    if (i.has(o)) continue;
    i.add(o), s.type === "external_action" && (r += 1);
    const a = e[o];
    n.push(`- ${h$k(s, r)}: ${p$k(s, a)}`);
  }
  return n.push(""), n.push(ogf), n.join(`
`);
}
var sgf,
  ogf,
  f$k = L({
    "env-setup-blocking-actions.js"() {
      "use strict";

      E(), sgf = "Network access is locked by your admin. Skip this task or ask your admin to disable the lock.", ogf = "Blocking actions resolved. Please continue with the environment setup.";
    }
  });
function agf(t, e) {
  switch (t) {
    case "syntax":
      return {
        ok: !1,
        error: {
          kind: t,
          offset: e,
          message: `syntax error at offset ${e}.`
        }
      };
    case "too-deep":
      return {
        ok: !1,
        error: {
          kind: t,
          offset: 0,
          message: "nesting is too deep to parse."
        }
      };
    case "not-object":
      return {
        ok: !1,
        error: {
          kind: t,
          offset: 0,
          message: "must be a JSON object."
        }
      };
  }
}
function g$k(t) {
  let e;
  try {
    e = new lgf(t).parseDocument();
  } catch (n) {
    if (n instanceof Nbe) return agf(n.kind, n.offset);
    throw n;
  }
  return typeof e != "object" || e === null || Array.isArray(e) ? agf("not-object", 0) : {
    ok: !0,
    value: e
  };
}
function v$k(t) {
  if (t == null) return;
  const e = g$k(t);
  return e.ok ? e.value : void 0;
}