function _I0(t) {
  const [e, n] = Yt(null),
    [i, r] = Yt(null);
  return jn(q_(() => [t.show, t.anchorElementRef.current], () => {
    const s = t.anchorElementRef.current;
    if (s && t.show) {
      const o = s.getBoundingClientRect();
      let a = 0,
        l = o.height;
      t.left !== void 0 && (a = t.left), t.top !== void 0 ? l = t.top : l = o.height + 3, n({
        x: a,
        y: l
      }), r(s);
    } else n(null), r(null);
  })), Ie(Bt, {
    get when() {
      return Kr(() => !!(t.show && e()))() && i();
    },
    children: s => Ie(SVe, {
      get position() {
        return e();
      },
      close: () => {},
      get width() {
        return t.width ?? 320;
      },
      get portalRoot() {
        return s();
      },
      anchor: "top-left",
      preventOverflow: !0,
      get nonBlockingRoot() {
        return i();
      },
      nonBlockingDirection: "vertical",
      marginToNonBlockingRoot: 2,
      marginToOverflowRoot: 5,
      shouldMountInPortal: !0,
      animationType: "none",
      zIndexModifier: 100,
      isRelative: !0,
      class: "typeahead-popover mentions-menu",
      get style() {
        return {
          "background-color": "var(--vscode-editor-background)",
          border: "1px solid var(--vscode-commandCenter-inactiveBorder)",
          color: "var(--vscode-editor-foreground)",
          "border-radius": "3px",
          "max-height": "600px",
          padding: "0",
          ...t.style
        };
      },
      get children() {
        return t.children;
      }
    })
  });
}
var bI0 = L({
  "InputBoxMenu.js"() {
    "use strict";

    E(), ut(), ut(), _i(), _Mn();
  }
});
function yI0(t, e) {
  let n = Vrg.exec(t);
  if (n === null && (n = Yrg.exec(t)), n !== null) {
    const i = n[1],
      r = n[3];
    if (r.length >= e) return {
      leadOffset: n.index + i.length,
      matchingString: r,
      replaceableString: n[2]
    };
  }
  return null;
}
function YAl(t) {
  return yI0(t, 0);
}
function $rg(t, e) {
  const i = "[^/" + Hrg.replace("\\-", "") + "\\s]",
    r = 30,
    o = new RegExp("(^|\\s)([/]((?:" + i + "){0," + r + "}))$").exec(t);
  if (o !== null) {
    const a = o[1],
      l = o[3];
    if (l.length >= 0) return {
      leadOffset: o.index + a.length,
      matchingString: l,
      replaceableString: o[2]
    };
  }
  return null;
}
var Cys,
  Hrg,
  Wrg,
  Grg,
  XAl,
  Tys,
  QAl,
  qrg,
  zrg,
  Vrg,
  Krg,
  Yrg,
  SI0 = L({
    "recognizers.js"() {
      "use strict";

      E(), Cys = `,\\+\\*\\?\\$\\@\\|#{}\\^\\-\\[\\]\\\\!%'"~=<>:;`, Hrg = Cys + "\\(\\)", Wrg = "\\b[A-Z][^\\s" + Cys + "]", Grg = {
        NAME: Wrg,
        PUNCTUATION: Cys
      }, XAl = Grg.PUNCTUATION, Tys = ["@"].join(""), QAl = "[^" + Tys + XAl + "\\s]", qrg = "(?:\\.[ |$]| |[" + XAl + "/]|)", zrg = 120, Vrg = new RegExp("(^|\\s|\\()([" + Tys + "]((?:" + QAl + qrg + "){0," + zrg + "}))$"), Krg = 50, Yrg = new RegExp("(^|\\s|\\()([" + Tys + "]((?:" + QAl + "){0," + Krg + "}))$");
    }
  }),
  kI0 = L({
    "MentionsPlugin.css"() {}
  });
function Xrg(t) {
  return Vc(t.target) ? t.target.closest('[data-mention-remove="true"]') : null;
}
function wI0(t) {
  return t === "Enter" || t === " ";
}
function CI0(t, e) {
  let n = null;
  const i = o => {
      const a = Xrg(o);
      if (a) {
        if (!wI0(o.key)) {
          n = null;
          return;
        }
        o.preventDefault(), o.stopPropagation(), n = {
          control: a,
          key: o.key
        };
      }
    },
    r = o => {
      const a = Xrg(o);
      if (!a || !n || n.control !== a || n.key !== o.key) return;
      n = null, o.preventDefault(), o.stopPropagation();
      const l = a.closest(".mention");
      l && e(l);
    },
    s = o => {
      n?.control === o.target && (n = null);
    };
  return t.addEventListener("keydown", i, !0), t.addEventListener("keyup", r, !0), t.addEventListener("focusout", s, !0), () => {
    t.removeEventListener("keydown", i, !0), t.removeEventListener("keyup", r, !0), t.removeEventListener("focusout", s, !0);
  };
}
var TI0 = L({
  "mentionRemoveKeys.js"() {
    "use strict";

    E(), qn();
  }
});
function Qrg(t) {
  const e = t.replace(/\\/g, "/");
  return e.endsWith("/SKILL.md") || e === "SKILL.md" ? [".cursor/skills/", ".cursor/skills-cursor/", ".cursor/cloud-skills/", ".cursor/plugins/", ".claude/skills/", ".claude/plugins/", ".codex/skills/", ".grok/skills/", ".agents/skills/"].some(i => e.includes(i)) : !!(e.endsWith(".md") && e.includes(".cursor/cloud-skills/"));
}
function ZAl(t) {
  const e = t.replace(/\\/g, "/");
  if (e.endsWith("/SKILL.md") || e === "SKILL.md") {
    const n = m4(e);
    return Yu(n) || null;
  }
  if (e.endsWith(".md") && e.includes(".cursor/cloud-skills/")) {
    const n = Yu(e);
    return n.endsWith(".md") ? n.slice(0, -3) : n;
  }
  return null;
}
function EI0(t, e) {
  if (!e) return null;
  if (t === St.LIST_DIR && e.directoryPath) {
    if (Kes(e.directoryPath)) return ["Listing terminals", "Listed terminals", "List terminals attempted"];
    if (uGm(e.directoryPath)) return ["Listing agent transcripts", "Listed agent transcripts", "List agent transcripts attempted"];
  }
  if (t === St.LIST_DIR_V2 && e.targetDirectory) {
    if (Kes(e.targetDirectory)) return ["Listing terminals", "Listed terminals", "List terminals attempted"];
    if (uGm(e.targetDirectory)) return ["Listing agent transcripts", "Listed agent transcripts", "List agent transcripts attempted"];
  }
  if (t === St.READ_FILE && e.relativeWorkspacePath) {
    if (JCt(e.relativeWorkspacePath)) return ["Reading terminal", "Read terminal", "Read terminal attempted"];
    if (cGm(e.relativeWorkspacePath)) return ["Reading agent transcript", "Read agent transcript", "Read agent transcript attempted"];
    if (Qrg(e.relativeWorkspacePath)) {
      const n = ZAl(e.relativeWorkspacePath);
      if (n) return [`Using ${n}`, `Used ${n}`, `Use ${n} attempted`];
    }
  }
  if (t === St.READ_FILE_V2 && e.targetFile) {
    if (JCt(e.targetFile)) return ["Reading terminal", "Read terminal", "Read terminal attempted"];
    if (cGm(e.targetFile)) return ["Reading agent transcript", "Read agent transcript", "Read agent transcript attempted"];
    if (Qrg(e.targetFile)) {
      const n = ZAl(e.targetFile);
      if (n) return [`Using ${n}`, `Used ${n}`, `Use ${n} attempted`];
    }
  }
  return null;
}
function II0(t, e) {
  const n = EI0(t, e);
  if (n) return n;
  switch (t) {
    case St.READ_FILE:
      return ["Reading", "Read", "Read attempted"];
    case St.READ_SEMSEARCH_FILES:
      return ["Searching", "Searched", "Search attempted"];
    case St.SEMANTIC_SEARCH_FULL:
      return ["Searching", "Searched", "Search attempted"];
    case St.RIPGREP_SEARCH:
    case St.RIPGREP_RAW_SEARCH:
      return ["Grepping", "Grepped", "Grep attempted"];
    case St.RUN_TERMINAL_COMMAND_V2:
      return ["Running command", "Ran command", "Run command attempted"];
    case St.FETCH_RULES:
      return ["Fetching rules", "Fetched rules", "Fetch rules attempted"];
    case St.LIST_DIR:
      return ["Listing", "Listed", "List attempted"];
    case St.EDIT_FILE:
      return ["Editing", "Edited", "Edit attempted"];
    case St.EDIT_FILE_V2:
      return ["Editing", "Edited", "Edit attempted"];
    case St.FILE_SEARCH:
    case St.GLOB_FILE_SEARCH:
      return ["Searching files", "Searched files", "Search files attempted"];
    case St.DELETE_FILE:
      return ["Deleting", "Deleted", "Delete attempted"];
    case St.REAPPLY:
      return ["Reapplying edit to", "Reapplied edit to", "Reapply edit attempted"];
    case St.WEB_SEARCH:
      return ["Searching web", "Searched web", "Search web attempted"];
    case St.WEB_FETCH:
      return ["Fetching", "Fetched", "Fetch attempted"];
    case St.DEEP_SEARCH:
      return ["Deep searching for", "Deep searched for", "Deep search attempted"];
    case St.MCP:
      return ["Running MCP", "Ran MCP", "Run MCP attempted"];
    case St.GET_MCP_TOOLS:
      return ["Discovering MCP tools", "Discovered MCP tools", "Discover MCP tools attempted"];
    case St.TASK:
    case St.AWAIT_TASK:
      return ["Working on task", "Completed task", "Work on task attempted"];
    case St.TASK_V2:
      return ["Working on task", "Completed task", "Work on task attempted"];
    case St.AWAIT:
      return ["Waiting", "Waited", "Wait skipped"];
    case St.UNSPECIFIED:
      return ["Processing request", "Processed request", "Process request attempted"];
    case St.SEARCH_SYMBOLS:
      return ["Searching symbols", "Searched symbols", "Search symbols attempted"];
    case St.BACKGROUND_COMPOSER_FOLLOWUP:
      return ["Following up in background", "Followed up in background", "Follow up in background attempted"];
    case St.KNOWLEDGE_BASE:
      return ["Querying knowledge base for", "Found in knowledge base", "Query knowledge base attempted"];
    case St.CREATE_DIAGRAM:
      return ["Creating diagram", "Created diagram", "Create diagram attempted"];
    case St.GENERATE_IMAGE:
      return ["Generating image - may take a few minutes", "Generated image", "Attempted calling image generation api"];
    case St.FIX_LINTS:
      return ["Fixing lints", "Fixed lints", "Fix lints attempted"];
    case St.READ_LINTS:
      return ["Reading lints", "Read lints", "Read lints attempted"];
    case St.GO_TO_DEFINITION:
      return ["Finding definition", "Found", "Find definition attempted"];
    case St.TODO_READ:
      return ["Reading todos", "Read todos", "Read todos attempted"];
    case St.TODO_WRITE:
      return ["Updating todos", "Updated todos", "Update todos attempted"];
    case St.LIST_DIR_V2:
      return ["Listing", "Listed", "List attempted"];
    case St.READ_FILE_V2:
      return ["Reading", "Read", "Read attempted"];
    case St.LIST_MCP_RESOURCES:
      return ["Listing resources", "Listed resources", "List resources attempted"];
    case St.READ_MCP_RESOURCE:
      return ["Reading", "Read", "Read attempted"];
    case St.CALL_MCP_TOOL:
      return ["Calling MCP tool", "Called MCP tool", "Call MCP tool attempted"];
    case St.APPLY_AGENT_DIFF:
      return ["Applying agent diff", "Applied agent diff", "Apply agent diff attempted"];
    case St.CREATE_PLAN:
      return ["Creating plan", "Created plan", "Create plan attempted"];
    case St.FETCH_PULL_REQUEST:
      return ["Fetching PR", "Fetched PR", "Fetch PR attempted"];
    case St.READ_PROJECT:
      return ["Reading project", "Read project", "Read project attempted"];
    case St.UPDATE_PROJECT:
      return ["Updating project", "Updated project", "Update project attempted"];
    case St.ASK_QUESTION:
      return ["Asking", "Asked", "Ask attempted"];
    case St.SWITCH_MODE:
      return ["Switching mode", "Switched mode", "Switch mode attempted"];
    case St.COMPUTER_USE:
      return ["Using computer", "Used computer", "Use computer attempted"];
    case St.WRITE_SHELL_STDIN:
      return ["Sending input to shell", "Sent input to shell", "Send input to shell attempted"];
    case St.RECORD_SCREEN:
      return ["Recording", "Recorded", "Record attempted"];
    case St.REPORT_BUGFIX_RESULTS:
      return ["Reporting results", "Reported results", "Report results attempted"];
    case St.AI_ATTRIBUTION:
      return ["Learning from Cursor Blame", "Learned from Cursor Blame", "Learning from Cursor Blame attempted"];
    case St.MCP_AUTH:
      return ["Authenticating MCP server", "Authenticated MCP server", "MCP authentication attempted"];
    case St.CONNECT_SCM:
      return ["Connecting GitHub", "Connected GitHub", "GitHub connection attempted"];
    case St.REFLECT:
      return ["Reflecting", "Reflected", "Reflect attempted"];
    case St.SEND_TO_USER:
      return ["Sending message", "Sent message", "Send message attempted"];
    default:
      QL(t);
  }
}
var Zrg = L({
  "toolActionLabels.js"() {
    "use strict";

    E(), Lu(), gE(), Gl(), zo();
  }
});
function Jrg(t) {
  const e = ZAl(t);
  if (e !== null) return e;
  const r = t.replace(/\\/g, "/").replace(/\/+$/, "").replace(/\/SKILL\.md$/i, "").split("/").filter(Boolean);
  return r.length === 0 ? t.replace(/\.md$/i, "") : r[r.length - 1] ?? t.replace(/\.md$/i, "");
}
function xI0(t) {
  const e = t.replace(/\\/g, "/");
  return e.includes("/.cursor/skills-cursor/") ? "builtin" : e.includes("/.cursor/plugins/") || e.includes("/.claude/plugins/") ? "plugin" : e.includes("/.claude/skills/") ? "claude" : e.startsWith(".cursor/skills/") || e.startsWith(".agents/skills/") ? "workspace" : (e.includes("/.cursor/skills/") || e.includes("/.agents/skills/"), "unknown");
}
var esg = L({
  "skillTelemetry.js"() {
    "use strict";

    E(), Zrg();
  }
});
function AI0(t) {
  return {
    name: t.displayName,
    type: {
      case: "cursor_skill",
      filename: t.filename,
      content: ""
    },
    metadata: {
      cursorRuleFilename: t.filename
    }
  };
}
var RI0 = L({
  "cursorSkillMentionOption.js"() {
    "use strict";

    E();
  }
});
function PI0(t) {
  const e = Hp();
  e.set(Eys, []), e.set(FDi, !0);
  const n = ja(e, Eys),
    i = ja(e, FDi),
    r = c => e.set(FDi, c),
    s = c => e.set(tsg, c);
  jn(q_([t.isActive, t.existingRuleIds, t.existingSubagentNames, t.supportsSkills, t.supportsSubagents, t.includeCloudOnlyGlobalCommands, () => nYk(t.workspaceId?.(), t.workspaceFolders?.())], () => {
    if (!t.isActive()) {
      s({
        items: [],
        isLoading: !1
      });
      return;
    }
    let c = !1;
    r(!0), (async () => {
      try {
        const u = await Iwf({
          services: t.vsContext,
          existingRuleIds: t.existingRuleIds(),
          existingSubagentNames: t.existingSubagentNames(),
          supportsSkills: t.supportsSkills(),
          supportsSubagents: t.supportsSubagents(),
          onSelectOption: t.onSelectOption,
          includeCloudOnlyGlobalCommands: t.includeCloudOnlyGlobalCommands(),
          workspaceFolders: t.workspaceFolders?.()
        });
        c || s({
          items: u,
          isLoading: !1
        });
      } catch {
        c || s({
          items: [],
          isLoading: !1
        });
      }
    })(), Zn(() => {
      c = !0;
    });
  }));
  const o = vt(() => uYk(t.actions())),
    a = vt(() => dYk([...n(), ...o()], t.queryString()));
  return {
    sections: vt(() => {
      const c = t.queryString();
      if (!!c.length) {
        if (a().length > 0) return [{
          title: "Results",
          items: a()
        }];
        if (i()) return [];
        const d = c.replace(/^\//, "").trim();
        return d ? [{
          title: "Create",
          items: [{
            id: "create-skill-from-query",
            name: `Create /${d} skill`,
            description: "Define a new skill for the agent to use",
            type: "action",
            onSelect: () => {
              t.onSelectOption({
                case: "create_skill_from_query",
                skillName: d
              });
            }
          }]
        }] : [];
      }
      return hYk(a());
    }),
    isLoading: i
  };
}
var Eys,
  FDi,
  tsg,
  MI0 = L({
    "useSlashMenuSections.js"() {
      "use strict";

      E(), Fm(), _i(), uKt(), o_(), Eys = ys([]), FDi = ys(!0), tsg = ys(null, (t, e, n) => {
        e(Eys, n.items), e(FDi, n.isLoading);
      });
    }
  });
function DI0(t, e, n = {}) {
  const i = n.showNoOptionsMessage ?? !0;
  if (!Array.isArray(t)) return i ? [{
    type: "message",
    message: "No available options"
  }] : [];
  const r = [];
  let s = [],
    o,
    a = 0,
    l;
  for (const c of t) c && (c.isSlash === !0 && n.omitSlashOptions === !0 || (c.type === "staticheading" ? (s.length > 0 && (r.push({
    type: "items",
    title: o,
    items: e(s, a)
  }), a += s.length, s = []), o = c.name, l = c.name) : c.type === "divider" ? (s.length > 0 && (r.push({
    type: "items",
    title: o,
    items: e(s, a)
  }), a += s.length, s = [], o = void 0), r.push({
    type: "divider"
  })) : s.push(c)));
  return s.length > 0 && r.push({
    type: "items",
    title: o,
    items: e(s, a)
  }), t.length === 1 && t[0]?.type === "staticheading" ? [{
    type: "items",
    title: l,
    items: [],
    message: "No available options"
  }] : r.length === 0 ? i ? [{
    type: "message",
    message: "No available options"
  }] : [] : r;
}
function NI0(t) {
  let e = "New terminal";
  try {
    const n = t.map(r => {
      const s = /^Terminal (\d+)$/.exec(r.title || "");
      return s ? parseInt(s[1], 10) : 0;
    }).filter(r => !isNaN(r));
    e = `Terminal ${n.length > 0 ? Math.max(...n) + 1 : 1}`;
  } catch (n) {
    console.error("Error generating terminal name:", n);
  }
  return e;
}
var LI0 = L({
  "utils.js"() {
    "use strict";

    E();
  }
});
function OI0(t, e) {
  const n = t.metadata?.selectedOption?.selectionPrecursor?.uri;
  if (n) return n;
  const i = t.metadata?.selection;
  if (i && (i.type === Hx.File || i.type === Hx.Code) && i.selectionWithoutUuid?.uri) return st.revive(i.selectionWithoutUuid.uri);
  if (t.storedKey.startsWith("file:")) return st.parse(t.storedKey.substring(5));
  const r = e.fileSelections.find(o => o.uuid === t.storedKey);
  if (r) return st.revive(r.uri);
  const s = e.selections.find(o => o.uuid === t.storedKey);
  if (s) return st.revive(s.uri);
}
function FI0(t, e) {
  const n = t.cursorRulesService.getRule(e) ?? t.cursorRulesService.getAllRulesCached().find(i => i.filename === e);
  return {
    plugin: n?.plugin,
    marketplace: n?.marketplace,
    pluginId: n?.pluginId,
    marketplaceId: n?.marketplaceId
  };
}
async function BI0(t, e, n = !0) {
  if (t.selectionPrecursor === void 0) return {
    type: Hx.Failure,
    message: "No selection precursor"
  };
  const r = t.selectionPrecursor?.uri,
    s = r?.fsPath ?? r?.path;
  if (!r || !s) return {
    type: Hx.Failure,
    message: "Invalid file selection (missing URI)"
  };
  if (e.cursorIgnoreService.shouldIgnoreUriSync(t.selectionPrecursor.uri)?.type === "cursorIgnore") return {
    type: Hx.Failure,
    message: "File is ignored via .cursorignore"
  };
  if (zIl.test(s)) return {
    type: Hx.Image,
    imageUri: r
  };
  if (s.endsWith(".mdc")) return {
    type: Hx.CursorRule,
    selectionWithoutUuid: {
      filename: Yu(s)
    }
  };
  if (!n) {
    const l = e.modelService.getModel(r);
    if (l !== null) {
      if (l.getValueLength() > 1e6) return {
        type: Hx.Failure,
        message: "File too large - over 1M chars"
      };
    } else {
      const {
        size: c
      } = await e.fileService.stat(r);
      if (c > 2e6) return {
        type: Hx.Failure,
        message: "File too large"
      };
    }
  }
  const a = r;
  return {
    type: Hx.File,
    selectionWithoutUuid: {
      uri: a
    }
  };
}
async function UI0(t) {
  return t.secondaryText ? {
    type: Hx.Folder,
    selectionWithoutUuid: {
      relativePath: typeof t.secondaryText == "string" ? t.secondaryText : ""
    }
  } : {
    type: Hx.Failure,
    message: "No secondary text"
  };
}
async function jI0(t, e) {
  if (t.selectionPrecursor === void 0) return {
    type: Hx.Failure,
    message: "No selection precursor"
  };
  let n;
  t.selectionPrecursor.initialRange !== void 0 && (n = new zt(t.selectionPrecursor.initialRange.startLineNumber - 0, 1, t.selectionPrecursor.initialRange.endLineNumber + 0, 1));
  const i = await Zna(e.textModelService, t.selectionPrecursor.uri, n);
  return i === void 0 ? {
    type: Hx.Failure,
    message: "Unable to get code selection"
  } : {
    type: Hx.Code,
    selectionWithoutUuid: i
  };
}
async function nsg(t, e, n = !0) {
  return t.type === "file" ? await BI0(t, e, n) : t.type === "code" ? await jI0(t, e) : t.type === "folder" ? await UI0(t) : t.type === ro.git_diff ? {
    type: Hx.GitDiff,
    diff: t.diff
  } : {
    type: Hx.None
  };
}
function $I0(t, e, n, i) {
  if (e.removeMention && e.removeMention(i)) return;
  const r = t.selections.findIndex(d => d.uuid === i),
    s = t.fileSelections.findIndex(d => d.uuid === i),
    o = t.commits.findIndex(d => d.uuid === i),
    a = t.pullRequests.findIndex(d => d.uuid === i),
    l = t.folderSelections.findIndex(d => d.uuid === i),
    c = t.imageSelections.findIndex(d => d.uuid === i),
    u = t.links.findIndex(d => d.uuid === i);
  i === t.gitDiffUuid ? e.removeGitDiff() : i === t.diffToMainUuid ? e.removeDiffToMain() : r !== -1 ? e.removeSelection(r) : s !== -1 ? e.removeFileSelection(s) : o !== -1 ? e.removeCommit(o) : a !== -1 ? e.removePullRequest(a) : n in t.playwrightKeys ? e.removePlaywrightMcp?.() : n in t.currentFileKeys ? e.removeCurrentFile() : l !== -1 ? e.removeFolderSelection(l) : c !== -1 ? e.removeImage(c) : u !== -1 ? e.removeLink(i) : t.cursorCommandIds.some(d => d === i) ? e.removeCursorCommand(i) : e.removeDocs(i);
}