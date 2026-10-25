function X5k(t) {
  const e = Zae(31),
    {
      serverName: n,
      source: i,
      canChange: r,
      onChange: s,
      onOpenFile: o,
      onUninstallPlugin: a,
      uninstallPluginName: l,
      extra: c
    } = t,
    u = i.description,
    d = u !== void 0 && i.descriptionFilePath !== void 0 && o !== void 0;
  let h;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[0] = h) : h = e[0];
  const p = h;
  let f;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[2] = _) : _ = e[2];
  const b = _;
  let y;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (y = {
    className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-jbqb8w cursor-ui-1ypdohk cursor-ui-1sur9pj"
  }, e[3] = y) : y = e[3];
  const S = y;
  let k;
  e[4] !== i ? (k = eu("div", {
    className: g.className,
    style: g.style,
    children: eu(G5k, {
      source: i
    })
  }), e[4] = i, e[5] = k) : k = e[5];
  let w;
  e[6] !== i.label ? (w = eu(Jt, {
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: i.label
  }), e[6] = i.label, e[7] = w) : w = e[7];
  let T;
  e[8] !== d || e[9] !== u || e[10] !== o || e[11] !== i ? (T = d ? eu("button", {
    type: "button",
    className: S.className,
    style: S.style,
    title: u,
    onClick: () => o(i),
    children: eu(Jt, {
      size: "xs",
      color: "tertiary",
      children: eu(zwt, {
        text: u
      })
    })
  }) : u ? eu(Jt, {
    size: "xs",
    color: "tertiary",
    children: eu(zwt, {
      text: u
    })
  }) : null, e[8] = d, e[9] = u, e[10] = o, e[11] = i, e[12] = T) : T = e[12];
  let I;
  e[13] !== c || e[14] !== w || e[15] !== T ? (I = sS("div", {
    className: b.className,
    style: b.style,
    children: [w, T, c]
  }), e[13] = c, e[14] = w, e[15] = T, e[16] = I) : I = e[16];
  let A;
  e[17] !== a || e[18] !== i.label || e[19] !== l ? (A = a !== void 0 ? eu(Cs, {
    content: l === void 0 ? "All scopes are disabled. Uninstall the plugin to remove this server everywhere." : `All scopes are disabled. Uninstall the ${l} plugin to remove this server everywhere.`,
    placement: "top",
    children: eu(Fn, {
      variant: "ghost",
      size: "sm",
      "aria-label": `Uninstall ${l ?? i.label} plugin`,
      onClick: a,
      children: eu($t, {
        name: "trash",
        size: "sm",
        "aria-hidden": !0
      })
    })
  }) : null, e[17] = a, e[18] = i.label, e[19] = l, e[20] = A) : A = e[20];
  const P = !r,
    M = `${i.isEnabled ? "Disable" : "Enable"} ${n} for ${i.label} source`;
  let N;
  e[21] !== s || e[22] !== i.isEnabled || e[23] !== P || e[24] !== M ? (N = eu(Tv, {
    checked: i.isEnabled,
    disabled: P,
    size: "md",
    "aria-label": M,
    onCheckedChange: s
  }), e[21] = s, e[22] = i.isEnabled, e[23] = P, e[24] = M, e[25] = N) : N = e[25];
  let O;
  return e[26] !== N || e[27] !== k || e[28] !== I || e[29] !== A ? (O = sS("div", {
    className: p.className,
    style: p.style,
    children: [k, I, A, N]
  }), e[26] = N, e[27] = k, e[28] = I, e[29] = A, e[30] = O) : O = e[30], O;
}
function Q5k(t) {
  const e = Zae(111),
    {
      environment: n,
      dialogOpen: i,
      onAuthenticate: r,
      onCancelAuth: s,
      onLogout: o,
      onShowOutput: a,
      onRetry: l,
      onRequestRemove: c,
      onRename: u
    } = t,
    d = n.accountKey ?? "";
  let h;
  e[0] !== d ? (h = {
    mode: "view",
    draft: d,
    confirmRemove: !1,
    pending: null
  }, e[0] = d, e[1] = h) : h = e[1];
  const [p, f] = nze(h),
    g = H5k(null),
    _ = p.mode === "edit",
    b = p.draft,
    y = p.confirmRemove,
    S = p.pending;
  let k;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = we => {
    f($e => ({
      mode: "view",
      draft: we,
      confirmRemove: !1,
      pending: $e.pending
    }));
  }, e[2] = k) : k = e[2];
  const w = k;
  let T, I;
  e[3] !== i || e[4] !== n.accountKey ? (T = () => {
    i || w(n.accountKey ?? "");
  }, I = [i, n.accountKey, w], e[3] = i, e[4] = n.accountKey, e[5] = T, e[6] = I) : (T = e[5], I = e[6]), kAn(T, I);
  let A, P;
  e[7] !== n.accountKey || e[8] !== _ ? (A = () => {
    if (_) return;
    const we = n.accountKey ?? "";
    f($e => $e.draft === we && !$e.confirmRemove ? $e : {
      ...$e,
      draft: we,
      confirmRemove: !1
    });
  }, P = [_, n.accountKey], e[7] = n.accountKey, e[8] = _, e[9] = A, e[10] = P) : (A = e[9], P = e[10]), kAn(A, P);
  let M, N;
  e[11] !== y || e[12] !== S ? (M = () => {
    if (!y || S === "remove") return;
    const we = window.setTimeout(() => {
      f(nFk);
    }, Idf);
    return () => {
      window.clearTimeout(we);
    };
  }, N = [y, S], e[11] = y, e[12] = S, e[13] = M, e[14] = N) : (M = e[13], N = e[14]), kAn(M, N);
  const O = n.canRemove === !0 && c !== void 0,
    U = u !== void 0 && (n.canRename === !0 || n.canRename !== !1 && n.kind === "cloud" && n.canRemove === !0),
    j = O || U;
  let $;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? ($ = (we, $e) => {
    g.current === null && (g.current = we, f(Le => ({
      ...Le,
      pending: we
    })), Promise.resolve($e()).catch(tFk).finally(() => {
      g.current = null, f(Le => Le.pending === we ? {
        ...Le,
        pending: null
      } : Le);
    }));
  }, e[15] = $) : $ = e[15];
  const H = $;
  let W;
  e[16] !== U || e[17] !== n || e[18] !== u || e[19] !== b ? (W = () => {
    const we = b.trim().toLowerCase(),
      $e = (n.accountKey ?? "").trim().toLowerCase();
    if (!U || we === "" || we === $e || jYr(we)) {
      w(n.accountKey ?? "");
      return;
    }
    H("save", async () => {
      await u?.(n, we), f(eFk);
    });
  }, e[16] = U, e[17] = n, e[18] = u, e[19] = b, e[20] = W) : W = e[20];
  const z = W;
  let K;
  e[21] !== n.accountKey || e[22] !== z ? (K = we => {
    we.key === "Enter" && (we.preventDefault(), z()), we.key === "Escape" && (we.preventDefault(), we.stopPropagation(), w(n.accountKey ?? ""));
  }, e[21] = n.accountKey, e[22] = z, e[23] = K) : K = e[23];
  const G = K;
  let Y;
  if (e[24] !== n.id) {
    let we;
    e[26] === Symbol.for("react.memo_cache_sentinel") ? (we = /[^a-zA-Z0-9_-]/g, e[26] = we) : we = e[26], Y = n.id.replace(we, "-"), e[24] = n.id, e[25] = Y;
  } else Y = e[25];
  const Q = `mcp-environment-${Y}`;
  let X;
  e[27] === Symbol.for("react.memo_cache_sentinel") ? (X = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[27] = X) : X = e[27];
  const ee = X;
  let te;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (te = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, e[28] = te) : te = e[28];
  const ie = te;
  let re;
  e[29] === Symbol.for("react.memo_cache_sentinel") ? (re = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[29] = re) : re = e[29];
  const se = re;
  let oe;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (oe = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-h8yej3 cursor-ui-euugli"
  }, e[30] = oe) : oe = e[30];
  const le = oe;
  let ce;
  e[31] === Symbol.for("react.memo_cache_sentinel") ? (ce = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, e[31] = ce) : ce = e[31];
  const ae = ce,
    de = S !== null,
    ue = n.connectProgressLabel !== void 0;
  let pe;
  e: {
    if (_) {
      pe = null;
      break e;
    }
    if (n.canReopenAuth === !0 && r !== void 0) {
      const we = S === "authenticate";
      let $e;
      e[32] !== n || e[33] !== r ? ($e = () => H("authenticate", () => r(n)), e[32] = n, e[33] = r, e[34] = $e) : $e = e[34];
      let Le;
      e[35] === Symbol.for("react.memo_cache_sentinel") ? (Le = {
        name: "circle-dashed",
        modifier: "spin"
      }, e[35] = Le) : Le = e[35];
      let qe;
      e[36] !== de || e[37] !== we || e[38] !== $e ? (qe = eu(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: de,
        "aria-busy": we,
        onClick: $e,
        leadingIcon: Le,
        children: "Reopen"
      }), e[36] = de, e[37] = we, e[38] = $e, e[39] = qe) : qe = e[39], pe = qe;
      break e;
    }
    if (ue) {
      let we;
      e[40] !== n || e[41] !== s ? (we = () => s?.(n), e[40] = n, e[41] = s, e[42] = we) : we = e[42];
      let $e;
      e[43] === Symbol.for("react.memo_cache_sentinel") ? ($e = {
        name: "circle-dashed",
        modifier: "spin"
      }, e[43] = $e) : $e = e[43];
      let Le;
      e[44] !== de || e[45] !== n.connectProgressLabel || e[46] !== we ? (Le = eu(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: de,
        onClick: we,
        leadingIcon: $e,
        children: n.connectProgressLabel
      }), e[44] = de, e[45] = n.connectProgressLabel, e[46] = we, e[47] = Le) : Le = e[47], pe = Le;
      break e;
    }
    if (n.statusType === "error" && n.canRetry === !0 && l !== void 0) {
      let we;
      e[48] !== n || e[49] !== l ? (we = () => l(n), e[48] = n, e[49] = l, e[50] = we) : we = e[50];
      let $e;
      e[51] !== de || e[52] !== we ? ($e = eu(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: de,
        onClick: we,
        children: "Retry"
      }), e[51] = de, e[52] = we, e[53] = $e) : $e = e[53], pe = $e;
      break e;
    }
    if (n.statusType === "error" && a !== void 0) {
      let we;
      e[54] !== de || e[55] !== a ? (we = eu(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: de,
        onClick: a,
        children: "Show Output"
      }), e[54] = de, e[55] = a, e[56] = we) : we = e[56], pe = we;
      break e;
    }
    if (n.canAuthenticate && r !== void 0) {
      const we = S === "authenticate";
      let $e;
      e[57] !== n || e[58] !== r ? ($e = () => H("authenticate", () => r(n)), e[57] = n, e[58] = r, e[59] = $e) : $e = e[59];
      let Le;
      e[60] !== S ? (Le = S === "authenticate" ? eu($t, {
        name: "circle-dashed",
        modifier: "spin",
        size: "xs",
        "aria-hidden": !0
      }) : null, e[60] = S, e[61] = Le) : Le = e[61];
      let qe;
      e[62] !== de || e[63] !== we || e[64] !== $e || e[65] !== Le ? (qe = sS(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: de,
        "aria-busy": we,
        onClick: $e,
        children: [Le, "Authenticate"]
      }), e[62] = de, e[63] = we, e[64] = $e, e[65] = Le, e[66] = qe) : qe = e[66], pe = qe;
      break e;
    }
    pe = null;
  }
  const me = pe;
  let fe;
  e[67] !== de || e[68] !== ue || e[69] !== n || e[70] !== _ || e[71] !== o || e[72] !== S ? (fe = !_ && n.canLogout && o !== void 0 && n.statusType !== "needsAuth" && !ue && n.canReopenAuth !== !0 ? sS(Fn, {
    variant: "ghost",
    size: "sm",
    disabled: de,
    "aria-busy": S === "logout",
    "aria-label": `Log out of ${n.label} environment`,
    onClick: () => H("logout", () => o(n)),
    children: [S === "logout" ? eu($t, {
      name: "circle-dashed",
      modifier: "spin",
      size: "xs",
      "aria-hidden": !0
    }) : null, "Logout"]
  }) : null, e[67] = de, e[68] = ue, e[69] = n, e[70] = _, e[71] = o, e[72] = S, e[73] = fe) : fe = e[73];
  const be = fe;
  let ge;
  e[74] !== de || e[75] !== O || e[76] !== y || e[77] !== n || e[78] !== _ || e[79] !== c || e[80] !== S ? (ge = _ && O ? sS(Fn, {
    variant: "secondary",
    tone: "danger",
    size: "sm",
    disabled: de,
    "aria-busy": S === "remove",
    "aria-label": y ? `Confirm removing ${n.label} account` : `Remove ${n.label} account`,
    onClick: () => {
      if (!y) {
        f(J5k);
        return;
      }
      H("remove", () => c?.(n));
    },
    onKeyDown: we => {
      we.key === "Escape" && (we.preventDefault(), we.stopPropagation(), w(n.accountKey ?? ""));
    },
    children: [S === "remove" ? eu($t, {
      name: "circle-dashed",
      modifier: "spin",
      size: "xs",
      "aria-hidden": !0
    }) : null, y ? "Confirm Remove" : "Remove"]
  }) : null, e[74] = de, e[75] = O, e[76] = y, e[77] = n, e[78] = _, e[79] = c, e[80] = S, e[81] = ge) : ge = e[81];
  const _e = ge;
  let Ee;
  e[82] !== n.errorDetail || e[83] !== n.statusLabel || e[84] !== n.statusType ? (Ee = n.statusType === "error" && n.errorDetail !== void 0 && n.errorDetail !== "" ? eu(Cs, {
    content: n.errorDetail,
    placement: "top",
    children: sS(Jt, {
      size: "xs",
      color: "tertiary",
      truncate: !0,
      children: [n.statusLabel, " \xB7 ", n.errorDetail]
    })
  }) : eu(Jt, {
    size: "xs",
    color: "tertiary",
    truncate: !0,
    children: n.statusLabel
  }), e[82] = n.errorDetail, e[83] = n.statusLabel, e[84] = n.statusType, e[85] = Ee) : Ee = e[85];
  const ye = Ee,
    Te = n.kind === "remote" ? "server" : n.kind === "cloud" ? "cloud" : "laptop";
  let Ce;
  e[86] !== Te ? (Ce = eu("div", {
    className: ie.className,
    style: ie.style,
    children: eu($t, {
      name: Te,
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), e[86] = Te, e[87] = Ce) : Ce = e[87];
  let De;
  e[88] !== de || e[89] !== j || e[90] !== U || e[91] !== n.label || e[92] !== G || e[93] !== _ || e[94] !== Q || e[95] !== S || e[96] !== b || e[97] !== z ? (De = j && _ && U ? sS("div", {
    className: le.className,
    style: le.style,
    children: [eu("div", {
      style: {
        width: kdf(b),
        minWidth: "8ch",
        maxWidth: "100%",
        overflow: "hidden",
        flexGrow: 0,
        flexShrink: 1
      },
      children: eu(ww, {
        size: "md",
        autoFocus: !0,
        "aria-label": `Rename ${n.label} account`,
        value: b,
        onChange: we => f($e => ({
          ...$e,
          draft: we.target.value
        })),
        onKeyDown: G
      })
    }), eu(co, {
      icon: "check",
      size: "sm",
      frame: "content",
      disabled: de,
      "aria-busy": S === "save",
      "aria-label": `Save ${n.label} account name`,
      onClick: z
    })]
  }) : j ? sS("div", {
    className: le.className,
    style: le.style,
    children: [eu(Jt, {
      id: Q,
      size: "sm",
      weight: "medium",
      truncate: !0,
      children: n.label
    }), eu(co, {
      icon: "pencil-square",
      size: "sm",
      frame: "content",
      disabled: de,
      "aria-expanded": !1,
      "aria-label": `Edit ${n.label} account`,
      onClick: () => f(Z5k)
    })]
  }) : eu(Jt, {
    id: Q,
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: n.label
  }), e[88] = de, e[89] = j, e[90] = U, e[91] = n.label, e[92] = G, e[93] = _, e[94] = Q, e[95] = S, e[96] = b, e[97] = z, e[98] = De) : De = e[98];
  let Re;
  e[99] !== ye || e[100] !== De ? (Re = sS("div", {
    className: se.className,
    style: se.style,
    children: [De, ye]
  }), e[99] = ye, e[100] = De, e[101] = Re) : Re = e[101];
  let Me;
  e[102] !== _ || e[103] !== be || e[104] !== me || e[105] !== _e ? (Me = _ ? _e !== null ? eu("div", {
    className: ae.className,
    style: ae.style,
    children: _e
  }) : null : sS(EIi, {
    children: [be, me]
  }), e[102] = _, e[103] = be, e[104] = me, e[105] = _e, e[106] = Me) : Me = e[106];
  let Fe;
  return e[107] !== Ce || e[108] !== Re || e[109] !== Me ? (Fe = sS("div", {
    className: ee.className,
    style: ee.style,
    children: [Ce, Re, Me]
  }), e[107] = Ce, e[108] = Re, e[109] = Me, e[110] = Fe) : Fe = e[110], Fe;
}
function Z5k(t) {
  return {
    ...t,
    mode: "edit",
    confirmRemove: !1
  };
}
function J5k(t) {
  return {
    ...t,
    confirmRemove: !0
  };
}
function eFk(t) {
  return {
    ...t,
    mode: "view",
    confirmRemove: !1
  };
}
function tFk() {}
function nFk(t) {
  return t.confirmRemove && t.pending !== "remove" ? {
    ...t,
    confirmRemove: !1
  } : t;
}
function wdf(t) {
  switch (t) {
    case "server":
      return gG;
    case "client":
      return Pdf;
    case "undecided":
      return Mdf;
  }
}
function iFk(t) {
  return t === "server" ? gG : wdf(t).toLowerCase();
}
function rFk(t, e) {
  switch (t) {
    case "team_admin_required":
      return `${gG} can reach it. A team MCP admin decides where this team's servers run.`;
    case "awaiting_confirmation":
      return e === !0 ? `${gG} reached it once and will check again before running it there.` : `${gG} reached it once and will check again before running it there. Tool calls run from this machine until then.`;
    case "grant_not_refreshable":
      return e === !0 ? `${gG} can reach it, but the sign-in stored there can't be renewed without you.` : `${gG} can reach it, but the sign-in stored there can't be renewed without you, so tool calls stay on this machine.`;
    case "refresh_unavailable_on_mcp_tool":
      return e === !0 ? `${gG} can reach it, but can't renew this server's sign-in.` : `${gG} can reach it, but can't renew this server's sign-in, so tool calls stay on this machine.`;
    case "registration_unavailable":
      return e === !0 ? `${gG} can reach it, but can't sign in to it yet.` : `${gG} can reach it, but can't sign in to it yet, so it keeps running from this machine.`;
    default:
      return `${gG} can reach it. Sign in there to run it from ${gG}.`;
  }
}
function sFk(t) {
  return t.value !== "undecided" ? "Move to this machine" : t.probe === "unreachable" && t.probeReason === "hosted_dial_failures" ? "Keep it on this machine" : "Run it on this machine";
}
function oFk(t) {
  const e = [];
  if (t.declaredIn !== void 0) e.push(`Declared in ${t.declaredIn.label}: ${iFk(t.value)}.`), t.alsoHeldOnServer && e.push("Cursor's servers also hold a sign-in for this URL; this machine runs it.");else if (t.source === "team_default") e.push(Ddf);else if (t.value === "undecided") switch (t.probe) {
    case "server_capable":
      e.push(rFk(t.probeReason, t.noLocalCopy));
      break;
    case "unreachable":
    case "inconclusive":
      e.push(t.probeReason !== "hosted_dial_failures" ? "Cursor's servers couldn't reach this server." : t.noLocalCopy === !0 ? `${gG} ran it but couldn't reach it reliably.` : `${gG} ran it but couldn't reach it reliably, so it's back on this machine for now.`);
      break;
    case "none":
      e.push("Cursor hasn't checked where this server can run yet.");
      break;
  } else if (t.source === "client_probe") e.push(t.noLocalCopy === !0 ? `Cursor's servers could not reach it. ${ksl}` : "Cursor's servers could not reach it; this machine did.");else if (t.value === "server") e.push(t.serverHoldsGrant === !1 ? "Tool calls run from Cursor's servers; no sign-in needed." : "Tool calls run from Cursor's servers with a grant stored there.");else {
    const i = t.noLocalCopy === !0 ? ksl : "Tool calls run from this machine.";
    t.canSignInOnServer ? t.serverNeedsSignIn === !1 ? e.push(`${i} It needs no sign-in, so ${gG} can run it instead.`) : e.push(`${i} Sign in on Cursor's servers to run it there.`) : e.push(i);
  }
  const n = t.noLocalCopy === !0 ? Odf : Ldf;
  return t.value === "client" && t.canResetPlacement === !0 ? e.push(`${n} Reset placement to change that.`) : t.value === "client" && t.resetNeedsTeamAdmin === !0 && e.push(`${n} A team MCP admin can reset its placement.`), t.overriddenByTeam && e.push("Your team's default overrides the declared placement."), e.join(" ");
}
function aFk(t) {
  const e = Zae(12),
    {
      server: n,
      onAddToComputer: i
    } = t,
    [r, s] = nze(!1);
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[0] = o) : o = e[0];
  const a = o;
  let l;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-uk3077 cursor-ui-137clkk cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, e[3] = h) : h = e[3];
  const p = h;
  let f;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (f = eu("div", {
    className: c.className,
    style: c.style,
    children: eu($t, {
      name: "laptop",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), e[4] = f) : f = e[4];
  let g;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (g = sS("div", {
    className: d.className,
    style: d.style,
    children: [eu(Jt, {
      size: "sm",
      weight: "medium",
      truncate: !0,
      children: "Run it on this computer"
    }), eu(Jt, {
      size: "xs",
      color: "tertiary",
      children: "Adds it to ~/.cursor/mcp.json, where you review it first."
    })]
  }), e[5] = g) : g = e[5];
  let _;
  e[6] !== i || e[7] !== n ? (_ = () => {
    s(!0), Promise.resolve(i(n)).finally(() => s(!1));
  }, e[6] = i, e[7] = n, e[8] = _) : _ = e[8];
  let b;
  return e[9] !== r || e[10] !== _ ? (b = sS("div", {
    className: a.className,
    style: a.style,
    children: [f, g, eu("div", {
      className: p.className,
      style: p.style,
      children: eu(Fn, {
        variant: "text",
        tone: "accent",
        size: "sm",
        disabled: r,
        "aria-busy": r,
        onClick: _,
        children: "Add to this computer"
      })
    })]
  }), e[9] = r, e[10] = _, e[11] = b) : b = e[11], b;
}
function lFk(t) {
  const e = Zae(57),
    {
      server: n,
      placement: i,
      onSetPlacement: r,
      onSignInOnServer: s,
      onResetPlacement: o,
      onOpenDeclaration: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, e[1] = u) : u = e[1];
  const d = u;
  let h;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-uk3077 cursor-ui-137clkk cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9"
  }, e[3] = f) : f = e[3];
  const g = f;
  let _;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = {
    className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-jbqb8w cursor-ui-1ypdohk cursor-ui-1sur9pj"
  }, e[4] = _) : _ = e[4];
  const b = _,
    y = i.isUpdating === !0;
  let S;
  e[5] !== i ? (S = oFk(i), e[5] = i, e[6] = S) : S = e[6];
  const k = S,
    w = i.declaredIn?.canOpen === !0 && a !== void 0;
  let T;
  e[7] !== y || e[8] !== r || e[9] !== i || e[10] !== n ? (T = i.canMoveToClient && r !== void 0 ? eu(Fn, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: y,
    "aria-busy": y,
    onClick: () => void r(n, "client"),
    children: sFk(i)
  }) : null, e[7] = y, e[8] = r, e[9] = i, e[10] = n, e[11] = T) : T = e[11];
  const I = T;
  let A;
  e[12] !== y || e[13] !== r || e[14] !== i.canMoveToServer || e[15] !== i.value || e[16] !== n ? (A = i.canMoveToServer && r !== void 0 ? eu(Fn, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: y,
    "aria-busy": y,
    onClick: () => void r(n, "server"),
    children: i.value === "undecided" ? `Run on ${gG}` : `Move to ${gG}`
  }) : null, e[12] = y, e[13] = r, e[14] = i.canMoveToServer, e[15] = i.value, e[16] = n, e[17] = A) : A = e[17];
  const P = A;
  let M;
  e[18] !== y || e[19] !== s || e[20] !== i.canSignInOnServer || e[21] !== i.serverNeedsSignIn || e[22] !== n ? (M = i.canSignInOnServer && s !== void 0 ? eu(Fn, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: y,
    onClick: () => void s(n),
    children: i.serverNeedsSignIn === !1 ? `Run on ${gG}` : `Sign in on ${gG}`
  }) : null, e[18] = y, e[19] = s, e[20] = i.canSignInOnServer, e[21] = i.serverNeedsSignIn, e[22] = n, e[23] = M) : M = e[23];
  const N = M;
  let O;
  e[24] !== y || e[25] !== o || e[26] !== i.canResetPlacement || e[27] !== n ? (O = i.canResetPlacement === !0 && o !== void 0 ? eu(Fn, {
    variant: "text",
    tone: "accent",
    size: "sm",
    disabled: y,
    "aria-busy": y,
    onClick: () => void o(n),
    children: Ndf
  }) : null, e[24] = y, e[25] = o, e[26] = i.canResetPlacement, e[27] = n, e[28] = O) : O = e[28];
  const U = O,
    j = c.className,
    $ = c.style,
    H = i.value;
  let W;
  e[29] !== y || e[30] !== i.value ? (W = eu("div", {
    className: d.className,
    style: d.style,
    children: y ? eu($t, {
      name: "circle-dashed",
      modifier: "spin",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    }) : eu($t, {
      name: i.value === "server" ? "cloud" : i.value === "client" ? "laptop" : "circle-dashed",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), e[29] = y, e[30] = i.value, e[31] = W) : W = e[31];
  const z = p.className,
    K = p.style;
  let G;
  e[32] !== i.value ? (G = wdf(i.value), e[32] = i.value, e[33] = G) : G = e[33];
  let Y;
  e[34] !== G ? (Y = eu(Jt, {
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: G
  }), e[34] = G, e[35] = Y) : Y = e[35];
  let Q;
  e[36] !== w || e[37] !== k || e[38] !== a || e[39] !== i.declaredIn?.label ? (Q = w ? eu("button", {
    type: "button",
    className: b.className,
    style: b.style,
    title: `Open ${i.declaredIn?.label ?? "the config file"}`,
    onClick: a,
    children: sS(Jt, {
      size: "xs",
      color: "tertiary",
      children: [k, " Open file."]
    })
  }) : eu(Jt, {
    size: "xs",
    color: "tertiary",
    children: k
  }), e[36] = w, e[37] = k, e[38] = a, e[39] = i.declaredIn?.label, e[40] = Q) : Q = e[40];
  let X;
  e[41] !== i.errorDetail ? (X = i.errorDetail !== void 0 && i.errorDetail !== "" ? eu(Jt, {
    size: "xs",
    color: "red",
    children: i.errorDetail
  }) : null, e[41] = i.errorDetail, e[42] = X) : X = e[42];
  let ee;
  e[43] !== Y || e[44] !== Q || e[45] !== X ? (ee = sS("div", {
    className: z,
    style: K,
    children: [Y, Q, X]
  }), e[43] = Y, e[44] = Q, e[45] = X, e[46] = ee) : ee = e[46];
  let te;
  e[47] !== I || e[48] !== P || e[49] !== U || e[50] !== N ? (te = I !== null || P !== null || N !== null || U !== null ? sS("div", {
    className: g.className,
    style: g.style,
    children: [U, N, P, I]
  }) : null, e[47] = I, e[48] = P, e[49] = U, e[50] = N, e[51] = te) : te = e[51];
  let ie;
  return e[52] !== i.value || e[53] !== W || e[54] !== ee || e[55] !== te ? (ie = sS("div", {
    className: j,
    style: $,
    "data-testid": "mcp-placement-cell",
    "data-placement": H,
    children: [W, ee, te]
  }), e[52] = i.value, e[53] = W, e[54] = ee, e[55] = te, e[56] = ie) : ie = e[56], ie;
}
function cFk(t) {
  if (t.teamRow && !t.viewerCanDecide) return t.state === "override" ? {
    kind: "caption",
    caption: Wdf
  } : void 0;
  switch (t.state) {
    case "server":
      return {
        kind: "switch",
        checked: !1,
        locked: !t.viewerCanDecide,
        caption: Bdf
      };
    case "unreachable_offer":
      return {
        kind: "switch",
        checked: !1,
        locked: !t.viewerCanDecide,
        caption: $df
      };
    case "override":
      return {
        kind: "switch",
        checked: !0,
        locked: !t.viewerCanDecide,
        caption: Udf
      };
    case "unreachable":
      return {
        kind: "switch",
        checked: !0,
        locked: !0,
        caption: jdf
      };
    case "pending":
      return {
        kind: "switch",
        checked: !0,
        locked: !0,
        caption: Hdf
      };
    case "team_default":
      return {
        kind: "switch",
        checked: !0,
        locked: !0,
        caption: Gdf
      };
    case "declared":
      return {
        kind: "switch",
        checked: t.declared?.value !== "server",
        locked: !0,
        caption: `Set in ${t.declared?.label ?? "its config"}.`
      };
  }
}
function uFk(t) {
  const e = Zae(31),
    {
      server: n,
      model: i,
      view: r,
      onSetRunLocally: s,
      onOpenDeclaration: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1dbef6d cursor-ui-euugli cursor-ui-oyc9vk cursor-ui-1jkygx cursor-ui-2lprc cursor-ui-1o7kk3e"
  }, e[0] = a) : a = e[0];
  const l = a;
  let c;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (c = {
    className: "cursor-ui-78zum5 cursor-ui-1c4vz4f cursor-ui-2lah0s cursor-ui-dl72j9 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-q08q9o"
  }, e[1] = c) : c = e[1];
  const u = c;
  let d;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-euugli cursor-ui-137clkk"
  }, e[2] = d) : d = e[2];
  const h = d;
  let p;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-euugli cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-jbqb8w cursor-ui-1ypdohk cursor-ui-1sur9pj"
  }, e[3] = p) : p = e[3];
  const f = p,
    g = i.isUpdating === !0,
    _ = i.state === "declared" && i.declared?.canOpen === !0 && o !== void 0;
  let b;
  e[4] !== g ? (b = eu("div", {
    className: u.className,
    style: u.style,
    children: g ? eu($t, {
      name: "circle-dashed",
      modifier: "spin",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    }) : eu($t, {
      name: "laptop",
      size: "lg",
      color: "secondary",
      "aria-hidden": !0
    })
  }), e[4] = g, e[5] = b) : b = e[5];
  let y;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (y = eu(Jt, {
    size: "sm",
    weight: "medium",
    truncate: !0,
    children: Fdf
  }), e[6] = y) : y = e[6];
  let S;
  e[7] !== _ || e[8] !== i.declared?.label || e[9] !== o || e[10] !== r.caption ? (S = _ ? eu("button", {
    type: "button",
    className: f.className,
    style: f.style,
    title: `Open ${i.declared?.label ?? "the config file"}`,
    onClick: o,
    children: sS(Jt, {
      size: "xs",
      color: "tertiary",
      children: [r.caption, " Open file."]
    })
  }) : eu(Jt, {
    size: "xs",
    color: "tertiary",
    children: r.caption
  }), e[7] = _, e[8] = i.declared?.label, e[9] = o, e[10] = r.caption, e[11] = S) : S = e[11];
  let k;
  e[12] !== i.errorDetail ? (k = i.errorDetail !== void 0 && i.errorDetail !== "" ? eu(Jt, {
    size: "xs",
    color: "red",
    children: i.errorDetail
  }) : null, e[12] = i.errorDetail, e[13] = k) : k = e[13];
  let w;
  e[14] !== S || e[15] !== k ? (w = sS("div", {
    className: h.className,
    style: h.style,
    children: [y, S, k]
  }), e[14] = S, e[15] = k, e[16] = w) : w = e[16];
  const T = r.locked || g || s === void 0,
    I = `Run ${n.name} locally`;
  let A;
  e[17] !== s || e[18] !== n ? (A = N => void s?.(n, N), e[17] = s, e[18] = n, e[19] = A) : A = e[19];
  let P;
  e[20] !== g || e[21] !== T || e[22] !== I || e[23] !== A || e[24] !== r.checked ? (P = eu(Tv, {
    checked: r.checked,
    disabled: T,
    size: "md",
    "aria-label": I,
    "aria-busy": g,
    onCheckedChange: A
  }), e[20] = g, e[21] = T, e[22] = I, e[23] = A, e[24] = r.checked, e[25] = P) : P = e[25];
  let M;
  return e[26] !== i.state || e[27] !== P || e[28] !== b || e[29] !== w ? (M = sS("div", {
    className: l.className,
    style: l.style,
    "data-testid": "mcp-run-locally",
    "data-state": i.state,
    children: [b, w, P]
  }), e[26] = i.state, e[27] = P, e[28] = b, e[29] = w, e[30] = M) : M = e[30], M;
}