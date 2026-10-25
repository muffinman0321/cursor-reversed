function SFk(t) {
  const e = Zae(57),
    {
      server: n,
      configureOpen: i,
      onConfigureOpenChange: r,
      renderActionMenu: s,
      renderConfigureDialog: o,
      tools: a,
      toolGroups: l,
      toolGroupPolicy: c,
      canReload: u,
      uninstallPluginName: d,
      onUninstallPlugin: h,
      canEdit: p,
      onEdit: f,
      canDelete: g,
      onDelete: _,
      deleteLabel: b,
      onConfigure: y,
      onReload: S,
      onShowOutput: k,
      onToggleTool: w,
      onChangeToolGroupPolicy: T,
      onAuthenticate: I,
      onLogout: A,
      onToggleEnabled: P,
      onToggleSourceEnabled: M,
      onOpenSourceFile: N,
      onAuthenticateEnvironment: O,
      onCancelAuthEnvironment: U,
      onLogoutEnvironment: j,
      onRetryEnvironment: $,
      onAddCloudAccount: H,
      onAddToComputer: W,
      onRemoveCloudAccount: z,
      onRenameCloudAccount: K,
      placement: G,
      onSetPlacement: Y,
      onSignInOnServer: Q,
      onResetPlacement: X,
      onOpenPlacementDeclaration: ee,
      runLocally: te,
      onSetRunLocally: ie,
      compactEnvironments: re,
      onMoveToAccount: se
    } = t,
    oe = s === void 0 ? !0 : s,
    le = o === void 0 ? !0 : o,
    [ce, ae] = UW(i, !1, r, "McpServerConfigMenu");
  let de;
  e[0] !== ae ? (de = ye => {
    ae(ye);
  }, e[0] = ae, e[1] = de) : de = e[1];
  const ue = de;
  let pe;
  e[2] !== y || e[3] !== n || e[4] !== ae ? (pe = () => {
    y?.(n), ae(!0);
  }, e[2] = y, e[3] = n, e[4] = ae, e[5] = pe) : pe = e[5];
  const me = pe;
  let fe;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (fe = {
    className: "cursor-ui-1w0wmb8 cursor-ui-43mhey cursor-ui-g31tg3"
  }, e[6] = fe) : fe = e[6];
  const be = fe;
  let ge;
  e[7] !== I || e[8] !== A || e[9] !== S || e[10] !== P || e[11] !== me || e[12] !== oe || e[13] !== n ? (ge = oe ? sS(mn, {
    returnFocusOnSelect: !1,
    children: [eu(mn.Trigger, {
      children: eu(Fn, {
        variant: "ghost",
        size: "sm",
        className: be.className,
        "aria-label": `Actions for ${n.name}`,
        children: eu(Ane, {
          name: "ellipsis",
          "aria-hidden": !0
        })
      })
    }), sS(mn.Content, {
      "aria-label": `${n.name} MCP actions`,
      width: 180,
      children: [eu(mn.Item, {
        onSelect: me,
        children: "Configure"
      }), eu(mn.Item, {
        disabled: S === void 0 || n.isRefreshing,
        onSelect: () => S?.(n),
        children: "Reload"
      }), sS(mn.Section, {
        children: [n.statusType === "needsAuth" ? eu(mn.Item, {
          disabled: I === void 0,
          onSelect: () => I?.(n),
          children: "Authenticate"
        }) : A ? eu(mn.Item, {
          onSelect: () => A(n),
          children: "Logout"
        }) : null, eu(mn.Item, {
          disabled: P === void 0,
          onSelect: () => P?.(n),
          children: n.isEnabled ? "Disable" : "Enable"
        })]
      })]
    })]
  }) : null, e[7] = I, e[8] = A, e[9] = S, e[10] = P, e[11] = me, e[12] = oe, e[13] = n, e[14] = ge) : ge = e[14];
  let _e;
  e[15] !== g || e[16] !== p || e[17] !== u || e[18] !== re || e[19] !== ce || e[20] !== b || e[21] !== H || e[22] !== W || e[23] !== O || e[24] !== U || e[25] !== T || e[26] !== _ || e[27] !== f || e[28] !== j || e[29] !== se || e[30] !== ee || e[31] !== N || e[32] !== S || e[33] !== z || e[34] !== K || e[35] !== X || e[36] !== $ || e[37] !== Y || e[38] !== ie || e[39] !== k || e[40] !== Q || e[41] !== M || e[42] !== w || e[43] !== h || e[44] !== G || e[45] !== le || e[46] !== te || e[47] !== n || e[48] !== ue || e[49] !== c || e[50] !== l || e[51] !== a || e[52] !== d ? (_e = le ? eu(_Fk, {
    open: ce,
    onOpenChange: ue,
    server: n,
    tools: a,
    toolGroups: l,
    toolGroupPolicy: c,
    canReload: u,
    uninstallPluginName: d,
    onUninstallPlugin: h,
    onToggleSourceEnabled: M,
    onOpenSourceFile: N,
    onReload: S,
    onShowOutput: k,
    onToggleTool: w,
    onChangeToolGroupPolicy: T,
    onAuthenticateEnvironment: O,
    onCancelAuthEnvironment: U,
    onLogoutEnvironment: j,
    onRetryEnvironment: $,
    onAddCloudAccount: H,
    onAddToComputer: W,
    onRemoveCloudAccount: z,
    onRenameCloudAccount: K,
    placement: G,
    onSetPlacement: Y,
    onSignInOnServer: Q,
    onResetPlacement: X,
    onOpenPlacementDeclaration: ee,
    runLocally: te,
    onSetRunLocally: ie,
    compactEnvironments: re,
    onMoveToAccount: se,
    canEdit: p,
    onEdit: f,
    canDelete: g,
    onDelete: _,
    deleteLabel: b
  }) : null, e[15] = g, e[16] = p, e[17] = u, e[18] = re, e[19] = ce, e[20] = b, e[21] = H, e[22] = W, e[23] = O, e[24] = U, e[25] = T, e[26] = _, e[27] = f, e[28] = j, e[29] = se, e[30] = ee, e[31] = N, e[32] = S, e[33] = z, e[34] = K, e[35] = X, e[36] = $, e[37] = Y, e[38] = ie, e[39] = k, e[40] = Q, e[41] = M, e[42] = w, e[43] = h, e[44] = G, e[45] = le, e[46] = te, e[47] = n, e[48] = ue, e[49] = c, e[50] = l, e[51] = a, e[52] = d, e[53] = _e) : _e = e[53];
  let Ee;
  return e[54] !== ge || e[55] !== _e ? (Ee = sS(EIi, {
    children: [ge, _e]
  }), e[54] = ge, e[55] = _e, e[56] = Ee) : Ee = e[56], Ee;
}
var Idf,
  xdf,
  Adf,
  Aat,
  Ssl,
  Rdf,
  gG,
  Pdf,
  Mdf,
  ksl,
  Ddf,
  Ndf,
  Ldf,
  Odf,
  Fdf,
  Bdf,
  Udf,
  jdf,
  $df,
  Hdf,
  Wdf,
  Gdf,
  qdf,
  zdf,
  kFk = L({
    "McpServerConfigMenu.js"() {
      "use strict";

      E(), Rt(), H4(), Idf = 4e3, xdf = 8, Adf = 2, Aat = {
        header: {
          kOIVth: "cursor-ui-1oot3zn cursor-ui-aky6re",
          $$css: !0
        },
        headerIcon: {
          k1xSpc: "cursor-ui-78zum5",
          kzQI83: "cursor-ui-1c4vz4f",
          kmuXW: "cursor-ui-2lah0s",
          kCS8Yb: "cursor-ui-dl72j9",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kzqmXN: "cursor-ui-jst10v",
          kZKoxP: "cursor-ui-170hpbr",
          kIxVMA: "cursor-ui-1vb4fzf",
          ksF3WI: "cursor-ui-14gibnr",
          kYm2EN: "cursor-ui-1u51yxl",
          kqGeR4: "cursor-ui-10a2chs",
          kWkggS: "cursor-ui-72hokp",
          kXHlph: "cursor-ui-6ikm8r",
          kORKVm: "cursor-ui-10wlt62",
          $$css: !0
        },
        headerIconLogo: {
          kWkggS: "cursor-ui-jbqb8w",
          $$css: !0
        },
        headerIconPluginLogo: {
          kIxVMA: "cursor-ui-1njmyyh",
          ksF3WI: "cursor-ui-y7i79c",
          kYm2EN: "cursor-ui-1talola",
          kqGeR4: "cursor-ui-famn59",
          $$css: !0
        },
        headerIconImage: {
          kzqmXN: "cursor-ui-h8yej3",
          kZKoxP: "cursor-ui-5yr21d",
          kVIFPx: "cursor-ui-l1xv1r",
          $$css: !0
        },
        headerIconImagePlugin: {
          kVIFPx: "cursor-ui-19kjcj4",
          $$css: !0
        },
        dialogSections: {
          khm7nJ: "cursor-ui-bldk9i",
          $$css: !0
        },
        toolGroupSelectorLabel: {
          kzQI83: "cursor-ui-1c4vz4f",
          kCS8Yb: "cursor-ui-dl72j9",
          $$css: !0
        }
      }, Ssl = 16, Rdf = 32, gG = "Cursor's servers", Pdf = "This machine", Mdf = "Not decided yet", ksl = "This computer has no copy of it in mcp.json, so it doesn't run from here.", Ddf = "Set by your team. Web can't sign in to it until a team MCP admin turns off the team default. Grok Bot and iOS ignore the default.", Ndf = "Reset placement", Ldf = "Grok Bot, web and iOS can't sign in to it while it runs here.", Odf = "Grok Bot, web and iOS can't sign in to it while it's placed on this machine.", Fdf = "Run locally", Bdf = "Runs on Cursor's servers", Udf = "Your desktop apps connect to it directly. Grok Bot and cloud agents still use Cursor's servers.", jdf = "Cursor's servers can't reach this server.", $df = "Cursor's servers can't reach this server. Run it locally?", Hdf = "Runs locally for now", Wdf = "Your team admin runs this locally", Gdf = "Your team runs its MCP servers locally.", qdf = [{
        value: "all",
        label: "Allow all"
      }, {
        value: "off",
        label: "Don't allow"
      }, {
        value: "custom",
        label: "Custom"
      }], zdf = {
        reads: "all",
        writes: "all"
      };
    }
  });
function wFk(t) {
  switch (t.toLowerCase()) {
    case wsl:
      return Esl;
    case Csl:
      return Isl;
    default:
      return;
  }
}
function CFk(t) {
  const e = t.toLowerCase();
  return Tsl.some(n => n === e);
}
var wsl,
  Csl,
  Tsl,
  Esl,
  Isl,
  xsl = L({
    "pull-request-review-links.js"() {
      "use strict";

      E(), wsl = "review.cursor.com", Csl = "review.stg.cursor.com", Tsl = [wsl, Csl], Esl = "cursor.com", Isl = "staging.cursor.com";
    }
  }),
  IIi,
  Asl,
  TFk = L({
    "origin-stages.js"() {
      "use strict";

      E(), xsl(), IIi = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: Esl
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: Isl
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }], new Map(IIi.map(t => [t.gitHost, t.apiHost])), new Map(IIi.map(t => [t.apiHost, t.gitHost])), new Map(IIi.map(t => [t.apiHost, t.internalHost])), Asl = new Map(IIi.flatMap(t => t.prIdentityHost === void 0 ? [] : [[t.prIdentityHost, t.gitHost]]));
    }
  });
function Vdf(t) {
  if (t === void 0) return !1;
  const e = Number.parseInt(t, 10);
  return e > 0 && String(e) === t;
}
function Kdf(t, e) {
  return Rsl.test(t) && Rsl.test(e);
}
function cos({
  owner: t,
  repo: e,
  prNumber: n
}) {
  if (!(!Kdf(t, e) || !Vdf(n))) return {
    provider: "github",
    owner: t,
    repo: e,
    prNumber: n,
    canonicalUrl: `https://github.com/${t.toLowerCase()}/${e.toLowerCase()}/pull/${n}`
  };
}
function EFk({
  identityHost: t,
  owner: e,
  repo: n,
  prNumber: i
}) {
  return `https://${t}/codebase/${e.toLowerCase()}/${n.toLowerCase()}/pull/${i}`;
}
function Ydf({
  identityHost: t,
  owner: e,
  repo: n,
  prNumber: i
}) {
  if (!(!Asl.has(t) || !Kdf(e, n) || !Vdf(i))) return {
    provider: "origin",
    owner: e,
    repo: n,
    prNumber: i,
    canonicalUrl: EFk({
      identityHost: t,
      owner: e,
      repo: n,
      prNumber: i
    })
  };
}
function IFk(t) {
  return CFk(t);
}
function xFk(t) {
  return Asl.has(t.toLowerCase());
}
function AFk(t) {
  return t.length >= 4 && t[2] === "pull" ? cos({
    owner: t[0] ?? "",
    repo: t[1] ?? "",
    prNumber: t[3] ?? ""
  }) : void 0;
}
function RFk(t) {
  return t.length >= 5 && t[0] === "github" && t[1] === "pr" ? cos({
    owner: t[2] ?? "",
    repo: t[3] ?? "",
    prNumber: t[4] ?? ""
  }) : void 0;
}
function PFk({
  hostname: t,
  pathParts: e
}) {
  if (e.length >= 5 && e[0] === "github" && e[1] === "pr") return cos({
    owner: e[2] ?? "",
    repo: e[3] ?? "",
    prNumber: e[4] ?? ""
  });
  if (e.length >= 5 && e[0] === "github" && e[3] === "pull") return cos({
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[4] ?? ""
  });
  const n = wFk(t);
  return n !== void 0 && e.length >= 4 && e[0] === "pr" ? Ydf({
    identityHost: n,
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[3] ?? ""
  }) : void 0;
}
function MFk({
  hostname: t,
  pathParts: e
}) {
  return e.length === 5 && e[0] === "codebase" && e[3] === "pull" ? Ydf({
    identityHost: t,
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[4] ?? ""
  }) : void 0;
}
function uos(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:") return;
  const n = e.hostname.toLowerCase(),
    i = e.pathname.split("/").filter(Boolean);
  return Xdf.has(n) ? AFk(i) : Qdf.has(n) ? RFk(i) : IFk(n) ? PFk({
    hostname: n,
    pathParts: i
  }) : xFk(n) && e.protocol === "https:" && e.port === "" ? MFk({
    hostname: n,
    pathParts: i
  }) : void 0;
}
var Xdf,
  Rsl,
  Qdf,
  Zdf = L({
    "pull-request-identity.js"() {
      "use strict";

      E(), xsl(), TFk(), Xdf = new Set(["github.com", "www.github.com"]), Rsl = /^[A-Za-z0-9_.-]+$/, Qdf = new Set(["app.graphite.com", "app.graphite.dev"]);
    }
  });
function Jdf(t, e) {
  const n = t ? chf : lhf;
  return e === void 0 ? n : {
    ...n,
    stagingPortal: e
  };
}
function Psl(t) {
  return t === ihf;
}
function ehf(t, e, n, i) {
  if (!Psl(e)) return;
  const r = t.toolDisplay.get(n);
  return r === void 0 || i === void 0 ? r : DFk(t, n, r, i);
}
function DFk(t, e, n, i) {
  switch (e) {
    case "subscribe_slack_thread":
      {
        const r = thf(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to thread in ${r}`
        };
      }
    case "subscribe_slack_channel":
      {
        const r = thf(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to ${r}`
        };
      }
    case "subscribe_github_pr":
      {
        const r = LFk(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to ${r.markdown}`,
          error: `Failed to subscribe to ${r.plain}`
        };
      }
    case "subscribe_github_ci":
      {
        const r = OFk(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to CI ${r.markdown}`,
          error: `Failed to subscribe to CI ${r.plain}`
        };
      }
    case "subscribe_origin_pr":
      {
        const r = UFk(i, t.stagingPortal ?? ahf);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to ${r.markdown}`,
          error: `Failed to subscribe to ${r.plain}`
        };
      }
    case "subscribe_origin_ci":
      {
        const r = jFk(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to CI ${r.markdown}`,
          error: `Failed to subscribe to CI ${r.plain}`
        };
      }
    case "subscribe_timer":
      {
        const r = $Fk(i);
        return r === void 0 ? n : {
          ...n,
          success: `Scheduled reminder ${r}`
        };
      }
    case "unsubscribe":
      return JTt(i.resultText)?.closed === !1 ? {
        ...n,
        success: t.noMatchingSubscription
      } : n;
    default:
      return n;
  }
}
function Msl(t) {
  return t.length <= Lsl ? t : `${t.slice(0, Lsl - 1)}\u2026`;
}
function wAn(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function JTt(t) {
  if (t !== void 0) try {
    const e = JSON.parse(t);
    return wAn(e) ? e : void 0;
  } catch {
    return;
  }
}
function Rat(t) {
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function dos(t) {
  return t.replace(/[\\`*_[\]()<>]/g, "\\$&");
}
function Pat(t, e) {
  const n = dos(t);
  return e === void 0 ? n : `[${n}](${e.replace(/\(/g, "%28").replace(/\)/g, "%29")})`;
}
function thf(t) {
  const n = JTt(t.resultText)?.subscriptionMetadata;
  if (!wAn(n)) return;
  const i = Rat(n.channelName)?.replace(/^#/, "");
  if (i === void 0 || i.length === 0) return;
  const r = Rat(JTt(t.argsJson)?.channelId),
    s = r !== void 0 && uhf.test(r) ? `https://slack.com/app_redirect?channel=${encodeURIComponent(r)}` : void 0;
  return Pat(`#${Msl(i)}`, s);
}
function hos(t) {
  const e = Rat(t.repo);
  return e !== void 0 && pos.test(e) ? e : void 0;
}
function NFk(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.protocol !== "https:" && e.protocol !== "http:") return;
  const n = e.pathname.match(/^\/([^/]+\/[^/]+)\/pull\/(\d+)(?:\/|$)/);
  if (n === null || !pos.test(n[1])) return;
  const i = `${n[1]}#${n[2]}`,
    r = e.hostname.toLowerCase(),
    s = r === "github.com" || r.endsWith(".github.com") ? e.toString() : void 0;
  return {
    markdown: Pat(i, s),
    plain: i
  };
}
function LFk(t) {
  const e = JTt(t.argsJson)?.options;
  if (wAn(e)) switch (e.scope) {
    case "pr":
      {
        const n = Rat(e.prUrl);
        if (n !== void 0) return NFk(n);
        const i = hos(e),
          r = e.pullNumber;
        if (i === void 0 || typeof r != "number" || !Number.isInteger(r) || r <= 0) return;
        const s = `${i}#${r}`;
        return {
          markdown: Pat(s, `https://github.com/${i}/pull/${r}`),
          plain: s
        };
      }
    case "repo":
      {
        const n = hos(e);
        return n === void 0 ? void 0 : {
          markdown: `PRs in ${Pat(n, `https://github.com/${n}`)}`,
          plain: `PRs in ${n}`
        };
      }
    case "author":
      {
        const n = hos(e),
          i = Rat(e.author);
        return n === void 0 || i === void 0 || !dhf.test(i) ? void 0 : {
          markdown: `PRs by ${dos(i)} in ${Pat(n, `https://github.com/${n}`)}`,
          plain: `PRs by ${i} in ${n}`
        };
      }
    default:
      return;
  }
}
function OFk(t) {
  const e = JTt(t.argsJson)?.options;
  if (!wAn(e)) return;
  const n = hos(e),
    i = Rat(e.branch);
  if (n === void 0 || i === void 0 || i.includes("[") || i.includes("]") || i.includes("(") || i.includes(")")) return;
  const r = Msl(i),
    s = Pat(n, `https://github.com/${n}`);
  return {
    markdown: `on ${dos(r)} in ${s}`,
    plain: `on ${r} in ${n}`
  };
}
function Dsl(t) {
  const e = Rat(t.repo);
  return e !== void 0 && pos.test(e) ? e : void 0;
}
function nhf(t) {
  const e = new URL(`/codebase/${t}/pulls`, xIi);
  return Pat(t, e.toString());
}
function FFk(t, e) {
  return t === e.host || t === shf ? e.baseUrl : ohf.get(t);
}
function BFk(t, e) {
  const n = uos(t);
  if (n?.provider !== "origin") return;
  const i = new URL(t),
    r = FFk(i.hostname.toLowerCase(), e);
  if (i.protocol !== "https:" || i.port !== "" || i.username !== "" || i.password !== "" || r === void 0) return;
  const s = i.pathname.endsWith("/") ? i.pathname.slice(0, -1) : i.pathname,
    o = `/pr/${n.owner}/${n.repo}/${n.prNumber}`,
    a = `/codebase/${n.owner}/${n.repo}/pull/${n.prNumber}`;
  if (s !== o && s !== a) return;
  const l = `${n.owner}/${n.repo}#${n.prNumber}`,
    c = new URL(`${a}${i.search}${i.hash}`, r);
  return {
    markdown: Pat(l, c.toString()),
    plain: l
  };
}
function UFk(t, e) {
  const n = JTt(t.argsJson)?.options;
  if (wAn(n)) switch (n.scope) {
    case "pr":
      {
        const i = Rat(n.prUrl);
        if (i !== void 0) return BFk(i, e);
        const r = Dsl(n),
          s = n.pullNumber;
        if (r === void 0 || typeof s != "number" || !Number.isInteger(s) || s <= 0) return;
        const o = `${r}#${s}`,
          a = new URL(`/codebase/${r}/pull/${s}`, xIi);
        return {
          markdown: Pat(o, a.toString()),
          plain: o
        };
      }
    case "repo":
      {
        const i = Dsl(n);
        return i === void 0 ? void 0 : {
          markdown: `PRs in ${nhf(i)}`,
          plain: `PRs in ${i}`
        };
      }
    default:
      return;
  }
}
function jFk(t) {
  const e = JTt(t.argsJson)?.options;
  if (!wAn(e)) return;
  const n = Dsl(e);
  if (n === void 0) return;
  const i = nhf(n);
  switch (e.scope) {
    case "repo":
      return {
        markdown: `in ${i}`,
        plain: `in ${n}`
      };
    case "branch":
      {
        const r = Rat(e.branch);
        if (r === void 0 || r.includes("[") || r.includes("]") || r.includes("(") || r.includes(")")) return;
        const s = Msl(r);
        return {
          markdown: `on ${dos(s)} in ${i}`,
          plain: `on ${s} in ${n}`
        };
      }
    default:
      return;
  }
}
function $Fk(t) {
  const e = JTt(t.argsJson);
  if (e === void 0) return;
  const n = e.delaySeconds;
  if (typeof n != "number" || !Number.isInteger(n) || n <= 0) return;
  const i = HFk(n);
  return e.once === !0 ? `in ${i}` : `every ${i}`;
}
function HFk(t) {
  const e = [[86400, "day"], [3600, "hour"], [60, "minute"]];
  for (const [n, i] of e) if (t % n === 0) {
    const r = t / n;
    return `${r} ${i}${r === 1 ? "" : "s"}`;
  }
  return `${t} second${t === 1 ? "" : "s"}`;
}
function WFk(t, e) {
  return Psl(e) ? t.serverName : void 0;
}
var ihf,
  xIi,
  rhf,
  shf,
  ohf,
  ahf,
  Nsl,
  lhf,
  chf,
  Lsl,
  uhf,
  pos,
  dhf,
  GFk = L({
    "cursor-backend-mcp-tool-display.js"() {
      "use strict";

      E(), Zdf(), xsl(), ihf = "cursor-subscriptions", xIi = "https://cursor.com", [rhf, shf] = Tsl, ohf = new Map([["cursor.com", xIi], [rhf, xIi]]), ahf = {
        host: "staging.cursor.com",
        baseUrl: "https://staging.cursor.com"
      }, Nsl = [["subscribe_slack_thread", {
        loading: "Subscribing to Slack thread",
        success: "Subscribed to Slack thread",
        error: "Failed to subscribe to Slack thread"
      }], ["subscribe_slack_channel", {
        loading: "Subscribing to Slack channel",
        success: "Subscribed to Slack channel",
        error: "Failed to subscribe to Slack channel"
      }], ["subscribe_slack_new_channels", {
        loading: "Subscribing to new Slack channels",
        success: "Subscribed to new Slack channels",
        error: "Failed to subscribe to new Slack channels"
      }], ["subscribe_github_pr", {
        loading: "Subscribing to PR updates",
        success: "Subscribed to PR updates",
        error: "Failed to subscribe to PR updates"
      }], ["subscribe_github_ci", {
        loading: "Subscribing to CI updates",
        success: "Subscribed to CI updates",
        error: "Failed to subscribe to CI updates"
      }], ["subscribe_origin_pr", {
        loading: "Subscribing to PR updates",
        success: "Subscribed to PR updates",
        error: "Failed to subscribe to PR updates"
      }], ["subscribe_origin_ci", {
        loading: "Subscribing to CI updates",
        success: "Subscribed to CI updates",
        error: "Failed to subscribe to CI updates"
      }], ["subscribe_factory_issue", {
        loading: "Subscribing to Factory issue",
        success: "Subscribed to Factory issue",
        error: "Failed to subscribe to Factory issue"
      }], ["subscribe_factory_rollout", {
        loading: "Subscribing to Factory rollout",
        success: "Subscribed to Factory rollout",
        error: "Failed to subscribe to Factory rollout"
      }], ["subscribe_timer", {
        loading: "Scheduling reminder",
        success: "Scheduled reminder",
        error: "Failed to schedule reminder"
      }], ["unsubscribe", {
        loading: "Unsubscribing",
        success: "Unsubscribed",
        error: "Failed to unsubscribe"
      }]], lhf = {
        serverName: "Subscriptions",
        toolDisplay: new Map([...Nsl, ["list_subscriptions", {
          loading: "Listing subscriptions",
          success: "Listed subscriptions",
          error: "Failed to list subscriptions"
        }]]),
        noMatchingSubscription: "No matching subscription found"
      }, chf = {
        serverName: "Triggers",
        toolDisplay: new Map([...Nsl, ["list_subscriptions", {
          loading: "Listing triggers",
          success: "Listed triggers",
          error: "Failed to list triggers"
        }]]),
        noMatchingSubscription: "No matching trigger found"
      }, Lsl = 60, uhf = /^[A-Z][A-Z0-9]+$/, pos = /^[\w.-]+\/[\w.-]+$/, dhf = /^[\w-]+$/;
    }
  }),
  Osl,
  Fsl,
  qFk = L({
    "cursor-brand-rich-link-presentation.js"() {
      "use strict";

      E(), Rt(), Osl = [{
        domain: "github.com",
        presentation: {
          icon: {
            name: "logo-github"
          }
        }
      }, {
        domain: "gitlab.com",
        presentation: {
          icon: {
            name: "logo-gitlab"
          }
        }
      }, {
        domain: "linear.app",
        presentation: {
          icon: {
            name: "logo-linear"
          }
        }
      }, {
        domain: "slack.com",
        presentation: {
          icon: {
            name: "logo-slack"
          }
        }
      }, {
        domain: "cursor.com",
        presentation: {
          icon: {
            name: "cursor-logo"
          }
        }
      }, {
        domain: "sentry.io",
        presentation: {
          icon: {
            name: "logo-sentry"
          }
        }
      }, {
        domain: "notion.so",
        presentation: {
          icon: {
            name: "logo-notion"
          }
        }
      }, {
        domain: "notion.site",
        presentation: {
          icon: {
            name: "logo-notion"
          }
        }
      }, {
        domain: "figma.com",
        presentation: {
          icon: {
            name: "logo-figma"
          }
        }
      }, {
        domain: "jira.com",
        presentation: {
          icon: {
            name: "logo-jira"
          }
        }
      }, {
        domain: "atlassian.net",
        presentation: {
          icon: {
            name: "logo-jira"
          }
        }
      }, {
        domain: "teams.microsoft.com",
        presentation: {
          icon: {
            name: "logo-microsoft-teams"
          }
        }
      }, {
        domain: "teams.live.com",
        presentation: {
          icon: {
            name: "logo-microsoft-teams"
          }
        }
      }], Fsl = X9a({
        rules: Osl
      });
    }
  });
function LCe({
  appearance: t,
  generatedIcon: e
}) {
  const n = fGe(t);
  return n || (fGe({
    icon: e,
    colorId: "default"
  }) ?? hhf);
}
function mos(t) {
  switch (t) {
    case "default":
      return "var(--cursor-icon-secondary)";
    case "brand":
      return "var(--cursor-brand)";
    case "green":
    case "cyan":
    case "blue":
    case "purple":
    case "magenta":
    case "orange":
    case "yellow":
    case "red":
      return `var(--cursor-icon-${t}-primary)`;
  }
}
var hhf,
  phf = L({
    "agent-appearance.js"() {
      "use strict";

      E(), Rt(), hhf = {
        icon: "cube",
        colorId: "default"
      };
    }
  });
import { jsxs as zFk, jsx as AIi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as VFk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as KFk, useLayoutEffect as YFk } from "./react-runtime/react/esm-index-production.js";
function Bsl(t) {
  return Object.entries(t).map(([e, {
    opacity: n
  }]) => ({
    offset: Number.parseFloat(e) / 100,
    opacity: n,
    easing: "cubic-bezier(0.4, 0, 0.2, 1)"
  }));
}
function XFk() {
  const t = VFk(3),
    e = KFk(null);
  let n, i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = () => {
    const s = e.current;
    if (typeof s?.animate != "function") return;
    const o = s.ownerDocument.defaultView?.matchMedia?.("(prefers-reduced-motion: reduce)");
    let a = [];
    const l = () => {
      a.forEach(JFk), a = o?.matches === !0 ? [] : Array.from(s.children, ZFk);
    };
    return l(), o?.addEventListener("change", l), () => {
      o?.removeEventListener("change", l), a.forEach(QFk);
    };
  }, i = [], t[0] = n, t[1] = i) : (n = t[0], i = t[1]), YFk(n, i);
  let r;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (r = zFk("span", {
    className: "cursor-ui-rvj5dj cursor-ui-1pppf5u cursor-ui-4yopta cursor-ui-1p8cews cursor-ui-ti3f41 cursor-ui-1wc42o8 cursor-ui-egnrdp cursor-ui-gg7yu8",
    ref: e,
    "aria-hidden": !0,
    "data-component": "project-in-progress-indicator",
    children: [AIi("span", {
      className: "cursor-ui-tfhva6 cursor-ui-2tmxiw cursor-ui-1i4c3av cursor-ui-twfq29 cursor-ui-uzhngd cursor-ui-tp0n5t"
    }), AIi("span", {
      className: "cursor-ui-tfhva6 cursor-ui-2tmxiw cursor-ui-1i4c3av cursor-ui-twfq29 cursor-ui-uzhngd cursor-ui-qxvyqf"
    }), AIi("span", {
      className: "cursor-ui-tfhva6 cursor-ui-2tmxiw cursor-ui-1i4c3av cursor-ui-twfq29 cursor-ui-1o2y872 cursor-ui-1hc1fzr"
    }), AIi("span", {
      className: "cursor-ui-tfhva6 cursor-ui-2tmxiw cursor-ui-1i4c3av cursor-ui-twfq29 cursor-ui-uzhngd cursor-ui-1hgepld"
    }), AIi("span", {
      className: "cursor-ui-tfhva6 cursor-ui-2tmxiw cursor-ui-1i4c3av cursor-ui-twfq29 cursor-ui-uzhngd cursor-ui-6gkdh3"
    })]
  }), t[2] = r) : r = t[2], r;
}
function QFk(t) {
  return t.cancel();
}
function ZFk(t, e) {
  const n = t.animate(ghf[e] ?? null, mhf);
  return n.startTime = 0, n;
}
function JFk(t) {
  return t.cancel();
}
var Mbe,
  Jae,
  mhf,
  fhf,
  Usl,
  jsl,
  ghf,
  e4k = L({
    "ProjectWorkIndicator.js"() {
      "use strict";

      E(), Mbe = 1, Jae = .3, mhf = {
        duration: 1680,
        delay: -150,
        iterations: 1 / 0
      }, fhf = Bsl({
        "0%": {
          opacity: Jae
        },
        "8.9286%": {
          opacity: Mbe
        },
        "16.6667%": {
          opacity: Mbe
        },
        "25.5952%": {
          opacity: Jae
        },
        "33.3333%": {
          opacity: Jae
        },
        "42.2619%": {
          opacity: Mbe
        },
        "66.6667%": {
          opacity: Mbe
        },
        "75.5952%": {
          opacity: Jae
        },
        "100%": {
          opacity: Jae
        }
      }), Usl = Bsl({
        "0%": {
          opacity: Jae
        },
        "16.6667%": {
          opacity: Jae
        },
        "25.5952%": {
          opacity: Mbe
        },
        "33.3333%": {
          opacity: Mbe
        },
        "42.2619%": {
          opacity: Jae
        },
        "66.6667%": {
          opacity: Jae
        },
        "75.5952%": {
          opacity: Mbe
        },
        "83.3333%": {
          opacity: Mbe
        },
        "92.2619%": {
          opacity: Jae
        },
        "100%": {
          opacity: Jae
        }
      }), jsl = Bsl({
        "0%": {
          opacity: Mbe
        },
        "8.9286%": {
          opacity: Jae
        },
        "16.6667%": {
          opacity: Jae
        },
        "25.5952%": {
          opacity: Mbe
        },
        "33.3333%": {
          opacity: Mbe
        },
        "42.2619%": {
          opacity: Jae
        },
        "83.3333%": {
          opacity: Jae
        },
        "92.2619%": {
          opacity: Mbe
        },
        "100%": {
          opacity: Mbe
        }
      }), ghf = [Usl, jsl, fhf, jsl, Usl];
    }
  });
import { jsx as EVt, jsxs as t4k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as n4k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function fos(t) {
  const e = n4k(19),
    {
      appearance: n,
      badge: i,
      muted: r,
      loaderSyncKey: s
    } = t;
  let o;
  e[0] !== n || e[1] !== s || e[2] !== r ? (o = EVt("span", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-2lah0s cursor-ui-9f619 cursor-ui-1f0ij18 cursor-ui-rar8zy cursor-ui-14ju556 cursor-ui-9cwi6g",
    "aria-hidden": !0,
    children: s === void 0 ? EVt(Lne, {
      muted: r,
      size: "base",
      value: n
    }) : EVt(swe, {
      shape: "sine_3x3",
      size: "xs",
      style: {
        color: mos(n.colorId)
      },
      syncAnimationInstanceKey: s
    })
  }), e[0] = n, e[1] = s, e[2] = r, e[3] = o) : o = e[3];
  const a = o;
  if (i === void 0) return a;
  const l = i === "subagent-running";
  let c;
  e[4] !== n.colorId ? (c = Cc($sl.overlayRoot, $sl.tint(mos(n.colorId))), e[4] = n.colorId, e[5] = c) : c = e[5];
  const u = vhf[i];
  let d;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    0: {
      className: "cursor-ui-3nfvp2 cursor-ui-192y3np"
    },
    1: {
      className: "cursor-ui-3nfvp2 cursor-ui-1hncz8o"
    }
  }, e[6] = d) : d = e[6];
  const h = d[!!l << 0];
  let p;
  e[7] !== a || e[8] !== h ? (p = EVt("span", {
    ...h,
    children: a
  }), e[7] = a, e[8] = h, e[9] = p) : p = e[9];
  let f;
  e[10] !== i || e[11] !== l ? (f = l ? EVt("span", {
    className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-d5ft5l cursor-ui-1q8rfgd cursor-ui-14ju556 cursor-ui-47corl cursor-ui-1vjfegm",
    children: EVt(XFk, {})
  }) : EVt("span", {
    ...{
      0: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm"
      },
      4: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1nawb4t"
      },
      2: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1lrqy4w"
      },
      6: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1lrqy4w"
      },
      1: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1szgyur"
      },
      5: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1szgyur"
      },
      3: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1szgyur"
      },
      7: {
        className: "cursor-ui-10l6tqk cursor-ui-1s7ff4b cursor-ui-it89om cursor-ui-19j8p08 cursor-ui-1feg4er cursor-ui-1i4c3av cursor-ui-47corl cursor-ui-1vjfegm cursor-ui-1szgyur"
      }
    }[(i === "done-unseen") << 2 | (i === "needs-attention") << 1 | (i === "error") << 0],
    "aria-hidden": !0
  }), e[10] = i, e[11] = l, e[12] = f) : f = e[12];
  let g;
  return e[13] !== i || e[14] !== c || e[15] !== u || e[16] !== p || e[17] !== f ? (g = t4k("span", {
    ...c,
    "data-overlay-badge": i,
    "aria-label": u,
    role: "img",
    children: [p, f]
  }), e[13] = i, e[14] = c, e[15] = u, e[16] = p, e[17] = f, e[18] = g) : g = e[18], g;
}
var $sl,
  vhf,
  i4k = L({
    "AgentAppearanceGlyph.js"() {
      "use strict";

      E(), Rt(), H4(), phf(), e4k(), $sl = {
        overlayRoot: {
          kVAEAm: "cursor-ui-1n2onr6",
          k1xSpc: "cursor-ui-3nfvp2",
          kmuXW: "cursor-ui-2lah0s",
          kLWn49: "cursor-ui-14ju556",
          $$css: !0
        },
        tint: t => [{
          kMwMTN: t != null ? "cursor-ui-14rh7hd" : t,
          $$css: !0
        }, {
          "--x-color": t ?? void 0
        }]
      }, vhf = {
        "needs-attention": "Needs attention",
        error: "Error",
        "done-unseen": "Unread",
        "subagent-running": "Subagent running"
      };
    }
  });
function _hf({
  status: t,
  hasUnreadMessages: e
}) {
  switch (t) {
    case "needs_attention":
      return "needs-attention";
    case "error":
      return "error";
    case "done":
      return e === !0 ? "done-unseen" : "done-seen";
    case "in_progress":
    case "draft":
      return;
  }
}
function RIi({
  status: t,
  source: e,
  isArchived: n,
  isMigrating: i
}) {
  return i === !0 ? "progress" : n === !0 ? "archived" : e === "draft" || t === "draft" ? "draft" : t === "in_progress" ? "progress" : "dot";
}
function r4k({
  status: t,
  source: e,
  isArchived: n,
  isMigrating: i
}) {
  return RIi({
    status: t,
    source: e,
    isArchived: n,
    isMigrating: i
  }) === "dot";
}
function s4k({
  status: t,
  hasUnreadMessages: e,
  hasRunningSubagentWork: n
}) {
  if (t === "needs_attention") return "needs-attention";
  if (t === "error") return "error";
  if (t === "done") {
    if (e === !0) return "done-unseen";
    if (n === !0) return "subagent-running";
  }
}
function o4k({
  status: t,
  source: e,
  hasUnreadMessages: n,
  isArchived: i,
  isMigrating: r,
  hasRunningSubagentWork: s,
  fullLoaderOnly: o
}) {
  if (!o) return r4k({
    status: t,
    source: e,
    isArchived: i,
    isMigrating: r
  }) ? {
    kind: "glyph",
    badge: s4k({
      status: t,
      hasUnreadMessages: n,
      hasRunningSubagentWork: s
    })
  } : {
    kind: "status-icon"
  };
  const a = RIi({
    status: t,
    source: e,
    isArchived: i,
    isMigrating: r
  });
  if (r === !0 || a === "archived" || a === "draft") return {
    kind: "status-icon"
  };
  const c = a4k({
    status: t,
    hasUnreadMessages: n
  });
  return t === "in_progress" || s === !0 ? {
    kind: "loader",
    badge: c
  } : {
    kind: "glyph",
    badge: c
  };
}