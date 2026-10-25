function vZr(r) {
  const e = JTe(66),
    {
      trigger: a,
      data: s,
      linearTeams: l,
      onUpdate: u
    } = r,
    [p, m] = XX(!1),
    [b, g] = XX("");
  let _;
  e[0] !== s.teamIds || e[1] !== l ? (_ = FQt(l, s.teamIds), e[0] = s.teamIds, e[1] = l, e[2] = _) : _ = e[2];
  const k = _;
  let x;
  e[3] !== l ? (x = l.flatMap(EZr), e[3] = l, e[4] = x) : x = e[4];
  const C = x;
  let E;
  if (e[5] !== C) {
    E = new Map();
    for (const Ce of C) E.set(Ce.id, Ce);
    e[5] = C, e[6] = E;
  } else E = e[6];
  const A = E;
  let $;
  if (e[7] !== k) {
    $ = new Map();
    for (const Ce of k) for (const Ae of Ce.statuses) $.set(Ae.id, Ce.teamName);
    e[7] = k, e[8] = $;
  } else $ = e[8];
  const I = $,
    R = s.teamIds.length !== 1;
  let M;
  e[9] !== k ? (M = k.map(CZr), e[9] = k, e[10] = M) : M = e[10];
  const P = M;
  let j;
  e[11] !== k ? (j = k.flatMap(kZr), e[11] = k, e[12] = j) : j = e[12];
  let L;
  e[13] !== j ? (L = {
    id: "statuses",
    items: j
  }, e[13] = j, e[14] = L) : L = e[14];
  const z = L;
  let B;
  e[15] !== z || e[16] !== R || e[17] !== P ? (B = R ? [jQt, ...P] : [jQt, z], e[15] = z, e[16] = R, e[17] = P, e[18] = B) : B = e[18];
  const F = B;
  let q;
  e[19] !== C || e[20] !== s.statusIds ? (q = mZr(s.statusIds, C), e[19] = C, e[20] = s.statusIds, e[21] = q) : q = e[21];
  const H = q,
    Z = b.trim().length > 0,
    V = k.length === 0 && !Z ? "No statuses available" : null;
  let K;
  e[22] !== s || e[23] !== u || e[24] !== a ? (K = i(Ce => {
    u(eOe(a, s, Ce));
  }, "t8"), e[22] = s, e[23] = u, e[24] = a, e[25] = K) : K = e[25];
  const X = K;
  let J;
  e[26] !== A ? (J = i(Ce => Rc(mn.Item, {
    value: Ce,
    trailing: Rc(mn.ItemIndicator, {
      variant: "checkbox"
    }),
    children: Rc("span", {
      ..._n(wC.root),
      children: A.get(Ce)?.name ?? Ce
    })
  }, Ce), "t9"), e[26] = A, e[27] = J) : J = e[27];
  const te = J;
  let ne;
  e[28] !== R || e[29] !== I ? (ne = i((Ce, Ae, Se) => Ce === fOe ? Ae.trim() === "" : (Se?.(Ce) ?? Ce).toLowerCase().includes(Ae.trim().toLowerCase()) ? !0 : R ? I.get(Ce)?.toLowerCase().includes(Ae.trim().toLowerCase()) ?? !1 : !1, "t10"), e[28] = R, e[29] = I, e[30] = ne) : ne = e[30];
  let ie;
  e[31] !== A ? (ie = i(Ce => Ce === fOe ? "Any status" : A.get(Ce)?.name ?? Ce, "t11"), e[31] = A, e[32] = ie) : ie = e[32];
  let W;
  e[33] === Symbol.for("react.memo_cache_sentinel") ? (W = i(Ce => {
    m(Ce), Ce || g("");
  }, "t12"), e[33] = W) : W = e[33];
  let oe;
  e[34] !== X ? (oe = i(Ce => {
    X(Ce.includes(fOe) ? [] : Ce);
  }, "t13"), e[34] = X, e[35] = oe) : oe = e[35];
  let le;
  e[36] !== H ? (le = Rc(mn.Trigger, {
    children: Rc(Rs, {
      label: H,
      "aria-label": H,
      truncateLabel: !0
    })
  }), e[36] = H, e[37] = le) : le = e[37];
  let Q;
  e[38] === Symbol.for("react.memo_cache_sentinel") ? (Q = Rc(mn.Input, {
    "aria-label": "Search Linear statuses",
    placeholder: "Search statuses..."
  }), e[38] = Q) : Q = e[38];
  let ce;
  e[39] !== s.statusIds.length ? (ce = Rc(mn.Section, {
    group: jQt,
    title: null,
    children: Ce => Rc(mn.Item, {
      value: Ce,
      trailing: s.statusIds.length === 0 ? Rc(Mn, {
        name: "check"
      }) : void 0,
      children: "Any status"
    }, Ce)
  }), e[39] = s.statusIds.length, e[40] = ce) : ce = e[40];
  let de;
  e[41] !== z || e[42] !== R || e[43] !== te || e[44] !== k || e[45] !== P ? (de = R ? P.map(Ce => {
    const Ae = k.find(Se => Se.teamId === Ce.id)?.teamName ?? Ce.id;
    return Rc(mn.Section, {
      group: Ce,
      title: Ae,
      children: Se => te(Se)
    }, Ce.id);
  }) : Rc(mn.Section, {
    group: z,
    title: null,
    children: Ce => te(Ce)
  }), e[41] = z, e[42] = R, e[43] = te, e[44] = k, e[45] = P, e[46] = de) : de = e[46];
  let pe;
  e[47] !== ce || e[48] !== de ? (pe = G_(mn.List, {
    children: [ce, de]
  }), e[47] = ce, e[48] = de, e[49] = pe) : pe = e[49];
  let ye;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (ye = Rc(mn.EmptyState, {
    children: "No statuses found"
  }), e[50] = ye) : ye = e[50];
  let ue;
  e[51] !== V ? (ue = V === null ? null : Rc("div", {
    className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-4b2ntj ui-11wthnw ui-1ja60sm",
    children: V
  }), e[51] = V, e[52] = ue) : ue = e[52];
  let ge;
  e[53] !== pe || e[54] !== ue ? (ge = G_(mn.Content, {
    "aria-label": "Linear statuses",
    width: 280,
    maxHeight: 420,
    children: [Q, pe, ye, ue]
  }), e[53] = pe, e[54] = ue, e[55] = ge) : ge = e[55];
  let we;
  return e[56] !== s.statusIds || e[57] !== F || e[58] !== p || e[59] !== b || e[60] !== ne || e[61] !== ie || e[62] !== oe || e[63] !== le || e[64] !== ge ? (we = G_(mn.Root, {
    filter: ne,
    groups: F,
    inputValue: b,
    itemToStringLabel: ie,
    mode: "multiple",
    onInputValueChange: g,
    onOpenChange: W,
    onValueChange: oe,
    open: p,
    value: s.statusIds,
    children: [le, ge]
  }), e[56] = s.statusIds, e[57] = F, e[58] = p, e[59] = b, e[60] = ne, e[61] = ie, e[62] = oe, e[63] = le, e[64] = ge, e[65] = we) : we = e[65], we;
}
i(vZr, "InlineLinearStatusSelect");
function kZr(r) {
  return r.statuses.map(xZr);
}
i(kZr, "_temp1");
function xZr(r) {
  return r.id;
}
i(xZr, "_temp0");
function CZr(r) {
  return {
    id: r.teamId,
    items: r.statuses.map(SZr)
  };
}
i(CZr, "_temp9");
function SZr(r) {
  return r.id;
}
i(SZr, "_temp8");
function EZr(r) {
  return r.states ?? [];
}
i(EZr, "_temp7");
function AZr(r) {
  const e = JTe(81),
    {
      trigger: a,
      data: s,
      linearTeams: l,
      onUpdate: u
    } = r,
    [p, m] = XX(!1),
    [b, g] = XX(""),
    _ = s.projectIds[0] ?? "";
  let k;
  e[0] !== l ? (k = l.flatMap(NZr), e[0] = l, e[1] = k) : k = e[1];
  const x = k;
  let C;
  e[2] !== s.teamIds || e[3] !== l ? (C = DQt(l, s.teamIds), e[2] = s.teamIds, e[3] = l, e[4] = C) : C = e[4];
  const E = C;
  let A;
  if (e[5] !== x) {
    A = new Map();
    for (const we of x) A.set(we.id, we);
    e[5] = x, e[6] = A;
  } else A = e[6];
  const $ = A;
  let I;
  if (e[7] !== E) {
    I = new Map();
    for (const we of E) for (const Ce of we.projects) I.set(Ce.id, we.teamName);
    e[7] = E, e[8] = I;
  } else I = e[8];
  const R = I;
  let M;
  e[9] !== b ? (M = b.trim(), e[9] = b, e[10] = M) : M = e[10];
  const P = M.length > 0;
  let j;
  e[11] !== E ? (j = E.filter(IZr).map(TZr), e[11] = E, e[12] = j) : j = e[12];
  const L = j;
  let z;
  e[13] !== L ? (z = [cZr, ...L], e[13] = L, e[14] = z) : z = e[14];
  const B = z;
  let F;
  if (e[15] !== $ || e[16] !== b || e[17] !== L || e[18] !== R) {
    let we;
    e[20] !== $ || e[21] !== b || e[22] !== R ? (we = i(Ce => Ce.items.some(Ae => LQt(Ae, b, $, R)), "t7"), e[20] = $, e[21] = b, e[22] = R, e[23] = we) : we = e[23], F = L.some(we), e[15] = $, e[16] = b, e[17] = L, e[18] = R, e[19] = F;
  } else F = e[19];
  const q = F;
  let H;
  e[24] !== x || e[25] !== _ ? (H = uZr(_, x), e[24] = x, e[25] = _, e[26] = H) : H = e[26];
  const Z = H;
  let V;
  e[27] !== s || e[28] !== u || e[29] !== a ? (V = i(we => {
    u(fee(a, s, [we]));
  }, "t8"), e[27] = s, e[28] = u, e[29] = a, e[30] = V) : V = e[30];
  const K = V;
  let X;
  e[31] !== s || e[32] !== u || e[33] !== a ? (X = i(() => {
    u(fee(a, s, []));
  }, "t9"), e[31] = s, e[32] = u, e[33] = a, e[34] = X) : X = e[34];
  const J = X;
  let te;
  e[35] !== $ || e[36] !== R ? (te = i((we, Ce) => LQt(we, Ce, $, R), "t10"), e[35] = $, e[36] = R, e[37] = te) : te = e[37];
  let ne;
  e[38] !== $ ? (ne = i(we => we === Y1e ? "Any Project" : $.get(we)?.name ?? we, "t11"), e[38] = $, e[39] = ne) : ne = e[39];
  let ie;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (ie = i(we => {
    m(we), we || g("");
  }, "t12"), e[40] = ie) : ie = e[40];
  let W;
  e[41] !== K || e[42] !== J ? (W = i(we => {
    if (we != null) {
      if (we === Y1e) {
        J();
        return;
      }
      K(we);
    }
  }, "t13"), e[41] = K, e[42] = J, e[43] = W) : W = e[43];
  const oe = _ === "" ? Y1e : _;
  let le;
  e[44] !== Z ? (le = Rc(mn.Trigger, {
    children: Rc(Rs, {
      label: Z,
      "aria-label": Z,
      truncateLabel: !0
    })
  }), e[44] = Z, e[45] = le) : le = e[45];
  let Q;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (Q = Rc(mn.Input, {
    "aria-label": "Search Linear projects",
    placeholder: "Search projects..."
  }), e[46] = Q) : Q = e[46];
  let ce;
  e[47] !== _ ? (ce = Rc(mn.Section, {
    group: cZr,
    title: null,
    children: we => Rc(mn.Item, {
      value: we,
      trailing: _ === "" ? Rc(Mn, {
        name: "check"
      }) : void 0,
      children: "Any Project"
    }, we)
  }), e[47] = _, e[48] = ce) : ce = e[48];
  let de;
  if (e[49] !== P || e[50] !== $ || e[51] !== b || e[52] !== _ || e[53] !== L || e[54] !== R) {
    let we;
    e[56] !== P || e[57] !== $ || e[58] !== b || e[59] !== _ || e[60] !== R ? (we = i(Ce => Rc(mn.Section, {
      group: Ce,
      title: P ? null : Ce.title,
      children: Ae => {
        const Se = $.get(Ae)?.name ?? Ae,
          je = R.get(Ae) ?? "";
        return Rc(mn.Item, {
          value: Ae,
          trailing: Ae === _ ? Rc(Mn, {
            name: "check"
          }) : void 0,
          children: P ? G_("span", {
            className: "ui-t0psk2 ui-euugli",
            children: [G_("span", {
              className: "ui-4b2ntj",
              children: [u6(je, b), " > "]
            }), u6(Se, b)]
          }) : Se
        }, Ae);
      }
    }, Ce.id), "t19"), e[56] = P, e[57] = $, e[58] = b, e[59] = _, e[60] = R, e[61] = we) : we = e[61], de = L.map(we), e[49] = P, e[50] = $, e[51] = b, e[52] = _, e[53] = L, e[54] = R, e[55] = de;
  } else de = e[55];
  let pe;
  e[62] !== ce || e[63] !== de ? (pe = G_(mn.List, {
    children: [ce, de]
  }), e[62] = ce, e[63] = de, e[64] = pe) : pe = e[64];
  let ye;
  e[65] !== q || e[66] !== P ? (ye = P && !q ? Rc("div", {
    className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-13ly8rp ui-1jkygx ui-1xlntvz ui-1o7kk3e ui-4b2ntj ui-11wthnw ui-1ja60sm",
    children: "No projects found"
  }) : null, e[65] = q, e[66] = P, e[67] = ye) : ye = e[67];
  let ue;
  e[68] !== pe || e[69] !== ye ? (ue = G_(mn.Content, {
    "aria-label": "Linear projects",
    width: 280,
    maxHeight: 420,
    children: [Q, pe, ye]
  }), e[68] = pe, e[69] = ye, e[70] = ue) : ue = e[70];
  let ge;
  return e[71] !== B || e[72] !== p || e[73] !== b || e[74] !== te || e[75] !== ne || e[76] !== W || e[77] !== oe || e[78] !== le || e[79] !== ue ? (ge = G_(mn.Root, {
    filter: te,
    groups: B,
    inputValue: b,
    itemToStringLabel: ne,
    mode: "selection",
    onInputValueChange: g,
    onOpenChange: ie,
    onValueChange: W,
    open: p,
    value: oe,
    children: [le, ue]
  }), e[71] = B, e[72] = p, e[73] = b, e[74] = te, e[75] = ne, e[76] = W, e[77] = oe, e[78] = le, e[79] = ue, e[80] = ge) : ge = e[80], ge;
}
i(AZr, "InlineLinearProjectSelect");
function TZr(r) {
  return {
    id: r.teamId,
    title: r.teamName,
    items: r.projects.map($Zr)
  };
}
i(TZr, "_temp13");
function $Zr(r) {
  return r.id;
}
i($Zr, "_temp12");
function IZr(r) {
  return r.projects.length > 0;
}
i(IZr, "_temp11");
function NZr(r) {
  return r.projects ?? [];
}
i(NZr, "_temp10");
function zQt(r) {
  const e = Hyi(30),
    {
      data: a,
      onUpdate: s,
      hasError: l,
      MicrosoftTeamsChannelPicker: u
    } = r,
    p = l === void 0 ? !1 : l;
  let m;
  if (e[0] !== a.teamIds || e[1] !== a.tenantId) {
    let M;
    e[3] !== a.tenantId ? (M = i(P => ({
      tenantId: a.tenantId,
      teamId: P,
      channelId: ""
    }), "t3"), e[3] = a.tenantId, e[4] = M) : M = e[4], m = a.teamIds.map(M), e[0] = a.teamIds, e[1] = a.tenantId, e[2] = m;
  } else m = e[2];
  const b = m,
    g = a.channelNameContains.trim() === "" ? "Any Channel Name" : `Name contains "${a.channelNameContains}"`;
  let _;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (_ = tY(oc, {
    children: "in team"
  }), e[5] = _) : _ = e[5];
  let k, x;
  e[6] !== a || e[7] !== s ? (k = i(M => s(YFe(a, {
    tenantId: M.tenantId,
    teamIds: [M.teamId]
  })), "t4"), x = i(M => s(YFe(a, {
    teamIds: a.teamIds.filter(P => P !== M.teamId)
  })), "t5"), e[6] = a, e[7] = s, e[8] = k, e[9] = x) : (k = e[8], x = e[9]);
  let C;
  e[10] !== u || e[11] !== p || e[12] !== b || e[13] !== k || e[14] !== x ? (C = tY(u, {
    selectedChannels: b,
    placeholder: "Select Team",
    teamOnly: !0,
    hasError: p,
    onSelect: k,
    onDeselect: x
  }), e[10] = u, e[11] = p, e[12] = b, e[13] = k, e[14] = x, e[15] = C) : C = e[15];
  let E;
  e[16] !== g ? (E = tY(ln.Trigger, {
    children: tY(Rs, {
      label: g,
      truncateLabel: !0,
      width: "medium"
    })
  }), e[16] = g, e[17] = E) : E = e[17];
  let A;
  e[18] !== a || e[19] !== s ? (A = i(M => s(YFe(a, {
    channelNameContains: M
  })), "t8"), e[18] = a, e[19] = s, e[20] = A) : A = e[20];
  let $;
  e[21] !== a.channelNameContains || e[22] !== A ? ($ = tY(ln.Content, {
    "aria-label": "Channel name matching",
    children: tY(ln.Input, {
      value: a.channelNameContains,
      onChange: A,
      placeholder: "Channel name...",
      "aria-label": "Channel name filter"
    })
  }), e[21] = a.channelNameContains, e[22] = A, e[23] = $) : $ = e[23];
  let I;
  e[24] !== E || e[25] !== $ ? (I = NXn(ln, {
    children: [E, $]
  }), e[24] = E, e[25] = $, e[26] = I) : I = e[26];
  let R;
  return e[27] !== I || e[28] !== C ? (R = NXn(Vyi, {
    children: [_, C, I]
  }), e[27] = I, e[28] = C, e[29] = R) : R = e[29], R;
}
i(zQt, "InlineMicrosoftTeamsChannelCreatedConfig");
function hOe(r) {
  const e = Kyi(8),
    {
      "aria-label": a,
      blockUnauthenticated: s,
      onBlockUnauthenticatedChange: l
    } = r,
    u = s ? "authenticated" : "anyone";
  let p;
  e[0] !== l ? (p = i(_ => {
    l(_ === "authenticated");
  }, "t2"), e[0] = l, e[1] = p) : p = e[1];
  let m, b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (m = RXn(ln.RadioItem, {
    closeOnSelect: !0,
    value: "anyone",
    children: "Anyone"
  }), b = RXn(ln.RadioItem, {
    closeOnSelect: !0,
    value: "authenticated",
    children: "Authenticated Cursor Users"
  }), e[2] = m, e[3] = b) : (m = e[2], b = e[3]);
  let g;
  return e[4] !== a || e[5] !== u || e[6] !== p ? (g = Xyi(ln.RadioGroup, {
    "aria-label": a,
    value: u,
    onValueChange: p,
    children: [m, b]
  }), e[4] = a, e[5] = u, e[6] = p, e[7] = g) : g = e[7], g;
}
i(hOe, "AuthenticatedAuthorFilterRadioGroup");
function BQt(r) {
  const e = Zyi(55),
    {
      data: a,
      onUpdate: s,
      hasError: l,
      MicrosoftTeamsChannelPicker: u
    } = r,
    p = l === void 0 ? !1 : l,
    b = a.messageContains !== "" ? a.messageContainsIsRegex ? `Matching "/${a.messageContains}/"` : `Matching "${a.messageContains}"` : "Any Message",
    g = a.blockUnauthenticatedTeamsUsers ? "Authenticated Cursor Users" : "Anyone";
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = T4(oc, {
    children: "in"
  }), e[0] = _) : _ = e[0];
  let k;
  if (e[1] !== a.channelIds || e[2] !== a.teamIds || e[3] !== a.tenantId) {
    let V;
    e[5] !== a.teamIds || e[6] !== a.tenantId ? (V = i(K => ({
      tenantId: a.tenantId,
      teamId: a.teamIds[0] ?? "",
      channelId: K
    }), "t4"), e[5] = a.teamIds, e[6] = a.tenantId, e[7] = V) : V = e[7], k = a.channelIds.map(V), e[1] = a.channelIds, e[2] = a.teamIds, e[3] = a.tenantId, e[4] = k;
  } else k = e[4];
  let x, C;
  e[8] !== a || e[9] !== s ? (x = i(V => s(mee(a, {
    tenantId: V.tenantId,
    teamIds: [V.teamId],
    channelIds: [...new Set([...a.channelIds, V.channelId])]
  })), "t4"), C = i(V => s(mee(a, {
    channelIds: a.channelIds.filter(K => K !== V.channelId)
  })), "t5"), e[8] = a, e[9] = s, e[10] = x, e[11] = C) : (x = e[10], C = e[11]);
  let E;
  e[12] !== u || e[13] !== p || e[14] !== k || e[15] !== x || e[16] !== C ? (E = T4(u, {
    selectedChannels: k,
    onSelect: x,
    onDeselect: C,
    hasError: p
  }), e[12] = u, e[13] = p, e[14] = k, e[15] = x, e[16] = C, e[17] = E) : E = e[17];
  let A;
  e[18] !== b ? (A = T4(ln.Trigger, {
    children: T4(Rs, {
      label: b,
      truncateLabel: !0,
      width: "medium"
    })
  }), e[18] = b, e[19] = A) : A = e[19];
  let $;
  e[20] !== a || e[21] !== s ? ($ = i(V => s(mee(a, {
    messageContains: V
  })), "t8"), e[20] = a, e[21] = s, e[22] = $) : $ = e[22];
  const I = a.messageContainsIsRegex ? "Regex..." : "Keyword...";
  let R;
  e[23] !== a.messageContains || e[24] !== $ || e[25] !== I ? (R = T4(ln.Input, {
    value: a.messageContains,
    onChange: $,
    placeholder: I,
    "aria-label": "Message filter"
  }), e[23] = a.messageContains, e[24] = $, e[25] = I, e[26] = R) : R = e[26];
  let M;
  e[27] !== a || e[28] !== s ? (M = i(V => s(mee(a, {
    messageContainsIsRegex: V
  })), "t11"), e[27] = a, e[28] = s, e[29] = M) : M = e[29];
  let P;
  e[30] !== a.messageContainsIsRegex || e[31] !== M ? (P = T4(ln.SwitchItem, {
    checked: a.messageContainsIsRegex,
    onChange: M,
    children: "Use Regex"
  }), e[30] = a.messageContainsIsRegex, e[31] = M, e[32] = P) : P = e[32];
  let j;
  e[33] !== R || e[34] !== P ? (j = T4(ln.Content, {
    "aria-label": "Teams message filter",
    header: R,
    children: P
  }), e[33] = R, e[34] = P, e[35] = j) : j = e[35];
  let L;
  e[36] !== j || e[37] !== A ? (L = KEt(ln, {
    children: [A, j]
  }), e[36] = j, e[37] = A, e[38] = L) : L = e[38];
  let z;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (z = T4(oc, {
    children: "from"
  }), e[39] = z) : z = e[39];
  let B;
  e[40] !== g ? (B = T4(ln.Trigger, {
    children: T4(Rs, {
      label: g,
      width: "medium",
      truncateLabel: !0
    })
  }), e[40] = g, e[41] = B) : B = e[41];
  let F;
  e[42] !== a || e[43] !== s ? (F = i(V => s(mee(a, {
    blockUnauthenticatedTeamsUsers: V
  })), "t17"), e[42] = a, e[43] = s, e[44] = F) : F = e[44];
  let q;
  e[45] !== a.blockUnauthenticatedTeamsUsers || e[46] !== F ? (q = T4(ln.Content, {
    "aria-label": "Teams message author filter",
    children: T4(hOe, {
      "aria-label": "Teams message author filter",
      blockUnauthenticated: a.blockUnauthenticatedTeamsUsers,
      onBlockUnauthenticatedChange: F
    })
  }), e[45] = a.blockUnauthenticatedTeamsUsers, e[46] = F, e[47] = q) : q = e[47];
  let H;
  e[48] !== B || e[49] !== q ? (H = KEt(ln, {
    children: [B, q]
  }), e[48] = B, e[49] = q, e[50] = H) : H = e[50];
  let Z;
  return e[51] !== L || e[52] !== H || e[53] !== E ? (Z = KEt(Yyi, {
    children: [_, E, L, z, H]
  }), e[51] = L, e[52] = H, e[53] = E, e[54] = Z) : Z = e[54], Z;
}
i(BQt, "InlineMicrosoftTeamsConfig"), zo(), g1();
var gOe = "__any_service__",
  RZr = {
    id: "any",
    items: [gOe]
  };
function MZr(r, e) {
  return r.length === 0 ? "Any Service" : r.length === 1 ? e.find(a => a.id === r[0])?.name ?? r[0] : `${r.length} services`;
}
i(MZr, "getServiceLabel");
function qQt(r) {
  const e = Jyi(50),
    {
      trigger: a,
      data: s,
      onUpdate: l,
      services: u,
      isLoading: p
    } = r,
    m = p === void 0 ? !1 : p,
    [b, g] = MXn(!1),
    [_, k] = MXn("");
  let x;
  e[0] !== l || e[1] !== a ? (x = i(oe => {
    a.kind === "pagerduty" && l({
      ...a,
      serviceIds: oe
    });
  }, "t2"), e[0] = l, e[1] = a, e[2] = x) : x = e[2];
  const C = x;
  let E;
  e[3] !== u ? (E = u.map(jZr), e[3] = u, e[4] = E) : E = e[4];
  let A;
  e[5] !== E ? (A = {
    id: "services",
    items: E
  }, e[5] = E, e[6] = A) : A = e[6];
  const $ = A;
  let I;
  e[7] !== $ ? (I = [RZr, $], e[7] = $, e[8] = I) : I = e[8];
  const R = I;
  let M;
  if (e[9] !== u) {
    M = new Map();
    for (const oe of u) M.set(oe.id, oe.name);
    e[9] = u, e[10] = M;
  } else M = e[10];
  const P = M;
  let j;
  e[11] !== s.serviceIds || e[12] !== m || e[13] !== u ? (j = m ? "Loading..." : MZr(s.serviceIds, u), e[11] = s.serviceIds, e[12] = m, e[13] = u, e[14] = j) : j = e[14];
  const L = j;
  let z;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (z = $4(oc, {
    children: "in"
  }), e[15] = z) : z = e[15];
  let B;
  e[16] !== P ? (B = i(oe => oe === gOe ? "Any Service" : P.get(oe) ?? oe, "t8"), e[16] = P, e[17] = B) : B = e[17];
  let F;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (F = i(oe => {
    g(oe), oe || k("");
  }, "t9"), e[18] = F) : F = e[18];
  let q;
  e[19] !== C ? (q = i(oe => {
    C(oe.filter(PZr));
  }, "t10"), e[19] = C, e[20] = q) : q = e[20];
  let H;
  e[21] !== s.serviceIds ? (H = s.serviceIds.length === 0 ? [gOe] : s.serviceIds, e[21] = s.serviceIds, e[22] = H) : H = e[22];
  let Z;
  e[23] !== m || e[24] !== L ? (Z = $4(mn.Trigger, {
    children: $4(Rs, {
      label: L,
      "aria-label": L,
      truncateLabel: !0,
      disabled: m
    })
  }), e[23] = m, e[24] = L, e[25] = Z) : Z = e[25];
  let V;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (V = $4(mn.Input, {
    "aria-label": "Search services",
    placeholder: "Search services..."
  }), e[26] = V) : V = e[26];
  let K;
  e[27] !== C ? (K = $4(mn.Section, {
    group: RZr,
    title: null,
    children: oe => $4(mn.Item, {
      value: oe,
      onSelect: le => {
        le.preventDefault(), C([]), g(!1);
      },
      trailing: $4(mn.ItemIndicator, {
        variant: "check"
      }),
      children: "Any Service"
    }, oe)
  }), e[27] = C, e[28] = K) : K = e[28];
  let X;
  e[29] !== P ? (X = i(oe => $4(mn.Item, {
    value: oe,
    trailing: $4(mn.ItemIndicator, {
      variant: "checkbox"
    }),
    children: $4("span", {
      ..._n(wC.root),
      children: P.get(oe) ?? oe
    })
  }, oe), "t15"), e[29] = P, e[30] = X) : X = e[30];
  let J;
  e[31] !== $ || e[32] !== X ? (J = $4(mn.Section, {
    group: $,
    title: null,
    children: X
  }), e[31] = $, e[32] = X, e[33] = J) : J = e[33];
  let te;
  e[34] !== K || e[35] !== J ? (te = c$e(mn.List, {
    children: [K, J]
  }), e[34] = K, e[35] = J, e[36] = te) : te = e[36];
  let ne;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (ne = $4(mn.EmptyState, {
    children: "No services found"
  }), e[37] = ne) : ne = e[37];
  let ie;
  e[38] !== te ? (ie = c$e(mn.Content, {
    "aria-label": "PagerDuty services",
    width: 288,
    children: [V, te, ne]
  }), e[38] = te, e[39] = ie) : ie = e[39];
  let W;
  return e[40] !== R || e[41] !== m || e[42] !== b || e[43] !== _ || e[44] !== q || e[45] !== H || e[46] !== Z || e[47] !== ie || e[48] !== B ? (W = c$e(Qyi, {
    children: [z, c$e(mn.Root, {
      disabled: m,
      groups: R,
      inputValue: _,
      itemToStringLabel: B,
      mode: "multiple",
      onInputValueChange: k,
      onOpenChange: F,
      onValueChange: q,
      open: b,
      value: H,
      children: [Z, ie]
    })]
  }), e[40] = R, e[41] = m, e[42] = b, e[43] = _, e[44] = q, e[45] = H, e[46] = Z, e[47] = ie, e[48] = B, e[49] = W) : W = e[49], W;
}
i(qQt, "InlinePagerDutyConfig");
function PZr(r) {
  return r !== gOe;
}
i(PZr, "_temp2");
function jZr(r) {
  return r.id;
}
i(jZr, "_temp");
function UQt(r) {
  return (r.name?.trim().length ?? 0) > 0;
}
i(UQt, "hasNamedEnvironmentDisplay");
function LZr({
  environment: r,
  nextScopeIsServiceAccount: e
}) {
  if (!e || r === void 0 || r.scope !== "personal" || r.repoConfig === void 0) return {
    kind: "keep"
  };
  const a = r.repoConfig.repos.length;
  return a === 0 ? UQt(r) ? {
    kind: "unset"
  } : {
    kind: "create-team-no-repo"
  } : a <= 1 ? {
    kind: "keep"
  } : UQt(r) ? {
    kind: "unset"
  } : {
    kind: "create-team-multi-repo",
    repoConfig: r.repoConfig
  };
}
i(LZr, "getServiceAccountEnvironmentPromotionAction");
function wee(r) {
  const e = $1e(r);
  if (e !== "") return e;
  const a = r.owner?.trim(),
    s = r.name?.trim();
  return a !== void 0 && a !== "" && s !== void 0 && s !== "" ? `${a}/${s}` : r.repoNodeId;
}
i(wee, "getWorkflowRepositorySelectionValue");
function H$(r) {
  return `${r} ${r === 1 ? "repository" : "repositories"}`;
}
i(H$, "getWorkflowRepoCountLabel");
function GQt(r) {
  const e = r.repoUrl?.trim(),
    a = r.scmRepoNodeId?.trim();
  if ((e === void 0 || e === "") && (a === void 0 || a === "")) return;
  const {
    owner: s,
    name: l
  } = Bq(e);
  return {
    repoNodeId: a || e || `${s}/${l}`,
    owner: s,
    name: l,
    htmlUrl: e ?? "",
    installationId: "0",
    archived: !1
  };
}
i(GQt, "repoFromWorkflowEnvironmentEntry");
function Wq(r) {
  return r?.repoConfig?.repos.flatMap(e => {
    const a = GQt(e);
    return a === void 0 ? [] : [a];
  }) ?? [];
}
i(Wq, "getWorkflowEnvironmentRepos");
function J1e(r) {
  return r?.repoConfig?.repos.flatMap(e => {
    const a = e.repoUrl?.trim();
    return a !== void 0 && a !== "" ? [Yy(a)] : [];
  }).join(", ") ?? "";
}
i(J1e, "getWorkflowEnvironmentRepoTooltip");
function WQt(r) {
  const e = $1e(r),
    a = r.repoNodeId;
  return {
    ...(e !== "" ? {
      repoUrl: e
    } : {}),
    ...(a !== "" ? {
      scmRepoNodeId: a
    } : {})
  };
}
i(WQt, "toWorkflowEnvironmentRepoEntry");
function bOe(r) {
  const e = r.map(WQt);
  if (!(e.length <= 1)) return {
    repos: e
  };
}
i(bOe, "buildWorkflowMultiRepoConfig");
function HQt(r) {
  const e = PXn(5),
    {
      text: a,
      children: s
    } = r;
  let l;
  e[0] !== a ? (l = Jz(oc, {
    children: a
  }), e[0] = a, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = LXn(jXn, {
    children: [l, s]
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
i(HQt, "InlineLabel");
var VQt = "Select a Repo";
function DZr(r) {
  if (r === void 0) return {
    fullName: VQt,
    display: VQt
  };
  const e = `${r.owner}/${r.name}`;
  return {
    fullName: e,
    display: Yy(e)
  };
}
i(DZr, "getRepoDisplay");
function FZr(r) {
  const e = PXn(75),
    {
      workflowGitRepo: a,
      workflowGitBranch: s,
      selectedWorkflowEnvironmentId: l,
      workflowMultiRepos: u,
      isWorkflowMultiRepoSelectionActive: p,
      onWorkflowGitRepoChange: m,
      onWorkflowGitBranchChange: b,
      onWorkflowEnvironmentSelect: g,
      onSelectMultipleWorkflowRepos: _,
      onSelectSingleWorkflowRepo: k,
      onWorkflowMultiRepoSelect: x,
      onWorkflowMultiRepoDeselect: C,
      environments: E,
      includeTeamOwnedRepos: A,
      isTeamAdmin: $,
      teamScopeOnly: I,
      hasError: R,
      inlinePrivateWorkerState: M,
      shouldHideBranchForPrivateWorker: P,
      getMultiRepoSelectionDisabledReason: j,
      RepositoryDropdown: L,
      BranchDropdown: z
    } = r;
  let B, F, q, H, Z, V, K, X, J, te, ne, ie;
  if (e[0] !== E || e[1] !== M.isSpecificMachineSelected || e[2] !== M.useCursordCluster || e[3] !== l || e[4] !== P || e[5] !== u || e[6] !== p || e[7] !== R || e[8] !== a) {
    ie = u === void 0 ? [] : u, q = p === void 0 ? !1 : p, F = R === void 0 ? !1 : R;
    let de;
    e[21] !== a ? (de = DZr(a), e[21] = a, e[22] = de) : de = e[22];
    const {
      fullName: pe,
      display: ye
    } = de;
    H = pe;
    let ue, ge, we, Ce;
    e[23] !== E || e[24] !== ye || e[25] !== l ? (Z = E?.find(nt => nt.id === l || nt.publicId === l), ue = Z?.name?.trim(), V = ue !== void 0 && ue !== "", K = Z?.repoConfig?.repos?.length ?? 0, ge = K > 1 ? H$(K) : void 0, Ce = V ? ue : ge !== void 0 ? ge : ye, we = J1e(Z), e[23] = E, e[24] = ye, e[25] = l, e[26] = Z, e[27] = V, e[28] = ue, e[29] = K, e[30] = ge, e[31] = we, e[32] = Ce) : (Z = e[26], V = e[27], ue = e[28], K = e[29], ge = e[30], we = e[31], Ce = e[32]);
    const Se = V ? ue : ge !== void 0 ? we || ge : H === VQt ? "" : H,
      je = ie.length;
    ne = ie.map(wee), J = !M.isSpecificMachineSelected;
    let He;
    e[33] !== M.useCursordCluster || e[34] !== P ? (He = P?.({
      useCursordCluster: M.useCursordCluster
    }) ?? !1, e[33] = M.useCursordCluster, e[34] = P, e[35] = He) : He = e[35];
    const Ue = He;
    X = !q && K <= 1 && !Ue;
    let et;
    e[36] !== je ? (et = je > 0 ? H$(je) : "Select Repos", e[36] = je, e[37] = et) : et = e[37], B = q ? et : Ce, te = q ? ie.map(OZr).join(", ") : Se, e[0] = E, e[1] = M.isSpecificMachineSelected, e[2] = M.useCursordCluster, e[3] = l, e[4] = P, e[5] = u, e[6] = p, e[7] = R, e[8] = a, e[9] = B, e[10] = F, e[11] = q, e[12] = H, e[13] = Z, e[14] = V, e[15] = K, e[16] = X, e[17] = J, e[18] = te, e[19] = ne, e[20] = ie;
  } else B = e[9], F = e[10], q = e[11], H = e[12], Z = e[13], V = e[14], K = e[15], X = e[16], J = e[17], te = e[18], ne = e[19], ie = e[20];
  const W = te,
    oe = Z !== void 0 && !V && K > 1 && _ !== void 0;
  let le;
  e[38] !== L || e[39] !== B || e[40] !== W || e[41] !== E || e[42] !== j || e[43] !== F || e[44] !== A || e[45] !== $ || e[46] !== q || e[47] !== _ || e[48] !== k || e[49] !== g || e[50] !== b || e[51] !== m || e[52] !== C || e[53] !== x || e[54] !== oe || e[55] !== M.additionalReposForDropdown || e[56] !== H || e[57] !== Z || e[58] !== l || e[59] !== J || e[60] !== I || e[61] !== a || e[62] !== ne || e[63] !== ie ? (le = J && Jz(HQt, {
    text: "in",
    children: Jz(L, {
      selectedRepo: a,
      multiSelect: q,
      selectedRepos: q ? ne : void 0,
      additionalRepos: M.additionalReposForDropdown,
      onRepoSelect: de => {
        q ? x?.(de) : (m(de), b(""));
      },
      onRepoDeselect: C,
      getRepoDisabledReason: j !== void 0 ? de => j(ie, de) : void 0,
      onSelectMultipleRepositories: _,
      onSelectSingleRepository: k,
      environments: E,
      selectedEnvironmentId: l,
      onEnvironmentSelect: g,
      placeholderText: H,
      alignMenuLeft: !0,
      includeTeamOwnedRepos: A,
      isTeamAdmin: $,
      teamScopeOnly: I,
      mobileTriggerTone: F && a === void 0 ? "warning" : a === void 0 ? "secondary" : void 0,
      renderTrigger: de => {
        const {
          ref: pe,
          onClick: ye,
          isOpen: ue
        } = de;
        return Jz(Rs, {
          ref: pe,
          onClick: () => {
            if (oe) {
              _(), setTimeout(ye, 0);
              return;
            }
            ye();
          },
          isOpen: ue,
          placeholder: a === void 0 && Z === void 0 && !q,
          tone: F && a === void 0 ? "warning" : void 0,
          label: B,
          tooltip: W
        });
      }
    })
  }), e[38] = L, e[39] = B, e[40] = W, e[41] = E, e[42] = j, e[43] = F, e[44] = A, e[45] = $, e[46] = q, e[47] = _, e[48] = k, e[49] = g, e[50] = b, e[51] = m, e[52] = C, e[53] = x, e[54] = oe, e[55] = M.additionalReposForDropdown, e[56] = H, e[57] = Z, e[58] = l, e[59] = J, e[60] = I, e[61] = a, e[62] = ne, e[63] = ie, e[64] = le) : le = e[64];
  let Q;
  e[65] !== z || e[66] !== F || e[67] !== b || e[68] !== X || e[69] !== s || e[70] !== a ? (Q = X && Jz(HQt, {
    text: "on",
    children: Jz(z, {
      selectedRepo: a,
      selectedBranch: s,
      onBranchSelect: b,
      renderTrigger: de => {
        const {
          isOpen: pe,
          isLoading: ye,
          isDisabled: ue,
          onClick: ge,
          ref: we
        } = de;
        return Jz(Rs, {
          ref: we,
          onClick: ge,
          isOpen: pe,
          disabled: ue === !0,
          placeholder: s === "",
          tone: F && s === "" ? "warning" : void 0,
          label: s !== "" ? s : ye === !0 ? "Loading..." : "Select a branch"
        });
      }
    })
  }), e[65] = z, e[66] = F, e[67] = b, e[68] = X, e[69] = s, e[70] = a, e[71] = Q) : Q = e[71];
  let ce;
  return e[72] !== le || e[73] !== Q ? (ce = LXn(jXn, {
    children: [le, Q]
  }), e[72] = le, e[73] = Q, e[74] = ce) : ce = e[74], ce;
}
i(FZr, "InlineRepoConfig");
function OZr(r) {
  return `${r.owner}/${r.name}`;
}
i(OZr, "_temp"), zo(), Aa(), g1();
var yOe = "__any_project__",
  zZr = {
    id: "any",
    items: [yOe]
  };
function BZr(r, e) {
  return r.length === 0 ? "Any Project" : r.length === 1 ? e.find(s => s.id === r[0])?.slug ?? `Project ${r[0]}` : `${r.length} projects`;
}
i(BZr, "getProjectLabel");
function qZr(r) {
  return r.name !== void 0 && r.name !== "" ? `${r.slug} ${r.name}` : r.slug;
}
i(qZr, "projectSearchLabel");
function ZQt(r) {
  const e = e2i(52),
    {
      trigger: a,
      data: s,
      onUpdate: l,
      projects: u,
      isLoading: p,
      isError: m
    } = r,
    b = p === void 0 ? !1 : p,
    g = m === void 0 ? !1 : m,
    [_, k] = t2i(""),
    x = g && u.length === 0;
  let C;
  e[0] !== l || e[1] !== a ? (C = i(Q => {
    a.kind === "sentry" && l({
      ...a,
      projectIds: Q
    });
  }, "t3"), e[0] = l, e[1] = a, e[2] = C) : C = e[2];
  const E = C;
  let A;
  e[3] !== u ? (A = u.map(WZr), e[3] = u, e[4] = A) : A = e[4];
  let $;
  e[5] !== A ? ($ = {
    id: "projects",
    items: A
  }, e[5] = A, e[6] = $) : $ = e[6];
  const I = $;
  let R;
  e[7] !== I ? (R = [zZr, I], e[7] = I, e[8] = R) : R = e[8];
  const M = R;
  let P;
  if (e[9] !== u) {
    P = new Map();
    for (const Q of u) P.set(Q.id, Q);
    e[9] = u, e[10] = P;
  } else P = e[10];
  const j = P;
  let L;
  e[11] !== s.projectIds || e[12] !== b || e[13] !== u || e[14] !== x ? (L = b ? "Loading Projects..." : x && s.projectIds.length === 0 ? "Projects Unavailable" : BZr(s.projectIds, u), e[11] = s.projectIds, e[12] = b, e[13] = u, e[14] = x, e[15] = L) : L = e[15];
  const z = L,
    B = !b && (x || u.length === 0) ? x ? "Unable to load projects" : "No projects found" : null;
  let F;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (F = I4(oc, {
    children: "in"
  }), e[16] = F) : F = e[16];
  let q;
  e[17] !== j ? (q = i(Q => {
    if (Q === yOe) return "Any Project";
    const ce = j.get(Q);
    return ce === void 0 ? Q : qZr(ce);
  }, "t9"), e[17] = j, e[18] = q) : q = e[18];
  let H;
  e[19] === Symbol.for("react.memo_cache_sentinel") ? (H = i(Q => {
    Q || k("");
  }, "t10"), e[19] = H) : H = e[19];
  let Z;
  e[20] !== E ? (Z = i(Q => {
    E(Q.filter(UZr));
  }, "t11"), e[20] = E, e[21] = Z) : Z = e[21];
  const V = x ? "warning" : void 0;
  let K;
  e[22] !== b || e[23] !== V || e[24] !== z ? (K = I4(mn.Trigger, {
    children: I4(Rs, {
      label: z,
      "aria-label": z,
      truncateLabel: !0,
      tone: V,
      disabled: b
    })
  }), e[22] = b, e[23] = V, e[24] = z, e[25] = K) : K = e[25];
  let X;
  e[26] === Symbol.for("react.memo_cache_sentinel") ? (X = I4(mn.Input, {
    "aria-label": "Search Sentry projects",
    placeholder: "Search Sentry projects..."
  }), e[26] = X) : X = e[26];
  let J;
  e[27] !== B ? (J = I4(mn.Status, {
    children: B
  }), e[27] = B, e[28] = J) : J = e[28];
  let te;
  e[29] !== s.projectIds.length || e[30] !== E ? (te = I4(mn.Section, {
    group: zZr,
    title: null,
    children: Q => I4(mn.Item, {
      value: Q,
      onSelect: ce => {
        ce.preventDefault(), E([]);
      },
      trailing: s.projectIds.length === 0 ? I4(Mn, {
        name: "check"
      }) : void 0,
      children: "Any Project"
    }, Q)
  }), e[29] = s.projectIds.length, e[30] = E, e[31] = te) : te = e[31];
  let ne;
  e[32] !== j ? (ne = i(Q => I4(mn.Item, {
    value: Q,
    trailing: I4(mn.ItemIndicator, {
      variant: "checkbox"
    }),
    children: I4("span", {
      ..._n(wC.root),
      children: j.get(Q)?.slug ?? Q
    })
  }, Q), "t17"), e[32] = j, e[33] = ne) : ne = e[33];
  let ie;
  e[34] !== I || e[35] !== ne ? (ie = I4(mn.Section, {
    group: I,
    title: null,
    children: ne
  }), e[34] = I, e[35] = ne, e[36] = ie) : ie = e[36];
  let W;
  e[37] !== te || e[38] !== ie ? (W = l$e(mn.List, {
    children: [te, ie]
  }), e[37] = te, e[38] = ie, e[39] = W) : W = e[39];
  let oe;
  e[40] !== J || e[41] !== W ? (oe = l$e(mn.Content, {
    "aria-label": "Sentry projects",
    width: 288,
    children: [X, J, W]
  }), e[40] = J, e[41] = W, e[42] = oe) : oe = e[42];
  let le;
  return e[43] !== s.projectIds || e[44] !== M || e[45] !== b || e[46] !== _ || e[47] !== Z || e[48] !== K || e[49] !== oe || e[50] !== q ? (le = l$e(n2i, {
    children: [F, l$e(mn.Root, {
      disabled: b,
      filter: GZr,
      groups: M,
      inputValue: _,
      itemToStringLabel: q,
      mode: "multiple",
      onInputValueChange: k,
      onOpenChange: H,
      onValueChange: Z,
      value: s.projectIds,
      children: [K, oe]
    })]
  }), e[43] = s.projectIds, e[44] = M, e[45] = b, e[46] = _, e[47] = Z, e[48] = K, e[49] = oe, e[50] = q, e[51] = le) : le = e[51], le;
}
i(ZQt, "InlineSentryConfig");
function UZr(r) {
  return r !== yOe;
}
i(UZr, "_temp3");
function GZr(r, e, a) {
  return r === yOe ? !0 : (a?.(r) ?? r).toLowerCase().includes(e.trim().toLowerCase());
}
i(GZr, "_temp2");
function WZr(r) {
  return r.id;
}
i(WZr, "_temp");