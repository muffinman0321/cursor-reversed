function fKc(t) {
  return t.trim().replace(/\s+/g, " ");
}
function gKc(t, e, n) {
  const i = new Set();
  for (const r of t.split(",")) {
    if (r.length === 0) return;
    const s = r.split("/");
    if (s.length > 2) return;
    const o = s[0] ?? "";
    if (o.length === 0 || s.length === 2 && (s[1]?.length ?? 0) === 0) return;
    const a = s.length === 2 ? Number(s[1]) : 1;
    if (!Number.isInteger(a) || a <= 0) return;
    let l, c;
    if (o === "*") l = e, c = n;else if (o.includes("-")) {
      const u = o.split("-");
      if (u.length !== 2 || (u[0]?.length ?? 0) === 0 || (u[1]?.length ?? 0) === 0) return;
      l = Number(u[0]), c = Number(u[1]);
    } else l = Number(o), c = s.length === 2 ? n : l;
    if (!Number.isInteger(l) || !Number.isInteger(c) || l < e || c > n || l > c) return;
    for (let u = l; u <= c; u += a) i.add(u);
  }
  return i.size > 0 ? i : void 0;
}
function AMb(t) {
  const e = fKc(t).split(" ");
  if (e.length !== 5) return;
  const [n, i, r, s, o] = e;
  if (r !== "*" || s !== "*") return;
  const a = gKc(n, 0, 59),
    l = gKc(i, 0, 23),
    c = gKc(o, 0, 7);
  if (!(!a || !l || !c)) return {
    minute: a,
    hour: l,
    dayOfWeek: new Set([...c].map(u => u === 7 ? 0 : u))
  };
}
function RMb(t) {
  const e = xMb.get(t);
  if (e !== void 0) return e ?? void 0;
  let n;
  try {
    n = new Intl.DateTimeFormat("en-US", {
      timeZone: t,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short"
    });
  } catch {
    n = null;
  }
  return xMb.set(t, n), n ?? void 0;
}
function TmI(t, e) {
  const n = {};
  for (const i of e.formatToParts(new Date(t))) i.type !== "literal" && (n[i.type] = i.value);
  return {
    year: Number(n.year),
    minute: Number(n.minute),
    hour: Number(n.hour) % 24,
    month: Number(n.month),
    dayOfMonth: Number(n.day),
    dayOfWeek: wmI[n.weekday ?? ""] ?? 0
  };
}
function EmI(t, e) {
  return t.minute.has(e.minute) && t.hour.has(e.hour) && t.dayOfWeek.has(e.dayOfWeek);
}
function AYi(t) {
  return AMb(t) !== void 0;
}
function vKc(t) {
  return t.trim().length > 0 && RMb(t) !== void 0;
}
function PMb(t, e, n) {
  const i = AMb(t),
    r = RMb(n);
  if (!i || !r || !Number.isFinite(e)) return;
  let s = Math.floor(e / QXs) * QXs + QXs;
  for (let o = 0; o < kmI; o++) {
    if (EmI(i, TmI(s, r))) return s;
    s += QXs;
  }
}
function _Kc(t, e) {
  const n = t < 12 ? "AM" : "PM";
  return `${t % 12 === 0 ? 12 : t % 12}:${String(e).padStart(2, "0")} ${n}`;
}
function MMb(t) {
  const e = fKc(t);
  if (!AYi(e)) return e;
  if (e === "* * * * *") return "Every minute";
  const [n, i, r, s, o] = e.split(" ");
  if (n === "0" && i === "*" && r === "*" && s === "*" && o === "*") return "Every hour";
  const a = Number(n),
    l = Number(i),
    c = Number.isInteger(a) && Number.isInteger(l) && s === "*";
  if (c && r === "*" && o === "*") return `Every day at ${_Kc(l, a)}`;
  if (c && r === "*" && o === "1-5") return `Every weekday at ${_Kc(l, a)}`;
  if (c && r === "*" && /^[0-7]$/.test(o)) {
    const u = Number(o) === 7 ? 0 : Number(o);
    return `Every ${CmI[u]} at ${_Kc(l, a)}`;
  }
  return e;
}
E(), kt();
var DMb = 80,
  NMb = 1e4,
  NWR = 2 * 6e4,
  bKc = 10080 * 6e4,
  LWR = bKc / 6e4,
  yKc = 24,
  LMb = Qn("localScheduledTasksMainService");
wu(), er(), wr(), HD(), ao(), bs(), zx(), mI(), C$(), g1(), Hl(), ul(), E(), JR(), Ri(), Mqe(), wr(), Bh(), Dms(), IIt();
var OMb = "Cannot move a multi-repository local agent into a workspace with different repositories",
  FMb = class extends Error {
    constructor(t) {
      super(OMb), this.refusal = t, this.name = "MigrationDestinationRefusedError";
    }
  };
function SKc(t, e) {
  return {
    rootPaths: Kl(t) ? [dKt(t.uri)] : Eh(t) ? (e?.paths ?? []).map(i => dKt(i.uri)) : [],
    repos: e?.trackedGitRepos ?? []
  };
}
function BMb(t, e) {
  if (!MYt(t)) return {
    kind: "not_applicable"
  };
  const n = new Map();
  for (const a of e.repos) for (const l of PPn(a)) {
    const c = tf(l);
    n.has(c) || n.set(c, a);
  }
  const i = [...e.rootPaths, ...e.repos.map(a => a.repoPath)],
    r = a => i.some(l => dyr(l, a, !n_)),
    s = [],
    o = [];
  for (const a of t ?? []) {
    if (!a.repoUrl) continue;
    if (s.push({
      repoPath: a.repoPath,
      repoUrl: a.repoUrl
    }), r(a.repoPath)) {
      o.push(a);
      continue;
    }
    const l = n.get(tf(a.repoUrl));
    l && o.push({
      ...a,
      repoPath: l.repoPath,
      repoUrl: l.repoUrl ?? a.repoUrl
    });
  }
  return o.length === 0 ? {
    kind: "different_repositories",
    sourceRepositories: s,
    destinationPaths: e.rootPaths
  } : {
    kind: "projected",
    targets: o
  };
}
vT(), Eie(), Ss(), Yze(), jCe(), tbv(), fT(), Rs(), yR(), Clt(), glt(), Wxv(), E(), ta(), Gs();
function ImI(t, e) {
  const n = `glass-agent-migration-progress:${xi()}`,
    i = t.notify({
      id: n,
      severity: ii.Info,
      message: e,
      progress: {
        infinite: !0
      }
    }),
    r = {
      total: void 0,
      worked: 0
    };
  return {
    progress: {
      report(s) {
        xmI(i, s, r);
      }
    },
    updateMessage(s) {
      i.updateMessage(s);
    },
    complete() {
      i.progress.done(), i.close();
    },
    fail(s) {
      i.progress.done(), i.updateSeverity(ii.Error), i.updateMessage(s);
    }
  };
}
function xmI(t, e, n) {
  e.message && t.updateMessage(e.message), typeof e.total == "number" && (n.total = e.total, n.worked = 0, t.progress.total(e.total)), typeof e.increment == "number" && (n.total === void 0 && (n.total = 100, t.progress.total(100)), n.worked += e.increment, t.progress.worked(n.worked));
}
W4i(), jTe(), E(), lp(), Mu(), Xn(), Rs(), CQt(), jbe(), yR(), zd();
var UMb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  jMb = t => {
    throw TypeError(t);
  },
  AmI = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && jMb("Object expected");
      var i, r;
      n && (i = e[UMb("asyncDispose")]), i === void 0 && (i = e[UMb("dispose")], n && (r = i)), typeof i != "function" && jMb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  RmI = (t, e, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
        return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
      },
      r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = t.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
        } catch (l) {
          r(l);
        }
        if (n) throw e;
      };
    return s();
  },
  $Mb = 5e3;
async function HMb(t) {
  const {
      pluginName: e,
      pluginId: n,
      pluginsProviderService: i,
      cursorAuthenticationService: r,
      logService: s
    } = t,
    o = a => tas(a.marketplace?.name) && (a.name === e || n !== void 0 && a.id?.toString() === n);
  try {
    const a = i.pluginsCache.get(),
      l = a?.installedPlugins,
      c = new Map((l ?? []).map(_ => [_.plugin.id.toString(), _.plugin])),
      u = l?.find(_ => o(_.plugin));
    if (u !== void 0) return {
      kind: "already-installed",
      plugin: u.plugin
    };
    let d;
    try {
      const _ = await Xd(i.getEffectiveInstalledPlugins(!1), $Mb),
        b = (_ ?? []).map(S => xF(new aL(S.plugin)));
      for (const S of b) c.set(S.id.toString(), S);
      const y = b.find(S => o(S));
      if (y !== void 0) return {
        kind: "already-installed",
        plugin: y
      };
      d = _ === void 0 ? "unknown" : "missing", _ === void 0 && s.warn("[resolveCursorPublicPluginForConfirm] installed plugins read timed out; freshness is unknown:", e);
    } catch (_) {
      d = "unknown", s.warn("[resolveCursorPublicPluginForConfirm] failed to read installed plugins; freshness is unknown:", e, _);
    }
    const h = (a?.allMarketplacePlugins ?? []).find(_ => o(_));
    if (h !== void 0) return {
      kind: "not-installed",
      plugin: h,
      installationState: d
    };
    const p = await Xd(nPg({
      pluginName: e,
      cursorAuthenticationService: r
    }).then(_ => ({
      match: _
    })), $Mb);
    if (p === void 0) return s.warn("[resolveCursorPublicPluginForConfirm] marketplace lookup timed out:", e), {
      kind: "error"
    };
    if (p.match === void 0) return {
      kind: "not-found"
    };
    const f = xF(p.match),
      g = c.get(p.match.id.toString());
    return g !== void 0 ? {
      kind: "already-installed",
      plugin: g
    } : {
      kind: "not-installed",
      plugin: f,
      installationState: d
    };
  } catch (a) {
    return s.warn("[resolveCursorPublicPluginForConfirm] failed to resolve plugin for confirm tray:", e, a), {
      kind: "error"
    };
  }
}
async function WMb(t) {
  const {
    pluginName: e,
    workspaceIdentifier: n,
    workspaceCollectionService: i,
    logService: r
  } = t;
  try {
    var s = [];
    try {
      const c = AmI(s, await i.createWorkspaceReference(n, Oc.Customizations)).object.instantiationService;
      return await HMb({
        pluginName: e,
        pluginsProviderService: c.invokeFunction(u => u.get(Gx)),
        cursorAuthenticationService: c.invokeFunction(u => u.get(ts)),
        logService: r
      });
    } catch (l) {
      var o = l,
        a = !0;
    } finally {
      RmI(s, o, a);
    }
  } catch (l) {
    return r.warn("[resolveCursorPublicPluginForConfirm] failed to resolve plugin for confirm tray:", e, l), {
      kind: "error"
    };
  }
}
ZB(), zd(), QFi(), Bh(), zOn(), E(), Yi(), Sn();
var ZXs = "move_agent_to_root",
  JXs = "move_agent_to_cloned_root",
  eQs = "create_repo",
  kKc = "open_resource",
  wKc = "open_automation",
  CKc = "open_scheduled_task",
  TKc = "get_cursor_user_state",
  EKc = "cursor_dialog",
  IKc = "rename_chat",
  xKc = "show_confetti",
  AKc = "install_plugin";
function GMb(t, e) {
  return e ? st.from({
    scheme: Mt.vscodeRemote,
    authority: e,
    path: t
  }) : st.file(t);
}
function PmI(t) {
  return t?.conversationId?.trim() || void 0;
}
var RYi = sls,
  MmI = "glass_open_resource_tool_enabled",
  qMb = "glass_agent_worktree_reroot_prompt",
  zMb = "cursor_skill_enabled",
  DmI = "onboard_skill_enabled",
  VMb = "glass_install_plugin_tool_enabled";
function P8e(t, e, n, i) {
  return {
    name: t,
    description: e,
    parameters: JSON.stringify(Ge.toJSONSchema(n)),
    ...(i ? {
      _meta: {
        [gXl]: i
      }
    } : {})
  };
}
var KMb = Ge.string().min(1, "Path must be non-empty"),
  RKc = Ge.union([Ge.object({
    rootPath: KMb.describe('Absolute path to the directory that should become the agent root workspace (e.g. "/Users/name/projects/my-app")')
  }).strict(), Ge.object({
    rootPaths: Ge.array(KMb).min(1).describe("Array of absolute paths used to create/switch to a multi-root workspace.")
  }).strict()]);
function YMb(t) {
  const e = n => n.trim();
  return "rootPath" in t ? [e(t.rootPath)] : t.rootPaths.map(e);
}
function NmI(t, e) {
  const n = [...new Set([...t.sourceRepositories.map(({
      repoPath: r
    }) => r), ...e])],
    i = e[0];
  return ["Declined: this agent was not moved and its current turn continues. The agent's workspace spans repositories that are not in the requested root. Do not retry move_agent_to_root with this path.", "Agent repositories:", ...t.sourceRepositories.map(({
    repoPath: r,
    repoUrl: s
  }) => `- ${r}${s ? ` (${s})` : ""}`), e.length === 1 ? `Requested root: ${i}` : `Requested roots: ${e.join(", ")}`, `To work in ${i}, keep this agent where it is and run commands with that directory as the working directory (for example \`git -C ${i} status\`).`, `If the user asked to add that repository to this agent's workspace, call move_agent_to_root with rootPaths: [${n.map(r => JSON.stringify(r)).join(", ")}].`].join(`
`);
}
function LmI(t) {
  const e = o => {
      const a = o.trim();
      if (!(!a || a === "/" || a === "." || a === "..")) return a.replace(/[^a-zA-Z0-9._-]+/g, "-");
    },
    n = Array.from(new Set(t.map(o => e(Yu(o))).filter(o => o !== void 0)));
  if (n.length === 0) return "agent-workspace";
  const i = n.slice(0, 2).map(o => o.slice(0, 24)),
    s = n.length > 2 ? `-and-${n.length - 2}-more` : "";
  return `${i.join("-")}${s}-workspace`;
}
function XMb(t) {
  return P8e(ZXs, `Move the current agent to a new root workspace directory, updating the visible work surface and the default cwd for new terminals. ${t ? "ALWAYS call this immediately after creating or selecting a worktree that you intend to make changes in, before making any changes. Also use this whenever the conversation should continue from a different workspace root." : "Use this after creating a worktree or whenever the conversation should continue from a different workspace root."} If the destination was just produced by \`cursorfs-clone\` (under \`~/.cursor/cursorfs-clone/...\`), use \`move_agent_to_cloned_root\` instead \u2014 this generic tool runs \`git fetch origin <branch>\` against the destination and will fail with "Remote branch not found on origin" on local-only branches.`, RKc, {
    loading: "Switching workspace root",
    success: "Switched workspace root",
    error: "Couldn't switch workspace root"
  });
}
var OmI = XMb(!1),
  FmI = XMb(!0),
  BmI = P8e(JXs, "Move the current agent to a root workspace directory that is a verbatim clone of the current workspace (for example produced by `cursorfs-clone`) and is already on the agent's recorded branch. Skips the migration-path `git fetch` and ff-merge that `move_agent_to_root` performs. Use ONLY when you already know the target is a sibling clone of the current workspace on the same branch; otherwise use `move_agent_to_root`.", RKc, {
    loading: "Switching to cloned workspace",
    success: "Switched to cloned workspace",
    error: "Couldn't switch to cloned workspace"
  }),
  UmI = "Creates the folder and runs `git init` outside the sandbox. Use this instead of shell `git init`, which the sandbox blocks. Ask the user where the repo should go if they did not say.";
function jmI(t, e) {
  switch (e.kind) {
    case "moved":
      return `Created repository at ${t} and moved the agent root to it.`;
    case "created":
      return `Created repository at ${t}.`;
    case "suggest-move":
      return `Created repository at ${t}. If the user will work in the new repo, call move_agent_to_root with rootPath ${JSON.stringify(t)}.`;
    default:
      return e;
  }
}
function $mI(t, e) {
  return t?.kind === "moved" ? {
    kind: "moved"
  } : t?.kind === "blocked" && t.reason === "subagent" || !t && e.callerIsSubagent ? {
    kind: "created"
  } : {
    kind: "suggest-move"
  };
}
var HmI = P8e(eQs, UmI, Ge.object({
    path: Ge.string().describe('Absolute path where the new repository should be created (e.g. "/Users/name/code/my-new-app")')
  }), {
    loading: "Creating repository",
    success: "Created repository",
    error: "Couldn't create repository"
  }),
  QMb = Ge.object({
    uri: Ge.string().min(1).describe("URI to open in Glass or through the default opener (e.g. file:///path/to/file.ts#L10, vscode-terminal:/workspaceId/3, output:channel-id, https://example.com)")
  }).strict(),
  WmI = P8e(kKc, "Open a resource by URI: files in the Glass editor panel (with line/column from URI fragment when applicable), terminals, output channels, or http(s) URLs through the default workbench opener. File URIs must be in the agent workspace or under the user ~/.cursor directory. Command and product-protocol URI schemes are not supported.", QMb, {
    loading: "Opening resource",
    success: "Opened resource",
    error: "Couldn't open resource"
  }),
  ZMb = Ge.object({
    automationId: Ge.string().min(1).max(512).describe("Optional existing automation id to open in the Automations UI.").optional(),
    view: Ge.enum(["edit", "view", "runs"]).describe("Which existing automation view to open. Defaults to edit. Requires automationId.").optional(),
    templateId: Ge.string().min(1).max(512).describe("Optional automation template id to preselect in the new automation form.").optional(),
    prefillWorkflowData: Ge.record(Ge.string(), Ge.unknown()).describe("Optional workflow data JSON object used to prefill the new automation form. The payload is sent only to the active Glass view and is not put in a URL or browser storage.").optional()
  }).refine(t => t.automationId !== void 0 || t.view === void 0, {
    message: "view requires automationId",
    path: ["view"]
  }).refine(t => t.automationId === void 0 || t.templateId === void 0, {
    message: "automationId cannot be combined with templateId",
    path: ["templateId"]
  }).refine(t => t.automationId === void 0 || t.prefillWorkflowData === void 0, {
    message: "automationId cannot be combined with prefillWorkflowData",
    path: ["prefillWorkflowData"]
  }).strict(),
  GmI = P8e(wKc, "Open the Glass Automations UI, optionally opening an existing automation by automationId or starting a new automation from a templateId and/or structured prefillWorkflowData. Use this instead of opening cursor.com automation URLs or putting raw prefill data in cursor:// URLs. Calls with prefillWorkflowData require tool approval before the data is trusted by the form, and prefill data is sent only to the active Glass view.", ZMb, {
    loading: "Opening automation",
    success: "Opened automation",
    error: "Couldn't open automation"
  }),
  JMb = Ge.object({
    name: Ge.string().min(1).max(DMb).describe("Short name for the local scheduled task."),
    prompt: Ge.string().min(1).max(NMb).describe("Standalone instructions for each scheduled run."),
    schedule: Ge.string().min(1).max(256).describe('Five-field cron schedule, such as "0 9 * * 1-5".'),
    timeZone: Ge.string().min(1).max(128).describe("Optional IANA time zone. Defaults to the user's local time zone.").optional()
  }).strict(),
  qmI = P8e(CKc, "Open the Local Tasks editor in Cursor's Agent Window with a reviewed task draft. This only prefills the form; the user must press Create Task before anything is saved.", JMb, {
    loading: "Opening local task",
    success: "Opened local task",
    error: "Couldn't open local task"
  }),
  eDb = Ge.object({
    pluginName: Ge.string().min(1).max(256).describe("Marketplace plugin to install. Prefer the kebab-case slug when known; display names also resolve.")
  }).strict(),
  zmI = P8e(AKc, "Ask the user to install a first-party Cursor marketplace plugin. Prefer the kebab-case slug when known; display names also resolve. Opens the install confirm tray and BLOCKS until the user confirms or cancels, so call it only when the plugin is actually needed to continue. Unknown or ambiguous names fail without showing anything. Never claim a plugin was installed unless this tool reports it.", eDb, {
    loading: "Installing plugin",
    success: "Installed plugin",
    error: "Plugin not installed"
  }),
  VmI = 300 * 1e3,
  KmI = 120 * 1e3,
  YmI = 200,
  XmI = 1500,
  QmI = 15e3,
  ZmI = 5e3,
  JmI = 1e4,
  efI = 2e4;
async function tfI(t) {
  const e = t.pollIntervalMs ?? YmI,
    n = t.decisionTimeoutMs ?? VmI,
    i = t.installTimeoutMs ?? KmI,
    r = Date.now();
  let s;
  for (;;) {
    if (!t.isConfirmTrayOpen()) return "closed";
    const o = Date.now();
    if (s === void 0 && t.hasInstallLanded() && (s = o), s === void 0) {
      if (o - r >= n) return "decision-timeout";
    } else if (o - s >= i) return "install-timeout";
    await pd(e);
  }
}
function nfI(t, e) {
  return t.pluginsCache.get()?.installedPlugins?.some(i => String(i.plugin.id) === e) === !0;
}
async function ifI(t) {
  const e = t.didRefreshInstalled ? "declined" : "unknown",
    n = Date.now() + (t.timeoutMs ?? (t.didRefreshInstalled ? XmI : QmI));
  for (;;) {
    if (await t.isInstalled()) return "installed";
    const i = n - Date.now();
    if (i <= 0) return e;
    if (!(await t.awaitInstalledChange(i))) return (await t.isInstalled()) ? "installed" : e;
  }
}
var tDb = Ge.object({}).strict(),
  rfI = P8e(TKc, "Fetch a bounded JSON snapshot of the current Cursor user state for Cursor-specific workflows.", tDb, {
    loading: "Reading Cursor state",
    success: "Read Cursor state",
    error: "Couldn't read Cursor state"
  }),
  nDb = Ge.string().min(1, "Rule id must be non-empty").describe("The personal rule id returned by a previous list or add operation."),
  iDb = Ge.string().max(200, "Title must be at most 200 characters").describe("Optional short title for the personal rule."),
  rDb = Ge.string().max(2e4, "Rule content must be at most 20000 characters").describe("The personal rule content to store."),
  tQs = Ge.literal("user").describe('The rule scope to operate on. Only "user" is currently supported.'),
  sDb = Ge.discriminatedUnion("action", [Ge.object({
    item: Ge.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: tQs,
    action: Ge.literal("list").describe("List the personal rules shown in Cursor Settings.")
  }).strict(), Ge.object({
    item: Ge.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: tQs,
    action: Ge.literal("add").describe("Add a new personal rule."),
    title: iDb.optional(),
    content: rDb
  }).strict(), Ge.object({
    item: Ge.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: tQs,
    action: Ge.literal("update").describe("Update an existing personal rule."),
    id: nDb,
    title: iDb.optional(),
    content: rDb
  }).strict(), Ge.object({
    item: Ge.literal("rule").describe('The Cursor item type to operate on. Only "rule" is currently supported.'),
    scope: tQs,
    action: Ge.literal("remove").describe("Remove an existing personal rule."),
    id: nDb
  }).strict()]),
  sfI = P8e(EKc, 'Run Cursor-specific actions. Currently supports user rule operations with item="rule", scope="user", and action="list", "add", "update", or "remove". Rule add/update accept content and optional title; update/remove accept id. Use this after asking the user what should be remembered, and list first to avoid duplicates.', sDb, {
    loading: "Updating Cursor preferences",
    success: "Updated Cursor preferences",
    error: "Couldn't update Cursor preferences"
  }),
  oDb = Ge.object({
    title: Ge.string().min(1, "Title must be non-empty").max(200, "Title must be at most 200 characters").describe("New title for the current chat conversation.")
  }).strict(),
  ofI = P8e(IKc, "Rename the current chat conversation tab title. Only call this when the user explicitly asks to rename the chat; never rename proactively. Fails when the calling conversation cannot be identified.", oDb, {
    loading: "Renaming chat",
    success: "Renamed chat",
    error: "Couldn't rename chat"
  }),
  aDb = 200,
  lDb = 100,
  cDb = Ge.object({
    message: Ge.string().max(aDb, `message must be at most ${aDb} characters`).describe("Optional short toast message shown with the confetti. Omit for confetti only.").optional(),
    from: Ge.string().max(lDb, `from must be at most ${lDb} characters`).describe(`Optional attribution label shown under the toast as "From {from}". Defaults to the calling agent's name when available.`).optional()
  }).strict(),
  afI = /\[([^\]]+)\]\(((?:https?:\/\/|command:|file:)[^)\s]+)(?: (["'])(.+?)(\3))?\)/gi;
function uDb(t) {
  return t.replace(afI, "$1").trim();
}
var lfI = P8e(xKc, "Celebrate a meaningful user or agent accomplishment by displaying a shower of confetti in Cursor. Optionally pass message to show a toast with the celebration text, and from to attribute it (defaults to the calling agent's name).", cDb, {
    loading: "Loading confetti cannon",
    success: "Fired confetti cannon",
    error: "Couldn't fire confetti cannon"
  }),
  cfI = new Set(["authId", "email", "firstName", "id", "lastName", "name", "teamName", "workosId"]);
function PKc(t) {
  if (Array.isArray(t)) return t.map(n => PKc(n));
  if (t === null || typeof t != "object") return t;
  const e = {};
  for (const [n, i] of Object.entries(t)) cfI.has(n) || (e[n] = PKc(i));
  return e;
}
function u0(t, e) {
  return {
    content: [{
      type: "text",
      text: t
    }],
    ...(e?.isError ? {
      isError: !0
    } : {})
  };
}
function nQs(t) {
  return u0(JSON.stringify(t, null, 2));
}
function PYi(t) {
  return t.issues.map(e => e.message).join(", ");
}
function dDb(t, e) {
  const n = t?.trim();
  return n || e;
}
function ufI(t) {
  return {
    id: t.id,
    title: t.title,
    content: t.knowledge,
    createdAt: t.createdAt,
    isGenerated: t.isGenerated
  };
}
function dfI(t) {
  return t.filter(e => !e.isGenerated).slice(0, 100).map(ufI);
}
function hDb(t) {
  const e = t.content.trim();
  return e || void 0;
}
function pDb(t) {
  const e = t.trim();
  return e || void 0;
}
async function hfI(t, e, n) {
  const i = sDb.safeParse(t);
  if (!i.success) return u0(`Error: ${PYi(i.error)}`);
  if (n?.isLegacyPrivacyMode === !0 && i.data.action !== "list") return u0("Error: Rule changes via cursor_dialog are disabled in Privacy Mode (Legacy)");
  switch (i.data.action) {
    case "list":
      {
        await e.refresh(!1);
        const r = dfI(e.items);
        return nQs({
          rules: r,
          total: r.length
        });
      }
    case "add":
      {
        const r = hDb(i.data);
        if (!r) return u0("Error: Rule content must be non-empty");
        const s = dDb(i.data.title, "User Rule"),
          o = await e.addItem(s, r);
        return nQs({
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
        const r = pDb(i.data.id);
        if (!r) return u0("Error: Rule id must be non-empty");
        const s = hDb(i.data);
        if (!s) return u0("Error: Rule content must be non-empty");
        const o = dDb(i.data.title, "User Rule");
        return await e.updateItem(r, o, s), nQs({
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
        const r = pDb(i.data.id);
        return r ? (await e.removeItem(r), nQs({
          success: !0,
          item: "rule",
          scope: "user",
          action: "remove",
          id: r
        })) : u0("Error: Rule id must be non-empty");
      }
  }
}
function pfI(t) {
  const n = [t.isWorktreeRerootPromptEnabled ? FmI : OmI, BmI, HmI, ofI];
  return t.isCursorUserStateToolEnabled && n.push(rfI), t.isCursorDialogToolEnabled && n.push(sfI), t.isOpenResourceToolEnabled && n.push(WmI), t.isOpenAutomationToolEnabled && n.push(GmI), t.isOpenScheduledTaskToolEnabled && n.push(qmI), t.isConfettiToolEnabled && n.push(lfI), t.isInstallPluginToolEnabled && n.push(zmI), n;
}
function mfI(t, e) {
  const n = uDb(t.message ?? "") || void 0,
    i = uDb(t.from?.trim() || e?.trim() || "") || void 0;
  return {
    message: n,
    from: i
  };
}
function ffI(t, e) {
  if (!e.isEnabled) return u0("Error: show_confetti is not enabled", {
    isError: !0
  });
  const n = cDb.safeParse(t);
  if (!n.success) return u0(`Error: ${PYi(n.error)}`);
  const i = mfI(n.data, e.defaultFrom);
  return e.showConfetti(i), i.message ? u0(i.from ? `Confetti displayed with message "${i.message}" from ${i.from}` : `Confetti displayed with message "${i.message}"`) : u0("Confetti displayed");
}
function gfI(t) {
  return t.isCursorSkillEnabled || t.isOnboardSkillEnabled;
}
function vfI(t) {
  return t.localAutomationsEnabled;
}
function _fI(t) {
  switch (t) {
    case ZXs:
    case JXs:
    case eQs:
    case kKc:
    case TKc:
    case IKc:
    case xKc:
    case AKc:
      return !0;
    case wKc:
    case CKc:
    case EKc:
      return !1;
    default:
      return !1;
  }
}
function bfI(t) {
  const e = t.automationId?.trim();
  if (t.automationId !== void 0 && !e) return {
    error: "automationId must be non-empty"
  };
  if (e !== void 0) {
    const r = t.view ?? "edit";
    return r === "runs" ? {
      value: {
        view: {
          kind: "automation-runs",
          automationId: e
        },
        recordNavigation: !0
      }
    } : {
      value: {
        view: {
          kind: r,
          automationId: e
        },
        recordNavigation: !0
      }
    };
  }
  const n = t.templateId?.trim();
  if (t.templateId !== void 0 && !n) return {
    error: "templateId must be non-empty"
  };
  let i;
  if (t.prefillWorkflowData !== void 0) {
    const r = Hxv(t.prefillWorkflowData);
    if ("error" in r) return r;
    const s = Wbf(JSON.parse(r.value));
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
function yfI(t, e, n) {
  const i = t.name.trim();
  if (!i) return {
    error: "name must be non-empty"
  };
  const r = t.prompt.trim();
  if (!r) return {
    error: "prompt must be non-empty"
  };
  const s = fKc(t.schedule);
  if (!AYi(s)) return {
    error: "schedule must be a valid five-field cron expression"
  };
  const o = t.timeZone?.trim();
  if (o !== void 0 && !vKc(o)) return {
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
    l = Kl(e) && e.uri.scheme === Mt.file && Yu(e.uri.path) !== ".cursor" ? {
      ...a,
      workspaceId: e.id,
      workspaceUri: e.uri.toString(),
      workspaceLabel: Yu(e.uri.path)
    } : a;
  return {
    value: {
      requestId: n,
      prefill: l
    }
  };
}
function SfI(t, e) {
  return o9(t) === o9(e);
}
function kfI(t, e, n) {
  const i = e.getAgentHeader(t)?.environment.value;
  if (i) return N0(n, i);
}
function wfI(t, e, n) {
  const i = e ? n.getAgentHeader(e) : void 0;
  return i !== void 0 && [ZXs, JXs, eQs].includes(t) && jf(i);
}