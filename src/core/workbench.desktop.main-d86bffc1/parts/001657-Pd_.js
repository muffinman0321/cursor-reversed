function Pd_(e) {
  const t = TZ(31),
    {
      serverName: n,
      source: i,
      canChange: r,
      onChange: s,
      onOpenFile: o,
      onUninstallPlugin: a,
      uninstallPluginName: c,
      extra: l
    } = e,
    u = i.description,
    h = u !== void 0 && i.descriptionFilePath !== void 0 && o !== void 0;
  let p;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[0] = p) : p = t[0];
  const g = p;
  let f;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, t[1] = f) : f = t[1];
  const v = f;
  let b;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[2] = b) : b = t[2];
  const y = b;
  let w;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (w = {
    className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-jbqb8w cursor-ui-1ypdohk cursor-ui-1sur9pj"
  }, t[3] = w) : w = t[3];
  const E = w;
  let x;
  t[4] !== i ? (x = Qc("div", {
    className: v.className,
    style: v.style,
    children: Qc(Id_, {
      source: i
    })
  }), t[4] = i, t[5] = x) : x = t[5];
  let A;
  t[6] !== i.label ? (A = Qc($s, {
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: i.label
  }), t[6] = i.label, t[7] = A) : A = t[7];
  let M;
  t[8] !== h || t[9] !== u || t[10] !== o || t[11] !== i ? (M = h ? Qc("button", {
    type: "button",
    className: E.className,
    style: E.style,
    title: u,
    onClick: () => o(i),
    children: Qc($s, {
      size: "xs",
      color: "tertiary",
      children: Qc(P7s, {
        text: u
      })
    })
  }) : u ? Qc($s, {
    size: "xs",
    color: "tertiary",
    children: Qc(P7s, {
      text: u
    })
  }) : null, t[8] = h, t[9] = u, t[10] = o, t[11] = i, t[12] = M) : M = t[12];
  let D;
  t[13] !== l || t[14] !== A || t[15] !== M ? (D = K_("div", {
    className: y.className,
    style: y.style,
    children: [A, M, l]
  }), t[13] = l, t[14] = A, t[15] = M, t[16] = D) : D = t[16];
  let L;
  t[17] !== a || t[18] !== i.label || t[19] !== c ? (L = a !== void 0 ? Qc(Zh, {
    content: c === void 0 ? "All scopes are disabled. Uninstall the plugin to remove this server everywhere." : `All scopes are disabled. Uninstall the ${c} plugin to remove this server everywhere.`,
    placement: "top",
    children: Qc(Sr, {
      variant: "ghost",
      size: "sm",
      "aria-label": `Uninstall ${c ?? i.label} plugin`,
      onClick: a,
      children: Qc(ki, {
        name: "trash",
        size: "sm",
        "aria-hidden": !0
      })
    })
  }) : null, t[17] = a, t[18] = i.label, t[19] = c, t[20] = L) : L = t[20];
  const O = !r,
    F = `${i.isEnabled ? "Disable" : "Enable"} ${n} for ${i.label} source`;
  let H;
  t[21] !== s || t[22] !== i.isEnabled || t[23] !== O || t[24] !== F ? (H = Qc(hb, {
    checked: i.isEnabled,
    disabled: O,
    size: "md",
    "aria-label": F,
    onCheckedChange: s
  }), t[21] = s, t[22] = i.isEnabled, t[23] = O, t[24] = F, t[25] = H) : H = t[25];
  let B;
  return t[26] !== H || t[27] !== x || t[28] !== D || t[29] !== L ? (B = K_("div", {
    className: g.className,
    style: g.style,
    children: [x, D, L, H]
  }), t[26] = H, t[27] = x, t[28] = D, t[29] = L, t[30] = B) : B = t[30], B;
}
function Ld_(e) {
  const t = TZ(111),
    {
      environment: n,
      dialogOpen: i,
      onAuthenticate: r,
      onCancelAuth: s,
      onLogout: o,
      onShowOutput: a,
      onRetry: c,
      onRequestRemove: l,
      onRename: u
    } = e,
    h = n.accountKey ?? "";
  let p;
  t[0] !== h ? (p = {
    mode: "view",
    draft: h,
    confirmRemove: !1,
    pending: null
  }, t[0] = h, t[1] = p) : p = t[1];
  const [g, f] = cNe(p),
    v = Td_(null),
    b = g.mode === "edit",
    y = g.draft,
    w = g.confirmRemove,
    E = g.pending;
  let x;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (x = xe => {
    f(rt => ({
      mode: "view",
      draft: xe,
      confirmRemove: !1,
      pending: rt.pending
    }));
  }, t[2] = x) : x = t[2];
  const A = x;
  let M, D;
  t[3] !== i || t[4] !== n.accountKey ? (M = () => {
    i || A(n.accountKey ?? "");
  }, D = [i, n.accountKey, A], t[3] = i, t[4] = n.accountKey, t[5] = M, t[6] = D) : (M = t[5], D = t[6]), Aqt(M, D);
  let L, O;
  t[7] !== n.accountKey || t[8] !== b ? (L = () => {
    if (b) return;
    const xe = n.accountKey ?? "";
    f(rt => rt.draft === xe && !rt.confirmRemove ? rt : {
      ...rt,
      draft: xe,
      confirmRemove: !1
    });
  }, O = [b, n.accountKey], t[7] = n.accountKey, t[8] = b, t[9] = L, t[10] = O) : (L = t[9], O = t[10]), Aqt(L, O);
  let F, H;
  t[11] !== w || t[12] !== E ? (F = () => {
    if (!w || E === "remove") return;
    const xe = window.setTimeout(() => {
      f(Ud_);
    }, E_h);
    return () => {
      window.clearTimeout(xe);
    };
  }, H = [w, E], t[11] = w, t[12] = E, t[13] = F, t[14] = H) : (F = t[13], H = t[14]), Aqt(F, H);
  const B = n.canRemove === !0 && l !== void 0,
    G = u !== void 0 && (n.canRename === !0 || n.canRename !== !1 && n.kind === "cloud" && n.canRemove === !0),
    j = B || G;
  let q;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (q = (xe, rt) => {
    v.current === null && (v.current = xe, f(Ue => ({
      ...Ue,
      pending: xe
    })), Promise.resolve(rt()).catch(Bd_).finally(() => {
      v.current = null, f(Ue => Ue.pending === xe ? {
        ...Ue,
        pending: null
      } : Ue);
    }));
  }, t[15] = q) : q = t[15];
  const z = q;
  let Y;
  t[16] !== G || t[17] !== n || t[18] !== u || t[19] !== y ? (Y = () => {
    const xe = y.trim().toLowerCase(),
      rt = (n.accountKey ?? "").trim().toLowerCase();
    if (!G || xe === "" || xe === rt || oHs(xe)) {
      A(n.accountKey ?? "");
      return;
    }
    z("save", async () => {
      await u?.(n, xe), f(Fd_);
    });
  }, t[16] = G, t[17] = n, t[18] = u, t[19] = y, t[20] = Y) : Y = t[20];
  const Z = Y;
  let X;
  t[21] !== n.accountKey || t[22] !== Z ? (X = xe => {
    xe.key === "Enter" && (xe.preventDefault(), Z()), xe.key === "Escape" && (xe.preventDefault(), xe.stopPropagation(), A(n.accountKey ?? ""));
  }, t[21] = n.accountKey, t[22] = Z, t[23] = X) : X = t[23];
  const K = X;
  let Q;
  if (t[24] !== n.id) {
    let xe;
    t[26] === Symbol.for("react.memo_cache_sentinel") ? (xe = /[^a-zA-Z0-9_-]/g, t[26] = xe) : xe = t[26], Q = n.id.replace(xe, "-"), t[24] = n.id, t[25] = Q;
  } else Q = t[25];
  const te = `mcp-environment-${Q}`;
  let ee;
  t[27] === Symbol.for("react.memo_cache_sentinel") ? (ee = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[27] = ee) : ee = t[27];
  const ne = ee;
  let oe;
  t[28] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, t[28] = oe) : oe = t[28];
  const ce = oe;
  let le;
  t[29] === Symbol.for("react.memo_cache_sentinel") ? (le = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[29] = le) : le = t[29];
  const ue = le;
  let de;
  t[30] === Symbol.for("react.memo_cache_sentinel") ? (de = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-h8yej3 cursor-ui-euugli"
  }, t[30] = de) : de = t[30];
  const pe = de;
  let fe;
  t[31] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, t[31] = fe) : fe = t[31];
  const me = fe,
    Ce = E !== null,
    ye = n.connectProgressLabel !== void 0;
  let ke;
  e: {
    if (b) {
      ke = null;
      break e;
    }
    if (n.canReopenAuth === !0 && r !== void 0) {
      const xe = E === "authenticate";
      let rt;
      t[32] !== n || t[33] !== r ? (rt = () => z("authenticate", () => r(n)), t[32] = n, t[33] = r, t[34] = rt) : rt = t[34];
      let Ue;
      t[35] === Symbol.for("react.memo_cache_sentinel") ? (Ue = {
        name: "circle-dashed",
        modifier: "spin"
      }, t[35] = Ue) : Ue = t[35];
      let mt;
      t[36] !== Ce || t[37] !== xe || t[38] !== rt ? (mt = Qc(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: Ce,
        "aria-busy": xe,
        onClick: rt,
        leadingIcon: Ue,
        children: "Reopen"
      }), t[36] = Ce, t[37] = xe, t[38] = rt, t[39] = mt) : mt = t[39], ke = mt;
      break e;
    }
    if (ye) {
      let xe;
      t[40] !== n || t[41] !== s ? (xe = () => s?.(n), t[40] = n, t[41] = s, t[42] = xe) : xe = t[42];
      let rt;
      t[43] === Symbol.for("react.memo_cache_sentinel") ? (rt = {
        name: "circle-dashed",
        modifier: "spin"
      }, t[43] = rt) : rt = t[43];
      let Ue;
      t[44] !== Ce || t[45] !== n.connectProgressLabel || t[46] !== xe ? (Ue = Qc(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: Ce,
        onClick: xe,
        leadingIcon: rt,
        children: n.connectProgressLabel
      }), t[44] = Ce, t[45] = n.connectProgressLabel, t[46] = xe, t[47] = Ue) : Ue = t[47], ke = Ue;
      break e;
    }
    if (n.statusType === "error" && n.canRetry === !0 && c !== void 0) {
      let xe;
      t[48] !== n || t[49] !== c ? (xe = () => c(n), t[48] = n, t[49] = c, t[50] = xe) : xe = t[50];
      let rt;
      t[51] !== Ce || t[52] !== xe ? (rt = Qc(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: Ce,
        onClick: xe,
        children: "Retry"
      }), t[51] = Ce, t[52] = xe, t[53] = rt) : rt = t[53], ke = rt;
      break e;
    }
    if (n.statusType === "error" && a !== void 0) {
      let xe;
      t[54] !== Ce || t[55] !== a ? (xe = Qc(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: Ce,
        onClick: a,
        children: "Show Output"
      }), t[54] = Ce, t[55] = a, t[56] = xe) : xe = t[56], ke = xe;
      break e;
    }
    if (n.canAuthenticate && r !== void 0) {
      const xe = E === "authenticate";
      let rt;
      t[57] !== n || t[58] !== r ? (rt = () => z("authenticate", () => r(n)), t[57] = n, t[58] = r, t[59] = rt) : rt = t[59];
      let Ue;
      t[60] !== E ? (Ue = E === "authenticate" ? Qc(ki, {
        name: "circle-dashed",
        modifier: "spin",
        size: "xs",
        "aria-hidden": !0
      }) : null, t[60] = E, t[61] = Ue) : Ue = t[61];
      let mt;
      t[62] !== Ce || t[63] !== xe || t[64] !== rt || t[65] !== Ue ? (mt = K_(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: Ce,
        "aria-busy": xe,
        onClick: rt,
        children: [Ue, "Authenticate"]
      }), t[62] = Ce, t[63] = xe, t[64] = rt, t[65] = Ue, t[66] = mt) : mt = t[66], ke = mt;
      break e;
    }
    ke = null;
  }
  const Re = ke;
  let Ne;
  t[67] !== Ce || t[68] !== ye || t[69] !== n || t[70] !== b || t[71] !== o || t[72] !== E ? (Ne = !b && n.canLogout && o !== void 0 && n.statusType !== "needsAuth" && !ye && n.canReopenAuth !== !0 ? K_(Sr, {
    variant: "ghost",
    size: "sm",
    disabled: Ce,
    "aria-busy": E === "logout",
    "aria-label": `Log out of ${n.label} environment`,
    onClick: () => z("logout", () => o(n)),
    children: [E === "logout" ? Qc(ki, {
      name: "circle-dashed",
      modifier: "spin",
      size: "xs",
      "aria-hidden": !0
    }) : null, "Logout"]
  }) : null, t[67] = Ce, t[68] = ye, t[69] = n, t[70] = b, t[71] = o, t[72] = E, t[73] = Ne) : Ne = t[73];
  const Ke = Ne;
  let qe;
  t[74] !== Ce || t[75] !== B || t[76] !== w || t[77] !== n || t[78] !== b || t[79] !== l || t[80] !== E ? (qe = b && B ? K_(Sr, {
    variant: "secondary",
    tone: "danger",
    size: "sm",
    disabled: Ce,
    "aria-busy": E === "remove",
    "aria-label": w ? `Confirm removing ${n.label} account` : `Remove ${n.label} account`,
    onClick: () => {
      if (!w) {
        f(Od_);
        return;
      }
      z("remove", () => l?.(n));
    },
    onKeyDown: xe => {
      xe.key === "Escape" && (xe.preventDefault(), xe.stopPropagation(), A(n.accountKey ?? ""));
    },
    children: [E === "remove" ? Qc(ki, {
      name: "circle-dashed",
      modifier: "spin",
      size: "xs",
      "aria-hidden": !0
    }) : null, w ? "Confirm Remove" : "Remove"]
  }) : null, t[74] = Ce, t[75] = B, t[76] = w, t[77] = n, t[78] = b, t[79] = l, t[80] = E, t[81] = qe) : qe = t[81];
  const je = qe;
  let it;
  t[82] !== n.errorDetail || t[83] !== n.statusLabel || t[84] !== n.statusType ? (it = n.statusType === "error" && n.errorDetail !== void 0 && n.errorDetail !== "" ? Qc(Zh, {
    content: n.errorDetail,
    placement: "top",
    children: K_($s, {
      size: "xs",
      color: "tertiary",
      truncate: !0,
      children: [n.statusLabel, " \xB7 ", n.errorDetail]
    })
  }) : Qc($s, {
    size: "xs",
    color: "tertiary",
    truncate: !0,
    children: n.statusLabel
  }), t[82] = n.errorDetail, t[83] = n.statusLabel, t[84] = n.statusType, t[85] = it) : it = t[85];
  const Ge = it,
    Xe = n.kind === "remote" ? "server" : n.kind === "cloud" ? "cloud" : "laptop";
  let Be;
  t[86] !== Xe ? (Be = Qc("div", {
    className: ce.className,
    style: ce.style,
    children: Qc(ki, {
      name: Xe,
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), t[86] = Xe, t[87] = Be) : Be = t[87];
  let dt;
  t[88] !== Ce || t[89] !== j || t[90] !== G || t[91] !== n.label || t[92] !== K || t[93] !== b || t[94] !== te || t[95] !== E || t[96] !== y || t[97] !== Z ? (dt = j && b && G ? K_("div", {
    className: pe.className,
    style: pe.style,
    children: [Qc("div", {
      style: {
        width: S_h(y),
        minWidth: "8ch",
        maxWidth: "100%",
        overflow: "hidden",
        flexGrow: 0,
        flexShrink: 1
      },
      children: Qc(tte, {
        size: "md",
        autoFocus: !0,
        "aria-label": `Rename ${n.label} account`,
        value: y,
        onChange: xe => f(rt => ({
          ...rt,
          draft: xe.target.value
        })),
        onKeyDown: K
      })
    }), Qc(rp, {
      icon: "check",
      size: "sm",
      frame: "content",
      disabled: Ce,
      "aria-busy": E === "save",
      "aria-label": `Save ${n.label} account name`,
      onClick: Z
    })]
  }) : j ? K_("div", {
    className: pe.className,
    style: pe.style,
    children: [Qc($s, {
      id: te,
      size: "sm",
      weight: "medium",
      truncate: !0,
      children: n.label
    }), Qc(rp, {
      icon: "pencil-square",
      size: "sm",
      frame: "content",
      disabled: Ce,
      "aria-expanded": !1,
      "aria-label": `Edit ${n.label} account`,
      onClick: () => f(Nd_)
    })]
  }) : Qc($s, {
    id: te,
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: n.label
  }), t[88] = Ce, t[89] = j, t[90] = G, t[91] = n.label, t[92] = K, t[93] = b, t[94] = te, t[95] = E, t[96] = y, t[97] = Z, t[98] = dt) : dt = t[98];
  let et;
  t[99] !== Ge || t[100] !== dt ? (et = K_("div", {
    className: ue.className,
    style: ue.style,
    children: [dt, Ge]
  }), t[99] = Ge, t[100] = dt, t[101] = et) : et = t[101];
  let Qe;
  t[102] !== b || t[103] !== Ke || t[104] !== Re || t[105] !== je ? (Qe = b ? je !== null ? Qc("div", {
    className: me.className,
    style: me.style,
    children: je
  }) : null : K_(n5n, {
    children: [Ke, Re]
  }), t[102] = b, t[103] = Ke, t[104] = Re, t[105] = je, t[106] = Qe) : Qe = t[106];
  let lt;
  return t[107] !== Be || t[108] !== et || t[109] !== Qe ? (lt = K_("div", {
    className: ne.className,
    style: ne.style,
    children: [Be, et, Qe]
  }), t[107] = Be, t[108] = et, t[109] = Qe, t[110] = lt) : lt = t[110], lt;
}
function Nd_(e) {
  return {
    ...e,
    mode: "edit",
    confirmRemove: !1
  };
}
function Od_(e) {
  return {
    ...e,
    confirmRemove: !0
  };
}
function Fd_(e) {
  return {
    ...e,
    mode: "view",
    confirmRemove: !1
  };
}
function Bd_() {}
function Ud_(e) {
  return e.confirmRemove && e.pending !== "remove" ? {
    ...e,
    confirmRemove: !1
  } : e;
}
function k_h(e) {
  switch (e) {
    case "server":
      return u4;
    case "client":
      return R_h;
    case "undecided":
      return M_h;
  }
}
function $d_(e) {
  return e === "server" ? u4 : k_h(e).toLowerCase();
}
function Hd_(e, t) {
  switch (e) {
    case "team_admin_required":
      return `${u4} can reach it. A team MCP admin decides where this team's servers run.`;
    case "awaiting_confirmation":
      return t === !0 ? `${u4} reached it once and will check again before running it there.` : `${u4} reached it once and will check again before running it there. Tool calls run from this machine until then.`;
    case "grant_not_refreshable":
      return t === !0 ? `${u4} can reach it, but the sign-in stored there can't be renewed without you.` : `${u4} can reach it, but the sign-in stored there can't be renewed without you, so tool calls stay on this machine.`;
    case "refresh_unavailable_on_mcp_tool":
      return t === !0 ? `${u4} can reach it, but can't renew this server's sign-in.` : `${u4} can reach it, but can't renew this server's sign-in, so tool calls stay on this machine.`;
    case "registration_unavailable":
      return t === !0 ? `${u4} can reach it, but can't sign in to it yet.` : `${u4} can reach it, but can't sign in to it yet, so it keeps running from this machine.`;
    default:
      return `${u4} can reach it. Sign in there to run it from ${u4}.`;
  }
}
function Wd_(e) {
  return e.value !== "undecided" ? "Move to this machine" : e.probe === "unreachable" && e.probeReason === "hosted_dial_failures" ? "Keep it on this machine" : "Run it on this machine";
}
function Gd_(e) {
  const t = [];
  if (e.declaredIn !== void 0) t.push(`Declared in ${e.declaredIn.label}: ${$d_(e.value)}.`), e.alsoHeldOnServer && t.push("Cursor's servers also hold a sign-in for this URL; this machine runs it.");else if (e.source === "team_default") t.push(D_h);else if (e.value === "undecided") switch (e.probe) {
    case "server_capable":
      t.push(Hd_(e.probeReason, e.noLocalCopy));
      break;
    case "unreachable":
    case "inconclusive":
      t.push(e.probeReason !== "hosted_dial_failures" ? "Cursor's servers couldn't reach this server." : e.noLocalCopy === !0 ? `${u4} ran it but couldn't reach it reliably.` : `${u4} ran it but couldn't reach it reliably, so it's back on this machine for now.`);
      break;
    case "none":
      t.push("Cursor hasn't checked where this server can run yet.");
      break;
  } else if (e.source === "client_probe") t.push(e.noLocalCopy === !0 ? `Cursor's servers could not reach it. ${Lwo}` : "Cursor's servers could not reach it; this machine did.");else if (e.value === "server") t.push(e.serverHoldsGrant === !1 ? "Tool calls run from Cursor's servers; no sign-in needed." : "Tool calls run from Cursor's servers with a grant stored there.");else {
    const i = e.noLocalCopy === !0 ? Lwo : "Tool calls run from this machine.";
    e.canSignInOnServer ? e.serverNeedsSignIn === !1 ? t.push(`${i} It needs no sign-in, so ${u4} can run it instead.`) : t.push(`${i} Sign in on Cursor's servers to run it there.`) : t.push(i);
  }
  const n = e.noLocalCopy === !0 ? N_h : L_h;
  return e.value === "client" && e.canResetPlacement === !0 ? t.push(`${n} Reset placement to change that.`) : e.value === "client" && e.resetNeedsTeamAdmin === !0 && t.push(`${n} A team MCP admin can reset its placement.`), e.overriddenByTeam && t.push("Your team's default overrides the declared placement."), t.join(" ");
}
function jd_(e) {
  const t = TZ(12),
    {
      server: n,
      onAddToComputer: i
    } = e,
    [r, s] = cNe(!1);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[0] = o) : o = t[0];
  const a = o;
  let c;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, t[1] = c) : c = t[1];
  const l = c;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-uk3077 cursor-ui-137clkk cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, t[3] = p) : p = t[3];
  const g = p;
  let f;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (f = Qc("div", {
    className: l.className,
    style: l.style,
    children: Qc(ki, {
      name: "laptop",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), t[4] = f) : f = t[4];
  let v;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (v = K_("div", {
    className: h.className,
    style: h.style,
    children: [Qc($s, {
      size: "sm",
      weight: "medium",
      truncate: !0,
      children: "Run it on this computer"
    }), Qc($s, {
      size: "xs",
      color: "tertiary",
      children: "Adds it to ~/.cursor/mcp.json, where you review it first."
    })]
  }), t[5] = v) : v = t[5];
  let b;
  t[6] !== i || t[7] !== n ? (b = () => {
    s(!0), Promise.resolve(i(n)).finally(() => s(!1));
  }, t[6] = i, t[7] = n, t[8] = b) : b = t[8];
  let y;
  return t[9] !== r || t[10] !== b ? (y = K_("div", {
    className: a.className,
    style: a.style,
    children: [f, v, Qc("div", {
      className: g.className,
      style: g.style,
      children: Qc(Sr, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: r,
        "aria-busy": r,
        onClick: b,
        children: "Add to this computer"
      })
    })]
  }), t[9] = r, t[10] = b, t[11] = y) : y = t[11], y;
}
function Vd_(e) {
  const t = TZ(57),
    {
      server: n,
      placement: i,
      onSetPlacement: r,
      onSignInOnServer: s,
      onResetPlacement: o,
      onOpenDeclaration: a
    } = e;
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[0] = c) : c = t[0];
  const l = c;
  let u;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, t[1] = u) : u = t[1];
  const h = u;
  let p;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[2] = p) : p = t[2];
  const g = p;
  let f;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-uk3077 cursor-ui-137clkk cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, t[3] = f) : f = t[3];
  const v = f;
  let b;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (b = {
    className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-jbqb8w cursor-ui-1ypdohk cursor-ui-1sur9pj"
  }, t[4] = b) : b = t[4];
  const y = b,
    w = i.isUpdating === !0;
  let E;
  t[5] !== i ? (E = Gd_(i), t[5] = i, t[6] = E) : E = t[6];
  const x = E,
    A = i.declaredIn?.canOpen === !0 && a !== void 0;
  let M;
  t[7] !== w || t[8] !== r || t[9] !== i || t[10] !== n ? (M = i.canMoveToClient && r !== void 0 ? Qc(Sr, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: w,
    "aria-busy": w,
    onClick: () => void r(n, "client"),
    children: Wd_(i)
  }) : null, t[7] = w, t[8] = r, t[9] = i, t[10] = n, t[11] = M) : M = t[11];
  const D = M;
  let L;
  t[12] !== w || t[13] !== r || t[14] !== i.canMoveToServer || t[15] !== i.value || t[16] !== n ? (L = i.canMoveToServer && r !== void 0 ? Qc(Sr, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: w,
    "aria-busy": w,
    onClick: () => void r(n, "server"),
    children: i.value === "undecided" ? `Run on ${u4}` : `Move to ${u4}`
  }) : null, t[12] = w, t[13] = r, t[14] = i.canMoveToServer, t[15] = i.value, t[16] = n, t[17] = L) : L = t[17];
  const O = L;
  let F;
  t[18] !== w || t[19] !== s || t[20] !== i.canSignInOnServer || t[21] !== i.serverNeedsSignIn || t[22] !== n ? (F = i.canSignInOnServer && s !== void 0 ? Qc(Sr, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: w,
    onClick: () => void s(n),
    children: i.serverNeedsSignIn === !1 ? `Run on ${u4}` : `Sign in on ${u4}`
  }) : null, t[18] = w, t[19] = s, t[20] = i.canSignInOnServer, t[21] = i.serverNeedsSignIn, t[22] = n, t[23] = F) : F = t[23];
  const H = F;
  let B;
  t[24] !== w || t[25] !== o || t[26] !== i.canResetPlacement || t[27] !== n ? (B = i.canResetPlacement === !0 && o !== void 0 ? Qc(Sr, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: w,
    "aria-busy": w,
    onClick: () => void o(n),
    children: P_h
  }) : null, t[24] = w, t[25] = o, t[26] = i.canResetPlacement, t[27] = n, t[28] = B) : B = t[28];
  const G = B,
    j = l.className,
    q = l.style,
    z = i.value;
  let Y;
  t[29] !== w || t[30] !== i.value ? (Y = Qc("div", {
    className: h.className,
    style: h.style,
    children: w ? Qc(ki, {
      name: "circle-dashed",
      modifier: "spin",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    }) : Qc(ki, {
      name: i.value === "server" ? "cloud" : i.value === "client" ? "laptop" : "circle-dashed",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), t[29] = w, t[30] = i.value, t[31] = Y) : Y = t[31];
  const Z = g.className,
    X = g.style;
  let K;
  t[32] !== i.value ? (K = k_h(i.value), t[32] = i.value, t[33] = K) : K = t[33];
  let Q;
  t[34] !== K ? (Q = Qc($s, {
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: K
  }), t[34] = K, t[35] = Q) : Q = t[35];
  let te;
  t[36] !== A || t[37] !== x || t[38] !== a || t[39] !== i.declaredIn?.label ? (te = A ? Qc("button", {
    type: "button",
    className: y.className,
    style: y.style,
    title: `Open ${i.declaredIn?.label ?? "the config file"}`,
    onClick: a,
    children: K_($s, {
      size: "xs",
      color: "tertiary",
      children: [x, " Open file."]
    })
  }) : Qc($s, {
    size: "xs",
    color: "tertiary",
    children: x
  }), t[36] = A, t[37] = x, t[38] = a, t[39] = i.declaredIn?.label, t[40] = te) : te = t[40];
  let ee;
  t[41] !== i.errorDetail ? (ee = i.errorDetail !== void 0 && i.errorDetail !== "" ? Qc($s, {
    size: "xs",
    color: "red",
    children: i.errorDetail
  }) : null, t[41] = i.errorDetail, t[42] = ee) : ee = t[42];
  let ne;
  t[43] !== Q || t[44] !== te || t[45] !== ee ? (ne = K_("div", {
    className: Z,
    style: X,
    children: [Q, te, ee]
  }), t[43] = Q, t[44] = te, t[45] = ee, t[46] = ne) : ne = t[46];
  let oe;
  t[47] !== D || t[48] !== O || t[49] !== G || t[50] !== H ? (oe = D !== null || O !== null || H !== null || G !== null ? K_("div", {
    className: v.className,
    style: v.style,
    children: [G, H, O, D]
  }) : null, t[47] = D, t[48] = O, t[49] = G, t[50] = H, t[51] = oe) : oe = t[51];
  let ce;
  return t[52] !== i.value || t[53] !== Y || t[54] !== ne || t[55] !== oe ? (ce = K_("div", {
    className: j,
    style: q,
    "data-testid": "mcp-placement-cell",
    "data-placement": z,
    children: [Y, ne, oe]
  }), t[52] = i.value, t[53] = Y, t[54] = ne, t[55] = oe, t[56] = ce) : ce = t[56], ce;
}
function qd_(e) {
  if (e.teamRow && !e.viewerCanDecide) return e.state === "override" ? {
    kind: "caption",
    caption: W_h
  } : void 0;
  switch (e.state) {
    case "server":
      return {
        kind: "switch",
        checked: !1,
        locked: !e.viewerCanDecide,
        caption: F_h
      };
    case "unreachable_offer":
      return {
        kind: "switch",
        checked: !1,
        locked: !e.viewerCanDecide,
        caption: $_h
      };
    case "override":
      return {
        kind: "switch",
        checked: !0,
        locked: !e.viewerCanDecide,
        caption: B_h
      };
    case "unreachable":
      return {
        kind: "switch",
        checked: !0,
        locked: !0,
        caption: U_h
      };
    case "pending":
      return {
        kind: "switch",
        checked: !0,
        locked: !0,
        caption: H_h
      };
    case "team_default":
      return {
        kind: "switch",
        checked: !0,
        locked: !0,
        caption: G_h
      };
    case "declared":
      return {
        kind: "switch",
        checked: e.declared?.value !== "server",
        locked: !0,
        caption: `Set in ${e.declared?.label ?? "its config"}.`
      };
  }
}
function zd_(e) {
  const t = TZ(31),
    {
      server: n,
      model: i,
      view: r,
      onSetRunLocally: s,
      onOpenDeclaration: o
    } = e;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, t[0] = a) : a = t[0];
  const c = a;
  let l;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, t[1] = l) : l = t[1];
  const u = l;
  let h;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, t[2] = h) : h = t[2];
  const p = h;
  let g;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (g = {
    className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-jbqb8w cursor-ui-1ypdohk cursor-ui-1sur9pj"
  }, t[3] = g) : g = t[3];
  const f = g,
    v = i.isUpdating === !0,
    b = i.state === "declared" && i.declared?.canOpen === !0 && o !== void 0;
  let y;
  t[4] !== v ? (y = Qc("div", {
    className: u.className,
    style: u.style,
    children: v ? Qc(ki, {
      name: "circle-dashed",
      modifier: "spin",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    }) : Qc(ki, {
      name: "laptop",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), t[4] = v, t[5] = y) : y = t[5];
  let w;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (w = Qc($s, {
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: O_h
  }), t[6] = w) : w = t[6];
  let E;
  t[7] !== b || t[8] !== i.declared?.label || t[9] !== o || t[10] !== r.caption ? (E = b ? Qc("button", {
    type: "button",
    className: f.className,
    style: f.style,
    title: `Open ${i.declared?.label ?? "the config file"}`,
    onClick: o,
    children: K_($s, {
      size: "xs",
      color: "tertiary",
      children: [r.caption, " Open file."]
    })
  }) : Qc($s, {
    size: "xs",
    color: "tertiary",
    children: r.caption
  }), t[7] = b, t[8] = i.declared?.label, t[9] = o, t[10] = r.caption, t[11] = E) : E = t[11];
  let x;
  t[12] !== i.errorDetail ? (x = i.errorDetail !== void 0 && i.errorDetail !== "" ? Qc($s, {
    size: "xs",
    color: "red",
    children: i.errorDetail
  }) : null, t[12] = i.errorDetail, t[13] = x) : x = t[13];
  let A;
  t[14] !== E || t[15] !== x ? (A = K_("div", {
    className: p.className,
    style: p.style,
    children: [w, E, x]
  }), t[14] = E, t[15] = x, t[16] = A) : A = t[16];
  const M = r.locked || v || s === void 0,
    D = `Run ${n.name} locally`;
  let L;
  t[17] !== s || t[18] !== n ? (L = H => void s?.(n, H), t[17] = s, t[18] = n, t[19] = L) : L = t[19];
  let O;
  t[20] !== v || t[21] !== M || t[22] !== D || t[23] !== L || t[24] !== r.checked ? (O = Qc(hb, {
    checked: r.checked,
    disabled: M,
    size: "md",
    "aria-label": D,
    "aria-busy": v,
    onCheckedChange: L
  }), t[20] = v, t[21] = M, t[22] = D, t[23] = L, t[24] = r.checked, t[25] = O) : O = t[25];
  let F;
  return t[26] !== i.state || t[27] !== O || t[28] !== y || t[29] !== A ? (F = K_("div", {
    className: c.className,
    style: c.style,
    "data-testid": "mcp-run-locally",
    "data-state": i.state,
    children: [y, A, O]
  }), t[26] = i.state, t[27] = O, t[28] = y, t[29] = A, t[30] = F) : F = t[30], F;
}