E(), za(), Rr(), Sn(), wr(), glt(), h6v(), AJ(), ul(), kie(), xw();
import { useMemo as u4b } from "./react-runtime/react/esm-index-production.js";
E(), Lt();
async function tPI(t, e) {
  const n = await t.input({
    title: D(12349, null),
    placeHolder: D(12350, null),
    prompt: D(12351, null),
    validateInput: async r => r ? /^[a-z0-9-]+$/.test(r) ? (await e.getCommand(`${r}.md`)) ? D(12354, null) : null : D(12353, null) : D(12352, null)
  });
  if (!n) return;
  const i = `# ${n}

Write your command content here.

This command will be available in chat with /${n}
`;
  await e.createCommand(n, i, !1), await e.openCommand(`${n}.md`);
}
async function nPI(t, e) {
  const n = await t.input({
    title: D(12355, null),
    placeHolder: D(12356, null),
    prompt: D(12357, null),
    validateInput: async r => r ? /^[a-z0-9-]+$/.test(r) ? e.getRule(`${r}.mdc`) ? D(12360, null) : null : D(12359, null) : D(12358, null)
  });
  if (!n) return;
  const i = await e.createRule(n, "", !1, {});
  await e.openRule(i.fsPath);
}
E(), wr();
function iPI(t, e) {
  const n = e.skillFilename ?? `${e.skillId}/SKILL.md`,
    i = {
      id: `skill-${n}`,
      name: e.skillId,
      description: void 0,
      content: "",
      type: "skill"
    };
  e.targetWorkspace !== void 0 ? t.commandBridgeService.emit({
    type: "newAgentWithWorkspaceTargetRequested",
    payload: {
      workspaceIdentifier: e.targetWorkspace
    }
  }) : (t.commandBridgeService.emit({
    type: "setPendingWorkspaceTargetRequested",
    payload: {
      workspaceIdentifier: eI
    }
  }), t.commandBridgeService.emit({
    type: "newAgentRequested"
  }));
  const r = t.agentRepositoryService.getEmptyStateDraft();
  t.composerContextService.resetContext(r.composerDataHandle), t.composerContextService.addContext({
    composerHandle: r.composerDataHandle,
    contextType: "cursorRules",
    value: {
      filename: n
    }
  }), t.pendingIntentService.setPendingSlashCommand({
    command: i,
    trailingText: e.initialPrompt
  });
}
Zpe(), bce(), E(), E();
var rPI = /^[a-z0-9][a-z0-9-]*$/;
function d4b(t) {
  return rPI.test(t);
}
var sPI = /^[A-Za-z0-9@._~:/?=+\\][A-Za-z0-9@._~:/#?=+\\-]*$/,
  oPI = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
  aPI = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
  lPI = new Set(["skills.sh", "www.skills.sh"]),
  cPI = new Set(["add", "install", "a", "i"]),
  h4b = "Enter a lowercase name with hyphens, or paste an npx skills add command or skills.sh link",
  uPI = "Source must be owner/repo, a Git URL, or a skills.sh link",
  dPI = "Relative paths can't be installed from here. Use an absolute path, or run the command in a terminal.";
function BQe(t) {
  return {
    kind: "invalid",
    message: t
  };
}
function Son(t, e = []) {
  return {
    kind: "source",
    source: t,
    skills: e
  };
}
function p4b(t) {
  return t === "skills" || t !== void 0 && t.startsWith("skills@");
}
function m4b(t) {
  const e = t.trim();
  if (e.length === 0) return {
    kind: "empty"
  };
  if (d4b(e)) return {
    kind: "name",
    name: e
  };
  const n = gPI(e);
  return n[0] === "npx" || p4b(n[0]) ? hPI(n) : g4b(v4b(e), [], {
    unrecognizedMessage: h4b
  });
}
function f4b(t) {
  return `${t.skills.length === 0 ? "skills" : t.skills.join(", ")} from ${t.source}`;
}
function hPI(t) {
  let e = 0;
  const n = () => {
    for (; t[e] === "-y" || t[e] === "--yes";) e++;
  };
  t[e] === "npx" && (e++, n());
  const i = t[e++];
  if (!p4b(i)) return BQe(h4b);
  const r = i === "skills" ? void 0 : i.slice(7);
  if (n(), !cPI.has(t[e] ?? "")) return BQe('Only "skills add" commands can be installed from here');
  e++;
  let s;
  const o = [];
  let a = !1;
  const l = () => {
      const u = [];
      for (; e < t.length && !t[e].startsWith("-");) u.push(t[e++]);
      return u;
    },
    c = u => {
      for (const d of u) d === "*" ? a = !0 : o.push(d);
    };
  for (; e < t.length;) {
    const u = t[e++];
    if (u === "--skill" || u === "-s") c(l());else if (u.startsWith("--skill=")) c([u.slice(8)]);else if (u === "--agent" || u === "-a" || u === "--subagent") l();else if (u === "--metadata") e++;else if (!u.startsWith("-")) {
      if (s !== void 0) return BQe("Paste one source at a time");
      s = u;
    }
  }
  return s === void 0 ? BQe('Add a source after "skills add", like owner/repo') : g4b(v4b(s), o, {
    unrecognizedMessage: uPI,
    installAllSkills: a,
    version: r
  });
}
function g4b(t, e, n) {
  const {
    unrecognizedMessage: i,
    installAllSkills: r,
    version: s
  } = n;
  switch (t.kind) {
    case "unrecognized":
      return BQe(i);
    case "invalid":
      return t;
    case "source":
      {
        if (!sPI.test(t.source)) return BQe("Source contains unsupported characters");
        const o = r === !0 ? [] : [...new Set([...t.skills, ...e])];
        return o.some(a => !oPI.test(a)) ? BQe("Skill names can only use letters, numbers, dots, hyphens, and underscores") : s !== void 0 && !aPI.test(s) ? BQe("Use an exact skills version or tag, like skills@1.0.0") : {
          kind: "install",
          install: {
            source: t.source,
            skills: o,
            ...(s !== void 0 ? {
              version: s
            } : {})
          }
        };
      }
  }
}
function v4b(t) {
  return /^https?:\/\//i.test(t) ? mPI(t) : /^[a-z][a-z0-9+.-]*:\/\//i.test(t) || t.startsWith("git@") || pPI(t) ? Son(t) : t.startsWith(".") || t.startsWith("~") || t.includes("\\") ? BQe(dPI) : t.includes("/") ? fPI(t) : {
    kind: "unrecognized"
  };
}
function pPI(t) {
  return t.startsWith("/") || t.startsWith("\\\\") || /^[A-Za-z]:/.test(t);
}
function mPI(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return {
      kind: "unrecognized"
    };
  }
  if (!lPI.has(e.hostname.toLowerCase())) return Son(t);
  const n = e.pathname.split("/").filter(i => i.length > 0);
  return n.length === 2 ? Son(`${n[0]}/${n[1]}`) : n.length === 3 ? Son(`${n[0]}/${n[1]}`, [n[2]]) : BQe("Use a skills.sh link like https://skills.sh/owner/repo/skill-name");
}
function fPI(t) {
  const e = t.replace(/\/+$/, ""),
    n = e.split("/");
  return n.length < 2 || n.some(i => i.length === 0) ? {
    kind: "unrecognized"
  } : n.length === 3 && !n[0].includes(".") ? Son(`${n[0]}/${n[1]}`, [n[2]]) : Son(e);
}
function gPI(t) {
  const e = [];
  let n = "",
    i = !1,
    r;
  for (const s of t) r !== void 0 ? s === r ? r = void 0 : n += s : s === '"' || s === "'" ? (r = s, i = !0) : /\s/.test(s) ? i && (e.push(n), n = "", i = !1) : (n += s, i = !0);
  return i && e.push(n), e;
}
var vPI = "cursor.installSkills.runSkillsCliAdd";
async function _PI(t, e) {
  const {
      analyticsService: n,
      commandService: i,
      cursorRulesService: r,
      logService: s,
      notificationService: o,
      progressService: a
    } = t,
    l = f4b(e);
  let c;
  try {
    c = await a.withProgress({
      location: 15,
      title: `Installing ${l}...`
    }, async () => {
      const u = await i.executeCommand(vPI, {
        source: e.source,
        skills: [...e.skills],
        ...(e.version !== void 0 ? {
          version: e.version
        } : {})
      });
      if (u === void 0) throw new Error("The skills CLI command is not available yet. Try again in a moment.");
      return u;
    });
  } catch (u) {
    c = {
      ok: !1,
      errorMessage: u instanceof Error ? u.message : String(u)
    };
  }
  if (n.trackEvent("skill.cli_install", {
    outcome: c.ok ? "success" : c.unsupportedPlatform === !0 ? "unsupported" : "error"
  }), !c.ok) {
    s.error(`[CustomizeEditor] skills CLI install failed: ${c.errorMessage}`), o.error(`Could not install ${l}: ${c.errorMessage}`);
    return;
  }
  try {
    await r.refresh();
  } catch (u) {
    s.error("[CustomizeEditor] Failed to refresh skills after install", u instanceof Error ? u.message : String(u));
  }
  o.info(bPI(e, c.installedSkills));
}
function bPI(t, e) {
  return e.length === 0 ? `Installed ${f4b(t)}` : e.length === 1 ? `Installed skill ${e[0]}` : `Installed ${e.length} skills: ${e.join(", ")}`;
}
E(), _a(), Rr(), Sn(), wu(), lDs();
var wQi = (t, e) => ({
  dir: t.homeSkillsDir,
  target: "home",
  reason: e
});
async function yPI(t) {
  try {
    if (t.readMigrationStatus() === "MIGRATION_RUNNING") return wQi(t, "migration-in-progress");
    const e = (await t.readAgentStoreSkillsDirs())[0];
    return e === void 0 ? wQi(t, "no-store-mounted") : (await t.readSyncEnabled()) ? (await t.directoryExists(e)) ? {
      dir: e,
      target: "store",
      reason: "store"
    } : wQi(t, "store-dir-missing") : wQi(t, "sync-disabled");
  } catch (e) {
    return t.log(`Could not resolve the skill creation root, so new skills go to the home directory: ${e instanceof Error ? e.message : String(e)}`), wQi(t, "read-failed");
  }
}
function SPI(t, e) {
  const {
    userAgentStoreSkillsSyncSettingsService: n,
    commandService: i,
    fileService: r,
    logService: s,
    pathService: o,
    storageService: a,
    workbenchEnvironmentService: l
  } = t;
  return {
    homeSkillsDir: e,
    readMigrationStatus: () => YFw(Lh(a, "userAgentStoreSkillsMigration")),
    readAgentStoreSkillsDirs: async () => ((await i.executeCommand(L1r)) ?? []).map(u => A6(st.file(u), l.remoteAuthority, o.defaultUriScheme)),
    readSyncEnabled: async () => {
      const c = await n.ensureLoaded();
      return c.status === "resolved" && c.setting.enabled;
    },
    directoryExists: c => r.exists(c),
    log: c => s.trace(`[SkillCreationRoot] ${c}`)
  };
}
E(), za(), Rr(), Sn();
var kPI = "Installing skills from a command is disabled by your team admin";
async function htu(t, e, n) {
  const i = e.trim();
  if (i.length === 0) return `${n.label} name cannot be empty`;
  if (!d4b(i)) return "Use lowercase letters, numbers, and hyphens (must start with a letter or number)";
  for (const r of n.pathsToCheck(i)) if (await t.fileService.exists(r)) return `A ${n.noun} with this name already exists`;
  return null;
}
async function _4b(t, e) {
  const i = (await t.quickInputService.input({
    title: `New User ${e.label}`,
    placeHolder: `e.g., my-custom-${e.noun}`,
    prompt: `Enter a name for the new ${e.noun}`,
    validateInput: r => htu(t, r, e)
  }))?.trim();
  return i === void 0 || i.length === 0 ? void 0 : i;
}
async function wPI(t, e) {
  const n = {
    noun: "skill",
    label: "Skill",
    pathsToCheck: e
  };
  if (t.skillsCliInstall === "hidden") {
    const o = await _4b(t, n);
    return o === void 0 ? void 0 : {
      kind: "name",
      name: o
    };
  }
  const i = t.skillsCliInstall === "enabled",
    r = await t.quickInputService.input({
      title: "New User Skill",
      placeHolder: i ? "e.g., my-custom-skill or npx skills add owner/repo" : "e.g., my-custom-skill",
      prompt: i ? "Enter a name, or paste an install command from skills.sh" : "Enter a name for the new skill",
      validateInput: async o => {
        const a = m4b(o);
        switch (a.kind) {
          case "empty":
          case "name":
            return htu(t, o, n);
          case "install":
            return i ? null : kPI;
          case "invalid":
            return i ? a.message : htu(t, o, n);
          default:
            return a;
        }
      }
    }),
    s = m4b(r ?? "");
  return s.kind === "install" ? i ? s : void 0 : s.kind === "name" ? s : void 0;
}
async function CPI(t) {
  const e = st.joinPath(t.userHome, ".cursor", "skills"),
    n = await t.resolveSkillRoot(e),
    r = await wPI(t, c => [st.joinPath(n.dir, c), ...(Xc(n.dir, e) ? [] : [st.joinPath(e, c)])]);
  if (r === void 0) return;
  if (r.kind === "install") {
    await t.installFromCli(r.install);
    return;
  }
  const {
      name: s
    } = r,
    o = st.joinPath(n.dir, s);
  await t.fileService.createFolder(o);
  const a = st.joinPath(o, "SKILL.md"),
    l = `---
name: ${s}
description: Describe when Agent should use this skill.
---

# ${s}

Describe the workflow and knowledge this skill provides.
`;
  await t.fileService.writeFile(a, Ar.fromString(l)), t.analyticsService.trackEvent("skill.created", {
    destination: n.target,
    reason: n.reason
  }), await t.openFile(a);
}
async function TPI(t) {
  const e = st.joinPath(t.userHome, ".cursor", "agents"),
    n = await _4b(t, {
      noun: "subagent",
      label: "Subagent",
      pathsToCheck: s => [st.joinPath(e, `${s}.md`)]
    });
  if (n === void 0) return;
  (await t.fileService.exists(e)) || (await t.fileService.createFolder(e));
  const i = st.joinPath(e, `${n}.md`),
    r = `---
name: ${n}
description: Describe when Agent should delegate to this subagent.
---

You are a specialized subagent. Describe its role and how it should respond.
`;
  await t.fileService.writeFile(i, Ar.fromString(r));
  try {
    await t.subagentsService.refresh();
  } catch (s) {
    t.logError("[CustomizeEditor] Failed to refresh subagents after create", s);
  }
  await t.openFile(i);
}
zd();
var ptu = "kb-user-rule:",
  EPI = t => `${ptu}${t}`,
  b4b = t => t.startsWith(ptu) ? t.slice(ptu.length) : void 0;
function IPI(t) {
  const {
      services: e,
      isGlass: n,
      manageProjects: i,
      openAccountMcpAdd: r
    } = t,
    s = i.length === 1 ? i[0] : void 0,
    o = u4b(() => new Map(i.map(oe => [oe.id, oe])), [i]),
    {
      adminSettingsService: a,
      analyticsService: l,
      commandService: c,
      composerExtensibilityService: u,
      cursorAuthenticationService: d,
      cursorRulesService: h,
      editorService: p,
      experimentService: f,
      fileService: g,
      instantiationService: _,
      knowledgeBaseService: b,
      logService: y,
      mcpService: S,
      notificationService: k,
      pathService: w,
      prettyDialogService: T,
      progressService: I,
      quickInputService: A,
      subagentsService: P,
      workspaceCollectionService: M,
      workspaceContextService: N
    } = e,
    O = su((oe, le, ce) => {
      l.trackEvent("primitive.manage_action", {
        location: "customize",
        primitiveKind: oe,
        action: le,
        ...(ce !== void 0 ? {
          scope: ce
        } : {})
      });
    }),
    U = su(async (oe, le) => {
      const ce = le ?? s,
        ae = N.getWorkspace().id;
      if (!n || ce === void 0 || ce.workspaceIdentifier.id === ae) {
        await oe(_);
        return;
      }
      const de = await M.createWorkspaceReference(ce.workspaceIdentifier, Oc.Customizations);
      try {
        await oe(de.object.instantiationService);
      } finally {
        de.dispose();
      }
    }),
    j = (oe, le) => {
      y.error(`[CustomizeEditor] New ${oe} failed`, le instanceof Error ? le.message : String(le)), k.error(`Could not create ${oe}.`);
    },
    $ = (oe, le) => {
      U(async ce => {
        if (ce.invokeFunction(de => de.get(kr)).getWorkspace().folders.length === 0) {
          k.error(`Cannot create project ${oe}s without a workspace. Please open a folder first.`);
          return;
        }
        await le(ce);
      }).catch(ce => j(oe, ce));
    },
    H = async oe => {
      if (n) {
        await c.executeCommand(Wbe, {
          uri: oe.toJSON()
        });
        return;
      }
      await p.openEditor({
        resource: oe,
        options: {
          pinned: !0
        }
      });
    },
    W = async oe => {
      if (await g.exists(oe)) return;
      const le = Dc(oe);
      (await g.exists(le)) || (await g.createFolder(le));
      try {
        await g.createFile(oe, Ar.fromString(JSON.stringify({
          mcpServers: {}
        }, null, 2)), {
          overwrite: !1
        });
      } catch (ce) {
        if (!(await g.exists(oe))) throw ce;
      }
    },
    z = async oe => {
      if (oe.length === 0) return;
      if (oe.length === 1) return oe[0];
      const le = oe.map(ae => ({
        label: ae.name,
        folder: ae
      }));
      return (await A.pick(le, {
        placeHolder: "Select workspace folder for MCP configuration"
      }))?.folder;
    },
    K = oe => oe?.workspaceId !== void 0 ? o.get(oe.workspaceId) : s,
    G = "Cannot create workspace MCPs without a workspace. Please open a folder first.",
    Y = (oe, le) => {
      l.trackEvent("mcp.settings.new_server.click", {
        location: "customize"
      }), (async () => {
        if (oe === "project") {
          const ae = K(le);
          if (le?.workspaceId !== void 0 && ae === void 0) {
            k.error(G);
            return;
          }
          await U(async de => {
            const pe = de.invokeFunction(be => be.get(kr)).getWorkspace().folders;
            if (pe.length === 0) {
              k.error(G);
              return;
            }
            const me = await z(pe);
            if (me === void 0) return;
            const fe = st.joinPath(me.uri, ".cursor", "mcp.json");
            await W(fe), await H(fe);
          }, ae);
          return;
        }
        const ce = await S.getConfigFileUri();
        await W(ce), await H(ce);
      })().catch(ce => j("MCP", ce));
    },
    Q = () => {
      if (!d.hasResolvedTeamMembership()) return "hidden";
      const oe = !d.getTeamId() || a.getAllowSkillsCliInstallsForCurrentIdentity() === !0;
      return f.checkFeatureGate("skills_cli_install", {
        disableExposureLog: !oe
      }) ? oe ? "enabled" : "admin-disabled" : "hidden";
    },
    X = async oe => ({
      userHome: await w.userHome({
        preferLocal: !0
      }),
      resolveSkillRoot: le => yPI(SPI(e, le)),
      analyticsService: l,
      fileService: g,
      quickInputService: A,
      subagentsService: P,
      openFile: H,
      installFromCli: le => _PI({
        analyticsService: l,
        commandService: c,
        cursorRulesService: h,
        logService: y,
        notificationService: k,
        progressService: I
      }, le),
      skillsCliInstall: oe === "skill" ? Q() : "hidden",
      logError: (le, ce) => y.error(le, ce instanceof Error ? ce.message : String(ce))
    }),
    ee = su((oe, le, ce) => {
      if (O(oe, "create", le), oe === "mcp" && le === "dashboard") {
        l.trackEvent("mcp.settings.new_server.click", {
          location: "customize"
        }), r();
        return;
      }
      if (oe === "mcp") {
        Y(le, ce);
        return;
      }
      if (oe === "rule" && le === "user") {
        (async () => {
          const ue = await A.input({
            title: "New User Rule",
            placeHolder: "Style request, response language, tone...",
            prompt: "User Rules apply to all of your chats"
          });
          ue === void 0 || ue.trim().length === 0 || (await b.addItem("", ue.trim()));
        })().catch(ue => j("rule", ue));
        return;
      }
      if (oe === "command" && le === "user") {
        c.executeCommand("workbench.action.newUserCursorCommand").then(void 0, ue => j("command", ue));
        return;
      }
      if (oe === "rule") {
        $("rule", async ue => {
          const pe = ue.invokeFunction(me => me.get(SR));
          await nPI(A, pe);
        });
        return;
      }
      if (oe === "command") {
        if (!n) {
          c.executeCommand("workbench.action.newProjectCursorCommand").then(void 0, ue => j("command", ue));
          return;
        }
        $("command", async ue => {
          const pe = ue.invokeFunction(me => me.get(TV));
          await tPI(A, pe);
        });
        return;
      }
      if ((oe === "skill" || oe === "subagent") && le === "user") {
        (async () => {
          const ue = await X(oe);
          await (oe === "skill" ? CPI(ue) : TPI(ue));
        })().catch(ue => j(oe, ue));
        return;
      }
      const ae = oe === "skill" ? "create-skill" : "create-subagent",
        de = oe === "skill" ? "Help me create this skill for Cursor: " : "Help me create this subagent for Cursor: ";
      if (n) {
        const ue = s?.workspaceIdentifier;
        _.invokeFunction(pe => {
          iPI({
            agentRepositoryService: pe.get(oa),
            commandBridgeService: pe.get(nTe),
            pendingIntentService: pe.get(fsc),
            composerContextService: pe.get(gle)
          }, {
            skillId: ae,
            skillFilename: `${ae}/SKILL.md`,
            initialPrompt: de,
            ...(ue ? {
              targetWorkspace: ue
            } : {})
          });
        });
        return;
      }
      oe === "skill" ? u.openCreateSkillComposer("customize") : u.openCreateSubagentComposer("customize");
    }),
    te = I6n(b.onDidChangeItems),
    ie = u4b(() => (b.items || []).filter(oe => oe.isGenerated !== !0).map(oe => {
      const le = oe.knowledge.trim();
      return {
        id: EPI(oe.id),
        kind: "rule",
        name: le.length > 0 ? le : "[Untitled]",
        filePath: "",
        scope: "user",
        sourceLabel: "User Rule",
        isWorkspaceViewable: !1,
        editableInline: !0,
        editableValue: oe.knowledge
      };
    }), [b, te]),
    re = su((oe, le) => {
      const ce = b4b(oe);
      if (ce === void 0) return;
      const ae = (b.items || []).find(de => de.id === ce);
      b.updateItem(ce, ae?.title || "User Generated Memory", le).catch(de => {
        y.error("[CustomizeEditor] Failed to update user rule", de instanceof Error ? de.message : String(de)), k.error("Could not update rule.");
      });
    }),
    se = su(oe => {
      const le = b4b(oe);
      le !== void 0 && (async () => {
        const ce = (b.items || []).find(ue => ue.id === le)?.knowledge?.trim() ?? "",
          ae = ce.length === 0 ? "User Rule" : ce.length > 50 ? `${ce.slice(0, 50)}...` : ce;
        (await T.openDialog({
          title: "Delete Rule",
          message: `Are you sure you want to delete "${ae}"? This action cannot be undone.`,
          primaryButton: {
            id: "delete",
            label: "Delete"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          }
        })) === "delete" && (await b.removeItem(le), O("rule", "delete", "user"));
      })().catch(ce => {
        y.error("[CustomizeEditor] Failed to delete user rule", ce instanceof Error ? ce.message : String(ce)), k.error("Could not delete rule.");
      });
    });
  return {
    createPrimitive: ee,
    knowledgeBaseUserRuleDescriptors: ie,
    saveInlineUserRule: re,
    deleteInlineUserRule: se
  };
}
function xPI(t) {
  const {
      services: e,
      isGlass: n,
      manageProjects: i,
      localProjects: r,
      managePrimitiveDescriptorSource: s,
      trackPrimitiveManageAction: o
    } = t,
    {
      cursorCredsService: a,
      logService: l,
      notificationService: c,
      openerService: u,
      prettyDialogService: d
    } = e,
    h = ePI({
      services: e,
      isGlass: n,
      selectedProjects: i,
      workspaceTargets: r
    }),
    [p, f] = IRI(!1),
    g = su(() => f(!0)),
    _ = IPI({
      services: e,
      isGlass: n,
      manageProjects: i,
      openAccountMcpAdd: g
    }),
    b = RRI({
      services: e,
      isGlass: n,
      selectedProjects: i,
      trackPrimitiveManageAction: o
    }),
    y = su((T, I, A) => {
      const P = qAI(I);
      (async () => {
        const M = A.trim().length > 0 ? A.trim() : P;
        (await d.openDialog({
          title: `Delete ${P}`,
          message: `Are you sure you want to delete "${M}"? This action cannot be undone.`,
          primaryButton: {
            id: "delete",
            label: "Delete"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          }
        })) === "delete" && (await s.deletePrimitiveDescriptor(T, I), o(I, "delete"));
      })().catch(M => {
        l.error(`[CustomizeEditor] Failed to delete ${I}`, M instanceof Error ? M.message : String(M)), c.error(`Could not delete ${P.toLowerCase()}.`);
      });
    }),
    S = su((T, I) => {
      try {
        s.setTeamRulePrimitiveEnabled(T, I), o("rule", "toggle", {
          scope: "team"
        });
      } catch (A) {
        l.error("[CustomizeEditor] Failed to toggle team rule", A instanceof Error ? A.message : String(A)), c.error("Could not update team rule.");
      }
    }),
    k = su(() => {
      c.prompt(ii.Info, "Team Rules can be created and edited in the Cursor Dashboard.", [{
        label: "Open Dashboard",
        run: () => {
          o("rule", "open", {
            scope: "team"
          });
          const T = a.getSettingsUrl();
          u.open(`${T}?tab=team-content&section=rules`, {
            openExternal: !0
          });
        }
      }]);
    });
  return {
    manage: ERI(() => ({
      mcpServers: h.mcpManageServers,
      isMcpLoading: !h.isMcpInitialized,
      onOpenMcpServer: T => {
        h.openMcpServerConfig(T);
      },
      onAuthenticateMcp: h.authenticateMcpServer,
      onCancelMcpAuth: h.cancelMcpAuth,
      onLogoutMcp: h.logoutMcpServer,
      onReloadMcp: h.reloadMcpServer,
      onShowMcpOutput: h.showMcpOutput,
      onToggleMcpTool: h.toggleMcpTool,
      onSetMcpToolGroupPolicy: h.setMcpToolGroupPolicy,
      onToggleMcpServerEnabled: h.toggleMcpServerEnabled,
      onAddMcpToComputer: h.addAccountMcpServerToComputer,
      onOpenMcpServerSource: (T, I) => {
        h.openMcpServerSource(T, I);
      },
      onToggleMcpServerSource: h.toggleMcpServerSource,
      onAuthenticateMcpEnvironment: h.authenticateMcpEnvironment,
      onCancelMcpAuthEnvironment: h.cancelMcpAuthEnvironment,
      onLogoutMcpEnvironment: h.logoutMcpEnvironment,
      onRetryMcpEnvironment: h.retryMcpEnvironment,
      onAddCloudMcpAccount: h.addCloudMcpAccount,
      onRemoveCloudMcpAccount: h.removeCloudMcpAccount,
      onRenameCloudMcpAccount: h.renameCloudMcpAccount,
      onSetMcpPlacement: h.setMcpPlacement,
      onResetMcpPlacement: h.resetMcpPlacement,
      onSetMcpRunLocally: h.setMcpRunLocally,
      onSignInMcpOnServer: h.signInMcpOnServer,
      onOpenMcpPlacementDeclaration: T => {
        h.openMcpPlacementDeclaration(T);
      },
      mcpAccountCreateEnabled: h.accountMcpEnabled,
      onMoveMcpToAccount: h.moveMcpServerToAccount,
      onRemoveMcpFromAccount: h.removeAccountMcpServer,
      onEditMcpInAccount: h.editAccountMcpServer,
      onCreatePrimitive: _.createPrimitive,
      onSaveInlinePrimitive: _.saveInlineUserRule,
      onDeleteInlinePrimitive: _.deleteInlineUserRule,
      onDeletePrimitive: y,
      onToggleTeamRule: S,
      onShowTeamRuleInfo: k,
      hooks: b.hookDescriptors,
      isHooksLoading: b.isHooksLoading,
      onOpenHookConfig: b.openHookConfig,
      onOpenHookConfigForScope: b.openHookConfigForScope,
      hookExecutionLog: b.hookExecutionLog,
      onClearHookLog: b.clearHookLog
    }), [h, b.hookDescriptors, b.isHooksLoading, b.hookExecutionLog, b.openHookConfig, b.openHookConfigForScope, b.clearHookLog, _.createPrimitive, _.saveInlineUserRule, _.deleteInlineUserRule, y, S, k]),
    knowledgeBaseUserRuleDescriptors: _.knowledgeBaseUserRuleDescriptors,
    accountMcpAdd: {
      open: p,
      onOpenChange: f,
      submit: h.addAccountMcpServer
    },
    accountMcpEdit: {
      target: h.accountMcpEditTarget,
      close: h.closeAccountMcpEdit,
      submit: h.updateAccountMcpServer
    }
  };
}
E(), bce();
function API(t) {
  const {
      services: e,
      grpcProvider: n,
      manageTeamMarketplaceClient: i
    } = t,
    {
      cursorAuthenticationService: r,
      fileDialogService: s,
      logService: o,
      notificationService: a,
      pluginsProviderService: l
    } = e,
    c = su(async () => {
      const g = (await s.showOpenDialog({
        title: "Select a local plugin repo",
        openLabel: "Add Plugins",
        canSelectFiles: !1,
        canSelectFolders: !0,
        canSelectMany: !1
      }))?.[0];
      if (g === void 0) return !1;
      try {
        const _ = await l.importLocalMarketplace(g.fsPath),
          b = _.plugins.filter(y => !y.parseError).length;
        return a.info(`Added ${b} plugin${b === 1 ? "" : "s"} from "${_.marketplaceName}".`), !0;
      } catch (_) {
        return o.error("[CustomizeEditor] Failed to index local plugin repo", _), a.error(`Could not add plugins from the selected folder: ${_ instanceof Error ? _.message : String(_)}`), !1;
      }
    }),
    u = f => {
      const g = f.match(/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?$/);
      return g ? `${g[1]}-${g[2]}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : `marketplace-${Date.now()}`;
    },
    d = su(async () => (await s.showOpenDialog({
      title: "Select a local marketplace folder",
      openLabel: "Select Folder",
      canSelectFiles: !1,
      canSelectFolders: !0,
      canSelectMany: !1
    }))?.[0]?.fsPath),
    h = su(async f => {
      if (f.scope === "user" && f.localPath) return {
        marketplaceName: (await l.importLocalMarketplace(f.localPath)).marketplaceName
      };
      const g = r.getTeamId();
      if (f.scope === "team" && g === void 0) throw new Error("You must be on a team to create a team marketplace.");
      const _ = f.gitUrl?.trim() || void 0,
        b = f.name?.trim() || (_ ? u(_) : void 0);
      if (b === void 0 || b === "") throw new Error("A marketplace name or git URL is required.");
      const S = (await n.addMarketplace({
        name: b,
        displayName: f.displayName?.trim() || void 0,
        description: f.description?.trim() || void 0,
        ...(_ ? {
          gitUrl: _
        } : {}),
        ...(f.scope === "team" && g !== void 0 ? {
          teamId: g
        } : {})
      })).marketplace;
      if (S === void 0) throw new Error("Marketplace was created but no data was returned.");
      const k = f.organizationGroupIds,
        w = f.directoryGroupIds ?? [];
      if (f.scope === "team" && k !== void 0 && k.length > 0) await i.updateTeamMarketplaceConfig({
        marketplaceId: S.id.toString(),
        directoryGroupIds: [],
        accessGrants: k.map(T => ({
          principalKind: "GROUP",
          principalId: T
        })),
        syncAccessGrants: !0
      });else if (f.scope === "team" && w.length > 0) await i.updateTeamMarketplaceConfig({
        marketplaceId: S.id.toString(),
        directoryGroupIds: w
      });else if (await l.refreshMarketplacePlugins(n), l.pluginsCache.get()?.marketplaces?.some(I => I.name === S.name) !== !0) throw new Error("Marketplace was created but the plugin list failed to refresh. Please reload to see it.");
      return {
        marketplaceName: S.name
      };
    }),
    p = su(() => {
      l.refreshMarketplacePlugins(n);
    });
  return {
    handleAddPluginFromLocalRepo: c,
    handlePickLocalFolder: d,
    handleAddMarketplace: h,
    handleAfterDeleteTeamMarketplace: p
  };
}
E(), Rt(), ba(), Mu(), Rr(), wr(), CQt(), jbe(), yR(), hr(), TQt(), UO();
import { useMemo as aNe } from "./react-runtime/react/esm-index-production.js";
E(), Yi(), Sn(), Mu(), jbe(), yR();
function y4b(t) {
  if (t !== void 0) try {
    const e = new URL(t);
    return e.protocol !== "file:" ? void 0 : Gp.uriToBrowserUri(st.parse(e.href)).toString(!0);
  } catch {
    return;
  }
}
function RPI(t) {
  const e = new Set(),
    n = [];
  for (const i of t ?? []) {
    const r = xF(new aL(i.plugin));
    e.has(r.id) || (e.add(r.id), n.push({
      plugin: r,
      sources: i.scopes.length > 0 ? [...i.scopes] : ["user"],
      configuredVariables: i.configuredVariables,
      hasTeamConfiguredVariables: i.hasTeamConfiguredVariables,
      installMode: i.installMode
    }));
  }
  return n;
}
function JZs(t) {
  const e = t?.trim().toLowerCase();
  return e && e.length > 0 ? e : void 0;
}
function PPI(t) {
  return t.id.trim() || `claude-plugin:${t.name}`;
}
function MPI(t, e, n) {
  if (e.length === 0) return t;
  const i = new Set();
  for (const l of e) {
    const c = JZs(l.plugin.name);
    c !== void 0 && i.add(c);
  }
  const r = new Set(),
    s = new Map();
  for (const l of n) {
    if (l.source !== "claude-plugin") continue;
    r.add(PPI(l));
    const c = JZs(l.name);
    c !== void 0 && s.set(c, l);
  }
  const o = t.installedPlugins.filter(l => {
      if (!r.has(l.plugin.id)) return !0;
      const c = JZs(l.plugin.name);
      return c === void 0 || !i.has(c);
    }),
    a = e.map(l => {
      const c = JZs(l.plugin.name),
        u = c === void 0 ? void 0 : s.get(c);
      return u === void 0 ? l : {
        ...l,
        plugin: DPI(l.plugin, u)
      };
    });
  return {
    ...t,
    installedPlugins: [...o, ...a]
  };
}
function DPI(t, e) {
  let n = mtu(t, e);
  typeof e.loadError == "string" && e.loadError.length > 0 && n.loadError !== e.loadError && (n = {
    ...n,
    loadError: e.loadError
  });
  const i = n.logoUrl === void 0 ? y4b(e.logoUrl) : void 0;
  return i !== void 0 && (n = {
    ...n,
    logoUrl: i
  }), n;
}
function mtu(t, e) {
  if (e === void 0) return t;
  const n = e.manifestVersion?.trim(),
    i = e.homepageUrl?.trim(),
    r = e.repositoryUrl?.trim();
  return !n && !i && !r ? t : {
    ...t,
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
function NPI({
  effectiveInstalledPlugins: t,
  loadedPluginInstalls: e,
  installedPluginProjectIds: n
}) {
  const i = new Set();
  for (const r of t ?? []) i.add(xF(new aL(r.plugin)).id);
  for (const r of e.installedPlugins) i.add(r.plugin.id);
  for (const r of n.keys()) i.add(r);
  return i;
}
function LPI({
  effectiveInstalledPlugins: t,
  loadedPluginInstalls: e
}, n) {
  const i = new Map();
  for (const s of t ?? []) {
    const o = xF(new aL(s.plugin));
    i.has(o.id) || i.set(o.id, o);
  }
  for (const s of e.installedPlugins) i.has(s.plugin.id) || i.set(s.plugin.id, s.plugin);
  return [...i.values()].map(s => {
    const o = n.find(u => hhl(u, s.id, s));
    let a = mtu(s, o);
    const l = o?.loadError;
    typeof l == "string" && l.length > 0 && a.loadError !== l && (a = {
      ...a,
      loadError: l
    });
    const c = a.logoUrl === void 0 ? y4b(o?.logoUrl) : void 0;
    return c !== void 0 && (a = {
      ...a,
      logoUrl: c
    }), a;
  });
}
function OPI({
  effectiveInstalledPlugins: t,
  loadedPluginInstalls: e,
  installedPluginProjectIds: n
}) {
  const i = new Map();
  for (const r of t ?? []) {
    const s = xF(new aL(r.plugin));
    i.set(s.id, yFb(r));
  }
  for (const r of e.installedPlugins) i.set(r.plugin.id, "user");
  for (const r of n.keys()) i.has(r) || i.set(r, "project");
  return i;
}
function FPI({
  effectiveInstalledPlugins: t,
  loadedPluginInstalls: e,
  installedPluginProjectIds: n
}) {
  const i = new Map();
  for (const r of t ?? []) {
    const s = xF(new aL(r.plugin)),
      o = i.get(s.id) ?? {
        user: !1,
        project: !1,
        team: !1
      },
      a = Weu(r);
    o.user = o.user || a.includes("user"), o.project = o.project || a.includes("project"), o.team = o.team || a.includes("team"), i.set(s.id, o);
  }
  for (const r of e.installedPlugins) {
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
bce(), E(), Rt(), bi(), PM(), Sn(), wr(), CQt(), yR(), TQt();
import { useEffect as ftu, useMemo as BPI, useRef as UPI, useState as gtu } from "./react-runtime/react/esm-index-production.js";
bce(), zd();