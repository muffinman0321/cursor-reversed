function ZOb(e, t) {
  if (!t) return null;
  if (e === ct.LIST_DIR && t.directoryPath) {
    if (Szi(t.directoryPath)) return ["Listing terminals", "Listed terminals", "List terminals attempted"];
    if (kKd(t.directoryPath)) return ["Listing agent transcripts", "Listed agent transcripts", "List agent transcripts attempted"];
  }
  if (e === ct.LIST_DIR_V2 && t.targetDirectory) {
    if (Szi(t.targetDirectory)) return ["Listing terminals", "Listed terminals", "List terminals attempted"];
    if (kKd(t.targetDirectory)) return ["Listing agent transcripts", "Listed agent transcripts", "List agent transcripts attempted"];
  }
  if (e === ct.READ_FILE && t.relativeWorkspacePath) {
    if (Wtt(t.relativeWorkspacePath)) return ["Reading terminal", "Read terminal", "Read terminal attempted"];
    if (SKd(t.relativeWorkspacePath)) return ["Reading agent transcript", "Read agent transcript", "Read agent transcript attempted"];
    if (mOp(t.relativeWorkspacePath)) {
      const n = wYo(t.relativeWorkspacePath);
      if (n) return [`Using ${n}`, `Used ${n}`, `Use ${n} attempted`];
    }
  }
  if (e === ct.READ_FILE_V2 && t.targetFile) {
    if (Wtt(t.targetFile)) return ["Reading terminal", "Read terminal", "Read terminal attempted"];
    if (SKd(t.targetFile)) return ["Reading agent transcript", "Read agent transcript", "Read agent transcript attempted"];
    if (mOp(t.targetFile)) {
      const n = wYo(t.targetFile);
      if (n) return [`Using ${n}`, `Used ${n}`, `Use ${n} attempted`];
    }
  }
  return null;
}
function QOb(e, t) {
  const n = ZOb(e, t);
  if (n) return n;
  switch (e) {
    case ct.READ_FILE:
      return ["Reading", "Read", "Read attempted"];
    case ct.READ_SEMSEARCH_FILES:
      return ["Searching", "Searched", "Search attempted"];
    case ct.SEMANTIC_SEARCH_FULL:
      return ["Searching", "Searched", "Search attempted"];
    case ct.RIPGREP_SEARCH:
    case ct.RIPGREP_RAW_SEARCH:
      return ["Grepping", "Grepped", "Grep attempted"];
    case ct.RUN_TERMINAL_COMMAND_V2:
      return ["Running command", "Ran command", "Run command attempted"];
    case ct.FETCH_RULES:
      return ["Fetching rules", "Fetched rules", "Fetch rules attempted"];
    case ct.LIST_DIR:
      return ["Listing", "Listed", "List attempted"];
    case ct.EDIT_FILE:
      return ["Editing", "Edited", "Edit attempted"];
    case ct.EDIT_FILE_V2:
      return ["Editing", "Edited", "Edit attempted"];
    case ct.FILE_SEARCH:
    case ct.GLOB_FILE_SEARCH:
      return ["Searching files", "Searched files", "Search files attempted"];
    case ct.DELETE_FILE:
      return ["Deleting", "Deleted", "Delete attempted"];
    case ct.REAPPLY:
      return ["Reapplying edit to", "Reapplied edit to", "Reapply edit attempted"];
    case ct.WEB_SEARCH:
      return ["Searching web", "Searched web", "Search web attempted"];
    case ct.WEB_FETCH:
      return ["Fetching", "Fetched", "Fetch attempted"];
    case ct.DEEP_SEARCH:
      return ["Deep searching for", "Deep searched for", "Deep search attempted"];
    case ct.MCP:
      return ["Running MCP", "Ran MCP", "Run MCP attempted"];
    case ct.GET_MCP_TOOLS:
      return ["Discovering MCP tools", "Discovered MCP tools", "Discover MCP tools attempted"];
    case ct.TASK:
    case ct.AWAIT_TASK:
      return ["Working on task", "Completed task", "Work on task attempted"];
    case ct.TASK_V2:
      return ["Working on task", "Completed task", "Work on task attempted"];
    case ct.AWAIT:
      return ["Waiting", "Waited", "Wait skipped"];
    case ct.UNSPECIFIED:
      return ["Processing request", "Processed request", "Process request attempted"];
    case ct.SEARCH_SYMBOLS:
      return ["Searching symbols", "Searched symbols", "Search symbols attempted"];
    case ct.BACKGROUND_COMPOSER_FOLLOWUP:
      return ["Following up in background", "Followed up in background", "Follow up in background attempted"];
    case ct.KNOWLEDGE_BASE:
      return ["Querying knowledge base for", "Found in knowledge base", "Query knowledge base attempted"];
    case ct.CREATE_DIAGRAM:
      return ["Creating diagram", "Created diagram", "Create diagram attempted"];
    case ct.GENERATE_IMAGE:
      return ["Generating image - may take a few minutes", "Generated image", "Attempted calling image generation api"];
    case ct.FIX_LINTS:
      return ["Fixing lints", "Fixed lints", "Fix lints attempted"];
    case ct.READ_LINTS:
      return ["Reading lints", "Read lints", "Read lints attempted"];
    case ct.GO_TO_DEFINITION:
      return ["Finding definition", "Found", "Find definition attempted"];
    case ct.TODO_READ:
      return ["Reading todos", "Read todos", "Read todos attempted"];
    case ct.TODO_WRITE:
      return ["Updating todos", "Updated todos", "Update todos attempted"];
    case ct.LIST_DIR_V2:
      return ["Listing", "Listed", "List attempted"];
    case ct.READ_FILE_V2:
      return ["Reading", "Read", "Read attempted"];
    case ct.LIST_MCP_RESOURCES:
      return ["Listing resources", "Listed resources", "List resources attempted"];
    case ct.READ_MCP_RESOURCE:
      return ["Reading", "Read", "Read attempted"];
    case ct.CALL_MCP_TOOL:
      return ["Calling MCP tool", "Called MCP tool", "Call MCP tool attempted"];
    case ct.APPLY_AGENT_DIFF:
      return ["Applying agent diff", "Applied agent diff", "Apply agent diff attempted"];
    case ct.CREATE_PLAN:
      return ["Creating plan", "Created plan", "Create plan attempted"];
    case ct.FETCH_PULL_REQUEST:
      return ["Fetching PR", "Fetched PR", "Fetch PR attempted"];
    case ct.READ_PROJECT:
      return ["Reading project", "Read project", "Read project attempted"];
    case ct.UPDATE_PROJECT:
      return ["Updating project", "Updated project", "Update project attempted"];
    case ct.ASK_QUESTION:
      return ["Asking", "Asked", "Ask attempted"];
    case ct.SWITCH_MODE:
      return ["Switching mode", "Switched mode", "Switch mode attempted"];
    case ct.COMPUTER_USE:
      return ["Using computer", "Used computer", "Use computer attempted"];
    case ct.WRITE_SHELL_STDIN:
      return ["Sending input to shell", "Sent input to shell", "Send input to shell attempted"];
    case ct.RECORD_SCREEN:
      return ["Recording", "Recorded", "Record attempted"];
    case ct.REPORT_BUGFIX_RESULTS:
      return ["Reporting results", "Reported results", "Report results attempted"];
    case ct.AI_ATTRIBUTION:
      return ["Learning from Cursor Blame", "Learned from Cursor Blame", "Learning from Cursor Blame attempted"];
    case ct.MCP_AUTH:
      return ["Authenticating MCP server", "Authenticated MCP server", "MCP authentication attempted"];
    case ct.CONNECT_SCM:
      return ["Connecting GitHub", "Connected GitHub", "GitHub connection attempted"];
    case ct.REFLECT:
      return ["Reflecting", "Reflected", "Reflect attempted"];
    case ct.SEND_TO_USER:
      return ["Sending message", "Sent message", "Send message attempted"];
    default:
      eN(e);
  }
}
function JOb(e) {
  const t = wYo(e);
  if (t !== null) return t;
  const r = e.replace(/\\/g, "/").replace(/\/+$/, "").replace(/\/SKILL\.md$/i, "").split("/").filter(Boolean);
  return r.length === 0 ? e.replace(/\.md$/i, "") : r[r.length - 1] ?? e.replace(/\.md$/i, "");
}
function eFb(e) {
  const t = e.replace(/\\/g, "/");
  return t.includes("/.cursor/skills-cursor/") ? "builtin" : t.includes("/.cursor/plugins/") || t.includes("/.claude/plugins/") ? "plugin" : t.includes("/.claude/skills/") ? "claude" : t.startsWith(".cursor/skills/") || t.startsWith(".agents/skills/") ? "workspace" : (t.includes("/.cursor/skills/") || t.includes("/.agents/skills/"), "unknown");
}
I();
function tFb(e) {
  return {
    name: e.displayName,
    type: {
      case: "cursor_skill",
      filename: e.filename,
      content: ""
    },
    metadata: {
      cursorRuleFilename: e.filename
    }
  };
}
VY(), I(), Hf(), ti(), T1t(), b_();
var CYo = To([]),
  jfr = To(!0),
  nFb = To(null, (e, t, n) => {
    t(CYo, n.items), t(jfr, n.isLoading);
  });
function iFb(e) {
  const t = Ug();
  t.set(CYo, []), t.set(jfr, !0);
  const n = $a(t, CYo),
    i = $a(t, jfr),
    r = l => t.set(jfr, l),
    s = l => t.set(nFb, l);
  sn(xv([e.isActive, e.existingRuleIds, e.existingSubagentNames, e.supportsSkills, e.supportsSubagents, e.includeCloudOnlyGlobalCommands, () => I0_(e.workspaceId?.(), e.workspaceFolders?.())], () => {
    if (!e.isActive()) {
      s({
        items: [],
        isLoading: !1
      });
      return;
    }
    let l = !1;
    r(!0), (async () => {
      try {
        const u = await NAh({
          services: e.vsContext,
          existingRuleIds: e.existingRuleIds(),
          existingSubagentNames: e.existingSubagentNames(),
          supportsSkills: e.supportsSkills(),
          supportsSubagents: e.supportsSubagents(),
          onSelectOption: e.onSelectOption,
          includeCloudOnlyGlobalCommands: e.includeCloudOnlyGlobalCommands(),
          workspaceFolders: e.workspaceFolders?.()
        });
        l || s({
          items: u,
          isLoading: !1
        });
      } catch {
        l || s({
          items: [],
          isLoading: !1
        });
      }
    })(), Rn(() => {
      l = !0;
    });
  }));
  const o = He(() => N0_(e.actions())),
    a = He(() => O0_([...n(), ...o()], e.queryString()));
  return {
    sections: He(() => {
      const l = e.queryString();
      if (!!l.length) {
        if (a().length > 0) return [{
          title: "Results",
          items: a()
        }];
        if (i()) return [];
        const h = l.replace(/^\//, "").trim();
        return h ? [{
          title: "Create",
          items: [{
            id: "create-skill-from-query",
            name: `Create /${h} skill`,
            description: "Define a new skill for the agent to use",
            type: "action",
            onSelect: () => {
              e.onSelectOption({
                case: "create_skill_from_query",
                skillName: h
              });
            }
          }]
        }] : [];
      }
      return F0_(a());
    }),
    isLoading: i
  };
}
Sc(), I();
function rFb(e, t, n = {}) {
  const i = n.showNoOptionsMessage ?? !0;
  if (!Array.isArray(e)) return i ? [{
    type: "message",
    message: "No available options"
  }] : [];
  const r = [];
  let s = [],
    o,
    a = 0,
    c;
  for (const l of e) l && (l.isSlash === !0 && n.omitSlashOptions === !0 || (l.type === "staticheading" ? (s.length > 0 && (r.push({
    type: "items",
    title: o,
    items: t(s, a)
  }), a += s.length, s = []), o = l.name, c = l.name) : l.type === "divider" ? (s.length > 0 && (r.push({
    type: "items",
    title: o,
    items: t(s, a)
  }), a += s.length, s = [], o = void 0), r.push({
    type: "divider"
  })) : s.push(l)));
  return s.length > 0 && r.push({
    type: "items",
    title: o,
    items: t(s, a)
  }), e.length === 1 && e[0]?.type === "staticheading" ? [{
    type: "items",
    title: c,
    items: [],
    message: "No available options"
  }] : r.length === 0 ? i ? [{
    type: "message",
    message: "No available options"
  }] : [] : r;
}
function sFb(e) {
  let t = "New terminal";
  try {
    const n = e.map(r => {
      const s = /^Terminal (\d+)$/.exec(r.title || "");
      return s ? parseInt(s[1], 10) : 0;
    }).filter(r => !isNaN(r));
    t = `Terminal ${n.length > 0 ? Math.max(...n) + 1 : 1}`;
  } catch (n) {
    console.error("Error generating terminal name:", n);
  }
  return t;
}
var gOp = Et("<i>"),
  oFb = Et('<div class="flex flex-col relative">');
function aFb(e, t) {
  const n = e.metadata?.selectedOption?.selectionPrecursor?.uri;
  if (n) return n;
  const i = e.metadata?.selection;
  if (i && (i.type === C1.File || i.type === C1.Code) && i.selectionWithoutUuid?.uri) return Ae.revive(i.selectionWithoutUuid.uri);
  if (e.storedKey.startsWith("file:")) return Ae.parse(e.storedKey.substring(5));
  const r = t.fileSelections.find(o => o.uuid === e.storedKey);
  if (r) return Ae.revive(r.uri);
  const s = t.selections.find(o => o.uuid === e.storedKey);
  if (s) return Ae.revive(s.uri);
}
function cFb(e, t) {
  const n = e.cursorRulesService.getRule(t) ?? e.cursorRulesService.getAllRulesCached().find(i => i.filename === t);
  return {
    plugin: n?.plugin,
    marketplace: n?.marketplace,
    pluginId: n?.pluginId,
    marketplaceId: n?.marketplaceId
  };
}
var lFb = e => {
  const t = xr(),
    [n, i] = $t(null),
    [r, s] = $t(void 0);
  sn(() => {
    if (e.selectedOption.selectionPrecursor) {
      const a = t.cursorIgnoreService.shouldIgnoreUriSync(e.selectedOption.selectionPrecursor.uri);
      s(a?.type === "cursorIgnore" ? a : void 0);
    } else s(void 0);
  });
  const o = () => {
    const a = e.getItemId,
      c = e.selectedIndex,
      l = e.optionsListRef;
    if (!l) return;
    const u = t.window.requestIdleCallback(() => {
      const h = t.window.document.getElementById(a(c));
      if (h && l) {
        const p = h.getBoundingClientRect(),
          g = l.getBoundingClientRect(),
          f = g.width + 3,
          v = c === 0 ? -2 : 0,
          b = p.top - g.top + v,
          y = Math.max(0, Math.min(b, g.height - 10));
        i({
          x: f,
          y
        });
      }
    });
    Rn(() => {
      u && t.window.cancelIdleCallback(u);
    });
  };
  return sn(() => {
    o();
  }), sn(xv(() => e.refreshPreviewTrigger(), () => {
    o();
  }, {
    defer: !0
  })), _e(Dt, {
    get when() {
      return n();
    },
    children: a => _e(COb, {
      type: "mention-option",
      get position() {
        return {
          isRelative: !0,
          x: a().x,
          y: a().y
        };
      },
      anchor: "top-left",
      animationType: "none",
      get nonBlockingRoot() {
        return `#${e.getItemId(e.selectedIndex)}`;
      },
      marginToNonBlockingRoot: 5,
      nonBlockingDirection: "horizontal",
      close: () => {},
      get mention() {
        return e.selectedOption;
      },
      minLines: HBu,
      maxLines: WBu,
      minHeight: GBu,
      maxHeight: jBu,
      get ignoreReason() {
        return r();
      },
      style: {
        width: "100%",
        "box-sizing": "border-box"
      }
    })
  });
};
async function uFb(e, t, n = !0) {
  if (e.selectionPrecursor === void 0) return {
    type: C1.Failure,
    message: "No selection precursor"
  };
  const r = e.selectionPrecursor?.uri,
    s = r?.fsPath ?? r?.path;
  if (!r || !s) return {
    type: C1.Failure,
    message: "Invalid file selection (missing URI)"
  };
  if (t.cursorIgnoreService.shouldIgnoreUriSync(e.selectionPrecursor.uri)?.type === "cursorIgnore") return {
    type: C1.Failure,
    message: "File is ignored via .cursorignore"
  };
  if (K2p.test(s)) return {
    type: C1.Image,
    imageUri: r
  };
  if (s.endsWith(".mdc")) return {
    type: C1.CursorRule,
    selectionWithoutUuid: {
      filename: du(s)
    }
  };
  if (!n) {
    const c = t.modelService.getModel(r);
    if (c !== null) {
      if (c.getValueLength() > 1e6) return {
        type: C1.Failure,
        message: "File too large - over 1M chars"
      };
    } else {
      const {
        size: l
      } = await t.fileService.stat(r);
      if (l > 2e6) return {
        type: C1.Failure,
        message: "File too large"
      };
    }
  }
  const a = r;
  return {
    type: C1.File,
    selectionWithoutUuid: {
      uri: a
    }
  };
}
async function dFb(e) {
  return e.secondaryText ? {
    type: C1.Folder,
    selectionWithoutUuid: {
      relativePath: typeof e.secondaryText == "string" ? e.secondaryText : ""
    }
  } : {
    type: C1.Failure,
    message: "No secondary text"
  };
}
async function hFb(e, t) {
  if (e.selectionPrecursor === void 0) return {
    type: C1.Failure,
    message: "No selection precursor"
  };
  let n;
  e.selectionPrecursor.initialRange !== void 0 && (n = new _t(e.selectionPrecursor.initialRange.startLineNumber - 0, 1, e.selectionPrecursor.initialRange.endLineNumber + 0, 1));
  const i = await GEi(t.textModelService, e.selectionPrecursor.uri, n);
  return i === void 0 ? {
    type: C1.Failure,
    message: "Unable to get code selection"
  } : {
    type: C1.Code,
    selectionWithoutUuid: i
  };
}
async function fOp(e, t, n = !0) {
  return e.type === "file" ? await uFb(e, t, n) : e.type === "code" ? await hFb(e, t) : e.type === "folder" ? await dFb(e) : e.type === Xr.git_diff ? {
    type: C1.GitDiff,
    diff: e.diff
  } : {
    type: C1.None
  };
}
function pFb(e, t, n, i) {
  if (t.removeMention && t.removeMention(i)) return;
  const r = e.selections.findIndex(h => h.uuid === i),
    s = e.fileSelections.findIndex(h => h.uuid === i),
    o = e.commits.findIndex(h => h.uuid === i),
    a = e.pullRequests.findIndex(h => h.uuid === i),
    c = e.folderSelections.findIndex(h => h.uuid === i),
    l = e.imageSelections.findIndex(h => h.uuid === i),
    u = e.links.findIndex(h => h.uuid === i);
  i === e.gitDiffUuid ? t.removeGitDiff() : i === e.diffToMainUuid ? t.removeDiffToMain() : r !== -1 ? t.removeSelection(r) : s !== -1 ? t.removeFileSelection(s) : o !== -1 ? t.removeCommit(o) : a !== -1 ? t.removePullRequest(a) : n in e.playwrightKeys ? t.removePlaywrightMcp?.() : n in e.currentFileKeys ? t.removeCurrentFile() : c !== -1 ? t.removeFolderSelection(c) : l !== -1 ? t.removeImage(l) : u !== -1 ? t.removeLink(i) : e.cursorCommandIds.some(h => h === i) ? t.removeCursorCommand(i) : t.removeDocs(i);
}