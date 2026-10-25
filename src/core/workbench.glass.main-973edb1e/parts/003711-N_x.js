function N_x(t) {
  const e = P_x(104),
    {
      open: n,
      onClose: i,
      status: r,
      initialUrlPath: s
    } = t,
    o = Qe(ts),
    a = Qe(Fv),
    l = Qe(Sb),
    c = Qe(eb),
    u = Qe(Zr),
    d = D_x(null),
    [h, p] = lLt(s),
    [f, g] = lLt(!1),
    [_, b] = lLt(!1),
    [y, S] = lLt(""),
    [k, w] = lLt(null),
    [T, I] = lLt(null),
    [A, P] = lLt(!1),
    [M, N, O] = Yie(2e3),
    [U, j] = lLt(!1);
  n !== U && (j(n), n && (S(""), w(null), I(null), P(!1), O(), p(s), g(!1), b(s.length === 0)));
  const $ = r?.remainingCap === 0 && (r?.successfulReferrals ?? 0) > 0;
  let H;
  e[0] !== y ? (H = j5b(y), e[0] = y, e[1] = H) : H = e[1];
  const W = H,
    z = A || $ || W.length === 0;
  let K;
  e[2] !== A || e[3] !== W.length ? (K = q5b({
    isSending: A,
    emailCount: W.length
  }), e[2] = A, e[3] = W.length, e[4] = K) : K = e[4];
  const G = K;
  let Y;
  e[5] !== a || e[6] !== h ? (Y = $5b(a, h), e[5] = a, e[6] = h, e[7] = Y) : Y = e[7];
  const Q = Y;
  let X;
  e[8] !== a ? (X = H5b(a), e[8] = a, e[9] = X) : X = e[9];
  const ee = X;
  let te;
  e[10] !== ee || e[11] !== i || e[12] !== c ? (te = () => {
    c.open(ee, {
      openExternal: !0
    }), i();
  }, e[10] = ee, e[11] = i, e[12] = c, e[13] = te) : te = e[13];
  const ie = te;
  let re, se;
  e[14] !== u || e[15] !== o || e[16] !== s || e[17] !== n ? (re = () => {
    if (!n || (u.trackEvent("p2p_referral.modal_opened", {
      source: hvs
    }), s.length > 0)) return;
    let pt = !1;
    return (async () => {
      const mt = await Eeu(o);
      pt || (p(mt.urlPath), g(mt.error), b(!1));
    })(), () => {
      pt = !0;
    };
  }, se = [u, o, s, n], e[14] = u, e[15] = o, e[16] = s, e[17] = n, e[18] = re, e[19] = se) : (re = e[18], se = e[19]), M_x(re, se);
  let oe;
  e[20] !== i ? (oe = pt => {
    pt || i();
  }, e[20] = i, e[21] = oe) : oe = e[21];
  const le = oe;
  let ce;
  e[22] !== o ? (ce = () => {
    g(!1), b(!0), (async () => {
      const pt = await Eeu(o);
      p(pt.urlPath), g(pt.error), b(!1);
    })();
  }, e[22] = o, e[23] = ce) : ce = e[23];
  const ae = ce;
  let de;
  e[24] !== u || e[25] !== l || e[26] !== f || e[27] !== ae || e[28] !== Q || e[29] !== N ? (de = async () => {
    if (Q.length === 0) {
      f && ae();
      return;
    }
    try {
      await l.writeText(Q), N(), u.trackEvent("p2p_referral.link_copied", {
        source: hvs
      });
    } catch {}
  }, e[24] = u, e[25] = l, e[26] = f, e[27] = ae, e[28] = Q, e[29] = N, e[30] = de) : de = e[30];
  const ue = de;
  let pe;
  e[31] !== u || e[32] !== o || e[33] !== W ? (pe = async () => {
    if (W.length === 0) {
      w("Add at least one email.");
      return;
    }
    P(!0), w(null), I(null);
    const pt = await G5b(o, W);
    u.trackEvent("p2p_referral.invites_sent", {
      source: hvs,
      sent_count: pt.sentCount,
      failure_count: pt.kind === "success" ? 0 : pt.failedCount
    }), pt.kind === "failure" ? w(NZs(pt)) : (I(NZs(pt)), pt.kind === "success" && S("")), P(!1);
  }, e[31] = u, e[32] = o, e[33] = W, e[34] = pe) : pe = e[34];
  const me = pe;
  let fe;
  e[35] !== me ? (fe = () => {
    me();
  }, e[35] = me, e[36] = fe) : fe = e[36];
  const be = fe;
  let ge;
  e[37] !== k ? (ge = pt => {
    S(pt.target.value), k !== null && w(null);
  }, e[37] = k, e[38] = ge) : ge = e[38];
  const _e = ge;
  let Ee;
  e[39] !== be || e[40] !== z ? (Ee = pt => {
    pt.key === "Enter" && !z && (pt.preventDefault(), be());
  }, e[39] = be, e[40] = z, e[41] = Ee) : Ee = e[41];
  const ye = Ee,
    Te = r?.description ?? "Earn up to $250 every month by referring friends. They get 50% off their first month; you get $25 in usage credit when they buy a plan. Valid for 10 rewards per month.",
    Ce = _ ? "Generating link\u2026" : f ? "Couldn't generate link" : "",
    De = f && Q.length === 0 ? "Retry" : M ? "Copied" : "Copy";
  let Re;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (Re = mNe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
    children: [Y1e($t, {
      color: "secondary",
      name: "gift",
      size: "base"
    }), Y1e(xr.Title, {
      children: "Refer friends, earn usage credits"
    })]
  }), e[42] = Re) : Re = e[42];
  let Me;
  e[43] !== Te ? (Me = mNe("span", {
    children: [Te, " "]
  }), e[43] = Te, e[44] = Me) : Me = e[44];
  let Fe;
  e[45] !== ie ? (Fe = Y1e("button", {
    onClick: ie,
    className: "glass-jyslct glass-jbqb8w glass-18o3ruo glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1xh6y1q glass-1aazh3f glass-1pd3egz glass-15bjb6t glass-4gjf66 glass-kbann2 glass-9f619 glass-ggy1nq glass-t0psk2 glass-1ypdohk glass-iadvvt glass-krqix3 glass-1sur9pj glass-1k57tk5 glass-784prv glass-1t137rt glass-9v5kkp glass-1uczgqu glass-1725o6r glass-1wfwxd8 glass-103ni3b",
    type: "button",
    children: "View referral history"
  }), e[45] = ie, e[46] = Fe) : Fe = e[46];
  let we;
  e[47] === Symbol.for("react.memo_cache_sentinel") ? (we = Y1e("span", {
    children: "."
  }), e[47] = we) : we = e[47];
  let $e;
  e[48] !== Me || e[49] !== Fe ? ($e = mNe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [Re, mNe("div", {
      className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-19aaqeu",
      children: [Me, Fe, we]
    })]
  }), e[48] = Me, e[49] = Fe, e[50] = $e) : $e = e[50];
  let Le;
  e[51] === Symbol.for("react.memo_cache_sentinel") ? (Le = Y1e(xr.Close, {}), e[51] = Le) : Le = e[51];
  let qe;
  e[52] !== $e ? (qe = mNe(xr.Header, {
    children: [$e, Le]
  }), e[52] = $e, e[53] = qe) : qe = e[53];
  let Ue;
  e[54] !== $ || e[55] !== r?.capWindowLabel ? (Ue = $ ? mNe("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1043rbw glass-flfp0o glass-19aaqeu",
    children: ["You've hit the referral cap for ", r?.capWindowLabel || "this referral period", ". New invites will unlock once the cap resets."]
  }) : null, e[54] = $, e[55] = r?.capWindowLabel, e[56] = Ue) : Ue = e[56];
  let Pe;
  e[57] === Symbol.for("react.memo_cache_sentinel") ? (Pe = Y1e("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-19aaqeu",
    children: "Invite by email"
  }), e[57] = Pe) : Pe = e[57];
  const Oe = A || $;
  let Je;
  e[58] !== y || e[59] !== _e || e[60] !== ye || e[61] !== Oe ? (Je = Y1e(ww, {
    "aria-label": "Email addresses",
    disabled: Oe,
    onChange: _e,
    onKeyDown: ye,
    placeholder: "Add emails, separated by commas",
    ref: d,
    value: y
  }), e[58] = y, e[59] = _e, e[60] = ye, e[61] = Oe, e[62] = Je) : Je = e[62];
  let it;
  e[63] !== be || e[64] !== z || e[65] !== G ? (it = Y1e(Fn, {
    disabled: z,
    onClick: be,
    variant: "primary",
    children: G
  }), e[63] = be, e[64] = z, e[65] = G, e[66] = it) : it = e[66];
  let rt;
  e[67] !== Je || e[68] !== it ? (rt = mNe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
    children: [Je, it]
  }), e[67] = Je, e[68] = it, e[69] = rt) : rt = e[69];
  let Ke;
  e[70] !== k ? (Ke = k !== null ? Y1e("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1jh5svw",
    children: k
  }) : null, e[70] = k, e[71] = Ke) : Ke = e[71];
  let nt;
  e[72] !== T ? (nt = T !== null ? Y1e("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-19aaqeu",
    children: T
  }) : null, e[72] = T, e[73] = nt) : nt = e[73];
  let ze;
  e[74] !== rt || e[75] !== Ke || e[76] !== nt ? (ze = mNe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [Pe, rt, Ke, nt]
  }), e[74] = rt, e[75] = Ke, e[76] = nt, e[77] = ze) : ze = e[77];
  let ct;
  e[78] === Symbol.for("react.memo_cache_sentinel") ? (ct = Y1e("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-19aaqeu",
    children: "Referral link"
  }), e[78] = ct) : ct = e[78];
  let ht;
  e[79] !== Ce || e[80] !== Q ? (ht = Y1e(ww, {
    "aria-label": "Referral link",
    onFocus: L_x,
    placeholder: Ce,
    readOnly: !0,
    value: Q
  }), e[79] = Ce, e[80] = Q, e[81] = ht) : ht = e[81];
  const xe = Q.length === 0 && !f;
  let lt;
  e[82] !== De || e[83] !== ue || e[84] !== xe ? (lt = Y1e(Fn, {
    disabled: xe,
    onClick: ue,
    variant: "secondary",
    children: De
  }), e[82] = De, e[83] = ue, e[84] = xe, e[85] = lt) : lt = e[85];
  let He;
  e[86] !== ht || e[87] !== lt ? (He = mNe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
    children: [ht, lt]
  }), e[86] = ht, e[87] = lt, e[88] = He) : He = e[88];
  let Ne;
  e[89] !== f || e[90] !== Q.length ? (Ne = f && Q.length === 0 ? Y1e("div", {
    className: "glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1jh5svw",
    children: "We couldn't generate your referral link. Try again."
  }) : null, e[89] = f, e[90] = Q.length, e[91] = Ne) : Ne = e[91];
  let tt;
  e[92] !== He || e[93] !== Ne ? (tt = mNe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: [ct, He, Ne]
  }), e[92] = He, e[93] = Ne, e[94] = tt) : tt = e[94];
  let ot;
  e[95] !== Ue || e[96] !== ze || e[97] !== tt ? (ot = mNe(xr.Content, {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde",
    children: [Ue, ze, tt]
  }), e[95] = Ue, e[96] = ze, e[97] = tt, e[98] = ot) : ot = e[98];
  let gt;
  return e[99] !== le || e[100] !== n || e[101] !== qe || e[102] !== ot ? (gt = mNe(xr, {
    "aria-label": "Refer friends, earn usage credits",
    initialFocus: d,
    onOpenChange: le,
    open: n,
    size: "xl",
    children: [qe, ot]
  }), e[99] = le, e[100] = n, e[101] = qe, e[102] = ot, e[103] = gt) : gt = e[103], gt;
}
function L_x(t) {
  return t.currentTarget.select();
}
import { jsx as VHn, jsxs as $Kb, Fragment as O_x } from "./react-runtime/react/esm-jsx-runtime-production.js";
function F_x() {
  const t = I_x(28),
    e = Qe(Zr),
    n = Qe(LE),
    i = R_x(),
    r = n.dismissedP2PReferralCta,
    s = $M(() => r) ?? !1,
    [o, a] = x_x(!1);
  let l;
  t[0] !== e ? (l = () => {
    e.trackEvent("p2p_referral.cta_pill_clicked", {
      source: eTl
    }), a(!0);
  }, t[0] = e, t[1] = l) : l = t[1];
  const c = l;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = () => a(!1), t[2] = u) : u = t[2];
  const d = u;
  let h;
  t[3] !== e || t[4] !== r ? (h = P => {
    P.stopPropagation(), e.trackEvent("p2p_referral.cta_pill_dismissed", {
      source: eTl
    }), r.set(!0, void 0);
  }, t[3] = e, t[4] = r, t[5] = h) : h = t[5];
  const p = h;
  let f;
  t[6] !== c ? (f = P => {
    (P.key === "Enter" || P.key === " ") && (P.preventDefault(), c());
  }, t[6] = c, t[7] = f) : f = t[7];
  const g = f;
  if (i === void 0 || !i.isEligible || s) return null;
  let _;
  t[8] !== i.rewardLabel ? (_ = uVf(i.rewardLabel), t[8] = i.rewardLabel, t[9] = _) : _ = t[9];
  const b = _;
  let y;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "glass--default-marker glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-euugli glass-uve7l6 glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1043rbw glass-flfp0o glass-1iuyybk glass-1wd3ewq glass-1ypdohk glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-103ni3b"
  }, t[10] = y) : y = t[10];
  let S;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (S = VHn("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-2lah0s",
    children: VHn($t, {
      color: "secondary",
      name: "gift",
      size: "sm"
    })
  }), t[11] = S) : S = t[11];
  let k;
  t[12] !== b ? (k = VHn("span", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
    children: b
  }), t[12] = b, t[13] = k) : k = t[13];
  let w;
  t[14] !== p ? (w = VHn("span", {
    className: "glass-78zum5 glass-6s0dn4 glass-2lah0s glass-g01cxk glass-1euntei glass-1wbfbi1 glass-1a5cbrs glass-19991ni glass-7pq1vu glass-sagj69 glass-6ekqhr",
    "data-component": "glass-sidebar-referral-dismiss",
    children: VHn(co, {
      "aria-label": "Dismiss",
      icon: "x",
      onClick: p,
      size: "sm",
      variant: "ghost"
    })
  }), t[14] = p, t[15] = w) : w = t[15];
  let T;
  t[16] !== c || t[17] !== g || t[18] !== k || t[19] !== w || t[20] !== b ? (T = $Kb("div", {
    ...y,
    "data-component": "glass-sidebar-referral-cta",
    onClick: c,
    onKeyDown: g,
    role: "button",
    tabIndex: 0,
    title: b,
    children: [S, k, w]
  }), t[16] = c, t[17] = g, t[18] = k, t[19] = w, t[20] = b, t[21] = T) : T = t[21];
  let I;
  t[22] !== o || t[23] !== i ? (I = VHn(N_x, {
    initialUrlPath: i.urlPath,
    onClose: d,
    open: o,
    status: i
  }), t[22] = o, t[23] = i, t[24] = I) : I = t[24];
  let A;
  return t[25] !== I || t[26] !== T ? (A = $Kb(O_x, {
    children: [T, I]
  }), t[25] = I, t[26] = T, t[27] = A) : A = t[27], A;
}
E(), Rt(), WTe(), IDs(), v_c();
import { c as B_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as IJi, jsxs as U_x } from "./react-runtime/react/esm-jsx-runtime-production.js";
var j_x = "Upgrade for extended limits and full model access";
function $_x() {
  const t = B_x(14),
    {
      startUpgrade: e
    } = UDC(),
    {
      isMerged: n,
      nextUpgrade: i
    } = orc();
  let r;
  t[0] !== n || t[1] !== i ? (r = Gws(n, i), t[0] = n, t[1] = i, t[2] = r) : r = t[2];
  const s = r,
    o = s.kind === "stripePro" ? "Upgrade to Pro" : s.label;
  let a;
  t[3] !== e || t[4] !== s ? (a = () => {
    e("sidebar-cta", s);
  }, t[3] = e, t[4] = s, t[5] = a) : a = t[5];
  const l = a;
  let c;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (c = IJi(to, {
    title: j_x
  }), t[6] = c) : c = t[6];
  let u;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (u = IJi("svg", {
    className: "glass-2lah0s glass-19aaqeu glass-wq05k6",
    "aria-hidden": !0,
    fill: "none",
    height: 11,
    viewBox: "0 0 10 11",
    width: 10,
    xmlns: "http://www.w3.org/2000/svg",
    children: IJi("path", {
      d: "M4.17998 0.146894C4.35109 0.0491165 4.53443 0.00022769 4.72998 0.00022769C4.92554 0.00022769 5.10887 0.0491165 5.27998 0.146894L8.90998 2.23689C9.08109 2.35912 9.21554 2.50578 9.31331 2.67689C9.41109 2.84801 9.45998 3.03134 9.45998 3.22689V7.40689C9.45998 7.60245 9.41109 7.78578 9.31331 7.95689C9.21554 8.12801 9.08109 8.27467 8.90998 8.39689L5.27998 10.4869C5.10887 10.5847 4.92554 10.6336 4.72998 10.6336C4.53443 10.6336 4.35109 10.5847 4.17998 10.4869L0.549981 8.39689C0.378869 8.27467 0.244425 8.12801 0.146647 7.95689C0.0488694 7.78578 -1.9528e-05 7.60245 -1.9528e-05 7.40689V3.22689C-1.9528e-05 3.03134 0.0488694 2.84801 0.146647 2.67689C0.244425 2.50578 0.378869 2.35912 0.549981 2.23689L4.17998 0.146894ZM1.46665 3.04356C1.36887 3.04356 1.28331 3.06801 1.20998 3.11689C1.16109 3.16578 1.12442 3.23912 1.09998 3.33689C1.07554 3.41023 1.07554 3.49578 1.09998 3.59356C1.12442 3.66689 1.18554 3.71578 1.28331 3.74023L4.36331 5.53689V9.09356C4.36331 9.19134 4.38776 9.27689 4.43665 9.35023C4.48554 9.39912 4.54665 9.43578 4.61998 9.46023C4.71776 9.48467 4.80331 9.48467 4.87665 9.46023C4.94998 9.41134 5.01109 9.35023 5.05998 9.27689L8.32331 3.63023C8.39665 3.48356 8.39665 3.34912 8.32331 3.22689C8.24998 3.10467 8.13998 3.04356 7.99331 3.04356H1.46665Z",
      fill: "currentColor"
    })
  }), t[7] = u) : u = t[7];
  let d;
  t[8] !== o ? (d = IJi("span", {
    className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-6ikm8r glass-10wlt62 glass-lyipyv glass-uxw1ft",
    children: o
  }), t[8] = o, t[9] = d) : d = t[9];
  let h;
  return t[10] !== l || t[11] !== o || t[12] !== d ? (h = IJi(Cs, {
    content: c,
    placement: "top",
    sameAxisOnly: !0,
    children: U_x("button", {
      "aria-label": o,
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-h8yej3 glass-euugli glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1043rbw glass-flfp0o glass-1iuyybk glass-1wd3ewq glass-1ypdohk glass-jb2p0i glass-dpxx8g glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1oy24xj glass-g3p6pi glass-sagj69 glass-6ekqhr glass-103ni3b",
      "data-component": "glass-sidebar-upgrade-pro-cta",
      onClick: l,
      type: "button",
      children: [u, d]
    })
  }), t[10] = l, t[11] = o, t[12] = d, t[13] = h) : h = t[13], h;
}
E(), Rt(), Ja();
import { c as H_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as W_x } from "./react-runtime/react/esm-index-production.js";
hab(), Ss(), s_(), Rs(), bvc(), Bm(), HM(), E();
import { c as G_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), ym();
var q_x = "glass_account_menu_grok_bot";
function z_x(t) {
  return Rl.localMode ? !1 : t.isSignedIn && t.experimentEnabled;
}
function V_x(t) {
  return Rl.localMode ? !1 : t.isSignedIn && t.isAccountMenuOpen && t.statsigIdentityReady;
}
y7();
function K_x(t) {
  const e = G_x(7),
    {
      authId: n,
      isAccountMenuOpen: i
    } = t,
    r = n.length > 0,
    s = ADe(n, r && i);
  let o;
  e[0] !== i || e[1] !== r || e[2] !== s ? (o = V_x({
    isSignedIn: r,
    isAccountMenuOpen: i,
    statsigIdentityReady: s
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = o) : o = e[3];
  const l = dOn(q_x, "enabled", o, n);
  let c;
  return e[4] !== l || e[5] !== r ? (c = z_x({
    isSignedIn: r,
    experimentEnabled: l
  }), e[4] = l, e[5] = r, e[6] = c) : c = e[6], c;
}
E();
import { c as Y_x } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), ym();
var X_x = "glass_account_menu_ios_download";
function Q_x(t) {
  return Rl.localMode ? !1 : t.isSignedIn && t.isAccountMenuOpen && t.statsigIdentityReady;
}
function Z_x(t) {
  return Rl.localMode ? !1 : t.isSignedIn && t.accountMenuExperimentEnabled;
}
y7();
function J_x(t) {
  const e = Y_x(7),
    {
      authId: n,
      isAccountMenuOpen: i
    } = t,
    r = n.length > 0,
    s = ADe(n, r && i);
  let o;
  e[0] !== i || e[1] !== r || e[2] !== s ? (o = Q_x({
    isSignedIn: r,
    isAccountMenuOpen: i,
    statsigIdentityReady: s
  }), e[0] = i, e[1] = r, e[2] = s, e[3] = o) : o = e[3];
  const l = dOn(X_x, "enabled", o, n);
  let c;
  return e[4] !== l || e[5] !== r ? (c = Z_x({
    isSignedIn: r,
    accountMenuExperimentEnabled: l
  }), e[4] = l, e[5] = r, e[6] = c) : c = e[6], c;
}
Uk(), uFn(), jDe(), Yn(), E(), Rs(), Ogc();
import { c as ebx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as cau, useSyncExternalStore as tbx } from "./react-runtime/react/esm-index-production.js";
E(), Mu();
async function nbx(t) {
  return t.isAuthenticated() ? ((await (await t.dashboardClient()).getUserProfile(new yJr({
    includeActivitySummary: !1
  }))).profile?.handle ?? "").trim() : "";
}
pu(), Yn();
var Fto,
  Bto = null,
  Uto = 0,
  uau = new Set();
function ibx() {
  for (const t of uau) t();
}
async function dau(t, e) {
  if (Bto && !e) return Bto;
  const n = ++Uto,
    i = (async () => {
      try {
        if (!t.isAuthenticated()) {
          n === Uto && (Fto = !1);
          return;
        }
        const r = await nbx(t);
        n === Uto && (Fto = r.length === 0);
      } catch {
        n === Uto && (Fto = !1);
      } finally {
        Bto = null, ibx();
      }
    })();
  return Bto = i, i;
}
function rbx(t) {
  return uau.add(t), () => {
    uau.delete(t);
  };
}
function HKb() {
  return Fto;
}
function sbx() {
  const t = ebx(12),
    e = Qe(ts),
    n = yb(eFs, !0),
    i = tbx(rbx, HKb, HKb);
  let r, s;
  t[0] !== e || t[1] !== n ? (r = () => {
    n && dau(e, !1);
  }, s = [e, n], t[0] = e, t[1] = n, t[2] = r, t[3] = s) : (r = t[2], s = t[3]), cau(r, s);
  let o, a;
  t[4] !== e || t[5] !== n ? (o = () => {
    if (!n) return;
    const u = () => {
      dau(e, !0);
    };
    return e.addLoginChangedListener(u), () => e.removeLoginChangedListener(u);
  }, a = [e, n], t[4] = e, t[5] = n, t[6] = o, t[7] = a) : (o = t[6], a = t[7]), cau(o, a);
  let l, c;
  return t[8] !== e || t[9] !== n ? (l = () => {
    if (!n) return;
    const u = () => void dau(e, !0);
    return window.addEventListener("focus", u), () => window.removeEventListener("focus", u);
  }, c = [e, n], t[8] = e, t[9] = n, t[10] = l, t[11] = c) : (l = t[10], c = t[11]), cau(l, c), n ? i : !1;
}
Dp(), ree(), Bb(), E(), Rt(), bi(), WA();
import { c as WKb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as obx } from "./react-runtime/react/esm-index-production.js";
E(), Ri();
var GKb = 300,
  abx = 4e3,
  lbx = {
    idle: {
      disabled: !1,
      showProgress: !1,
      action: "check"
    },
    "checking for updates": {
      disabled: !0,
      showProgress: !0,
      action: void 0
    },
    "available for download": {
      disabled: !1,
      showProgress: !1,
      action: "download"
    },
    downloading: {
      disabled: !0,
      showProgress: !0,
      action: void 0
    },
    downloaded: {
      disabled: !1,
      showProgress: !1,
      action: "apply"
    },
    updating: {
      disabled: !0,
      showProgress: !0,
      action: void 0
    },
    ready: {
      disabled: !1,
      showProgress: !1,
      action: "restart"
    },
    disabled: {
      disabled: !0,
      showProgress: !1,
      action: void 0
    },
    uninitialized: {
      disabled: !0,
      showProgress: !1,
      action: void 0
    }
  },
  qKb = "No updates available",
  zKb = "Updates unavailable";
function cbx({
  previous: t,
  next: e
}) {
  return t.type === "checking for updates" && t.explicit && e.type === "idle" && e.error === void 0;
}
function ubx({
  previous: t,
  next: e
}) {
  return t.type === "idle" && t.error === void 0 && e.type === "idle" && e.error === void 0;
}
function X1e(t, e = !1) {
  return e && t === "idle" ? qKb : u5b(VKb(t)) ?? zKb;
}
function dbx(t, {
  isTestingUpdateButton: e,
  showUpToDate: n,
  isInstalling: i
}) {
  const r = i ? "updating" : e ? "ready" : t.type;
  if (n && r === "idle") return {
    type: r,
    noUpdateResult: !0,
    disabled: !0,
    showProgress: !1,
    action: void 0,
    label: qKb
  };
  const o = VKb(r);
  return {
    type: r,
    noUpdateResult: !1,
    ...lbx[o],
    label: u5b(o) ?? zKb
  };
}
function VKb(t, e = vr) {
  return t === "downloaded" && e ? "downloading" : t;
}
Yn(), Dp(), EYe();
import { jsx as jto, jsxs as hbx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var pbx = {
  root: {
    kmuXW: "glass-2lah0s",
    kaIpWk: "glass-1i4c3av",
    $$css: !0
  }
};
function mbx(t) {
  return t === void 0 ? "Update is ready \u2014 click to restart" : `Update to ${t} is ready \u2014 click to restart`;
}
function fbx() {
  const t = WKb(3),
    {
      readyUpdateVersion: e,
      visible: n
    } = LKb();
  if (!n) return null;
  const i = e ?? "testing";
  let r;
  return t[0] !== e || t[1] !== i ? (r = jto(gbx, {
    readyUpdateVersion: e
  }, i), t[0] = e, t[1] = i, t[2] = r) : r = t[2], r;
}
function gbx(t) {
  const e = WKb(22),
    {
      readyUpdateVersion: n
    } = t,
    i = Qe(iu),
    r = Qe(KBe),
    [s, o] = obx(!1);
  let a;
  e[0] !== s || e[1] !== n ? (a = s ? "Installing update \u2014 Cursor will close and reopen automatically" : mbx(n), e[0] = s, e[1] = n, e[2] = a) : a = e[2];
  const l = a;
  let c, u;
  e[3] !== s || e[4] !== r ? (c = S => {
    s && (S.add(r.onShutdownVeto(() => {
      o(!1);
    })), S.add(r.onBeforeShutdownError(() => {
      o(!1);
    })));
  }, u = [s, r], e[3] = s, e[4] = r, e[5] = c, e[6] = u) : (c = e[5], u = e[6]), cx(c, u);
  let d;
  e[7] !== i || e[8] !== s ? (d = S => {
    S.preventDefault(), S.stopPropagation(), !s && (o(!0), new Promise(vbx).then(() => i.executeCommand(LQs, "glass_sidebar")).then(k => {
      k === "restartSkipped" && o(!1);
    }).catch(k => {
      o(!1), Sr(k);
    }));
  }, e[7] = i, e[8] = s, e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] !== l ? (p = jto(to, {
    title: l
  }), e[10] = l, e[11] = p) : p = e[11];
  const f = s ? t_x : e_x;
  let g;
  e[12] !== s ? (g = s ? jto(CB, {
    indeterminate: !0,
    size: "xs"
  }) : null, e[12] = s, e[13] = g) : g = e[13];
  const _ = s ? "Installing" : "Update";
  let b;
  e[14] !== h || e[15] !== f || e[16] !== g || e[17] !== _ ? (b = hbx(Fn, {
    "aria-label": f,
    "data-component": "glass-sidebar-update-button",
    onClick: h,
    rootStyle: pbx.root,
    size: "md",
    variant: "primary",
    children: [g, _]
  }), e[14] = h, e[15] = f, e[16] = g, e[17] = _, e[18] = b) : b = e[18];
  let y;
  return e[19] !== p || e[20] !== b ? (y = jto(Cs, {
    content: p,
    placement: "top",
    sameAxisOnly: !0,
    children: b
  }), e[19] = p, e[20] = b, e[21] = y) : y = e[21], y;
}
function vbx(t) {
  setTimeout(t, GKb);
}
E(), Rt();
import { c as KKb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Zmt, jsxs as _bx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var $to = {
    root: {
      kGNEyG: "glass-6s0dn4",
      kzQI83: "glass-1iyjqo2",
      kmuXW: "glass-s83m0k",
      kCS8Yb: "glass-1t1x2f9",
      kzqmXN: "glass-h8yej3",
      k7Eaqz: "glass-euugli",
      keoZOQ: "glass-dj266r",
      km5ZXQ: "glass-1yf7rl7",
      k1K539: "glass-at24cr",
      koQZXg: "glass-j3b58b",
      kOIVth: "glass-ehausa",
      kE3dHu: "glass-u62r9q",
      kpe85a: "glass-14ndyrl",
      $$css: !0
    },
    iconWrapper: {
      kSGwAc: "glass-amitd3",
      kzqmXN: "glass-jst10v",
      kZKoxP: "glass-170hpbr",
      $$css: !0
    },
    content: {
      kSGwAc: "glass-amitd3",
      $$css: !0
    },
    end: {
      kSGwAc: "glass-amitd3",
      kZKoxP: "glass-t7dq6l",
      kGNEyG: "glass-6s0dn4",
      kOIVth: "glass-ehausa",
      $$css: !0
    }
  },
  bbx = {
    root: $to.root,
    iconWrapper: $to.iconWrapper,
    content: $to.content,
    end: $to.end
  };
function ybx(t) {
  const e = t.trim();
  return e.length > 0 ? e.charAt(0).toUpperCase() : "?";
}
function Sbx() {
  const t = KKb(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Zmt(to, {
    title: "Private Inference"
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = Zmt(Cs, {
    content: e,
    children: Zmt("span", {
      "aria-label": "Private Inference",
      "data-private-inference-indicator": "",
      className: "glass-6s0dn4 glass-3nfvp2 glass-2lah0s glass-1d74i34 glass-l56j7k glass-ncpac4",
      children: Zmt($t, {
        "aria-hidden": !0,
        color: "secondary",
        name: "lock",
        size: "sm",
        variant: "outline"
      })
    })
  }), t[1] = n) : n = t[1], n;
}
function kbx(t) {
  const e = KKb(32);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    account: n,
    compact: r,
    description: s,
    beforeEndIcon: i,
    privateInferenceEnabled: o,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = n.isDisplayNamePending,
    c = !r,
    u = l ? "\xA0" : n.displayName,
    d = s === void 0 ? void 0 : l ? "\xA0" : s;
  let h;
  e[7] !== n.initials || e[8] !== l ? (h = l ? "" : ybx(n.initials), e[7] = n.initials, e[8] = l, e[9] = h) : h = e[9];
  const p = h,
    f = o && c && d !== void 0 && !l && !n.isAccountClosed,
    g = o && !f;
  let _;
  e[10] !== o ? (_ = o ? Zmt(Sbx, {}) : void 0, e[10] = o, e[11] = _) : _ = e[11];
  const b = _,
    y = l ? "Loading account information" : n.isAccountClosed ? "Account closed" : c && s !== void 0 && s.length > 0 ? `${n.displayName}, ${s}` : n.displayName,
    S = o ? `${y}, Private Inference` : y,
    k = c ? d : void 0,
    w = f ? b : void 0;
  let T;
  e[12] !== n.profilePictureUrl || e[13] !== p || e[14] !== b || e[15] !== g ? (T = g ? _bx("span", {
    className: "glass-3nfvp2 glass-1n2onr6",
    children: [Zmt(rG, {
      alt: "",
      fallback: p,
      size: "xl",
      src: n.profilePictureUrl
    }), Zmt("span", {
      className: "glass-6s0dn4 glass-qju7qh glass-9if78l glass-1i9eal4 glass-411job glass-1v65acw glass-1ey2m1c glass-3nfvp2 glass-l56j7k glass-10l6tqk glass-3m8u43",
      children: b
    })]
  }) : Zmt(rG, {
    alt: "",
    fallback: p,
    size: "xl",
    src: n.profilePictureUrl
  }), e[12] = n.profilePictureUrl, e[13] = p, e[14] = b, e[15] = g, e[16] = T) : T = e[16];
  let I;
  e[17] !== d || e[18] !== u || e[19] !== c ? (I = c ? {
    label: u,
    description: d
  } : void 0, e[17] = d, e[18] = u, e[19] = c, e[20] = I) : I = e[20];
  const A = c ? u : "\xA0";
  let P;
  return e[21] !== i || e[22] !== r || e[23] !== l || e[24] !== a || e[25] !== S || e[26] !== k || e[27] !== w || e[28] !== T || e[29] !== I || e[30] !== A ? (P = Zmt(cwe, {
    ...a,
    "aria-label": S,
    beforeEndIcon: i,
    compact: r,
    description: k,
    descriptionAdornment: w,
    interaction: "static",
    isLoading: l,
    itemId: "glass-sidebar-footer-account",
    statusIcon: T,
    stylexStyles: bbx,
    overflowFadeText: I,
    children: A
  }), e[21] = i, e[22] = r, e[23] = l, e[24] = a, e[25] = S, e[26] = k, e[27] = w, e[28] = T, e[29] = I, e[30] = A, e[31] = P) : P = e[31], P;
}
E(), Rt(), Bm(), Yn(), Dp(), Bb();
import { c as wbx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as KHn, Fragment as Cbx, jsxs as Tbx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Ebx = "https://cursor.com/docs",
  Ibx = "https://cursor.com/contact-sales?source=agents";
function xbx(t) {
  const e = wbx(19),
    {
      onDismissRootMenu: n
    } = t,
    i = Qe(iu),
    r = Qe(eb);
  let s;
  e[0] !== n || e[1] !== r ? (s = _ => {
    r.open(_, {
      openExternal: !0
    }), n?.();
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== i || e[4] !== n ? (a = () => {
    i.executeCommand(mev), n?.();
  }, e[3] = i, e[4] = n, e[5] = a) : a = e[5];
  const l = a;
  let c;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (c = KHn($t, {
    name: "book-open"
  }), e[6] = c) : c = e[6];
  let u;
  e[7] !== o ? (u = KHn(mn.Item, {
    leading: c,
    onSelect: () => o(Ebx),
    children: "Docs"
  }), e[7] = o, e[8] = u) : u = e[8];
  let d;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (d = KHn($t, {
    name: "keyboard"
  }), e[9] = d) : d = e[9];
  let h;
  e[10] !== l ? (h = KHn(mn.Item, {
    leading: d,
    onSelect: l,
    children: "Shortcuts"
  }), e[10] = l, e[11] = h) : h = e[11];
  let p;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (p = KHn($t, {
    name: "chat-bubble"
  }), e[12] = p) : p = e[12];
  let f;
  e[13] !== o ? (f = KHn(mn.Item, {
    leading: p,
    onSelect: () => o(Ibx),
    children: "Contact Us"
  }), e[13] = o, e[14] = f) : f = e[14];
  let g;
  return e[15] !== u || e[16] !== h || e[17] !== f ? (g = Tbx(Cbx, {
    children: [u, h, f]
  }), e[15] = u, e[16] = h, e[17] = f, e[18] = g) : g = e[18], g;
}
E(), Rt();
import { c as Abx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), uI();
import { c as Rbx } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
function Pbx(t) {
  return t === "enabled" ? "Turn Off Private Inference" : "Turn On Private Inference";
}
function Mbx(t) {
  return t === "enabled" ? {
    title: "Turn Off Private Inference?",
    description: "Cursor will restart. Agent requests will then use Cursor-managed models instead of the team's inference gateway.",
    primaryLabel: "Turn Off and Restart"
  } : {
    title: "Turn On Private Inference?",
    description: "Cursor will restart. Agent requests will then go to the team's inference gateway.",
    primaryLabel: "Turn On and Restart"
  };
}
function Dbx(t, e) {
  t.setUseCursorModels(t.enablement === "enabled") && (t.beginRestart(), e().catch(() => t.restartFailed()));
}
ree(), ux(), T1e(), Yn();
function Nbx() {
  const t = Rbx(9),
    e = Qe(zT),
    n = Qe(zX),
    i = Qe($C),
    r = YO(e.modeSwitchAllowed);
  let s;
  t[0] !== n || t[1] !== e || t[2] !== i ? (s = async () => {
    const c = Mbx(e.enablement);
    (await n.confirm({
      title: c.title,
      description: c.description,
      primaryLabel: c.primaryLabel
    })) && Dbx(e, () => i.restart());
  }, t[0] = n, t[1] = e, t[2] = i, t[3] = s) : s = t[3];
  const o = s;
  if (!r) return;
  let a;
  t[4] !== e.enablement ? (a = Pbx(e.enablement), t[4] = e.enablement, t[5] = a) : a = t[5];
  let l;
  return t[6] !== o || t[7] !== a ? (l = {
    label: a,
    switchMode: o
  }, t[6] = o, t[7] = a, t[8] = l) : l = t[8], l;
}
import { jsx as hau } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Lbx(t) {
  const e = Abx(7),
    {
      onDismissRootMenu: n
    } = t,
    i = Nbx(),
    r = i?.switchMode;
  let s;
  e[0] !== n || e[1] !== r ? (s = () => {
    n(), r?.();
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = s;
  if (i === void 0) return null;
  let a;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (a = hau($t, {
    name: "lock"
  }), e[3] = a) : a = e[3];
  let l;
  return e[4] !== o || e[5] !== i.label ? (l = hau(mn.Section, {
    children: hau(mn.Item, {
      leading: a,
      onSelect: o,
      children: i.label
    })
  }), e[4] = o, e[5] = i.label, e[6] = l) : l = e[6], l;
}
import { jsx as Aq, jsxs as xJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
var Obx = "glass_account_menu";