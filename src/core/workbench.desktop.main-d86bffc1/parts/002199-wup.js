function wup(e) {
  return {
    hasMcpServers: !!e.mcpServers?.length,
    hasSkillsOrRules: !!e.skills?.length || !!e.rules?.length,
    hasCommands: !!e.commands?.length,
    hasSubagents: !!e.subagents?.length
  };
}
async function NUo(e, t) {
  const n = r => Promise.race([r, new Promise(s => setTimeout(s, Cup))]),
    i = [];
  t.hasMcpServers && i.push(n(e.get($0).refreshPluginServersAndWait())), t.hasSkillsOrRules && i.push(n(e.get(BR).refresh())), t.hasCommands && i.push(n(e.get(FZ).refresh())), t.hasSubagents && i.push(n(e.get(sye).reload())), await Promise.all(i);
}
var Cup,
  u7n = W({
    "waitForPluginComponents.js"() {
      "use strict";

      I(), qZ(), FNe(), nne(), NC(), Cup = 5e3;
    }
  });
function jdr(e) {
  e.allowNextEmptyInstalledSnapshot(), e.notifyPluginsChanged();
}
function d7n(e) {
  const t = e.name ?? e.displayName;
  if (!t) return "";
  const n = e.marketplace;
  return n?.name === "cursor-public" ? t : n?.name ? `${n.name}/${t}` : t;
}
async function zz_(e) {
  const {
      scope: t,
      source: n,
      pluginsProviderService: i,
      cursorAuthenticationService: r,
      variables: s
    } = e,
    o = n.parsedPlugin.sourceGitUrl,
    a = n.parsedPlugin.sourceGitRef;
  if (t === "project") {
    await i.installProjectPlugin({
      type: "third-party",
      key: n.pluginKey,
      gitInfo: {
        gitUrl: o || n.repositoryUrl,
        gitRef: a || n.gitRef,
        gitPath: n.gitPath
      }
    });
    return;
  }
  const c = await r.dashboardClient(),
    l = {
      headers: od(zn())
    },
    h = (await c.registerMarketplaceAndPlugins(new fCt({
      gitUrl: n.repositoryUrl,
      gitRef: n.gitRef,
      marketplaceName: n.marketplaceName,
      plugins: [new kjt({
        name: n.parsedPlugin.name,
        displayName: n.parsedPlugin.displayName,
        description: n.parsedPlugin.description,
        gitPath: n.parsedPlugin.gitPath,
        gitUrl: o ?? "",
        gitRef: a ?? "",
        skills: n.parsedPlugin.skills,
        subagents: n.parsedPlugin.subagents,
        hooks: n.parsedPlugin.hooks,
        rules: n.parsedPlugin.rules,
        mcpServers: n.parsedPlugin.mcpServers,
        commands: n.parsedPlugin.commands,
        logoUrl: n.parsedPlugin.logoUrl,
        variables: n.parsedPlugin.variables
      })]
    }), l)).plugins[0];
  if (!h) throw new Error("Plugin registration failed");
  if (t === "team") {
    const p = r.getTeamId();
    if (!p) {
      if (e.allowUserFallbackWhenTeamIdMissing) return await c.installUserPlugin(new Ntt({
        pluginId: h.pluginId,
        variables: s ? rd.fromJson(s) : void 0
      }), l), h.pluginId;
      throw new Error("No team ID available");
    }
    return await c.installTeamPlugin(new Sjt({
      pluginId: h.pluginId,
      teamId: p
    }), l), h.pluginId;
  }
  return await c.installUserPlugin(new Ntt({
    pluginId: h.pluginId,
    variables: s ? rd.fromJson(s) : void 0
  }), l), h.pluginId;
}
function Kz_(e, t) {
  const n = t.trim().toLowerCase();
  if (n.length === 0) return;
  const i = e.filter(o => GCo(o.marketplace?.name)),
    r = i.find(o => o.name === t);
  if (r !== void 0) return r;
  const s = i.filter(o => o.name.trim().toLowerCase() === n || (o.displayName ?? "").trim().toLowerCase() === n);
  if (s.length === 1) return s[0];
  if (i.length === 1) return i[0];
}
async function Yz_(e) {
  const {
      pluginName: t,
      cursorAuthenticationService: n
    } = e,
    r = await (await n.dashboardClient()).listMarketplacePlugins(new Ltt({
      search: t
    }), {
      headers: od(zn())
    });
  return Kz_(r.plugins, t);
}
var uZt = W({
  "pluginInstallHelpers.js"() {
    "use strict";

    I(), a_(), yi(), $u(), eo(), Cw(), Zoe(), u7n();
  }
});
function Xz_(e) {
  return e.hasMcpServers || e.hasSkillsOrRules || e.hasCommands || e.hasSubagents;
}
function Zz_(e) {
  if (e.scope === "project") return e.excludeTargetWorkspace ? [] : [e.targetWorkspaceIdentifier];
  const t = [],
    n = new Set(),
    i = r => {
      n.has(r.id) || (n.add(r.id), t.push(r));
    };
  for (const r of e.workspaceCollectionService.getMaterializedWorkspaceIdentifiers()) i(r);
  return i(e.targetWorkspaceIdentifier), e.excludeTargetWorkspace ? t.filter(r => r.id !== e.targetWorkspaceIdentifier.id) : t;
}
async function Qz_({
  workspaceCollectionService: e,
  targetWorkspaceIdentifier: t,
  scope: n,
  components: i,
  excludeTargetWorkspace: r
}) {
  if (!Xz_(i)) return;
  const s = Zz_({
    workspaceCollectionService: e,
    targetWorkspaceIdentifier: t,
    scope: n,
    excludeTargetWorkspace: r
  });
  if (s.length === 0) return;
  const a = (await Promise.allSettled(s.map(async c => {
    var l = [];
    try {
      await Tup(l, await e.createWorkspaceReference(c, P1.Customizations)).object.instantiationService.invokeFunction(f => NUo(f, i));
    } catch (p) {
      var u = p,
        h = !0;
    } finally {
      Eup(l, u, h);
    }
  }))).filter(c => c.status === "rejected").map(c => c.reason);
  if (a.length > 0) throw new AggregateError(a, "Failed to refresh plugin components across one or more Glass workspaces");
}
var OUo,
  FUo,
  Tup,
  Eup,
  Jz_ = W({
    "refreshPluginComponentsAcrossWorkspaces.js"() {
      "use strict";

      I(), u7n(), Yw(), OUo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), FUo = e => {
        throw TypeError(e);
      }, Tup = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && FUo("Object expected");
          var i, r;
          n && (i = t[OUo("asyncDispose")]), i === void 0 && (i = t[OUo("dispose")], n && (r = i)), typeof i != "function" && FUo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, Eup = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      };
    }
  });
function eK_(e) {
  Qz_({
    workspaceCollectionService: e.workspaceCollectionService,
    targetWorkspaceIdentifier: e.targetWorkspaceIdentifier,
    scope: e.scope,
    components: e.components,
    excludeTargetWorkspace: !0
  }).catch(t => {
    console.error(`[${e.loggerName}] Failed to refresh plugin components in other workspaces:`, t);
  });
}
function h7n(e) {
  e.isGlass && eK_({
    workspaceCollectionService: e.workspaceCollectionService,
    targetWorkspaceIdentifier: fS(e.workspaceContextService.getWorkspace()),
    scope: e.scope,
    components: wup(e.plugin),
    loggerName: e.loggerName
  });
}
async function tK_(e) {
  const t = BigInt(e.plugin.id);
  let n = !1;
  if (e.scope === "team") {
    const i = e.cursorAuthenticationService.getTeamId();
    if (!i) throw new Error("No team ID available");
    const r = await e.grpcProvider.installTeamPlugin({
      teamId: i,
      pluginId: t
    });
    r.install?.plugin && (e.pluginsProviderService.upsertInstalledPluginInCache({
      plugin: PF(r.install.plugin),
      sources: ["team"]
    }), n = !0);
  } else {
    const i = await e.grpcProvider.installUserPlugin({
      pluginId: t,
      variables: e.variables !== void 0 ? rd.fromJson(e.variables) : void 0
    });
    i.install?.plugin && (e.pluginsProviderService.upsertInstalledPluginInCache({
      plugin: PF(i.install.plugin),
      sources: ["user"]
    }), n = !0);
  }
  n ? e.pluginsProviderService.notifyPluginsChangedWithoutRefetch() : jdr(e.pluginsProviderService), h7n({
    isGlass: e.isGlass,
    workspaceCollectionService: e.workspaceCollectionService,
    workspaceContextService: e.workspaceContextService,
    plugin: e.plugin,
    scope: e.scope,
    loggerName: e.loggerName
  });
}
function BUo(e) {
  if (e instanceof Error && "details" in e) {
    const t = e.details;
    if (Array.isArray(t) && t.length > 0) {
      const n = t[0],
        i = n?.debug?.details ?? n?.details,
        r = i?.detail;
      if (typeof r == "string" && r.length > 0) return r;
      const s = i?.title;
      if (typeof s == "string" && s.length > 0) return s;
    }
  }
  if (e instanceof Error && "rawMessage" in e && typeof e.rawMessage == "string") {
    const t = e.rawMessage;
    if (t && t !== "Error" && t.length > 0) return t;
  }
  if (e instanceof Error && e.message && e.message !== "Error") return e.message;
}
function p7n(e) {
  const {
      notificationService: t,
      commandService: n,
      operation: i,
      pluginDisplayName: r
    } = e,
    s = e.error ? BUo(e.error) : void 0;
  t.notify({
    severity: _i.Error,
    message: i === "mcp-auth" ? `Failed to authenticate MCP server for ${r}, please try again or reload the window.` : `Failed to ${i} ${r}, please try again or reload the window.`,
    source: s,
    actions: {
      primary: [{
        id: "reloadWindow",
        label: "Reload",
        tooltip: "Reload the window",
        class: void 0,
        enabled: !0,
        run: () => n.executeCommand("workbench.action.reloadWindow")
      }]
    }
  });
}
function ast(e) {
  e.telemetryService.publicLogCapture("plugins.operation.failure", {
    operation: e.operation,
    surface: e.surface,
    scope: e.scope,
    pluginId: e.pluginId
  });
}
var Iup,
  KEt = W({
    "pluginOperationHelpers.js"() {
      "use strict";

      I(), yi(), di(), tr(), uZt(), Zoe(), Jz_(), u7n(), Iup = ["project", "team", "user"];
    }
  });
function nK_(e, t, n) {
  const i = Object.create(null),
    r = [...e].sort((a, c) => _Bn(a, c, t, !0, kse, i)),
    s = [],
    o = new $c();
  for (const a of r) {
    const c = a.resource;
    if (!(!c || o.has(c))) {
      if (!a.highlights) {
        const {
          score: l
        } = Bbe(a, t, !0, kse, i);
        if (!l) continue;
      }
      if (o.set(c, !0), s.push(a), s.length >= n) break;
    }
  }
  return s;
}
async function cst(e, t) {
  try {
    const n = await e.stat(t);
    return n.isFile ? "file" : n.isDirectory ? "directory" : void 0;
  } catch {
    return;
  }
}
async function UUo(e, t) {
  return (await cst(e, t)) === "file";
}
async function $Uo(e, t) {
  return (await cst(e, t)) === "directory";
}
function iK_(e) {
  return e.length <= 1 || /^[A-Za-z]:[\\/]?$/u.test(e) ? e : e.replace(/[\\/]+$/u, "");
}
function rK_(e) {
  return !e.includes("/") && !e.includes("\\");
}
function Vdr(e) {
  return {
    fileService: e.get(Mi),
    workspaceContextService: e.get(ei),
    instantiationService: e.get(wt)
  };
}
function xup(e) {
  let t = GUo.get(e);
  return t || (t = new Map(), GUo.set(e, t)), t;
}
function Aup(e, t) {
  const {
    fileService: n,
    workspaceContextService: i
  } = e;
  if (n.isDisposed || i.isDisposed || typeof n.onDidFilesChange != "function" || typeof i.onDidChangeWorkspaceFolders != "function") {
    m7n.get(n)?.dispose(), m7n.delete(n);
    return;
  }
  if (m7n.has(n)) return;
  const r = $O(new We()),
    s = () => {
      t.clear(), qdr.get(n)?.lookups.clear();
    };
  r.add(n.onDidFilesChange(o => {
    (o.gotAdded() || o.gotDeleted()) && s();
  })), r.add(i.onDidChangeWorkspaceFolders(s)), m7n.set(n, r);
}
function Rup(e, t, n, i, r) {
  const s = e.get(t);
  if (s && (s.staleAt === void 0 || Date.now() < s.staleAt)) return s.promise;
  e.size >= n && e.clear();
  const o = {
    promise: i(),
    staleAt: void 0
  };
  return e.set(t, o), o.promise.then(a => {
    a === void 0 ? o.staleAt = Date.now() + WUo : r !== void 0 && (o.staleAt = Date.now() + r);
  }, () => {
    e.get(t) === o && e.delete(t);
  }), o.promise;
}
function sK_(e) {
  let t = qdr.get(e);
  return t || (t = {
    lookups: new Map(),
    providerWaits: new Map(),
    activating: new Set()
  }, qdr.set(e, t)), t;
}
function oK_(e, {
  providerWaits: t
}, n) {
  if (e.hasProvider(n)) return Promise.resolve();
  const {
    scheme: i
  } = n;
  let r = t.get(i);
  return r || (r = It.toPromise(It.filter(e.onDidChangeFileSystemProviderRegistrations, s => s.added && s.scheme === i)).finally(() => t.delete(i)), t.set(i, r)), r;
}
function aK_(e, {
  activating: t
}, n) {
  const {
    scheme: i
  } = n;
  t.has(i) || (t.add(i), e.canHandleResource(n).catch(() => !1).finally(() => t.delete(i)));
}
async function Mup(e, t, n) {
  const i = e.trim();
  if (!i || n?.isCancellationRequested) return;
  const r = async () => (await HUo(i, t)) ?? Dup(i, t);
  if (n === void 0) return r();
  const {
      fileService: s,
      workspaceContextService: o
    } = t,
    a = o.resolveRelativePath(i),
    c = sK_(s);
  s.hasProvider(a) || aK_(s, c, a), Aup(t, xup(s));
  const l = Rup(c.lookups, i, Oup, async () => (await oK_(s, c, a), r()), WUo);
  return cK_(l, n);
}
function cK_(e, t) {
  let n = jUo.get(e);
  if (!n) {
    const r = {
        waiters: new Set()
      },
      s = o => {
        r.settled = {
          uri: o
        };
        for (const a of r.waiters) a(o);
      };
    e.then(s, () => s(void 0)), jUo.set(e, r), n = r;
  }
  if (n.settled) return Promise.resolve(n.settled.uri);
  const {
    waiters: i
  } = n;
  return new Promise(r => {
    const s = t.onCancellationRequested(() => o(void 0));
    i.add(o);
    function o(a) {
      i.delete(o), s.dispose(), r(a);
    }
  });
}
async function HUo(e, t) {
  const {
      fileService: n,
      workspaceContextService: i
    } = t,
    r = i.resolveRelativePath(e);
  if (r && (await UUo(n, r))) return r;
}
async function Dup(e, t) {
  const {
    fileService: n
  } = t;
  if (t.searchFilePicks) return Lup(e, t);
  const i = xup(n);
  return Aup(t, i), Rup(i, e, Nup, () => Lup(e, t));
}
async function Pup(e, t) {
  const n = iK_(e.trim());
  if (!n) return;
  const {
      fileService: i,
      workspaceContextService: r
    } = t,
    s = r.resolveRelativePath(n);
  if (s && (await $Uo(i, s))) return s;
  const o = r.getWorkspace().folders;
  if (o.length > 1) for (const a of o) {
    const c = Zr(a.uri, n);
    if (await $Uo(i, c)) return c;
  }
}
async function Lup(e, t) {
  const {
      fileService: n,
      instantiationService: i
    } = t,
    r = Xq(e),
    s = t.searchFilePicks ? await t.searchFilePicks(r) : await lK_(i, r);
  if (s.length === 0) return;
  if (rK_(e)) {
    const a = new Map();
    for (const l of s) !l.resource || _o(l.resource) !== e || a.set(l.resource.toString(), l.resource);
    if (a.size !== 1) return;
    const c = a.values().next().value;
    return c && (await UUo(n, c)) ? c : void 0;
  }
  const o = nK_(s, r, s.length);
  for (const a of o) if (a.resource && (await UUo(n, a.resource))) return a.resource;
}
async function lK_(e, t) {
  const {
      AnythingQuickAccessProvider: n
    } = await Promise.resolve().then(() => (dnr(), VRh)),
    i = e.createInstance(n);
  try {
    return await i.getFilePicks(t, new $c(), ur.None, {
      skipTypingDelay: !0
    });
  } finally {
    i.dispose();
  }
}
var Nup,
  WUo,
  GUo,
  m7n,
  Oup,
  qdr,
  jUo,
  VUo = W({
    "workspaceFilePathResolution.js"() {
      "use strict";

      I(), Lr(), Ube(), Ct(), we(), lc(), Ui(), Wi(), nt(), tc(), di(), Nup = 200, WUo = 6e4, GUo = new WeakMap(), m7n = new WeakMap(), Oup = 5e3, qdr = new WeakMap(), jUo = new WeakMap();
    }
  });
import uK_ from "./react-runtime/react/esm-index-production.js";
import dK_ from "./react-runtime/react-dom/esm-client-production.js";
import { jsx as Fup } from "./react-runtime/react/esm-jsx-runtime-production.js";
function dZt(e, t, n) {
  const i = document.createElement("div");
  i.style.height = "100%", i.style.width = "100%", n.appendChild(i);
  const r = dK_.createRoot(i),
    s = n.ownerDocument.defaultView && HG.get(n.ownerDocument.defaultView) ? HG.get(n.ownerDocument.defaultView) : null,
    o = uK_.createElement(e, t);
  return r.render(Fup(E1n, {
    startZIndex: Bup,
    children: Fup(i8, {
      root: s,
      children: o
    })
  })), {
    dispose: () => {
      r.unmount(), i.remove();
    },
    focus: () => {
      i.focus();
    }
  };
}
var Bup,
  hZt = W({
    "renderReactWithServices.react.js"() {
      "use strict";

      I(), mi(), Nbe(), mEt(), hXt(), Bup = 10001;
    }
  });
import { c as hK_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as pK_, useState as mK_ } from "./react-runtime/react/esm-index-production.js";
function Lpe(e) {
  const t = hK_(7);
  let n;
  t[0] !== e ? (n = () => e()?.get(), t[0] = e, t[1] = n) : n = t[1];
  const [i, r] = mK_(n);
  let s;
  t[2] !== e ? (s = e(), t[2] = e, t[3] = s) : s = t[3];
  const o = s;
  let a, c;
  return t[4] !== o ? (a = () => {
    if (!o) {
      r(void 0);
      return;
    }
    const l = f9e(o, r);
    return () => l.dispose();
  }, c = [o], t[4] = o, t[5] = a, t[6] = c) : (a = t[5], c = t[6]), pK_(a, c), i;
}
var P2e = W({
  "use-observable.react.js"() {
    "use strict";

    I(), Ya();
  }
});
function gK_({
  allocation: e,
  eligible: t,
  onUpgradeClick: n
}) {
  return t ? e === "locked_picker" ? {
    kind: "locked",
    onUpgradeClick: n
  } : e === "grayed_models" ? {
    kind: "models-disabled",
    onUpgradeClick: n
  } : {
    kind: "full"
  } : {
    kind: "full"
  };
}
function g7n({
  hideMaxToggle: e,
  isLocalMode: t,
  isMaxModeRequired: n,
  shouldConfirmMaxMode: i
}) {
  let r;
  return t ? r = {
    kind: "hidden"
  } : n ? r = {
    kind: "disabled",
    maxModeToggleDisabled: !0,
    maxModeToggleDisabledTooltip: Gup
  } : r = {
    kind: "enabled"
  }, {
    hideMaxToggle: e || t,
    toggle: r,
    maxModeActionMode: i ? "deferred" : "immediate"
  };
}
function Uup(e) {
  return e?.type === "selected-model-parameters-flat" || e?.type === "selected-model-parameters-submenu";
}
function $up(e) {
  return e === "treatment";
}
function Hup(e, t, n, i) {
  const r = t.find(a => a.id === n)?.value;
  if (r === void 0 || i?.hideFalse === !0 && r === "false") return;
  const s = e.parameterDefinitions.find(a => a.id === n);
  if (s === void 0) return;
  const o = [...(s.parameterType?.enumParameter?.values ?? []), ...(s.parameterType?.booleanParameter?.values ?? [])].find(a => a.value === r);
  return o?.displayName !== void 0 && o.displayName.trim() !== "" ? o.displayName : r === "true" ? s.name : r;
}
function fK_({
  selection: e,
  models: t,
  maxMode: n
}) {
  const i = t.find(c => c.name === e.modelId);
  if (i === void 0) return;
  const r = k1e(i, e.parameters, n),
    s = ["effort", "reasoning"].map(c => Hup(i, r, c)).find(c => c !== void 0),
    o = Hup(i, r, "fast", {
      hideFalse: !0
    }),
    a = [s, o].filter(c => c !== void 0);
  return a.length > 0 ? a.join(" ") : void 0;
}
function Wup({
  active: e,
  compactModelIds: t
}) {
  return e ? {
    type: "selected-model-parameters-submenu",
    compactTrigger: {
      modelIds: t,
      formatLabel: fK_
    }
  } : {
    type: "default"
  };
}
function vK_(e, t) {
  if (t === void 0) return;
  const n = t.isPriorityOtherModel === void 0 ? void 0 : e.filter(i => t.isPriorityOtherModel?.(i) === !0).map(i => i.name);
  return {
    promotedModelIds: e.filter(i => t.isPromoted(i)).map(i => i.name),
    promotedSectionTitle: t.promotedSectionTitle,
    otherModelsSectionTitle: t.otherModelsSectionTitle,
    selectedOtherModelsBehavior: t.selectedOtherModelsBehavior,
    mergeLeadingIntoPromotedSection: t.mergeLeadingIntoPromotedSection,
    priorityOtherModelIds: n,
    groupPinnedModelsWithDrawer: t.groupPinnedModelsWithDrawer,
    promotedSectionUsageLabel: t.promotedSectionUsageLabel,
    otherModelsSectionUsageLabel: t.otherModelsSectionUsageLabel
  };
}
function _K_(e, t) {
  if (t !== void 0) return e.filter(n => t(n)).map(n => n.name);
}
function bK_(e, t) {
  return (t === !0 ? e.tooltipDataForMaxMode ?? e.tooltipData : e.tooltipData)?.markdownContent;
}
var qUo,
  zUo,
  Gup,
  nIe = W({
    "modelPickerProductPolicy.js"() {
      "use strict";

      I(), mi(), qUo = "More models are only available on paid plans.", zUo = "Upgrade to Pro", Gup = "Max mode is required for cloud agents.";
    }
  });
function KUo(e, t) {
  try {
    return fit(e, t);
  } catch {
    return;
  }
}
function Wye(e) {
  if (zdr === void 0) throw new Error(`[getRequiredRootService] no Glass root workspace is registered while resolving '${String(e)}'; bootstrapRoot registers it, so this code ran before Glass mounted or in a non-Glass host.`);
  return fit(zdr, e);
}
function yK_(e) {
  return zdr === void 0 ? void 0 : KUo(zdr, e);
}
function SK_(e, t) {
  return fit(e, t);
}
function kK_(e, t) {
  return KUo(e, t);
}
function wK_(e, t) {
  return fit(e, t);
}
function dj(e, t) {
  return fit(e, t);
}
function CK_(e, t) {
  return e === void 0 ? void 0 : KUo(e, t);
}
var zdr,
  YUo = W({
    "workspace-services.js"() {
      "use strict";

      I(), we(), Yw();
    }
  });
import { useContext as jup } from "./react-runtime/react/esm-index-production.js";
function SHe() {
  return jup(dlr);
}
function XUo() {
  const e = jup(dlr);
  let t;
  try {
    t = e.workspace;
  } catch {
    t = void 0;
  }
  return t === void 0 ? void 0 : e;
}
var L2e = W({
  "use-workspace.react.js"() {
    "use strict";

    I(), oXt();
  }
});
import "./react-runtime/react/esm-index-production.js";
function Vup(e, t) {
  !xHc().has(t) || ZUo.has(t) || (ZUo.add(t), Mvn(new ld(`[${e}] was passed the window-scoped service '${String(t)}'. Window-scoped services share one instance across every workspace in the window, so the workspace argument is meaningless; resolve them with useRequiredRootService / useOptionalRootService instead.`)));
}
function Ou(e, t) {
  return Vup("useRequiredService", t), dj(e, t);
}
function lst(e, t) {
  if (Vup("useOptionalService", t), e !== void 0) return CK_(e, t);
}
function qi(e) {
  "use no memo";

  const {
    workspace: t
  } = SHe();
  return SK_(t, e);
}
function b0(e) {
  "use no memo";

  const t = XUo();
  if (t?.workspace !== void 0) return kK_(t.workspace, e);
}
var ZUo,
  Ec = W({
    "use-service.react.js"() {
      "use strict";

      I(), ii(), Mn(), YUo(), L2e(), ZUo = new Set();
    }
  });
import { c as QUo } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as TK_, useRef as EK_, useSyncExternalStore as qup } from "./react-runtime/react/esm-index-production.js";
function ST(e) {
  const t = QUo(7),
    n = qi(zr);
  let i;
  t[0] !== n || t[1] !== e ? (i = n.getFeatureGateProperty(e), t[0] = n, t[1] = e, t[2] = i) : i = t[2];
  const r = i;
  let s;
  t[3] !== r ? (s = () => r.nonReactive(), t[3] = r, t[4] = s) : s = t[4];
  const o = s;
  let a;
  return t[5] !== r ? (a = c => {
    const l = r.event(c);
    return () => l.dispose();
  }, t[5] = r, t[6] = a) : a = t[6], qup(a, o, o);
}
function IK_(e) {
  const t = QUo(7),
    n = b0(zr);
  let i;
  t[0] !== n || t[1] !== e ? (i = n?.getFeatureGateProperty(e), t[0] = n, t[1] = e, t[2] = i) : i = t[2];
  const r = i;
  let s;
  t[3] !== r ? (s = () => r?.nonReactive() === !0, t[3] = r, t[4] = s) : s = t[4];
  const o = s;
  let a;
  return t[5] !== r ? (a = c => {
    const l = r?.event(c);
    return () => l?.dispose();
  }, t[5] = r, t[6] = a) : a = t[6], qup(a, o, o);
}
function pZt(e, t, n) {
  const i = QUo(7),
    r = qi(zr),
    s = ST(e);
  let o;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (o = new Set(), i[0] = o) : o = i[0];
  const a = EK_(o),
    c = n === void 0 ? e : `${e}:${n}`;
  let l, u;
  return i[1] !== r || i[2] !== c || i[3] !== e || i[4] !== t ? (l = () => {
    !t || a.current.has(c) || (a.current.add(c), r.checkFeatureGate(e, {
      disableExposureLog: !1
    }));
  }, u = [r, c, e, t], i[1] = r, i[2] = c, i[3] = e, i[4] = t, i[5] = l, i[6] = u) : (l = i[5], u = i[6]), TK_(l, u), s;
}
var uP = W({
  "use-feature-gate.react.js"() {
    "use strict";

    I(), Ec(), Ks();
  }
});
function xK_(e) {
  return Math.floor(e / mZt);
}
function zup(e) {
  return Math.ceil(e / mZt);
}
function AK_(e, t) {
  const n = t * mZt;
  return e.slice(n, n + mZt);
}
function Kdr(e) {
  return e.endedAtMs === void 0 ? e.lastHeardAtMs + Xup : void 0;
}
function RK_({
  record: e,
  live: t,
  nowMs: n
}) {
  return t.phase === "connecting" && t.callId === e.callId ? {
    phase: "connecting"
  } : t.phase === "live" && t.callId === e.callId ? {
    phase: "live",
    connectedAtMs: t.connectedAtMs
  } : Yup(e, Kdr(e), n);
}
function Kup(e) {
  return e.endedAtMs === void 0 ? e.lastHeardAtMs + Zup : void 0;
}
function MK_(e, t) {
  return Yup(e, Kup(e), t);
}
function Yup({
  connectedAtMs: e,
  endedAtMs: t,
  lastHeardAtMs: n
}, i, r) {
  return i !== void 0 && r < i ? e === void 0 ? {
    phase: "connecting"
  } : {
    phase: "live",
    connectedAtMs: e
  } : {
    phase: "ended",
    durationMs: e === void 0 ? void 0 : (t ?? n) - e
  };
}
var mZt,
  JUo,
  Xup,
  Zup,
  Qup = W({
    "call-record.ts"() {
      "use strict";

      I(), mZt = 50, JUo = 1e4, Xup = 3 * JUo, Zup = 9e4;
    }
  }),
  DK_ = W({
    "leftover.ts"() {
      "use strict";

      I();
    }
  }),
  e8o,
  t8o = W({
    "channel-platform.ts"() {
      "use strict";

      I(), e8o = "voice";
    }
  }),
  PK_,
  LK_ = W({
    "voice-channel.ts"() {
      "use strict";

      I(), t8o(), PK_ = `${e8o}:`;
    }
  });
function Jup(e) {
  return e !== void 0 && Object.hasOwn(v7n, e);
}
function NK_(e) {
  return v7n[e];
}
function OK_(e) {
  return e.language === f7n ? void 0 : NK_(e.language);
}
function edp(e) {
  return Ydr.some(t => t.id === e);
}
function tdp(e) {
  const t = e?.trim().toLowerCase();
  return edp(t) ? t : n8o;
}
function ndp(e) {
  return Xdr.find(t => t.value === e)?.value ?? i8o;
}
function FK_(e) {
  return Jup(e) ? e : f7n;
}
function idp(e) {
  return {
    speed: ndp(e.speed),
    language: FK_(e.language)
  };
}
function BK_({
  current: e,
  next: t
}) {
  return {
    ...(t.voiceId === e.voiceId ? {} : {
      voiceId: t.voiceId
    }),
    ...(t.speed === e.speed ? {} : {
      speed: t.speed
    }),
    ...(t.language === e.language ? {} : {
      language: t.language
    })
  };
}
function rdp(e, t) {
  return e.voiceId === t.voiceId && e.speed === t.speed && e.language === t.language;
}
var Ydr,
  n8o,
  Xdr,
  i8o,
  f7n,
  v7n,
  r8o,
  gZt,
  Zdr = W({
    "voice-settings.ts"() {
      "use strict";

      I(), Ydr = [{
        id: "altair",
        label: "Altair"
      }, {
        id: "ara",
        label: "Ara"
      }, {
        id: "atlas",
        label: "Atlas"
      }, {
        id: "aurora",
        label: "Aurora"
      }, {
        id: "carina",
        label: "Carina"
      }, {
        id: "castor",
        label: "Castor"
      }, {
        id: "celeste",
        label: "Celeste"
      }, {
        id: "cosmo",
        label: "Cosmo"
      }, {
        id: "eve",
        label: "Eve"
      }, {
        id: "helios",
        label: "Helios"
      }, {
        id: "helix",
        label: "Helix"
      }, {
        id: "iris",
        label: "Iris"
      }, {
        id: "kepler",
        label: "Kepler"
      }, {
        id: "leo",
        label: "Leo"
      }, {
        id: "liora",
        label: "Liora"
      }, {
        id: "lumen",
        label: "Lumen"
      }, {
        id: "luna",
        label: "Luna"
      }, {
        id: "lux",
        label: "Lux"
      }, {
        id: "naksh",
        label: "Naksh"
      }, {
        id: "orion",
        label: "Orion"
      }, {
        id: "perseus",
        label: "Perseus"
      }, {
        id: "rex",
        label: "Rex"
      }, {
        id: "rigel",
        label: "Rigel"
      }, {
        id: "sal",
        label: "Sal"
      }, {
        id: "sirius",
        label: "Sirius"
      }, {
        id: "ursa",
        label: "Ursa"
      }, {
        id: "zagan",
        label: "Zagan"
      }, {
        id: "zenith",
        label: "Zenith"
      }], n8o = "ara", Xdr = [{
        value: .75,
        label: "0.75x"
      }, {
        value: 1,
        label: "1x"
      }, {
        value: 1.25,
        label: "1.25x"
      }, {
        value: 1.5,
        label: "1.5x"
      }, {
        value: 2,
        label: "2x"
      }], i8o = 1, f7n = "auto", v7n = {
        auto: "Auto-detect",
        en: "English",
        "ar-EG": "Arabic (Egypt)",
        "ar-SA": "Arabic (Saudi Arabia)",
        "ar-AE": "Arabic (United Arab Emirates)",
        bn: "Bengali",
        ca: "Catalan",
        zh: "Chinese (Simplified)",
        da: "Danish",
        nl: "Dutch",
        fi: "Finnish",
        fr: "French",
        de: "German",
        hi: "Hindi",
        hu: "Hungarian",
        id: "Indonesian",
        it: "Italian",
        ja: "Japanese",
        ko: "Korean",
        pl: "Polish",
        "pt-BR": "Portuguese (Brazil)",
        "pt-PT": "Portuguese (Portugal)",
        ru: "Russian",
        "es-MX": "Spanish (Mexico)",
        "es-ES": "Spanish (Spain)",
        sv: "Swedish",
        th: "Thai",
        tr: "Turkish",
        vi: "Vietnamese"
      }, r8o = Object.keys(v7n).filter(Jup).map(e => ({
        id: e,
        label: v7n[e]
      })), gZt = {
        voiceId: n8o,
        speed: i8o,
        language: f7n
      };
    }
  }),
  Qdr,
  sdp,
  s8o,
  odp,
  adp,
  o8o,
  ust,
  fZt = W({
    "tool-replies.ts"() {
      "use strict";

      I(), Qdr = "missing request", sdp = "the tool failed on the caller's device", s8o = "That did not come back. Say you could not get to it, and offer to try again.", odp = "under way", adp = "done and about to be said", o8o = "queued behind the current work", ust = class {
        static unknownTool(e) {
          return `unknown tool ${e}`;
        }
        static underWay() {
          return {
            receipt: odp
          };
        }
        static aboutToBeSaid() {
          return {
            receipt: adp
          };
        }
        static queuedBehindCurrentWork(e) {
          const t = e?.trim() ?? "";
          return t === "" ? {
            receipt: o8o
          } : {
            receipt: o8o,
            behind: t
          };
        }
      };
    }
  }),
  N2e,
  a8o,
  c8o,
  cdp,
  dst = W({
    "nudge-reply.ts"() {
      "use strict";

      I(), fZt(), N2e = 2e3, a8o = `The task was not sent: request exceeds ${N2e} characters. Reformulate it within the limit while preserving every constraint, especially prohibitions and approval requirements. Do not drop constraints or split the task into executable pieces. Ask the caller to clarify if it cannot fit safely.`, c8o = class UUa {
        static parse(t) {
          if (typeof t != "string" || t.trim().length === 0) return {
            kind: "rejected",
            error: Qdr
          };
          const n = t.trim();
          return n.length > N2e ? {
            kind: "rejected",
            error: a8o
          } : {
            kind: "accepted",
            request: n
          };
        }
        static fromToolArguments(t) {
          let n;
          try {
            n = JSON.parse(t);
          } catch {
            return UUa.parse(void 0);
          }
          return UUa.parse(typeof n == "object" && n !== null && "request" in n ? n.request : void 0);
        }
      }, cdp = class {
        static reply(e) {
          switch (e) {
            case "no-caller-speech":
              return "Nothing they have said on this call backs that. Ask what they actually want before you act on it.";
            case "empty-request":
              return "Refused: the request was empty.";
            case "agent-unavailable":
              return "You cannot get to your own work right now.";
          }
        }
      };
    }
  });
function ldp(e) {
  return udp.some(t => t === e);
}