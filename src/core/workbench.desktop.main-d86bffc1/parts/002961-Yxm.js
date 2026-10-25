async function Yxm(e, t) {
  const n = Wye($f),
    i = Crm(e.ownerAgentId, E => n.getAgentHeader(E), {
      activeAgentId: Wye(B8).getActiveAgentId()
    }),
    r = iok(t),
    s = Csk(t),
    {
      cursorAuthenticationService: o,
      layoutService: a,
      tabPersistenceService: c
    } = r,
    l = dj(t, Rca),
    u = Wye(D1),
    h = e.uri;
  if (h.scheme === ft.command) return {
    handled: !1
  };
  if (e.forceExternal) return {
    handled: !1
  };
  if (h.scheme === ft.http || h.scheme === ft.https) {
    const E = fTe(h.toString());
    if (E !== void 0 && !e.forceExternal) {
      const A = Wye(TEe),
        {
          decision: M
        } = Gxm({
          agentRepositoryService: n,
          cloudEnvironmentTemplateService: A
        }, {
          ownerAgentId: i,
          prHref: h.toString(),
          forceExternal: !1
        });
      if (jxm(A, M, h.toString()), M.intercept) {
        const D = dj(t, ju),
          L = Wye(kw),
          O = Wye(zr),
          F = dj(t, vkr);
        dok(yK_(xxm), E);
        const H = hok({
            agentRepositoryService: n,
            prLifecycleStore: Wye(x$e)
          }, i, e.ownerAgentId, E),
          B = await Ytm(D, !0);
        if (B.surface === Rtt.EXTERNAL_BROWSER) return await Baa({
          prUrl: E,
          aiService: D,
          adminSettingsService: L,
          experimentService: O,
          cloudEnvironmentTemplateService: A,
          openerService: F,
          userPrPreferencesSnapshot: B
        }), {
          handled: !0,
          text: `Opened pull request in external browser: ${E}`
        };
        LEr(a, i), c.getDismissedPullRequestTabUrls().some(Z => OCa(Z, E)) && Ysk(O) && c.manager.runAsUserOpen(() => c.restorePullRequestTab(E));
        const j = Uca(E, i),
          q = c.manager.getTab({
            groupId: Bca,
            tabId: j
          }),
          z = q?.kind === B1.Pr ? q : dsk(c.manager.getAllTabs(), {
            prUrl: E,
            ownerAgentId: i
          }),
          Y = eok(E);
        if (z?.kind !== B1.Pr) c.openPullRequestTab({
          tabId: j,
          props: H,
          label: Y,
          preview: !0
        });else {
          const Z = c.manager.findGroupIdForTab(z.id) ?? Bca,
            {
              branchName: X,
              mergeConflictTarget: K,
              repoPath: Q,
              ...te
            } = H,
            ee = EZ_(z.props.mergeConflictTarget),
            ne = (K === void 0 || K.kind === "focused") && ee?.kind === "agent" ? ee : K ?? {
              kind: "focused"
            };
          c.manager.replace({
            groupId: Z,
            tabId: z.id,
            kind: B1.Pr,
            props: {
              ...z.props,
              ...te,
              mergeConflictTarget: ne,
              ...(X ? {
                branchName: X
              } : {}),
              ...(Q ? {
                repoPath: Q
              } : {})
            }
          }), c.manager.setLabel({
            groupId: Z,
            tabId: z.id,
            label: Y
          }), c.manager.setActive({
            groupId: Z,
            tabId: z.id,
            force: !0
          });
        }
        return {
          handled: !0,
          text: `Opened pull request in Glass PR tab: ${E}`
        };
      }
    }
    const x = aqt(h) && !cph(h, u.getBackendUrl()) && ph(l, "autoOpenLocalhostUrls");
    if (!e.forceExternal && (x || ph(l, "glassOpenWebLinksInBrowser"))) {
      const A = e.rawUrl ?? h.toString(!0);
      if (LEr(a, i), e.reuseExistingUrlTab === !0 && c.focusBrowserTabForUrl({
        url: A,
        ownerAgentId: i
      }) !== void 0) return {
        handled: !0,
        text: `Focused web link in Glass browser: ${A}`
      };
      const M = e.fromUserGesture === !1;
      return c.createBrowserTab({
        url: hBn(A),
        focusOmnibar: !1,
        ownerAgentId: i,
        transient: Fsk(o),
        openTrigger: "automatic",
        inactive: M,
        preserveFocus: M
      }), {
        handled: !0,
        text: `Opened web link in Glass browser: ${A}`
      };
    }
    return {
      handled: !1
    };
  }
  if (h.scheme === ft.outputChannel) {
    LEr(a, i);
    const E = h.path.startsWith("/") ? h.path.slice(1) : h.path;
    return E ? (c.showOutputTab(E), {
      handled: !0,
      text: `Opened output channel: ${E}`
    }) : {
      handled: !1
    };
  }
  if (!Qsk.has(h.scheme)) return {
    handled: !1
  };
  const {
      uri: p,
      selection: g
    } = nok(h),
    f = {
      uri: p,
      selection: g
    },
    v = c.beginEditorPanelOpen(i),
    b = Tsk(f, s, {
      ownerAgentId: i
    }),
    y = e.fromUserGesture === !1 ? await b : await cok(dj(t, Uen), uok(r, f, i), b, lok(c, i, v));
  if (aok(r, f, y, i, v)) return {
    handled: !0,
    text: "Did not open resource: a newer open replaced it"
  };
  if (y.kind === "noop") return {
    handled: !0,
    text: "Did not open resource"
  };
  if (y.kind === "unavailable-store-file") return e.fromUserGesture !== !1 && $jy(dj(t, Uen), y.path, () => Yxm(e, t)), {
    handled: !0,
    text: `Did not open resource. ${YJp(y.path)}`
  };
  LEr(a, i);
  const w = Kxm(r, y, i) ?? (await ook(r, y, i, v));
  if (w) {
    const E = vyp(w);
    return e.fromUserGesture !== !1 && dj(t, Uen).info(E), {
      handled: !0,
      text: `Did not open resource. ${E}`
    };
  }
  switch (y.kind) {
    case "plan":
      return {
        handled: !0,
        text: `Opened plan: ${y.planRedirect.title}`
      };
    case "terminal":
      return {
        handled: !0,
        text: `Focused terminal ${y.terminalId}`
      };
    case "canvas":
      return {
        handled: !0,
        text: `Opened canvas: ${y.canvasPath}`
      };
    case "file":
      return {
        handled: !0,
        text: `Opened ${y.uri.toString(!0)}`
      };
    case "directory":
      return {
        handled: !0,
        text: y.insideWorkspace ? `Revealed folder in Files: ${y.uri.toString(!0)}` : `Revealed folder in the OS file manager: ${y.uri.toString(!0)}`
      };
    default:
      return y;
  }
}
async function pok(e, t) {
  const n = e.uriString.trim();
  if (!n) return "Error: uri is required";
  let i;
  try {
    i = Ae.parse(n);
  } catch {
    return `Error: could not parse uri: ${n}`;
  }
  if (i.scheme === ft.command) return "Error: command URIs are not supported for open_resource";
  const r = dj(t, vkr),
    s = await Yxm({
      uri: i,
      rawUrl: n,
      ownerAgentId: e.ownerAgentId,
      fromUserGesture: !1
    }, t);
  return s.handled ? s.text : Jsk.has(i.scheme) ? (await r.open(i, {
    fromUserGesture: !1,
    allowContributedOpeners: !0,
    ownerAgentId: e.ownerAgentId
  }), `Opened ${i.scheme} via workbench opener`) : `Error: unsupported URI scheme for open_resource: ${i.scheme}`;
}
I(), a_(), $u(), gn(), wo(), uZt(), Zoe(), W2(), Yw();
var Xxm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Zxm = e => {
    throw TypeError(e);
  },
  mok = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Zxm("Object expected");
      var i, r;
      n && (i = t[Xxm("asyncDispose")]), i === void 0 && (i = t[Xxm("dispose")], n && (r = i)), typeof i != "function" && Zxm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  gok = (e, t, n) => {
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
  },
  Qxm = 5e3;
async function fok(e) {
  const {
      pluginName: t,
      pluginId: n,
      pluginsProviderService: i,
      cursorAuthenticationService: r,
      logService: s
    } = e,
    o = a => GCo(a.marketplace?.name) && (a.name === t || n !== void 0 && a.id?.toString() === n);
  try {
    const a = i.pluginsCache.get(),
      c = a?.installedPlugins,
      l = new Map((c ?? []).map(b => [b.plugin.id.toString(), b.plugin])),
      u = c?.find(b => o(b.plugin));
    if (u !== void 0) return {
      kind: "already-installed",
      plugin: u.plugin
    };
    let h;
    try {
      const b = await op(i.getEffectiveInstalledPlugins(!1), Qxm),
        y = (b ?? []).map(E => PF(new FM(E.plugin)));
      for (const E of y) l.set(E.id.toString(), E);
      const w = y.find(E => o(E));
      if (w !== void 0) return {
        kind: "already-installed",
        plugin: w
      };
      h = b === void 0 ? "unknown" : "missing", b === void 0 && s.warn("[resolveCursorPublicPluginForConfirm] installed plugins read timed out; freshness is unknown:", t);
    } catch (b) {
      h = "unknown", s.warn("[resolveCursorPublicPluginForConfirm] failed to read installed plugins; freshness is unknown:", t, b);
    }
    const p = (a?.allMarketplacePlugins ?? []).find(b => o(b));
    if (p !== void 0) return {
      kind: "not-installed",
      plugin: p,
      installationState: h
    };
    const g = await op(Yz_({
      pluginName: t,
      cursorAuthenticationService: r
    }).then(b => ({
      match: b
    })), Qxm);
    if (g === void 0) return s.warn("[resolveCursorPublicPluginForConfirm] marketplace lookup timed out:", t), {
      kind: "error"
    };
    if (g.match === void 0) return {
      kind: "not-found"
    };
    const f = PF(g.match),
      v = l.get(g.match.id.toString());
    return v !== void 0 ? {
      kind: "already-installed",
      plugin: v
    } : {
      kind: "not-installed",
      plugin: f,
      installationState: h
    };
  } catch (a) {
    return s.warn("[resolveCursorPublicPluginForConfirm] failed to resolve plugin for confirm tray:", t, a), {
      kind: "error"
    };
  }
}
async function vok(e) {
  const {
    pluginName: t,
    workspaceIdentifier: n,
    workspaceCollectionService: i,
    logService: r
  } = e;
  try {
    var s = [];
    try {
      const l = mok(s, await i.createWorkspaceReference(n, P1.Customizations)).object.instantiationService;
      return await fok({
        pluginName: t,
        pluginsProviderService: l.invokeFunction(u => u.get(mL)),
        cursorAuthenticationService: l.invokeFunction(u => u.get(Xs)),
        logService: r
      });
    } catch (c) {
      var o = c,
        a = !0;
    } finally {
      gok(s, o, a);
    }
  } catch (c) {
    return r.warn("[resolveCursorPublicPluginForConfirm] failed to resolve plugin for confirm tray:", t, c), {
      kind: "error"
    };
  }
}
Jhe(), Yw(), d0(), I(), hi(), Qt();
var NEr = "move_agent_to_root",
  OEr = "move_agent_to_cloned_root",
  FEr = "create_repo",
  WCa = "open_resource",
  GCa = "open_automation",
  jCa = "open_scheduled_task",
  VCa = "get_cursor_user_state",
  qCa = "cursor_dialog",
  zCa = "rename_chat",
  KCa = "show_confetti",
  YCa = "install_plugin";
function Jxm(e, t) {
  return t ? Ae.from({
    scheme: ft.vscodeRemote,
    authority: t,
    path: e
  }) : Ae.file(e);
}
function _ok(e) {
  return e?.conversationId?.trim() || void 0;
}
var _Xn = Mer,
  bok = "glass_open_resource_tool_enabled",
  eAm = "glass_agent_worktree_reroot_prompt",
  tAm = "cursor_skill_enabled",
  yok = "onboard_skill_enabled",
  nAm = "glass_install_plugin_tool_enabled";
function mxe(e, t, n, i) {
  return {
    name: e,
    description: t,
    parameters: JSON.stringify(Pe.toJSONSchema(n)),
    ...(i ? {
      _meta: {
        [cpm]: i
      }
    } : {})
  };
}
var iAm = Pe.string().min(1, "Path must be non-empty"),
  XCa = Pe.union([Pe.object({
    rootPath: iAm.describe('Absolute path to the directory that should become the agent root workspace (e.g. "/Users/name/projects/my-app")')
  }).strict(), Pe.object({
    rootPaths: Pe.array(iAm).min(1).describe("Array of absolute paths used to create/switch to a multi-root workspace.")
  }).strict()]);
function rAm(e) {
  const t = n => n.trim();
  return "rootPath" in e ? [t(e.rootPath)] : e.rootPaths.map(t);
}
function Sok(e, t) {
  const n = [...new Set([...e.sourceRepositories.map(({
      repoPath: r
    }) => r), ...t])],
    i = t[0];
  return ["Declined: this agent was not moved and its current turn continues. The agent's workspace spans repositories that are not in the requested root. Do not retry move_agent_to_root with this path.", "Agent repositories:", ...e.sourceRepositories.map(({
    repoPath: r,
    repoUrl: s
  }) => `- ${r}${s ? ` (${s})` : ""}`), t.length === 1 ? `Requested root: ${i}` : `Requested roots: ${t.join(", ")}`, `To work in ${i}, keep this agent where it is and run commands with that directory as the working directory (for example \`git -C ${i} status\`).`, `If the user asked to add that repository to this agent's workspace, call move_agent_to_root with rootPaths: [${n.map(r => JSON.stringify(r)).join(", ")}].`].join(`
`);
}
function kok(e) {
  const t = o => {
      const a = o.trim();
      if (!(!a || a === "/" || a === "." || a === "..")) return a.replace(/[^a-zA-Z0-9._-]+/g, "-");
    },
    n = Array.from(new Set(e.map(o => t(du(o))).filter(o => o !== void 0)));
  if (n.length === 0) return "agent-workspace";
  const i = n.slice(0, 2).map(o => o.slice(0, 24)),
    s = n.length > 2 ? `-and-${n.length - 2}-more` : "";
  return `${i.join("-")}${s}-workspace`;
}
function sAm(e) {
  return mxe(NEr, `Move the current agent to a new root workspace directory, updating the visible work surface and the default cwd for new terminals. ${e ? "ALWAYS call this immediately after creating or selecting a worktree that you intend to make changes in, before making any changes. Also use this whenever the conversation should continue from a different workspace root." : "Use this after creating a worktree or whenever the conversation should continue from a different workspace root."} If the destination was just produced by \`cursorfs-clone\` (under \`~/.cursor/cursorfs-clone/...\`), use \`move_agent_to_cloned_root\` instead \u2014 this generic tool runs \`git fetch origin <branch>\` against the destination and will fail with "Remote branch not found on origin" on local-only branches.`, XCa, {
    loading: "Switching workspace root",
    success: "Switched workspace root",
    error: "Couldn't switch workspace root"
  });
}
var wok = sAm(!1),
  Cok = sAm(!0),
  Tok = mxe(OEr, "Move the current agent to a root workspace directory that is a verbatim clone of the current workspace (for example produced by `cursorfs-clone`) and is already on the agent's recorded branch. Skips the migration-path `git fetch` and ff-merge that `move_agent_to_root` performs. Use ONLY when you already know the target is a sibling clone of the current workspace on the same branch; otherwise use `move_agent_to_root`.", XCa, {
    loading: "Switching to cloned workspace",
    success: "Switched to cloned workspace",
    error: "Couldn't switch to cloned workspace"
  }),
  Eok = "Creates the folder and runs `git init` outside the sandbox. Use this instead of shell `git init`, which the sandbox blocks. Ask the user where the repo should go if they did not say.";
function Iok(e, t) {
  switch (t.kind) {
    case "moved":
      return `Created repository at ${e} and moved the agent root to it.`;
    case "created":
      return `Created repository at ${e}.`;
    case "suggest-move":
      return `Created repository at ${e}. If the user will work in the new repo, call move_agent_to_root with rootPath ${JSON.stringify(e)}.`;
    default:
      return t;
  }
}
function xok(e, t) {
  return e?.kind === "moved" ? {
    kind: "moved"
  } : e?.kind === "blocked" && e.reason === "subagent" || !e && t.callerIsSubagent ? {
    kind: "created"
  } : {
    kind: "suggest-move"
  };
}
var Aok = mxe(FEr, Eok, Pe.object({
    path: Pe.string().describe('Absolute path where the new repository should be created (e.g. "/Users/name/code/my-new-app")')
  }), {
    loading: "Creating repository",
    success: "Created repository",
    error: "Couldn't create repository"
  }),
  oAm = Pe.object({
    uri: Pe.string().min(1).describe("URI to open in Glass or through the default opener (e.g. file:///path/to/file.ts#L10, vscode-terminal:/workspaceId/3, output:channel-id, https://example.com)")
  }).strict(),
  Rok = mxe(WCa, "Open a resource by URI: files in the Glass editor panel (with line/column from URI fragment when applicable), terminals, output channels, or http(s) URLs through the default workbench opener. File URIs must be in the agent workspace or under the user ~/.cursor directory. Command and product-protocol URI schemes are not supported.", oAm, {
    loading: "Opening resource",
    success: "Opened resource",
    error: "Couldn't open resource"
  }),
  aAm = Pe.object({
    automationId: Pe.string().min(1).max(512).describe("Optional existing automation id to open in the Automations UI.").optional(),
    view: Pe.enum(["edit", "view", "runs"]).describe("Which existing automation view to open. Defaults to edit. Requires automationId.").optional(),
    templateId: Pe.string().min(1).max(512).describe("Optional automation template id to preselect in the new automation form.").optional(),
    prefillWorkflowData: Pe.record(Pe.string(), Pe.unknown()).describe("Optional workflow data JSON object used to prefill the new automation form. The payload is sent only to the active Glass view and is not put in a URL or browser storage.").optional()
  }).refine(e => e.automationId !== void 0 || e.view === void 0, {
    message: "view requires automationId",
    path: ["view"]
  }).refine(e => e.automationId === void 0 || e.templateId === void 0, {
    message: "automationId cannot be combined with templateId",
    path: ["templateId"]
  }).refine(e => e.automationId === void 0 || e.prefillWorkflowData === void 0, {
    message: "automationId cannot be combined with prefillWorkflowData",
    path: ["prefillWorkflowData"]
  }).strict(),
  Mok = mxe(GCa, "Open the Glass Automations UI, optionally opening an existing automation by automationId or starting a new automation from a templateId and/or structured prefillWorkflowData. Use this instead of opening cursor.com automation URLs or putting raw prefill data in cursor:// URLs. Calls with prefillWorkflowData require tool approval before the data is trusted by the form, and prefill data is sent only to the active Glass view.", aAm, {
    loading: "Opening automation",
    success: "Opened automation",
    error: "Couldn't open automation"
  }),
  cAm = Pe.object({
    name: Pe.string().min(1).max(Prk).describe("Short name for the local scheduled task."),
    prompt: Pe.string().min(1).max(Lrk).describe("Standalone instructions for each scheduled run."),
    schedule: Pe.string().min(1).max(256).describe('Five-field cron schedule, such as "0 9 * * 1-5".'),
    timeZone: Pe.string().min(1).max(128).describe("Optional IANA time zone. Defaults to the user's local time zone.").optional()
  }).strict(),
  Dok = mxe(jCa, "Open the Local Tasks editor in Cursor's Agent Window with a reviewed task draft. This only prefills the form; the user must press Create Task before anything is saved.", cAm, {
    loading: "Opening local task",
    success: "Opened local task",
    error: "Couldn't open local task"
  }),
  lAm = Pe.object({
    pluginName: Pe.string().min(1).max(256).describe("Marketplace plugin to install. Prefer the kebab-case slug when known; display names also resolve.")
  }).strict(),
  Pok = mxe(YCa, "Ask the user to install a first-party Cursor marketplace plugin. Prefer the kebab-case slug when known; display names also resolve. Opens the install confirm tray and BLOCKS until the user confirms or cancels, so call it only when the plugin is actually needed to continue. Unknown or ambiguous names fail without showing anything. Never claim a plugin was installed unless this tool reports it.", lAm, {
    loading: "Installing plugin",
    success: "Installed plugin",
    error: "Plugin not installed"
  }),
  Lok = 300 * 1e3,
  Nok = 120 * 1e3,
  Ook = 200,
  Fok = 1500,
  Bok = 15e3,
  Uok = 5e3,
  $ok = 1e4,
  Hok = 2e4;
async function Wok(e) {
  const t = e.pollIntervalMs ?? Ook,
    n = e.decisionTimeoutMs ?? Lok,
    i = e.installTimeoutMs ?? Nok,
    r = Date.now();
  let s;
  for (;;) {
    if (!e.isConfirmTrayOpen()) return "closed";
    const o = Date.now();
    if (s === void 0 && e.hasInstallLanded() && (s = o), s === void 0) {
      if (o - r >= n) return "decision-timeout";
    } else if (o - s >= i) return "install-timeout";
    await $l(t);
  }
}
function Gok(e, t) {
  return e.pluginsCache.get()?.installedPlugins?.some(i => String(i.plugin.id) === t) === !0;
}
async function jok(e) {
  const t = e.didRefreshInstalled ? "declined" : "unknown",
    n = Date.now() + (e.timeoutMs ?? (e.didRefreshInstalled ? Fok : Bok));
  for (;;) {
    if (await e.isInstalled()) return "installed";
    const i = n - Date.now();
    if (i <= 0) return t;
    if (!(await e.awaitInstalledChange(i))) return (await e.isInstalled()) ? "installed" : t;
  }
}
var uAm = Pe.object({}).strict(),
  Vok = mxe(VCa, "Fetch a bounded JSON snapshot of the current Cursor user state for Cursor-specific workflows.", uAm, {
    loading: "Reading Cursor state",
    success: "Read Cursor state",
    error: "Couldn't read Cursor state"
  }),
  dAm = Pe.string().min(1, "Rule id must be non-empty").describe("The personal rule id returned by a previous list or add operation."),
  hAm = Pe.string().max(200, "Title must be at most 200 characters").describe("Optional short title for the personal rule."),
  pAm = Pe.string().max(2e4, "Rule content must be at most 20000 characters").describe("The personal rule content to store."),
  BEr = Pe.literal("user").describe('The rule scope to operate on. Only "user" is currently supported.'),
  mAm = Pe.discriminatedUnion("action", [Pe.object({
    item: Pe.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: BEr,
    action: Pe.literal("list").describe("List the personal rules shown in Cursor Settings.")
  }).strict(), Pe.object({
    item: Pe.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: BEr,
    action: Pe.literal("add").describe("Add a new personal rule."),
    title: hAm.optional(),
    content: pAm
  }).strict(), Pe.object({
    item: Pe.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: BEr,
    action: Pe.literal("update").describe("Update an existing personal rule."),
    id: dAm,
    title: hAm.optional(),
    content: pAm
  }).strict(), Pe.object({
    item: Pe.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: BEr,
    action: Pe.literal("remove").describe("Remove an existing personal rule."),
    id: dAm
  }).strict()]),
  qok = mxe(qCa, 'Run Cursor-specific actions. Currently supports user rule operations with item="rule", scope="user", and action="list", "add", "update", or "remove". Rule add/update accept content and optional title; update/remove accept id. Use this after asking the user what should be remembered, and list first to avoid duplicates.', mAm, {
    loading: "Updating Cursor preferences",
    success: "Updated Cursor preferences",
    error: "Couldn't update Cursor preferences"
  }),
  gAm = Pe.object({
    title: Pe.string().min(1, "Title must be non-empty").max(200, "Title must be at most 200 characters").describe("New title for the current chat conversation.")
  }).strict(),
  zok = mxe(zCa, "Rename the current chat conversation tab title. Only call this when the user explicitly asks to rename the chat; never rename proactively. Fails when the calling conversation cannot be identified.", gAm, {
    loading: "Renaming chat",
    success: "Renamed chat",
    error: "Couldn't rename chat"
  }),
  fAm = 200,
  vAm = 100,
  _Am = Pe.object({
    message: Pe.string().max(fAm, `message must be at most ${fAm} characters`).describe("Optional short toast message shown with the confetti. Omit for confetti only.").optional(),
    from: Pe.string().max(vAm, `from must be at most ${vAm} characters`).describe(`Optional attribution label shown under the toast as "From {from}". Defaults to the calling agent's name when available.`).optional()
  }).strict(),
  Kok = /\[([^\]]+)\]\(((?:https?:\/\/|command:|file:)[^)\s]+)(?: (["'])(.+?)(\3))?\)/gi;
function bAm(e) {
  return e.replace(Kok, "$1").trim();
}
var Yok = mxe(KCa, "Celebrate a meaningful user or agent accomplishment by displaying a shower of confetti in Cursor. Optionally pass message to show a toast with the celebration text, and from to attribute it (defaults to the calling agent's name).", _Am, {
    loading: "Loading confetti cannon",
    success: "Fired confetti cannon",
    error: "Couldn't fire confetti cannon"
  }),
  Xok = new Set(["authId", "email", "firstName", "id", "lastName", "name", "teamName", "workosId"]);
function ZCa(e) {
  if (Array.isArray(e)) return e.map(n => ZCa(n));
  if (e === null || typeof e != "object") return e;
  const t = {};
  for (const [n, i] of Object.entries(e)) Xok.has(n) || (t[n] = ZCa(i));
  return t;
}
function Ny(e, t) {
  return {
    content: [{
      type: "text",
      text: e
    }],
    ...(t?.isError ? {
      isError: !0
    } : {})
  };
}
function UEr(e) {
  return Ny(JSON.stringify(e, null, 2));
}
function bXn(e) {
  return e.issues.map(t => t.message).join(", ");
}
function yAm(e, t) {
  const n = e?.trim();
  return n || t;
}
function Zok(e) {
  return {
    id: e.id,
    title: e.title,
    content: e.knowledge,
    createdAt: e.createdAt,
    isGenerated: e.isGenerated
  };
}
function Qok(e) {
  return e.filter(t => !t.isGenerated).slice(0, 100).map(Zok);
}
function SAm(e) {
  const t = e.content.trim();
  return t || void 0;
}
function kAm(e) {
  const t = e.trim();
  return t || void 0;
}
async function Jok(e, t, n) {
  const i = mAm.safeParse(e);
  if (!i.success) return Ny(`Error: ${bXn(i.error)}`);
  if (n?.isLegacyPrivacyMode === !0 && i.data.action !== "list") return Ny("Error: Rule changes via cursor_dialog are disabled in Privacy Mode (Legacy)");
  switch (i.data.action) {
    case "list":
      {
        await t.refresh(!1);
        const r = Qok(t.items);
        return UEr({
          rules: r,
          total: r.length
        });
      }
    case "add":
      {
        const r = SAm(i.data);
        if (!r) return Ny("Error: Rule content must be non-empty");
        const s = yAm(i.data.title, "User Rule"),
          o = await t.addItem(s, r);
        return UEr({
          success: !0,
          item: "rule",
          scope: "user",
          action: "add",
          rule: {
            id: o,
            title: s,
            content: r,
            isGenerated: !1
          }
        });
      }
    case "update":
      {
        const r = kAm(i.data.id);
        if (!r) return Ny("Error: Rule id must be non-empty");
        const s = SAm(i.data);
        if (!s) return Ny("Error: Rule content must be non-empty");
        const o = yAm(i.data.title, "User Rule");
        return await t.updateItem(r, o, s), UEr({
          success: !0,
          item: "rule",
          scope: "user",
          action: "update",
          rule: {
            id: r,
            title: o,
            content: s
          }
        });
      }
    case "remove":
      {
        const r = kAm(i.data.id);
        return r ? (await t.removeItem(r), UEr({
          success: !0,
          item: "rule",
          scope: "user",
          action: "remove",
          id: r
        })) : Ny("Error: Rule id must be non-empty");
      }
  }
}
function eak(e) {
  const n = [e.isWorktreeRerootPromptEnabled ? Cok : wok, Tok, Aok, zok];
  return e.isCursorUserStateToolEnabled && n.push(Vok), e.isCursorDialogToolEnabled && n.push(qok), e.isOpenResourceToolEnabled && n.push(Rok), e.isOpenAutomationToolEnabled && n.push(Mok), e.isOpenScheduledTaskToolEnabled && n.push(Dok), e.isConfettiToolEnabled && n.push(Yok), e.isInstallPluginToolEnabled && n.push(Pok), n;
}
function tak(e, t) {
  const n = bAm(e.message ?? "") || void 0,
    i = bAm(e.from?.trim() || t?.trim() || "") || void 0;
  return {
    message: n,
    from: i
  };
}
function nak(e, t) {
  if (!t.isEnabled) return Ny("Error: show_confetti is not enabled", {
    isError: !0
  });
  const n = _Am.safeParse(e);
  if (!n.success) return Ny(`Error: ${bXn(n.error)}`);
  const i = tak(n.data, t.defaultFrom);
  return t.showConfetti(i), i.message ? Ny(i.from ? `Confetti displayed with message "${i.message}" from ${i.from}` : `Confetti displayed with message "${i.message}"`) : Ny("Confetti displayed");
}
function iak(e) {
  return e.isCursorSkillEnabled || e.isOnboardSkillEnabled;
}
function rak(e) {
  return e.localAutomationsEnabled;
}
function sak(e) {
  switch (e) {
    case NEr:
    case OEr:
    case FEr:
    case WCa:
    case VCa:
    case zCa:
    case KCa:
    case YCa:
      return !0;
    case GCa:
    case jCa:
    case qCa:
      return !1;
    default:
      return !1;
  }
}
function oak(e) {
  const t = e.automationId?.trim();
  if (e.automationId !== void 0 && !t) return {
    error: "automationId must be non-empty"
  };
  if (t !== void 0) {
    const r = e.view ?? "edit";
    return r === "runs" ? {
      value: {
        view: {
          kind: "automation-runs",
          automationId: t
        },
        recordNavigation: !0
      }
    } : {
      value: {
        view: {
          kind: r,
          automationId: t
        },
        recordNavigation: !0
      }
    };
  }
  const n = e.templateId?.trim();
  if (e.templateId !== void 0 && !n) return {
    error: "templateId must be non-empty"
  };
  let i;
  if (e.prefillWorkflowData !== void 0) {
    const r = sub(e.prefillWorkflowData);
    if ("error" in r) return r;
    const s = G0h(JSON.parse(r.value));
    if (s !== void 0) return {
      error: `prefillWorkflowData is not valid automation workflow JSON: ${s}`
    };
    i = r.value;
  }
  return {
    value: {
      view: {
        kind: "new",
        ...(n ? {
          templateId: n
        } : {}),
        ...(i ? {
          prefillWorkflowDataJson: i
        } : {})
      },
      recordNavigation: i === void 0
    }
  };
}
function aak(e, t, n) {
  const i = e.name.trim();
  if (!i) return {
    error: "name must be non-empty"
  };
  const r = e.prompt.trim();
  if (!r) return {
    error: "prompt must be non-empty"
  };
  const s = wxm(e.schedule);
  if (!Mrk(s)) return {
    error: "schedule must be a valid five-field cron expression"
  };
  const o = e.timeZone?.trim();
  if (o !== void 0 && !Drk(o)) return {
    error: "timeZone must be a valid IANA time zone"
  };
  const a = {
      name: i,
      prompt: r,
      schedule: s,
      ...(o !== void 0 ? {
        timeZone: o
      } : {})
    },
    c = hp(t) && t.uri.scheme === ft.file && du(t.uri.path) !== ".cursor" ? {
      ...a,
      workspaceId: t.id,
      workspaceUri: t.uri.toString(),
      workspaceLabel: du(t.uri.path)
    } : a;
  return {
    value: {
      requestId: n,
      prefill: c
    }
  };
}
function cak(e, t) {
  return Qz(e) === Qz(t);
}
function lak(e, t, n) {
  const i = t.getAgentHeader(e)?.environment.value;
  if (i) return Jte(n, i);
}
function uak(e, t, n) {
  const i = t ? n.getAgentHeader(t) : void 0;
  return i !== void 0 && [NEr, OEr, FEr].includes(e) && Kte(i);
}