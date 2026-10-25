function y7e(t) {
  const e = SUi(116),
    {
      onSelectTarget: n,
      project: i,
      targetOverride: r,
      indent: s,
      icon: o,
      isSelected: a,
      highlightQuery: l,
      leftAccessory: c,
      checkboxChecked: u,
      onSelectOverride: d,
      showCheckmark: h,
      titleMeta: p,
      ignoreSearch: f,
      instanceView: g,
      hideLocationHost: _,
      hasSiblings: b,
      folderTitle: y,
      worktreeSubmenuView: S,
      subtitle: k,
      rightAccessory: w,
      onRemoveRecent: T,
      alreadyAdded: I,
      closeOnSelect: A,
      disabled: P,
      tooltip: M,
      wideLeftSection: N,
      searchValue: O
    } = t,
    U = s === void 0 ? !1 : s,
    j = a === void 0 ? !1 : a,
    $ = h === void 0 ? !0 : h,
    H = f === void 0 ? !1 : f,
    W = g === void 0 ? !1 : g,
    z = _ === void 0 ? !1 : _,
    K = b === void 0 ? !1 : b,
    G = y === void 0 ? "path" : y,
    Y = S === void 0 ? !1 : S,
    Q = I === void 0 ? !1 : I,
    X = P === void 0 ? !1 : P,
    ee = N === void 0 ? !1 : N,
    te = o1e(),
    ie = Qe(tg),
    re = PAt(),
    se = pUi();
  let oe;
  e[0] !== X || e[1] !== d || e[2] !== n || e[3] !== i || e[4] !== r ? (oe = () => {
    if (X) return;
    if (d) {
      d();
      return;
    }
    const Tn = r ?? mN(i);
    n(Tn);
  }, e[0] = X, e[1] = d, e[2] = n, e[3] = i, e[4] = r, e[5] = oe) : oe = e[5];
  const le = oe;
  let ce;
  e[6] !== se || e[7] !== i || e[8] !== re ? (ce = XCs(i, re, se), e[6] = se, e[7] = i, e[8] = re, e[9] = ce) : ce = e[9];
  const ae = ce;
  let de;
  e[10] !== i.remoteAuthority ? (de = c_(i.remoteAuthority), e[10] = i.remoteAuthority, e[11] = de) : de = e[11];
  const ue = de;
  let pe;
  e[12] !== i ? (pe = hVe(i), e[12] = i, e[13] = pe) : pe = e[13];
  const me = pe;
  let fe, be, ge;
  if (e[14] !== ae || e[15] !== G || e[16] !== K || e[17] !== W || e[18] !== me || e[19] !== ue || e[20] !== i || e[21] !== Y) {
    const Tn = QHg(i);
    ge = VBl({
      worktreeRootPath: Tn,
      fallbackName: i.name
    }), fe = !W && !me && !Eh(i.workspaceIdentifier) && ae !== void 0 ? G : "path";
    e: {
      if (W) {
        if (Y) {
          if (me) {
            be = ge;
            break e;
          }
          be = VBl({
            worktreeRootPath: Tn ?? i.worktreePath,
            fallbackName: i.name
          });
          break e;
        }
        if (me) {
          be = ge;
          break e;
        }
        if (ue.type === "local" && !K) {
          let en;
          e[25] === Symbol.for("react.memo_cache_sentinel") ? (en = UX(), e[25] = en) : en = e[25], be = en;
          break e;
        }
        if (ae) {
          be = ae;
          break e;
        }
        be = i.name;
        break e;
      }
      if (me) {
        const en = dut(i);
        be = XHg({
          repoDisplayName: en.type === "repo" ? xye(en) : void 0,
          workspaceNameFromPath: YHg(Tn),
          fallbackName: i.name
        });
        break e;
      }
      if (Eh(i.workspaceIdentifier)) {
        let en;
        e[26] !== i.workspaceIdentifier ? (en = RF(i.workspaceIdentifier), e[26] = i.workspaceIdentifier, e[27] = en) : en = e[27], be = en;
        break e;
      }
      if (ae) {
        be = fe === "name" ? i.name : ae;
        break e;
      }
      be = i.name;
    }
    e[14] = ae, e[15] = G, e[16] = K, e[17] = W, e[18] = me, e[19] = ue, e[20] = i, e[21] = Y, e[22] = fe, e[23] = be, e[24] = ge;
  } else fe = e[22], be = e[23], ge = e[24];
  const _e = be;
  let Ee;
  e: {
    if (z) {
      Ee = void 0;
      break e;
    }
    if (ue.type === "remote-ssh" || ue.type === "remote-wsl") {
      Ee = ue.host;
      break e;
    }
    if (W && ue.type === "dev-container") {
      Ee = ue.name;
      break e;
    }
    Ee = void 0;
  }
  const Te = k ?? Ee;
  let Ce;
  e[28] !== W || e[29] !== me || e[30] !== i.worktreePath || e[31] !== p || e[32] !== ge || e[33] !== Y ? (Ce = p ?? (Y ? void 0 : !W && me ? Ow("span", {
    className: "glass-19aaqeu glass-y5h43f",
    children: ge
  }) : i.worktreePath ? Ow("span", {
    className: "glass-19aaqeu glass-y5h43f",
    children: "Worktree"
  }) : void 0), e[28] = W, e[29] = me, e[30] = i.worktreePath, e[31] = p, e[32] = ge, e[33] = Y, e[34] = Ce) : Ce = e[34];
  const De = Ce,
    Re = ZCs(i) ? "fork" : o;
  let Me;
  e[35] !== Re ? (Me = Ow($t, {
    name: Re
  }), e[35] = Re, e[36] = Me) : Me = e[36];
  const Fe = Me,
    we = te === "search" && u !== void 0,
    $e = vu_();
  let Le;
  e[37] !== Fe || e[38] !== c || e[39] !== we || e[40] !== ee ? (Le = we || c === void 0 ? Fe : ee ? Zdt("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-ehausa",
    children: [c, Fe]
  }) : Zdt(ibc, {
    children: [c, Fe]
  }), e[37] = Fe, e[38] = c, e[39] = we, e[40] = ee, e[41] = Le) : Le = e[41];
  const qe = Le;
  let Ue;
  e[42] !== ae || e[43] !== Y ? (Ue = Y && ae ? Ow(to, {
    title: Ow(Lu_, {
      displayPath: ae,
      variant: "worktree"
    })
  }) : void 0, e[42] = ae, e[43] = Y, e[44] = Ue) : Ue = e[44];
  const Pe = Ue;
  let Oe;
  e[45] !== ae || e[46] !== W || e[47] !== Y ? (Oe = !Y && W && ae ? Ow(to, {
    title: Ow(Lu_, {
      displayPath: ae,
      variant: "instance"
    })
  }) : void 0, e[45] = ae, e[46] = W, e[47] = Y, e[48] = Oe) : Oe = e[48];
  const Je = Oe;
  let it;
  if (e[49] !== i.workspaceIdentifier || e[50] !== ie) {
    e: {
      if (!Eh(i.workspaceIdentifier)) {
        let wn;
        e[52] === Symbol.for("react.memo_cache_sentinel") ? (wn = [], e[52] = wn) : wn = e[52], it = wn;
        break e;
      }
      const Tn = ie.getMetadata(i.workspaceIdentifier);
      if (!Tn?.paths || Tn.paths.length === 0) {
        let wn;
        e[53] === Symbol.for("react.memo_cache_sentinel") ? (wn = [], e[53] = wn) : wn = e[53], it = wn;
        break e;
      }
      const In = new Set(),
        en = [];
      for (const wn of Tn.paths) {
        const fn = wn.displayPath ?? wn.uri.toString();
        !fn || In.has(fn) || (In.add(fn), en.push(fn));
      }
      it = en;
    }
    e[49] = i.workspaceIdentifier, e[50] = ie, e[51] = it;
  } else it = e[51];
  const rt = it;
  let Ke;
  e[54] !== _e || e[55] !== W || e[56] !== ue || e[57] !== rt || e[58] !== i ? (Ke = !W && Eh(i.workspaceIdentifier) && rt.length > 0 ? Ow(to, {
    subtitle: ue.type === "remote-ssh" ? ue.host : void 0,
    title: _e,
    children: Ow("div", {
      className: "glass-78zum5 glass-dt5ytf glass-137clkk glass-1om1abp glass-euugli glass-193iq5w",
      children: rt.map(uLC)
    })
  }) : void 0, e[54] = _e, e[55] = W, e[56] = ue, e[57] = rt, e[58] = i, e[59] = Ke) : Ke = e[59];
  const nt = Ke;
  let ze;
  e[60] !== _e || e[61] !== W || e[62] !== ue ? (ze = !W && ue.type === "remote-ssh" ? Ow(to, {
    subtitle: ue.host,
    title: _e
  }) : void 0, e[60] = _e, e[61] = W, e[62] = ue, e[63] = ze) : ze = e[63];
  const ct = ze;
  let ht;
  e[64] !== ae || e[65] !== ue || e[66] !== fe ? (ht = fe !== "path" ? Ow(to, {
    subtitle: ue.type === "remote-ssh" ? ue.host : void 0,
    title: ae
  }) : void 0, e[64] = ae, e[65] = ue, e[66] = fe, e[67] = ht) : ht = e[67];
  const lt = M ?? Pe ?? Je ?? nt ?? ht ?? ct;
  let He;
  lt !== void 0 && (lt === Pe || lt === nt) ? He = "wide" : Je !== void 0 && lt === Je && (He = "medium");
  const Ne = $ && j;
  let tt;
  e[68] !== _e || e[69] !== j || e[70] !== T ? (tt = T !== void 0 && !j ? Ow(c4s, {
    ariaLabel: `Remove ${_e} from recents`,
    onRemove: T
  }) : void 0, e[68] = _e, e[69] = j, e[70] = T, e[71] = tt) : tt = e[71];
  const ot = tt,
    gt = w !== void 0 || ot !== void 0 || Ne;
  let pt;
  e[72] !== gt || e[73] !== ot || e[74] !== w || e[75] !== Ne ? (pt = gt ? Zdt("span", {
    className: "glass-3nfvp2 glass-6s0dn4 glass-11twubx",
    children: [w, ot, Ne ? Ow($t, {
      name: "check"
    }) : null]
  }) : void 0, e[72] = gt, e[73] = ot, e[74] = w, e[75] = Ne, e[76] = pt) : pt = e[76];
  const mt = pt;
  let bt;
  e[77] !== u || e[78] !== $e || e[79] !== mt || e[80] !== we ? (bt = we ? _u_({
    checked: u,
    rootBoundTicks: $e,
    trailing: mt
  }) : mt, e[77] = u, e[78] = $e, e[79] = mt, e[80] = we, e[81] = bt) : bt = e[81];
  const It = bt;
  let Et;
  e[82] !== i || e[83] !== O ? (Et = O ?? a4s(i), e[82] = i, e[83] = O, e[84] = Et) : Et = e[84];
  const Tt = !we && ee && M4n.wideLeading,
    Gt = U && c !== void 0 && !ee && M4n.indentedLeading;
  let jt;
  e[85] !== Tt || e[86] !== Gt ? (jt = [Tt, Gt], e[85] = Tt, e[86] = Gt, e[87] = jt) : jt = e[87];
  let Ft;
  e[88] === Symbol.for("react.memo_cache_sentinel") ? (Ft = {
    "glass--default-marker": "glass--default-marker",
    $$css: !0
  }, e[88] = Ft) : Ft = e[88];
  const Wt = Pe !== void 0 || nt !== void 0 || ct !== void 0 ? 0 : lt !== void 0 ? kjt : void 0;
  let nn;
  e[89] !== _e || e[90] !== De || e[91] !== l || e[92] !== W || e[93] !== i || e[94] !== fe ? (nn = W ? Zdt(VNC, {
    children: [WAt(_e, l, `${i.id}-title`), De ? Ow("span", {
      className: "glass-3nfvp2 glass-1pha0wt glass-7cu23a",
      children: De
    }) : null]
  }) : fe === "truncated-path" ? Zdt("span", {
    className: "glass-3nfvp2 glass-1pha0wt glass-euugli glass-193iq5w",
    children: [Ow(zwt, {
      shrinkToContent: !0,
      text: _e
    }), De ? Ow("span", {
      className: "glass-3nfvp2 glass-1pha0wt glass-7cu23a",
      children: De
    }) : null]
  }) : Zdt(ibc, {
    children: [WAt(_e, l, `${i.id}-title`), De ? Ow("span", {
      className: "glass-3nfvp2 glass-1pha0wt glass-7cu23a",
      children: De
    }) : null]
  }), e[89] = _e, e[90] = De, e[91] = l, e[92] = W, e[93] = i, e[94] = fe, e[95] = nn) : nn = e[95];
  let tn;
  e[96] !== Te || e[97] !== nn ? (tn = Ow(Cl.TextItem, {
    inline: !0,
    subtitle: Te,
    title: nn
  }), e[96] = Te, e[97] = nn, e[98] = tn) : tn = e[98];
  let gn;
  return e[99] !== Q || e[100] !== A || e[101] !== X || e[102] !== _e || e[103] !== le || e[104] !== H || e[105] !== U || e[106] !== qe || e[107] !== lt || e[108] !== He || e[109] !== It || e[110] !== Et || e[111] !== jt || e[112] !== Wt || e[113] !== tn || e[114] !== ee ? (gn = Ow(bC, {
    alreadyAdded: Q,
    closeOnSelect: A,
    disabled: X,
    ignoreSearch: H,
    indent: U,
    label: _e,
    leading: qe,
    value: Et,
    leadingStyle: jt,
    onSelect: le,
    rootStyle: Ft,
    trailing: It,
    tooltip: lt,
    tooltipSurface: He,
    tooltipOpenDelay: Wt,
    wideLeftSection: ee,
    children: tn
  }), e[99] = Q, e[100] = A, e[101] = X, e[102] = _e, e[103] = le, e[104] = H, e[105] = U, e[106] = qe, e[107] = lt, e[108] = He, e[109] = It, e[110] = Et, e[111] = jt, e[112] = Wt, e[113] = tn, e[114] = ee, e[115] = gn) : gn = e[115], gn;
}
function uLC(t) {
  return Ow("div", {
    className: "glass-78zum5 glass-euugli glass-193iq5w glass-19aaqeu glass-1wm8ruf glass-spwq11 glass-14s4slr glass-1hx0egp",
    "data-testid": "workspace-tooltip-folder",
    children: Ow(zwt, {
      shrinkToContent: !0,
      text: t
    })
  }, t);
}
var M4n,
  Jdt = L({
    "project-selector-menu-items.react.js"() {
      "use strict";

      E(), Rt(), nf(), Sd(), n7(), O_(), i1(), Bh(), $X(), Yn(), MAt(), zPt(), qG(), UE(), VKe(), mm(), KNC(), BX(), SL(), n4s(), b7e(), Htn(), Jme(), u4s(), s3e(), bT(), Gtn(), R4n(), yUi(), M4n = {
        wideLeading: {
          kzqmXN: "glass-14atkfc",
          kjj79g: "glass-1nhvcw1",
          $$css: !0
        },
        indentedLeading: {
          kVAEAm: "glass-1n2onr6",
          $$css: !0
        },
        disconnectedWorkerText: {
          kMwMTN: "glass-4b2ntj",
          $$css: !0
        }
      };
    }
  });
import { c as dLC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Ou_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function hLC(t) {
  return t.type === "workspace" && c_(t.project.remoteAuthority).type === "local" && !hVe(t.project) && !Awl(t.project);
}
function pLC(t) {
  const e = dLC(12),
    {
      allSiblings: n,
      selectedTarget: i,
      onSelectTarget: r,
      requirePrivateWorkers: s
    } = t;
  if (s) return null;
  let o, a, l;
  if (e[0] !== n || e[1] !== r || e[2] !== i) {
    l = Symbol.for("react.early_return_sentinel");
    e: {
      const u = n.filter(hLC);
      if (!(i !== void 0 && ru(i) && c_(i.remoteAuthority).type === "local" && i.glassWorktreeMode !== "fresh") || u.length <= 1) {
        l = null;
        break e;
      }
      o = WF;
      let h;
      e[6] !== r || e[7] !== i ? (h = p => Ou_(y7e, {
        hasSiblings: !0,
        icon: $Nn(p.project),
        ignoreSearch: !0,
        instanceView: !0,
        isSelected: wOi(p.project, i),
        onSelectTarget: r,
        project: p.project
      }, p.project.id), e[6] = r, e[7] = i, e[8] = h) : h = e[8], a = u.map(h);
    }
    e[0] = n, e[1] = r, e[2] = i, e[3] = o, e[4] = a, e[5] = l;
  } else o = e[3], a = e[4], l = e[5];
  if (l !== Symbol.for("react.early_return_sentinel")) return l;
  let c;
  return e[9] !== o || e[10] !== a ? (c = Ou_(o, {
    children: a
  }), e[9] = o, e[10] = a, e[11] = c) : c = e[11], c;
}
var mLC = L({
  "project-selector-local-menu-options.react.js"() {
    "use strict";

    E(), O_(), UE(), mm(), Jme(), Jdt(), bT();
  }
});
function kUi(t) {
  return t !== void 0 && !ru(t) && t.usePrivateWorker !== !0;
}
function fLC(t, e) {
  return t !== void 0 && e !== void 0 && cut(t, e);
}
function Fu_(t) {
  return t !== void 0 && ru(t) && t.glassWorktreeMode === void 0 && BAt(t.remoteAuthority);
}
function gLC(t) {
  return t.filter(e => e.type === "workspace" && BAt(e.project.remoteAuthority));
}
function vLC(t) {
  const {
    selectedTarget: e,
    remoteWorkspaceSiblings: n
  } = t;
  return e === void 0 || !Fu_(e) ? !1 : n.every(i => !cut(e, mN(i.project)));
}
function _LC(t, e) {
  return t !== void 0 && ru(t) && t.glassWorktreeMode === void 0 && c_(t.remoteAuthority).type === "local" && (e === void 0 || !cut(t, e));
}
function Bu_(t) {
  const {
    prime: e,
    primarySiblings: n,
    selectedTarget: i
  } = t;
  if (Vie(i)) return i;
  if (p7(i)) return mN(jNn);
  if (e !== void 0 && c_(e.remoteAuthority).type === "local") return LBl(e);
  for (const r of n) if (r.type === "workspace" && c_(r.project.remoteAuthority).type === "local") return mN(r.project);
}
function bLC(t) {
  const {
    selectedTarget: e,
    selectedRepoUrls: n
  } = t;
  if (!(e !== void 0 && ru(e) && c_(e.remoteAuthority).type === "local")) return n.length === 1 ? n[0] : void 0;
}
function Uu_(t) {
  return t.find(e => e.type === "cloud")?.template;
}
function ju_(t) {
  const {
    primarySiblings: e,
    multiRepoCloudTarget: n,
    requirePrivateWorkers: i,
    selectedTarget: r
  } = t;
  if (i) return;
  if (QJt(r)) return r;
  if (n !== void 0) return n;
  const s = Uu_(e);
  if (s !== void 0) return r !== void 0 && kUi(r) ? r : WBl(s);
}
function yLC(t, e) {
  const n = e.trim().toLowerCase();
  return n.length === 0 ? t : t.filter(i => {
    const r = jCs(i).fullLabel,
      s = `${i.repoOwner}/${i.repoName}`;
    return r.toLowerCase().includes(n) || s.toLowerCase().includes(n);
  });
}
var wUi = L({
  "project-selector-redesign-utils.js"() {
    "use strict";

    E(), qG(), UE(), mm(), BX(), SL(), Iye(), bT();
  }
});
import { c as SLC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as KYe, jsxs as $u_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kLC(t) {
  const e = SLC(24),
    {
      noDivider: n,
      onConnectSsh: i,
      onConnectWsl: r
    } = t,
    s = n === void 0 ? !1 : n;
  if (i === void 0 && r === void 0) return null;
  if (i !== void 0 && r !== void 0) {
    let p;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = KYe(I4n, {
      label: "Connect...",
      leading: KYe($t, {
        name: "plus"
      }),
      children: "Connect..."
    }), e[0] = p) : p = e[0];
    let f;
    e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = KYe($t, {
      name: "terminal-rectangle"
    }), e[1] = f) : f = e[1];
    let g;
    e[2] !== i ? (g = KYe(bC, {
      leading: f,
      onSelect: () => i(),
      children: "SSH"
    }), e[2] = i, e[3] = g) : g = e[3];
    let _;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = KYe($t, {
      name: "server"
    }), e[4] = _) : _ = e[4];
    let b;
    e[5] !== r ? (b = KYe(bC, {
      leading: _,
      onSelect: r,
      children: "WSL"
    }), e[5] = r, e[6] = b) : b = e[6];
    let y;
    e[7] !== g || e[8] !== b ? (y = $u_(Cl.SubMenu, {
      placement: "right-start",
      trigger: "hover",
      children: [p, $u_(x4n, {
        "aria-label": "Connect",
        maxWidth: kI,
        minWidth: GM,
        size: "md",
        surfaceStyle: Hu_.instanceSubmenuSurface,
        children: [g, b]
      })]
    }), e[7] = g, e[8] = b, e[9] = y) : y = e[9];
    let S;
    return e[10] !== s || e[11] !== y ? (S = KYe(WF, {
      noDivider: s,
      children: y
    }), e[10] = s, e[11] = y, e[12] = S) : S = e[12], S;
  }
  const o = i ?? r,
    a = i !== void 0 ? "Connect via SSH" : "Connect via WSL",
    l = i !== void 0 ? "terminal-rectangle" : "plus";
  let c;
  e[13] !== l ? (c = KYe($t, {
    name: l
  }), e[13] = l, e[14] = c) : c = e[14];
  let u;
  e[15] !== o ? (u = () => o?.(), e[15] = o, e[16] = u) : u = e[16];
  let d;
  e[17] !== a || e[18] !== c || e[19] !== u ? (d = KYe(bC, {
    ignoreSearch: !0,
    leading: c,
    onSelect: u,
    children: a
  }), e[17] = a, e[18] = c, e[19] = u, e[20] = d) : d = e[20];
  let h;
  return e[21] !== s || e[22] !== d ? (h = KYe(WF, {
    noDivider: s,
    children: d
  }), e[21] = s, e[22] = d, e[23] = h) : h = e[23], h;
}
var Hu_,
  wLC = L({
    "project-selector-connect-footer.react.js"() {
      "use strict";

      E(), Rt(), Xx(), Jme(), Hu_ = {
        instanceSubmenuSurface: {
          kaIpWk: "glass-1m7fhj7",
          $$css: !0
        }
      };
    }
  });
import { c as CLC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rbc } from "./react-runtime/react/esm-index-production.js";
import { jsx as a1e, jsxs as l3e, Fragment as D4n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TLC(t) {
  const e = CLC(136),
    {
      children: n,
      cloudProjects: i,
      requirePrivateWorkers: r,
      myMachines: s,
      onConnectSsh: o,
      onConnectWsl: a,
      onRemoveRecentPrivateWorker: l,
      onSelectTarget: c,
      pinRepoUrl: u,
      poolRepos: d,
      repoLessPools: h,
      poolReposLoadError: p,
      poolReposLoading: f,
      remoteWorkspaceRows: g,
      selectedRemoteWorkspaceRow: _,
      selectedRepoUrls: b,
      selectedTarget: y
    } = t,
    S = r === void 0 ? !1 : r;
  let k;
  e[0] !== h ? (k = h === void 0 ? [] : h, e[0] = h, e[1] = k) : k = e[1];
  const w = k;
  let T;
  e[2] !== b ? (T = b === void 0 ? [] : b, e[2] = b, e[3] = T) : T = e[3];
  const I = T,
    A = Qe(Vu),
    [P, M] = rbc(""),
    [N, O] = rbc(VPt),
    [U, j] = rbc(VPt);
  let $;
  e[4] !== s || e[5] !== P ? ($ = yLC(s, P), e[4] = s, e[5] = P, e[6] = $) : $ = e[6];
  const H = $;
  let W;
  e[7] !== P ? (W = P.trim(), e[7] = P, e[8] = W) : W = e[8];
  const z = W.length > 0,
    K = S || z;
  let G;
  e[9] !== d || e[10] !== w || e[11] !== I ? (G = lu_({
    poolRepos: d,
    repoLessPools: w,
    selectedRepoUrls: I
  }), e[9] = d, e[10] = w, e[11] = I, e[12] = G) : G = e[12];
  const Y = G;
  let Q;
  e[13] !== Y || e[14] !== K ? (Q = K ? [] : uu_(Y.filter(FLC)), e[13] = Y, e[14] = K, e[15] = Q) : Q = e[15];
  const X = Q;
  let ee;
  e[16] !== H || e[17] !== I || e[18] !== K ? (ee = K ? [] : H.filter(Ue => xNC({
    repoUrl: Ue.repoUrl,
    repoLabel: `${Ue.repoOwner}/${Ue.repoName}`
  }, I)), e[16] = H, e[17] = I, e[18] = K, e[19] = ee) : ee = e[19];
  const te = ee;
  let ie;
  e[20] !== te ? (ie = new Set(te.map(sbc)), e[20] = te, e[21] = ie) : ie = e[21];
  const re = ie;
  let se;
  e[22] !== H || e[23] !== re || e[24] !== K ? (se = K ? H : H.filter(Ue => !re.has(sbc(Ue))), e[22] = H, e[23] = re, e[24] = K, e[25] = se) : se = e[25];
  const oe = se,
    le = X.length > 0 || te.length > 0;
  let ce;
  e[26] !== le || e[27] !== X || e[28] !== te ? (ce = le ? [...te.map(OLC), ...X.map(LLC)] : [], e[26] = le, e[27] = X, e[28] = te, e[29] = ce) : ce = e[29];
  const ae = ce;
  let de;
  e[30] !== Y || e[31] !== le || e[32] !== K ? (de = K || le ? [] : uu_(Y), e[30] = Y, e[31] = le, e[32] = K, e[33] = de) : de = e[33];
  const ue = de;
  let pe;
  e[34] !== d || e[35] !== P ? (pe = rLC(d, P), e[34] = d, e[35] = P, e[36] = pe) : pe = e[36];
  const me = pe;
  let fe;
  e[37] !== P || e[38] !== w ? (fe = iLC(w, P), e[37] = P, e[38] = w, e[39] = fe) : fe = e[39];
  const be = fe;
  let ge;
  e[40] !== me || e[41] !== I ? (ge = new Set(au_(me, I)), e[40] = me, e[41] = I, e[42] = ge) : ge = e[42];
  const _e = ge;
  let Ee, ye, Te, Ce;
  if (e[43] !== i || e[44] !== H.length || e[45] !== ae || e[46] !== be || e[47] !== me || e[48] !== le || e[49] !== z || e[50] !== N || e[51] !== U || e[52] !== _e || e[53] !== o || e[54] !== a || e[55] !== l || e[56] !== c || e[57] !== u || e[58] !== p || e[59] !== f || e[60] !== P || e[61] !== g || e[62] !== w || e[63] !== _ || e[64] !== I || e[65] !== y || e[66] !== K || e[67] !== A || e[68] !== ue || e[69] !== oe) {
    let Ue;
    e[74] !== _e ? (Ue = en => ({
      key: tf(en.repoUrl),
      title: en.displayName,
      selected: _e.has(en),
      items: en.pools.map(wn => ({
        pool: wn,
        repo: en
      }))
    }), e[74] = _e, e[75] = Ue) : Ue = e[75];
    const Pe = me.map(Ue).filter(NLC),
      Oe = Pe.filter(DLC),
      Je = Pe.filter(MLC),
      it = be.map(PLC),
      rt = K || !le ? [] : it,
      Ke = H.length > 0,
      nt = oe.length > 0,
      ze = Pe.length > 0 || it.length > 0,
      ct = rt.length > 0 || !K && Je.length > 0,
      ht = !K && ue.length > 0,
      xe = !K && ae.length > 0,
      lt = K ? ze : ue.length > 0 || ae.length > 0 || ct,
      He = g.length > 0 || _ != null,
      Ne = f && !He && !Ke && !lt;
    let tt;
    e[76] !== c || e[77] !== A ? (tt = (en, wn) => {
      Ru_(A, {
        repoLabel: en.repoLabel,
        repoUrl: en.repoUrl,
        displayName: en.displayName
      }), c(wn);
    }, e[76] = c, e[77] = A, e[78] = tt) : tt = e[78];
    const ot = tt,
      gt = u ?? I[0];
    let pt;
    e[79] !== w ? (pt = new Set(w.map(RLC)), e[79] = w, e[80] = pt) : pt = e[80];
    const mt = pt;
    let bt;
    e[81] !== i || e[82] !== gt || e[83] !== ot || e[84] !== c || e[85] !== mt || e[86] !== y ? (bt = en => {
      const wn = en.repo;
      return wn === void 0 || mt.has(en.pool.name) ? a1e(p4s, {
        cloudProjects: i,
        icon: "server",
        isRepoLess: !0,
        isSelected: iTs(en.pool.name, y),
        onSelectTarget: wn === void 0 ? c : xn => ot(wn, xn),
        pinRepoUrl: wn?.repoUrl ?? gt,
        pool: en.pool,
        repo: wn
      }, Wu_(en)) : wn === void 0 ? null : a1e(p4s, {
        cloudProjects: i,
        icon: "server",
        isSelected: XBl(wn, en.pool.name, y),
        onSelectTarget: xn => ot(wn, xn),
        pool: en.pool,
        repo: wn
      }, Wu_(en));
    }, e[81] = i, e[82] = gt, e[83] = ot, e[84] = c, e[85] = mt, e[86] = y, e[87] = bt) : bt = e[87];
    const It = bt;
    let Et;
    e[88] !== It ? (Et = (en, wn) => a1e(WF, {
      noDivider: wn,
      rootStyle: wn && qtn.firstSection,
      title: en.title,
      children: en.items.map(It)
    }, en.key), e[88] = It, e[89] = Et) : Et = e[89];
    const Tt = Et,
      Gt = {
        key: "any-repo",
        title: "Any Repo",
        items: it
      },
      jt = {
        key: "any-repo",
        title: "Any Repo",
        items: rt
      };
    Ce = ct && !K, ye = o !== void 0 || a !== void 0, Te = Ce && l3e(Cl.SubMenu, {
      hoverOpenDelay: 0,
      placement: "right-start",
      trigger: "hover",
      children: [a1e(I4n, {
        label: m4s,
        leading: a1e($t, {
          name: "displays"
        }),
        children: m4s
      }), l3e(x4n, {
        "aria-label": m4s,
        maxHeight: mLs,
        maxWidth: ycc,
        children: [rt.length > 0 && Tt(jt, !0), Je.map((en, wn) => Tt(en, rt.length === 0 && wn === 0))]
      })]
    });
    let Ft;
    e[90] !== i || e[91] !== l || e[92] !== c || e[93] !== y ? (Ft = en => a1e(cLC, {
      cloudProjects: i,
      onRemoveRecentPrivateWorker: l,
      onSelectTarget: c,
      selectedTarget: y,
      worker: en
    }, sbc(en)), e[90] = i, e[91] = l, e[92] = c, e[93] = y, e[94] = Ft) : Ft = e[94];
    const Wt = Ft,
      nn = en => en.kind === "pool" ? It(en.item) : Wt(en.worker),
      tn = ALC;
    let gn;
    e[95] !== nt || e[96] !== U || e[97] !== Wt || e[98] !== K || e[99] !== oe ? (gn = en => {
      if (!nt) return null;
      const wn = K ? oe : oe.slice(0, U);
      return l3e(WF, {
        noDivider: en,
        rootStyle: en && qtn.firstSection,
        title: "My Machines",
        children: [wn.map(Wt), !K && U < oe.length && tn(() => j(xLC))]
      });
    }, e[95] = nt, e[96] = U, e[97] = Wt, e[98] = K, e[99] = oe, e[100] = gn) : gn = e[100];
    const Tn = gn,
      In = Oe.length > 0 || it.length > 0;
    if (Ne) {
      let en;
      e[101] === Symbol.for("react.memo_cache_sentinel") ? (en = a1e(Cl.LoadingState, {
        children: "Loading remote machines\u2026"
      }), e[101] = en) : en = e[101], Ee = en;
    } else if (!He && !Ke && !lt) {
      let en;
      e[102] !== z || e[103] !== p || e[104] !== P ? (en = p ? "Couldn't load Remote Machines. Close and reopen to retry." : z ? l3e(D4n, {
        children: ["No remote machines match \u201C", P, "\u201D."]
      }) : a1e(D4n, {
        children: "No remote machines yet."
      }), e[102] = z, e[103] = p, e[104] = P, e[105] = en) : en = e[105];
      let wn;
      e[106] !== en ? (wn = a1e(a3e, {
        children: en
      }), e[106] = en, e[107] = wn) : wn = e[107], Ee = wn;
    } else {
      let en;
      e[108] !== He || e[109] !== g || e[110] !== _ ? (en = He && l3e(WF, {
        noDivider: !0,
        rootStyle: qtn.firstSection,
        title: "Existing Workspaces",
        children: [g, _]
      }), e[108] = He, e[109] = g, e[110] = _, e[111] = en) : en = e[111];
      const wn = K ? l3e(D4n, {
        children: [Oe.map((di, Vn) => Tt(di, !He && Vn === 0)), it.length > 0 && Tt(Gt, !He && Oe.length === 0), Tn(!He && !In), Je.map((di, Vn) => Tt(di, !He && !Ke && !In && Vn === 0))]
      }) : l3e(D4n, {
        children: [ht && l3e(WF, {
          noDivider: !He,
          rootStyle: !He && qtn.firstSection,
          title: Gu_,
          children: [ue.slice(0, N).map(It), N < ue.length && tn(() => O(ILC))]
        }), xe && l3e(WF, {
          noDivider: !He,
          rootStyle: !He && qtn.firstSection,
          title: qu_,
          children: [ae.slice(0, N).map(nn), N < ae.length && tn(() => O(ELC))]
        }), Tn(!He && !ht && !xe)]
      });
      let fn;
      e[112] !== p ? (fn = p && a1e(a3e, {
        children: "Couldn't load Remote Machines. Close and reopen to retry."
      }), e[112] = p, e[113] = fn) : fn = e[113];
      let xn;
      e[114] !== en || e[115] !== wn || e[116] !== fn ? (xn = l3e(D4n, {
        children: [en, wn, fn]
      }), e[114] = en, e[115] = wn, e[116] = fn, e[117] = xn) : xn = e[117], Ee = xn;
    }
    e[43] = i, e[44] = H.length, e[45] = ae, e[46] = be, e[47] = me, e[48] = le, e[49] = z, e[50] = N, e[51] = U, e[52] = _e, e[53] = o, e[54] = a, e[55] = l, e[56] = c, e[57] = u, e[58] = p, e[59] = f, e[60] = P, e[61] = g, e[62] = w, e[63] = _, e[64] = I, e[65] = y, e[66] = K, e[67] = A, e[68] = ue, e[69] = oe, e[70] = Ee, e[71] = ye, e[72] = Te, e[73] = Ce;
  } else Ee = e[70], ye = e[71], Te = e[72], Ce = e[73];
  let De;
  e[118] === Symbol.for("react.memo_cache_sentinel") ? (De = Ue => {
    M(Ue), O(VPt), j(VPt);
  }, e[118] = De) : De = e[118];
  let Re;
  e[119] !== P ? (Re = a1e(Q_c, {
    "aria-label": "Search remote machines",
    onValueChange: De,
    placeholder: "Search Remote Machines\u2026",
    rootStyle: qtn.submenuSearchRow,
    value: P
  }), e[119] = P, e[120] = Re) : Re = e[120];
  const Me = Re;
  let Fe;
  e[121] !== ye || e[122] !== Te || e[123] !== o || e[124] !== a || e[125] !== Ce ? (Fe = Ce || ye ? l3e("div", {
    "data-component": "remote-machines-overflow-footer",
    children: [Te, a1e(kLC, {
      noDivider: !0,
      onConnectSsh: o,
      onConnectWsl: a
    })]
  }) : null, e[121] = ye, e[122] = Te, e[123] = o, e[124] = a, e[125] = Ce, e[126] = Fe) : Fe = e[126];
  const we = Fe,
    $e = Ee;
  let Le;
  if (e[127] !== Ee || e[128] !== n || e[129] !== we || e[130] !== Me) {
    Le = Symbol.for("react.early_return_sentinel");
    e: {
      const Ue = {
        search: Me,
        body: $e,
        footer: we
      };
      if (n !== void 0) {
        Le = n(Ue);
        break e;
      }
    }
    e[127] = Ee, e[128] = n, e[129] = we, e[130] = Me, e[131] = Le;
  } else Le = e[131];
  if (Le !== Symbol.for("react.early_return_sentinel")) return Le;
  let qe;
  return e[132] !== Ee || e[133] !== we || e[134] !== Me ? (qe = l3e(D4n, {
    children: [Me, Ee, we]
  }), e[132] = Ee, e[133] = we, e[134] = Me, e[135] = qe) : qe = e[135], qe;
}
function ELC(t) {
  return t + VPt;
}
function ILC(t) {
  return t + VPt;
}
function xLC(t) {
  return t + VPt;
}
function ALC(t) {
  return a1e(bC, {
    closeOnSelect: !1,
    ignoreSearch: !0,
    leading: a1e($t, {
      name: "ellipsis"
    }),
    onSelect: t,
    children: zu_
  });
}
function RLC(t) {
  return t.name;
}
function PLC(t) {
  return {
    pool: t
  };
}
function MLC(t) {
  return !t.selected;
}
function DLC(t) {
  return t.selected;
}
function NLC(t) {
  return t.items.length > 0;
}
function LLC(t) {
  return {
    kind: "pool",
    item: t
  };
}
function OLC(t) {
  return {
    kind: "machine",
    worker: t
  };
}
function FLC(t) {
  return t.repo !== void 0;
}
function Wu_({
  pool: t,
  repo: e
}) {
  return JSON.stringify([e === void 0 ? null : tf(e.repoUrl), t.name]);
}
function sbc(t) {
  return `${t.workerId}-${t.workspaceRootPath ?? ""}`;
}
var Gu_,
  qu_,
  m4s,
  zu_,
  VPt,
  qtn,
  BLC = L({
    "project-selector-remote-machines-submenu.react.js"() {
      "use strict";

      E(), Rt(), zo(), Xx(), Yn(), fu(), hu_(), wLC(), Jme(), Jdt(), wUi(), bT(), yUi(), Gu_ = "Suggested", qu_ = "For this Repo", m4s = "More Machines", zu_ = "Load More", VPt = 4, qtn = {
        firstSection: {
          kLKAdn: "glass-f6zju3",
          $$css: !0
        },
        submenuSearchRow: {
          k1xSpc: "glass-78zum5",
          kGNEyG: "glass-6s0dn4",
          kB7OPa: "glass-9f619",
          kZKoxP: "glass-t7dq6l",
          kWkggS: "glass-f1vpex",
          $$css: !0
        }
      };
    }
  });
import { c as N4n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as ULC, useMemo as CUi } from "./react-runtime/react/esm-index-production.js";
import { jsx as qm, jsxs as Lce, Fragment as f4s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function obc(t) {
  const e = N4n(10),
    {
      iconName: n,
      itemKey: i,
      label: r,
      showChevron: s
    } = t,
    o = s === void 0 ? !1 : s;
  let a;
  e[0] !== n ? (a = qm($t, {
    name: n
  }), e[0] = n, e[1] = a) : a = e[1];
  let l;
  e[2] !== o ? (l = o ? qm($t, {
    color: "tertiary",
    name: "chevron-right"
  }) : void 0, e[2] = o, e[3] = l) : l = e[3];
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = qm(to, {
    title: uWg
  }), e[4] = c) : c = e[4];
  let u;
  return e[5] !== i || e[6] !== r || e[7] !== a || e[8] !== l ? (u = qm(bC, {
    disabled: !0,
    ignoreSearch: !0,
    label: r,
    leading: a,
    trailing: l,
    tooltip: c,
    children: r
  }, i), e[5] = i, e[6] = r, e[7] = a, e[8] = l, e[9] = u) : u = e[9], u;
}
function g4s() {
  const t = N4n(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = qm(to, {
    children: qm(Jt, {
      as: "p",
      color: "secondary",
      size: "sm",
      children: fUi
    })
  }), t[0] = e) : e = t[0], e;
}
function jLC(t) {
  const e = N4n(2),
    {
      onLearnMore: n
    } = t;
  let i;
  return e[0] !== n ? (i = qm(to, {
    children: Lce(Jt, {
      as: "p",
      color: "secondary",
      size: "sm",
      children: [cWg, " ", qm(Fn, {
        tone: "accent",
        frame: "content",
        onClick: n,
        size: "sm",
        variant: "text",
        children: "Learn more"
      })]
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function $LC(t) {
  if (!t.enabled) return [];
  const e = [],
    n = new Set(),
    i = r => {
      const s = r.workspaceIdentifier.id;
      n.has(s) || (n.add(s), e.push(r));
    };
  for (const r of t.displayedPrimarySiblings) r.type === "workspace" && i(r.project);
  for (const r of t.visibleSuggestedSiblings) i(r.project);
  for (const r of t.temporarySuggestedSiblings ?? []) i(r.project);
  for (const r of t.worktreeProjects ?? []) i(r);
  return e;
}
function HLC(t) {
  const e = N4n(6),
    {
      projects: n,
      workspaceMetadataService: i
    } = t;
  let r;
  e[0] !== n ? (r = n.map(WLC), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== s || e[3] !== i ? (o = () => {
    const c = new Map();
    for (const u of s) {
      const d = i.getMetadata(u)?.workerId?.trim();
      d && c.set(u.id, d);
    }
    return c;
  }, e[2] = s, e[3] = i, e[4] = o) : o = e[4];
  const a = o;
  let l;
  return e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    isEqual: jPo
  }, e[5] = l) : l = e[5], Lp(i.onDidChangeMetadata, a, l);
}
function WLC(t) {
  return t.workspaceIdentifier;
}
function v4s(t, e) {
  return (e.get(rTs(c_(t.remoteAuthority))) ?? 0) > 1;
}
function GLC(t) {
  const e = c_(t.remoteAuthority);
  return e.type === "remote-ssh" || e.type === "remote-wsl" ? e.host : void 0;
}