I(), Fo(), Ui(), Qt(), di(), VNe();
import { useMemo as FUm } from "./react-runtime/react/esm-index-production.js";
I(), nt();
var I$k = Zu("glassPendingIntentService");
YG(), N_(), nne(), NC(), I(), ut();
async function x$k(e, t) {
  const n = await e.input({
    title: k(12349, null),
    placeHolder: k(12350, null),
    prompt: k(12351, null),
    validateInput: async r => r ? /^[a-z0-9-]+$/.test(r) ? (await t.getCommand(`${r}.md`)) ? k(12354, null) : null : k(12353, null) : k(12352, null)
  });
  if (!n) return;
  const i = `# ${n}

Write your command content here.

This command will be available in chat with /${n}
`;
  await t.createCommand(n, i, !1), await t.openCommand(`${n}.md`);
}
async function A$k(e, t) {
  const n = await e.input({
    title: k(12355, null),
    placeHolder: k(12356, null),
    prompt: k(12357, null),
    validateInput: async r => r ? /^[a-z0-9-]+$/.test(r) ? t.getRule(`${r}.mdc`) ? k(12360, null) : null : k(12359, null) : k(12358, null)
  });
  if (!n) return;
  const i = await t.createRule(n, "", !1, {});
  await t.openRule(i.fsPath);
}
I(), di();
function R$k(e, t) {
  const n = t.skillFilename ?? `${t.skillId}/SKILL.md`,
    i = {
      id: `skill-${n}`,
      name: t.skillId,
      description: void 0,
      content: "",
      type: "skill"
    };
  t.targetWorkspace !== void 0 ? e.commandBridgeService.emit({
    type: "newAgentWithWorkspaceTargetRequested",
    payload: {
      workspaceIdentifier: t.targetWorkspace
    }
  }) : (e.commandBridgeService.emit({
    type: "setPendingWorkspaceTargetRequested",
    payload: {
      workspaceIdentifier: p$
    }
  }), e.commandBridgeService.emit({
    type: "newAgentRequested"
  }));
  const r = e.agentRepositoryService.getEmptyStateDraft();
  e.composerContextService.resetContext(r.composerDataHandle), e.composerContextService.addContext({
    composerHandle: r.composerDataHandle,
    contextType: "cursorRules",
    value: {
      filename: n
    }
  }), e.pendingIntentService.setPendingSlashCommand({
    command: i,
    trailingText: t.initialPrompt
  });
}
oae(), I(), I();
var M$k = /^[a-z0-9][a-z0-9-]*$/;
function BUm(e) {
  return M$k.test(e);
}
var D$k = /^[A-Za-z0-9@._~:/?=+\\][A-Za-z0-9@._~:/#?=+\\-]*$/,
  P$k = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
  L$k = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
  N$k = new Set(["skills.sh", "www.skills.sh"]),
  O$k = new Set(["add", "install", "a", "i"]),
  UUm = "Enter a lowercase name with hyphens, or paste an npx skills add command or skills.sh link",
  F$k = "Source must be owner/repo, a Git URL, or a skills.sh link",
  B$k = "Relative paths can't be installed from here. Use an absolute path, or run the command in a terminal.";
function ZFe(e) {
  return {
    kind: "invalid",
    message: e
  };
}
function hDt(e, t = []) {
  return {
    kind: "source",
    source: e,
    skills: t
  };
}
function $Um(e) {
  return e === "skills" || e !== void 0 && e.startsWith("skills@");
}
function HUm(e) {
  const t = e.trim();
  if (t.length === 0) return {
    kind: "empty"
  };
  if (BUm(t)) return {
    kind: "name",
    name: t
  };
  const n = G$k(t);
  return n[0] === "npx" || $Um(n[0]) ? U$k(n) : GUm(jUm(t), [], {
    unrecognizedMessage: UUm
  });
}
function WUm(e) {
  return `${e.skills.length === 0 ? "skills" : e.skills.join(", ")} from ${e.source}`;
}
function U$k(e) {
  let t = 0;
  const n = () => {
    for (; e[t] === "-y" || e[t] === "--yes";) t++;
  };
  e[t] === "npx" && (t++, n());
  const i = e[t++];
  if (!$Um(i)) return ZFe(UUm);
  const r = i === "skills" ? void 0 : i.slice(7);
  if (n(), !O$k.has(e[t] ?? "")) return ZFe('Only "skills add" commands can be installed from here');
  t++;
  let s;
  const o = [];
  let a = !1;
  const c = () => {
      const u = [];
      for (; t < e.length && !e[t].startsWith("-");) u.push(e[t++]);
      return u;
    },
    l = u => {
      for (const h of u) h === "*" ? a = !0 : o.push(h);
    };
  for (; t < e.length;) {
    const u = e[t++];
    if (u === "--skill" || u === "-s") l(c());else if (u.startsWith("--skill=")) l([u.slice(8)]);else if (u === "--agent" || u === "-a" || u === "--subagent") c();else if (u === "--metadata") t++;else if (!u.startsWith("-")) {
      if (s !== void 0) return ZFe("Paste one source at a time");
      s = u;
    }
  }
  return s === void 0 ? ZFe('Add a source after "skills add", like owner/repo') : GUm(jUm(s), o, {
    unrecognizedMessage: F$k,
    installAllSkills: a,
    version: r
  });
}
function GUm(e, t, n) {
  const {
    unrecognizedMessage: i,
    installAllSkills: r,
    version: s
  } = n;
  switch (e.kind) {
    case "unrecognized":
      return ZFe(i);
    case "invalid":
      return e;
    case "source":
      {
        if (!D$k.test(e.source)) return ZFe("Source contains unsupported characters");
        const o = r === !0 ? [] : [...new Set([...e.skills, ...t])];
        return o.some(a => !P$k.test(a)) ? ZFe("Skill names can only use letters, numbers, dots, hyphens, and underscores") : s !== void 0 && !L$k.test(s) ? ZFe("Use an exact skills version or tag, like skills@1.0.0") : {
          kind: "install",
          install: {
            source: e.source,
            skills: o,
            ...(s !== void 0 ? {
              version: s
            } : {})
          }
        };
      }
  }
}
function jUm(e) {
  return /^https?:\/\//i.test(e) ? H$k(e) : /^[a-z][a-z0-9+.-]*:\/\//i.test(e) || e.startsWith("git@") || $$k(e) ? hDt(e) : e.startsWith(".") || e.startsWith("~") || e.includes("\\") ? ZFe(B$k) : e.includes("/") ? W$k(e) : {
    kind: "unrecognized"
  };
}
function $$k(e) {
  return e.startsWith("/") || e.startsWith("\\\\") || /^[A-Za-z]:/.test(e);
}
function H$k(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return {
      kind: "unrecognized"
    };
  }
  if (!N$k.has(t.hostname.toLowerCase())) return hDt(e);
  const n = t.pathname.split("/").filter(i => i.length > 0);
  return n.length === 2 ? hDt(`${n[0]}/${n[1]}`) : n.length === 3 ? hDt(`${n[0]}/${n[1]}`, [n[2]]) : ZFe("Use a skills.sh link like https://skills.sh/owner/repo/skill-name");
}
function W$k(e) {
  const t = e.replace(/\/+$/, ""),
    n = t.split("/");
  return n.length < 2 || n.some(i => i.length === 0) ? {
    kind: "unrecognized"
  } : n.length === 3 && !n[0].includes(".") ? hDt(`${n[0]}/${n[1]}`, [n[2]]) : hDt(t);
}
function G$k(e) {
  const t = [];
  let n = "",
    i = !1,
    r;
  for (const s of e) r !== void 0 ? s === r ? r = void 0 : n += s : s === '"' || s === "'" ? (r = s, i = !0) : /\s/.test(s) ? i && (t.push(n), n = "", i = !1) : (n += s, i = !0);
  return i && t.push(n), t;
}
var j$k = "cursor.installSkills.runSkillsCliAdd";
async function V$k(e, t) {
  const {
      analyticsService: n,
      commandService: i,
      cursorRulesService: r,
      logService: s,
      notificationService: o,
      progressService: a
    } = e,
    c = WUm(t);
  let l;
  try {
    l = await a.withProgress({
      location: 15,
      title: `Installing ${c}...`
    }, async () => {
      const u = await i.executeCommand(j$k, {
        source: t.source,
        skills: [...t.skills],
        ...(t.version !== void 0 ? {
          version: t.version
        } : {})
      });
      if (u === void 0) throw new Error("The skills CLI command is not available yet. Try again in a moment.");
      return u;
    });
  } catch (u) {
    l = {
      ok: !1,
      errorMessage: u instanceof Error ? u.message : String(u)
    };
  }
  if (n.trackEvent("skill.cli_install", {
    outcome: l.ok ? "success" : l.unsupportedPlatform === !0 ? "unsupported" : "error"
  }), !l.ok) {
    s.error(`[CustomizeEditor] skills CLI install failed: ${l.errorMessage}`), o.error(`Could not install ${c}: ${l.errorMessage}`);
    return;
  }
  try {
    await r.refresh();
  } catch (u) {
    s.error("[CustomizeEditor] Failed to refresh skills after install", u instanceof Error ? u.message : String(u));
  }
  o.info(q$k(t, l.installedSkills));
}
function q$k(e, t) {
  return t.length === 0 ? `Installed ${WUm(e)}` : t.length === 1 ? `Installed skill ${t[0]}` : `Installed ${t.length} skills: ${t.join(", ")}`;
}
I(), Sc(), Ui(), Qt(), sd();
var XJn = (e, t) => ({
  dir: e.homeSkillsDir,
  target: "home",
  reason: t
});
async function z$k(e) {
  try {
    if (e.readMigrationStatus() === "MIGRATION_RUNNING") return XJn(e, "migration-in-progress");
    const t = (await e.readAgentStoreSkillsDirs())[0];
    return t === void 0 ? XJn(e, "no-store-mounted") : (await e.readSyncEnabled()) ? (await e.directoryExists(t)) ? {
      dir: t,
      target: "store",
      reason: "store"
    } : XJn(e, "store-dir-missing") : XJn(e, "sync-disabled");
  } catch (t) {
    return e.log(`Could not resolve the skill creation root, so new skills go to the home directory: ${t instanceof Error ? t.message : String(t)}`), XJn(e, "read-failed");
  }
}
function K$k(e, t) {
  const {
    userAgentStoreSkillsSyncSettingsService: n,
    commandService: i,
    fileService: r,
    logService: s,
    pathService: o,
    storageService: a,
    workbenchEnvironmentService: c
  } = e;
  return {
    homeSkillsDir: t,
    readMigrationStatus: () => lNk(ph(a, "userAgentStoreSkillsMigration")),
    readAgentStoreSkillsDirs: async () => ((await i.executeCommand(gEi)) ?? []).map(u => rN(Ae.file(u), c.remoteAuthority, o.defaultUriScheme)),
    readSyncEnabled: async () => {
      const l = await n.ensureLoaded();
      return l.status === "resolved" && l.setting.enabled;
    },
    directoryExists: l => r.exists(l),
    log: l => s.trace(`[SkillCreationRoot] ${l}`)
  };
}
I(), Fo(), Ui(), Qt();
var Y$k = "Installing skills from a command is disabled by your team admin";
async function l2a(e, t, n) {
  const i = t.trim();
  if (i.length === 0) return `${n.label} name cannot be empty`;
  if (!BUm(i)) return "Use lowercase letters, numbers, and hyphens (must start with a letter or number)";
  for (const r of n.pathsToCheck(i)) if (await e.fileService.exists(r)) return `A ${n.noun} with this name already exists`;
  return null;
}
async function VUm(e, t) {
  const i = (await e.quickInputService.input({
    title: `New User ${t.label}`,
    placeHolder: `e.g., my-custom-${t.noun}`,
    prompt: `Enter a name for the new ${t.noun}`,
    validateInput: r => l2a(e, r, t)
  }))?.trim();
  return i === void 0 || i.length === 0 ? void 0 : i;
}
async function X$k(e, t) {
  const n = {
    noun: "skill",
    label: "Skill",
    pathsToCheck: t
  };
  if (e.skillsCliInstall === "hidden") {
    const o = await VUm(e, n);
    return o === void 0 ? void 0 : {
      kind: "name",
      name: o
    };
  }
  const i = e.skillsCliInstall === "enabled",
    r = await e.quickInputService.input({
      title: "New User Skill",
      placeHolder: i ? "e.g., my-custom-skill or npx skills add owner/repo" : "e.g., my-custom-skill",
      prompt: i ? "Enter a name, or paste an install command from skills.sh" : "Enter a name for the new skill",
      validateInput: async o => {
        const a = HUm(o);
        switch (a.kind) {
          case "empty":
          case "name":
            return l2a(e, o, n);
          case "install":
            return i ? null : Y$k;
          case "invalid":
            return i ? a.message : l2a(e, o, n);
          default:
            return a;
        }
      }
    }),
    s = HUm(r ?? "");
  return s.kind === "install" ? i ? s : void 0 : s.kind === "name" ? s : void 0;
}
async function Z$k(e) {
  const t = Ae.joinPath(e.userHome, ".cursor", "skills"),
    n = await e.resolveSkillRoot(t),
    r = await X$k(e, l => [Ae.joinPath(n.dir, l), ...(xc(n.dir, t) ? [] : [Ae.joinPath(t, l)])]);
  if (r === void 0) return;
  if (r.kind === "install") {
    await e.installFromCli(r.install);
    return;
  }
  const {
      name: s
    } = r,
    o = Ae.joinPath(n.dir, s);
  await e.fileService.createFolder(o);
  const a = Ae.joinPath(o, "SKILL.md"),
    c = `---
name: ${s}
description: Describe when Agent should use this skill.
---

# ${s}

Describe the workflow and knowledge this skill provides.
`;
  await e.fileService.writeFile(a, Ai.fromString(c)), e.analyticsService.trackEvent("skill.created", {
    destination: n.target,
    reason: n.reason
  }), await e.openFile(a);
}
async function Q$k(e) {
  const t = Ae.joinPath(e.userHome, ".cursor", "agents"),
    n = await VUm(e, {
      noun: "subagent",
      label: "Subagent",
      pathsToCheck: s => [Ae.joinPath(t, `${s}.md`)]
    });
  if (n === void 0) return;
  (await e.fileService.exists(t)) || (await e.fileService.createFolder(t));
  const i = Ae.joinPath(t, `${n}.md`),
    r = `---
name: ${n}
description: Describe when Agent should delegate to this subagent.
---

You are a specialized subagent. Describe its role and how it should respond.
`;
  await e.fileService.writeFile(i, Ai.fromString(r));
  try {
    await e.subagentsService.refresh();
  } catch (s) {
    e.logError("[CustomizeEditor] Failed to refresh subagents after create", s);
  }
  await e.openFile(i);
}
Yw();
var u2a = "kb-user-rule:",
  J$k = e => `${u2a}${e}`,
  qUm = e => e.startsWith(u2a) ? e.slice(u2a.length) : void 0;
function eHk(e) {
  const {
      services: t,
      isGlass: n,
      manageProjects: i,
      openAccountMcpAdd: r
    } = e,
    s = i.length === 1 ? i[0] : void 0,
    o = FUm(() => new Map(i.map(de => [de.id, de])), [i]),
    {
      adminSettingsService: a,
      analyticsService: c,
      commandService: l,
      composerExtensibilityService: u,
      cursorAuthenticationService: h,
      cursorRulesService: p,
      editorService: g,
      experimentService: f,
      fileService: v,
      instantiationService: b,
      knowledgeBaseService: y,
      logService: w,
      mcpService: E,
      notificationService: x,
      pathService: A,
      prettyDialogService: M,
      progressService: D,
      quickInputService: L,
      subagentsService: O,
      workspaceCollectionService: F,
      workspaceContextService: H
    } = t,
    B = Rl((de, pe, fe) => {
      c.trackEvent("primitive.manage_action", {
        location: "customize",
        primitiveKind: de,
        action: pe,
        ...(fe !== void 0 ? {
          scope: fe
        } : {})
      });
    }),
    G = Rl(async (de, pe) => {
      const fe = pe ?? s,
        me = H.getWorkspace().id;
      if (!n || fe === void 0 || fe.workspaceIdentifier.id === me) {
        await de(b);
        return;
      }
      const Ce = await F.createWorkspaceReference(fe.workspaceIdentifier, P1.Customizations);
      try {
        await de(Ce.object.instantiationService);
      } finally {
        Ce.dispose();
      }
    }),
    j = (de, pe) => {
      w.error(`[CustomizeEditor] New ${de} failed`, pe instanceof Error ? pe.message : String(pe)), x.error(`Could not create ${de}.`);
    },
    q = (de, pe) => {
      G(async fe => {
        if (fe.invokeFunction(Ce => Ce.get(ei)).getWorkspace().folders.length === 0) {
          x.error(`Cannot create project ${de}s without a workspace. Please open a folder first.`);
          return;
        }
        await pe(fe);
      }).catch(fe => j(de, fe));
    },
    z = async de => {
      if (n) {
        await l.executeCommand(gEe, {
          uri: de.toJSON()
        });
        return;
      }
      await g.openEditor({
        resource: de,
        options: {
          pinned: !0
        }
      });
    },
    Y = async de => {
      if (await v.exists(de)) return;
      const pe = fl(de);
      (await v.exists(pe)) || (await v.createFolder(pe));
      try {
        await v.createFile(de, Ai.fromString(JSON.stringify({
          mcpServers: {}
        }, null, 2)), {
          overwrite: !1
        });
      } catch (fe) {
        if (!(await v.exists(de))) throw fe;
      }
    },
    Z = async de => {
      if (de.length === 0) return;
      if (de.length === 1) return de[0];
      const pe = de.map(me => ({
        label: me.name,
        folder: me
      }));
      return (await L.pick(pe, {
        placeHolder: "Select workspace folder for MCP configuration"
      }))?.folder;
    },
    X = de => de?.workspaceId !== void 0 ? o.get(de.workspaceId) : s,
    K = "Cannot create workspace MCPs without a workspace. Please open a folder first.",
    Q = (de, pe) => {
      c.trackEvent("mcp.settings.new_server.click", {
        location: "customize"
      }), (async () => {
        if (de === "project") {
          const me = X(pe);
          if (pe?.workspaceId !== void 0 && me === void 0) {
            x.error(K);
            return;
          }
          await G(async Ce => {
            const ke = Ce.invokeFunction(Ke => Ke.get(ei)).getWorkspace().folders;
            if (ke.length === 0) {
              x.error(K);
              return;
            }
            const Re = await Z(ke);
            if (Re === void 0) return;
            const Ne = Ae.joinPath(Re.uri, ".cursor", "mcp.json");
            await Y(Ne), await z(Ne);
          }, me);
          return;
        }
        const fe = await E.getConfigFileUri();
        await Y(fe), await z(fe);
      })().catch(fe => j("MCP", fe));
    },
    te = () => {
      if (!h.hasResolvedTeamMembership()) return "hidden";
      const de = !h.getTeamId() || a.getAllowSkillsCliInstallsForCurrentIdentity() === !0;
      return f.checkFeatureGate("skills_cli_install", {
        disableExposureLog: !de
      }) ? de ? "enabled" : "admin-disabled" : "hidden";
    },
    ee = async de => ({
      userHome: await A.userHome({
        preferLocal: !0
      }),
      resolveSkillRoot: pe => z$k(K$k(t, pe)),
      analyticsService: c,
      fileService: v,
      quickInputService: L,
      subagentsService: O,
      openFile: z,
      installFromCli: pe => V$k({
        analyticsService: c,
        commandService: l,
        cursorRulesService: p,
        logService: w,
        notificationService: x,
        progressService: D
      }, pe),
      skillsCliInstall: de === "skill" ? te() : "hidden",
      logError: (pe, fe) => w.error(pe, fe instanceof Error ? fe.message : String(fe))
    }),
    ne = Rl((de, pe, fe) => {
      if (B(de, "create", pe), de === "mcp" && pe === "dashboard") {
        c.trackEvent("mcp.settings.new_server.click", {
          location: "customize"
        }), r();
        return;
      }
      if (de === "mcp") {
        Q(pe, fe);
        return;
      }
      if (de === "rule" && pe === "user") {
        (async () => {
          const ye = await L.input({
            title: "New User Rule",
            placeHolder: "Style request, response language, tone...",
            prompt: "User Rules apply to all of your chats"
          });
          ye === void 0 || ye.trim().length === 0 || (await y.addItem("", ye.trim()));
        })().catch(ye => j("rule", ye));
        return;
      }
      if (de === "command" && pe === "user") {
        l.executeCommand("workbench.action.newUserCursorCommand").then(void 0, ye => j("command", ye));
        return;
      }
      if (de === "rule") {
        q("rule", async ye => {
          const ke = ye.invokeFunction(Re => Re.get(BR));
          await A$k(L, ke);
        });
        return;
      }
      if (de === "command") {
        if (!n) {
          l.executeCommand("workbench.action.newProjectCursorCommand").then(void 0, ye => j("command", ye));
          return;
        }
        q("command", async ye => {
          const ke = ye.invokeFunction(Re => Re.get(FZ));
          await x$k(L, ke);
        });
        return;
      }
      if ((de === "skill" || de === "subagent") && pe === "user") {
        (async () => {
          const ye = await ee(de);
          await (de === "skill" ? Z$k(ye) : Q$k(ye));
        })().catch(ye => j(de, ye));
        return;
      }
      const me = de === "skill" ? "create-skill" : "create-subagent",
        Ce = de === "skill" ? "Help me create this skill for Cursor: " : "Help me create this subagent for Cursor: ";
      if (n) {
        const ye = s?.workspaceIdentifier;
        b.invokeFunction(ke => {
          R$k({
            agentRepositoryService: ke.get($f),
            commandBridgeService: ke.get(dae),
            pendingIntentService: ke.get(I$k),
            composerContextService: ke.get(UZ)
          }, {
            skillId: me,
            skillFilename: `${me}/SKILL.md`,
            initialPrompt: Ce,
            ...(ye ? {
              targetWorkspace: ye
            } : {})
          });
        });
        return;
      }
      de === "skill" ? u.openCreateSkillComposer("customize") : u.openCreateSubagentComposer("customize");
    }),
    oe = _rn(y.onDidChangeItems),
    ce = FUm(() => (y.items || []).filter(de => de.isGenerated !== !0).map(de => {
      const pe = de.knowledge.trim();
      return {
        id: J$k(de.id),
        kind: "rule",
        name: pe.length > 0 ? pe : "[Untitled]",
        filePath: "",
        scope: "user",
        sourceLabel: "User Rule",
        isWorkspaceViewable: !1,
        editableInline: !0,
        editableValue: de.knowledge
      };
    }), [y, oe]),
    le = Rl((de, pe) => {
      const fe = qUm(de);
      if (fe === void 0) return;
      const me = (y.items || []).find(Ce => Ce.id === fe);
      y.updateItem(fe, me?.title || "User Generated Memory", pe).catch(Ce => {
        w.error("[CustomizeEditor] Failed to update user rule", Ce instanceof Error ? Ce.message : String(Ce)), x.error("Could not update rule.");
      });
    }),
    ue = Rl(de => {
      const pe = qUm(de);
      pe !== void 0 && (async () => {
        const fe = (y.items || []).find(ye => ye.id === pe)?.knowledge?.trim() ?? "",
          me = fe.length === 0 ? "User Rule" : fe.length > 50 ? `${fe.slice(0, 50)}...` : fe;
        (await M.openDialog({
          title: "Delete Rule",
          message: `Are you sure you want to delete "${me}"? This action cannot be undone.`,
          primaryButton: {
            id: "delete",
            label: "Delete"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          }
        })) === "delete" && (await y.removeItem(pe), B("rule", "delete", "user"));
      })().catch(fe => {
        w.error("[CustomizeEditor] Failed to delete user rule", fe instanceof Error ? fe.message : String(fe)), x.error("Could not delete rule.");
      });
    });
  return {
    createPrimitive: ne,
    knowledgeBaseUserRuleDescriptors: ce,
    saveInlineUserRule: le,
    deleteInlineUserRule: ue
  };
}
function tHk(e) {
  const {
      services: t,
      isGlass: n,
      manageProjects: i,
      localProjects: r,
      managePrimitiveDescriptorSource: s,
      trackPrimitiveManageAction: o
    } = e,
    {
      cursorCredsService: a,
      logService: c,
      notificationService: l,
      openerService: u,
      prettyDialogService: h
    } = t,
    p = E$k({
      services: t,
      isGlass: n,
      selectedProjects: i,
      workspaceTargets: r
    }),
    [g, f] = J8k(!1),
    v = Rl(() => f(!0)),
    b = eHk({
      services: t,
      isGlass: n,
      manageProjects: i,
      openAccountMcpAdd: v
    }),
    y = n7k({
      services: t,
      isGlass: n,
      selectedProjects: i,
      trackPrimitiveManageAction: o
    }),
    w = Rl((M, D, L) => {
      const O = v8k(D);
      (async () => {
        const F = L.trim().length > 0 ? L.trim() : O;
        (await h.openDialog({
          title: `Delete ${O}`,
          message: `Are you sure you want to delete "${F}"? This action cannot be undone.`,
          primaryButton: {
            id: "delete",
            label: "Delete"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          }
        })) === "delete" && (await s.deletePrimitiveDescriptor(M, D), o(D, "delete"));
      })().catch(F => {
        c.error(`[CustomizeEditor] Failed to delete ${D}`, F instanceof Error ? F.message : String(F)), l.error(`Could not delete ${O.toLowerCase()}.`);
      });
    }),
    E = Rl((M, D) => {
      try {
        s.setTeamRulePrimitiveEnabled(M, D), o("rule", "toggle", {
          scope: "team"
        });
      } catch (L) {
        c.error("[CustomizeEditor] Failed to toggle team rule", L instanceof Error ? L.message : String(L)), l.error("Could not update team rule.");
      }
    }),
    x = Rl(() => {
      l.prompt(_i.Info, "Team Rules can be created and edited in the Cursor Dashboard.", [{
        label: "Open Dashboard",
        run: () => {
          o("rule", "open", {
            scope: "team"
          });
          const M = a.getSettingsUrl();
          u.open(`${M}?tab=team-content&section=rules`, {
            openExternal: !0
          });
        }
      }]);
    });
  return {
    manage: Q8k(() => ({
      mcpServers: p.mcpManageServers,
      isMcpLoading: !p.isMcpInitialized,
      onOpenMcpServer: M => {
        p.openMcpServerConfig(M);
      },
      onAuthenticateMcp: p.authenticateMcpServer,
      onCancelMcpAuth: p.cancelMcpAuth,
      onLogoutMcp: p.logoutMcpServer,
      onReloadMcp: p.reloadMcpServer,
      onShowMcpOutput: p.showMcpOutput,
      onToggleMcpTool: p.toggleMcpTool,
      onSetMcpToolGroupPolicy: p.setMcpToolGroupPolicy,
      onToggleMcpServerEnabled: p.toggleMcpServerEnabled,
      onAddMcpToComputer: p.addAccountMcpServerToComputer,
      onOpenMcpServerSource: (M, D) => {
        p.openMcpServerSource(M, D);
      },
      onToggleMcpServerSource: p.toggleMcpServerSource,
      onAuthenticateMcpEnvironment: p.authenticateMcpEnvironment,
      onCancelMcpAuthEnvironment: p.cancelMcpAuthEnvironment,
      onLogoutMcpEnvironment: p.logoutMcpEnvironment,
      onRetryMcpEnvironment: p.retryMcpEnvironment,
      onAddCloudMcpAccount: p.addCloudMcpAccount,
      onRemoveCloudMcpAccount: p.removeCloudMcpAccount,
      onRenameCloudMcpAccount: p.renameCloudMcpAccount,
      onSetMcpPlacement: p.setMcpPlacement,
      onResetMcpPlacement: p.resetMcpPlacement,
      onSetMcpRunLocally: p.setMcpRunLocally,
      onSignInMcpOnServer: p.signInMcpOnServer,
      onOpenMcpPlacementDeclaration: M => {
        p.openMcpPlacementDeclaration(M);
      },
      mcpAccountCreateEnabled: p.accountMcpEnabled,
      onMoveMcpToAccount: p.moveMcpServerToAccount,
      onRemoveMcpFromAccount: p.removeAccountMcpServer,
      onEditMcpInAccount: p.editAccountMcpServer,
      onCreatePrimitive: b.createPrimitive,
      onSaveInlinePrimitive: b.saveInlineUserRule,
      onDeleteInlinePrimitive: b.deleteInlineUserRule,
      onDeletePrimitive: w,
      onToggleTeamRule: E,
      onShowTeamRuleInfo: x,
      hooks: y.hookDescriptors,
      isHooksLoading: y.isHooksLoading,
      onOpenHookConfig: y.openHookConfig,
      onOpenHookConfigForScope: y.openHookConfigForScope,
      hookExecutionLog: y.hookExecutionLog,
      onClearHookLog: y.clearHookLog
    }), [p, y.hookDescriptors, y.isHooksLoading, y.hookExecutionLog, y.openHookConfig, y.openHookConfigForScope, y.clearHookLog, b.createPrimitive, b.saveInlineUserRule, b.deleteInlineUserRule, w, E, x]),
    knowledgeBaseUserRuleDescriptors: b.knowledgeBaseUserRuleDescriptors,
    accountMcpAdd: {
      open: g,
      onOpenChange: f,
      submit: p.addAccountMcpServer
    },
    accountMcpEdit: {
      target: p.accountMcpEditTarget,
      close: p.closeAccountMcpEdit,
      submit: p.updateAccountMcpServer
    }
  };
}
I();
function nHk(e) {
  const {
      services: t,
      grpcProvider: n,
      manageTeamMarketplaceClient: i
    } = e,
    {
      cursorAuthenticationService: r,
      fileDialogService: s,
      logService: o,
      notificationService: a,
      pluginsProviderService: c
    } = t,
    l = Rl(async () => {
      const v = (await s.showOpenDialog({
        title: "Select a local plugin repo",
        openLabel: "Add Plugins",
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1
      }))?.[0];
      if (v === void 0) return !1;
      try {
        const b = await c.importLocalMarketplace(v.fsPath),
          y = b.plugins.filter(w => !w.parseError).length;
        return a.info(`Added ${y} plugin${y === 1 ? "" : "s"} from "${b.marketplaceName}".`), !0;
      } catch (b) {
        return o.error("[CustomizeEditor] Failed to index local plugin repo", b), a.error(`Could not add plugins from the selected folder: ${b instanceof Error ? b.message : String(b)}`), !1;
      }
    }),
    u = f => {
      const v = f.match(/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?$/);
      return v ? `${v[1]}-${v[2]}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : `marketplace-${Date.now()}`;
    },
    h = Rl(async () => (await s.showOpenDialog({
      title: "Select a local marketplace folder",
      openLabel: "Select Folder",
      canSelectFiles: !1,
      canSelectFolders: !0,
      canSelectMany: !1
    }))?.[0]?.fsPath),
    p = Rl(async f => {
      if (f.scope === "user" && f.localPath) return {
        marketplaceName: (await c.importLocalMarketplace(f.localPath)).marketplaceName
      };
      const v = r.getTeamId();
      if (f.scope === "team" && v === void 0) throw new Error("You must be on a team to create a team marketplace.");
      const b = f.gitUrl?.trim() || void 0,
        y = f.name?.trim() || (b ? u(b) : void 0);
      if (y === void 0 || y === "") throw new Error("A marketplace name or git URL is required.");
      const E = (await n.addMarketplace({
        name: y,
        displayName: f.displayName?.trim() || void 0,
        description: f.description?.trim() || void 0,
        ...(b ? {
          gitUrl: b
        } : {}),
        ...(f.scope === "team" && v !== void 0 ? {
          teamId: v
        } : {})
      })).marketplace;
      if (E === void 0) throw new Error("Marketplace was created but no data was returned.");
      const x = f.organizationGroupIds,
        A = f.directoryGroupIds ?? [];
      if (f.scope === "team" && x !== void 0 && x.length > 0) await i.updateTeamMarketplaceConfig({
        marketplaceId: E.id.toString(),
        directoryGroupIds: [],
        accessGrants: x.map(M => ({
          principalKind: "GROUP",
          principalId: M
        })),
        syncAccessGrants: !0
      });else if (f.scope === "team" && A.length > 0) await i.updateTeamMarketplaceConfig({
        marketplaceId: E.id.toString(),
        directoryGroupIds: A
      });else if (await c.refreshMarketplacePlugins(n), c.pluginsCache.get()?.marketplaces?.some(D => D.name === E.name) !== !0) throw new Error("Marketplace was created but the plugin list failed to refresh. Please reload to see it.");
      return {
        marketplaceName: E.name
      };
    }),
    g = Rl(() => {
      c.refreshMarketplacePlugins(n);
    });
  return {
    handleAddPluginFromLocalRepo: l,
    handlePickLocalFolder: h,
    handleAddMarketplace: p,
    handleAfterDeleteTeamMarketplace: g
  };
}
I(), mi(), xo(), $u(), Ui(), di(), uZt(), Zoe(), W2(), yi(), KEt(), V2();
import { useMemo as cke } from "./react-runtime/react/esm-index-production.js";
I(), hi(), Qt(), $u(), Zoe(), W2();
function zUm(e) {
  if (e !== void 0) try {
    const t = new URL(e);
    return t.protocol !== "file:" ? void 0 : $d.uriToBrowserUri(Ae.parse(t.href)).toString(!0);
  } catch {
    return;
  }
}
function iHk(e) {
  const t = new Set(),
    n = [];
  for (const i of e ?? []) {
    const r = PF(new FM(i.plugin));
    t.has(r.id) || (t.add(r.id), n.push({
      plugin: r,
      sources: i.scopes.length > 0 ? [...i.scopes] : ["user"],
      configuredVariables: i.configuredVariables,
      hasTeamConfiguredVariables: i.hasTeamConfiguredVariables,
      installMode: i.installMode
    }));
  }
  return n;
}
function jRr(e) {
  const t = e?.trim().toLowerCase();
  return t && t.length > 0 ? t : void 0;
}
function rHk(e) {
  return e.id.trim() || `claude-plugin:${e.name}`;
}
function sHk(e, t, n) {
  if (t.length === 0) return e;
  const i = new Set();
  for (const c of t) {
    const l = jRr(c.plugin.name);
    l !== void 0 && i.add(l);
  }
  const r = new Set(),
    s = new Map();
  for (const c of n) {
    if (c.source !== "claude-plugin") continue;
    r.add(rHk(c));
    const l = jRr(c.name);
    l !== void 0 && s.set(l, c);
  }
  const o = e.installedPlugins.filter(c => {
      if (!r.has(c.plugin.id)) return !0;
      const l = jRr(c.plugin.name);
      return l === void 0 || !i.has(l);
    }),
    a = t.map(c => {
      const l = jRr(c.plugin.name),
        u = l === void 0 ? void 0 : s.get(l);
      return u === void 0 ? c : {
        ...c,
        plugin: oHk(c.plugin, u)
      };
    });
  return {
    ...e,
    installedPlugins: [...o, ...a]
  };
}
function oHk(e, t) {
  let n = d2a(e, t);
  typeof t.loadError == "string" && t.loadError.length > 0 && n.loadError !== t.loadError && (n = {
    ...n,
    loadError: t.loadError
  });
  const i = n.logoUrl === void 0 ? zUm(t.logoUrl) : void 0;
  return i !== void 0 && (n = {
    ...n,
    logoUrl: i
  }), n;
}
function d2a(e, t) {
  if (t === void 0) return e;
  const n = t.manifestVersion?.trim(),
    i = t.homepageUrl?.trim(),
    r = t.repositoryUrl?.trim();
  return !n && !i && !r ? e : {
    ...e,
    ...(n ? {
      version: n
    } : {}),
    ...(i ? {
      homepageUrl: i
    } : {}),
    ...(r ? {
      manifestRepositoryUrl: r
    } : {})
  };
}
function aHk({
  effectiveInstalledPlugins: e,
  loadedPluginInstalls: t,
  installedPluginProjectIds: n
}) {
  const i = new Set();
  for (const r of e ?? []) i.add(PF(new FM(r.plugin)).id);
  for (const r of t.installedPlugins) i.add(r.plugin.id);
  for (const r of n.keys()) i.add(r);
  return i;
}
function cHk({
  effectiveInstalledPlugins: e,
  loadedPluginInstalls: t
}, n) {
  const i = new Map();
  for (const s of e ?? []) {
    const o = PF(new FM(s.plugin));
    i.has(o.id) || i.set(o.id, o);
  }
  for (const s of t.installedPlugins) i.has(s.plugin.id) || i.set(s.plugin.id, s.plugin);
  return [...i.values()].map(s => {
    const o = n.find(u => qIo(u, s.id, s));
    let a = d2a(s, o);
    const c = o?.loadError;
    typeof c == "string" && c.length > 0 && a.loadError !== c && (a = {
      ...a,
      loadError: c
    });
    const l = a.logoUrl === void 0 ? zUm(o?.logoUrl) : void 0;
    return l !== void 0 && (a = {
      ...a,
      logoUrl: l
    }), a;
  });
}
function lHk({
  effectiveInstalledPlugins: e,
  loadedPluginInstalls: t,
  installedPluginProjectIds: n
}) {
  const i = new Map();
  for (const r of e ?? []) {
    const s = PF(new FM(r.plugin));
    i.set(s.id, z4m(r));
  }
  for (const r of t.installedPlugins) i.set(r.plugin.id, "user");
  for (const r of n.keys()) i.has(r) || i.set(r, "project");
  return i;
}
function uHk({
  effectiveInstalledPlugins: e,
  loadedPluginInstalls: t,
  installedPluginProjectIds: n
}) {
  const i = new Map();
  for (const r of e ?? []) {
    const s = PF(new FM(r.plugin)),
      o = i.get(s.id) ?? {
        user: !1,
        project: !1,
        team: !1
      },
      a = $Na(r);
    o.user = o.user || a.includes("user"), o.project = o.project || a.includes("project"), o.team = o.team || a.includes("team"), i.set(s.id, o);
  }
  for (const r of t.installedPlugins) {
    const s = i.get(r.plugin.id) ?? {
      user: !1,
      project: !1,
      team: !1
    };
    s.user = !0, i.set(r.plugin.id, s);
  }
  for (const r of n.keys()) {
    const s = i.get(r) ?? {
      user: !1,
      project: !1,
      team: !1
    };
    s.project = !0, i.set(r, s);
  }
  return i;
}
I(), mi(), ii(), YE(), Qt(), di(), uZt(), W2(), KEt();
import { useEffect as h2a, useMemo as dHk, useRef as hHk, useState as p2a } from "./react-runtime/react/esm-index-production.js";
Yw();