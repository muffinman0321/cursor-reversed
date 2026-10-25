function Hf_(e) {
  const t = $qt(124),
    {
      title: n,
      titleAccessory: i,
      rows: r,
      showRank: s,
      showCreatorColumn: o,
      showUsageIcon: a,
      usageTooltip: c,
      rankOffset: l,
      dateRange: u,
      onDateRangeChange: h,
      isLoading: p,
      emptyMessage: g,
      pageNumber: f,
      hasMore: v,
      totalRows: b,
      onPagePrev: y,
      onPageNext: w,
      pageSize: E,
      onPageSizeChange: x
    } = e,
    A = s === void 0 ? !0 : s,
    M = o === void 0 ? !1 : o,
    D = a === void 0 ? !1 : a,
    L = l === void 0 ? 0 : l,
    O = p === void 0 ? !1 : p,
    F = g === void 0 ? "No usage data" : g,
    H = f === void 0 ? 1 : f,
    B = v === void 0 ? !1 : v,
    G = E === void 0 ? 5 : E,
    j = u !== void 0 && h !== void 0,
    q = y !== void 0 && w !== void 0,
    z = x !== void 0,
    Y = q || z,
    Z = r.length === 0 ? 0 : L + 1,
    X = r.length === 0 ? 0 : L + r.length;
  let K;
  t[0] !== B || t[1] !== b || t[2] !== X ? (K = b !== void 0 ? b.toString() : B ? `${X + 1}+` : X.toString(), t[0] = B, t[1] = b, t[2] = X, t[3] = K) : K = t[3];
  const Q = K;
  let te;
  t[4] !== r ? (te = r.some(Vf_), t[4] = r, t[5] = te) : te = t[5];
  const ee = te;
  let ne;
  t[6] !== ee || t[7] !== r ? (ne = ee || r.some(jf_), t[6] = ee, t[7] = r, t[8] = ne) : ne = t[8];
  const oe = ne;
  let ce;
  t[9] !== r ? (ce = r.some(Gf_), t[9] = r, t[10] = ce) : ce = t[10];
  const le = ce;
  let ue;
  t[11] !== r ? (ue = r.some(Wf_), t[11] = r, t[12] = ue) : ue = t[12];
  const de = ue,
    pe = !O && r.length === 0,
    fe = (A ? 1 : 0) + 1 + (M ? 1 : 0) + 1 + (le ? 1 : 0) + (oe ? 1 : 0),
    me = pe ? 0 : Math.max(0, G - r.length);
  let Ce;
  if (t[13] !== O || t[14] !== me || t[15] !== L || t[16] !== r.length) {
    let Je;
    t[18] !== O || t[19] !== L || t[20] !== r.length ? (Je = (ht, Ot) => {
      const Tt = L + r.length + Ot + 1;
      return {
        key: `${O ? "loading" : "empty"}-${Tt}`,
        label: O ? "Loading..." : "\u2014",
        rank: O ? Tt : void 0
      };
    }, t[18] = O, t[19] = L, t[20] = r.length, t[21] = Je) : Je = t[21], Ce = Array.from({
      length: me
    }, Je), t[13] = O, t[14] = me, t[15] = L, t[16] = r.length, t[17] = Ce;
  } else Ce = t[17];
  const ye = Ce,
    ke = n != null || i != null,
    Re = ke || j;
  let Ne, Ke, qe, je, it, Ge, Xe, Be, dt, et, Qe, lt;
  if (t[22] !== fe || t[23] !== u || t[24] !== F || t[25] !== de || t[26] !== ee || t[27] !== O || t[28] !== h || t[29] !== ye || t[30] !== L || t[31] !== r || t[32] !== oe || t[33] !== M || t[34] !== j || t[35] !== pe || t[36] !== Re || t[37] !== le || t[38] !== A || t[39] !== ke || t[40] !== D || t[41] !== n || t[42] !== i || t[43] !== c) {
    const Je = {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-11twubx cursor-ui-h8yej3 cursor-ui-euugli"
      },
      ht = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-1jlwbde cursor-ui-exx8yu cursor-ui-1yxiud8 cursor-ui-18d9i69 cursor-ui-yab65l cursor-ui-8kmwxx"
      },
      Ot = {
        className: "cursor-ui-3nfvp2 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-1q0g3np cursor-ui-1a02dak cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli"
      },
      Tt = {
        className: "cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b"
      },
      Wt = {
        className: "cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-193iq5w cursor-ui-w2csxc cursor-ui-10wlt62 cursor-ui-12h1iku cursor-ui-1597r2g cursor-ui-4o0cs4 cursor-ui-45edv5 cursor-ui-122zoth cursor-ui-5xjfoy cursor-ui-slcx10 cursor-ui-nbssts"
      },
      Ht = {
        className: "cursor-ui-h8yej3 cursor-ui-gqtt45 cursor-ui-193iq5w cursor-ui-1vathgz cursor-ui-17efq8h cursor-ui-140o2bo"
      },
      Pt = {
        className: "cursor-ui-s5h3dt"
      },
      Kt = {
        className: "cursor-ui-14atkfc"
      },
      gt = {
        className: "cursor-ui-16s0kzc cursor-ui-1fohrsg"
      },
      st = {
        className: "cursor-ui-1fu8urw"
      },
      tt = {
        className: "cursor-ui-1oysuqx cursor-ui-1e3eesr cursor-ui-17h7dkw"
      },
      St = {
        0: {
          className: "cursor-ui-1td3qas"
        },
        1: {
          className: "cursor-ui-1dmp6jm"
        }
      }[!!ee << 0],
      kt = {
        className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-v0g687 cursor-ui-xymvpz cursor-ui-1dordt6 cursor-ui-1wm8ruf cursor-ui-2b8uid"
      };
    et = ri("ui-usage-table", Je.className), Qe = Je.style, lt = Re ? h4("div", {
      className: ri("ui-usage-table__header", ht.className),
      style: ht.style,
      children: [ke ? h4("div", {
        className: ri("ui-usage-table__title-group", Ot.className),
        style: Ot.style,
        children: [n != null ? o_($s, {
          size: "md",
          weight: "medium",
          className: ri("ui-usage-table__title", Tt.className),
          style: Tt.style,
          as: "h3",
          children: n
        }) : null, i]
      }) : null, j ? o_($f_, {
        dateRange: u,
        onDateRangeChange: h
      }) : null]
    }) : null, Be = ri("ui-usage-table__table-shell", Wt.className), dt = Wt.style, je = ri("ui-usage-table__table", Ht.className), it = Ht.style, Ge = M ? "" : void 0;
    const bt = A ? o_("col", {
      className: ri("ui-usage-table__rank-col", Pt.className),
      style: Pt.style
    }) : null;
    let Bt;
    t[56] === Symbol.for("react.memo_cache_sentinel") ? (Bt = o_("col", {
      className: ri("ui-usage-table__name-col", Kt.className),
      style: Kt.style
    }), t[56] = Bt) : Bt = t[56];
    const Xt = M ? o_("col", {
      className: ri("ui-usage-table__creator-col", gt.className),
      style: gt.style
    }) : null;
    let tn;
    t[57] === Symbol.for("react.memo_cache_sentinel") ? (tn = o_("col", {
      className: ri("ui-usage-table__usage-col", st.className),
      style: st.style
    }), t[57] = tn) : tn = t[57];
    const ln = le ? o_("col", {
        className: ri("ui-usage-table__agent-share-col", tt.className),
        style: tt.style
      }) : null,
      an = oe ? o_("col", {
        className: ri("ui-usage-table__action-col", St.className),
        style: St.style
      }) : null;
    if (t[58] !== bt || t[59] !== Xt || t[60] !== ln || t[61] !== an ? (Xe = h4("colgroup", {
      children: [bt, Bt, Xt, tn, ln, an]
    }), t[58] = bt, t[59] = Xt, t[60] = ln, t[61] = an, t[62] = Xe) : Xe = t[62], t[63] !== de || t[64] !== L || t[65] !== r || t[66] !== oe || t[67] !== M || t[68] !== le || t[69] !== A || t[70] !== D || t[71] !== c) {
      let pn;
      t[73] !== de || t[74] !== L || t[75] !== oe || t[76] !== M || t[77] !== le || t[78] !== A || t[79] !== D || t[80] !== c ? (pn = (In, Nn) => o_(Xf_, {
        row: In,
        rank: A ? L + Nn + 1 : void 0,
        showRank: A,
        creatorCell: M ? o_(Jf_, {
          creator: In.creator,
          visual: In.creatorVisual
        }) : void 0,
        showInvocationColumns: le,
        showActionColumn: oe,
        showUsageIcon: D,
        usageTooltip: c,
        hasDescription: de
      }, In.id), t[73] = de, t[74] = L, t[75] = oe, t[76] = M, t[77] = le, t[78] = A, t[79] = D, t[80] = c, t[81] = pn) : pn = t[81], Ne = r.map(pn), t[63] = de, t[64] = L, t[65] = r, t[66] = oe, t[67] = M, t[68] = le, t[69] = A, t[70] = D, t[71] = c, t[72] = Ne;
    } else Ne = t[72];
    t[82] !== de || t[83] !== ee || t[84] !== O || t[85] !== ye || t[86] !== oe || t[87] !== M || t[88] !== le || t[89] !== A ? (Ke = ye.map(pn => o_(Kf_, {
      label: pn.label,
      rank: pn.rank,
      loading: O,
      showRank: A,
      hasDescription: de,
      showCreatorColumn: M,
      showInvocationColumns: le,
      showActionColumn: oe,
      compactActionColumn: !ee
    }, pn.key)), t[82] = de, t[83] = ee, t[84] = O, t[85] = ye, t[86] = oe, t[87] = M, t[88] = le, t[89] = A, t[90] = Ke) : Ke = t[90], qe = pe ? o_("tr", {
      children: o_("td", {
        className: ri("ui-usage-table__empty", kt.className),
        style: kt.style,
        colSpan: fe,
        children: F
      })
    }) : null, t[22] = fe, t[23] = u, t[24] = F, t[25] = de, t[26] = ee, t[27] = O, t[28] = h, t[29] = ye, t[30] = L, t[31] = r, t[32] = oe, t[33] = M, t[34] = j, t[35] = pe, t[36] = Re, t[37] = le, t[38] = A, t[39] = ke, t[40] = D, t[41] = n, t[42] = i, t[43] = c, t[44] = Ne, t[45] = Ke, t[46] = qe, t[47] = je, t[48] = it, t[49] = Ge, t[50] = Xe, t[51] = Be, t[52] = dt, t[53] = et, t[54] = Qe, t[55] = lt;
  } else Ne = t[44], Ke = t[45], qe = t[46], je = t[47], it = t[48], Ge = t[49], Xe = t[50], Be = t[51], dt = t[52], et = t[53], Qe = t[54], lt = t[55];
  let xe;
  t[91] !== Ne || t[92] !== Ke || t[93] !== qe ? (xe = h4("tbody", {
    children: [Ne, Ke, qe]
  }), t[91] = Ne, t[92] = Ke, t[93] = qe, t[94] = xe) : xe = t[94];
  let rt;
  t[95] !== je || t[96] !== it || t[97] !== Ge || t[98] !== Xe || t[99] !== xe ? (rt = h4("table", {
    className: je,
    style: it,
    "data-creator-column": Ge,
    children: [Xe, xe]
  }), t[95] = je, t[96] = it, t[97] = Ge, t[98] = Xe, t[99] = xe, t[100] = rt) : rt = t[100];
  let Ue;
  t[101] !== Be || t[102] !== dt || t[103] !== rt ? (Ue = o_("div", {
    className: Be,
    style: dt,
    children: rt
  }), t[101] = Be, t[102] = dt, t[103] = rt, t[104] = Ue) : Ue = t[104];
  let mt;
  t[105] !== B || t[106] !== w || t[107] !== y || t[108] !== x || t[109] !== H || t[110] !== G || t[111] !== Y || t[112] !== z || t[113] !== q || t[114] !== Q || t[115] !== X || t[116] !== Z ? (mt = Y ? o_(qf_, {
    showPageSize: z,
    showPagination: q,
    pageSize: G,
    onPageSizeChange: x,
    visibleStart: Z,
    visibleEnd: X,
    totalLabel: Q,
    pageNumber: H,
    hasMore: B,
    onPagePrev: y,
    onPageNext: w
  }) : null, t[105] = B, t[106] = w, t[107] = y, t[108] = x, t[109] = H, t[110] = G, t[111] = Y, t[112] = z, t[113] = q, t[114] = Q, t[115] = X, t[116] = Z, t[117] = mt) : mt = t[117];
  let at;
  return t[118] !== et || t[119] !== Qe || t[120] !== lt || t[121] !== Ue || t[122] !== mt ? (at = h4("div", {
    className: et,
    style: Qe,
    children: [lt, Ue, mt]
  }), t[118] = et, t[119] = Qe, t[120] = lt, t[121] = Ue, t[122] = mt, t[123] = at) : at = t[123], at;
}
function Wf_(e) {
  return e.description != null;
}
function Gf_(e) {
  return e.humanCount !== void 0;
}
function jf_(e) {
  return e.onRowClick !== void 0;
}
function Vf_(e) {
  return e.action !== void 0;
}
function qf_(e) {
  const t = $qt(20),
    {
      showPageSize: n,
      showPagination: i,
      pageSize: r,
      onPageSizeChange: s,
      visibleStart: o,
      visibleEnd: a,
      totalLabel: c,
      pageNumber: l,
      hasMore: u,
      onPagePrev: h,
      onPageNext: p
    } = e;
  let g, f, v, b;
  if (t[0] !== u || t[1] !== p || t[2] !== h || t[3] !== s || t[4] !== l || t[5] !== r || t[6] !== n || t[7] !== i || t[8] !== c || t[9] !== a || t[10] !== o) {
    const w = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-pkkfsy cursor-ui-13ly8rp cursor-ui-17v7654 cursor-ui-18d9i69 cursor-ui-yab65l"
      },
      E = {
        className: "cursor-ui-3nfvp2 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa"
      },
      x = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa"
      },
      A = {
        className: "cursor-ui-1wm8ruf cursor-ui-1e4uaio cursor-ui-ss6m8b"
      };
    g = ri("ui-usage-table__footer", w.className), f = w.style, v = n ? h4("div", {
      className: ri("ui-usage-table__page-size", E.className),
      style: E.style,
      children: [o_($s, {
        size: "sm",
        color: "quaternary",
        children: "Rows per page"
      }), o_(_1, {
        value: r,
        onValueChange: M => {
          M !== null && s?.(M);
        },
        options: GSh.map(zf_),
        size: "md",
        menuSize: "sm",
        hug: !0,
        "aria-label": "Rows per page"
      })]
    }) : null, b = i ? h4("div", {
      className: ri("ui-usage-table__pagination", x.className),
      style: x.style,
      children: [h4("span", {
        className: ri("ui-usage-table__page-indicator", A.className),
        style: A.style,
        "aria-current": "page",
        children: [o, "-", a, " of ", c]
      }), o_(rp, {
        icon: "chevron-left",
        size: "sm",
        variant: "ghost",
        tone: "tertiary",
        disabled: l <= 1,
        onClick: h,
        "aria-label": "Previous page"
      }), o_(rp, {
        icon: "chevron-right",
        size: "sm",
        variant: "ghost",
        tone: "tertiary",
        disabled: !u,
        onClick: p,
        "aria-label": "Next page"
      })]
    }) : null, t[0] = u, t[1] = p, t[2] = h, t[3] = s, t[4] = l, t[5] = r, t[6] = n, t[7] = i, t[8] = c, t[9] = a, t[10] = o, t[11] = g, t[12] = f, t[13] = v, t[14] = b;
  } else g = t[11], f = t[12], v = t[13], b = t[14];
  let y;
  return t[15] !== g || t[16] !== f || t[17] !== v || t[18] !== b ? (y = h4("div", {
    className: g,
    style: f,
    children: [v, b]
  }), t[15] = g, t[16] = f, t[17] = v, t[18] = b, t[19] = y) : y = t[19], y;
}
function zf_(e) {
  return {
    value: e.value,
    label: e.label
  };
}
function Kf_(e) {
  const t = $qt(20),
    {
      label: n,
      rank: i,
      loading: r,
      showRank: s,
      hasDescription: o,
      showCreatorColumn: a,
      showInvocationColumns: c,
      showActionColumn: l,
      compactActionColumn: u
    } = e,
    h = Yf_;
  let p;
  if (t[0] !== u || t[1] !== o || t[2] !== n || t[3] !== r || t[4] !== i || t[5] !== l || t[6] !== a || t[7] !== c || t[8] !== s) {
    const g = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-yab65l cursor-ui-1xpa7k cursor-ui-4b2ntj cursor-ui-11wthnw cursor-ui-ss6m8b cursor-ui-uxw1ft"
      },
      f = {
        className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-14atkfc cursor-ui-yab65l"
      },
      v = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli cursor-ui-h8yej3"
      },
      b = {
        className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1r8uery cursor-ui-euugli"
      },
      y = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-v0g687 cursor-ui-phdvex cursor-ui-17v7654 cursor-ui-cnomtp cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62"
      },
      w = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-xymvpz cursor-ui-1lfpczk cursor-ui-1yxiud8 cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-1hr2gdg cursor-ui-uxw1ft"
      },
      E = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-v0g687 cursor-ui-5yr4ai cursor-ui-1qg3m7i cursor-ui-11mpw84"
      },
      x = {
        className: "cursor-ui-xymvpz cursor-ui-1uhho1l cursor-ui-1yxiud8 cursor-ui-oyc9vk cursor-ui-2lprc cursor-ui-1hr2gdg cursor-ui-uxw1ft"
      };
    let A;
    t[10] !== n || t[11] !== r ? (A = r ? h(YTe.skeletonName) : o_($s, {
      size: "md",
      color: "secondary",
      as: "span",
      children: n
    }), t[10] = n, t[11] = r, t[12] = A) : A = t[12];
    const M = r && o ? o_("span", {
      className: ri("ui-usage-table__description", b.className),
      style: b.style,
      children: h(YTe.skeletonDescription)
    }) : null;
    let D;
    t[13] !== A || t[14] !== M ? (D = o_("td", {
      className: ri("ui-usage-table__name-cell", f.className),
      style: f.style,
      children: h4("div", {
        className: ri("ui-usage-table__name-content", v.className),
        style: v.style,
        children: [A, M]
      })
    }), t[13] = A, t[14] = M, t[15] = D) : D = t[15];
    let L;
    t[16] !== r ? (L = r ? h(YTe.skeletonUsage) : "\u2014", t[16] = r, t[17] = L) : L = t[17];
    let O;
    t[18] !== L ? (O = o_("td", {
      className: ri("ui-usage-table__usage", w.className),
      style: w.style,
      children: L
    }), t[18] = L, t[19] = O) : O = t[19], p = h4("tr", {
      className: "ui-usage-table__row ui-usage-table__row--placeholder",
      children: [s ? o_("td", {
        className: ri("ui-usage-table__rank", g.className),
        style: g.style,
        children: i ?? "\u2014"
      }) : null, D, a ? o_("td", {
        className: ri("ui-usage-table__creator-cell", y.className),
        style: y.style,
        children: r ? h(YTe.skeletonCreator) : "\u2014"
      }) : null, O, c ? o_("td", {
        className: ri("ui-usage-table__agent-share", E.className),
        style: E.style,
        children: r ? h(YTe.skeletonBar) : "\u2014"
      }) : null, l ? o_("td", {
        className: ri("ui-usage-table__action", x.className),
        style: x.style,
        children: r ? h(u ? YTe.skeletonActionChevron : YTe.skeletonAction) : "\u2014"
      }) : null]
    }), t[0] = u, t[1] = o, t[2] = n, t[3] = r, t[4] = i, t[5] = l, t[6] = a, t[7] = c, t[8] = s, t[9] = p;
  } else p = t[9];
  return p;
}
function Yf_(e) {
  const t = dc(YTe.skeleton, e);
  return o_("span", {
    className: t.className,
    style: t.style,
    "aria-hidden": !0
  });
}
function Xf_(e) {
  const t = $qt(53),
    {
      row: n,
      rank: i,
      showRank: r,
      creatorCell: s,
      showInvocationColumns: o,
      showActionColumn: a,
      showUsageIcon: c,
      usageTooltip: l,
      hasDescription: u
    } = e;
  let h;
  t[0] !== n.usageCount ? (h = n.usageCount !== void 0 ? USh.format(n.usageCount) : "\u2014", t[0] = n.usageCount, t[1] = h) : h = t[1];
  const p = h;
  let g, f;
  t[2] !== n.agentCount || t[3] !== n.humanCount ? (g = Uf_(n.humanCount, n.agentCount), f = g !== void 0 ? $Sh.format(g) : "\u2014", t[2] = n.agentCount, t[3] = n.humanCount, t[4] = g, t[5] = f) : (g = t[4], f = t[5]);
  const v = f;
  let b;
  t[6] !== n.name || t[7] !== n.titleAnnotation ? (b = n.titleAnnotation ? h4(qCo, {
    children: [n.name, " ", h4($s, {
      size: "sm",
      color: "secondary",
      as: "span",
      children: ["(", n.titleAnnotation, ")"]
    })]
  }) : n.name, t[6] = n.name, t[7] = n.titleAnnotation, t[8] = b) : b = t[8];
  const y = b;
  let w;
  if (t[9] !== g || t[10] !== v || t[11] !== s || t[12] !== u || t[13] !== i || t[14] !== n.action || t[15] !== n.description || t[16] !== n.leading || t[17] !== n.name || t[18] !== n.onRowClick || t[19] !== a || t[20] !== o || t[21] !== r || t[22] !== c || t[23] !== y || t[24] !== p || t[25] !== l) {
    const E = {
        className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1xp8n7a cursor-ui-mix8c7 cursor-ui-1e1y6u3 cursor-ui-6ikm8r cursor-ui-10wlt62"
      },
      x = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli cursor-ui-h8yej3"
      },
      A = {
        0: {
          className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli"
        },
        1: {
          className: "cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-xm9e6e cursor-ui-euugli"
        }
      }[!!u << 0],
      M = {
        className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1r8uery cursor-ui-euugli"
      },
      D = n.leading ? o_("div", {
        className: ri("ui-usage-table__leading", E.className),
        style: E.style,
        children: n.leading
      }) : null,
      L = ri("ui-usage-table__name", A.className);
    let O;
    t[27] !== A || t[28] !== L || t[29] !== y ? (O = o_($s, {
      size: "md",
      color: "primary",
      className: L,
      style: A.style,
      as: "span",
      truncate: !0,
      children: y
    }), t[27] = A, t[28] = L, t[29] = y, t[30] = O) : O = t[30];
    const F = n.description != null ? o_($s, {
      size: "sm",
      color: "tertiary",
      className: ri("ui-usage-table__description", M.className),
      style: M.style,
      as: "span",
      truncate: !0,
      children: n.description
    }) : null;
    let H;
    t[31] !== D || t[32] !== O || t[33] !== F ? (H = h4(qCo, {
      children: [D, O, F]
    }), t[31] = D, t[32] = O, t[33] = F, t[34] = H) : H = t[34];
    const B = H,
      G = n.onRowClick;
    let j;
    t[35] !== G || t[36] !== n.name ? (j = G ? {
      "data-clickable": "",
      role: "button",
      tabIndex: 0,
      "aria-label": `Open ${n.name}`,
      onClick: G,
      onKeyDown: dt => {
        (dt.key === "Enter" || dt.key === " ") && (dt.preventDefault(), G());
      }
    } : void 0, t[35] = G, t[36] = n.name, t[37] = j) : j = t[37];
    const q = j,
      z = a,
      Y = !a && o,
      Z = !a && !o,
      X = dc(BSh, YTe.row, G ? YTe.rowClickable : null),
      K = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-yab65l cursor-ui-1xpa7k cursor-ui-4b2ntj cursor-ui-11wthnw cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-yab65l cursor-ui-1xpa7k cursor-ui-4b2ntj cursor-ui-11wthnw cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-1wryemj cursor-ui-1go36yk cursor-ui-b9ed0"
        }
      }[!!r << 0],
      Q = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-14atkfc cursor-ui-yab65l cursor-ui-1wryemj cursor-ui-1go36yk cursor-ui-b9ed0"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-14atkfc cursor-ui-yab65l cursor-ui-1wryemj"
        }
      }[!!r << 0],
      te = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-xymvpz cursor-ui-1lfpczk cursor-ui-1yxiud8 cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-xymvpz cursor-ui-1lfpczk cursor-ui-1yxiud8 cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj cursor-ui-1ybcgki cursor-ui-1d571mg"
        }
      }[!!Z << 0],
      ee = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-v0g687 cursor-ui-5yr4ai cursor-ui-1qg3m7i cursor-ui-11mpw84 cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-v0g687 cursor-ui-5yr4ai cursor-ui-1qg3m7i cursor-ui-11mpw84 cursor-ui-1wryemj cursor-ui-1ybcgki cursor-ui-1d571mg"
        }
      }[!!Y << 0],
      ne = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-euugli"
      },
      oe = {
        className: "cursor-ui-2lah0s"
      },
      ce = {
        className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli"
      },
      le = {
        className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-2lah0s cursor-ui-11twubx"
      },
      ue = {
        className: "cursor-ui-2lah0s cursor-ui-15hfatp cursor-ui-4b2ntj cursor-ui-ss6m8b cursor-ui-1hr2gdg"
      },
      de = {
        className: "cursor-ui-3nfvp2 cursor-ui-dt55o3"
      },
      pe = {
        className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-t0e3qv cursor-ui-19aaqeu cursor-ui-7gh5u8 cursor-ui-t3l3uh cursor-ui-g3p6pi cursor-ui-6ekqhr"
      },
      fe = c ? o_(ki, {
        name: "chart-bars",
        size: "sm",
        className: ri("ui-usage-table__usage-icon", de.className),
        style: {
          ...de.style,
          verticalAlign: "-2px"
        },
        "aria-hidden": !0
      }) : null;
    let me;
    t[38] !== p ? (me = o_("span", {
      className: "ui-usage-table__usage-text",
      children: p
    }), t[38] = p, t[39] = me) : me = t[39];
    let Ce;
    t[40] !== fe || t[41] !== me ? (Ce = h4(qCo, {
      children: [fe, me]
    }), t[40] = fe, t[41] = me, t[42] = Ce) : Ce = t[42];
    const ye = Ce,
      ke = {
        0: {
          className: "cursor-ui-xymvpz cursor-ui-1uhho1l cursor-ui-1yxiud8 cursor-ui-oyc9vk cursor-ui-2lprc cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-xymvpz cursor-ui-1uhho1l cursor-ui-1yxiud8 cursor-ui-oyc9vk cursor-ui-2lprc cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj cursor-ui-1ybcgki cursor-ui-1d571mg"
        }
      }[!!z << 0],
      Re = {
        className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1qh17o cursor-ui-52jm1j cursor-ui-t3l3uh cursor-ui-7pq1vu cursor-ui-6ekqhr"
      },
      Ne = ri("ui-usage-table__row", X.className),
      Ke = X.style,
      qe = ri("ui-usage-table__name-cell", Q.className);
    let je;
    t[43] !== B ? (je = o_("div", {
      className: ri("ui-usage-table__name-content", x.className),
      style: x.style,
      children: B
    }), t[43] = B, t[44] = je) : je = t[44];
    let it;
    t[45] !== Q || t[46] !== qe || t[47] !== je ? (it = o_("td", {
      className: qe,
      style: Q.style,
      children: je
    }), t[45] = Q, t[46] = qe, t[47] = je, t[48] = it) : it = t[48];
    const Ge = ri("ui-usage-table__usage", te.className),
      Xe = l != null ? o_(Zh, {
        content: l,
        openDelay: 20,
        children: o_("span", {
          className: ri("ui-usage-table__usage-content", pe.className),
          style: pe.style,
          children: ye
        })
      }) : ye;
    let Be;
    t[49] !== Ge || t[50] !== Xe || t[51] !== te ? (Be = o_("td", {
      className: Ge,
      style: te.style,
      children: Xe
    }), t[49] = Ge, t[50] = Xe, t[51] = te, t[52] = Be) : Be = t[52], w = h4("tr", {
      className: Ne,
      style: Ke,
      ...q,
      children: [i !== void 0 ? o_("td", {
        className: ri("ui-usage-table__rank", K.className),
        style: K.style,
        children: i
      }) : null, it, s, Be, o ? o_("td", {
        className: ri("ui-usage-table__agent-share", ee.className),
        style: ee.style,
        children: g !== void 0 ? o_(Zh, {
          content: HSh,
          openDelay: 20,
          children: h4("div", {
            className: ri("ui-usage-table__agent-share-content", ne.className),
            style: ne.style,
            children: [o_(ki, {
              name: "person",
              size: "sm",
              className: ri("ui-usage-table__agent-share-icon", oe.className),
              style: {
                ...oe.style,
                color: Wte["--cursor-text-tertiary"]
              },
              "aria-hidden": !0
            }), o_(xx, {
              variant: "bar",
              value: g,
              color: "secondary",
              className: ri("ui-usage-table__agent-share-bar", ce.className),
              style: ce.style,
              "aria-label": `Agent share ${v}`
            }), h4("span", {
              className: ri("ui-usage-table__agent-share-trailing", le.className),
              style: le.style,
              children: [o_(ki, {
                name: "robot",
                size: "sm",
                className: ri("ui-usage-table__agent-share-icon", oe.className),
                style: {
                  ...oe.style,
                  color: Wte["--cursor-text-tertiary"]
                },
                "aria-hidden": !0
              }), o_("span", {
                className: ri("ui-usage-table__agent-share-text", ue.className),
                style: ue.style,
                children: v
              })]
            })]
          })
        }) : v
      }) : null, a ? n.action !== void 0 ? o_("td", {
        className: ri("ui-usage-table__action", ke.className),
        style: ke.style,
        onClick: Qf_,
        onKeyDown: Zf_,
        children: n.action
      }) : o_("td", {
        className: ri("ui-usage-table__action", ke.className),
        style: ke.style,
        children: G ? o_("span", {
          className: ri("ui-usage-table__open-chevron", Re.className),
          style: Re.style,
          "aria-hidden": !0,
          children: o_(ki, {
            name: "chevron-right",
            size: "sm"
          })
        }) : null
      }) : null]
    }), t[9] = g, t[10] = v, t[11] = s, t[12] = u, t[13] = i, t[14] = n.action, t[15] = n.description, t[16] = n.leading, t[17] = n.name, t[18] = n.onRowClick, t[19] = a, t[20] = o, t[21] = r, t[22] = c, t[23] = y, t[24] = p, t[25] = l, t[26] = w;
  } else w = t[26];
  return w;
}
function Zf_(e) {
  return e.stopPropagation();
}
function Qf_(e) {
  return e.stopPropagation();
}
function Jf_(e) {
  const t = $qt(30),
    {
      creator: n,
      visual: i
    } = e;
  let r, s, o, a, c, l, u, h, p, g, f, v;
  if (t[0] !== n || t[1] !== i) {
    v = Symbol.for("react.early_return_sentinel");
    e: {
      const E = {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-v0g687 cursor-ui-phdvex cursor-ui-17v7654 cursor-ui-cnomtp cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-1wryemj"
        },
        x = {
          className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-euugli"
        },
        A = {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-1pwdyn5 cursor-ui-1vatr1o cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1aeic0j cursor-ui-141kqco cursor-ui-17fyfba cursor-ui-1arpupx cursor-ui-1i4c3av cursor-ui-i07v4r cursor-ui-19aaqeu cursor-ui-1k6wstc cursor-ui-1yl5bsf cursor-ui-o5v014"
        },
        M = {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-6jxa94 cursor-ui-1v9usgg cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-1043rbw"
        };
      if (o = {
        className: "cursor-ui-euugli"
      }, s = n?.trim(), s === void 0 || s.length === 0) {
        v = o_("td", {
          className: ri("ui-usage-table__creator-cell", E.className),
          style: E.style,
          children: "\u2014"
        });
        break e;
      }
      g = ri("ui-usage-table__creator-cell", E.className), f = E.style, u = ri("ui-usage-table__creator-content", x.className), h = x.style, p = i ? o_("span", {
        className: ri("ui-usage-table__creator-logo", M.className),
        style: M.style,
        "aria-hidden": !0,
        children: i
      }) : o_("span", {
        className: ri("ui-usage-table__creator-avatar", A.className),
        style: A.style,
        "aria-hidden": !0,
        children: ev_(s)
      }), r = $s, a = "sm", c = "secondary", l = ri("ui-usage-table__creator", o.className);
    }
    t[0] = n, t[1] = i, t[2] = r, t[3] = s, t[4] = o, t[5] = a, t[6] = c, t[7] = l, t[8] = u, t[9] = h, t[10] = p, t[11] = g, t[12] = f, t[13] = v;
  } else r = t[2], s = t[3], o = t[4], a = t[5], c = t[6], l = t[7], u = t[8], h = t[9], p = t[10], g = t[11], f = t[12], v = t[13];
  if (v !== Symbol.for("react.early_return_sentinel")) return v;
  let b;
  t[14] !== r || t[15] !== s || t[16] !== o.style || t[17] !== a || t[18] !== c || t[19] !== l ? (b = o_(r, {
    size: a,
    color: c,
    className: l,
    style: o.style,
    as: "span",
    truncate: !0,
    children: s
  }), t[14] = r, t[15] = s, t[16] = o.style, t[17] = a, t[18] = c, t[19] = l, t[20] = b) : b = t[20];
  let y;
  t[21] !== b || t[22] !== u || t[23] !== h || t[24] !== p ? (y = h4("div", {
    className: u,
    style: h,
    children: [p, b]
  }), t[21] = b, t[22] = u, t[23] = h, t[24] = p, t[25] = y) : y = t[25];
  let w;
  return t[26] !== y || t[27] !== g || t[28] !== f ? (w = o_("td", {
    className: g,
    style: f,
    children: y
  }), t[26] = y, t[27] = g, t[28] = f, t[29] = w) : w = t[29], w;
}
function ev_(e) {
  return (e.trim()[0] ?? "").toUpperCase();
}
var YTe,
  USh,
  $Sh,
  HSh,
  WSh,
  GSh,
  tv_ = W({
    "UsageTable.js"() {
      "use strict";

      I(), mi(), CCo(), mB(), Bf_(), YTe = {
        row: {
          kMwMTN: "cursor-ui-1wd3ewq",
          $$css: !0
        },
        rowClickable: {
          kkrTdU: "cursor-ui-1ypdohk",
          kMeerF: "cursor-ui-1k57tk5 cursor-ui-4xl6zf",
          k3XXqK: "cursor-ui-1t137rt cursor-ui-9v5kkp",
          kjBf7l: "cursor-ui-1uczgqu cursor-ui-8w47nc",
          kInvED: "cursor-ui-1wfwxd8 cursor-ui-y9f4xx",
          kIxVMA: "cursor-ui-10kfwgp",
          ksF3WI: "cursor-ui-1qwi9e9",
          kYm2EN: "cursor-ui-7ne0kr",
          kqGeR4: "cursor-ui-bqnjih",
          $$css: !0
        },
        skeleton: {
          k1xSpc: "cursor-ui-1rg5ohu",
          kZKoxP: "cursor-ui-170jfvy",
          kaIpWk: "cursor-ui-1e1y6u3",
          kWkggS: "cursor-ui-qcqck4",
          kKVMdj: "cursor-ui-b6nxcn",
          k44tkh: "cursor-ui-1sbju2s",
          kyAemX: "cursor-ui-4hg4is",
          ko0y90: "cursor-ui-a4qsjk",
          kXLuUW: "cursor-ui-xymvpz",
          $$css: !0
        },
        skeletonName: {
          kzqmXN: "cursor-ui-inu3np",
          k7Eaqz: "cursor-ui-450l9j",
          ks0D6T: "cursor-ui-1racy4e",
          $$css: !0
        },
        skeletonDescription: {
          kzqmXN: "cursor-ui-ycev2y",
          k7Eaqz: "cursor-ui-6c5l4p",
          ks0D6T: "cursor-ui-14lruf5",
          $$css: !0
        },
        skeletonCreator: {
          kzqmXN: "cursor-ui-15yg21f",
          $$css: !0
        },
        skeletonUsage: {
          kzqmXN: "cursor-ui-1td3qas",
          $$css: !0
        },
        skeletonBar: {
          kzqmXN: "cursor-ui-1g6vzv9",
          $$css: !0
        },
        skeletonAction: {
          kzqmXN: "cursor-ui-187nhsf",
          kZKoxP: "cursor-ui-lup9mm",
          kaIpWk: "cursor-ui-1i4c3av",
          $$css: !0
        },
        skeletonActionChevron: {
          kzqmXN: "cursor-ui-smyaan",
          $$css: !0
        }
      }, USh = new Intl.NumberFormat(void 0, {
        notation: "compact",
        maximumFractionDigits: 1
      }), $Sh = new Intl.NumberFormat(void 0, {
        style: "percent",
        maximumFractionDigits: 0
      }), HSh = "Indicates how often the skill was invoked by the agent vs. by a human. Higher % means more agent-invocations.", WSh = [{
        value: "last_7d",
        label: "7d"
      }, {
        value: "last_30d",
        label: "30d"
      }, {
        value: "last_90d",
        label: "3mo"
      }], GSh = [{
        value: 5,
        label: "5"
      }, {
        value: 10,
        label: "10"
      }, {
        value: 25,
        label: "25"
      }, {
        value: 50,
        label: "50"
      }];
    }
  });
import { jsx as Nb, jsxs as Jq, Fragment as jSh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NJi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as dNe, useState as s9, useEffect as B7e, useImperativeHandle as nv_ } from "./react-runtime/react/esm-index-production.js";
import { createPortal as iv_ } from "./react-runtime/react-dom/esm-index-production.js";
function VSh(e) {
  const t = NJi(2);
  let n;
  return t[0] !== e ? (n = Nb(Sr, {
    ...e,
    variant: "text",
    size: "md",
    frame: "content",
    rootStyle: OJi.inlineSelector
  }), t[0] = e, t[1] = n) : n = t[1], n;
}
function rv_() {
  return OJi.root;
}
function qSh(e, t) {
  const n = e.pluginName?.trim().toLowerCase();
  return e.pluginId !== void 0 && e.pluginId === t.id || n !== void 0 && (n === t.name.trim().toLowerCase() || n === t.displayName.trim().toLowerCase());
}
function sv_(e) {
  return Nb(JBn, {
    ...e
  });
}
function ov_(e, t) {
  return e.trim().toLowerCase() === t.trim().toLowerCase();
}
function zSh(e, t) {
  return e.scope === "plugin" && qSh(e, t) ? !0 : e.configureModel?.sources.some(n => n.kind === "plugin" && qSh(n, t)) ?? !1;
}
function zCo(e, t, n) {
  const i = e.filter(r => zSh(r, t));
  return i.find(r => r.name === n) ?? i.find(r => ov_(r.name, n));
}
function KSh(e, t) {
  const n = new Map();
  for (const i of e) n.set(i.id, Z_u(i, r => zCo(t, i, r)?.iconUrl));
  return n;
}
function KCo(e) {
  return e ?? "marketplace";
}