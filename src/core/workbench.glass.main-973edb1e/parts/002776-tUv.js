function tUv() {
  const t = Z8v(hlc);
  if (t === void 0) throw new Error("TaskList.Group must be rendered inside a TaskList");
  return t;
}
function xQw() {
  return Z8v(plc);
}
function AQw(t) {
  const e = k5n(11),
    {
      attributes: n,
      children: i,
      rowProps: r,
      rowStyle: s,
      scope: o,
      task: a
    } = t,
    {
      isDragging: l,
      listeners: c,
      setNodeRef: u
    } = v8v(o, a);
  let d;
  e[0] !== l || e[1] !== s ? (d = Ma(iUv, s, l && Q$.rowGhost), e[0] = l, e[1] = s, e[2] = d) : d = e[2];
  const h = l ? "true" : void 0;
  let p;
  return e[3] !== n || e[4] !== i || e[5] !== c || e[6] !== r || e[7] !== u || e[8] !== d || e[9] !== h ? (p = SI("div", {
    ...n,
    ...r,
    ...c,
    ...d,
    "data-dragging": h,
    ref: u,
    children: i
  }), e[3] = n, e[4] = i, e[5] = c, e[6] = r, e[7] = u, e[8] = d, e[9] = h, e[10] = p) : p = e[10], p;
}
function RQw(t, e) {
  let n = Number.POSITIVE_INFINITY;
  return t.map(({
    depth: i,
    node: r
  }) => {
    i <= n && (n = Number.POSITIVE_INFINITY);
    const s = i > n;
    return !s && r.children.length > 0 && e.has(r.task.key) && (n = i), s;
  });
}
function PQw(t, e) {
  const n = t.findIndex(s => s.node.task.key === e),
    i = [];
  let r = t[n]?.depth ?? 0;
  for (let s = n - 1; s >= 0 && r > 0; s--) {
    const o = t[s];
    o !== void 0 && o.depth < r && (i.push(o.node.task.key), r = o.depth);
  }
  return i;
}
function MQw(t) {
  const e = k5n(67),
    {
      folds: n,
      hidden: i,
      muted: r,
      row: s
    } = t,
    {
      depth: o,
      last: a,
      node: l,
      threads: c
    } = s,
    {
      dragScope: u,
      editing: d,
      expandChipsOnHover: h,
      slots: p
    } = tUv(),
    {
      task: f,
      children: g
    } = l,
    _ = f.status.complete,
    b = p?.(f) ?? uUv,
    y = Math.min(o, dlc),
    S = o - y;
  let k;
  e[0] !== g.length || e[1] !== n.folded || e[2] !== f.key ? (k = g.length > 0 && n.folded.has(f.key), e[0] = g.length, e[1] = n.folded, e[2] = f.key, e[3] = k) : k = e[3];
  const w = k,
    T = J8v(),
    I = b.progress === void 0 || g.length === 0 ? b.progress?.(Q$.rowProgress) : SI("button", {
      className: "glass--default-marker glass-78zum5 glass-2lah0s glass-11t971q glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-c342km glass-1i4c3av glass-jbqb8w glass-1heor9g glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-1ypdohk",
      "aria-describedby": T,
      "aria-expanded": !w,
      "aria-label": D("glass.taskViews.list.subtasks", 'Subtasks of "{0}"', f.title),
      "data-component": "task-list-row-fold",
      onClick: () => n.toggle(f.key),
      type: "button",
      children: SI("span", {
        className: "glass-78zum5",
        id: T,
        children: b.progress(Q$.rowProgressContent)
      })
    }),
    A = EQw(null),
    [P, M] = RBi(0);
  let N;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (N = () => {
    const Oe = A.current?.getBoundingClientRect().width ?? 0;
    M(Math.min(Oe, 120));
  }, e[4] = N) : N = e[4];
  const O = N,
    [U, j] = RBi(!1);
  let $;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? ($ = Oe => {
    Oe.propertyName === "min-width" && M(0);
  }, e[5] = $) : $ = e[5];
  const H = $;
  let W;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (W = {
    0: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh"
    },
    8: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-ah944t glass-1sy87j8 glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-u20p9z glass-1opv7go glass-3vg0t7 glass-1m5uwt0 glass-kk1bqk"
    },
    4: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1"
    },
    12: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-1opv7go glass-3vg0t7 glass-kk1bqk glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1"
    },
    2: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-exx8yu"
    },
    10: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-ah944t glass-1sy87j8 glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-u20p9z glass-1opv7go glass-3vg0t7 glass-1m5uwt0 glass-kk1bqk glass-exx8yu"
    },
    6: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1 glass-exx8yu"
    },
    14: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-1opv7go glass-3vg0t7 glass-kk1bqk glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1 glass-exx8yu"
    },
    1: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-g01cxk glass-dps06"
    },
    9: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-ah944t glass-1sy87j8 glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-u20p9z glass-1opv7go glass-3vg0t7 glass-1m5uwt0 glass-kk1bqk glass-g01cxk glass-dps06"
    },
    5: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1 glass-g01cxk glass-dps06"
    },
    13: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-493x5y glass-10zg81t glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-1opv7go glass-3vg0t7 glass-kk1bqk glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1 glass-g01cxk glass-dps06"
    },
    3: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-exx8yu glass-g01cxk glass-dps06"
    },
    11: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-ah944t glass-1sy87j8 glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-u20p9z glass-1opv7go glass-3vg0t7 glass-1m5uwt0 glass-kk1bqk glass-exx8yu glass-g01cxk glass-dps06"
    },
    7: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1 glass-exx8yu glass-g01cxk glass-dps06"
    },
    15: {
      className: "glass-1n2onr6 glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-1cpjm7i glass-1hmns74 glass-1y3wzot glass-rxtn0n glass-tql2tq glass-23x4mj glass-rreuzn glass-1amkjb6 glass-1opv7go glass-3vg0t7 glass-kk1bqk glass-h7978z glass-k9ib7f glass-ozbbz3 glass-1rk2og1 glass-exx8yu glass-g01cxk glass-dps06"
    }
  }, e[6] = W) : W = e[6];
  const z = W[(o > 0) << 3 | (S > 0) << 2 | (o > 0) << 1 | !!i << 0],
    K = [Q$.row, o > 0 && Q$.rowInFold, g.length > 0 && !w && Q$.rowWithChildren],
    G = {
      ...x8v(b.onOpen),
      "data-component": "task-list-row",
      "data-composer-find-exclude": r ? "" : void 0,
      "data-task-depth": o,
      "data-task-id": f.id,
      "data-task-last": a ? "true" : "false",
      "data-task-muted": r ? "true" : void 0,
      "data-task-status": f.status.id,
      role: "button",
      tabIndex: 0
    };
  let Y;
  e[7] !== r || e[8] !== f.key ? (Y = r ? null : SI(r8v, {
    taskKey: f.key
  }), e[7] = r, e[8] = f.key, e[9] = Y) : Y = e[9];
  let Q;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (Q = {
    0: {
      className: "glass-3nfvp2 glass-q08q9o glass-hazxvh glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k"
    },
    2: {
      className: "glass-3nfvp2 glass-q08q9o glass-hazxvh glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1n2onr6 glass-1vjfegm"
    },
    1: {
      className: "glass-3nfvp2 glass-q08q9o glass-hazxvh glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k glass-byyjgo glass-rs4j1d"
    },
    3: {
      className: "glass-3nfvp2 glass-q08q9o glass-hazxvh glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1n2onr6 glass-1vjfegm glass-byyjgo glass-rs4j1d"
    }
  }, e[10] = Q) : Q = e[10];
  const X = Q[(S > 0) << 1 | !!r << 0];
  let ee;
  e[11] !== S ? (ee = S > 0 ? SI("span", {
    className: "glass-10l6tqk glass-wa60dl glass-jvjlmm glass-1bfovwe glass-1e1y6u3 glass-1avon81 glass-4b2ntj glass-y5h43f glass-o5v014 glass-ss6m8b glass-uxw1ft glass-47corl glass-1cb1t30",
    "aria-hidden": !0,
    "data-component": "task-list-depth-hint",
    children: D("glass.taskViews.list.depthHint", "+{0}", S)
  }) : null, e[11] = S, e[12] = ee) : ee = e[12];
  let te;
  e[13] !== d || e[14] !== f ? (te = SI(M8v, {
    editing: d,
    task: f
  }), e[13] = d, e[14] = f, e[15] = te) : te = e[15];
  let ie;
  e[16] !== te || e[17] !== X || e[18] !== ee ? (ie = Cdt("span", {
    ...X,
    "data-component": "task-status-glyph",
    children: [ee, te]
  }), e[16] = te, e[17] = X, e[18] = ee, e[19] = ie) : ie = e[19];
  let re;
  e[20] === Symbol.for("react.memo_cache_sentinel") ? (re = {
    0: {
      className: "glass-78zum5 glass-17rw0jw glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-6s0dn4 glass-4r3nzd"
    },
    1: {
      className: "glass-78zum5 glass-17rw0jw glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-6s0dn4 glass-4r3nzd glass-byyjgo glass-rs4j1d"
    }
  }, e[20] = re) : re = e[20];
  const se = re[!!r << 0],
    oe = f.id === void 0 ? null : b.id === void 0 ? SI("span", {
      ...Ma(Q$.rowId(ENs(f.id))),
      "data-component": "task-id",
      children: f.id
    }) : b.id(Q$.rowId(ENs(f.id))),
    le = Ma(Q$.rowTitle, _ && Q$.rowTitleDone, I !== void 0 && Q$.rowTitleHugs, h && Q$.rowTitleYields, P > 0 && Q$.rowTitleFloor(P)),
    ce = h ? H : void 0;
  let ae;
  e[21] !== _ || e[22] !== f.title ? (ae = _ ? SI("span", {
    ...Ma(kNs.quaternary),
    children: f.title
  }) : f.title, e[21] = _, e[22] = f.title, e[23] = ae) : ae = e[23];
  let de;
  e[24] !== le || e[25] !== ce || e[26] !== ae ? (de = SI("span", {
    ...le,
    "data-component": "task-list-row-title",
    onTransitionEnd: ce,
    ref: A,
    children: ae
  }), e[24] = le, e[25] = ce, e[26] = ae, e[27] = de) : de = e[27];
  let ue;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (ue = {
    0: {
      className: "glass-78zum5 glass-tyqnkw glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-13a6bvl glass-11twubx glass-17me1wd"
    },
    1: {
      className: "glass-78zum5 glass-tyqnkw glass-1c4vz4f glass-s83m0k glass-dl72j9 glass-13a6bvl glass-11twubx glass-17me1wd glass--default-marker"
    }
  }, e[28] = ue) : ue = e[28];
  const pe = ue[!!h << 0],
    me = U || void 0;
  let fe;
  e[29] !== h ? (fe = h ? () => j(!1) : void 0, e[29] = h, e[30] = fe) : fe = e[30];
  let be;
  e[31] !== h ? (be = h ? () => {
    O(), j(!0);
  } : void 0, e[31] = h, e[32] = be) : be = e[32];
  const ge = h ? O : void 0,
    _e = b.chips?.(h ? [Q$.rowChip, Q$.rowChipSteady] : Q$.rowChip);
  let Ee;
  e[33] !== _e ? (Ee = SI(plc.Provider, {
    value: A,
    children: _e
  }), e[33] = _e, e[34] = Ee) : Ee = e[34];
  let ye;
  e[35] !== pe || e[36] !== me || e[37] !== fe || e[38] !== be || e[39] !== ge || e[40] !== Ee ? (ye = SI("span", {
    ...pe,
    "data-component": "task-list-row-chips",
    "data-focus-inside": me,
    onBlur: fe,
    onFocus: be,
    onPointerEnter: ge,
    children: Ee
  }), e[35] = pe, e[36] = me, e[37] = fe, e[38] = be, e[39] = ge, e[40] = Ee, e[41] = ye) : ye = e[41];
  let Te;
  e[42] !== b ? (Te = b.owner === void 0 ? null : SI("span", {
    className: "glass-3nfvp2 glass-1pwdyn5 glass-2lah0s glass-6s0dn4 glass-l56j7k",
    "data-component": "task-list-row-owner",
    children: b.owner
  }), e[42] = b, e[43] = Te) : Te = e[43];
  let Ce;
  e[44] !== I || e[45] !== se || e[46] !== oe || e[47] !== de || e[48] !== ye || e[49] !== Te ? (Ce = Cdt("div", {
    ...se,
    children: [oe, de, I, ye, Te]
  }), e[44] = I, e[45] = se, e[46] = oe, e[47] = de, e[48] = ye, e[49] = Te, e[50] = Ce) : Ce = e[50];
  const De = Cdt(eUv, {
      children: [Y, SI("span", {
        className: "glass-3nfvp2 glass-ek66a6 glass-kh2ocl glass-2lah0s glass-6s0dn4 glass-l56j7k",
        children: b.action?.(Q$.rowAction)
      }), ie, Ce, b.popup]
    }),
    Re = {
      className: "glass-10l6tqk glass-13vifvy glass-ng99uo glass-1ia5sqp glass-e0pwq glass-19ypqd9 glass-gw7b7p glass-47corl"
    },
    Me = u === void 0 || r ? SI("div", {
      ...b.attributes,
      ...G,
      ...Ma(rUv, K),
      children: De
    }) : SI(AQw, {
      attributes: b.attributes,
      rowProps: G,
      rowStyle: K,
      scope: u,
      task: f,
      children: De
    }),
    Fe = i || void 0,
    we = o + 1,
    $e = "task-list-node";
  let Le;
  e[51] !== n.motion || e[52] !== y || e[53] !== z.style ? (Le = {
    ...z.style,
    ...n.motion,
    [aUv]: y
  }, e[51] = n.motion, e[52] = y, e[53] = z.style, e[54] = Le) : Le = e[54];
  let qe;
  e[55] !== o || e[56] !== n.motion || e[57] !== i || e[58] !== Me ? (qe = o === 0 ? Me : SI(Qrt, {
    collapsed: i,
    style: n.motion,
    children: Me
  }), e[55] = o, e[56] = n.motion, e[57] = i, e[58] = Me, e[59] = qe) : qe = e[59];
  const Ue = c.filter(DQw).map(Oe => IQw("span", {
    ...Re,
    "aria-hidden": !0,
    key: Oe,
    style: {
      ...Re.style,
      [lUv]: Oe
    }
  }));
  let Pe;
  return e[60] !== z || e[61] !== Fe || e[62] !== we || e[63] !== Le || e[64] !== qe || e[65] !== Ue ? (Pe = Cdt("li", {
    ...z,
    "aria-hidden": Fe,
    "aria-level": we,
    "data-component": $e,
    style: Le,
    children: [qe, Ue]
  }), e[60] = z, e[61] = Fe, e[62] = we, e[63] = Le, e[64] = qe, e[65] = Ue, e[66] = Pe) : Pe = e[66], Pe;
}
function DQw(t) {
  return t < dlc;
}
function NQw(t) {
  const e = k5n(13),
    {
      children: n,
      groupStyle: i,
      scope: r,
      sectionRef: s,
      sectionStyle: o,
      status: a
    } = t,
    {
      isDropTarget: l,
      setNodeRef: c
    } = _8v(r, a);
  let u;
  e[0] !== s || e[1] !== c ? (u = g => {
    c(g), s(g);
  }, e[0] = s, e[1] = c, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== i ? (h = Ma(i, Zac), e[3] = i, e[4] = h) : h = e[4];
  const p = l ? "true" : void 0;
  let f;
  return e[5] !== n || e[6] !== d || e[7] !== o || e[8] !== a.id || e[9] !== a.label || e[10] !== h || e[11] !== p ? (f = SI("section", {
    ...h,
    "aria-label": a.label,
    "data-component": "task-list-group",
    "data-drop-target": p,
    "data-task-status": a.id,
    ref: d,
    style: o,
    children: n
  }), e[5] = n, e[6] = d, e[7] = o, e[8] = a.id, e[9] = a.label, e[10] = h, e[11] = p, e[12] = f) : f = e[12], f;
}
function LQw(t) {
  const e = k5n(44),
    {
      collapsed: n,
      onToggleCollapsed: i,
      status: r,
      tasks: s
    } = t,
    {
      deferFoldedRows: o,
      dragScope: a,
      editing: l,
      onSetAllCollapsed: c,
      slots: u,
      tasks: d
    } = tUv(),
    {
      handleListeners: h,
      isDragging: p,
      setNodeRef: f,
      style: g
    } = B8v(r),
    _ = i8v(),
    b = s.some(ge => ge.key === _?.taskKey),
    [y, S] = RBi(!n || !o);
  !n && !y && S(!0);
  const k = y ? pQw(hQw({
      statusTasks: s,
      tasks: d
    })) : [],
    [w, T] = RBi(FQw);
  let I;
  e[0] !== u ? (I = ge => {
    const {
      node: _e
    } = ge;
    return _e.children.length > 0 && u?.(_e.task).progress !== void 0;
  }, e[0] = u, e[1] = I) : I = e[1];
  const A = new Set(k.filter(I).map(OQw));
  [...w].some(ge => !A.has(ge)) && T(new Set([...w].filter(ge => A.has(ge))));
  const [P, M] = RBi();
  if (_ !== void 0 && b && _ !== P) {
    M(_);
    const ge = PQw(k, _.taskKey);
    ge.some(_e => w.has(_e)) && T(new Set([...w].filter(_e => !ge.includes(_e))));
  }
  let N;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (N = ge => T(_e => {
    const Ee = new Set(_e);
    return Ee.delete(ge) || Ee.add(ge), Ee;
  }), e[2] = N) : N = e[2];
  const O = b ? oUv : sUv;
  let U;
  e[3] !== w || e[4] !== O ? (U = {
    folded: w,
    toggle: N,
    motion: O
  }, e[3] = w, e[4] = O, e[5] = U) : U = e[5];
  const j = U,
    $ = RQw(k, w);
  let H;
  e[6] !== n || e[7] !== c || e[8] !== i ? (H = ge => {
    ge.altKey && c !== void 0 ? c(!n) : i();
  }, e[6] = n, e[7] = c, e[8] = i, e[9] = H) : H = e[9];
  const W = H,
    z = [Q$.group, p && slc, p && Q$.groupLifted];
  let K;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    className: "glass-78zum5 glass-h8yej3 glass-1cy8zhl glass-ehausa glass-9f619 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-c342km glass-1m7fhj7 glass-1ciwos8 glass-1heor9g glass-jb2p0i glass-1qlqyl8 glass-15bjb6t glass-1yc453h glass-1ypdohk glass--default-marker"
  }, e[10] = K) : K = e[10];
  const G = !n,
    Y = n ? "chevron-right-small" : "chevron-down-small";
  let Q;
  e[11] !== Y ? (Q = SI("span", {
    className: "glass-3nfvp2 glass-ek66a6 glass-kh2ocl glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1qh17o glass-vk5d7d",
    children: SI($t, {
      "aria-hidden": !0,
      name: Y,
      size: "base"
    })
  }), e[11] = Y, e[12] = Q) : Q = e[12];
  let X;
  e[13] !== r ? (X = SI("span", {
    className: "glass-3nfvp2 glass-q08q9o glass-hazxvh glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k glass-1n2onr6 glass-1vjfegm glass-47corl",
    "data-component": "task-status-glyph",
    children: SI(Nen, {
      status: r
    })
  }), e[13] = r, e[14] = X) : X = e[14];
  let ee;
  e[15] !== r.label ? (ee = SI("span", {
    className: "glass-k50ysn glass-1wd3ewq",
    children: r.label
  }), e[15] = r.label, e[16] = ee) : ee = e[16];
  let te;
  e[17] !== s.length ? (te = SI("span", {
    className: "glass-4b2ntj glass-ss6m8b",
    children: s.length
  }), e[17] = s.length, e[18] = te) : te = e[18];
  let ie;
  e[19] !== W || e[20] !== h || e[21] !== X || e[22] !== ee || e[23] !== te || e[24] !== G || e[25] !== Q ? (ie = Cdt("button", {
    ...K,
    ...h,
    "aria-expanded": G,
    "data-component": "task-list-group-header",
    onClick: W,
    type: "button",
    children: [Q, X, ee, te]
  }), e[19] = W, e[20] = h, e[21] = X, e[22] = ee, e[23] = te, e[24] = G, e[25] = Q, e[26] = ie) : ie = e[26];
  const re = l?.changeIcon;
  let se;
  e[27] !== r || e[28] !== re ? (se = SI(A8v, {
    changeIcon: re,
    status: r,
    triggerStyle: Q$.headerIconTrigger
  }), e[27] = r, e[28] = re, e[29] = se) : se = e[29];
  const oe = n || void 0,
    le = j.motion;
  let ce;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    0: {
      className: "glass-78zum5 glass-dt5ytf glass-e8uvvx glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1hc1fzr glass-1yjtglu glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh"
    },
    1: {
      className: "glass-78zum5 glass-dt5ytf glass-e8uvvx glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-1mkzxww glass-4wkmsb glass-d00j3c glass-1bqoo3p glass-qh6bsh glass-g01cxk glass-dps06"
    }
  }, e[30] = ce) : ce = e[30];
  const ae = ce[!!n << 0],
    de = j.motion,
    ue = k.map((ge, _e) => SI(MQw, {
      folds: j,
      hidden: $[_e] ?? !1,
      muted: ge.node.task.status.id !== r.id,
      row: ge
    }, ge.node.task.key));
  let pe;
  e[31] !== j.motion || e[32] !== ae || e[33] !== ue ? (pe = SI("ul", {
    ...ae,
    role: "list",
    style: de,
    children: ue
  }), e[31] = j.motion, e[32] = ae, e[33] = ue, e[34] = pe) : pe = e[34];
  let me;
  e[35] !== n || e[36] !== j.motion || e[37] !== oe || e[38] !== pe ? (me = SI(Qrt, {
    "aria-hidden": oe,
    collapsed: n,
    style: le,
    children: pe
  }), e[35] = n, e[36] = j.motion, e[37] = oe, e[38] = pe, e[39] = me) : me = e[39];
  let fe;
  e[40] !== ie || e[41] !== se || e[42] !== me ? (fe = Cdt(eUv, {
    children: [ie, se, me]
  }), e[40] = ie, e[41] = se, e[42] = me, e[43] = fe) : fe = e[43];
  const be = fe;
  return a === void 0 ? SI("section", {
    ...Ma(z),
    "aria-label": r.label,
    "data-component": "task-list-group",
    "data-task-status": r.id,
    ref: f,
    style: g,
    children: be
  }) : SI(NQw, {
    groupStyle: z,
    scope: a,
    sectionRef: f,
    sectionStyle: g,
    status: r,
    children: be
  });
}
function OQw(t) {
  const {
    node: e
  } = t;
  return e.task.key;
}
function FQw() {
  return new Set();
}
function BQw(t) {
  const e = k5n(31),
    {
      task: n
    } = t,
    i = n.status.complete;
  let r, s, o, a, l, c, u;
  if (e[0] !== n.id || e[1] !== n.status) {
    const y = n.id === void 0 ? 1 : ENs(n.id),
      S = {
        className: "glass-11wthnw glass-1ja60sm glass-1n2onr6 glass-78zum5 glass-euugli glass-6s0dn4 glass-ehausa glass-9f619 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-1m7fhj7 glass-1qqqojb glass-1ly5ka3 glass-ud11ew glass-ezivpi glass-13ok7tk glass-11jvhpe glass-i9pz9s"
      };
    u = "glass-78zum5 glass-5yr21d glass-6s0dn4 glass-47corl", o = S, a = "task-list-drag-row", l = {
      ...S.style,
      [INs]: y
    }, e[9] !== n.status ? (c = SI("span", {
      className: "glass-3nfvp2 glass-q08q9o glass-hazxvh glass-1b6ohxb glass-2lah0s glass-6s0dn4 glass-l56j7k",
      children: SI(Nen, {
        status: n.status
      })
    }), e[9] = n.status, e[10] = c) : c = e[10], r = "glass-78zum5 glass-17rw0jw glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-6s0dn4 glass-4r3nzd", s = n.id === void 0 ? null : SI("span", {
      ...Ma(Q$.rowId(y)),
      "data-component": "task-id",
      children: n.id
    }), e[0] = n.id, e[1] = n.status, e[2] = r, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u;
  } else r = e[2], s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8];
  let d;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-b3r6kr glass-lyipyv glass-uxw1ft glass-k50ysn glass-1wd3ewq glass-l9uxad"
    },
    1: {
      className: "glass-euugli glass-1iyjqo2 glass-s83m0k glass-dl72j9 glass-b3r6kr glass-lyipyv glass-uxw1ft glass-o1l8bm glass-4b2ntj glass-l9uxad"
    }
  }, e[11] = d) : d = e[11];
  const h = d[!!i << 0];
  let p;
  e[12] !== i || e[13] !== n.title ? (p = i ? SI("span", {
    ...Ma(kNs.quaternary),
    children: n.title
  }) : n.title, e[12] = i, e[13] = n.title, e[14] = p) : p = e[14];
  let f;
  e[15] !== p || e[16] !== h ? (f = SI("span", {
    ...h,
    "data-component": "task-list-row-title",
    children: p
  }), e[15] = p, e[16] = h, e[17] = f) : f = e[17];
  let g;
  e[18] !== r || e[19] !== f || e[20] !== s ? (g = Cdt("div", {
    className: r,
    children: [s, f]
  }), e[18] = r, e[19] = f, e[20] = s, e[21] = g) : g = e[21];
  let _;
  e[22] !== g || e[23] !== o || e[24] !== a || e[25] !== l || e[26] !== c ? (_ = Cdt("div", {
    ...o,
    "data-component": a,
    style: l,
    children: [c, g]
  }), e[22] = g, e[23] = o, e[24] = a, e[25] = l, e[26] = c, e[27] = _) : _ = e[27];
  let b;
  return e[28] !== _ || e[29] !== u ? (b = SI("div", {
    className: u,
    children: _
  }), e[28] = _, e[29] = u, e[30] = b) : b = e[30], b;
}
function UQw(t) {
  return SI(BQw, {
    task: t
  });
}
function jQw(t) {
  const e = k5n(28),
    {
      attributes: n,
      children: i,
      deferFoldedRows: r,
      editing: s,
      expandChipsOnHover: o,
      onSetAllCollapsed: a,
      order: l,
      slots: c,
      tasks: u
    } = t,
    d = r === void 0 ? !1 : r,
    h = o === void 0 ? !1 : o,
    p = J8v(),
    f = s === void 0 ? void 0 : p;
  let g;
  e[0] !== u ? (g = Math.max(1, ...u.map($Qw)), e[0] = u, e[1] = g) : g = e[1];
  const _ = g;
  let b;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "glass-78zum5 glass-h8yej3 glass-euugli glass-dt5ytf glass-137clkk glass-9f619 glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-12h1iku glass-11wthnw glass-1ja60sm"
  }, e[2] = b) : b = e[2];
  const y = b;
  let S;
  e[3] !== _ ? (S = {
    ...y.style,
    [INs]: _
  }, e[3] = _, e[4] = S) : S = e[4];
  let k;
  e[5] !== s || e[6] !== p ? (k = s === void 0 ? null : SI(b8v, {
    changeStatus: s.changeStatus,
    modifiers: cUv,
    renderPreview: UQw,
    scope: p
  }), e[5] = s, e[6] = p, e[7] = k) : k = e[7];
  let w;
  e[8] !== d || e[9] !== f || e[10] !== s || e[11] !== h || e[12] !== a || e[13] !== c || e[14] !== u ? (w = {
    deferFoldedRows: d,
    dragScope: f,
    editing: s,
    expandChipsOnHover: h,
    onSetAllCollapsed: a,
    slots: c,
    tasks: u
  }, e[8] = d, e[9] = f, e[10] = s, e[11] = h, e[12] = a, e[13] = c, e[14] = u, e[15] = w) : w = e[15];
  const T = l === void 0 ? void 0 : s?.reorderStatus,
    I = l ?? dUv;
  let A;
  e[16] !== i || e[17] !== T || e[18] !== I ? (A = SI(F8v, {
    axis: "vertical",
    reorderStatus: T,
    statuses: I,
    children: i
  }), e[16] = i, e[17] = T, e[18] = I, e[19] = A) : A = e[19];
  let P;
  e[20] !== A || e[21] !== w ? (P = SI(hlc.Provider, {
    value: w,
    children: A
  }), e[20] = A, e[21] = w, e[22] = P) : P = e[22];
  let M;
  return e[23] !== n || e[24] !== P || e[25] !== S || e[26] !== k ? (M = Cdt("div", {
    ...y,
    ...n,
    "data-component": "task-list",
    style: S,
    children: [k, P]
  }), e[23] = n, e[24] = P, e[25] = S, e[26] = k, e[27] = M) : M = e[27], M;
}
function $Qw(t) {
  return t.id === void 0 ? 0 : ENs(t.id);
}
var nUv,
  iUv,
  rUv,
  sUv,
  oUv,
  dlc,
  aUv,
  lUv,
  INs,
  cUv,
  Q$,
  hlc,
  plc,
  uUv,
  dUv,
  PBi,
  mlc = L({
    "task-list.react.js"() {
      "use strict";

      E(), Rt(), nf(), Lt(), Jac(), tlc(), _Ns(), nlc(), R8v(), D8v(), W8v(), S5n(), nUv = {
        kmuXW: "glass-2lah0s",
        kwRFfy: "glass-120eax6",
        khDVqt: "glass-uxw1ft",
        kMwMTN: "glass-4b2ntj",
        kcqcaj: "glass-ss6m8b",
        $$css: !0
      }, iUv = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, rUv = {
        "glass--default-marker": "glass--default-marker",
        $$css: !0
      }, sUv = {
        transitionDuration: "var(--cursor-duration-slow)",
        transitionTimingFunction: "var(--cursor-easing-out-strong)"
      }, oUv = {
        transitionDuration: "0s"
      }, dlc = 6, aUv = "--project-nest-depth", lUv = "--project-thread-level", INs = "--project-id-digits", cUv = [C8v], Q$ = {
        group: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kXwgrk: "glass-dt5ytf",
          kOIVth: "glass-137clkk",
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        },
        groupLifted: {
          kWkggS: "glass-1krxdfg",
          $$css: !0
        },
        row: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-78zum5",
          kzqmXN: "glass-h8yej3",
          k7Eaqz: "glass-euugli",
          kGNEyG: "glass-6s0dn4",
          kOIVth: "glass-ehausa",
          kB7OPa: "glass-9f619",
          kLKAdn: "glass-13ly8rp",
          kpe85a: "glass-1jkygx",
          kGO01o: "glass-1xlntvz",
          kE3dHu: "glass-1o7kk3e",
          kaIpWk: "glass-1m7fhj7",
          kWkggS: "glass-jbqb8w glass-1sjiwpj",
          "--project-chip-fill": "glass-1qqqojb glass-1ly5ka3",
          "--project-chip-max-width": "glass-ud11ew",
          kkrTdU: "glass-1ypdohk",
          $$css: !0
        },
        rowInFold: {
          keoZOQ: "glass-1k5org8",
          $$css: !0
        },
        rowGhost: {
          kSiTet: "glass-ti2d7y",
          $$css: !0
        },
        rowWithChildren: {
          k5JduY: "glass-1s928wv",
          kwXMNM: "glass-1j6awrg",
          k3foIR: "glass-288upj",
          k8Iv0R: "glass-avz20x",
          kH8cDV: "glass-1oy3b36",
          kFO5lE: "glass-1l44itm",
          kjCSS1: "glass-h7ecvo",
          kcGwG1: "glass-o4xq78",
          kloYau: "glass-2q1x1w",
          $$css: !0
        },
        rowId: t => [nUv, {
          "--x-paddingInlineEnd": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`calc((var(${INs}, 1) - ${t}) * 1ch)`)
        }],
        rowTitle: {
          k7Eaqz: "glass-euugli",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-dl72j9",
          kVQacm: "glass-b3r6kr",
          kg5iWk: "glass-lyipyv",
          khDVqt: "glass-uxw1ft",
          k63SB2: "glass-k50ysn",
          kMwMTN: "glass-1wd3ewq",
          $$css: !0
        },
        rowTitleDone: {
          k63SB2: "glass-o1l8bm",
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        },
        rowTitleHugs: {
          kzQI83: "glass-1c4vz4f",
          $$css: !0
        },
        rowProgress: {
          k1xSpc: "glass-78zum5",
          kmuXW: "glass-2lah0s",
          k71WvV: "glass-11t971q",
          $$css: !0
        },
        rowProgressContent: {
          k1xSpc: "glass-78zum5",
          $$css: !0
        },
        rowTitleYields: {
          kmuXW: "glass-s83m0k glass-wpmva8 glass-l8wfat",
          k1ekBW: "glass-7075d5",
          kIyJzY: "glass-1arz19r",
          kIr0Dl: "glass-ilh21r glass-1458k63",
          kAMwcw: "glass-1bt1wk1",
          $$css: !0
        },
        rowTitleFloor: t => [{
          k7Eaqz: "glass-euugli " + (t != null ? "glass-asy2oa" : t),
          $$css: !0
        }, {
          "--x-nastpn": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        rowChip: {
          kVAEAm: "glass-1n2onr6",
          k1xSpc: "glass-rvj5dj",
          kumcoG: "glass-6lp7rm",
          kAPf3g: "glass-619ttb",
          khDVqt: "glass-uxw1ft",
          kmuXW: "glass-s83m0k",
          k7Eaqz: "glass-1kz8bqm glass-25r2yc",
          kY2c9j: "glass-1swf91x glass-13ok0bc",
          $$css: !0
        },
        rowChipSteady: {
          kY2c9j: null,
          $$css: !0
        },
        rowAction: {
          kSGwAc: "glass-kh2ocl",
          kzQI83: "glass-1iyjqo2",
          kSiTet: "glass-g01cxk glass-rs4j1d",
          k96MEf: "glass-tsixp4",
          k5Ofw7: "glass-ae9284",
          kLBHJ3: "glass-5jixo0",
          k75S9Q: "glass-ehqisc",
          $$css: !0
        },
        headerIconTrigger: {
          kVAEAm: "glass-10l6tqk",
          k87sOh: "glass-1epp9v1",
          kbCHJM: "glass-1h92z7h",
          kzqmXN: "glass-q08q9o",
          kZKoxP: "glass-1b6ohxb",
          $$css: !0
        }
      }, hlc = Q8v(void 0), plc = Q8v(null), uUv = {}, dUv = [], PBi = Object.assign(jQw, {
        Group: LQw
      });
    }
  });
import { c as flc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as D2t } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xNs(t) {
  t.stopPropagation();
}
function hUv(t) {
  const e = flc(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = D2t("span", {
    className: "glass-jp7ctv",
    onAuxClick: xNs,
    onClick: xNs,
    onMouseDown: xNs,
    onPointerDown: xNs,
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function HQw(t) {
  const e = flc(10),
    {
      onSelect: n,
      pullRequest: i
    } = t;
  let r;
  e[0] !== i.href ? (r = lI(i.href), e[0] = i.href, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    poll: !1
  }, e[2] = o) : o = e[2];
  const a = TCs(s?.canonicalUrl ?? i.href, o),
    l = a.kind === "known" || a.kind === "stale" ? a.title : void 0,
    c = l ? `#${i.number} ${l}` : `#${i.number}`;
  let u;
  e[3] !== s ? (u = s === void 0 ? void 0 : D2t(K9l, {
    prLink: s
  }), e[3] = s, e[4] = u) : u = e[4];
  let d;
  return e[5] !== c || e[6] !== n || e[7] !== i.href || e[8] !== u ? (d = D2t(vl.Item, {
    "data-pull-request-href": i.href,
    label: c,
    leading: u,
    onSelect: n,
    children: c
  }), e[5] = c, e[6] = n, e[7] = i.href, e[8] = u, e[9] = d) : d = e[9], d;
}
function pUv({
  onSelect: t,
  pullRequests: e
}) {
  return e.map(n => D2t(HQw, {
    onSelect: i => t(n, i),
    pullRequest: n
  }, n.href));
}
function WQw(t) {
  const e = flc(13),
    {
      onClose: n,
      openLink: i,
      pullRequests: r,
      request: s
    } = t;
  let o;
  e[0] !== n ? (o = h => {
    h || n();
  }, e[0] = n, e[1] = o) : o = e[1];
  const a = s?.point ?? null;
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = D("glass.project.task.pullRequests", "Pull requests"), e[2] = l) : l = e[2];
  let c;
  e[3] !== i || e[4] !== s ? (c = h => {
    s !== null && i(h.href, s.activation);
  }, e[3] = i, e[4] = s, e[5] = c) : c = e[5];
  let u;
  e[6] !== r || e[7] !== c ? (u = D2t(vl.Content, {
    "aria-label": l,
    children: D2t(pUv, {
      onSelect: c,
      pullRequests: r
    })
  }), e[6] = r, e[7] = c, e[8] = u) : u = e[8];
  let d;
  return e[9] !== o || e[10] !== a || e[11] !== u ? (d = D2t(hUv, {
    children: D2t(vl, {
      onOpenChange: o,
      open: a,
      children: u
    })
  }), e[9] = o, e[10] = a, e[11] = u, e[12] = d) : d = e[12], d;
}
var mUv = L({
  "project-task-pull-request-menu.react.js"() {
    "use strict";

    E(), Rt(), zo(), Lt(), ECs();
  }
});
import { c as fUv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useLayoutEffect as GQw, useRef as qQw, useState as zQw } from "./react-runtime/react/esm-index-production.js";
import { jsx as zDe, jsxs as VQw } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KQw(t) {
  return vUv.filter(e => t.includes(e));
}
function YQw(t) {
  return t.chipsWidth === void 0 ? !1 : t.shown === "chips" ? t.titleSlack < 0 : t.titleSlack < t.chipsWidth - (t.pillWidth ?? 0) + 1;
}
function XQw(t, e) {
  const n = t?.key === e.key ? t : void 0,
    i = {
      key: e.key,
      shown: e.shown,
      titleSlack: e.titleSlack,
      chipsWidth: e.shown === "chips" ? e.width : n?.chipsWidth,
      pillWidth: e.shown === "pill" ? e.width : n?.pillWidth
    };
  return n !== void 0 && n.shown === i.shown && n.titleSlack === i.titleSlack && n.chipsWidth === i.chipsWidth && n.pillWidth === i.pillWidth ? n : i;
}
function QQw(t) {
  if (t.scrollWidth > t.clientWidth) return t.clientWidth - t.scrollWidth;
  const e = t.ownerDocument.createRange();
  return e.selectNodeContents(t), t.getBoundingClientRect().width - e.getBoundingClientRect().width;
}
function ZQw(t) {
  return Wte(t.nativeEvent) ? R6i(t.nativeEvent) : M6i;
}