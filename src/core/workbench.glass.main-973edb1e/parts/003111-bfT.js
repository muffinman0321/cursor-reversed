function bfT(t) {
  const e = SXe(7),
    {
      snapshot: n
    } = t;
  if (n.aggregates.length === 0) {
    let a;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = Qg(_xc, {
      title: "No git operations yet"
    }), e[0] = a) : a = e[0], a;
  }
  let i;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "glass--default-marker glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-ehausa glass-9f619 glass-uve7l6 glass-17v7654 glass-1rgtt3y glass-1lfpczk glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-kllzjf glass-1mgdw5j glass-1kx8vu glass-ninqof glass-1hmns74 glass-1y3wzot glass-65nclm glass-17lbwiy glass-y80zi5 glass-bc6hcl glass-jbqb8w glass-1n5bzlp"
  }, e[1] = i) : i = e[1];
  let r;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = x7("div", {
    ...i,
    "data-diff-meter-row": !0,
    children: [Qg(Jt, {
      color: "secondary",
      rootStyle: oQ.rowName,
      size: "md",
      children: "Operation"
    }), Qg(Jt, {
      color: "secondary",
      rootStyle: oQ.metric,
      size: "md",
      children: "Count"
    }), Qg(Jt, {
      color: "secondary",
      rootStyle: oQ.metric,
      size: "md",
      children: "Live"
    }), Qg(Jt, {
      color: "secondary",
      rootStyle: oQ.metric,
      size: "md",
      children: "Avg"
    }), Qg(Jt, {
      color: "secondary",
      rootStyle: oQ.metric,
      size: "md",
      children: "Max"
    }), Qg(Jt, {
      color: "secondary",
      rootStyle: oQ.metric,
      size: "md",
      children: "Err"
    })]
  }), e[2] = r) : r = e[2];
  let s;
  e[3] !== n.aggregates ? (s = n.aggregates.map(yfT), e[3] = n.aggregates, e[4] = s) : s = e[4];
  let o;
  return e[5] !== s ? (o = x7("div", {
    className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-si6jve glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-f1vpex glass-zvx7k4",
    children: [r, s]
  }), e[5] = s, e[6] = o) : o = e[6], o;
}
function yfT(t) {
  return Qg(_fT, {
    aggregate: t
  }, t.op);
}
function SfT(t) {
  const e = [`Status: ${t.status}`, `Started: ${Z$i(t.startedAt)}`];
  t.durationMs !== void 0 && e.push(`Duration: ${YMt(t.durationMs)}`), t.caller !== void 0 && e.push(`Caller: ${t.caller}`), e.push("", "Request:", t.args ?? "(no parameters captured)");
  const n = t.errorMessage ?? t.errorName;
  return n !== void 0 && e.push("", "Error:", n), e.join(`
`);
}
function kfT(t) {
  const e = SXe(35),
    {
      op: n,
      now: i,
      inWorkspace: r,
      onShowDetail: s
    } = t,
    o = $L_[n.status];
  let a;
  e[0] !== i || e[1] !== n.durationMs || e[2] !== n.startedAt || e[3] !== n.status ? (a = n.status === "ongoing" ? YMt(Math.max(0, i - n.startedAt)) : YMt(n.durationMs), e[0] = i, e[1] = n.durationMs, e[2] = n.startedAt, e[3] = n.status, e[4] = a) : a = e[4];
  const l = a,
    c = n.status === "error";
  let u;
  e[5] !== o.label || e[6] !== o.variant ? (u = Qg(EB, {
    pill: !0,
    size: "sm",
    variant: o.variant,
    children: o.label
  }), e[5] = o.label, e[6] = o.variant, e[7] = u) : u = e[7];
  let d;
  e[8] !== r ? (d = r ? Qg(Cs, {
    content: "From this workspace",
    placement: "top",
    children: Qg("span", {
      className: "glass-2lah0s glass-nythym glass-1gc0yls glass-1xgkolo glass-19887o6 glass-1qlrwul glass-99hwvi glass-1308mtq",
      "aria-label": "From this workspace"
    })
  }) : null, e[8] = r, e[9] = d) : d = e[9];
  let h;
  e[10] !== n.op ? (h = Qg(Jt, {
    color: "primary",
    rootStyle: oQ.rowName,
    size: "lg",
    truncate: !0,
    variant: "code",
    children: n.op
  }), e[10] = n.op, e[11] = h) : h = e[11];
  let p;
  e[12] !== n.errorName ? (p = n.errorName ? Qg(Jt, {
    color: "red",
    rootStyle: oQ.rowError,
    size: "sm",
    truncate: !0,
    children: n.errorName
  }) : null, e[12] = n.errorName, e[13] = p) : p = e[13];
  let f;
  e[14] !== n.startedAt ? (f = Z$i(n.startedAt), e[14] = n.startedAt, e[15] = f) : f = e[15];
  let g;
  e[16] !== f ? (g = Qg(Jt, {
    color: "tertiary",
    numeric: !0,
    size: "sm",
    children: f
  }), e[16] = f, e[17] = g) : g = e[17];
  const _ = c ? "red" : "secondary";
  let b;
  e[18] !== l || e[19] !== _ ? (b = Qg(Jt, {
    color: _,
    numeric: !0,
    rootStyle: oQ.duration,
    size: "lg",
    children: l
  }), e[18] = l, e[19] = _, e[20] = b) : b = e[20];
  let y;
  e[21] !== u || e[22] !== d || e[23] !== h || e[24] !== p || e[25] !== g || e[26] !== b ? (y = x7(BL_, {
    children: [u, d, h, p, g, b]
  }), e[21] = u, e[22] = d, e[23] = h, e[24] = p, e[25] = g, e[26] = b, e[27] = y) : y = e[27];
  const S = y;
  let k;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    className: "glass--default-marker glass-1n2onr6 glass-78zum5 glass-6s0dn4 glass-ehausa glass-9f619 glass-uve7l6 glass-17v7654 glass-1rgtt3y glass-1lfpczk glass-1njmyyh glass-y7i79c glass-1talola glass-famn59 glass-jbqb8w glass-qjnua1 glass-kllzjf glass-1mgdw5j glass-1kx8vu glass-ninqof glass-1hmns74 glass-1y3wzot glass-65nclm glass-17lbwiy glass-y80zi5 glass-bc6hcl glass-jyslct glass-h8yej3 glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-jb2p0i glass-1qlqyl8 glass-1t35e8 glass-1pd3egz glass-15bjb6t glass-1heor9g glass-1ejq31n glass-11pwa6s glass-1sy0etr glass-1b16gh4 glass-1b4hy2t glass-1ws9gjp glass-1tnzt7h glass-1pjslub glass-18o3ruo glass-dpxx8g glass-1ypdohk"
  }, e[28] = k) : k = e[28];
  let w;
  e[29] !== s || e[30] !== n ? (w = () => s(n), e[29] = s, e[30] = n, e[31] = w) : w = e[31];
  let T;
  return e[32] !== S || e[33] !== w ? (T = Qg("button", {
    ...k,
    "data-clickable": !0,
    "data-diff-meter-row": !0,
    onClick: w,
    type: "button",
    children: S
  }), e[32] = S, e[33] = w, e[34] = T) : T = e[34], T;
}
function wfT(t) {
  const e = SXe(31),
    {
      snapshot: n,
      now: i,
      workspaceId: r,
      onlyThisWorkspace: s,
      onChangeOnlyThisWorkspace: o,
      onShowDetail: a
    } = t;
  if (n.recentOps.length === 0) {
    let P;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (P = Qg(_xc, {
      title: "No requests yet"
    }), e[0] = P) : P = e[0], P;
  }
  let l;
  e[1] !== r ? (l = P => P.workspaceId === r, e[1] = r, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== c || e[4] !== n.recentOps ? (u = n.recentOps.filter(c), e[3] = c, e[4] = n.recentOps, e[5] = u) : u = e[5];
  const d = u.length;
  let h;
  e[6] !== c || e[7] !== s || e[8] !== n.recentOps ? (h = s ? n.recentOps.filter(c) : n.recentOps, e[6] = c, e[7] = s, e[8] = n.recentOps, e[9] = h) : h = e[9];
  const p = h;
  let f;
  e[10] !== o ? (f = P => {
    P === "all" ? o(!1) : P === "workspace" && o(!0);
  }, e[10] = o, e[11] = f) : f = e[11];
  const g = f,
    _ = s ? "workspace" : "all",
    b = String(n.recentOps.length);
  let y;
  e[12] !== b ? (y = Qg(lC.Item, {
    secondaryLabel: b,
    value: "all",
    children: "All"
  }), e[12] = b, e[13] = y) : y = e[13];
  const S = String(d);
  let k;
  e[14] !== S ? (k = Qg(lC.Item, {
    secondaryLabel: S,
    value: "workspace",
    children: "This workspace"
  }), e[14] = S, e[15] = k) : k = e[15];
  let w;
  e[16] !== y || e[17] !== k ? (w = x7(lC.List, {
    "aria-label": "Request workspace filter",
    children: [y, k]
  }), e[16] = y, e[17] = k, e[18] = w) : w = e[18];
  let T;
  e[19] !== g || e[20] !== w || e[21] !== _ ? (T = Qg("div", {
    className: "glass-78zum5 glass-137clkk glass-1qaq26d",
    children: Qg(lC.Root, {
      onValueChange: g,
      size: "md",
      value: _,
      children: w
    })
  }), e[19] = g, e[20] = w, e[21] = _, e[22] = T) : T = e[22];
  let I;
  e[23] !== c || e[24] !== i || e[25] !== a || e[26] !== p ? (I = p.length === 0 ? Qg(_xc, {
    title: "No requests from this workspace"
  }) : Qg("div", {
    className: "glass-78zum5 glass-dt5ytf glass-9f619 glass-si6jve glass-f6zju3 glass-g31tg3 glass-cnij5n glass-43mhey glass-1vb4fzf glass-14gibnr glass-1u51yxl glass-10a2chs glass-f1vpex glass-zvx7k4",
    children: p.map(P => Qg(kfT, {
      inWorkspace: c(P),
      now: i,
      onShowDetail: a,
      op: P
    }, P.id))
  }), e[23] = c, e[24] = i, e[25] = a, e[26] = p, e[27] = I) : I = e[27];
  let A;
  return e[28] !== T || e[29] !== I ? (A = x7(BL_, {
    children: [T, I]
  }), e[28] = T, e[29] = I, e[30] = A) : A = e[30], A;
}
function CfT(t) {
  const e = SXe(58),
    {
      onClose: n,
      workspaceId: i
    } = t,
    r = vxc(),
    s = dfT(),
    o = r.builtAt,
    a = s.builtAt,
    {
      alert: l
    } = XGe();
  let c;
  e[0] !== l ? (c = ue => {
    l({
      title: ue.op,
      description: Qg("pre", {
        style: GL_,
        children: SfT(ue)
      }),
      regretAction: {
        label: "Close"
      }
    });
  }, e[0] = l, e[1] = c) : c = e[1];
  const u = c,
    [d, h] = xBn("overview"),
    [p, f] = xBn(!1),
    [g, _] = xBn(void 0),
    [b, y] = xBn(""),
    S = hfT(null),
    [k, w] = xBn(null),
    [T, I] = xBn(!1);
  let A;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (A = ue => {
    ue.preventDefault();
    const pe = S.current?.parentElement;
    if (!pe) return;
    const me = pe.ownerDocument,
      fe = me.defaultView;
    if (!fe) return;
    I(!0), me.body.style.cursor = "row-resize", me.body.style.userSelect = "none";
    const be = _e => {
        const Ee = pe.getBoundingClientRect();
        w(pfT(Ee.bottom - _e.clientY, Ee.height));
      },
      ge = () => {
        me.removeEventListener("mousemove", be), me.removeEventListener("mouseup", ge), fe.removeEventListener("blur", ge), me.body.style.cursor = "", me.body.style.userSelect = "", I(!1);
      };
    me.addEventListener("mousemove", be), me.addEventListener("mouseup", ge), fe.addEventListener("blur", ge);
  }, e[2] = A) : A = e[2];
  const P = A,
    M = T || void 0;
  let N;
  e[3] !== k ? (N = k === null ? void 0 : {
    height: k
  }, e[3] = k, e[4] = N) : N = e[4];
  let O;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (O = () => w(null), e[5] = O) : O = e[5];
  let U;
  e[6] !== k ? (U = Math.round(k ?? 0), e[6] = k, e[7] = U) : U = e[7];
  let j;
  e[8] !== T || e[9] !== U ? (j = Qg(mYe, {
    isResizing: T,
    label: "Resize diff meter",
    onDoubleClick: O,
    onMouseDown: P,
    position: "top",
    width: U
  }), e[8] = T, e[9] = U, e[10] = j) : j = e[10];
  let $;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? ($ = Qg(Jt, {
    color: "primary",
    size: "lg",
    weight: "medium",
    children: "Diff Meter"
  }), e[11] = $) : $ = e[11];
  let H;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (H = x7("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    children: [$, Qg(Cs, {
      content: "git requests sent to the git extension since app launch",
      placement: "top",
      children: Qg(co, {
        "aria-label": "git requests sent to the git extension since app launch",
        icon: "info",
        size: "sm",
        variant: "ghost"
      })
    })]
  }), e[12] = H) : H = e[12];
  let W;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (W = Qg(lC.Item, {
    value: "overview",
    children: "Overview"
  }), e[13] = W) : W = e[13];
  const z = String(r.aggregates.length);
  let K;
  e[14] !== z ? (K = Qg(lC.Item, {
    secondaryLabel: z,
    value: "ops",
    children: "Processes"
  }), e[14] = z, e[15] = K) : K = e[15];
  const G = String(r.recentOps.length);
  let Y;
  e[16] !== G ? (Y = Qg(lC.Item, {
    secondaryLabel: G,
    value: "recent",
    children: "Requests"
  }), e[16] = G, e[17] = Y) : Y = e[17];
  const Q = String(s.recentRequests.length);
  let X;
  e[18] !== Q ? (X = Qg(lC.Item, {
    secondaryLabel: Q,
    value: "scm",
    children: "Online SCM"
  }), e[18] = Q, e[19] = X) : X = e[19];
  let ee;
  e[20] !== K || e[21] !== Y || e[22] !== X ? (ee = Qg("div", {
    className: "glass-78zum5 glass-1a02dak glass-137clkk",
    children: x7(lC.List, {
      "aria-label": "Diff meter views",
      wrap: !0,
      children: [W, K, Y, X]
    })
  }), e[20] = K, e[21] = Y, e[22] = X, e[23] = ee) : ee = e[23];
  let te;
  e[24] !== n ? (te = Qg(co, {
    "aria-label": "Close diff meter",
    icon: "close",
    onClick: n,
    size: "sm",
    variant: "ghost"
  }), e[24] = n, e[25] = te) : te = e[25];
  let ie;
  e[26] !== ee || e[27] !== te ? (ie = x7("header", {
    className: "glass-78zum5 glass-6s0dn4 glass-1qughib glass-1a02dak glass-pkkfsy glass-4r3nzd glass-2lah0s glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e",
    children: [H, x7("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
      children: [ee, te]
    })]
  }), e[26] = ee, e[27] = te, e[28] = ie) : ie = e[28];
  let re;
  e[29] !== r ? (re = Qg(lC.Panel, {
    value: "overview",
    children: Qg(vfT, {
      snapshot: r
    })
  }), e[29] = r, e[30] = re) : re = e[30];
  let se;
  e[31] !== r ? (se = Qg(lC.Panel, {
    value: "ops",
    children: Qg(bfT, {
      snapshot: r
    })
  }), e[31] = r, e[32] = se) : se = e[32];
  let oe;
  e[33] !== u || e[34] !== o || e[35] !== p || e[36] !== r || e[37] !== i ? (oe = Qg(lC.Panel, {
    value: "recent",
    children: Qg(wfT, {
      now: o,
      onChangeOnlyThisWorkspace: f,
      onlyThisWorkspace: p,
      onShowDetail: u,
      snapshot: r,
      workspaceId: i
    })
  }), e[33] = u, e[34] = o, e[35] = p, e[36] = r, e[37] = i, e[38] = oe) : oe = e[38];
  let le;
  e[39] !== g || e[40] !== a || e[41] !== b || e[42] !== s ? (le = Qg(lC.Panel, {
    value: "scm",
    children: Qg(afT, {
      endpoint: g,
      now: a,
      onEndpointChange: _,
      onSearchQueryChange: y,
      searchQuery: b,
      snapshot: s
    })
  }), e[39] = g, e[40] = a, e[41] = b, e[42] = s, e[43] = le) : le = e[43];
  let ce;
  e[44] !== re || e[45] !== se || e[46] !== oe || e[47] !== le ? (ce = Qg("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-2lwn1j glass-6ikm8r glass-10wlt62",
    children: x7(Uf, {
      maxHeight: "100%",
      rootStyle: oQ.scrollRoot,
      viewportStyle: oQ.scrollViewport,
      children: [re, se, oe, le]
    })
  }), e[44] = re, e[45] = se, e[46] = oe, e[47] = le, e[48] = ce) : ce = e[48];
  let ae;
  e[49] !== ie || e[50] !== ce || e[51] !== j || e[52] !== d ? (ae = x7(lC.Root, {
    onValueChange: h,
    size: "md",
    value: d,
    children: [j, ie, ce]
  }), e[49] = ie, e[50] = ce, e[51] = j, e[52] = d, e[53] = ae) : ae = e[53];
  let de;
  return e[54] !== ae || e[55] !== M || e[56] !== N ? (de = Qg("section", {
    className: "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-2lah0s glass-3vf6rs glass-2lwn1j glass-9f619 glass-178xt8z glass-13fuv20 glass-2kampu glass-1ys0zz1 glass-6ikm8r glass-10wlt62",
    "aria-label": "Git diff meter",
    "data-component": "diff-meter-panel",
    "data-resizing": M,
    ref: S,
    style: N,
    children: ae
  }), e[54] = ae, e[55] = M, e[56] = N, e[57] = de) : de = e[57], de;
}
function UL_() {
  const t = SXe(5),
    e = vxc().enabled,
    n = _7("diffMeterPanelOpen") ?? !1,
    {
      workspace: i
    } = _f(),
    r = ji(i, Vu);
  let s;
  t[0] !== r ? (s = () => {
    gg(r, "diffMeterPanelOpen", !1);
  }, t[0] = r, t[1] = s) : s = t[1];
  const o = s;
  if (!e || !n) return null;
  let a;
  return t[2] !== o || t[3] !== i.workspaceIdentifier.id ? (a = Qg(CfT, {
    onClose: o,
    workspaceId: i.workspaceIdentifier.id
  }), t[2] = o, t[3] = i.workspaceIdentifier.id, t[4] = a) : a = t[4], a;
}
var bxc,
  jL_,
  $L_,
  oQ,
  J$i,
  HL_,
  yxc,
  WL_,
  GL_,
  qL_ = L({
    "diff-meter-panel.react.js"() {
      "use strict";

      E(), Rt(), wu(), uee(), Yn(), fu(), fYe(), Xg(), PL_(), ufT(), FL_(), bxc = 140, jL_ = 120, $L_ = {
        ongoing: {
          variant: "warn",
          label: "running"
        },
        success: {
          variant: "success",
          label: "ok"
        },
        error: {
          variant: "danger",
          label: "error"
        }
      }, oQ = {
        scrollRoot: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          $$css: !0
        },
        scrollViewport: {
          kLKAdn: "glass-exx8yu",
          kwRFfy: "glass-t1q3vd",
          kGO01o: "glass-usxwy5",
          kZCmMZ: "glass-8fiw5y",
          $$css: !0
        },
        chartPeak: {
          keTefX: "glass-vc5jky",
          $$css: !0
        },
        rowName: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        rowError: {
          kmuXW: "glass-s83m0k",
          k7Eaqz: "glass-euugli",
          ks0D6T: "glass-1f0l55g",
          $$css: !0
        },
        metric: {
          kmuXW: "glass-2lah0s",
          kzqmXN: "glass-1useyqa",
          k9WMMc: "glass-1hr2gdg",
          $$css: !0
        },
        duration: {
          kmuXW: "glass-2lah0s",
          k7Eaqz: "glass-9hgts1",
          k9WMMc: "glass-1hr2gdg",
          $$css: !0
        }
      }, J$i = [{
        key: "inFlight",
        label: "In-flight",
        color: "var(--cursor-text-cyan-primary)"
      }, {
        key: "running",
        label: "Git procs",
        color: "var(--cursor-text-purple-primary)"
      }], HL_ = 132, yxc = 10, WL_ = 6, GL_ = {
        margin: 0,
        maxHeight: 320,
        overflow: "auto",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        fontFamily: "var(--monospace-font-family, monospace)",
        fontSize: 12,
        lineHeight: 1.5
      };
    }
  });
function Sxc(t) {
  return t.initialFilterScope && (t.allowAllChangesScope !== !1 || t.initialFilterScope !== "allChanges") ? t.initialFilterScope : t.preferredFilterScope && (t.allowAllChangesScope !== !1 || t.preferredFilterScope !== "allChanges") ? t.preferredFilterScope : t.isCloudAgent ? t.hasUncommittedChanges ? "uncommitted" : "branch" : "uncommitted";
}
function TfT(t) {
  return t.shouldUseCloudCachedDiff;
}
var zL_ = L({
  "diff-tab-filter-scope.js"() {
    "use strict";

    E(), tPt();
  }
});
import { c as EfT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Oht, jsxs as Y8s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function IfT(t) {
  const e = EfT(32),
    {
      commits: n,
      selection: i,
      onCommitCheckedChange: r,
      onSelectAll: s,
      onOpenChange: o
    } = t;
  if (n.length === 0) return null;
  let a;
  e[0] !== n || e[1] !== i ? (a = rtn({
    commits: n,
    selection: i
  }), e[0] = n, e[1] = i, e[2] = a) : a = e[2];
  const l = a;
  let c;
  e[3] !== n || e[4] !== i ? (c = puC({
    commits: n,
    selection: i
  }), e[3] = n, e[4] = i, e[5] = c) : c = e[5];
  const u = c,
    d = i.kind === "allCommits";
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = [kxc.trigger, {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }], e[6] = h) : h = e[6];
  let p;
  e[7] !== u ? (p = Oht("span", {
    className: "glass-13hu3r4 glass-2rdo7 glass-4b2ntj glass-1xsmkvn",
    children: u
  }), e[7] = u, e[8] = p) : p = e[8];
  let f;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (f = Oht($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "chevron-down",
    rootStyle: kxc.triggerIcon,
    size: 10
  }), e[9] = f) : f = e[9];
  let g;
  e[10] !== p ? (g = Oht(mn.Trigger, {
    children: Y8s(Fn, {
      align: "left",
      "data-commit-range-trigger": "",
      frame: "content",
      rootStyle: h,
      variant: "text",
      children: [p, f]
    })
  }), e[10] = p, e[11] = g) : g = e[11];
  let _;
  e[12] !== s ? (_ = T => {
    T && s();
  }, e[12] = s, e[13] = _) : _ = e[13];
  let b;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (b = Oht("span", {
    className: "glass-3nfvp2 glass-1pha0wt glass-11twubx glass-euugli glass-h8yej3",
    children: Oht("span", {
      className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
      children: "All"
    })
  }), e[14] = b) : b = e[14];
  let y;
  e[15] !== d || e[16] !== _ ? (y = Oht(mn.CheckboxItem, {
    checked: d,
    closeOnSelect: !1,
    onChange: _,
    children: b
  }), e[15] = d, e[16] = _, e[17] = y) : y = e[17];
  let S;
  if (e[18] !== n || e[19] !== r || e[20] !== l) {
    let T;
    e[22] !== r || e[23] !== l ? (T = (I, A) => {
      const P = l !== void 0 && A >= l.startIndex && A <= l.endIndex,
        M = I.title || I.sha;
      return Oht(mn.CheckboxItem, {
        checked: P,
        closeOnSelect: !1,
        onChange: N => {
          r({
            commitSha: I.sha,
            checked: N
          });
        },
        tooltip: M,
        children: Y8s("span", {
          className: "glass-3nfvp2 glass-1pha0wt glass-11twubx glass-euugli glass-h8yej3",
          children: [Oht("span", {
            className: "glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-b3r6kr glass-lyipyv glass-uxw1ft",
            children: M
          }), Oht("span", {
            className: "glass-2lah0s glass-4b2ntj glass-2rdo7",
            children: I.sha.slice(0, 7)
          })]
        })
      }, I.sha);
    }, e[22] = r, e[23] = l, e[24] = T) : T = e[24], S = n.map(T), e[18] = n, e[19] = r, e[20] = l, e[21] = S;
  } else S = e[21];
  let k;
  e[25] !== S || e[26] !== y ? (k = Y8s(mn.Content, {
    "aria-label": "Commit range",
    maxHeight: VL_,
    minWidth: 320,
    children: [y, S]
  }), e[25] = S, e[26] = y, e[27] = k) : k = e[27];
  let w;
  return e[28] !== o || e[29] !== k || e[30] !== g ? (w = Y8s(mn, {
    onOpenChange: o,
    children: [g, k]
  }), e[28] = o, e[29] = k, e[30] = g, e[31] = w) : w = e[31], w;
}
var kxc,
  VL_,
  xfT = L({
    "committed-range-menu.react.js"() {
      "use strict";

      E(), Rt(), Rdc(), kxc = {
        trigger: {
          kZKoxP: "glass-t7dq6l",
          kAzted: "glass-2lwn1j",
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-1ja60sm",
          kb6lSQ: "glass-vu1jfw",
          k63SB2: "glass-20ajya",
          kOIVth: "glass-xhr3t",
          $$css: !0
        },
        triggerIcon: {
          kMwMTN: "glass-1lbmi28 glass-lvehku",
          $$css: !0
        }
      }, VL_ = 350;
    }
  });
import { c as AfT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as XMt, jsxs as wxc, Fragment as RfT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function KL_(t, e) {
  return t === "lastTurn" && e === !0 ? "Current Turn" : XL_[t];
}
function PfT(t) {
  return t.scope === "branch" && t.isAllCommitsSelection ? t.branchCommitCount ?? t.fileCount : t.fileCount;
}
function YL_(t) {
  const e = KL_(t.scope, t.isLastTurnGenerating);
  if (t.showSummaryFileCount === !1) return `${e} Changes`;
  const n = PfT({
    scope: t.scope,
    fileCount: t.fileCount,
    isAllCommitsSelection: t.isAllCommitsSelection,
    branchCommitCount: t.branchCommitCount
  });
  return n === 0 ? t.scope === "allChanges" ? "No Changes" : t.scope === "branch" && t.isAllCommitsSelection ? t.hasEnumeratedBranchCommits === !1 ? "Loading Commits" : "No Commits" : t.scope === "branch" && !t.isAllCommitsSelection ? "No committed changes" : `No ${e} Changes` : t.scope === "branch" && t.isAllCommitsSelection ? `${n} ${n === 1 ? "Commit" : "Commits"}` : t.scope === "allChanges" ? `${n} ${n === 1 ? "Change" : "Changes"}` : `${n} ${e} ${n === 1 ? "Change" : "Changes"}`;
}
function MfT(t, e) {
  return t === "allChanges" ? "All Changes" : t === "branch" ? "Branch Commits" : KL_(t, e);
}
function DfT(t, e) {
  const n = e?.[t];
  if (!(n === void 0 || n <= 0)) return n;
}
function NfT(t) {
  const e = AfT(41),
    {
      filterScope: n,
      fileCount: i,
      isAllCommitsSelection: r,
      onFilterScopeChange: s,
      committedRangeMenuProps: o,
      scopeCounts: a,
      hasEnumeratedBranchCommits: l,
      showSummaryFileCount: c,
      showLastTurnScope: u,
      isLastTurnGenerating: d,
      disabled: h
    } = t,
    p = c === void 0 ? !0 : c,
    f = u === void 0 ? !0 : u,
    g = d === void 0 ? !1 : d,
    _ = h === void 0 ? !1 : h,
    b = a?.branch;
  let y;
  e[0] !== i || e[1] !== n || e[2] !== l || e[3] !== r || e[4] !== g || e[5] !== p || e[6] !== b ? (y = YL_({
    scope: n,
    fileCount: i,
    isAllCommitsSelection: r,
    branchCommitCount: b,
    hasEnumeratedBranchCommits: l,
    showSummaryFileCount: p,
    isLastTurnGenerating: g
  }), e[0] = i, e[1] = n, e[2] = l, e[3] = r, e[4] = g, e[5] = p, e[6] = b, e[7] = y) : y = e[7];
  const S = y,
    k = !_ && !!s,
    w = !k || void 0,
    T = !k;
  let I;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (I = [Cxc.trigger, {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }], e[8] = I) : I = e[8];
  const A = k ? void 0 : -1;
  let P;
  e[9] !== S ? (P = XMt("span", {
    className: "glass-13hu3r4",
    children: S
  }), e[9] = S, e[10] = P) : P = e[10];
  let M;
  e[11] !== k ? (M = k ? XMt($t, {
    "aria-hidden": !0,
    color: "tertiary",
    name: "chevron-down",
    rootStyle: Cxc.triggerIcon,
    size: 10
  }) : null, e[11] = k, e[12] = M) : M = e[12];
  let N;
  e[13] !== A || e[14] !== P || e[15] !== M || e[16] !== w || e[17] !== T ? (N = wxc(Fn, {
    align: "left",
    "aria-disabled": w,
    "data-filter-scope-trigger": "",
    disabled: T,
    frame: "content",
    rootStyle: I,
    tabIndex: A,
    variant: "text",
    children: [P, M]
  }), e[13] = A, e[14] = P, e[15] = M, e[16] = w, e[17] = T, e[18] = N) : N = e[18];
  const O = N;
  if (!k) return O;
  const U = f ? QL_ : ZL_;
  let j;
  e[19] !== O ? (j = XMt(mn.Trigger, {
    children: O
  }), e[19] = O, e[20] = j) : j = e[20];
  let $;
  if (e[21] !== U || e[22] !== g || e[23] !== a) {
    let G;
    e[25] !== g || e[26] !== a ? (G = Y => {
      const Q = DfT(Y, a);
      return XMt(mn.RadioItem, {
        closeOnSelect: !0,
        indicatorPosition: "leading",
        trailing: Q !== void 0 ? XMt("span", {
          "aria-hidden": !0,
          className: "glass-2lah0s glass-1e4uaio glass-ss6m8b",
          children: Q
        }) : void 0,
        value: Y,
        children: MfT(Y, g)
      }, Y);
    }, e[25] = g, e[26] = a, e[27] = G) : G = e[27], $ = U.map(G), e[21] = U, e[22] = g, e[23] = a, e[24] = $;
  } else $ = e[24];
  let H;
  e[28] !== n || e[29] !== s || e[30] !== $ ? (H = XMt(mn.Content, {
    "aria-label": "Filter scope",
    minWidth: 180,
    children: XMt(mn.RadioGroup, {
      "aria-label": "Filter scope",
      onValueChange: s,
      value: n,
      children: $
    })
  }), e[28] = n, e[29] = s, e[30] = $, e[31] = H) : H = e[31];
  let W;
  e[32] !== j || e[33] !== H ? (W = wxc(mn, {
    children: [j, H]
  }), e[32] = j, e[33] = H, e[34] = W) : W = e[34];
  let z;
  e[35] !== o || e[36] !== n ? (z = n === "branch" && o ? XMt(IfT, {
    ...o
  }) : null, e[35] = o, e[36] = n, e[37] = z) : z = e[37];
  let K;
  return e[38] !== W || e[39] !== z ? (K = wxc(RfT, {
    children: [W, z]
  }), e[38] = W, e[39] = z, e[40] = K) : K = e[40], K;
}
var Cxc,
  XL_,
  QL_,
  ZL_,
  LfT = L({
    "branch-diff-scope-controls.react.js"() {
      "use strict";

      E(), Rt(), xfT(), Cxc = {
        trigger: {
          kZKoxP: "glass-t7dq6l",
          kAzted: "glass-2lwn1j",
          kGuDYH: "glass-11wthnw",
          kLWn49: "glass-1ja60sm",
          kb6lSQ: "glass-vu1jfw",
          k63SB2: "glass-20ajya",
          kOIVth: "glass-xhr3t",
          kSiTet: "glass-1hc1fzr glass-1fzehxr",
          $$css: !0
        },
        triggerIcon: {
          kMwMTN: "glass-1lbmi28 glass-1kijvlv",
          $$css: !0
        }
      }, XL_ = {
        lastTurn: "Last Turn",
        uncommitted: "Uncommitted",
        allChanges: "All",
        unstaged: "Unstaged",
        staged: "Staged",
        branch: "Branch"
      }, QL_ = ["lastTurn", "uncommitted", "unstaged", "staged", "branch"], ZL_ = ["uncommitted", "unstaged", "staged", "branch"];
    }
  });
import { c as OfT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as JL_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Txc(t) {
  const e = OfT(14),
    {
      appearance: n,
      containerStyle: i,
      disabled: r,
      dropdownAriaLabel: s,
      dropdownLeadingIcon: o,
      dropdownTooltip: a,
      mainTooltip: l,
      onClick: c,
      children: u
    } = t,
    d = n === void 0 ? "accent" : n,
    h = r === void 0 ? !1 : r;
  let p;
  e[0] !== d ? (p = d === "secondary" ? {
    variant: "secondary"
  } : {
    tone: d,
    variant: "primary"
  }, e[0] = d, e[1] = p) : p = e[1];
  const f = p;
  let g;
  e[2] !== s ? (g = s === void 0 ? void 0 : {
    "aria-label": s
  }, e[2] = s, e[3] = g) : g = e[3];
  let _;
  return e[4] !== u || e[5] !== i || e[6] !== h || e[7] !== o || e[8] !== a || e[9] !== l || e[10] !== c || e[11] !== g || e[12] !== f ? (_ = JL_(yki, {
    ...f,
    containerStyle: i,
    disabled: h,
    dropdownLeadingIcon: o,
    dropdownTooltip: a,
    dropdownTriggerProps: g,
    mainTooltip: l,
    onClick: c,
    renderDropdownTrigger: FfT,
    size: "md",
    children: u
  }), e[4] = u, e[5] = i, e[6] = h, e[7] = o, e[8] = a, e[9] = l, e[10] = c, e[11] = g, e[12] = f, e[13] = _) : _ = e[13], _;
}
function FfT(t) {
  return JL_(mn.Trigger, {
    children: t
  });
}
var eO_ = L({
  "diff-tab-split-button-menu-trigger.react.js"() {
    "use strict";

    E(), Rt();
  }
});
import { c as BfT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Fht, jsxs as Exc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function tO_(t) {
  const e = BfT(45),
    {
      ctaMenuOpen: n,
      disabled: i,
      hasDraftSupport: r,
      isLoading: s,
      onCtaMenuOpenChange: o,
      onCreatePr: a,
      secondary: l,
      editorPanelAnalytics: c
    } = t,
    u = i === void 0 ? !1 : i,
    d = s === void 0 ? !1 : s,
    h = l === void 0 ? !1 : l,
    p = Op(eHl);
  let f;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    key: Uh.DIFF_TAB_CREATE_PR_PREFERENCE,
    defaultValue: "auto"
  }, e[0] = f) : f = e[0];
  const [g, _] = bN(f);
  let b;
  e: {
    if (!r) {
      b = void 0;
      break e;
    }
    if (g === "draft") {
      b = !0;
      break e;
    }
    if (g === "ready") {
      b = !1;
      break e;
    }
    b = !0;
  }
  const y = b;
  let S;
  e: {
    if (!r) {
      S = "Create PR";
      break e;
    }
    if (g === "draft") {
      S = "Create Draft PR";
      break e;
    }
    if (g === "ready") {
      S = "Create PR";
      break e;
    }
    S = "Create Draft PR";
  }
  const k = S;
  let w;
  e[1] !== u || e[2] !== c || e[3] !== y || e[4] !== r || e[5] !== d || e[6] !== a ? (w = () => {
    if (!(u || d)) {
      if (wN(c, {
        controlGroup: "primary_action",
        actionSource: "split_main",
        action: r && y === !0 ? "create_draft_pr" : "create_pr",
        githubActionType: "createPr"
      }), !r) {
        a(void 0);
        return;
      }
      a({
        draft: y === !0
      });
    }
  }, e[1] = u, e[2] = c, e[3] = y, e[4] = r, e[5] = d, e[6] = a, e[7] = w) : w = e[7];
  const T = w;
  let I;
  e[8] !== c || e[9] !== _ ? (I = te => {
    if (te === "ready") {
      wN(c, {
        controlGroup: "split_action",
        actionSource: "menu_item",
        action: "create_ready_pr",
        githubActionType: "createPr"
      }), _("ready");
      return;
    }
    wN(c, {
      controlGroup: "split_action",
      actionSource: "menu_item",
      action: "create_draft_pr",
      githubActionType: "createPr"
    }), _("draft");
  }, e[8] = c, e[9] = _, e[10] = I) : I = e[10];
  const A = I;
  let P;
  e[11] !== c || e[12] !== r || e[13] !== o ? (P = te => {
    te && r && TBn(c, {
      menuKind: "primary_action_split",
      availableActionCount: 2
    }), o?.(te);
  }, e[11] = c, e[12] = r, e[13] = o, e[14] = P) : P = e[14];
  const M = P;
  let N;
  e[15] !== h ? (N = h ? {
    variant: "secondary"
  } : {
    tone: "monochrome",
    variant: "primary"
  }, e[15] = h, e[16] = N) : N = e[16];
  const O = N,
    U = h ? "secondary" : "monochrome",
    j = u || d;
  let $;
  e[17] !== d ? ($ = d ? Exc("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    children: [Fht(Ig, {
      indeterminate: !0,
      size: "xs",
      variant: "ring"
    }), "Creating PR..."]
  }) : null, e[17] = d, e[18] = $) : $ = e[18];
  const H = $,
    W = d ? "Creating PR..." : k,
    z = y === !0 ? "draft" : "ready";
  if (!r) {
    const te = H ?? k;
    let ie;
    return e[19] !== O || e[20] !== T || e[21] !== j || e[22] !== te ? (ie = Fht("span", {
      className: "glass-3nfvp2",
      children: Fht(Fn, {
        ...O,
        disabled: j,
        onClick: T,
        size: "md",
        children: te
      })
    }), e[19] = O, e[20] = T, e[21] = j, e[22] = te, e[23] = ie) : ie = e[23], ie;
  }
  let K;
  e[24] !== p ? (K = Fht(to, {
    shortcut: p,
    title: "Open Changes Menu"
  }), e[24] = p, e[25] = K) : K = e[25];
  let G;
  e[26] !== T || e[27] !== j || e[28] !== U || e[29] !== W || e[30] !== K ? (G = Fht(Txc, {
    appearance: U,
    disabled: j,
    dropdownAriaLabel: "New PR Options",
    dropdownTooltip: K,
    onClick: T,
    children: W
  }), e[26] = T, e[27] = j, e[28] = U, e[29] = W, e[30] = K, e[31] = G) : G = e[31];
  let Y, Q;
  e[32] !== j ? (Y = Fht(mn.RadioItem, {
    closeOnSelect: !0,
    disabled: j,
    value: "ready",
    children: "Create PR"
  }), Q = Fht(mn.RadioItem, {
    closeOnSelect: !0,
    disabled: j,
    value: "draft",
    children: "Create Draft PR"
  }), e[32] = j, e[33] = Y, e[34] = Q) : (Y = e[33], Q = e[34]);
  let X;
  e[35] !== A || e[36] !== z || e[37] !== Y || e[38] !== Q ? (X = Fht(mn.Content, {
    "aria-label": "New PR Options",
    maxWidth: kI,
    minWidth: GM,
    children: Exc(mn.RadioGroup, {
      "aria-label": "New PR Options",
      onValueChange: A,
      value: z,
      children: [Y, Q]
    })
  }), e[35] = A, e[36] = z, e[37] = Y, e[38] = Q, e[39] = X) : X = e[39];
  let ee;
  return e[40] !== n || e[41] !== M || e[42] !== G || e[43] !== X ? (ee = Fht("span", {
    className: "glass-3nfvp2",
    children: Exc(mn, {
      closeOnSelect: !0,
      onOpenChange: M,
      open: n,
      children: [G, X]
    })
  }), e[40] = n, e[41] = M, e[42] = G, e[43] = X, e[44] = ee) : ee = e[44], ee;
}
var UfT = L({
  "create-pr-split-button.react.js"() {
    "use strict";

    E(), Rt(), Xx(), F_(), Bm(), HF(), Uk(), L7e(), eO_();
  }
});
import { c as jfT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as $fT } from "./react-runtime/react/esm-index-production.js";
function HfT(t) {
  const e = jfT(9);
  let n;
  e[0] !== t ? (n = VuC(t), e[0] = t, e[1] = n) : n = e[1];
  let i;
  e[2] !== n ? (i = {
    key: n,
    defaultValue: "auto"
  }, e[2] = n, e[3] = i) : i = e[3];
  const [r, s] = bN(i),
    [o, a] = $fT("auto");
  let l;
  return e[4] !== t.mergeMethodPick || e[5] !== r || e[6] !== s || e[7] !== o ? (l = t.mergeMethodPick === "stack" ? [o, a] : [r, s], e[4] = t.mergeMethodPick, e[5] = r, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var WfT = L({
  "use-merge-method-choice.react.js"() {
    "use strict";

    E(), HF(), ltn();
  }
});
import { useState as GfT } from "./react-runtime/react/esm-index-production.js";
function qfT(t) {
  const {
      isPrActionLoading: e,
      setLoadingButtonPresentation: n
    } = t,
    [i, r] = GfT(e);
  i !== e && (r(e), e || n(null));
}
var zfT = L({
  "use-reset-github-action-loading-presentation.react.js"() {
    "use strict";

    E();
  }
});
import { c as RBn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as nO_, useMemo as VfT, useState as iO_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as Xv, jsxs as A7, Fragment as X8s } from "./react-runtime/react/esm-jsx-runtime-production.js";