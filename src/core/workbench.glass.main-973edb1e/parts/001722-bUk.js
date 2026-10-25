function bUk(t) {
  const e = FAn(124),
    {
      title: n,
      titleAccessory: i,
      rows: r,
      showRank: s,
      showCreatorColumn: o,
      showUsageIcon: a,
      usageTooltip: l,
      rankOffset: c,
      dateRange: u,
      onDateRangeChange: d,
      isLoading: h,
      emptyMessage: p,
      pageNumber: f,
      hasMore: g,
      totalRows: _,
      onPagePrev: b,
      onPageNext: y,
      pageSize: S,
      onPageSizeChange: k
    } = t,
    w = s === void 0 ? !0 : s,
    T = o === void 0 ? !1 : o,
    I = a === void 0 ? !1 : a,
    A = c === void 0 ? 0 : c,
    P = h === void 0 ? !1 : h,
    M = p === void 0 ? "No usage data" : p,
    N = f === void 0 ? 1 : f,
    O = g === void 0 ? !1 : g,
    U = S === void 0 ? 5 : S,
    j = u !== void 0 && d !== void 0,
    $ = b !== void 0 && y !== void 0,
    H = k !== void 0,
    W = $ || H,
    z = r.length === 0 ? 0 : A + 1,
    K = r.length === 0 ? 0 : A + r.length;
  let G;
  e[0] !== O || e[1] !== _ || e[2] !== K ? (G = _ !== void 0 ? _.toString() : O ? `${K + 1}+` : K.toString(), e[0] = O, e[1] = _, e[2] = K, e[3] = G) : G = e[3];
  const Y = G;
  let Q;
  e[4] !== r ? (Q = r.some(wUk), e[4] = r, e[5] = Q) : Q = e[5];
  const X = Q;
  let ee;
  e[6] !== X || e[7] !== r ? (ee = X || r.some(kUk), e[6] = X, e[7] = r, e[8] = ee) : ee = e[8];
  const te = ee;
  let ie;
  e[9] !== r ? (ie = r.some(SUk), e[9] = r, e[10] = ie) : ie = e[10];
  const re = ie;
  let se;
  e[11] !== r ? (se = r.some(yUk), e[11] = r, e[12] = se) : se = e[12];
  const oe = se,
    le = !P && r.length === 0,
    ce = (w ? 1 : 0) + 1 + (T ? 1 : 0) + 1 + (re ? 1 : 0) + (te ? 1 : 0),
    ae = le ? 0 : Math.max(0, U - r.length);
  let de;
  if (e[13] !== P || e[14] !== ae || e[15] !== A || e[16] !== r.length) {
    let Pe;
    e[18] !== P || e[19] !== A || e[20] !== r.length ? (Pe = (Oe, Je) => {
      const it = A + r.length + Je + 1;
      return {
        key: `${P ? "loading" : "empty"}-${it}`,
        label: P ? "Loading..." : "\u2014",
        rank: P ? it : void 0
      };
    }, e[18] = P, e[19] = A, e[20] = r.length, e[21] = Pe) : Pe = e[21], de = Array.from({
      length: ae
    }, Pe), e[13] = P, e[14] = ae, e[15] = A, e[16] = r.length, e[17] = de;
  } else de = e[17];
  const ue = de,
    pe = n != null || i != null,
    me = pe || j;
  let fe, be, ge, _e, Ee, ye, Te, Ce, De, Re, Me, Fe;
  if (e[22] !== ce || e[23] !== u || e[24] !== M || e[25] !== oe || e[26] !== X || e[27] !== P || e[28] !== d || e[29] !== ue || e[30] !== A || e[31] !== r || e[32] !== te || e[33] !== T || e[34] !== j || e[35] !== le || e[36] !== me || e[37] !== re || e[38] !== w || e[39] !== pe || e[40] !== I || e[41] !== n || e[42] !== i || e[43] !== l) {
    const Pe = {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-11twubx cursor-ui-h8yej3 cursor-ui-euugli"
      },
      Oe = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-1jlwbde cursor-ui-exx8yu cursor-ui-1yxiud8 cursor-ui-18d9i69 cursor-ui-yab65l cursor-ui-8kmwxx"
      },
      Je = {
        className: "cursor-ui-3nfvp2 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-1q0g3np cursor-ui-1a02dak cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli"
      },
      it = {
        className: "cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b"
      },
      rt = {
        className: "cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-193iq5w cursor-ui-w2csxc cursor-ui-10wlt62 cursor-ui-12h1iku cursor-ui-1597r2g cursor-ui-4o0cs4 cursor-ui-45edv5 cursor-ui-122zoth cursor-ui-5xjfoy cursor-ui-slcx10 cursor-ui-nbssts"
      },
      Ke = {
        className: "cursor-ui-h8yej3 cursor-ui-gqtt45 cursor-ui-193iq5w cursor-ui-1vathgz cursor-ui-17efq8h cursor-ui-140o2bo"
      },
      nt = {
        className: "cursor-ui-s5h3dt"
      },
      ze = {
        className: "cursor-ui-14atkfc"
      },
      ct = {
        className: "cursor-ui-16s0kzc cursor-ui-1fohrsg"
      },
      ht = {
        className: "cursor-ui-1fu8urw"
      },
      xe = {
        className: "cursor-ui-1oysuqx cursor-ui-1e3eesr cursor-ui-17h7dkw"
      },
      lt = {
        0: {
          className: "cursor-ui-1td3qas"
        },
        1: {
          className: "cursor-ui-1dmp6jm"
        }
      }[!!X << 0],
      He = {
        className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-v0g687 cursor-ui-xymvpz cursor-ui-1dordt6 cursor-ui-1wm8ruf cursor-ui-2b8uid"
      };
    Re = pi("ui-usage-table", Pe.className), Me = Pe.style, Fe = me ? bG("div", {
      className: pi("ui-usage-table__header", Oe.className),
      style: Oe.style,
      children: [pe ? bG("div", {
        className: pi("ui-usage-table__title-group", Je.className),
        style: Je.style,
        children: [n != null ? e1(Jt, {
          size: "md",
          weight: "medium",
          className: pi("ui-usage-table__title", it.className),
          style: it.style,
          as: "h3",
          children: n
        }) : null, i]
      }) : null, j ? e1(_Uk, {
        dateRange: u,
        onDateRangeChange: d
      }) : null]
    }) : null, Ce = pi("ui-usage-table__table-shell", rt.className), De = rt.style, _e = pi("ui-usage-table__table", Ke.className), Ee = Ke.style, ye = T ? "" : void 0;
    const Ne = w ? e1("col", {
      className: pi("ui-usage-table__rank-col", nt.className),
      style: nt.style
    }) : null;
    let tt;
    e[56] === Symbol.for("react.memo_cache_sentinel") ? (tt = e1("col", {
      className: pi("ui-usage-table__name-col", ze.className),
      style: ze.style
    }), e[56] = tt) : tt = e[56];
    const ot = T ? e1("col", {
      className: pi("ui-usage-table__creator-col", ct.className),
      style: ct.style
    }) : null;
    let gt;
    e[57] === Symbol.for("react.memo_cache_sentinel") ? (gt = e1("col", {
      className: pi("ui-usage-table__usage-col", ht.className),
      style: ht.style
    }), e[57] = gt) : gt = e[57];
    const pt = re ? e1("col", {
        className: pi("ui-usage-table__agent-share-col", xe.className),
        style: xe.style
      }) : null,
      mt = te ? e1("col", {
        className: pi("ui-usage-table__action-col", lt.className),
        style: lt.style
      }) : null;
    if (e[58] !== Ne || e[59] !== ot || e[60] !== pt || e[61] !== mt ? (Te = bG("colgroup", {
      children: [Ne, tt, ot, gt, pt, mt]
    }), e[58] = Ne, e[59] = ot, e[60] = pt, e[61] = mt, e[62] = Te) : Te = e[62], e[63] !== oe || e[64] !== A || e[65] !== r || e[66] !== te || e[67] !== T || e[68] !== re || e[69] !== w || e[70] !== I || e[71] !== l) {
      let bt;
      e[73] !== oe || e[74] !== A || e[75] !== te || e[76] !== T || e[77] !== re || e[78] !== w || e[79] !== I || e[80] !== l ? (bt = (It, Et) => e1(xUk, {
        row: It,
        rank: w ? A + Et + 1 : void 0,
        showRank: w,
        creatorCell: T ? e1(PUk, {
          creator: It.creator,
          visual: It.creatorVisual
        }) : void 0,
        showInvocationColumns: re,
        showActionColumn: te,
        showUsageIcon: I,
        usageTooltip: l,
        hasDescription: oe
      }, It.id), e[73] = oe, e[74] = A, e[75] = te, e[76] = T, e[77] = re, e[78] = w, e[79] = I, e[80] = l, e[81] = bt) : bt = e[81], fe = r.map(bt), e[63] = oe, e[64] = A, e[65] = r, e[66] = te, e[67] = T, e[68] = re, e[69] = w, e[70] = I, e[71] = l, e[72] = fe;
    } else fe = e[72];
    e[82] !== oe || e[83] !== X || e[84] !== P || e[85] !== ue || e[86] !== te || e[87] !== T || e[88] !== re || e[89] !== w ? (be = ue.map(bt => e1(EUk, {
      label: bt.label,
      rank: bt.rank,
      loading: P,
      showRank: w,
      hasDescription: oe,
      showCreatorColumn: T,
      showInvocationColumns: re,
      showActionColumn: te,
      compactActionColumn: !X
    }, bt.key)), e[82] = oe, e[83] = X, e[84] = P, e[85] = ue, e[86] = te, e[87] = T, e[88] = re, e[89] = w, e[90] = be) : be = e[90], ge = le ? e1("tr", {
      children: e1("td", {
        className: pi("ui-usage-table__empty", He.className),
        style: He.style,
        colSpan: ce,
        children: M
      })
    }) : null, e[22] = ce, e[23] = u, e[24] = M, e[25] = oe, e[26] = X, e[27] = P, e[28] = d, e[29] = ue, e[30] = A, e[31] = r, e[32] = te, e[33] = T, e[34] = j, e[35] = le, e[36] = me, e[37] = re, e[38] = w, e[39] = pe, e[40] = I, e[41] = n, e[42] = i, e[43] = l, e[44] = fe, e[45] = be, e[46] = ge, e[47] = _e, e[48] = Ee, e[49] = ye, e[50] = Te, e[51] = Ce, e[52] = De, e[53] = Re, e[54] = Me, e[55] = Fe;
  } else fe = e[44], be = e[45], ge = e[46], _e = e[47], Ee = e[48], ye = e[49], Te = e[50], Ce = e[51], De = e[52], Re = e[53], Me = e[54], Fe = e[55];
  let we;
  e[91] !== fe || e[92] !== be || e[93] !== ge ? (we = bG("tbody", {
    children: [fe, be, ge]
  }), e[91] = fe, e[92] = be, e[93] = ge, e[94] = we) : we = e[94];
  let $e;
  e[95] !== _e || e[96] !== Ee || e[97] !== ye || e[98] !== Te || e[99] !== we ? ($e = bG("table", {
    className: _e,
    style: Ee,
    "data-creator-column": ye,
    children: [Te, we]
  }), e[95] = _e, e[96] = Ee, e[97] = ye, e[98] = Te, e[99] = we, e[100] = $e) : $e = e[100];
  let Le;
  e[101] !== Ce || e[102] !== De || e[103] !== $e ? (Le = e1("div", {
    className: Ce,
    style: De,
    children: $e
  }), e[101] = Ce, e[102] = De, e[103] = $e, e[104] = Le) : Le = e[104];
  let qe;
  e[105] !== O || e[106] !== y || e[107] !== b || e[108] !== k || e[109] !== N || e[110] !== U || e[111] !== W || e[112] !== H || e[113] !== $ || e[114] !== Y || e[115] !== K || e[116] !== z ? (qe = W ? e1(CUk, {
    showPageSize: H,
    showPagination: $,
    pageSize: U,
    onPageSizeChange: k,
    visibleStart: z,
    visibleEnd: K,
    totalLabel: Y,
    pageNumber: N,
    hasMore: O,
    onPagePrev: b,
    onPageNext: y
  }) : null, e[105] = O, e[106] = y, e[107] = b, e[108] = k, e[109] = N, e[110] = U, e[111] = W, e[112] = H, e[113] = $, e[114] = Y, e[115] = K, e[116] = z, e[117] = qe) : qe = e[117];
  let Ue;
  return e[118] !== Re || e[119] !== Me || e[120] !== Fe || e[121] !== Le || e[122] !== qe ? (Ue = bG("div", {
    className: Re,
    style: Me,
    children: [Fe, Le, qe]
  }), e[118] = Re, e[119] = Me, e[120] = Fe, e[121] = Le, e[122] = qe, e[123] = Ue) : Ue = e[123], Ue;
}
function yUk(t) {
  return t.description != null;
}
function SUk(t) {
  return t.humanCount !== void 0;
}
function kUk(t) {
  return t.onRowClick !== void 0;
}
function wUk(t) {
  return t.action !== void 0;
}
function CUk(t) {
  const e = FAn(20),
    {
      showPageSize: n,
      showPagination: i,
      pageSize: r,
      onPageSizeChange: s,
      visibleStart: o,
      visibleEnd: a,
      totalLabel: l,
      pageNumber: c,
      hasMore: u,
      onPagePrev: d,
      onPageNext: h
    } = t;
  let p, f, g, _;
  if (e[0] !== u || e[1] !== h || e[2] !== d || e[3] !== s || e[4] !== c || e[5] !== r || e[6] !== n || e[7] !== i || e[8] !== l || e[9] !== a || e[10] !== o) {
    const y = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-pkkfsy cursor-ui-13ly8rp cursor-ui-17v7654 cursor-ui-18d9i69 cursor-ui-yab65l"
      },
      S = {
        className: "cursor-ui-3nfvp2 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa"
      },
      k = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa"
      },
      w = {
        className: "cursor-ui-1wm8ruf cursor-ui-1e4uaio cursor-ui-ss6m8b"
      };
    p = pi("ui-usage-table__footer", y.className), f = y.style, g = n ? bG("div", {
      className: pi("ui-usage-table__page-size", S.className),
      style: S.style,
      children: [e1(Jt, {
        size: "sm",
        color: "quaternary",
        children: "Rows per page"
      }), e1(F1, {
        value: r,
        onValueChange: T => {
          T !== null && s?.(T);
        },
        options: hff.map(TUk),
        size: "md",
        menuSize: "sm",
        hug: !0,
        "aria-label": "Rows per page"
      })]
    }) : null, _ = i ? bG("div", {
      className: pi("ui-usage-table__pagination", k.className),
      style: k.style,
      children: [bG("span", {
        className: pi("ui-usage-table__page-indicator", w.className),
        style: w.style,
        "aria-current": "page",
        children: [o, "-", a, " of ", l]
      }), e1(co, {
        icon: "chevron-left",
        size: "sm",
        variant: "ghost",
        tone: "tertiary",
        disabled: c <= 1,
        onClick: d,
        "aria-label": "Previous page"
      }), e1(co, {
        icon: "chevron-right",
        size: "sm",
        variant: "ghost",
        tone: "tertiary",
        disabled: !u,
        onClick: h,
        "aria-label": "Next page"
      })]
    }) : null, e[0] = u, e[1] = h, e[2] = d, e[3] = s, e[4] = c, e[5] = r, e[6] = n, e[7] = i, e[8] = l, e[9] = a, e[10] = o, e[11] = p, e[12] = f, e[13] = g, e[14] = _;
  } else p = e[11], f = e[12], g = e[13], _ = e[14];
  let b;
  return e[15] !== p || e[16] !== f || e[17] !== g || e[18] !== _ ? (b = bG("div", {
    className: p,
    style: f,
    children: [g, _]
  }), e[15] = p, e[16] = f, e[17] = g, e[18] = _, e[19] = b) : b = e[19], b;
}
function TUk(t) {
  return {
    value: t.value,
    label: t.label
  };
}
function EUk(t) {
  const e = FAn(20),
    {
      label: n,
      rank: i,
      loading: r,
      showRank: s,
      hasDescription: o,
      showCreatorColumn: a,
      showInvocationColumns: l,
      showActionColumn: c,
      compactActionColumn: u
    } = t,
    d = IUk;
  let h;
  if (e[0] !== u || e[1] !== o || e[2] !== n || e[3] !== r || e[4] !== i || e[5] !== c || e[6] !== a || e[7] !== l || e[8] !== s) {
    const p = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-yab65l cursor-ui-1xpa7k cursor-ui-4b2ntj cursor-ui-11wthnw cursor-ui-ss6m8b cursor-ui-uxw1ft"
      },
      f = {
        className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-14atkfc cursor-ui-yab65l"
      },
      g = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli cursor-ui-h8yej3"
      },
      _ = {
        className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1r8uery cursor-ui-euugli"
      },
      b = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-v0g687 cursor-ui-phdvex cursor-ui-17v7654 cursor-ui-cnomtp cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62"
      },
      y = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-xymvpz cursor-ui-1lfpczk cursor-ui-1yxiud8 cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-1hr2gdg cursor-ui-uxw1ft"
      },
      S = {
        className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-v0g687 cursor-ui-5yr4ai cursor-ui-1qg3m7i cursor-ui-11mpw84"
      },
      k = {
        className: "cursor-ui-xymvpz cursor-ui-1uhho1l cursor-ui-1yxiud8 cursor-ui-oyc9vk cursor-ui-2lprc cursor-ui-1hr2gdg cursor-ui-uxw1ft"
      };
    let w;
    e[10] !== n || e[11] !== r ? (w = r ? d(f4e.skeletonName) : e1(Jt, {
      size: "md",
      color: "secondary",
      as: "span",
      children: n
    }), e[10] = n, e[11] = r, e[12] = w) : w = e[12];
    const T = r && o ? e1("span", {
      className: pi("ui-usage-table__description", _.className),
      style: _.style,
      children: d(f4e.skeletonDescription)
    }) : null;
    let I;
    e[13] !== w || e[14] !== T ? (I = e1("td", {
      className: pi("ui-usage-table__name-cell", f.className),
      style: f.style,
      children: bG("div", {
        className: pi("ui-usage-table__name-content", g.className),
        style: g.style,
        children: [w, T]
      })
    }), e[13] = w, e[14] = T, e[15] = I) : I = e[15];
    let A;
    e[16] !== r ? (A = r ? d(f4e.skeletonUsage) : "\u2014", e[16] = r, e[17] = A) : A = e[17];
    let P;
    e[18] !== A ? (P = e1("td", {
      className: pi("ui-usage-table__usage", y.className),
      style: y.style,
      children: A
    }), e[18] = A, e[19] = P) : P = e[19], h = bG("tr", {
      className: "ui-usage-table__row ui-usage-table__row--placeholder",
      children: [s ? e1("td", {
        className: pi("ui-usage-table__rank", p.className),
        style: p.style,
        children: i ?? "\u2014"
      }) : null, I, a ? e1("td", {
        className: pi("ui-usage-table__creator-cell", b.className),
        style: b.style,
        children: r ? d(f4e.skeletonCreator) : "\u2014"
      }) : null, P, l ? e1("td", {
        className: pi("ui-usage-table__agent-share", S.className),
        style: S.style,
        children: r ? d(f4e.skeletonBar) : "\u2014"
      }) : null, c ? e1("td", {
        className: pi("ui-usage-table__action", k.className),
        style: k.style,
        children: r ? d(u ? f4e.skeletonActionChevron : f4e.skeletonAction) : "\u2014"
      }) : null]
    }), e[0] = u, e[1] = o, e[2] = n, e[3] = r, e[4] = i, e[5] = c, e[6] = a, e[7] = l, e[8] = s, e[9] = h;
  } else h = e[9];
  return h;
}
function IUk(t) {
  const e = Cc(f4e.skeleton, t);
  return e1("span", {
    className: e.className,
    style: e.style,
    "aria-hidden": !0
  });
}
function xUk(t) {
  const e = FAn(53),
    {
      row: n,
      rank: i,
      showRank: r,
      creatorCell: s,
      showInvocationColumns: o,
      showActionColumn: a,
      showUsageIcon: l,
      usageTooltip: c,
      hasDescription: u
    } = t;
  let d;
  e[0] !== n.usageCount ? (d = n.usageCount !== void 0 ? lff.format(n.usageCount) : "\u2014", e[0] = n.usageCount, e[1] = d) : d = e[1];
  const h = d;
  let p, f;
  e[2] !== n.agentCount || e[3] !== n.humanCount ? (p = vUk(n.humanCount, n.agentCount), f = p !== void 0 ? cff.format(p) : "\u2014", e[2] = n.agentCount, e[3] = n.humanCount, e[4] = p, e[5] = f) : (p = e[4], f = e[5]);
  const g = f;
  let _;
  e[6] !== n.name || e[7] !== n.titleAnnotation ? (_ = n.titleAnnotation ? bG(Xol, {
    children: [n.name, " ", bG(Jt, {
      size: "sm",
      color: "secondary",
      as: "span",
      children: ["(", n.titleAnnotation, ")"]
    })]
  }) : n.name, e[6] = n.name, e[7] = n.titleAnnotation, e[8] = _) : _ = e[8];
  const b = _;
  let y;
  if (e[9] !== p || e[10] !== g || e[11] !== s || e[12] !== u || e[13] !== i || e[14] !== n.action || e[15] !== n.description || e[16] !== n.leading || e[17] !== n.name || e[18] !== n.onRowClick || e[19] !== a || e[20] !== o || e[21] !== r || e[22] !== l || e[23] !== b || e[24] !== h || e[25] !== c) {
    const S = {
        className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1xp8n7a cursor-ui-mix8c7 cursor-ui-1e1y6u3 cursor-ui-6ikm8r cursor-ui-10wlt62"
      },
      k = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli cursor-ui-h8yej3"
      },
      w = {
        0: {
          className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli"
        },
        1: {
          className: "cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-xm9e6e cursor-ui-euugli"
        }
      }[!!u << 0],
      T = {
        className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-1r8uery cursor-ui-euugli"
      },
      I = n.leading ? e1("div", {
        className: pi("ui-usage-table__leading", S.className),
        style: S.style,
        children: n.leading
      }) : null,
      A = pi("ui-usage-table__name", w.className);
    let P;
    e[27] !== w || e[28] !== A || e[29] !== b ? (P = e1(Jt, {
      size: "md",
      color: "primary",
      className: A,
      style: w.style,
      as: "span",
      truncate: !0,
      children: b
    }), e[27] = w, e[28] = A, e[29] = b, e[30] = P) : P = e[30];
    const M = n.description != null ? e1(Jt, {
      size: "sm",
      color: "tertiary",
      className: pi("ui-usage-table__description", T.className),
      style: T.style,
      as: "span",
      truncate: !0,
      children: n.description
    }) : null;
    let N;
    e[31] !== I || e[32] !== P || e[33] !== M ? (N = bG(Xol, {
      children: [I, P, M]
    }), e[31] = I, e[32] = P, e[33] = M, e[34] = N) : N = e[34];
    const O = N,
      U = n.onRowClick;
    let j;
    e[35] !== U || e[36] !== n.name ? (j = U ? {
      "data-clickable": "",
      role: "button",
      tabIndex: 0,
      "aria-label": `Open ${n.name}`,
      onClick: U,
      onKeyDown: De => {
        (De.key === "Enter" || De.key === " ") && (De.preventDefault(), U());
      }
    } : void 0, e[35] = U, e[36] = n.name, e[37] = j) : j = e[37];
    const $ = j,
      H = a,
      W = !a && o,
      z = !a && !o,
      K = Cc(aff, f4e.row, U ? f4e.rowClickable : null),
      G = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-yab65l cursor-ui-1xpa7k cursor-ui-4b2ntj cursor-ui-11wthnw cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-yab65l cursor-ui-1xpa7k cursor-ui-4b2ntj cursor-ui-11wthnw cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-1wryemj cursor-ui-1go36yk cursor-ui-b9ed0"
        }
      }[!!r << 0],
      Y = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-14atkfc cursor-ui-yab65l cursor-ui-1wryemj cursor-ui-1go36yk cursor-ui-b9ed0"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1qg3m7i cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-14atkfc cursor-ui-yab65l cursor-ui-1wryemj"
        }
      }[!!r << 0],
      Q = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-xymvpz cursor-ui-1lfpczk cursor-ui-1yxiud8 cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-xymvpz cursor-ui-1lfpczk cursor-ui-1yxiud8 cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj cursor-ui-1ybcgki cursor-ui-1d571mg"
        }
      }[!!z << 0],
      X = {
        0: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-v0g687 cursor-ui-5yr4ai cursor-ui-1qg3m7i cursor-ui-11mpw84 cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-1wm8ruf cursor-ui-ss6m8b cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-v0g687 cursor-ui-5yr4ai cursor-ui-1qg3m7i cursor-ui-11mpw84 cursor-ui-1wryemj cursor-ui-1ybcgki cursor-ui-1d571mg"
        }
      }[!!W << 0],
      ee = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-euugli"
      },
      te = {
        className: "cursor-ui-2lah0s"
      },
      ie = {
        className: "cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-euugli"
      },
      re = {
        className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-2lah0s cursor-ui-11twubx"
      },
      se = {
        className: "cursor-ui-2lah0s cursor-ui-15hfatp cursor-ui-4b2ntj cursor-ui-ss6m8b cursor-ui-1hr2gdg"
      },
      oe = {
        className: "cursor-ui-3nfvp2 cursor-ui-dt55o3"
      },
      le = {
        className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-t0e3qv cursor-ui-19aaqeu cursor-ui-7gh5u8 cursor-ui-t3l3uh cursor-ui-g3p6pi cursor-ui-6ekqhr"
      },
      ce = l ? e1($t, {
        name: "chart-bars",
        size: "sm",
        className: pi("ui-usage-table__usage-icon", oe.className),
        style: {
          ...oe.style,
          verticalAlign: "-2px"
        },
        "aria-hidden": !0
      }) : null;
    let ae;
    e[38] !== h ? (ae = e1("span", {
      className: "ui-usage-table__usage-text",
      children: h
    }), e[38] = h, e[39] = ae) : ae = e[39];
    let de;
    e[40] !== ce || e[41] !== ae ? (de = bG(Xol, {
      children: [ce, ae]
    }), e[40] = ce, e[41] = ae, e[42] = de) : de = e[42];
    const ue = de,
      pe = {
        0: {
          className: "cursor-ui-xymvpz cursor-ui-1uhho1l cursor-ui-1yxiud8 cursor-ui-oyc9vk cursor-ui-2lprc cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj"
        },
        1: {
          className: "cursor-ui-xymvpz cursor-ui-1uhho1l cursor-ui-1yxiud8 cursor-ui-oyc9vk cursor-ui-2lprc cursor-ui-1hr2gdg cursor-ui-uxw1ft cursor-ui-1wryemj cursor-ui-1ybcgki cursor-ui-1d571mg"
        }
      }[!!H << 0],
      me = {
        className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1qh17o cursor-ui-52jm1j cursor-ui-t3l3uh cursor-ui-7pq1vu cursor-ui-6ekqhr"
      },
      fe = pi("ui-usage-table__row", K.className),
      be = K.style,
      ge = pi("ui-usage-table__name-cell", Y.className);
    let _e;
    e[43] !== O ? (_e = e1("div", {
      className: pi("ui-usage-table__name-content", k.className),
      style: k.style,
      children: O
    }), e[43] = O, e[44] = _e) : _e = e[44];
    let Ee;
    e[45] !== Y || e[46] !== ge || e[47] !== _e ? (Ee = e1("td", {
      className: ge,
      style: Y.style,
      children: _e
    }), e[45] = Y, e[46] = ge, e[47] = _e, e[48] = Ee) : Ee = e[48];
    const ye = pi("ui-usage-table__usage", Q.className),
      Te = c != null ? e1(Cs, {
        content: c,
        openDelay: 20,
        children: e1("span", {
          className: pi("ui-usage-table__usage-content", le.className),
          style: le.style,
          children: ue
        })
      }) : ue;
    let Ce;
    e[49] !== ye || e[50] !== Te || e[51] !== Q ? (Ce = e1("td", {
      className: ye,
      style: Q.style,
      children: Te
    }), e[49] = ye, e[50] = Te, e[51] = Q, e[52] = Ce) : Ce = e[52], y = bG("tr", {
      className: fe,
      style: be,
      ...$,
      children: [i !== void 0 ? e1("td", {
        className: pi("ui-usage-table__rank", G.className),
        style: G.style,
        children: i
      }) : null, Ee, s, Ce, o ? e1("td", {
        className: pi("ui-usage-table__agent-share", X.className),
        style: X.style,
        children: p !== void 0 ? e1(Cs, {
          content: uff,
          openDelay: 20,
          children: bG("div", {
            className: pi("ui-usage-table__agent-share-content", ee.className),
            style: ee.style,
            children: [e1($t, {
              name: "person",
              size: "sm",
              className: pi("ui-usage-table__agent-share-icon", te.className),
              style: {
                ...te.style,
                color: Ope["--cursor-text-tertiary"]
              },
              "aria-hidden": !0
            }), e1(Ig, {
              variant: "bar",
              value: p,
              color: "secondary",
              className: pi("ui-usage-table__agent-share-bar", ie.className),
              style: ie.style,
              "aria-label": `Agent share ${g}`
            }), bG("span", {
              className: pi("ui-usage-table__agent-share-trailing", re.className),
              style: re.style,
              children: [e1($t, {
                name: "robot",
                size: "sm",
                className: pi("ui-usage-table__agent-share-icon", te.className),
                style: {
                  ...te.style,
                  color: Ope["--cursor-text-tertiary"]
                },
                "aria-hidden": !0
              }), e1("span", {
                className: pi("ui-usage-table__agent-share-text", se.className),
                style: se.style,
                children: g
              })]
            })]
          })
        }) : g
      }) : null, a ? n.action !== void 0 ? e1("td", {
        className: pi("ui-usage-table__action", pe.className),
        style: pe.style,
        onClick: RUk,
        onKeyDown: AUk,
        children: n.action
      }) : e1("td", {
        className: pi("ui-usage-table__action", pe.className),
        style: pe.style,
        children: U ? e1("span", {
          className: pi("ui-usage-table__open-chevron", me.className),
          style: me.style,
          "aria-hidden": !0,
          children: e1($t, {
            name: "chevron-right",
            size: "sm"
          })
        }) : null
      }) : null]
    }), e[9] = p, e[10] = g, e[11] = s, e[12] = u, e[13] = i, e[14] = n.action, e[15] = n.description, e[16] = n.leading, e[17] = n.name, e[18] = n.onRowClick, e[19] = a, e[20] = o, e[21] = r, e[22] = l, e[23] = b, e[24] = h, e[25] = c, e[26] = y;
  } else y = e[26];
  return y;
}
function AUk(t) {
  return t.stopPropagation();
}
function RUk(t) {
  return t.stopPropagation();
}
function PUk(t) {
  const e = FAn(30),
    {
      creator: n,
      visual: i
    } = t;
  let r, s, o, a, l, c, u, d, h, p, f, g;
  if (e[0] !== n || e[1] !== i) {
    g = Symbol.for("react.early_return_sentinel");
    e: {
      const S = {
          className: "cursor-ui-13ly8rp cursor-ui-1xlntvz cursor-ui-dpxx8g cursor-ui-xymvpz cursor-ui-v0g687 cursor-ui-phdvex cursor-ui-17v7654 cursor-ui-cnomtp cursor-ui-19aaqeu cursor-ui-1wm8ruf cursor-ui-uxw1ft cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-1wryemj"
        },
        k = {
          className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-euugli"
        },
        w = {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-1pwdyn5 cursor-ui-1vatr1o cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1aeic0j cursor-ui-141kqco cursor-ui-17fyfba cursor-ui-1arpupx cursor-ui-1i4c3av cursor-ui-i07v4r cursor-ui-19aaqeu cursor-ui-1k6wstc cursor-ui-1yl5bsf cursor-ui-o5v014"
        },
        T = {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-6jxa94 cursor-ui-1v9usgg cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-1043rbw"
        };
      if (o = {
        className: "cursor-ui-euugli"
      }, s = n?.trim(), s === void 0 || s.length === 0) {
        g = e1("td", {
          className: pi("ui-usage-table__creator-cell", S.className),
          style: S.style,
          children: "\u2014"
        });
        break e;
      }
      p = pi("ui-usage-table__creator-cell", S.className), f = S.style, u = pi("ui-usage-table__creator-content", k.className), d = k.style, h = i ? e1("span", {
        className: pi("ui-usage-table__creator-logo", T.className),
        style: T.style,
        "aria-hidden": !0,
        children: i
      }) : e1("span", {
        className: pi("ui-usage-table__creator-avatar", w.className),
        style: w.style,
        "aria-hidden": !0,
        children: MUk(s)
      }), r = Jt, a = "sm", l = "secondary", c = pi("ui-usage-table__creator", o.className);
    }
    e[0] = n, e[1] = i, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h, e[11] = p, e[12] = f, e[13] = g;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10], p = e[11], f = e[12], g = e[13];
  if (g !== Symbol.for("react.early_return_sentinel")) return g;
  let _;
  e[14] !== r || e[15] !== s || e[16] !== o.style || e[17] !== a || e[18] !== l || e[19] !== c ? (_ = e1(r, {
    size: a,
    color: l,
    className: c,
    style: o.style,
    as: "span",
    truncate: !0,
    children: s
  }), e[14] = r, e[15] = s, e[16] = o.style, e[17] = a, e[18] = l, e[19] = c, e[20] = _) : _ = e[20];
  let b;
  e[21] !== _ || e[22] !== u || e[23] !== d || e[24] !== h ? (b = bG("div", {
    className: u,
    style: d,
    children: [h, _]
  }), e[21] = _, e[22] = u, e[23] = d, e[24] = h, e[25] = b) : b = e[25];
  let y;
  return e[26] !== b || e[27] !== p || e[28] !== f ? (y = e1("td", {
    className: p,
    style: f,
    children: b
  }), e[26] = b, e[27] = p, e[28] = f, e[29] = y) : y = e[29], y;
}
function MUk(t) {
  return (t.trim()[0] ?? "").toUpperCase();
}
var f4e,
  lff,
  cff,
  uff,
  dff,
  hff,
  DUk = L({
    "UsageTable.js"() {
      "use strict";

      E(), Rt(), Aol(), H4(), gUk(), f4e = {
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
      }, lff = new Intl.NumberFormat(void 0, {
        notation: "compact",
        maximumFractionDigits: 1
      }), cff = new Intl.NumberFormat(void 0, {
        style: "percent",
        maximumFractionDigits: 0
      }), uff = "Indicates how often the skill was invoked by the agent vs. by a human. Higher % means more agent-invocations.", dff = [{
        value: "last_7d",
        label: "7d"
      }, {
        value: "last_30d",
        label: "30d"
      }, {
        value: "last_90d",
        label: "3mo"
      }], hff = [{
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
import { jsx as YS, jsxs as pie, Fragment as pff } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ras } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as sze, useState as y$, useEffect as Oat, useImperativeHandle as NUk } from "./react-runtime/react/esm-index-production.js";
import { createPortal as LUk } from "./react-runtime/react-dom/esm-index-production.js";
function mff(t) {
  const e = ras(2);
  let n;
  return e[0] !== t ? (n = YS(Fn, {
    ...t,
    variant: "text",
    size: "md",
    frame: "content",
    rootStyle: sas.inlineSelector
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function OUk() {
  return sas.root;
}
function fff(t, e) {
  const n = t.pluginName?.trim().toLowerCase();
  return t.pluginId !== void 0 && t.pluginId === e.id || n !== void 0 && (n === e.name.trim().toLowerCase() || n === e.displayName.trim().toLowerCase());
}
function FUk(t) {
  return YS(wIi, {
    ...t
  });
}
function BUk(t, e) {
  return t.trim().toLowerCase() === e.trim().toLowerCase();
}
function gff(t, e) {
  return t.scope === "plugin" && fff(t, e) ? !0 : t.configureModel?.sources.some(n => n.kind === "plugin" && fff(n, e)) ?? !1;
}
function Qol(t, e, n) {
  const i = t.filter(r => gff(r, e));
  return i.find(r => r.name === n) ?? i.find(r => BUk(r.name, n));
}
function vff(t, e) {
  const n = new Map();
  for (const i of t) n.set(i.id, ANa(i, r => Qol(e, i, r)?.iconUrl));
  return n;
}
function Zol(t) {
  return t ?? "marketplace";
}