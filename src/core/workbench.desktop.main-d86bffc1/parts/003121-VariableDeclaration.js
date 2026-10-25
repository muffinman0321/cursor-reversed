var Z4k = 16,
  Q4k = 8,
  D4m = 780;
function J4k(e) {
  return hbn(e) || e.policyValue !== void 0 || e.memoryValue !== void 0;
}
function eUk(e, t) {
  const n = t ? Q4k * 2 : 0,
    i = e.inspect(sYe);
  if (!J4k(i)) return D4m + n;
  const r = e.getValue(sYe);
  return typeof r != "number" || !Number.isFinite(r) || r <= 0 ? D4m + n : Math.round(r) + n;
}
function tUk(e) {
  return Math.max(0, e - Z4k);
}
function nUk(e) {
  return `${tUk(e)}px`;
}
I(), mi();
import { c as iUk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as WJn, jsxs as GJn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function RNa(e) {
  const t = iUk(25),
    {
      title: n,
      description: i,
      leading: r,
      action: s,
      onDismiss: o,
      dismissLabel: a,
      ariaLabel: c
    } = e,
    l = a === void 0 ? "Dismiss" : a,
    u = s !== void 0 ? "region" : "status";
  let h;
  t[0] !== r ? (h = r !== void 0 ? WJn("span", {
    "aria-hidden": !0,
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-l56j7k",
    children: r
  }) : null, t[0] = r, t[1] = h) : h = t[1];
  let p;
  t[2] !== n ? (p = WJn("div", {
    className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-11wthnw glass-1j61x8r glass-o1l8bm glass-1ja60sm glass-1wd3ewq",
    children: n
  }), t[2] = n, t[3] = p) : p = t[3];
  let g;
  t[4] !== i ? (g = WJn("div", {
    className: "glass-11wthnw glass-1j61x8r glass-o1l8bm glass-1ja60sm glass-19aaqeu glass-1mzt3pk",
    children: i
  }), t[4] = i, t[5] = g) : g = t[5];
  let f;
  t[6] !== p || t[7] !== g ? (f = GJn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-12mrbbr glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli",
    children: [p, g]
  }), t[6] = p, t[7] = g, t[8] = f) : f = t[8];
  let v;
  t[9] !== h || t[10] !== f ? (v = GJn("div", {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-ehausa glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-9vhyun glass-euugli",
    children: [h, f]
  }), t[9] = h, t[10] = f, t[11] = v) : v = t[11];
  let b;
  t[12] !== l || t[13] !== o ? (b = o !== void 0 ? WJn(Sr, {
    "aria-label": l,
    "data-action": "dismiss",
    onClick: o,
    size: "md",
    variant: "text",
    children: l
  }) : null, t[12] = l, t[13] = o, t[14] = b) : b = t[14];
  let y;
  t[15] !== s ? (y = s !== void 0 ? GJn(Sr, {
    "aria-label": s.ariaLabel ?? s.label,
    onClick: s.onClick,
    size: "md",
    variant: "outline",
    children: [s.label, s.trailingArrow !== !1 ? WJn(ki, {
      "aria-hidden": !0,
      name: "arrow-right",
      size: "sm"
    }) : null]
  }) : null, t[15] = s, t[16] = y) : y = t[16];
  let w;
  t[17] !== b || t[18] !== y ? (w = GJn("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-ehausa glass-1c4vz4f glass-2lah0s glass-dl72j9 glass-8x9d4c glass-187m5qt",
    children: [b, y]
  }), t[17] = b, t[18] = y, t[19] = w) : w = t[19];
  let E;
  return t[20] !== c || t[21] !== w || t[22] !== u || t[23] !== v ? (E = GJn("div", {
    className: "glass-78zum5 glass-1q0g3np glass-6s0dn4 glass-kh2ocl glass-1a02dak glass-1qqbgdy glass-12h1iku glass-1t8xvyj glass-1yraood glass-usxwy5 glass-1jpuwqu glass-1pkpdue glass-1ccqatf glass-mkeg23 glass-1y0btm7 glass-4a3e25",
    "aria-label": c,
    "data-component": "settings-inline-banner",
    role: u,
    children: [v, w]
  }), t[20] = c, t[21] = w, t[22] = u, t[23] = v, t[24] = E) : E = t[24], E;
}
I();
import { c as rUk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as P4m } from "./react-runtime/react/esm-index-production.js";
Ec(), mne();
import { jsx as L4m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sUk(e, t) {
  return e.kind !== t.kind ? !1 : e.kind === "progress" && t.kind === "progress" ? e.direction === t.direction && e.doneCount === t.doneCount && e.totalCount === t.totalCount : !0;
}
var oUk = {
  isEqual: sUk
};
function aUk() {
  const e = rUk(31),
    t = qi(Pje);
  let n;
  e[0] !== t ? (n = () => t.bannerState(), e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    r = zx(t.onDidChange, i, oUk);
  let s, o;
  e[2] !== t ? (s = () => {
    t.refresh();
  }, o = [t], e[2] = t, e[3] = s, e[4] = o) : (s = e[3], o = e[4]), P4m(s, o);
  let a, c;
  e[5] !== t || e[6] !== r.kind ? (a = () => {
    r.kind === "offer" && t.reportBannerShown();
  }, c = [t, r.kind], e[5] = t, e[6] = r.kind, e[7] = a, e[8] = c) : (a = e[7], c = e[8]), P4m(a, c);
  let l;
  e[9] !== t ? (l = () => {
    t.start("TO_STORE", "banner");
  }, e[9] = t, e[10] = l) : l = e[10];
  const u = l;
  let h;
  e[11] !== t ? (h = () => {
    t.dismissBanner();
  }, e[11] = t, e[12] = h) : h = e[12];
  const p = h;
  let g;
  e[13] !== t ? (g = () => {
    t.cancel();
  }, e[13] = t, e[14] = g) : g = e[14];
  const f = g;
  if (r.kind === "hidden") return null;
  if (r.kind === "progress") {
    if (!r.startedFromBanner) return null;
    let y;
    e[15] !== r.direction ? (y = Xme.progressTitle(r.direction), e[15] = r.direction, e[16] = y) : y = e[16];
    const w = y;
    let E;
    e[17] !== f ? (E = {
      label: Xme.progressCancel,
      onClick: f,
      trailingArrow: !1
    }, e[17] = f, e[18] = E) : E = e[18];
    let x;
    e[19] !== r.doneCount || e[20] !== r.totalCount ? (x = Xme.progressDescription(r.doneCount, r.totalCount), e[19] = r.doneCount, e[20] = r.totalCount, e[21] = x) : x = e[21];
    let A;
    return e[22] !== x || e[23] !== E || e[24] !== w ? (A = L4m(RNa, {
      action: E,
      ariaLabel: w,
      description: x,
      title: w
    }), e[22] = x, e[23] = E, e[24] = w, e[25] = A) : A = e[25], A;
  }
  let v;
  e[26] !== u ? (v = {
    label: Xme.offerAction,
    onClick: u
  }, e[26] = u, e[27] = v) : v = e[27];
  let b;
  return e[28] !== p || e[29] !== v ? (b = L4m(RNa, {
    action: v,
    ariaLabel: Xme.ariaLabel,
    description: Xme.offerDescription,
    dismissLabel: Xme.offerDismiss,
    onDismiss: p,
    title: Xme.offerTitle
  }), e[28] = p, e[29] = v, e[30] = b) : b = e[30], b;
}
oXt(), Phr(), I(), Sc(), qn();
var N4m = "https://cursor.com/download/bot?download=1";
function cUk(e, {
  backendUrl: t,
  platform: n = Bfe,
  arch: i = Ffe
}) {
  const r = uQg({
    os: n,
    arch: i
  });
  return r === void 0 ? N4m : lQg({
    platform: r,
    attribution: e,
    origin: t
  }) ?? N4m;
}
uHo(), I();
function lUk(e) {
  const {
      skillDescriptors: t,
      pendingPublications: n,
      runningOperations: i
    } = e,
    r = uUk(e),
    s = new Map(n.map(u => [u.identity, u])),
    o = new Map(i.map(u => [u.identity, u.kind])),
    {
      buckets: a,
      unidentified: c
    } = dUk(t),
    l = [...c];
  for (const u of a.values()) l.push(...hUk(u, {
    ownedPluginIds: r,
    pending: s.get(u.identity),
    running: o.get(u.identity)
  }));
  for (const u of n) a.has(u.identity) || l.push({
    order: t.length,
    row: DNa(u, o.get(u.identity))
  });
  return l.sort((u, h) => u.order - h.order).map(({
    row: u
  }) => u);
}
function uUk(e) {
  const {
      installedPlugins: t,
      currentUserId: n,
      pendingPublications: i
    } = e,
    r = new Set();
  if (n !== void 0) for (const s of t) s.publisher?.ownerUserId === n && r.add(s.id);
  for (const s of i) s.published && s.pluginId !== void 0 && r.add(s.pluginId);
  return r;
}
function dUk(e) {
  const t = new Map(),
    n = [];
  return e.forEach((i, r) => {
    const s = s_k(i);
    if (s === void 0) {
      n.push({
        order: r,
        row: i
      });
      return;
    }
    let o = t.get(s);
    o === void 0 && (o = {
      identity: s,
      order: r,
      local: void 0,
      pluginCopies: []
    }, t.set(s, o)), i.scope === "plugin" ? o.pluginCopies.push({
      order: r,
      descriptor: i
    }) : o.local = i;
  }), {
    buckets: t,
    unidentified: n
  };
}
function hUk(e, {
  ownedPluginIds: t,
  pending: n,
  running: i
}) {
  const r = n !== void 0 && !n.published && n.pluginId !== void 0 ? e.pluginCopies.filter(({
      descriptor: h
    }) => h.pluginId !== n.pluginId) : e.pluginCopies,
    s = r.find(({
      descriptor: h
    }) => h.pluginId !== void 0 && t.has(h.pluginId)),
    o = r.filter(h => h !== s).map(({
      order: h,
      descriptor: p
    }) => ({
      order: h,
      row: p
    })),
    a = n?.published ?? s !== void 0,
    c = a ? n?.pluginId ?? s?.descriptor.pluginId : void 0;
  if (n !== void 0 && n.destinationFilePath !== void 0) {
    const h = pUk(e, n.destinationFilePath);
    return [...o, {
      order: e.order,
      row: h === void 0 ? DNa(n, i) : MNa(h, {
        published: a,
        pluginId: c,
        running: i,
        inAgentStore: n.inAgentStore
      })
    }];
  }
  const u = (a ? s?.descriptor : e.local) ?? e.local ?? s?.descriptor;
  return u === void 0 ? n === void 0 ? o : [...o, {
    order: e.order,
    row: DNa(n, i)
  }] : [...o, {
    order: e.order,
    row: MNa(u, {
      published: a,
      pluginId: c,
      running: i,
      inAgentStore: n?.inAgentStore
    })
  }];
}
function pUk(e, t) {
  const n = qQ(t);
  return [e.local, ...e.pluginCopies.map(({
    descriptor: i
  }) => i)].find(i => i !== void 0 && qQ(i.filePath) === n);
}
function MNa(e, {
  published: t,
  pluginId: n,
  running: i,
  inAgentStore: r
}) {
  return {
    ...e,
    scope: "user",
    publishedByCurrentUser: t,
    pluginId: n,
    pendingSkillAction: i,
    inAgentStore: r ?? e.inAgentStore
  };
}
function DNa(e, t) {
  const n = e.destinationFilePath;
  return MNa(n === void 0 ? e.rowWhenStarted : {
    ...e.rowWhenStarted,
    filePath: n
  }, {
    published: e.published,
    pluginId: e.published ? e.pluginId : void 0,
    running: t,
    inAgentStore: e.inAgentStore
  });
}
mEt(), I(), Lp(), wi(), Sn(), xu(), Xn(), tr(), Xa(), bp(), tc(), Na(), Vn(), em(), ap(), di(), FR(), eh(), B0(), KG(), I(), qn(), Mn(), nt();
var mUk = "mcp_grant_migration_enabled",
  pon = vn("mcpGrantMigrationService"),
  gUk = class {
    isEnabled() {
      return !1;
    }
    async migrateServerPlacedGrants() {
      return {
        enabled: !1
      };
    }
    async convertGrantHoldsAfterServerLogin() {
      return [];
    }
    async releaseHoldsForRow() {
      return [];
    }
  };
IFt || un(pon, gUk, 1), $zt(), ea(), sE(), Tp(), f4n(), ktr(), NA(), rEe(), FNe(), sz(), I1(), Kzt(), M$e(), wo(), HZ(), W2(), NC(), jr(), $i(), tH(), Ks(), Ul(), trt(), Tu(), K7e(), ITt(), Yw(), FUn(), Ty(), vz(), rl(), WR(), jc(), Wi(), lo(), I(), Mn(), nt();
var ARr = vn("customizePrimitiveSourceServiceTarget"),
  fUk = class {
    constructor() {
      this.stack = [], this.nextRegistrationId = 0;
    }
    pushTarget(e) {
      const t = {
        id: this.nextRegistrationId++,
        service: e
      };
      return this.stack.push(t), {
        dispose: () => {
          const n = this.stack.findIndex(i => i.id === t.id);
          n >= 0 && this.stack.splice(n, 1);
        }
      };
    }
    resolve(e) {
      return this.stack.at(-1)?.service ?? e;
    }
  };
un(ARr, fUk, 1);
function vUk(e) {
  return e.invokeFunction(t => ({
    instantiationService: e,
    adminSettingsService: t.get(kw),
    aiService: t.get(ju),
    userAgentStoreSkillsSyncSettingsService: t.get(YAr),
    analyticsService: t.get(Yo),
    clipboardService: t.get(Fu),
    commandService: t.get(Wn),
    configurationService: t.get(qt),
    composerService: t.get(Hh),
    composerChatService: t.get($R),
    composerDataService: t.get(Qs),
    composerExtensibilityService: t.get(YYt),
    cloudCatalogService: t.get(Qnr),
    cloudMcpOAuthLoopbackService: t.get(z7e),
    cursorAuthenticationService: t.get(Xs),
    cursorCredsService: t.get(D1),
    cursorHooksService: t.get(U8),
    cursorRulesService: t.get(BR),
    editorService: t.get(hn),
    experimentRefreshService: t.get(w8),
    experimentService: t.get(zr),
    fileDialogService: t.get(Uf),
    fileService: t.get(Mi),
    gitContextService: t.get(Gk),
    hostService: t.get(ec),
    hostedMcpPlacementService: t.get(spe),
    knowledgeBaseService: t.get(S$e),
    labelService: t.get(pc),
    logService: t.get(Gn),
    mcpService: t.get($0),
    mcpConfigService: t.get($Kt),
    mcpGrantMigrationService: t.get(pon),
    mcpInstallationService: t.get(s9n),
    mcpProcessSnapshotFanoutService: t.get(ert),
    mcpToolServiceClient: t.get(F1t),
    mcpWellKnownDetectionService: t.get(iEe),
    metricsService: t.get(yp),
    notificationService: t.get(pi),
    openerService: t.get(zs),
    pathService: t.get(ql),
    pluginsProviderService: t.get(mL),
    prettyDialogService: t.get(m0),
    primitiveSourceService: t.get(wGe),
    primitiveSourceServiceTarget: t.get(ARr),
    productService: t.get(Ko),
    progressService: t.get(Om),
    projectService: t.get(vUn),
    quickInputService: t.get(Vs),
    skillPublicationService: t.get(OTa),
    reactiveStorageService: t.get(Co),
    repositoryService: t.get(hH),
    storageService: t.get(_n),
    structuredLogService: t.get(Yh),
    subagentsService: t.get(sye),
    telemetryService: t.get(jh),
    workbenchEnvironmentService: t.get(nr),
    workspaceCollectionService: t.get(oz),
    workspaceContextService: t.get(ei),
    workspacesService: t.get(JD)
  }));
}
I(), hm();
var O4m = "customize.grokBotCallout.dismissed";
function _Uk({
  isSignedIn: e
}) {
  return !Dc.localMode && e;
}
function bUk({
  experimentEnabled: e,
  dismissed: t
}) {
  return e && !t;
}
I(), a_(), mi(), PNe();
import { useRef as yUk, useState as PNa } from "./react-runtime/react/esm-index-production.js";
I(), mi(), PNe();
var LNa = "Your account holds remote servers only. Add a command server to this computer instead.";
function SUk(e, t) {
  return e.type !== "HTTP" ? {
    error: LNa
  } : {
    request: {
      name: e.name.trim(),
      url: e.url,
      serverConfigJson: JSON.stringify(CUe(e)),
      surface: t
    }
  };
}
var kUk = "This server reads values from your environment, which your Cursor account can't resolve. Put the values in mcp.json first, or keep the server on this computer.",
  wUk = "This server's mcp.json entry says where it runs. Remove its `placement` field to move it to your account.";
function mon(e) {
  return e !== void 0 && e.includes("${");
}
function CUk(e, t) {
  if (e.type !== "streamableHttp" || e.url === void 0 || e.url.trim().length === 0) return {
    error: LNa
  };
  if (e.placement !== void 0) return {
    error: wUk
  };
  const n = e.headers ?? {};
  if (e.envFile !== void 0 || mon(e.url) || Object.entries(n).some(([r, s]) => mon(r) || mon(s)) || mon(e.auth?.CLIENT_ID) || mon(e.auth?.CLIENT_SECRET) || (e.auth?.scopes ?? []).some(mon)) return {
    error: kUk
  };
  const i = {
    url: e.url,
    ...(Object.keys(n).length > 0 ? {
      headers: n
    } : {}),
    ...(e.auth === void 0 ? {} : {
      auth: e.auth
    }),
    ...(e.enabledTools === void 0 ? {} : {
      enabledTools: [...e.enabledTools]
    })
  };
  return {
    request: {
      name: e.name.trim(),
      url: e.url,
      serverConfigJson: JSON.stringify(i),
      surface: t
    }
  };
}
async function TUk(e, t) {
  const n = await e.addMcpServer(new mnr({
    name: t.name,
    serverConfigJson: t.serverConfigJson,
    surface: t.surface
  }));
  switch (n.result.case) {
    case "added":
      return {
        kind: "added",
        serverId: Number(n.result.value.serverId),
        name: n.result.value.name
      };
    case "refused":
      {
        const {
          reason: i,
          message: r,
          existingServerName: s
        } = n.result.value;
        return {
          kind: "refused",
          reason: i,
          message: r,
          ...(s.length > 0 ? {
            existingServerName: s
          } : {})
        };
      }
    default:
      throw new Error("The MCP server could not be added to your account.");
  }
}
function EUk(e) {
  if (e.kind === "added") return {
    removeLocal: !0,
    accountName: e.name
  };
  const t = e.existingServerName;
  switch (e.reason) {
    case D9n.URL_TAKEN:
      return {
        removeLocal: !1,
        severity: "info",
        message: t === void 0 ? "A server on your Cursor account already uses this URL, so the copy on this computer was kept." : `"${t}" is already on your Cursor account with this URL, so the copy on this computer was kept.`
      };
    case D9n.URL_PROVIDED:
      return {
        removeLocal: !1,
        severity: "info",
        message: t === void 0 ? "A team or plugin server already uses this URL, so the copy on this computer was kept." : `You already get "${t}" on this URL from your team or a plugin, so the copy on this computer was kept.`
      };
    default:
      return {
        removeLocal: !1,
        severity: "error",
        message: `${e.message} The copy on this computer was kept.`
      };
  }
}
import { jsx as vlt, jsxs as jJn, Fragment as IUk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xUk({
  open: e,
  onOpenChange: t,
  onSubmit: n
}) {
  const [i, r] = PNa(null),
    [s, o] = PNa(),
    [a, c] = PNa(!1),
    l = yUk(0),
    u = () => {
      l.current += 1, r(null), o(void 0), c(!1), t(!1);
    },
    h = async () => {
      if (i === null || a) return;
      const p = SUk(i, uEe.CUSTOMIZE);
      if ("error" in p) {
        o(p.error);
        return;
      }
      c(!0), o(void 0);
      const g = l.current;
      try {
        const f = await n(p.request);
        if (l.current !== g) return;
        if (f.kind === "refused") {
          o(f.message), c(!1);
          return;
        }
        u();
      } catch (f) {
        if (l.current !== g) return;
        o(f instanceof Error ? f.message : "Could not add the MCP server to your account."), c(!1);
      }
    };
  return jJn(Ql, {
    "aria-label": "Add MCP server to your account",
    onOpenChange: p => {
      p || u();
    },
    open: e,
    size: "lg",
    children: [jJn(Ql.Header, {
      children: [jJn("div", {
        children: [vlt(Ql.Title, {
          children: "Add MCP server to your account"
        }), vlt(Ql.Description, {
          children: "It runs on Cursor's servers, so it works on every computer you sign in on and in cloud agents. You sign in to it once."
        })]
      }), vlt(Ql.Close, {})]
    }), vlt(Ql.Content, {
      children: vlt(JBn, {
        actions: jJn(IUk, {
          children: [vlt(Sr, {
            disabled: a,
            onClick: u,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), jJn(Sr, {
            disabled: a || i === null,
            onClick: () => void h(),
            size: "sm",
            variant: "primary",
            children: [a ? vlt(kde, {
              indeterminate: !0,
              size: "xs"
            }) : null, "Add"]
          })]
        }),
        alert: s === void 0 ? null : vlt($s, {
          color: "red",
          role: "alert",
          size: "sm",
          children: s
        }),
        autoFocus: !0,
        disabled: a,
        onChange: r,
        remoteOnly: !0,
        value: i
      })
    })]
  });
}
I(), a_(), mi(), PNe();
import { useRef as AUk, useState as NNa } from "./react-runtime/react/esm-index-production.js";
I(), Snr(), mi(), fm(), PNe(), Su();
async function RUk(e, t) {
  const n = await e.deleteMcpServer(new BAo({
    serverId: BigInt(t.serverId),
    surface: t.surface
  }));
  return {
    signedOut: n.signedOut,
    ...(n.signInKeptFor.length > 0 ? {
      signInKeptFor: n.signInKeptFor
    } : {})
  };
}
function MUk(e) {
  if (!(e === void 0 || e <= 0)) return e === 1 ? "1 automation uses it and will fail until you pick another server." : `${e} automations use it and will fail until you pick another server.`;
}
function DUk(e) {
  const t = MUk(e.automationCount);
  return {
    title: `Remove ${e.name} from your Cursor account?`,
    message: ["It stops working in Grok Bot, cloud agents and automations. Cursor's servers forget your sign-in to it, unless another server you use has the same URL.", ...(t === void 0 ? [] : [t])].join(" ")
  };
}
function PUk(e, t) {
  return t.signInKeptFor !== void 0 ? `Removed ${e} from your Cursor account. You stay signed in on Cursor's servers because "${t.signInKeptFor}" uses the same URL.` : t.signedOut ? `Removed ${e} from your Cursor account, and Cursor's servers forgot your sign-in to it.` : `Removed ${e} from your Cursor account.`;
}
function LUk(e) {
  const {
    stored: t
  } = e;
  return {
    serverId: e.serverId,
    name: e.name,
    stored: t,
    input: {
      name: e.name,
      type: "HTTP",
      url: t.url,
      headers: {
        ...(t.headers ?? {})
      },
      ...(t.auth === void 0 ? {} : {
        auth: {
          ...t.auth
        }
      })
    },
    ...(e.automationCount === void 0 ? {} : {
      automationCount: e.automationCount
    })
  };
}
function F4m(e, t) {
  const {
      url: n,
      headers: i,
      auth: r,
      placement: s,
      ...o
    } = e,
    a = CUe(t),
    c = e.auth?.CLIENT_ID,
    l = a.auth !== void 0 && c !== void 0 && a.auth.CLIENT_ID === c.trim() ? {
      ...a.auth,
      CLIENT_ID: c
    } : a.auth;
  return {
    ...o,
    ...a,
    ...(l === void 0 ? {} : {
      auth: l
    })
  };
}
function NUk(e, t, n) {
  return t.type !== "HTTP" ? {
    error: LNa
  } : {
    request: {
      serverId: e.serverId,
      name: t.name.trim(),
      serverConfigJson: JSON.stringify(F4m(e.stored, t)),
      surface: n
    }
  };
}
function OUk(e, t) {
  return t.name.trim() === e.name.trim() && JSON.stringify(CUe(t)) === JSON.stringify(CUe(e));
}
function FUk(e, t) {
  const n = [...(e ?? [])].sort(),
    i = [...(t ?? [])].sort();
  return n.length === i.length && n.every((r, s) => r === i[s]);
}
function BUk(e, t) {
  if (t === null || t.type !== "HTTP") return !1;
  const {
      stored: n
    } = e,
    i = F4m(n, t);
  return hEe(n.url) !== hEe(i.url) ? !0 : (n.auth?.CLIENT_ID ?? "") !== (i.auth?.CLIENT_ID ?? "") || (n.auth?.CLIENT_SECRET ?? "") !== (i.auth?.CLIENT_SECRET ?? "") || !FUk(n.auth?.scopes, i.auth?.scopes);
}
function UUk(e) {
  const t = "Saving signs you out of this server on Cursor's servers. Sign in again from its row.";
  return e === void 0 || e <= 0 ? t : e === 1 ? `${t} 1 automation uses it and fails until you do.` : `${t} ${e} automations use it and fail until you do.`;
}
async function $Uk(e, t) {
  const n = await e.updateMcpServer(new FAo({
    serverId: BigInt(t.serverId),
    name: t.name,
    serverConfigJson: t.serverConfigJson,
    surface: t.surface
  }));
  switch (n.result.case) {
    case "updated":
      return {
        kind: "updated",
        name: n.result.value.name,
        signedOut: n.result.value.signedOut
      };
    case "refused":
      {
        const {
          reason: i,
          message: r,
          existingServerName: s
        } = n.result.value;
        return {
          kind: "refused",
          reason: i,
          message: r,
          ...(s.length > 0 ? {
            existingServerName: s
          } : {})
        };
      }
    default:
      throw new Error("The MCP server in your account could not be saved.");
  }
}
function HUk(e) {
  return e.signedOut ? `Saved ${e.name}. Cursor's servers signed you out of it because its URL or OAuth client changed, so sign in again from its row.` : void 0;
}
async function WUk(e, t) {
  await e.setMcpServerEnabled(new UAo({
    serverId: BigInt(t.serverId),
    enabled: t.enabled,
    surface: t.surface
  }));
}
var GUk = class {
  constructor() {
    this.servers = new Map();
  }
  enqueue(e, t) {
    const n = this.servers.get(e),
      i = (n?.latest ?? 0) + 1,
      r = () => this.servers.get(e)?.latest === i,
      s = (n?.tail ?? Promise.resolve()).then(() => r() ? t(r) : void 0);
    return this.servers.set(e, {
      latest: i,
      tail: s.catch(() => {})
    }), s;
  }
};
function jUk(e) {
  for (const t of e.details) {
    if (t instanceof Mb) return t;
    if ("type" in t && t.type === Mb.typeName) {
      const n = t.value instanceof Uint8Array ? t.value : Uint8Array.from(Object.values(t.value));
      try {
        return Mb.fromBinary(n);
      } catch {
        return;
      }
    }
  }
}
var VUk = "This server changed on your Cursor account at the same moment. Try again.";
function ONa(e, t) {
  if (!(e instanceof Wo)) return t;
  const n = jUk(e)?.details;
  switch (e.code) {
    case ps.FailedPrecondition:
      return n?.isRetryable === !0 ? VUk : n?.detail || t;
    case ps.NotFound:
    case ps.InvalidArgument:
      return n?.detail || t;
    default:
      return t;
  }
}
function B4m(e) {
  return e instanceof Wo && e.code === ps.NotFound;
}
import { jsx as Bje, jsxs as gon, Fragment as qUk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zUk({
  target: e,
  ...t
}) {
  return e === void 0 ? null : Bje(KUk, {
    target: e,
    ...t
  }, e.serverId);
}
function KUk({
  target: e,
  onClose: t,
  onSubmit: n
}) {
  const [i, r] = NNa(e.input),
    [s, o] = NNa(),
    [a, c] = NNa(!1),
    l = AUk(!1),
    u = () => {
      l.current = !0, t();
    },
    h = i !== null && OUk(e.input, i),
    p = BUk(e, i),
    g = async () => {
      if (i === null || a) return;
      const f = NUk(e, i, uEe.CUSTOMIZE);
      if ("error" in f) {
        o(f.error);
        return;
      }
      c(!0), o(void 0);
      try {
        const v = await n(f.request);
        if (l.current) return;
        if (v.kind === "refused") {
          o(v.message), c(!1);
          return;
        }
        u();
      } catch (v) {
        if (l.current) return;
        o(ONa(v, `Could not save ${e.name} to your Cursor account.`)), c(!1);
      }
    };
  return gon(Ql, {
    "aria-label": `Edit ${e.name}`,
    onOpenChange: f => {
      f || u();
    },
    open: !0,
    size: "lg",
    children: [gon(Ql.Header, {
      children: [gon("div", {
        children: [gon(Ql.Title, {
          children: ["Edit ", e.name]
        }), Bje(Ql.Description, {
          children: "Changes apply wherever you use it from your Cursor account: every computer you sign in on, cloud agents and automations."
        })]
      }), Bje(Ql.Close, {})]
    }), Bje(Ql.Content, {
      children: Bje(JBn, {
        actions: gon(qUk, {
          children: [Bje(Sr, {
            disabled: a,
            onClick: u,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), gon(Sr, {
            disabled: a || i === null || h,
            onClick: () => void g(),
            size: "sm",
            variant: "primary",
            children: [a ? Bje(kde, {
              indeterminate: !0,
              size: "xs"
            }) : null, "Save"]
          })]
        }),
        alert: s !== void 0 ? Bje($s, {
          color: "red",
          role: "alert",
          size: "sm",
          children: s
        }) : p ? Bje($s, {
          color: "secondary",
          role: "note",
          size: "sm",
          children: UUk(e.automationCount)
        }) : null,
        autoFocus: !0,
        disabled: a,
        onChange: r,
        remoteOnly: !0,
        value: i
      })
    })]
  });
}
I(), a_(), mi();
import { useCallback as RRr, useState as U4m, useSyncExternalStore as YUk } from "./react-runtime/react/esm-index-production.js";
I();
function XUk(e) {
  return {
    name: e.name,
    server: e.config,
    ...(e.note === void 0 ? {} : {
      note: e.note
    })
  };
}
function $4m(e) {
  const t = e.server;
  return !t.command && t.url !== void 0 ? {
    name: e.name,
    type: "HTTP",
    url: t.url,
    headers: t.headers ?? {},
    ...(t.auth === void 0 ? {} : {
      auth: {
        CLIENT_ID: t.auth.CLIENT_ID,
        CLIENT_SECRET: t.auth.CLIENT_SECRET
      }
    })
  } : {
    name: e.name,
    type: "STDIO",
    command: t.command ?? "",
    args: t.args ?? [],
    env: t.env ?? {}
  };
}
function ZUk(e, t) {
  const n = e.server;
  if (t.type === "HTTP") {
    const r = {
      ...n,
      url: t.url,
      headers: t.headers,
      command: void 0,
      args: void 0,
      env: void 0,
      auth: t.auth?.CLIENT_ID === void 0 ? void 0 : {
        CLIENT_ID: t.auth.CLIENT_ID,
        CLIENT_SECRET: t.auth.CLIENT_SECRET,
        scopes: n.auth?.scopes
      }
    };
    return {
      name: t.name,
      server: r
    };
  }
  const i = {
    ...n,
    command: t.command,
    args: t.args,
    env: t.env,
    url: void 0,
    headers: void 0,
    auth: void 0
  };
  return {
    name: t.name,
    server: i
  };
}
import { jsx as _lt, jsxs as VJn, Fragment as QUk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function JUk({
  mcpInstallationService: e
}) {
  const t = YUk(RRr(c => {
      const l = e.onDidChangeProposedServer(c);
      return () => l.dispose();
    }, [e]), RRr(() => e.getProposedServer(), [e])),
    [n, i] = U4m(() => t),
    [r, s] = U4m(() => t === void 0 ? null : $4m(t));
  t !== n && (i(t), s(t === void 0 ? null : $4m(t)));
  const o = RRr(() => {
      e.clearInstallation();
    }, [e]),
    a = RRr(() => {
      t === void 0 || r === null || (e.updateProposedServer(ZUk(t, r)), e.installProposedServer());
    }, [r, e, t]);
  return VJn(Ql, {
    "aria-label": "Install MCP server",
    onOpenChange: c => {
      c || o();
    },
    open: t !== void 0,
    size: "lg",
    children: [VJn(Ql.Header, {
      children: [VJn("div", {
        children: [_lt(Ql.Title, {
          children: "Install MCP server?"
        }), _lt(Ql.Description, {
          children: "Review the configuration before adding it to your MCP servers."
        })]
      }), _lt(Ql.Close, {})]
    }), VJn(Ql.Content, {
      children: [t?.note === void 0 ? null : _lt($s, {
        color: "secondary",
        role: "status",
        size: "sm",
        children: t.note
      }), r?.type === "STDIO" ? _lt($s, {
        color: "secondary",
        role: "alert",
        size: "sm",
        children: "Installing an MCP server will execute commands with the same privileges as your user. Only proceed if you fully trust the server source and understand the implications."
      }) : null, _lt(JBn, {
        actions: VJn(QUk, {
          children: [_lt(Sr, {
            onClick: o,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), _lt(Sr, {
            disabled: r === null,
            onClick: a,
            size: "sm",
            variant: "primary",
            children: "Install"
          })]
        }),
        autoFocus: !0,
        onChange: s,
        value: r
      })]
    })]
  });
}
I(), mg();
var H4m = new PZt({
    defaultOptions: {
      queries: {
        staleTime: 3e4,
        refetchOnWindowFocus: !1,
        retry: 1
      }
    }
  }),
  W4m = 0,
  FNa = new Set();
function e8k() {
  W4m++, H4m.clear();
  for (const e of [...FNa]) e();
}
function fon() {
  return W4m;
}
function t8k(e) {
  return FNa.add(e), () => {
    FNa.delete(e);
  };
}
I(), Sc(), mg(), $u(), eo(), Cw(), V7n(), VIo();
import { useEffect as n8k } from "./react-runtime/react/esm-index-production.js";
I(), $u(), gn(), eo(), Cw(), VIo(), Zoe();
var i8k = 300 * 1e3,
  Uje = new Map(),
  r8k = 0;
function BNa() {
  return {
    installCountByPluginId: new Map(),
    teamPinnedPlugins: []
  };
}
function G4m(e) {
  return e?.data !== void 0 && e.fetchedAtMs !== void 0 && Date.now() - e.fetchedAtMs < i8k;
}
async function s8k(e, t, n, i = lzt) {
  const r = await e.dashboardClient(),
    [s, o] = await Promise.all([op(r.getTeamPluginPopularity(new xuo({
      teamId: t,
      useReplica: n
    }), {
      headers: od(zn())
    }), i), op(r.getTeamPinnedMarketplacePlugins(new Ruo({
      teamId: t
    }), {
      headers: od(zn())
    }), i)]);
  return {
    installCountByPluginId: new Map((s?.counts ?? []).map(a => [a.pluginId.toString(), a.memberInstallCount])),
    teamPinnedPlugins: (o?.plugins ?? []).map(a => PF(a))
  };
}
function o8k() {
  Uje.clear();
}
function j4m(e) {
  if (e === void 0) return BNa();
  const t = Uje.get(e);
  return G4m(t) ? t.data : void 0;
}
async function a8k(e, t) {
  const n = t?.teamId ?? e.getTeamId();
  if (n === void 0) return BNa();
  const i = t?.useReplica ?? !0,
    r = Uje.get(n),
    s = r?.data !== void 0 && r.fetchedAtMs !== void 0 ? {
      data: r.data,
      fetchedAtMs: r.fetchedAtMs,
      requestId: r.requestId
    } : void 0;
  if (!t?.force && G4m(r)) return r.data;
  if (!t?.force && r?.promise !== void 0) return r.promise;
  const o = ++r8k,
    a = s8k(e, n, i, t?.rpcTimeoutMs).then(c => (Uje.get(n)?.requestId === o && Uje.set(n, {
      data: c,
      fetchedAtMs: Date.now(),
      requestId: o
    }), c)).catch(() => (Uje.get(n)?.requestId === o && (s !== void 0 ? Uje.set(n, s) : Uje.delete(n)), BNa()));
  return Uje.set(n, {
    ...r,
    promise: a,
    requestId: o
  }), a;
}
I(), Qt(), aye(), I();
function c8k(e) {
  return e !== "project";
}
function V4m(e, t) {
  switch (t) {
    case "all":
      return !0;
    case "global":
      return c8k(e);
    case "project":
      return e === "project" || e === "plugin";
  }
}
function q4m(e, t, n) {
  return e.filter(i => V4m(n(i), t));
}
var UNa = "cursor.customize.userDisplayNameCache";
function $Na(e) {
  const t = e;
  return Array.isArray(t.sources) && t.sources.length > 0 ? t.sources : Array.isArray(e.scopes) && e.scopes.length > 0 ? e.scopes : [];
}
function z4m(e) {
  const t = $Na(e);
  return t.includes("project") ? "project" : t.includes("team") ? "team" : (t.includes("user"), "user");
}
function l8k(e, t) {
  return e.trim().toLowerCase() === t.trim().toLowerCase();
}
function HNa(e) {
  switch (e) {
    case "project":
    case "claude-project":
    case "claude-project-local":
      return "project";
    case "plugin":
    case "claude-plugin":
      return "plugin";
    case "team":
    case "enterprise":
      return "team";
    default:
      return "user";
  }
}
function u8k(e) {
  switch (e.source) {
    case "project":
      return `project:${e.sourceId ?? e.sourceDisplayName ?? "workspace"}`;
    case "plugin":
    case "claude-plugin":
      return `${e.source}:${e.sourceId ?? e.pluginId ?? e.pluginDisplayName ?? "plugin"}`;
    default:
      return e.source;
  }
}
function d8k(e) {
  switch (e.source) {
    case "user":
      return "User";
    case "project":
      return e.sourceDisplayName ?? "Project";
    case "enterprise":
      return "Enterprise";
    case "team":
      return "Team";
    case "plugin":
    case "claude-plugin":
      return e.pluginDisplayName ?? e.pluginId ?? "Plugin";
    case "claude-user":
      return "Claude User";
    case "claude-project":
      return "Claude Project";
    case "claude-project-local":
      return "Claude Project (Local)";
    default:
      return e.source;
  }
}
function K4m(e) {
  if (NTe(e)) {
    const t = e.prompt;
    return `[prompt] ${t.substring(0, 60)}${t.length > 60 ? "\u2026" : ""}`;
  }
  return e.command;
}
function h8k(e, t) {
  const n = [],
    i = new Map(),
    r = e.getUserConfigUri(),
    s = e.getEnterpriseConfigUri();
  let o = 0;
  for (const a of e.getAllConfiguredHooks()) {
    const c = u8k(a),
      l = d8k(a),
      u = HNa(a.source);
    let h;
    if (a.source === "project" && a.sourceId) try {
      h = Ae.parse(a.sourceId);
    } catch (g) {
      t.warn("[CustomizeEditor] Failed to parse project hook config URI", g);
    } else a.source === "user" ? h = r : a.source === "enterprise" && (h = s);
    const p = h !== void 0;
    h !== void 0 && !i.has(c) && i.set(c, h);
    for (const g of a.scripts) n.push({
      id: `${c}::${a.step}::${o++}`,
      step: a.step,
      label: K4m(g),
      scope: u,
      sourceKey: c,
      sourceTitle: l,
      pluginId: a.pluginId,
      canOpenConfig: p
    });
  }
  return {
    descriptors: n,
    configUriBySourceKey: i
  };
}
function p8k(e, t) {
  return e.getHookExecutionLog().filter(n => V4m(HNa(n.source), t)).map(n => {
    const i = n.stderr?.trim() ?? "",
      r = i.length > 0 || n.exitCode !== void 0 && n.exitCode !== 0;
    return {
      id: n.id,
      rawId: n.id,
      step: n.step,
      label: K4m(n.script),
      scope: HNa(n.source),
      pluginId: n.pluginId,
      durationMs: n.duration,
      timestamp: n.timestamp.getTime(),
      transportMode: n.transportMode,
      hasError: r,
      errorMessage: r ? i.length > 0 ? i : `Hook exited with code ${n.exitCode}` : void 0,
      detailSections: m8k({
        request: n.request,
        response: n.response,
        stderr: i,
        exitCode: n.exitCode
      })
    };
  });
}