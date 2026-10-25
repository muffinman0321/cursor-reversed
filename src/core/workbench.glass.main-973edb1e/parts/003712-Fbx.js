function Fbx(t) {
  const e = H_x(72),
    {
      compact: n,
      isSettingsActive: i,
      onOpenSettings: r
    } = t,
    s = fN(),
    o = Op(pev),
    [a, l] = W_x(!1),
    c = Qe(ts),
    u = Qe(zX),
    d = Qe(iu),
    h = Qe(eb),
    p = Qe(Zr),
    f = cFn(),
    g = Qe(Fv),
    _ = Qe(ia),
    b = t6(_, Bbx),
    y = sbx();
  let S;
  e[0] !== s.authId || e[1] !== a ? (S = {
    authId: s.authId,
    isAccountMenuOpen: a
  }, e[0] = s.authId, e[1] = a, e[2] = S) : S = e[2];
  const k = J_x(S);
  let w;
  e[3] !== s.authId || e[4] !== a ? (w = {
    authId: s.authId,
    isAccountMenuOpen: a
  }, e[3] = s.authId, e[4] = a, e[5] = w) : w = e[5];
  const T = K_x(w);
  let I;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (I = () => {
    l(!1);
  }, e[6] = I) : I = e[6];
  const A = I;
  let P;
  e[7] !== d ? (P = () => {
    A(), d.executeCommand(_Fs, "account_menu");
  }, e[7] = d, e[8] = P) : P = e[8];
  const M = P;
  let N;
  e[9] !== p ? (N = () => {
    A(), p.trackEvent("glass.account_menu_ios_download_clicked"), woE();
  }, e[9] = p, e[10] = N) : N = e[10];
  const O = N;
  let U;
  e[11] !== p || e[12] !== g || e[13] !== h ? (U = () => {
    A(), p.trackEvent("grok_bot.download.clicked", {
      source: "account-menu"
    }), h.open(oFb({
      source: Obx
    }, {
      backendUrl: g.getBackendUrl()
    }), {
      openExternal: !0
    });
  }, e[11] = p, e[12] = g, e[13] = h, e[14] = U) : U = e[14];
  const j = U;
  let $;
  e[15] !== c || e[16] !== u ? ($ = async () => {
    A(), (await u.confirm({
      title: "Log out?",
      description: "You'll be logged out of your Cursor account on this device.",
      primaryLabel: "Log Out",
      regretLabel: "Cancel"
    })) && c.logout();
  }, e[15] = c, e[16] = u, e[17] = $) : $ = e[17];
  const H = $;
  let W;
  e[18] !== r ? (W = () => {
    A(), r();
  }, e[18] = r, e[19] = W) : W = e[19];
  const z = W,
    K = i ? "Close Settings" : "Settings";
  let G;
  e[20] !== K || e[21] !== o ? (G = Aq(to, {
    shortcut: o,
    title: K
  }), e[20] = K, e[21] = o, e[22] = G) : G = e[22];
  let Y;
  e[23] !== i || e[24] !== r || e[25] !== K ? (Y = Aq(D_e, {
    "aria-label": K,
    tone: "tertiary",
    icon: "gear",
    onClick: r,
    pressed: i,
    size: "md",
    iconSize: "base"
  }), e[23] = i, e[24] = r, e[25] = K, e[26] = Y) : Y = e[26];
  let Q;
  e[27] !== Y || e[28] !== G ? (Q = Aq(Cs, {
    content: G,
    placement: "top",
    sameAxisOnly: !0,
    children: Y
  }), e[27] = Y, e[28] = G, e[29] = Q) : Q = e[29];
  const X = Q,
    ee = b && s.planLabel.length > 0 ? s.planLabel : void 0;
  let te;
  e[30] !== s || e[31] !== n || e[32] !== f || e[33] !== ee ? (te = Aq(mn.Trigger, {
    nativeButton: !1,
    children: Aq(kbx, {
      account: s,
      compact: n,
      description: ee,
      privateInferenceEnabled: f
    })
  }), e[30] = s, e[31] = n, e[32] = f, e[33] = ee, e[34] = te) : te = e[34];
  let ie;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (ie = Aq($t, {
    name: "gear"
  }), e[35] = ie) : ie = e[35];
  let re;
  e[36] !== z || e[37] !== K || e[38] !== o ? (re = Aq(mn.Section, {
    children: Aq(mn.Item, {
      leading: ie,
      onSelect: z,
      trailing: o,
      children: K
    })
  }), e[36] = z, e[37] = K, e[38] = o, e[39] = re) : re = e[39];
  let se;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (se = Aq(Lbx, {
    onDismissRootMenu: A
  }), e[40] = se) : se = e[40];
  let oe;
  e[41] !== M || e[42] !== y ? (oe = y === !0 ? Aq(mn.Item, {
    leading: Aq($t, {
      name: "account"
    }),
    onSelect: M,
    children: "Create Profile"
  }) : null, e[41] = M, e[42] = y, e[43] = oe) : oe = e[43];
  let le;
  e[44] !== O || e[45] !== k ? (le = k ? Aq(mn.Item, {
    leading: Aq($t, {
      name: "device-mobile"
    }),
    onSelect: O,
    children: "Get Cursor for iOS"
  }) : null, e[44] = O, e[45] = k, e[46] = le) : le = e[46];
  let ce;
  e[47] !== j || e[48] !== T ? (ce = T ? Aq(mn.Item, {
    leading: Aq(VVr, {
      "aria-hidden": "true",
      size: 16
    }),
    onSelect: j,
    children: "Get Grok Bot"
  }) : null, e[47] = j, e[48] = T, e[49] = ce) : ce = e[49];
  let ae;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (ae = Aq(xbx, {
    onDismissRootMenu: A
  }), e[50] = ae) : ae = e[50];
  let de;
  e[51] !== oe || e[52] !== le || e[53] !== ce ? (de = xJi(mn.Section, {
    children: [oe, le, ce, ae]
  }), e[51] = oe, e[52] = le, e[53] = ce, e[54] = de) : de = e[54];
  let ue;
  e[55] === Symbol.for("react.memo_cache_sentinel") ? (ue = Aq($t, {
    name: "arrow-bracket-from-left"
  }), e[55] = ue) : ue = e[55];
  let pe;
  e[56] !== H ? (pe = Aq(mn.Section, {
    children: Aq(mn.Item, {
      leading: ue,
      onSelect: H,
      children: "Log Out"
    })
  }), e[56] = H, e[57] = pe) : pe = e[57];
  let me;
  e[58] !== re || e[59] !== de || e[60] !== pe ? (me = xJi(mn.Content, {
    "aria-label": "Account menu",
    placement: "top-start",
    children: [re, se, de, pe]
  }), e[58] = re, e[59] = de, e[60] = pe, e[61] = me) : me = e[61];
  let fe;
  e[62] !== a || e[63] !== te || e[64] !== me ? (fe = Aq("div", {
    className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli",
    children: xJi(mn, {
      onOpenChange: l,
      open: a,
      children: [te, me]
    })
  }), e[62] = a, e[63] = te, e[64] = me, e[65] = fe) : fe = e[65];
  let be;
  e[66] === Symbol.for("react.memo_cache_sentinel") ? (be = Aq(fbx, {}), e[66] = be) : be = e[66];
  let ge;
  e[67] !== X ? (ge = xJi("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-2lah0s glass-ehausa glass-br7miq",
    children: [be, X]
  }), e[67] = X, e[68] = ge) : ge = e[68];
  let _e;
  return e[69] !== fe || e[70] !== ge ? (_e = xJi("div", {
    className: "glass-6s0dn4 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-ehausa glass-euugli glass-h8yej3",
    children: [fe, ge]
  }), e[69] = fe, e[70] = ge, e[71] = _e) : _e = e[71], _e;
}
function Bbx(t) {
  return t.isEnterprise === !0;
}
import { jsx as AJi, jsxs as Ubx } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jbx(t) {
  const e = Dvx(17),
    {
      activeSidebarAction: n,
      onOpenSettings: i,
      sidebarWidth: r,
      suppressCtas: s
    } = t,
    o = s === void 0 ? !1 : s,
    l = i_x() && r < tiv,
    c = n === "settings",
    u = o_x(),
    d = fN(),
    h = Gvx(),
    p = Zvx(h.state),
    f = d.isAccountClosed || o || h.isResolving,
    g = f || p.isExiting ? null : p.step;
  Xvx(h.items, g, d.authId);
  let _ = null;
  if (!f) if (p.step !== null) {
    let k;
    e[0] !== h.dismissItem || e[1] !== h.isDismissing || e[2] !== h.items || e[3] !== p.handleExitAnimationEnd || e[4] !== p.isExiting || e[5] !== p.step ? (k = AJi(E_x, {
      isDismissing: h.isDismissing,
      isExiting: p.isExiting,
      items: h.items,
      onDismiss: h.dismissItem,
      onExitAnimationEnd: p.handleExitAnimationEnd,
      step: p.step
    }), e[0] = h.dismissItem, e[1] = h.isDismissing, e[2] = h.items, e[3] = p.handleExitAnimationEnd, e[4] = p.isExiting, e[5] = p.step, e[6] = k) : k = e[6], _ = k;
  } else if (u) {
    let k;
    e[7] === Symbol.for("react.memo_cache_sentinel") ? (k = AJi($_x, {}), e[7] = k) : k = e[7], _ = k;
  } else {
    let k;
    e[8] === Symbol.for("react.memo_cache_sentinel") ? (k = AJi(F_x, {}), e[8] = k) : k = e[8], _ = k;
  }
  let b;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (b = AJi(b_x, {}), e[9] = b) : b = e[9];
  let y;
  e[10] !== l || e[11] !== c || e[12] !== i ? (y = AJi(Fbx, {
    compact: l,
    isSettingsActive: c,
    onOpenSettings: i
  }), e[10] = l, e[11] = c, e[12] = i, e[13] = y) : y = e[13];
  let S;
  return e[14] !== _ || e[15] !== y ? (S = Ubx("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1dbef6d glass-h8yej3 glass-euugli",
    "data-component": "glass-sidebar-footer",
    children: [_, b, y]
  }), e[14] = _, e[15] = y, e[16] = S) : S = e[16], S;
}
E(), lp(), Rt(), bi(), kd(), Yn(), xc(), dy();
import { c as $bx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as YKb, useMemo as Hbx, useRef as Wbx, useState as Gbx } from "./react-runtime/react/esm-index-production.js";
E(), kt();
var qbx = "cloud_team_projects",
  XKb = gl("glassProjectInvitesService");
ANs(), Mee();
import { jsx as V8e } from "./react-runtime/react/esm-jsx-runtime-production.js";
var QKb = "Decline invite";
function zbx(t) {
  return t.invitedByName === void 0 ? "Invited" : `Invited by ${t.invitedByName}`;
}
function Vbx(t, e) {
  return `Couldn't join ${t.name}. ${Xsu(e)}`;
}
function Kbx(t) {
  const e = $bx(30),
    {
      row: n,
      pending: i,
      onAccept: r,
      onDecline: s
    } = t;
  let o;
  e[0] !== r || e[1] !== n ? (o = () => {
    r(n);
  }, e[0] = r, e[1] = n, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== s || e[4] !== n ? (l = () => {
    s(n);
  }, e[3] = s, e[4] = n, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] !== n ? (u = zbx(n), e[6] = n, e[7] = u) : u = e[7];
  let d;
  e[8] !== u ? (d = V8e(to, {
    title: u
  }), e[8] = u, e[9] = d) : d = e[9];
  let h;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (h = V8e(to, {
    title: QKb
  }), e[10] = h) : h = e[10];
  let p;
  e[11] !== c || e[12] !== i || e[13] !== n.projectBcId ? (p = V8e(Cs, {
    content: h,
    offset: 6,
    children: V8e(co, {
      "aria-label": QKb,
      "data-project-invite-decline": n.projectBcId,
      disabled: i,
      icon: "x",
      onClick: c,
      size: "sm",
      tone: "tertiary",
      variant: "text"
    })
  }), e[11] = c, e[12] = i, e[13] = n.projectBcId, e[14] = p) : p = e[14];
  const f = i || void 0,
    g = i || void 0,
    _ = `glass-sidebar-project-invite-${n.projectBcId}`;
  let b;
  e[15] !== i || e[16] !== n.appearance ? (b = i ? V8e(CB, {
    indeterminate: !0,
    size: "xs"
  }) : V8e(fos, {
    appearance: n.appearance,
    muted: !0
  }), e[15] = i, e[16] = n.appearance, e[17] = b) : b = e[17];
  let y;
  e[18] !== a || e[19] !== n.name || e[20] !== n.projectBcId || e[21] !== b || e[22] !== p || e[23] !== f || e[24] !== g || e[25] !== _ ? (y = V8e(TB.MenuButton, {
    actions: p,
    "aria-busy": f,
    compact: !0,
    "data-component": "project-invite-sidebar-row",
    "data-project-invite-pending": g,
    "data-project-invite-row": n.projectBcId,
    endIcon: "paperplane",
    itemId: _,
    onClick: a,
    statusIcon: b,
    tone: "muted",
    children: n.name
  }), e[18] = a, e[19] = n.name, e[20] = n.projectBcId, e[21] = b, e[22] = p, e[23] = f, e[24] = g, e[25] = _, e[26] = y) : y = e[26];
  let S;
  return e[27] !== y || e[28] !== d ? (S = V8e(TB.MenuItem, {
    children: V8e(Cs, {
      content: d,
      placement: "right",
      sameAxisOnly: !0,
      children: y
    })
  }), e[27] = y, e[28] = d, e[29] = S) : S = e[29], S;
}
function Ybx({
  agentRepositoryService: t,
  logService: e,
  notificationService: n,
  onSelectAgent: i
}) {
  const r = Qe(XKb),
    s = zu(r.state),
    o = s.kind === "ready" ? s.rows : void 0,
    a = Wbx(new Set()),
    [l, c] = Gbx(() => new Set()),
    u = YKb(h => {
      if (a.current.has(h.projectBcId)) return;
      a.current.add(h.projectBcId), c(new Set(a.current));
      const p = () => {
        a.current.delete(h.projectBcId), c(new Set(a.current));
      };
      r.accept(h.projectBcId).then(async f => {
        p();
        let g = !1;
        try {
          const _ = await gin({
            agentRepositoryService: t,
            logService: e,
            agentId: f,
            logTag: "ProjectInviteSidebarRow"
          });
          g = _ !== void 0 && (await i(_.id));
        } catch (_) {
          e.error("[ProjectInviteSidebarRow] Failed to open the joined Project:", _);
        }
        g || n.notify({
          id: lm.projectJoinFailed,
          message: glc,
          severity: ii.Warning
        });
      }, f => {
        p(), !Ra(f) && (e.error("[ProjectInviteSidebarRow] Failed to join the Project:", f), n.notify({
          id: lm.projectJoinFailed,
          message: Vbx(h, f),
          severity: ii.Error
        }));
      });
    }, [t, r, e, n, i]),
    d = YKb(h => {
      a.current.has(h.projectBcId) || r.decline(h.projectBcId);
    }, [r]);
  return Hbx(() => {
    if (!(o === void 0 || o.length === 0)) return V8e(TB.Menu, {
      "data-component": "project-invite-sidebar-rows",
      children: o.map(h => V8e(Kbx, {
        onAccept: u,
        onDecline: d,
        pending: l.has(h.projectBcId),
        row: h
      }, h.projectBcId))
    });
  }, [u, d, l, o]);
}
E(), lp(), Rt(), CL(), lfc(), kd(), Yn(), T4n(), cUi();
import { c as ZKb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Xbx, useRef as JKb, useState as Qbx } from "./react-runtime/react/esm-index-production.js";
import { jsx as Jmt } from "./react-runtime/react/esm-jsx-runtime-production.js";
var eYb = "Remove Suggestion";
function Zbx(t) {
  const e = ZKb(23),
    {
      row: n,
      pending: i,
      onSelect: r,
      onDismiss: s
    } = t;
  let o;
  e[0] !== r || e[1] !== n ? (o = () => {
    r(n);
  }, e[0] = r, e[1] = n, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] !== s || e[4] !== n ? (l = () => {
    s(n);
  }, e[3] = s, e[4] = n, e[5] = l) : l = e[5];
  const c = l;
  let u;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (u = Jmt(to, {
    title: eYb
  }), e[6] = u) : u = e[6];
  let d;
  e[7] !== c || e[8] !== i || e[9] !== n.bcId ? (d = Jmt(Cs, {
    content: u,
    offset: 6,
    children: Jmt(co, {
      "aria-label": eYb,
      "data-staged-project-dismiss": n.bcId,
      disabled: i,
      icon: "x",
      onClick: c,
      size: "sm",
      tone: "tertiary",
      variant: "text"
    })
  }), e[7] = c, e[8] = i, e[9] = n.bcId, e[10] = d) : d = e[10];
  const h = i || void 0,
    p = i || void 0,
    f = `glass-sidebar-staged-project-${n.bcId}`;
  let g;
  e[11] !== i || e[12] !== n.appearance ? (g = i ? Jmt(CB, {
    indeterminate: !0,
    size: "xs"
  }) : Jmt(fos, {
    appearance: n.appearance,
    muted: !0
  }), e[11] = i, e[12] = n.appearance, e[13] = g) : g = e[13];
  let _;
  return e[14] !== a || e[15] !== n.bcId || e[16] !== n.name || e[17] !== d || e[18] !== h || e[19] !== p || e[20] !== f || e[21] !== g ? (_ = Jmt(TB.MenuItem, {
    children: Jmt(TB.MenuButton, {
      actions: d,
      "aria-busy": h,
      compact: !0,
      "data-component": "staged-project-sidebar-row",
      "data-staged-project-pending": p,
      "data-staged-project-row": n.bcId,
      itemId: f,
      onClick: a,
      statusIcon: g,
      tone: "muted",
      children: n.name
    })
  }), e[14] = a, e[15] = n.bcId, e[16] = n.name, e[17] = d, e[18] = h, e[19] = p, e[20] = f, e[21] = g, e[22] = _) : _ = e[22], _;
}
function Jbx(t) {
  const e = ZKb(42),
    {
      onSelectRow: n,
      analyticsService: i
    } = t,
    r = Qe(Utn),
    s = cre(),
    o = zu(r.state);
  let a;
  e[0] !== s ? (a = {
    agentRepositoryService: s
  }, e[0] = s, e[1] = a) : a = e[1];
  const l = afc(a);
  let c;
  e: {
    if (o.kind !== "ready") {
      let M;
      e[2] === Symbol.for("react.memo_cache_sentinel") ? (M = [], e[2] = M) : M = e[2], c = M;
      break e;
    }
    let I;
    e[3] !== l ? (I = new Set(l.map(nyx)), e[3] = l, e[4] = I) : I = e[4];
    const A = I;
    let P;
    if (e[5] !== A || e[6] !== o.rows) {
      let M;
      e[8] !== A ? (M = N => !A.has(N.bcId), e[8] = A, e[9] = M) : M = e[9], P = o.rows.filter(M), e[5] = A, e[6] = o.rows, e[7] = P;
    } else P = e[7];
    c = P;
  }
  const u = c;
  let d;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (d = new Set(), e[10] = d) : d = e[10];
  const h = JKb(d),
    [p, f] = Qbx(tyx);
  let g;
  e[11] !== l || e[12] !== i || e[13] !== u || e[14] !== r ? (g = I => {
    h.current.has(I.bcId) || (i.trackEvent("glass.staged_projects.row_dismissed", {
      rank: u.indexOf(I),
      hasProjects: lUi(l) > 0
    }), r.dismiss(I.bcId));
  }, e[11] = l, e[12] = i, e[13] = u, e[14] = r, e[15] = g) : g = e[15];
  const _ = g;
  let b;
  e[16] !== i || e[17] !== n || e[18] !== u || e[19] !== r ? (b = I => {
    if (n === void 0 || h.current.has(I.bcId)) return;
    h.current.add(I.bcId), f(new Set(h.current));
    const A = u.indexOf(I);
    n(I).catch(eyx).then(P => {
      if (h.current.delete(I.bcId), f(new Set(h.current)), P.kind === "refused") {
        i.trackEvent("glass.staged_projects.row_clicked", {
          rank: A,
          openedDialog: !1
        });
        return;
      }
      i.trackEvent("glass.staged_projects.row_clicked", {
        rank: A,
        openedDialog: P.openedDialog,
        instantCreate: P.instantCreate,
        ...(P.instantCreate === "fell_back_create_failed" ? {
          errorClass: P.errorClass
        } : {}),
        createAttemptId: P.createAttemptId
      }), r.recordInstantCreate(P, I.instantCreateIneligibleReason);
    });
  }, e[16] = i, e[17] = n, e[18] = u, e[19] = r, e[20] = b) : b = e[20];
  const y = b,
    S = JKb(void 0);
  let k;
  e[21] !== i || e[22] !== n || e[23] !== u.length || e[24] !== o ? (k = () => {
    u.length === 0 || n === void 0 || S.current === o || (S.current = o, i.trackEvent("glass.staged_projects.rows_shown", {
      rowCount: u.length
    }));
  }, e[21] = i, e[22] = n, e[23] = u.length, e[24] = o, e[25] = k) : k = e[25];
  let w;
  e[26] !== i || e[27] !== n || e[28] !== u || e[29] !== o ? (w = [i, n, u, o], e[26] = i, e[27] = n, e[28] = u, e[29] = o, e[30] = w) : w = e[30], Xbx(k, w);
  let T;
  e: {
    if (u.length === 0 || n === void 0) {
      T = void 0;
      break e;
    }
    let I;
    if (e[31] !== _ || e[32] !== y || e[33] !== p || e[34] !== u) {
      let P;
      e[36] !== _ || e[37] !== y || e[38] !== p ? (P = M => Jmt(Zbx, {
        onDismiss: _,
        onSelect: y,
        pending: p.has(M.bcId),
        row: M
      }, M.bcId), e[36] = _, e[37] = y, e[38] = p, e[39] = P) : P = e[39], I = u.map(P), e[31] = _, e[32] = y, e[33] = p, e[34] = u, e[35] = I;
    } else I = e[35];
    let A;
    e[40] !== I ? (A = Jmt(TB.Menu, {
      "data-component": "staged-project-sidebar-rows",
      children: I
    }), e[40] = I, e[41] = A) : A = e[41], T = A;
  }
  return T;
}
function eyx() {
  return {
    kind: "refused"
  };
}
function tyx() {
  return new Set();
}
function nyx(t) {
  return t.id;
}
E(), Rt(), nee(), nen(), Ns(), Xye();
import { c as tYb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as iyx, memo as ryx } from "./react-runtime/react/esm-index-production.js";
import { createPortal as syx } from "./react-runtime/react-dom/esm-index-production.js";
E(), nee(), nen(), Xye();
import { c as oyx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Hto } from "./react-runtime/react/esm-index-production.js";
E();
function Wto(t) {
  return t.persistenceId ?? t.id;
}
function ayx(t) {
  return t.filterEmptyValue ?? t.transientValue ?? (t.isPersisted || t.isStale);
}
IFs();
function lyx(t) {
  const e = oyx(28),
    {
      sections: n,
      orderedSectionIds: i,
      sectionCollapsedState: r,
      persistedCollapsedSectionIdSet: s,
      expandedSectionId: o,
      expandedSectionVisibleCount: a,
      onVisibleSectionOrderChange: l
    } = t,
    [c, u] = Hto(null),
    [d, h] = Hto(null),
    [p, f] = Hto(null),
    [g, _] = Hto(null);
  let b;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
    _(null), u(null), h(null), f(null);
  }, e[0] = b) : b = e[0];
  const y = b;
  let S;
  e[1] !== o || e[2] !== a || e[3] !== i || e[4] !== s || e[5] !== r || e[6] !== n ? (S = K => {
    const G = k5(K.active.data.current);
    if (G?.kind !== "sidebar-section") return;
    const Y = G.sectionId;
    _([...i]), u(Y);
    const Q = Wto(n.find(X => X.id === Y) ?? {
      id: Y
    });
    f({
      collapsed: r.get(Q) ?? s.has(Q),
      forcedVisibleCount: o === Y ? a : void 0
    });
  }, e[1] = o, e[2] = a, e[3] = i, e[4] = s, e[5] = r, e[6] = n, e[7] = S) : S = e[7];
  const k = S;
  let w;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (w = K => {
    const G = k5(K.active.data.current),
      Y = k5(K.over?.data.current);
    G?.kind === "sidebar-section" && Y?.kind === "sidebar-section" && h(Y.sectionId);
  }, e[8] = w) : w = e[8];
  const T = w;
  let I;
  e: {
    if (!c || !g) {
      I = n;
      break e;
    }
    let K;
    if (e[9] !== g || e[10] !== n) {
      const G = new Map(n.map(dyx));
      K = tPC(n.map(uyx), g).flatMap(Y => {
        const Q = G.get(Y);
        return Q ? [Q] : [];
      }), e[9] = g, e[10] = n, e[11] = K;
    } else K = e[11];
    I = K;
  }
  const A = I;
  let P;
  e[12] !== A ? (P = A.map(cyx), e[12] = A, e[13] = P) : P = e[13];
  const M = P;
  let N;
  e[14] !== l || e[15] !== M ? (N = K => {
    const G = k5(K.active.data.current);
    if (G?.kind !== "sidebar-section") return;
    const Y = M;
    y();
    const Q = k5(K.over?.data.current),
      X = G.sectionId,
      ee = Q?.kind === "sidebar-section" ? Q.sectionId : void 0;
    if (!ee || X === ee) return;
    const te = Y.indexOf(X),
      ie = Y.indexOf(ee);
    if (te === -1 || ie === -1) return;
    const re = rMs([...Y], te, ie);
    Ftn(re, Y) || l(re);
  }, e[14] = l, e[15] = M, e[16] = N) : N = e[16];
  const O = N;
  let U;
  e[17] !== O || e[18] !== k ? (U = {
    onDragCancel: y,
    onDragEnd: O,
    onDragOver: T,
    onDragStart: k
  }, e[17] = O, e[18] = k, e[19] = U) : U = e[19], TZt(U);
  let j;
  e[20] !== c || e[21] !== A ? (j = c ? A.find(K => K.id === c) ?? null : null, e[20] = c, e[21] = A, e[22] = j) : j = e[22];
  const $ = j;
  let H;
  e: {
    if (!c || !d) {
      H = null;
      break e;
    }
    const K = M.indexOf(c),
      G = M.indexOf(d);
    if (K < 0 || G < 0 || K === G) {
      H = null;
      break e;
    }
    H = K < G ? G + 1 : G;
  }
  const W = H;
  let z;
  return e[23] !== W || e[24] !== $ || e[25] !== p || e[26] !== A ? (z = {
    activeBoundaryIndex: W,
    activeSection: $,
    activeSectionSnapshot: p,
    sections: A
  }, e[23] = W, e[24] = $, e[25] = p, e[26] = A, e[27] = z) : z = e[27], z;
}
function cyx(t) {
  return t.id;
}
function uyx(t) {
  return t.id;
}
function dyx(t) {
  return [t.id, t];
}
E(), nen(), Xye();
import { c as hyx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as pyx, useContext as myx } from "./react-runtime/react/esm-index-production.js";
import { jsx as fyx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var nYb = pyx(void 0);
function gyx() {
  return myx(nYb);
}
function vyx(t) {
  const e = hyx(17),
    {
      section: n,
      children: i
    } = t;
  let r;
  e[0] !== n.id ? (r = u8v(new Wac(n.id)), e[0] = n.id, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== n.id ? (o = d8v(n.id), e[2] = n.id, e[3] = o) : o = e[3];
  let a;
  e[4] !== s || e[5] !== o ? (a = {
    id: o,
    data: s
  }, e[4] = s, e[5] = o, e[6] = a) : a = e[6];
  const {
    attributes: l,
    listeners: c,
    setNodeRef: u,
    isDragging: d
  } = aMs(a);
  let h;
  e[7] !== l || e[8] !== c ? (h = {
    attributes: l,
    listeners: c
  }, e[7] = l, e[8] = c, e[9] = h) : h = e[9];
  let p;
  e[10] !== d || e[11] !== u || e[12] !== h ? (p = {
    handle: h,
    isDragging: d,
    setNodeRef: u
  }, e[10] = d, e[11] = u, e[12] = h, e[13] = p) : p = e[13];
  const f = p;
  let g;
  return e[14] !== i || e[15] !== f ? (g = fyx(nYb.Provider, {
    value: f,
    children: i
  }), e[14] = i, e[15] = f, e[16] = g) : g = e[16], g;
}
import { jsx as uan, Fragment as iYb, jsxs as Gto } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _yx() {
  return {
    x: 0,
    y: 0,
    scaleX: 1,
    scaleY: 1
  };
}
var byx = ryx(function (e) {
  const n = tYb(9),
    {
      dropIndicatorAfterActive: i,
      dropIndicatorBeforeActive: r,
      labelActionOptions: s,
      renderSection: o,
      section: a
    } = e;
  let l;
  n[0] !== i || n[1] !== r || n[2] !== s || n[3] !== o || n[4] !== a ? (l = o(a, {
    dropIndicatorAfterActive: i,
    dropIndicatorBeforeActive: r,
    labelActionOptions: s
  }), n[0] = i, n[1] = r, n[2] = s, n[3] = o, n[4] = a, n[5] = l) : l = n[5];
  let c;
  return n[6] !== a || n[7] !== l ? (c = uan(vyx, {
    section: a,
    children: l
  }), n[6] = a, n[7] = l, n[8] = c) : c = n[8], c;
});
function yyx(t) {
  const e = tYb(34),
    {
      collectionActions: n,
      collectionLabel: i,
      containerWidth: r,
      renderSection: s,
      dnd: o,
      isReorderEnabled: a,
      layout: l,
      sections: c,
      sidebarGroupConcealedProps: u,
      workspaceListEndAction: d
    } = t;
  let h;
  e[0] !== o || e[1] !== c ? (h = {
    ...o,
    sections: c
  }, e[0] = o, e[1] = c, e[2] = h) : h = e[2];
  const p = lyx(h),
    f = p.sections;
  let g;
  e[3] !== f ? (g = f.map(Syx), e[3] = f, e[4] = g) : g = e[4];
  const _ = g,
    b = n != null && c.length === 0,
    y = l === "section" || b ? i : void 0,
    S = y !== void 0;
  let k;
  if (e[5] !== n || e[6] !== r || e[7] !== f || e[8] !== S || e[9] !== a || e[10] !== l || e[11] !== s || e[12] !== c || e[13] !== p.activeBoundaryIndex || e[14] !== p.activeSection || e[15] !== p.activeSectionSnapshot || e[16] !== _) {
    const I = l === "group" && !S && n != null ? {
      actions: n
    } : void 0;
    let A;
    e[18] !== c ? (A = Srx(c), e[18] = c, e[19] = A) : A = e[19];
    const P = A;
    k = a ? Gto(iYb, {
      children: [uan(oMs, {
        items: _,
        strategy: _yx,
        children: f.map((M, N) => uan(byx, {
          dropIndicatorAfterActive: N === f.length - 1 && p.activeBoundaryIndex === f.length,
          dropIndicatorBeforeActive: p.activeBoundaryIndex === N,
          labelActionOptions: N === 0 ? I : void 0,
          renderSection: s,
          section: M
        }, M.id))
      }), p.activeSectionSnapshot ? syx(uan(FTs, {
        dropAnimation: null,
        style: {
          pointerEvents: "none"
        },
        children: p.activeSection ? uan("div", {
          className: "glass-h8yej3 glass-1i9suas glass-1wd3ewq glass-1j4f4md glass-i9pz9s glass-1717udv glass-6ikm8r glass-10wlt62",
          "data-sidebar-section-drag-overlay": "",
          style: {
            width: Math.max(120, r - 16)
          },
          children: s(p.activeSection, {
            agentDropTargetEnabled: !1,
            collapsedOverride: p.activeSectionSnapshot.collapsed,
            forcedVisibleCount: p.activeSectionSnapshot.forcedVisibleCount,
            showMoreHighlighted: !1
          })
        }) : null
      }), Ut.document.body) : null]
    }) : c.map((M, N) => uan(iyx, {
      children: s(M, {
        hostsBucketNewAgentAction: M.id === P,
        labelActionOptions: N === 0 ? I : void 0
      })
    }, M.id)), e[5] = n, e[6] = r, e[7] = f, e[8] = S, e[9] = a, e[10] = l, e[11] = s, e[12] = c, e[13] = p.activeBoundaryIndex, e[14] = p.activeSection, e[15] = p.activeSectionSnapshot, e[16] = _, e[17] = k;
  } else k = e[17];
  const w = k;
  if (S) {
    const I = n ? !0 : void 0;
    let A;
    e[20] !== n || e[21] !== y || e[22] !== I ? (A = uan(TB.GroupLabel, {
      actions: n,
      "data-actions-active": I,
      trailingBand: "collection",
      children: y
    }), e[20] = n, e[21] = y, e[22] = I, e[23] = A) : A = e[23];
    let P;
    e[24] !== w || e[25] !== d ? (P = Gto(TB.GroupContent, {
      children: [w, d]
    }), e[24] = w, e[25] = d, e[26] = P) : P = e[26];
    let M;
    return e[27] !== u || e[28] !== A || e[29] !== P ? (M = Gto(TB.Group, {
      ...u,
      collapsible: !0,
      children: [A, P]
    }), e[27] = u, e[28] = A, e[29] = P, e[30] = M) : M = e[30], M;
  }
  let T;
  return e[31] !== w || e[32] !== d ? (T = Gto(iYb, {
    children: [w, d]
  }), e[31] = w, e[32] = d, e[33] = T) : T = e[33], T;
}
function Syx(t) {
  return d8v(t.id);
}
E(), Rt(), nee(), Bh(), Xx(), pu(), Yn(), w_(), Cu(), gtn(), HX(), Fb();
import { c as YHn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Fragment as kyx, memo as wyx, useContext as Cyx, useDeferredValue as Tyx } from "./react-runtime/react/esm-index-production.js";
E();
function Eyx(t, e) {
  const n = t.findIndex(i => i.id === e);
  return n < 0 ? [] : t.slice(n + 1).filter(i => !i.isArchived.value);
}
function Iyx(t) {
  const e = new Set();
  let n = !1;
  for (let i = t.length - 1; i >= 0; i--) {
    const r = t[i];
    n && e.add(r.id), r.isArchived.value || (n = !0);
  }
  return e;
}
Xye(), E();
import { c as xyx } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as rYb } from "./react-runtime/react/esm-index-production.js";
E();
function Ayx({
  headers: t,
  selectedAgentId: e,
  initialBudget: n
}) {
  const i = e === void 0 ? -1 : t.findIndex(s => s.id === e),
    r = i >= n;
  return {
    selectedHeaderIndex: i,
    selectedPastInitialFold: r,
    selectedRevealCount: r ? i + 1 : 0
  };
}
function Ryx({
  currentPinnedVisibleCount: t,
  forcedVisibleCount: e,
  selectedRevealCount: n,
  userExpandedVisibleCount: i
}) {
  return Math.max(t, e ?? 0, i ?? 0, n);
}
function Pyx({
  initialBudget: t,
  forced: e,
  userExpanded: n,
  selectedReveal: i,
  pinnedFloor: r
}) {
  const s = Math.max(e ?? 0, n ?? 0, i, r) || void 0,
    o = Math.max(t, s ?? 0);
  return {
    effectiveForcedVisibleCount: s,
    splitVisibleBudget: o
  };
}
function Myx(t) {
  const e = xyx(17),
    {
      initialBudget: n,
      forced: i,
      selectedReveal: r,
      selectedPastInitialFold: s,
      committedSelectionInSection: o
    } = t,
    a = r === void 0 ? 0 : r,
    l = s === void 0 ? !1 : s,
    c = o === void 0 ? !1 : o,
    [u, d] = rYb(void 0),
    [h, p] = rYb(0);
  let f, g, _;
  if (e[0] !== c || e[1] !== i || e[2] !== n || e[3] !== h || e[4] !== l || e[5] !== a || e[6] !== u) {
    let y = h;
    l ? y = Ryx({
      currentPinnedVisibleCount: h,
      forcedVisibleCount: i,
      selectedRevealCount: a,
      userExpandedVisibleCount: u
    }) : c || (y = 0), y !== h && p(y);
    let S;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (S = w => {
      d(T => T === void 0 ? w : Math.max(T, w));
    }, e[10] = S) : S = e[10], f = S;
    let k;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (k = () => {
      d(void 0), p(0);
    }, e[11] = k) : k = e[11], g = k, _ = Pyx({
      initialBudget: n,
      forced: i,
      userExpanded: u,
      selectedReveal: a,
      pinnedFloor: y
    }), e[0] = c, e[1] = i, e[2] = n, e[3] = h, e[4] = l, e[5] = a, e[6] = u, e[7] = f, e[8] = g, e[9] = _;
  } else f = e[7], g = e[8], _ = e[9];
  let b;
  return e[12] !== f || e[13] !== g || e[14] !== _ || e[15] !== u ? (b = {
    ..._,
    userExpandedVisibleCount: u,
    handleShowMore: f,
    resetExpansion: g
  }, e[12] = f, e[13] = g, e[14] = _, e[15] = u, e[16] = b) : b = e[16], b;
}
zO(), E(), Ri();
function pau(t) {
  return vr ? t.metaKey : t.ctrlKey;
}
E(), Yi(), Sd(), O_(), _Oi();
function sYb(t) {
  if (Eh(t)) return t.configPath.scheme === Mt.file ? t.configPath : void 0;
  if (Kl(t)) return t.uri.scheme === Mt.file ? t.uri : void 0;
}
function oYb(t, e) {
  return sYb(t.workspaceIdentifier) !== void 0 && WHg(t, e);
}
function Dyx(t, e) {
  const n = t.filter(lS).filter(i => oYb(i, e?.(i.workspaceIdentifier)));
  return n.find(i => Eh(i.workspaceIdentifier)) ?? n[0];
}
function Nyx(t, e) {
  const n = Dyx(t.projects, e);
  if (n) return n;
  for (const i of t.headers) {
    const r = i.environment.value;
    if (bA(r) || sYb(r) === void 0) continue;
    const s = hC(r);
    if (oYb(s, e?.(r))) return s;
  }
}
E();
import { createContext as Lyx } from "./react-runtime/react/esm-index-production.js";
var aYb = Lyx(!1),
  mau = "data-sidebar-item-key",
  fau = "data-sidebar-motion-scope",
  Oyx = '[data-component="workspace-sidebar"]',
  Fyx = 8,
  Byx = 1.5,
  Uyx = 2;
function lYb(t) {
  return `row:${t}`;
}
function gau() {
  const t = document.querySelector(Oyx);
  return t instanceof HTMLElement && t.getClientRects().length > 0 ? t : void 0;
}
function cYb(t) {
  return t.closest(`[${fau}]`)?.getAttribute(fau) ?? void 0;
}
function uYb(t) {
  const e = new Map(),
    n = new Set();
  for (const i of t.querySelectorAll(`[${mau}]`)) {
    const r = i.getAttribute(mau);
    if (!(r === null || !(i instanceof HTMLElement))) {
      if (e.has(r)) {
        n.add(r);
        continue;
      }
      e.set(r, {
        node: i,
        kind: "row"
      });
    }
  }
  for (const i of t.querySelectorAll("[data-sidebar-group-label]")) {
    const r = cYb(i);
    r !== void 0 && i instanceof HTMLElement && e.set(`label:${r}`, {
      node: i,
      kind: "chrome"
    });
  }
  for (const i of t.querySelectorAll("[data-sidebar-paginated-menu-toggle]")) {
    const r = cYb(i),
      s = i.closest("li");
    r !== void 0 && s instanceof HTMLElement && e.set(`more:${r}`, {
      node: s,
      kind: "chrome"
    });
  }
  return {
    elements: e,
    duplicated: n
  };
}
function dYb(t) {
  let e = 0,
    n = t;
  for (; n instanceof HTMLElement;) e += n.offsetTop, n = n.offsetParent;
  return e;
}
function hYb() {
  const t = getComputedStyle(document.documentElement),
    e = Number.parseFloat(t.getPropertyValue("--cursor-duration-slow")),
    n = t.getPropertyValue("--cursor-easing-out-strong").trim();
  return {
    duration: Number.isFinite(e) && e > 0 ? e : 200,
    easing: n === "" ? "ease-out" : n
  };
}
var qto = new WeakMap();
function vau(t, e, n) {
  qto.get(t)?.cancel(), qto.set(t, e);
  const i = () => {
    qto.get(t) === e && qto.delete(t), n?.();
  };
  e.finished.then(i, i);
}
var pYb = new WeakMap();
function zto(t, e, n) {
  let i = pYb.get(t);
  i === void 0 && (i = new Map(), pYb.set(t, i));
  let r = i.get(e);
  return r === void 0 && (r = {
    count: 0,
    previous: t.style.getPropertyValue(e)
  }, i.set(e, r), t.style.setProperty(e, n)), r.count += 1, () => {
    r.count -= 1, !(r.count > 0) && (i.delete(e), r.previous === "" ? t.style.removeProperty(e) : t.style.setProperty(e, r.previous));
  };
}
function jyx(t, e) {
  const n = [zto(t, "position", "relative"), zto(t, "z-index", "1")];
  for (let r = t.parentElement; r !== null && r !== e; r = r.parentElement) {
    const s = getComputedStyle(r).overflowY;
    if (s === "auto" || s === "scroll") break;
    (s === "hidden" || s === "clip") && r.getAnimations().length === 0 && n.push(zto(r, "overflow", "visible"));
  }
  const i = t.closest(`[${fau}]`);
  return i instanceof HTMLElement && n.push(zto(i, "z-index", "1")), () => {
    for (const r of n) r();
  };
}
var dan = new Map();
function mYb(t, e, n, i) {
  const r = t.animate([{
    height: `${e}px`,
    minHeight: 0,
    opacity: 1,
    overflow: "hidden"
  }, {
    height: "0px",
    minHeight: 0,
    opacity: 0,
    overflow: "hidden"
  }], {
    ...n,
    fill: "forwards"
  });
  return r.currentTime = i, vau(t, r), r;
}
function $yx(t) {
  for (const [e, n] of dan) {
    const i = t.get(e);
    if (i === void 0) dan.delete(e);else if (i.node !== n.node) {
      if (n.animation.playState !== "running") {
        dan.delete(e);
        continue;
      }
      n.animation = mYb(i.node, n.height, n.timing, Number(n.animation.currentTime ?? 0)), n.node = i.node;
    }
  }
}
function fYb(t) {
  return t.getClientRects().length > 0;
}
var han;
function Hyx() {
  if (han !== void 0) return;
  const t = gau();
  if (t === void 0) return;
  const {
      elements: e,
      duplicated: n
    } = uYb(t),
    i = new Map(),
    r = new Set(n);
  for (const [s, {
    node: o
  }] of e) fYb(o) ? i.set(s, dYb(o)) : r.add(s);
  han = {
    tops: i,
    skipped: r,
    settleQueued: !1
  };
}
function Wyx() {
  han === void 0 || han.settleQueued || (han.settleQueued = !0, queueMicrotask(Gyx));
}