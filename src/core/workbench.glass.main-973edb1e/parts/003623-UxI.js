function UxI(t) {
  const {
      skillDescriptors: e,
      pendingPublications: n,
      runningOperations: i
    } = t,
    r = jxI(t),
    s = new Map(n.map(u => [u.identity, u])),
    o = new Map(i.map(u => [u.identity, u.kind])),
    {
      buckets: a,
      unidentified: l
    } = $xI(e),
    c = [...l];
  for (const u of a.values()) c.push(...HxI(u, {
    ownedPluginIds: r,
    pending: s.get(u.identity),
    running: o.get(u.identity)
  }));
  for (const u of n) a.has(u.identity) || c.push({
    order: e.length,
    row: Leu(u, o.get(u.identity))
  });
  return c.sort((u, d) => u.order - d.order).map(({
    row: u
  }) => u);
}
function jxI(t) {
  const {
      installedPlugins: e,
      currentUserId: n,
      pendingPublications: i
    } = t,
    r = new Set();
  if (n !== void 0) for (const s of e) s.publisher?.ownerUserId === n && r.add(s.id);
  for (const s of i) s.published && s.pluginId !== void 0 && r.add(s.pluginId);
  return r;
}
function $xI(t) {
  const e = new Map(),
    n = [];
  return t.forEach((i, r) => {
    const s = q6w(i);
    if (s === void 0) {
      n.push({
        order: r,
        row: i
      });
      return;
    }
    let o = e.get(s);
    o === void 0 && (o = {
      identity: s,
      order: r,
      local: void 0,
      pluginCopies: []
    }, e.set(s, o)), i.scope === "plugin" ? o.pluginCopies.push({
      order: r,
      descriptor: i
    }) : o.local = i;
  }), {
    buckets: e,
    unidentified: n
  };
}
function HxI(t, {
  ownedPluginIds: e,
  pending: n,
  running: i
}) {
  const r = n !== void 0 && !n.published && n.pluginId !== void 0 ? t.pluginCopies.filter(({
      descriptor: d
    }) => d.pluginId !== n.pluginId) : t.pluginCopies,
    s = r.find(({
      descriptor: d
    }) => d.pluginId !== void 0 && e.has(d.pluginId)),
    o = r.filter(d => d !== s).map(({
      order: d,
      descriptor: h
    }) => ({
      order: d,
      row: h
    })),
    a = n?.published ?? s !== void 0,
    l = a ? n?.pluginId ?? s?.descriptor.pluginId : void 0;
  if (n !== void 0 && n.destinationFilePath !== void 0) {
    const d = WxI(t, n.destinationFilePath);
    return [...o, {
      order: t.order,
      row: d === void 0 ? Leu(n, i) : Neu(d, {
        published: a,
        pluginId: l,
        running: i,
        inAgentStore: n.inAgentStore
      })
    }];
  }
  const u = (a ? s?.descriptor : t.local) ?? t.local ?? s?.descriptor;
  return u === void 0 ? n === void 0 ? o : [...o, {
    order: t.order,
    row: Leu(n, i)
  }] : [...o, {
    order: t.order,
    row: Neu(u, {
      published: a,
      pluginId: l,
      running: i,
      inAgentStore: n?.inAgentStore
    })
  }];
}
function WxI(t, e) {
  const n = _ce(e);
  return [t.local, ...t.pluginCopies.map(({
    descriptor: i
  }) => i)].find(i => i !== void 0 && _ce(i.filePath) === n);
}
function Neu(t, {
  published: e,
  pluginId: n,
  running: i,
  inAgentStore: r
}) {
  return {
    ...t,
    scope: "user",
    publishedByCurrentUser: e,
    pluginId: n,
    pendingSkillAction: i,
    inAgentStore: r ?? t.inAgentStore
  };
}
function Leu(t, e) {
  const n = t.destinationFilePath;
  return Neu(n === void 0 ? t.rowWhenStarted : {
    ...t.rowWhenStarted,
    filePath: n
  }, {
    published: t.published,
    pluginId: t.published ? t.pluginId : void 0,
    running: e,
    inAgentStore: t.inAgentStore
  });
}
CMv(), gMn(), E(), M_(), ds(), ur(), Xf(), Xi(), Gs(), au(), sb(), Gu(), Ja(), er(), jm(), zv(), wr(), HD(), jc(), j1(), EJ(), E(), Ri(), Un(), kt();
var GxI = "mcp_grant_migration_enabled",
  F$n = Qn("mcpGrantMigrationService"),
  qxI = class {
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
Lpn || Cn(F$n, qxI, 1), jRn(), Ss(), s_(), rp(), p2i(), ncs(), I2(), WPe(), Nze(), Gpe(), Jy(), uDs(), VRn(), O_(), Rs(), ble(), yR(), xw(), ao(), $o(), CF(), bs(), bd(), Clt(), sh(), gze(), aIt(), zd(), JPi(), g1(), PJ(), Hl(), OE(), _d(), fs(), kc(), LJt(), E(), Un(), kt();
var BZs = Qn("customizePrimitiveSourceServiceTarget"),
  zxI = class {
    constructor() {
      this.stack = [], this.nextRegistrationId = 0;
    }
    pushTarget(t) {
      const e = {
        id: this.nextRegistrationId++,
        service: t
      };
      return this.stack.push(e), {
        dispose: () => {
          const n = this.stack.findIndex(i => i.id === e.id);
          n >= 0 && this.stack.splice(n, 1);
        }
      };
    }
    resolve(t) {
      return this.stack.at(-1)?.service ?? t;
    }
  };
Cn(BZs, zxI, 1), znc();
function aFb(t) {
  return t.invokeFunction(e => ({
    instantiationService: t,
    adminSettingsService: e.get(fb),
    aiService: e.get(Ql),
    userAgentStoreSkillsSyncSettingsService: e.get(v9i),
    analyticsService: e.get(Zr),
    clipboardService: e.get(Wf),
    commandService: e.get(sr),
    configurationService: e.get(fi),
    composerService: e.get(ep),
    composerChatService: e.get(L0),
    composerDataService: e.get(no),
    composerExtensibilityService: e.get(eMn),
    cloudCatalogService: e.get(YAi),
    cloudMcpOAuthLoopbackService: e.get(k4e),
    cursorAuthenticationService: e.get(ts),
    cursorCredsService: e.get(Fv),
    cursorHooksService: e.get(PV),
    cursorRulesService: e.get(SR),
    editorService: e.get(mr),
    experimentRefreshService: e.get(AO),
    experimentService: e.get(Pr),
    fileDialogService: e.get(Zy),
    fileService: e.get(Vr),
    gitContextService: e.get(ob),
    hostService: e.get(Ec),
    hostedMcpPlacementService: e.get(XCe),
    knowledgeBaseService: e.get(nVe),
    labelService: e.get(Kp),
    logService: e.get(Ni),
    mcpService: e.get(Iw),
    mcpConfigService: e.get(G2n),
    mcpGrantMigrationService: e.get(F$n),
    mcpInstallationService: e.get($xi),
    mcpProcessSnapshotFanoutService: e.get(wlt),
    mcpToolServiceClient: e.get(CKt),
    mcpWellKnownDetectionService: e.get(qCe),
    metricsService: e.get(Mh),
    notificationService: e.get($r),
    openerService: e.get(oc),
    pathService: e.get(yd),
    pluginsProviderService: e.get(Gx),
    prettyDialogService: e.get(r0),
    primitiveSourceService: e.get(WKe),
    primitiveSourceServiceTarget: e.get(BZs),
    productService: e.get(_c),
    progressService: e.get(HS),
    projectService: e.get(Qbe),
    quickInputService: e.get(Pl),
    skillPublicationService: e.get($Ms),
    reactiveStorageService: e.get(ia),
    repositoryService: e.get(bie),
    storageService: e.get(yi),
    structuredLogService: e.get(qh),
    subagentsService: e.get(YPe),
    telemetryService: e.get(Ov),
    workbenchEnvironmentService: e.get(cs),
    workspaceCollectionService: e.get(i0),
    workspaceContextService: e.get(kr),
    workspacesService: e.get(sN)
  }));
}
E(), ym();
var lFb = "customize.grokBotCallout.dismissed";
function VxI({
  isSignedIn: t
}) {
  return !Rl.localMode && t;
}
function KxI({
  experimentEnabled: t,
  dismissed: e
}) {
  return t && !e;
}
bce(), SMv(), E(), lp(), Rt(), Aze();
import { useRef as YxI, useState as Oeu } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), Aze();
var Feu = "Your account holds remote servers only. Add a command server to this computer instead.";
function XxI(t, e) {
  return t.type !== "HTTP" ? {
    error: Feu
  } : {
    request: {
      name: t.name.trim(),
      url: t.url,
      serverConfigJson: JSON.stringify(PGe(t)),
      surface: e
    }
  };
}
var QxI = "This server reads values from your environment, which your Cursor account can't resolve. Put the values in mcp.json first, or keep the server on this computer.",
  ZxI = "This server's mcp.json entry says where it runs. Remove its `placement` field to move it to your account.";
function B$n(t) {
  return t !== void 0 && t.includes("${");
}
function JxI(t, e) {
  if (t.type !== "streamableHttp" || t.url === void 0 || t.url.trim().length === 0) return {
    error: Feu
  };
  if (t.placement !== void 0) return {
    error: ZxI
  };
  const n = t.headers ?? {};
  if (t.envFile !== void 0 || B$n(t.url) || Object.entries(n).some(([r, s]) => B$n(r) || B$n(s)) || B$n(t.auth?.CLIENT_ID) || B$n(t.auth?.CLIENT_SECRET) || (t.auth?.scopes ?? []).some(B$n)) return {
    error: QxI
  };
  const i = {
    url: t.url,
    ...(Object.keys(n).length > 0 ? {
      headers: n
    } : {}),
    ...(t.auth === void 0 ? {} : {
      auth: t.auth
    }),
    ...(t.enabledTools === void 0 ? {} : {
      enabledTools: [...t.enabledTools]
    })
  };
  return {
    request: {
      name: t.name.trim(),
      url: t.url,
      serverConfigJson: JSON.stringify(i),
      surface: e
    }
  };
}
async function eAI(t, e) {
  const n = await t.addMcpServer(new Kcs({
    name: e.name,
    serverConfigJson: e.serverConfigJson,
    surface: e.surface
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
function tAI(t) {
  if (t.kind === "added") return {
    removeLocal: !0,
    accountName: t.name
  };
  const e = t.existingServerName;
  switch (t.reason) {
    case vAi.URL_TAKEN:
      return {
        removeLocal: !1,
        severity: "info",
        message: e === void 0 ? "A server on your Cursor account already uses this URL, so the copy on this computer was kept." : `"${e}" is already on your Cursor account with this URL, so the copy on this computer was kept.`
      };
    case vAi.URL_PROVIDED:
      return {
        removeLocal: !1,
        severity: "info",
        message: e === void 0 ? "A team or plugin server already uses this URL, so the copy on this computer was kept." : `You already get "${e}" on this URL from your team or a plugin, so the copy on this computer was kept.`
      };
    default:
      return {
        removeLocal: !1,
        severity: "error",
        message: `${t.message} The copy on this computer was kept.`
      };
  }
}
import { jsx as gNt, jsxs as vQi, Fragment as nAI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function iAI({
  open: t,
  onOpenChange: e,
  onSubmit: n
}) {
  const [i, r] = Oeu(null),
    [s, o] = Oeu(),
    [a, l] = Oeu(!1),
    c = YxI(0),
    u = () => {
      c.current += 1, r(null), o(void 0), l(!1), e(!1);
    },
    d = async () => {
      if (i === null || a) return;
      const h = XxI(i, M4e.CUSTOMIZE);
      if ("error" in h) {
        o(h.error);
        return;
      }
      l(!0), o(void 0);
      const p = c.current;
      try {
        const f = await n(h.request);
        if (c.current !== p) return;
        if (f.kind === "refused") {
          o(f.message), l(!1);
          return;
        }
        u();
      } catch (f) {
        if (c.current !== p) return;
        o(f instanceof Error ? f.message : "Could not add the MCP server to your account."), l(!1);
      }
    };
  return vQi(xr, {
    "aria-label": "Add MCP server to your account",
    onOpenChange: h => {
      h || u();
    },
    open: t,
    size: "lg",
    children: [vQi(xr.Header, {
      children: [vQi("div", {
        children: [gNt(xr.Title, {
          children: "Add MCP server to your account"
        }), gNt(xr.Description, {
          children: "It runs on Cursor's servers, so it works on every computer you sign in on and in cloud agents. You sign in to it once."
        })]
      }), gNt(xr.Close, {})]
    }), gNt(xr.Content, {
      children: gNt(wIi, {
        actions: vQi(nAI, {
          children: [gNt(Fn, {
            disabled: a,
            onClick: u,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), vQi(Fn, {
            disabled: a || i === null,
            onClick: () => void d(),
            size: "sm",
            variant: "primary",
            children: [a ? gNt(CB, {
              indeterminate: !0,
              size: "xs"
            }) : null, "Add"]
          })]
        }),
        alert: s === void 0 ? null : gNt(Jt, {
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
E(), lp(), Rt(), Aze();
import { useRef as rAI, useState as Beu } from "./react-runtime/react/esm-index-production.js";
E(), nus(), Rt(), Gd(), Aze(), qu();
async function sAI(t, e) {
  const n = await t.deleteMcpServer(new cml({
    serverId: BigInt(e.serverId),
    surface: e.surface
  }));
  return {
    signedOut: n.signedOut,
    ...(n.signInKeptFor.length > 0 ? {
      signInKeptFor: n.signInKeptFor
    } : {})
  };
}
function oAI(t) {
  if (!(t === void 0 || t <= 0)) return t === 1 ? "1 automation uses it and will fail until you pick another server." : `${t} automations use it and will fail until you pick another server.`;
}
function aAI(t) {
  const e = oAI(t.automationCount);
  return {
    title: `Remove ${t.name} from your Cursor account?`,
    message: ["It stops working in Grok Bot, cloud agents and automations. Cursor's servers forget your sign-in to it, unless another server you use has the same URL.", ...(e === void 0 ? [] : [e])].join(" ")
  };
}
function lAI(t, e) {
  return e.signInKeptFor !== void 0 ? `Removed ${t} from your Cursor account. You stay signed in on Cursor's servers because "${e.signInKeptFor}" uses the same URL.` : e.signedOut ? `Removed ${t} from your Cursor account, and Cursor's servers forgot your sign-in to it.` : `Removed ${t} from your Cursor account.`;
}
function cAI(t) {
  const {
    stored: e
  } = t;
  return {
    serverId: t.serverId,
    name: t.name,
    stored: e,
    input: {
      name: t.name,
      type: "HTTP",
      url: e.url,
      headers: {
        ...(e.headers ?? {})
      },
      ...(e.auth === void 0 ? {} : {
        auth: {
          ...e.auth
        }
      })
    },
    ...(t.automationCount === void 0 ? {} : {
      automationCount: t.automationCount
    })
  };
}
function cFb(t, e) {
  const {
      url: n,
      headers: i,
      auth: r,
      placement: s,
      ...o
    } = t,
    a = PGe(e),
    l = t.auth?.CLIENT_ID,
    c = a.auth !== void 0 && l !== void 0 && a.auth.CLIENT_ID === l.trim() ? {
      ...a.auth,
      CLIENT_ID: l
    } : a.auth;
  return {
    ...o,
    ...a,
    ...(c === void 0 ? {} : {
      auth: c
    })
  };
}
function uAI(t, e, n) {
  return e.type !== "HTTP" ? {
    error: Feu
  } : {
    request: {
      serverId: t.serverId,
      name: e.name.trim(),
      serverConfigJson: JSON.stringify(cFb(t.stored, e)),
      surface: n
    }
  };
}
function dAI(t, e) {
  return e.name.trim() === t.name.trim() && JSON.stringify(PGe(e)) === JSON.stringify(PGe(t));
}
function hAI(t, e) {
  const n = [...(t ?? [])].sort(),
    i = [...(e ?? [])].sort();
  return n.length === i.length && n.every((r, s) => r === i[s]);
}
function pAI(t, e) {
  if (e === null || e.type !== "HTTP") return !1;
  const {
      stored: n
    } = t,
    i = cFb(n, e);
  return YCe(n.url) !== YCe(i.url) ? !0 : (n.auth?.CLIENT_ID ?? "") !== (i.auth?.CLIENT_ID ?? "") || (n.auth?.CLIENT_SECRET ?? "") !== (i.auth?.CLIENT_SECRET ?? "") || !hAI(n.auth?.scopes, i.auth?.scopes);
}
function mAI(t) {
  const e = "Saving signs you out of this server on Cursor's servers. Sign in again from its row.";
  return t === void 0 || t <= 0 ? e : t === 1 ? `${e} 1 automation uses it and fails until you do.` : `${e} ${t} automations use it and fail until you do.`;
}
async function fAI(t, e) {
  const n = await t.updateMcpServer(new lml({
    serverId: BigInt(e.serverId),
    name: e.name,
    serverConfigJson: e.serverConfigJson,
    surface: e.surface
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
function gAI(t) {
  return t.signedOut ? `Saved ${t.name}. Cursor's servers signed you out of it because its URL or OAuth client changed, so sign in again from its row.` : void 0;
}
async function vAI(t, e) {
  await t.setMcpServerEnabled(new uml({
    serverId: BigInt(e.serverId),
    enabled: e.enabled,
    surface: e.surface
  }));
}
var _AI = class {
  constructor() {
    this.servers = new Map();
  }
  enqueue(t, e) {
    const n = this.servers.get(t),
      i = (n?.latest ?? 0) + 1,
      r = () => this.servers.get(t)?.latest === i,
      s = (n?.tail ?? Promise.resolve()).then(() => r() ? e(r) : void 0);
    return this.servers.set(t, {
      latest: i,
      tail: s.catch(() => {})
    }), s;
  }
};
function bAI(t) {
  for (const e of t.details) {
    if (e instanceof Mb) return e;
    if ("type" in e && e.type === Mb.typeName) {
      const n = e.value instanceof Uint8Array ? e.value : Uint8Array.from(Object.values(e.value));
      try {
        return Mb.fromBinary(n);
      } catch {
        return;
      }
    }
  }
}
var yAI = "This server changed on your Cursor account at the same moment. Try again.";
function Ueu(t, e) {
  if (!(t instanceof Ts)) return e;
  const n = bAI(t)?.details;
  switch (t.code) {
    case tr.FailedPrecondition:
      return n?.isRetryable === !0 ? yAI : n?.detail || e;
    case tr.NotFound:
    case tr.InvalidArgument:
      return n?.detail || e;
    default:
      return e;
  }
}
function uFb(t) {
  return t instanceof Ts && t.code === tr.NotFound;
}
import { jsx as Tmt, jsxs as U$n, Fragment as SAI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function kAI({
  target: t,
  ...e
}) {
  return t === void 0 ? null : Tmt(wAI, {
    target: t,
    ...e
  }, t.serverId);
}
function wAI({
  target: t,
  onClose: e,
  onSubmit: n
}) {
  const [i, r] = Beu(t.input),
    [s, o] = Beu(),
    [a, l] = Beu(!1),
    c = rAI(!1),
    u = () => {
      c.current = !0, e();
    },
    d = i !== null && dAI(t.input, i),
    h = pAI(t, i),
    p = async () => {
      if (i === null || a) return;
      const f = uAI(t, i, M4e.CUSTOMIZE);
      if ("error" in f) {
        o(f.error);
        return;
      }
      l(!0), o(void 0);
      try {
        const g = await n(f.request);
        if (c.current) return;
        if (g.kind === "refused") {
          o(g.message), l(!1);
          return;
        }
        u();
      } catch (g) {
        if (c.current) return;
        o(Ueu(g, `Could not save ${t.name} to your Cursor account.`)), l(!1);
      }
    };
  return U$n(xr, {
    "aria-label": `Edit ${t.name}`,
    onOpenChange: f => {
      f || u();
    },
    open: !0,
    size: "lg",
    children: [U$n(xr.Header, {
      children: [U$n("div", {
        children: [U$n(xr.Title, {
          children: ["Edit ", t.name]
        }), Tmt(xr.Description, {
          children: "Changes apply wherever you use it from your Cursor account: every computer you sign in on, cloud agents and automations."
        })]
      }), Tmt(xr.Close, {})]
    }), Tmt(xr.Content, {
      children: Tmt(wIi, {
        actions: U$n(SAI, {
          children: [Tmt(Fn, {
            disabled: a,
            onClick: u,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), U$n(Fn, {
            disabled: a || i === null || d,
            onClick: () => void p(),
            size: "sm",
            variant: "primary",
            children: [a ? Tmt(CB, {
              indeterminate: !0,
              size: "xs"
            }) : null, "Save"]
          })]
        }),
        alert: s !== void 0 ? Tmt(Jt, {
          color: "red",
          role: "alert",
          size: "sm",
          children: s
        }) : h ? Tmt(Jt, {
          color: "secondary",
          role: "note",
          size: "sm",
          children: mAI(t.automationCount)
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
E(), lp(), Rt();
import { useCallback as UZs, useState as dFb, useSyncExternalStore as CAI } from "./react-runtime/react/esm-index-production.js";
E();
function TAI(t) {
  return {
    name: t.name,
    server: t.config,
    ...(t.note === void 0 ? {} : {
      note: t.note
    })
  };
}
function hFb(t) {
  const e = t.server;
  return !e.command && e.url !== void 0 ? {
    name: t.name,
    type: "HTTP",
    url: e.url,
    headers: e.headers ?? {},
    ...(e.auth === void 0 ? {} : {
      auth: {
        CLIENT_ID: e.auth.CLIENT_ID,
        CLIENT_SECRET: e.auth.CLIENT_SECRET
      }
    })
  } : {
    name: t.name,
    type: "STDIO",
    command: e.command ?? "",
    args: e.args ?? [],
    env: e.env ?? {}
  };
}
function EAI(t, e) {
  const n = t.server;
  if (e.type === "HTTP") {
    const r = {
      ...n,
      url: e.url,
      headers: e.headers,
      command: void 0,
      args: void 0,
      env: void 0,
      auth: e.auth?.CLIENT_ID === void 0 ? void 0 : {
        CLIENT_ID: e.auth.CLIENT_ID,
        CLIENT_SECRET: e.auth.CLIENT_SECRET,
        scopes: n.auth?.scopes
      }
    };
    return {
      name: e.name,
      server: r
    };
  }
  const i = {
    ...n,
    command: e.command,
    args: e.args,
    env: e.env,
    url: void 0,
    headers: void 0,
    auth: void 0
  };
  return {
    name: e.name,
    server: i
  };
}
import { jsx as vNt, jsxs as _Qi, Fragment as IAI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xAI({
  mcpInstallationService: t
}) {
  const e = CAI(UZs(l => {
      const c = t.onDidChangeProposedServer(l);
      return () => c.dispose();
    }, [t]), UZs(() => t.getProposedServer(), [t])),
    [n, i] = dFb(() => e),
    [r, s] = dFb(() => e === void 0 ? null : hFb(e));
  e !== n && (i(e), s(e === void 0 ? null : hFb(e)));
  const o = UZs(() => {
      t.clearInstallation();
    }, [t]),
    a = UZs(() => {
      e === void 0 || r === null || (t.updateProposedServer(EAI(e, r)), t.installProposedServer());
    }, [r, t, e]);
  return _Qi(xr, {
    "aria-label": "Install MCP server",
    onOpenChange: l => {
      l || o();
    },
    open: e !== void 0,
    size: "lg",
    children: [_Qi(xr.Header, {
      children: [_Qi("div", {
        children: [vNt(xr.Title, {
          children: "Install MCP server?"
        }), vNt(xr.Description, {
          children: "Review the configuration before adding it to your MCP servers."
        })]
      }), vNt(xr.Close, {})]
    }), _Qi(xr.Content, {
      children: [e?.note === void 0 ? null : vNt(Jt, {
        color: "secondary",
        role: "status",
        size: "sm",
        children: e.note
      }), r?.type === "STDIO" ? vNt(Jt, {
        color: "secondary",
        role: "alert",
        size: "sm",
        children: "Installing an MCP server will execute commands with the same privileges as your user. Only proceed if you fully trust the server source and understand the implications."
      }) : null, vNt(wIi, {
        actions: _Qi(IAI, {
          children: [vNt(Fn, {
            onClick: o,
            size: "sm",
            variant: "secondary",
            children: "Cancel"
          }), vNt(Fn, {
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
E(), xh();
var pFb = new ece({
    defaultOptions: {
      queries: {
        staleTime: 3e4,
        refetchOnWindowFocus: !1,
        retry: 1
      }
    }
  }),
  mFb = 0,
  jeu = new Set();
function AAI() {
  mFb++, pFb.clear();
  for (const t of [...jeu]) t();
}
function j$n() {
  return mFb;
}
function RAI(t) {
  return jeu.add(t), () => {
    jeu.delete(t);
  };
}
E(), _a(), xh(), Mu(), ta(), fT(), l5i(), dhl();
import { useEffect as PAI } from "./react-runtime/react/esm-index-production.js";
E(), Mu(), Xn(), ta(), fT(), dhl(), jbe();
var MAI = 300 * 1e3,
  Emt = new Map(),
  DAI = 0;
function $eu() {
  return {
    installCountByPluginId: new Map(),
    teamPinnedPlugins: []
  };
}
function fFb(t) {
  return t?.data !== void 0 && t.fetchedAtMs !== void 0 && Date.now() - t.fetchedAtMs < MAI;
}
async function NAI(t, e, n, i = dRn) {
  const r = await t.dashboardClient(),
    [s, o] = await Promise.all([Xd(r.getTeamPluginPopularity(new Aza({
      teamId: e,
      useReplica: n
    }), {
      headers: bh(xi())
    }), i), Xd(r.getTeamPinnedMarketplacePlugins(new Pza({
      teamId: e
    }), {
      headers: bh(xi())
    }), i)]);
  return {
    installCountByPluginId: new Map((s?.counts ?? []).map(a => [a.pluginId.toString(), a.memberInstallCount])),
    teamPinnedPlugins: (o?.plugins ?? []).map(a => xF(a))
  };
}
function LAI() {
  Emt.clear();
}
function gFb(t) {
  if (t === void 0) return $eu();
  const e = Emt.get(t);
  return fFb(e) ? e.data : void 0;
}
async function vFb(t, e) {
  const n = e?.teamId ?? t.getTeamId();
  if (n === void 0) return $eu();
  const i = e?.useReplica ?? !0,
    r = Emt.get(n),
    s = r?.data !== void 0 && r.fetchedAtMs !== void 0 ? {
      data: r.data,
      fetchedAtMs: r.fetchedAtMs,
      requestId: r.requestId
    } : void 0;
  if (!e?.force && fFb(r)) return r.data;
  if (!e?.force && r?.promise !== void 0) return r.promise;
  const o = ++DAI,
    a = NAI(t, n, i, e?.rpcTimeoutMs).then(l => (Emt.get(n)?.requestId === o && Emt.set(n, {
      data: l,
      fetchedAtMs: Date.now(),
      requestId: o
    }), l)).catch(() => (Emt.get(n)?.requestId === o && (s !== void 0 ? Emt.set(n, s) : Emt.delete(n)), $eu()));
  return Emt.set(n, {
    ...r,
    promise: a,
    requestId: o
  }), a;
}
E(), jTe(), Sn(), eMe(), E();
function OAI(t) {
  return t !== "project";
}
function _Fb(t, e) {
  switch (e) {
    case "all":
      return !0;
    case "global":
      return OAI(t);
    case "project":
      return t === "project" || t === "plugin";
  }
}
function bFb(t, e, n) {
  return t.filter(i => _Fb(n(i), e));
}
var Heu = "cursor.customize.userDisplayNameCache";
function Weu(t) {
  const e = t;
  return Array.isArray(e.sources) && e.sources.length > 0 ? e.sources : Array.isArray(t.scopes) && t.scopes.length > 0 ? t.scopes : [];
}
function yFb(t) {
  const e = Weu(t);
  return e.includes("project") ? "project" : e.includes("team") ? "team" : (e.includes("user"), "user");
}
function FAI(t, e) {
  return t.trim().toLowerCase() === e.trim().toLowerCase();
}
function Geu(t) {
  switch (t) {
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
function BAI(t) {
  switch (t.source) {
    case "project":
      return `project:${t.sourceId ?? t.sourceDisplayName ?? "workspace"}`;
    case "plugin":
    case "claude-plugin":
      return `${t.source}:${t.sourceId ?? t.pluginId ?? t.pluginDisplayName ?? "plugin"}`;
    default:
      return t.source;
  }
}
function UAI(t) {
  switch (t.source) {
    case "user":
      return "User";
    case "project":
      return t.sourceDisplayName ?? "Project";
    case "enterprise":
      return "Enterprise";
    case "team":
      return "Team";
    case "plugin":
    case "claude-plugin":
      return t.pluginDisplayName ?? t.pluginId ?? "Plugin";
    case "claude-user":
      return "Claude User";
    case "claude-project":
      return "Claude Project";
    case "claude-project-local":
      return "Claude Project (Local)";
    default:
      return t.source;
  }
}
function SFb(t) {
  if (KFe(t)) {
    const e = t.prompt;
    return `[prompt] ${e.substring(0, 60)}${e.length > 60 ? "\u2026" : ""}`;
  }
  return t.command;
}
function jAI(t, e) {
  const n = [],
    i = new Map(),
    r = t.getUserConfigUri(),
    s = t.getEnterpriseConfigUri();
  let o = 0;
  for (const a of t.getAllConfiguredHooks()) {
    const l = BAI(a),
      c = UAI(a),
      u = Geu(a.source);
    let d;
    if (a.source === "project" && a.sourceId) try {
      d = st.parse(a.sourceId);
    } catch (p) {
      e.warn("[CustomizeEditor] Failed to parse project hook config URI", p);
    } else a.source === "user" ? d = r : a.source === "enterprise" && (d = s);
    const h = d !== void 0;
    d !== void 0 && !i.has(l) && i.set(l, d);
    for (const p of a.scripts) n.push({
      id: `${l}::${a.step}::${o++}`,
      step: a.step,
      label: SFb(p),
      scope: u,
      sourceKey: l,
      sourceTitle: c,
      pluginId: a.pluginId,
      canOpenConfig: h
    });
  }
  return {
    descriptors: n,
    configUriBySourceKey: i
  };
}
function $AI(t, e) {
  return t.getHookExecutionLog().filter(n => _Fb(Geu(n.source), e)).map(n => {
    const i = n.stderr?.trim() ?? "",
      r = i.length > 0 || n.exitCode !== void 0 && n.exitCode !== 0;
    return {
      id: n.id,
      rawId: n.id,
      step: n.step,
      label: SFb(n.script),
      scope: Geu(n.source),
      pluginId: n.pluginId,
      durationMs: n.duration,
      timestamp: n.timestamp.getTime(),
      transportMode: n.transportMode,
      hasError: r,
      errorMessage: r ? i.length > 0 ? i : `Hook exited with code ${n.exitCode}` : void 0,
      detailSections: HAI({
        request: n.request,
        response: n.response,
        stderr: i,
        exitCode: n.exitCode
      })
    };
  });
}
function HAI({
  request: t,
  response: e,
  stderr: n,
  exitCode: i
}) {
  const r = [{
    title: "Input",
    body: kFb(t, "(empty)")
  }, {
    title: "Output",
    body: kFb(e, "(empty)")
  }];
  if (n.length > 0 || i !== void 0 && i !== 0) {
    const s = [];
    return i !== void 0 && i !== 0 && s.push(`Exit code: ${i}`), n.length > 0 && s.push(n), [...r, {
      title: "Error Output",
      body: s.join(`

`)
    }];
  }
  return r;
}
function kFb(t, e) {
  if (t == null || t === "") return e;
  try {
    return JSON.stringify(t, null, 2) ?? e;
  } catch {
    return String(t);
  }
}
function WAI(t, e) {
  const n = t.minClientVersions?.cursor;
  if (n === void 0 || n.length === 0) return;
  if (n === "never") return "This plugin is not supported in Cursor";
  const i = o => {
      const a = o.match(/^(\d+)\.(\d+)\.(\d+)/);
      if (a !== null) return [Number(a[1]), Number(a[2]), Number(a[3])];
    },
    r = i(e),
    s = i(n);
  if (!(r === void 0 || s === void 0)) {
    for (let o = 0; o < 3; o++) if (r[o] !== s[o]) return r[o] > s[o] ? void 0 : `This plugin requires Cursor ${n} or newer`;
  }
}
function wFb(t) {
  const e = t.trim();
  if (e.length === 0) return !1;
  try {
    const i = new URL(e).protocol.toLowerCase();
    return i === "http:" || i === "https:";
  } catch {
    return !1;
  }
}
function GAI(t, e) {
  if (e.sourceUrl) return e.sourceUrl;
  const n = O20(t);
  if (n) {
    if (e.path) {
      const i = e.path.replace(/^\.?\//, "");
      return `${n}/blob/HEAD/${i}`;
    }
    return `${n}/search?q=${encodeURIComponent(e.name)}`;
  }
}
function qAI(t) {
  switch (t) {
    case "skill":
      return "Skill";
    case "rule":
      return "Rule";
    case "subagent":
      return "Subagent";
    case "command":
      return "Command";
    case "mcp":
      return "MCP";
  }
}
E();
var $P = {
    all: ["customize"],
    catalog: t => [...$P.all, "catalog", t ?? "personal"],
    installs: () => [...$P.all, "installs"],
    effectiveInstalls: t => [...$P.installs(), "effective", t ?? "personal"],
    projectInstalls: t => [...$P.installs(), "projects", t],
    teamSections: t => [...$P.all, "teamSections", t ?? "personal"],
    teamName: t => [...$P.all, "teamName", t ?? "personal"],
    teamPluginsAdmin: t => [...$P.all, "teamPluginsAdmin", t ?? "personal"],
    directoryGroups: t => [...$P.all, "directoryGroups", t ?? "personal"],
    organizationGroups: t => [...$P.all, "organizationGroups", t ?? "personal"],
    profile: () => [...$P.all, "profile"],
    userEmail: () => [...$P.profile(), "email"],
    userDisplayName: () => [...$P.profile(), "displayName"],
    repoInfo: t => [...$P.all, "repoInfo", t]
  },
  zAI = 200,
  bQi;
function VAI(t) {
  const {
      cursorAuthenticationService: e,
      pluginsProviderService: n,
      storageService: i
    } = t,
    r = o0();
  PAI(() => {
    r.invalidateQueries({
      queryKey: $P.installs()
    }), r.invalidateQueries({
      queryKey: [...$P.all, "catalog"]
    });
    const s = n.onDidPluginsChange(() => {
      r.invalidateQueries({
        queryKey: $P.installs()
      }), r.invalidateQueries({
        queryKey: [...$P.all, "catalog"]
      });
    });
    let o, a;
    const l = n.onDidPluginsCacheChange(() => {
      const g = n.pluginsCache.get();
      g?.allMarketplacePlugins !== void 0 && (g.allMarketplacePlugins === o && g.pluginsByMarketplaceId === a || (o = g.allMarketplacePlugins, a = g.pluginsByMarketplaceId, r.setQueryData($P.catalog(e.getTeamId()), {
        allMarketplacePlugins: g.allMarketplacePlugins,
        pluginsByMarketplaceId: g.pluginsByMarketplaceId,
        marketplaces: g.marketplaces
      })));
    });
    let c = !1,
      u = Promise.resolve();
    const d = async () => {
        if (!e.isAuthenticated()) return "signed-out";
        const g = await e.getAccessToken();
        return g !== void 0 ? e.getAuthIdFromToken(g) : void 0;
      },
      h = () => {
        AAI(), LAI(), i.remove(Heu, 0);
      },
      p = g => {
        u = u.then(async () => {
          if (c) return;
          let _;
          try {
            _ = await d();
          } catch {
            _ = void 0;
          }
          if (!c) {
            if (_ === void 0) {
              bQi = void 0, g || h();
              return;
            }
            if (bQi !== _) {
              if (g && bQi === void 0) {
                bQi = _;
                return;
              }
              bQi = _, h();
            }
          }
        });
      };
    p(!0);
    const f = () => {
      p(!1);
    };
    return e.addLoginChangedListener(f), () => {
      c = !0, s.dispose(), l.dispose(), e.removeLoginChangedListener(f);
    };
  }, [n, e, i, r]);
}
function KAI(t, e) {
  const {
      cursorAuthenticationService: n,
      pluginsProviderService: i
    } = t,
    r = n.getTeamId();
  return em({
    queryKey: $P.catalog(r),
    queryFn: async () => {
      if (await i.refreshMarketplacePlugins(e), n.getTeamId() !== r) throw new Error("Customize catalog fetch outlived a team switch");
      const s = i.pluginsCache.get();
      return {
        allMarketplacePlugins: s?.allMarketplacePlugins ?? [],
        pluginsByMarketplaceId: s?.pluginsByMarketplaceId,
        marketplaces: s?.marketplaces
      };
    },
    initialData: () => {
      const s = i.pluginsCache.get();
      if (s?.allMarketplacePlugins !== void 0) return {
        allMarketplacePlugins: s.allMarketplacePlugins,
        pluginsByMarketplaceId: s.pluginsByMarketplaceId,
        marketplaces: s.marketplaces
      };
    },
    initialDataUpdatedAt: 0
  });
}
function YAI(t) {
  const {
    cursorAuthenticationService: e,
    pluginsProviderService: n
  } = t;
  return em({
    queryKey: $P.effectiveInstalls(e.getTeamId()),
    queryFn: () => n.getEffectiveInstalledPlugins(!0)
  });
}