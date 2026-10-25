function eFI(t) {
  const e = KQe(12),
    {
      run: n,
      service: i,
      task: r
    } = t,
    s = n.agentId;
  if (n.status === "skipped") {
    const o = `Run ${r.name} now`;
    let a;
    e[0] !== i || e[1] !== r.id ? (a = () => {
      i.runNow(r.id);
    }, e[0] = i, e[1] = r.id, e[2] = a) : a = e[2];
    let l;
    return e[3] !== o || e[4] !== a ? (l = dv(co, {
      "aria-label": o,
      icon: "play",
      onClick: a,
      size: "sm"
    }), e[3] = o, e[4] = a, e[5] = l) : l = e[5], l;
  }
  if (s !== void 0) {
    let o;
    return e[6] !== s || e[7] !== i ? (o = dv(co, {
      "aria-label": "Open Run",
      icon: "arrow-right-up",
      onClick: () => {
        i.openRun(s);
      },
      size: "sm"
    }), e[6] = s, e[7] = i, e[8] = o) : o = e[8], o;
  }
  if (gZi(n)) {
    let o;
    return e[9] !== n.id || e[10] !== i ? (o = dv(co, {
      "aria-label": "Cancel Run",
      icon: "stop-circle",
      onClick: () => {
        i.cancelRun(n.id);
      },
      size: "sm"
    }), e[9] = n.id, e[10] = i, e[11] = o) : o = e[11], o;
  }
  return null;
}
function tFI(t) {
  const e = KQe(13),
    {
      tasks: n,
      now: i
    } = t;
  let r = 0,
    s = 0,
    o = 0,
    a = 0;
  for (const p of n) for (const f of p.runStats ?? []) {
    if (f.at < i - 7 * m7b || f.at > i) continue;
    const g = f.at >= i - m7b;
    f.outcome === "succeeded" ? (o++, g && r++) : f.outcome === "failed" && (a++, g && s++);
  }
  let l;
  e[0] !== r ? (l = dv(yJs, {
    label: "Successful \xB7 24h",
    children: r
  }), e[0] = r, e[1] = l) : l = e[1];
  let c;
  e[2] !== s ? (c = dv(yJs, {
    label: "Failed \xB7 24h",
    children: s
  }), e[2] = s, e[3] = c) : c = e[3];
  let u;
  e[4] !== o ? (u = dv(yJs, {
    label: "Successful \xB7 7d",
    children: o
  }), e[4] = o, e[5] = u) : u = e[5];
  let d;
  e[6] !== a ? (d = dv(yJs, {
    label: "Failed \xB7 7d",
    children: a
  }), e[6] = a, e[7] = d) : d = e[7];
  let h;
  return e[8] !== l || e[9] !== c || e[10] !== u || e[11] !== d ? (h = YU("div", {
    className: "glass-rvj5dj glass-11klgcs glass-bgc89n glass-jc20aj glass-1oot3zn",
    children: [l, c, u, d]
  }), e[8] = l, e[9] = c, e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
function nFI(t) {
  const e = KQe(20),
    {
      rows: n,
      service: i,
      scope: r
    } = t,
    s = cN();
  let o;
  e[0] !== r ? (o = r === "all" ? [{
    key: "task",
    header: "Task",
    flexWidth: {
      minWidth: "150px",
      grow: 1.2
    },
    render: oFI
  }] : [], e[0] = r, e[1] = o) : o = e[1];
  let a;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    key: "trigger",
    header: "Trigger",
    flexWidth: {
      minWidth: "180px",
      grow: 1.7
    },
    render: sFI
  }, e[2] = a) : a = e[2];
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    key: "triggered",
    header: "Triggered",
    flexWidth: {
      minWidth: "140px",
      grow: 1.2
    },
    render: rFI
  }, e[3] = l) : l = e[3];
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    key: "status",
    header: "Status",
    flexWidth: {
      minWidth: "100px",
      grow: .8
    },
    render: iFI
  }, e[4] = c) : c = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    minWidth: "70px",
    grow: .5
  }, e[5] = u) : u = e[5];
  let d;
  e[6] !== s ? (d = {
    key: "duration",
    header: "Duration",
    flexWidth: u,
    align: "right",
    render: y => dv(Jt, {
      color: "secondary",
      size: "sm",
      children: Q5I(y.run, s)
    })
  }, e[6] = s, e[7] = d) : d = e[7];
  let h;
  e[8] !== i ? (h = {
    key: "actions",
    header: "",
    fixedWidth: "40px",
    align: "right",
    excludeFromRowLink: !0,
    render: y => dv(eFI, {
      run: y.run,
      service: i,
      task: y.task
    })
  }, e[8] = i, e[9] = h) : h = e[9];
  let p;
  e[10] !== o || e[11] !== d || e[12] !== h ? (p = [...o, a, l, c, d, h], e[10] = o, e[11] = d, e[12] = h, e[13] = p) : p = e[13];
  const f = p;
  let g;
  e[14] !== n ? (g = n.slice(), e[14] = n, e[15] = g) : g = e[15];
  let _;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (_ = dv(Jt, {
    color: "secondary",
    size: "sm",
    children: "No runs yet"
  }), e[16] = _) : _ = e[16];
  let b;
  return e[17] !== f || e[18] !== g ? (b = dv(QOI, {
    ariaLabel: "Run history",
    columns: f,
    data: g,
    emptyState: _
  }), e[17] = f, e[18] = g, e[19] = b) : b = e[19], b;
}
function iFI(t) {
  return dv(J5I, {
    run: t.run
  });
}
function rFI(t) {
  return dv(Jt, {
    color: "secondary",
    size: "sm",
    truncate: !0,
    children: niu(riu(t.run), t.task.timeZone)
  });
}
function sFI(t) {
  return dv(Z5I, {
    run: t.run,
    task: t.task
  });
}
function oFI(t) {
  return dv(Jt, {
    size: "sm",
    truncate: !0,
    children: t.task.name
  });
}
function g7b(t) {
  const e = KQe(15),
    {
      tasks: n,
      service: i,
      scope: r
    } = t,
    s = cN();
  let o;
  e[0] !== n ? (o = n.flatMap(lFI).sort(aFI), e[0] = n, e[1] = o) : o = e[1];
  const a = o;
  let l;
  e[2] !== s || e[3] !== n ? (l = dv(tFI, {
    now: s,
    tasks: n
  }), e[2] = s, e[3] = n, e[4] = l) : l = e[4];
  let c;
  e[5] !== a || e[6] !== r || e[7] !== i ? (c = dv(nFI, {
    rows: a,
    scope: r,
    service: i
  }), e[5] = a, e[6] = r, e[7] = i, e[8] = c) : c = e[8];
  let u;
  e[9] !== l || e[10] !== c ? (u = YU("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1jlwbde glass-euugli",
    children: [l, c]
  }), e[9] = l, e[10] = c, e[11] = u) : u = e[11];
  const d = u;
  let h;
  return e[12] !== d || e[13] !== r ? (h = r === "all" ? YU(V5I, {
    children: [dv(UTn, {
      title: "Runs"
    }), d]
  }) : d, e[12] = d, e[13] = r, e[14] = h) : h = e[14], h;
}
function aFI(t, e) {
  return riu(e.run) - riu(t.run);
}
function lFI(t) {
  return t.runs.map(e => ({
    id: e.id,
    task: t,
    run: e
  }));
}
function cFI(t) {
  const e = KQe(21),
    {
      starter: n,
      onSelect: i
    } = t,
    r = `Use ${n.name} template`;
  let s;
  e[0] !== i || e[1] !== r ? (s = dv("button", {
    "aria-label": r,
    onClick: i,
    type: "button",
    className: "glass-10l6tqk glass-10a8y8t glass-1vjfegm glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1pjcqnp glass-jbqb8w glass-1ypdohk"
  }), e[0] = i, e[1] = r, e[2] = s) : s = e[2];
  let o;
  e[3] !== n.icon ? (o = dv("div", {
    className: "glass-3nfvp2 glass-19huy3h glass-6s0dn4",
    children: dv($t, {
      "aria-hidden": !0,
      color: "secondary",
      name: n.icon,
      size: "base"
    })
  }), e[3] = n.icon, e[4] = o) : o = e[4];
  let a;
  e[5] !== n.name ? (a = dv("span", {
    className: "glass-1wd3ewq glass-11wthnw glass-o1l8bm glass-1ja60sm",
    children: n.name
  }), e[5] = n.name, e[6] = a) : a = e[6];
  let l;
  e[7] !== n.description ? (l = dv("span", {
    className: "glass-104kibb glass-phwom3 glass-6ikm8r glass-10wlt62 glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-1fzhlzt glass-1ua5tub glass-1gzmk7r",
    children: n.description
  }), e[7] = n.description, e[8] = l) : l = e[8];
  let c;
  e[9] !== a || e[10] !== l ? (c = YU("div", {
    className: "glass-78zum5 glass-euugli glass-98rzlu glass-dt5ytf glass-11twubx",
    children: [a, l]
  }), e[9] = a, e[10] = l, e[11] = c) : c = e[11];
  let u;
  e[12] !== o || e[13] !== c ? (u = YU("div", {
    className: "glass-47corl glass-1n2onr6 glass-htitgo glass-78zum5 glass-euugli glass-98rzlu glass-dt5ytf glass-1oot3zn glass-1wd3ewq",
    children: [o, c]
  }), e[12] = o, e[13] = c, e[14] = u) : u = e[14];
  let d;
  e[15] !== i ? (d = dv("div", {
    className: "glass-1n2onr6 glass-zkaem6 glass-78zum5 glass-6s0dn4 glass-ehausa",
    children: dv(Fn, {
      onClick: i,
      rounded: !0,
      size: "lg",
      variant: "outline",
      children: "Add"
    })
  }), e[15] = i, e[16] = d) : d = e[16];
  let h;
  return e[17] !== s || e[18] !== u || e[19] !== d ? (h = YU("div", {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1gkbk22 glass-1yraood glass-1mdop1q glass-1jpuwqu glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1pkpdue glass-f1vpex glass-qjnua1 glass-aig341 glass-zvx7k4 glass-1wd3ewq glass-1ypdohk glass-g3p6pi glass-15406qy glass-6ekqhr",
    children: [s, u, d]
  }), e[17] = s, e[18] = u, e[19] = d, e[20] = h) : h = e[20], h;
}
function uFI(t) {
  const e = KQe(92),
    {
      task: n,
      service: i,
      onDelete: r,
      onEdit: s
    } = t,
    [o, a] = SJs(),
    {
      alert: l
    } = XGe(),
    c = cN();
  let u;
  e[0] !== n.runs ? (u = n.runs.find(gZi), e[0] = n.runs, e[1] = u) : u = e[1];
  const d = u,
    h = d?.agentId;
  let p;
  e[2] !== d || e[3] !== i || e[4] !== n.id ? (p = () => {
    if (a(void 0), d !== void 0) {
      i.cancelRun(d.id).catch(_e => {
        a(_e instanceof Error ? _e.message : "Could not cancel run");
      });
      return;
    }
    i.runNow(n.id).then(_e => {
      _e || a("The task is already running or scheduled execution is disabled");
    }).catch(_e => {
      a(_e instanceof Error ? _e.message : "Could not start task");
    });
  }, e[2] = d, e[3] = i, e[4] = n.id, e[5] = p) : p = e[5];
  const f = p;
  let g;
  e[6] !== l || e[7] !== r || e[8] !== n.name ? (g = () => {
    a(void 0), l({
      title: "Delete Scheduled Task?",
      description: `Delete \u201C${n.name}\u201D and its run history? This can\u2019t be undone.`,
      destructiveAction: {
        label: "Delete Task",
        action: async _e => {
          const {
            dismiss: Ee,
            setIsLoading: ye
          } = _e;
          ye(!0);
          try {
            await r(), Ee();
          } catch (Te) {
            const Ce = Te;
            Ee(), a(Ce instanceof Error ? Ce.message : "Could not delete task");
          }
        }
      },
      regretAction: {
        label: "Cancel"
      }
    });
  }, e[6] = l, e[7] = r, e[8] = n.name, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] !== d || e[11] !== c || e[12] !== n.enabled || e[13] !== n.nextRunAt ? (b = d?.status === "claimed" ? "Queued" : d?.status === "starting" ? "Starting" : d?.status === "needs_attention" ? "Needs attention" : d !== void 0 ? "In progress" : n.enabled ? R5I({
    nextRunAt: n.nextRunAt,
    now: c
  }) : "Paused", e[10] = d, e[11] = c, e[12] = n.enabled, e[13] = n.nextRunAt, e[14] = b) : b = e[14];
  const y = b;
  let S;
  e[15] !== d || e[16] !== n.enabled || e[17] !== n.nextRunAt || e[18] !== n.timeZone ? (S = d === void 0 && n.enabled && n.nextRunAt !== void 0 ? niu(n.nextRunAt, n.timeZone) : void 0, e[15] = d, e[16] = n.enabled, e[17] = n.nextRunAt, e[18] = n.timeZone, e[19] = S) : S = e[19];
  const k = S;
  let w;
  e[20] !== d ? (w = d !== void 0 ? dv(Ig, {
    "aria-hidden": !0,
    indeterminate: !0,
    size: "xs",
    variant: "ring"
  }) : null, e[20] = d, e[21] = w) : w = e[21];
  const T = `Edit ${n.name}`;
  let I;
  e[22] !== n.name ? (I = dv(Jt, {
    as: "span",
    size: "lg",
    truncate: !0,
    weight: "medium",
    children: n.name
  }), e[22] = n.name, e[23] = I) : I = e[23];
  let A;
  e[24] !== s || e[25] !== T || e[26] !== I ? (A = dv("h2", {
    className: "glass-78zum5 glass-euugli glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: dv("button", {
      "aria-label": T,
      onClick: s,
      type: "button",
      className: "glass-78zum5 glass-euugli glass-exx8yu glass-1xpa7k glass-18d9i69 glass-1uhho1l glass-972fbf glass-gfja2r glass-1qhh985 glass-yj58a3 glass-1e1y6u3 glass-jbqb8w glass-1wd3ewq glass-dpxx8g glass-1ypdohk glass-1uczgqu glass-1725o6r glass-aatb59 glass-1qgsegg glass-1hl8ikr",
      children: I
    })
  }), e[24] = s, e[25] = T, e[26] = I, e[27] = A) : A = e[27];
  let P;
  e[28] !== n.workspaceLabel || e[29] !== n.workspaceUri.length ? (P = n.workspaceUri.length > 0 ? dv(Jt, {
    color: "secondary",
    size: "sm",
    truncate: !0,
    children: n.workspaceLabel
  }) : null, e[28] = n.workspaceLabel, e[29] = n.workspaceUri.length, e[30] = P) : P = e[30];
  let M;
  e[31] !== P || e[32] !== w || e[33] !== A ? (M = YU("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    children: [w, A, P]
  }), e[31] = P, e[32] = w, e[33] = A, e[34] = M) : M = e[34];
  const N = d !== void 0 ? "medium" : void 0;
  let O;
  e[35] !== k || e[36] !== N || e[37] !== y ? (O = dv(Jt, {
    color: "secondary",
    size: "md",
    title: k,
    weight: N,
    children: y
  }), e[35] = k, e[36] = N, e[37] = y, e[38] = O) : O = e[38];
  let U;
  e[39] === Symbol.for("react.memo_cache_sentinel") ? (U = dv(Jt, {
    color: "tertiary",
    size: "md",
    children: "\xB7"
  }), e[39] = U) : U = e[39];
  let j;
  e[40] !== n.schedule ? (j = MMb(n.schedule), e[40] = n.schedule, e[41] = j) : j = e[41];
  let $;
  e[42] !== j ? ($ = dv(Jt, {
    color: "secondary",
    size: "md",
    children: j
  }), e[42] = j, e[43] = $) : $ = e[43];
  let H;
  e[44] !== O || e[45] !== $ ? (H = YU("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1a02dak glass-pkkfsy",
    children: [O, U, $]
  }), e[44] = O, e[45] = $, e[46] = H) : H = e[46];
  let W;
  e[47] !== M || e[48] !== H ? (W = YU("div", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-euugli",
    children: [M, H]
  }), e[47] = M, e[48] = H, e[49] = W) : W = e[49];
  let z;
  e[50] !== h || e[51] !== i ? (z = h ? dv(Fn, {
    onClick: () => {
      i.openRun(h);
    },
    size: "md",
    title: "Open Run",
    variant: "ghost",
    leadingIcon: "arrow-right-up",
    children: "Open"
  }) : null, e[50] = h, e[51] = i, e[52] = z) : z = e[52];
  const K = d !== void 0 ? "Cancel Run" : "Run Now",
    G = d !== void 0 ? "stop-circle" : "play",
    Y = d !== void 0 ? "Cancel" : "Run Now";
  let Q;
  e[53] !== f || e[54] !== K || e[55] !== G || e[56] !== Y ? (Q = dv(Fn, {
    onClick: f,
    size: "md",
    title: K,
    variant: "ghost",
    leadingIcon: G,
    children: Y
  }), e[53] = f, e[54] = K, e[55] = G, e[56] = Y, e[57] = Q) : Q = e[57];
  const X = `${n.name} Actions`;
  let ee;
  e[58] !== X ? (ee = dv(mn.Trigger, {
    children: dv(co, {
      "aria-label": X,
      icon: "ellipsis",
      size: "md",
      iconSize: "base"
    })
  }), e[58] = X, e[59] = ee) : ee = e[59];
  const te = `${n.name} Actions`;
  let ie;
  e[60] === Symbol.for("react.memo_cache_sentinel") ? (ie = dv($t, {
    "aria-hidden": !0,
    name: "pencil"
  }), e[60] = ie) : ie = e[60];
  let re;
  e[61] !== s ? (re = dv(mn.Item, {
    leading: ie,
    onSelect: s,
    children: "Edit"
  }), e[61] = s, e[62] = re) : re = e[62];
  let se;
  e[63] === Symbol.for("react.memo_cache_sentinel") ? (se = dv($t, {
    "aria-hidden": !0,
    name: "cloud"
  }), e[63] = se) : se = e[63];
  let oe;
  e[64] !== i || e[65] !== n.id ? (oe = dv(mn.Item, {
    leading: se,
    onSelect: () => {
      a(void 0), i.createCloudCopy(n.id).catch(_e => {
        a(_e instanceof Error ? _e.message : "Could not create a Cloud Automation");
      });
    },
    children: "Create Cloud Automation"
  }), e[64] = i, e[65] = n.id, e[66] = oe) : oe = e[66];
  const le = d !== void 0;
  let ce;
  e[67] === Symbol.for("react.memo_cache_sentinel") ? (ce = dv($t, {
    "aria-hidden": !0,
    color: "red",
    name: "trash"
  }), e[67] = ce) : ce = e[67];
  let ae;
  e[68] === Symbol.for("react.memo_cache_sentinel") ? (ae = dv(Jt, {
    as: "span",
    color: "red",
    children: "Delete Task"
  }), e[68] = ae) : ae = e[68];
  let de;
  e[69] !== _ || e[70] !== le ? (de = dv(mn.Section, {
    children: dv(mn.Item, {
      disabled: le,
      leading: ce,
      onSelect: _,
      children: ae
    })
  }), e[69] = _, e[70] = le, e[71] = de) : de = e[71];
  let ue;
  e[72] !== te || e[73] !== re || e[74] !== oe || e[75] !== de ? (ue = YU(mn.Content, {
    "aria-label": te,
    children: [re, oe, de]
  }), e[72] = te, e[73] = re, e[74] = oe, e[75] = de, e[76] = ue) : ue = e[76];
  let pe;
  e[77] !== ee || e[78] !== ue ? (pe = YU(mn, {
    children: [ee, ue]
  }), e[77] = ee, e[78] = ue, e[79] = pe) : pe = e[79];
  let me;
  e[80] !== z || e[81] !== Q || e[82] !== pe ? (me = YU("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx",
    children: [z, Q, pe]
  }), e[80] = z, e[81] = Q, e[82] = pe, e[83] = me) : me = e[83];
  let fe;
  e[84] !== W || e[85] !== me ? (fe = YU("div", {
    className: "glass-78zum5 glass-1cy8zhl glass-1qughib glass-1oot3zn",
    children: [W, me]
  }), e[84] = W, e[85] = me, e[86] = fe) : fe = e[86];
  let be;
  e[87] !== o ? (be = o ? dv("div", {
    className: "glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e glass-1043rbw glass-1xnwcy6",
    children: dv(Jt, {
      color: "red",
      size: "sm",
      children: o
    })
  }) : null, e[87] = o, e[88] = be) : be = e[88];
  let ge;
  return e[89] !== fe || e[90] !== be ? (ge = YU("section", {
    className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1w002xl glass-1ppb01f glass-1g95lbd glass-fektcw glass-1m7fhj7 glass-f1vpex",
    children: [fe, be]
  }), e[89] = fe, e[90] = be, e[91] = ge) : ge = e[91], ge;
}
function dFI(t) {
  const e = KQe(126),
    {
      initialCreatePrefill: n,
      initialShowAllRuns: i,
      initialTaskId: r,
      initialTab: s,
      onOpenRunHistory: o,
      onOpenTaskView: a,
      onExitRunHistory: l,
      onExitTaskView: c
    } = t,
    u = i === void 0 ? !1 : i,
    d = s === void 0 ? "details" : s,
    h = Qe(XBb),
    p = Qe(Zr),
    f = Qe(Sb),
    g = Qe(Om),
    _ = Qe(r0),
    b = Y5I(h),
    y = cN();
  let S;
  e[0] !== y || e[1] !== b ? (S = z5I(b, y), e[0] = y, e[1] = b, e[2] = S) : S = e[2];
  const k = S,
    [w, T] = SJs(u);
  let I;
  e[3] !== n || e[4] !== r || e[5] !== b ? (I = () => {
    if (n !== void 0) return {
      kind: "new",
      createContext: {
        source: "schedule"
      },
      prefill: n
    };
    const Te = r !== void 0 ? b.find(Ce => Ce.id === r) : void 0;
    return Te !== void 0 ? {
      kind: "edit",
      task: Te
    } : void 0;
  }, e[3] = n, e[4] = r, e[5] = b, e[6] = I) : I = e[6];
  const [A, P] = SJs(I),
    [M, N] = SJs(d);
  let O;
  e[7] !== A || e[8] !== d || e[9] !== r || e[10] !== c || e[11] !== h.tasks || e[12] !== h.whenReady ? (O = () => {
    if (r === void 0 || A !== void 0) return;
    let Te = !1;
    return h.whenReady.then(() => {
      if (Te) return;
      const Ce = h.tasks.find(De => De.id === r);
      if (Ce === void 0) {
        c?.("closed");
        return;
      }
      N(d), P({
        kind: "edit",
        task: Ce
      });
    }), () => {
      Te = !0;
    };
  }, e[7] = A, e[8] = d, e[9] = r, e[10] = c, e[11] = h.tasks, e[12] = h.whenReady, e[13] = O) : O = e[13];
  let U;
  e[14] !== A || e[15] !== d || e[16] !== r || e[17] !== c || e[18] !== h ? (U = [A, d, r, c, h], e[14] = A, e[15] = d, e[16] = r, e[17] = c, e[18] = h, e[19] = U) : U = e[19], jBb(O, U);
  let j, $;
  e[20] !== A || e[21] !== l || e[22] !== c || e[23] !== h || e[24] !== w ? (j = () => {
    const Te = h.onDidChangeAccount(() => {
      T(!1), N("details"), P(void 0), w && l?.(), A !== void 0 && c?.("closed");
    });
    return () => Te.dispose();
  }, $ = [A, l, c, h, w], e[20] = A, e[21] = l, e[22] = c, e[23] = h, e[24] = w, e[25] = j, e[26] = $) : (j = e[25], $ = e[26]), jBb(j, $);
  let H;
  e[27] !== A || e[28] !== b ? (H = A?.kind === "edit" ? b.find(Te => Te.id === A.task.id) ?? A.task : void 0, e[27] = A, e[28] = b, e[29] = H) : H = e[29];
  const W = H;
  let z;
  e[30] !== W?.runs ? (z = W?.runs.some(gZi) ?? !1, e[30] = W?.runs, e[31] = z) : z = e[31];
  const K = z;
  let G;
  e[32] === Symbol.for("react.memo_cache_sentinel") ? (G = (Te, Ce) => {
    N("details"), P({
      kind: "new",
      createContext: Te,
      prefill: Ce
    });
  }, e[32] = G) : G = e[32];
  const Y = G;
  let Q;
  e[33] !== c ? (Q = Te => {
    const Ce = Te === void 0 ? "closed" : Te;
    N("details"), P(void 0), c?.(Ce);
  }, e[33] = c, e[34] = Q) : Q = e[34];
  const X = Q;
  let ee;
  e[35] !== o ? (ee = () => {
    T(!0), o?.();
  }, e[35] = o, e[36] = ee) : ee = e[36];
  const te = ee;
  let ie;
  e[37] !== l ? (ie = () => {
    T(!1), l?.();
  }, e[37] = l, e[38] = ie) : ie = e[38];
  const re = ie;
  let se;
  e[39] !== X || e[40] !== _ ? (se = async () => {
    (await $8e(_)) && X();
  }, e[39] = X, e[40] = _, e[41] = se) : se = e[41];
  const oe = se;
  let le;
  e[42] !== oe || e[43] !== re || e[44] !== w ? (le = async () => {
    if (w) {
      re();
      return;
    }
    await oe();
  }, e[42] = oe, e[43] = re, e[44] = w, e[45] = le) : le = e[45];
  const ce = le,
    de = A !== void 0 || w;
  vEe(KDi, de);
  let ue;
  if (e[46] !== de ? (ue = {
    enabled: de
  }, e[46] = de, e[47] = ue) : ue = e[47], du("automationsBackRequested", ce, ue), w) {
    let Te;
    e[48] !== re ? (Te = dv(XOI, {
      children: dv(kVt, {
        currentLabel: "Runs",
        onRootClick: Re => {
          Re.preventDefault(), re();
        }
      })
    }), e[48] = re, e[49] = Te) : Te = e[49];
    let Ce;
    e[50] !== h || e[51] !== b ? (Ce = dv("div", {
      className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1avjwpx glass-zofaqt glass-ozwoqe",
      children: dv(g7b, {
        scope: "all",
        service: h,
        tasks: b
      })
    }), e[50] = h, e[51] = b, e[52] = Ce) : Ce = e[52];
    let De;
    return e[53] !== Te || e[54] !== Ce ? (De = YU("div", {
      className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-h8yej3 glass-1iyjqo2 glass-1odjw0f",
      children: [Te, Ce]
    }), e[53] = Te, e[54] = Ce, e[55] = De) : De = e[55], De;
  }
  if (A) {
    let Te;
    e[56] !== g ? (Te = g.getAvailableDefaultModels(), e[56] = g, e[57] = Te) : Te = e[57];
    let Ce;
    e[58] !== g ? (Ce = g.fixupModelConfigForCurrentFlag(g.getModelConfig("composer")), e[58] = g, e[59] = Ce) : Ce = e[59];
    let De;
    e[60] !== g ? (De = g.getModelPickerDisplayConfiguration(), e[60] = g, e[61] = De) : De = e[61];
    const Re = W?.id ?? "new",
      Me = A.kind === "new" ? A.prefill : void 0;
    let Fe;
    e[62] !== f || e[63] !== W ? (Fe = W ? Je => f.writeText(JSON.stringify(Je, null, 2)) : void 0, e[62] = f, e[63] = W, e[64] = Fe) : Fe = e[64];
    let we;
    e[65] !== p || e[66] !== X || e[67] !== W || e[68] !== A.kind || e[69] !== A.task || e[70] !== h ? (we = A.kind === "edit" && W ? async () => {
      if (!(await h.deleteTask(W.id, A.task.revision))) throw new Error("Could not delete task");
      p.trackEvent("scheduled_tasks.deleted", {
        taskId: W.id,
        enabled: W.enabled,
        hadRuns: W.runs.length > 0
      }), X();
    } : void 0, e[65] = p, e[66] = X, e[67] = W, e[68] = A.kind, e[69] = A.task, e[70] = h, e[71] = we) : we = e[71];
    let $e;
    e[72] !== W || e[73] !== _ ? ($e = W ? Je => {
      (async () => (await $8e(_)) && Y({
        source: "duplicate"
      }, Je))();
    } : void 0, e[72] = W, e[73] = _, e[74] = $e) : $e = e[74];
    let Le;
    e[75] !== W || e[76] !== h ? (Le = W ? async () => {
      if (!(await h.runNow(W.id))) throw new Error("The task is already running or scheduled execution is disabled");
    } : void 0, e[75] = W, e[76] = h, e[77] = Le) : Le = e[77];
    let qe;
    e[78] !== p || e[79] !== X || e[80] !== A.createContext || e[81] !== A.kind || e[82] !== A.task || e[83] !== h ? (qe = async (Je, it) => {
      if (A.kind === "edit") {
        const rt = await h.updateTask(A.task.id, {
          ...Je,
          expectedRevision: A.task.revision
        });
        p.trackEvent("scheduled_tasks.updated", {
          taskId: rt.id,
          ...p7b(rt, it.scheduleMode)
        }), rt.enabled !== A.task.enabled && p.trackEvent("scheduled_tasks.enabled_changed", {
          taskId: rt.id,
          enabled: rt.enabled
        }), P({
          kind: "edit",
          task: rt
        });
      } else {
        const rt = await h.createTask(Je);
        p.trackEvent("scheduled_tasks.created", {
          taskId: rt.id,
          source: A.createContext.source,
          starterId: A.createContext.source === "starter" ? A.createContext.starterId : void 0,
          ...p7b(rt, it.scheduleMode)
        }), X("created");
      }
    }, e[78] = p, e[79] = X, e[80] = A.createContext, e[81] = A.kind, e[82] = A.task, e[83] = h, e[84] = qe) : qe = e[84];
    let Ue;
    e[85] !== X || e[86] !== W || e[87] !== K || e[88] !== M || e[89] !== oe || e[90] !== Te || e[91] !== Ce || e[92] !== De || e[93] !== Re || e[94] !== Me || e[95] !== Fe || e[96] !== we || e[97] !== $e || e[98] !== Le || e[99] !== qe ? (Ue = dv(q5I, {
      activeTab: M,
      availableModels: Te,
      defaultModelConfig: Ce,
      deleteDisabled: K,
      modelPickerDisplayConfiguration: De,
      prefill: Me,
      task: W,
      onCancel: oe,
      onDiscardChanges: X,
      onCopyJson: Fe,
      onDelete: we,
      onDuplicate: $e,
      onRunNow: Le,
      runNowDisabled: K,
      onTabChange: N,
      onSave: qe
    }, Re), e[85] = X, e[86] = W, e[87] = K, e[88] = M, e[89] = oe, e[90] = Te, e[91] = Ce, e[92] = De, e[93] = Re, e[94] = Me, e[95] = Fe, e[96] = we, e[97] = $e, e[98] = Le, e[99] = qe, e[100] = Ue) : Ue = e[100];
    let Pe;
    e[101] !== W || e[102] !== M || e[103] !== h ? (Pe = W && M === "runs" ? dv(g7b, {
      scope: "task",
      service: h,
      tasks: [W]
    }) : null, e[101] = W, e[102] = M, e[103] = h, e[104] = Pe) : Pe = e[104];
    let Oe;
    return e[105] !== Ue || e[106] !== Pe ? (Oe = dv("div", {
      className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-h8yej3 glass-1iyjqo2 glass-1odjw0f",
      children: YU("div", {
        className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-78zum5 glass-dt5ytf glass-1jlwbde glass-1avjwpx glass-zofaqt glass-ozwoqe",
        children: [Ue, Pe]
      })
    }), e[105] = Ue, e[106] = Pe, e[107] = Oe) : Oe = e[107], Oe;
  }
  let pe;
  e[108] === Symbol.for("react.memo_cache_sentinel") ? (pe = dv(UTn, {
    description: "Scheduled tasks run on this machine while Cursor is open",
    title: "Scheduled Tasks"
  }), e[108] = pe) : pe = e[108];
  let me;
  e[109] !== te || e[110] !== k.histogram || e[111] !== k.windows || e[112] !== b.length ? (me = dv(ZOI, {
    histogram: k.histogram,
    isSummaryLoading: !1,
    onOpenRunHistory: te,
    totalAutomations: b.length,
    totalAutomationsLoading: !1,
    windows: k.windows
  }), e[109] = te, e[110] = k.histogram, e[111] = k.windows, e[112] = b.length, e[113] = me) : me = e[113];
  let fe;
  e[114] === Symbol.for("react.memo_cache_sentinel") ? (fe = dv("h2", {
    id: "local-tasks-heading",
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
    children: dv(Jt, {
      as: "span",
      color: "primary",
      size: "lg",
      weight: "medium",
      children: "Your Tasks"
    })
  }), e[114] = fe) : fe = e[114];
  let be;
  e[115] === Symbol.for("react.memo_cache_sentinel") ? (be = YU("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1oot3zn",
    children: [fe, dv(Fn, {
      onClick: () => Y({
        source: "header"
      }),
      size: "lg",
      type: "button",
      variant: "secondary",
      leadingIcon: "add",
      children: "Create Task"
    })]
  }), e[115] = be) : be = e[115];
  let ge;
  e[116] !== p || e[117] !== a || e[118] !== h || e[119] !== b ? (ge = YU("section", {
    "aria-labelledby": "local-tasks-heading",
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-1v259wf",
    children: [be, b.length === 0 ? dv("div", {
      className: "glass-1t8xvyj glass-1jkygx glass-usxwy5 glass-1o7kk3e glass-4b2ntj",
      children: dv(Jt, {
        color: "tertiary",
        size: "md",
        children: "No scheduled tasks yet"
      })
    }) : dv("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1oot3zn",
      children: b.map(Te => dv(uFI, {
        task: Te,
        service: h,
        onDelete: async () => {
          if (!(await h.deleteTask(Te.id, Te.revision))) throw new Error("Could not delete task");
          p.trackEvent("scheduled_tasks.deleted", {
            taskId: Te.id,
            enabled: Te.enabled,
            hadRuns: Te.runs.length > 0
          });
        },
        onEdit: () => {
          N("details"), P({
            kind: "edit",
            task: Te
          }), a?.(Te.id);
        }
      }, Te.id))
    })]
  }), e[116] = p, e[117] = a, e[118] = h, e[119] = b, e[120] = ge) : ge = e[120];
  let _e;
  e[121] === Symbol.for("react.memo_cache_sentinel") ? (_e = YU("div", {
    className: "glass-78zum5 glass-dt5ytf glass-11twubx",
    children: [dv("h2", {
      id: "local-task-templates-heading",
      className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b",
      children: dv(Jt, {
        as: "span",
        color: "primary",
        size: "lg",
        weight: "medium",
        children: "Templates"
      })
    }), dv(Jt, {
      color: "secondary",
      size: "md",
      children: "Start with a ready-made scheduled task"
    })]
  }), e[121] = _e) : _e = e[121];
  let Ee;
  e[122] === Symbol.for("react.memo_cache_sentinel") ? (Ee = YU("section", {
    "aria-labelledby": "local-task-templates-heading",
    className: "glass-78zum5 glass-dt5ytf glass-1oot3zn glass-1v259wf",
    children: [_e, dv("div", {
      className: "glass-rvj5dj glass-nby9oq glass-xhsi6u glass-1jlwbde",
      children: K5I.map(Te => dv(cFI, {
        starter: Te,
        onSelect: () => Y({
          source: "starter",
          starterId: Te.id
        }, Te)
      }, Te.id))
    })]
  }), e[122] = Ee) : Ee = e[122];
  let ye;
  return e[123] !== me || e[124] !== ge ? (ye = dv("div", {
    className: "glass-78zum5 glass-dt5ytf glass-2lwn1j glass-h8yej3 glass-1iyjqo2 glass-1odjw0f",
    children: YU("div", {
      className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-78zum5 glass-dt5ytf glass-1avjwpx glass-zofaqt glass-ozwoqe glass-1m87ff3",
      children: [pe, YU("div", {
        className: "glass-78zum5 glass-dt5ytf",
        children: [me, ge, Ee]
      })]
    })
  }), e[123] = me, e[124] = ge, e[125] = ye) : ye = e[125], ye;
}
E(), aI(), Rs(), Nc();
import { c as siu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsGate as hFI, useAutomationsRuntime as pFI } from "./workbench.anysphere-ui-automations.js";
import { applyDefaultAutomationScopeToDraft as mFI, getDefaultWorkflowData as v7b } from "./workbench.anysphere-ui-automations.js";
import { useCallback as fFI, useEffect as _7b, useMemo as RJs, useRef as gFI, useSyncExternalStore as vFI } from "./react-runtime/react/esm-index-production.js";
E(), E();
var _FI = {
  [BPe.UNSPECIFIED]: "unspecified",
  [BPe.UI]: "ui",
  [BPe.DEPLOY]: "deploy",
  [BPe.ANY]: "any"
};
function bFI(t) {
  return _FI[t] ?? "unrecognized";
}
function b7b(t, e) {
  const n = E6I(t.scope),
    i = t.workflow;
  return {
    access: "full",
    automationId: t.automationId,
    name: t.name,
    enabled: t.enabled,
    ownerName: e.ownerName,
    description: t.description ?? "",
    createdAtSeconds: Number(t.createdAt),
    ...(t.updatedAt !== 0n ? {
      updatedAtSeconds: Number(t.updatedAt)
    } : {}),
    ownerUserId: e.ownerUserId,
    ...(e.teamId !== void 0 ? {
      teamId: e.teamId
    } : {}),
    ...(t.serviceAccountId !== void 0 ? {
      serviceAccountId: t.serviceAccountId
    } : {}),
    scope: n,
    managedBy: bFI(t.managedBy),
    ...(t.managedType !== void 0 ? {
      managedType: t.managedType
    } : {}),
    ...(t.deployKey !== void 0 ? {
      deployKey: t.deployKey
    } : {}),
    ...(t.deployLastAppliedAt !== void 0 ? {
      deployLastAppliedAtSeconds: Number(t.deployLastAppliedAt)
    } : {}),
    ...(t.deployLastApplyError !== void 0 ? {
      deployLastApplyError: t.deployLastApplyError
    } : {}),
    ...(t.hidden !== void 0 ? {
      hidden: t.hidden
    } : {}),
    ...(t.templateId !== void 0 ? {
      templateId: t.templateId
    } : {}),
    triggerKinds: (i?.triggers ?? []).map(g6I),
    actionKinds: (i?.actions ?? []).map(_6I),
    ...(i !== void 0 ? {
      workflow: pZi(i, {
        name: t.name,
        ...(t.description !== void 0 ? {
          description: t.description
        } : {}),
        ...(t.templateId !== void 0 ? {
          templateId: t.templateId
        } : {}),
        scope: n
      })
    } : {})
  };
}
function _Zi(t) {
  if (t.workflow !== void 0) return b7b(t.workflow, {
    ownerUserId: t.userId,
    ownerName: t.ownerName,
    ...(t.teamId !== void 0 ? {
      teamId: t.teamId
    } : {})
  });
}
function yFI(t) {
  return {
    access: "restricted",
    automationId: t.automationId,
    name: t.name,
    enabled: t.enabled,
    ownerName: t.ownerName
  };
}
function SFI(t) {
  switch (t) {
    case "team":
    case "team_editable":
    case "team_editable_user":
    case "team_visible":
      return !0;
    case "private":
      return !1;
    default:
      return t;
  }
}
function oiu(t) {
  return Znu(t);
}
function y7b(t) {
  const e = _Zi(t);
  if (e === void 0) throw new Error("Automation is missing");
  return e;
}
function S7b(t) {
  return mZi(t);
}
function kFI(t, e) {
  const n = t ?? "private";
  return e === void 0 && SFI(n) ? "private" : n;
}
function k7b(t) {
  const {
    name: e
  } = t;
  return e !== void 0 && e !== "" ? e : "Untitled Agent";
}
async function w7b({
  workflowDraft: t,
  options: e,
  teamId: n,
  createMutation: i,
  toast: r
}) {
  const s = kFI(t.scope, n),
    o = oiu(s),
    a = S7b(t),
    l = await i.mutateAsync({
      name: k7b(t),
      description: t.description,
      templateId: t.templateId,
      workflow: a,
      scope: o,
      enabled: e?.enabled,
      ...(n !== void 0 ? {
        teamId: n
      } : {}),
      ...(e?.creationSource !== void 0 ? {
        creationSource: Jnu(e.creationSource)
      } : {})
    }),
    c = y7b(l);
  return e?.suppressSuccessToast !== !0 && r.success("Agent created successfully"), c;
}
async function wFI({
  agentId: t,
  workflowDraft: e,
  teamId: n,
  updateMutation: i,
  toast: r
}) {
  const s = oiu(e.scope ?? "private"),
    o = S7b(e);
  await i.mutateAsync({
    automationId: t,
    name: e.name,
    description: e.description,
    workflow: o,
    scope: s
  }), r.success("Agent saved successfully");
}
async function CFI({
  agentId: t,
  deleteMutation: e,
  toast: n
}) {
  await e.mutateAsync(t), n.success("Agent deleted successfully");
}
async function TFI({
  agentId: t,
  enabled: e,
  updateMutation: n
}) {
  await n.mutateAsync({
    automationId: t,
    enabled: e
  });
}
async function EFI({
  agentId: t,
  metadata: e,
  updateMetadataMutation: n,
  toast: i,
  options: r
}) {
  const {
      name: s,
      description: o,
      scope: a
    } = e,
    l = a === void 0 ? void 0 : oiu(a);
  await n.mutateAsync({
    automationId: t,
    ...(s !== void 0 ? {
      name: s
    } : {}),
    ...(o !== void 0 ? {
      description: o
    } : {}),
    ...(l !== void 0 ? {
      scope: l
    } : {})
  }), r?.silent !== !0 && i.success("Agent saved successfully");
}
async function IFI({
  agentId: t,
  managedBy: e,
  deployKey: n,
  updateManagedByMutation: i,
  toast: r
}) {
  await i.mutateAsync({
    automationId: t,
    managedBy: B6I(e),
    ...(n !== void 0 ? {
      deployKey: n
    } : {})
  }), r.success(e === "deploy" ? "Automation is now managed in code" : "Automation is now managed in the dashboard");
}
E(), lp(), Rt(), Sn(), OE(), Ss(), Rs(), Nc();
import { AutomationsCompactSearchInput as xFI, StatCard as PJs, StickyToolbar as AFI } from "./workbench.anysphere-ui-automations.js";
import { RunHistoryTable as RFI, RunsFilterDropdown as PFI } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as MFI } from "./workbench.anysphere-ui-automations.js";
import { useCallback as nHn, useMemo as iHn, useState as C7b } from "./react-runtime/react/esm-index-production.js";
E();
import { c as DFI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as NFI, useEffectEvent as LFI, useRef as OFI } from "./react-runtime/react/esm-index-production.js";