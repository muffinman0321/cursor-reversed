function TJg(e) {
  if (e.decision.paths.length === 0) return {
    applied: !0
  };
  let t = !1;
  for (const r of e.decision.paths) {
    const s = e.newlyCreatedFilePaths.has(r),
      o = e.existingActiveCanvas?.path === r;
    if (!s || !o) {
      t = !0;
      break;
    }
  }
  const n = e.decision.paths[e.decision.paths.length - 1],
    i = {
      path: n,
      firstMentionPairIndex: CJg(n, e.existingActiveCanvas, e.headers, e.isHuman)
    };
  try {
    e.applyActiveCanvas(i, t);
  } catch (r) {
    return {
      applied: !1,
      error: r
    };
  }
  for (const r of e.decision.paths) e.handledPaths.add(r);
  return {
    applied: !0
  };
}
async function Bul(e) {
  const t = jue(e.activeCanvas);
  return t ? (await e.fileExists(t.path)) ? {
    cleared: !1,
    reason: "file_exists"
  } : (e.clearActiveCanvas(), {
    cleared: !0
  }) : {
    cleared: !1,
    reason: "no_active_canvas"
  };
}
function EJg(e) {
  if (!e.activeCanvas) return {
    cleared: !1,
    reason: "no_active_canvas"
  };
  const t = e.activeCanvas.path;
  return Rvt(t, e.deletedResource.fsPath) ? e.clearActiveCanvas(t) ? {
    cleared: !0
  } : {
    cleared: !1,
    reason: "active_canvas_changed"
  } : {
    cleared: !1,
    reason: "different_file_deleted"
  };
}
var w0e,
  Rgs,
  Uul,
  Mgs,
  $ul,
  Dgs,
  Hul,
  Wul,
  Gul,
  OEi,
  Pgs,
  jul,
  Vul,
  S2 = W({
    "canvas.js"() {
      "use strict";

      I(), Sc(), ga(), qn(), Ls(), Qt(), eo(), QXe(), w0e = ".canvas.tsx", Rgs = ".canvas.bundle.gz", Uul = "canvases", Mgs = "canvas.shareCanvas", $ul = /(?:^|\/)artifacts\/canvases\/[^/]+\.canvas\.bundle\.gz$/i, Dgs = "canvas.shareKeySalt", Hul = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i, Wul = new RegExp(`^${KC(Ise)}/(?:${KC(Uwn)}|${KC(Pms)})/${KC(W9t)}/(?:[^/]+/)?[^/]+\\.canvas\\.tsx$`), Gul = /(?:^|\/)[^/]+\/files\/canvases\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/source\.canvas\.tsx$/i, OEi = /^[A-Za-z]:\//, Pgs = "canvas-", jul = ".canvas.data.json", Vul = "Context Usage";
    }
  }),
  qul,
  IJg = W({
    "types.js"() {
      "use strict";

      I(), qul = class {
        constructor(e) {
          this.key = e;
        }
        setRefElement() {}
      };
    }
  });
function FEi(e) {
  return e ? typeof e == "object" && e.case === "cursor_command" || typeof e == "object" && e.case === "menu_action" || typeof e == "object" && e.case === "subagent" || typeof e == "object" && e.case === "cursor_skill" ? !0 : Yul.includes(e) : !1;
}
function xJg(e) {
  return e ? typeof e == "object" && e.case === "cursor_command" : !1;
}
function AJg(e) {
  return typeof e == "object" && e !== null && "case" in e && e.case === "subagent";
}
function zul(e) {
  return typeof e == "object" && e !== null && "case" in e && e.case === "cursor_skill";
}
var Xr,
  Kul,
  x$,
  Yul,
  hw,
  Xul,
  Kwn,
  BEi,
  Ywn,
  Dvt,
  Xwn,
  VY = W({
    "types.js"() {
      "use strict";

      I(), eo(), IJg(), Xr = (e => (e.none = "none", e.doc = "doc", e.code = "code", e.file = "file", e.folder = "folder", e.git_commit = "commits", e.git_pr = "pr", e.git_diff = "diffs", e.git = "git", e.heading = "heading", e.staticheading = "staticheading", e.divider = "divider", e.link = "link", e.current_file = "current_file", e.toggle_commit_options = "toggle_commit_options", e.commit_notes = "commit_notes", e.image = "image", e.composer = "composer", e.reset = "reset", e.summarize = "summarize", e.bugbot = "bugbot", e.files_and_folders = "files_and_folders", e.more = "more", e.terminal = "terminal", e.terminal_selection = "terminal_selection", e.review_changes = "review_changes", e.playwright_mcp = "playwright_mcp", e.open_browser = "open_browser", e.ui_element = "ui-element", e.cursor_command = "cursor_command", e.pr_diff = "pr_diff", e.projects = "projects", e.current_pr = "current_pr", e.browser = "browser", e.mcp_attachment = "mcp-attachment", e.agent_store = "agent_store", e))(Xr || {}), Kul = ["code", "file", "folder", "files_and_folders", "git", "composer", "reset", "summarize", "terminal", "playwright_mcp", "projects"], x$ = {
        code: "Code",
        file: "Files",
        folder: "Folders",
        git: "Commits",
        commit_notes: "Commit History",
        composer: "Past Chats",
        reset: "Reset",
        summarize: "Summarize",
        bugbot: "Agent Review",
        open_browser: "Open Browser",
        files_and_folders: "Files & Folders",
        terminal: "Terminals",
        playwright_mcp: "Browser",
        projects: "Projects"
      }, Yul = ["reset", "summarize", "bugbot", "open_browser"], hw = class VYm extends qul {
        constructor(t, n, i, r, s, o, a, c, l, u, h) {
          super(t), this.type = i, this.selectionPrecursor = s, this.docSelection = o, this.secondaryText = a, this.onSettingClick = c, this.payload = l, this.id = zn(), this.name = t, this.picture = n, this._score = r, this.sizeBytes = u, this.aliases = h, this.isSlash = FEi(i), l && (this.pr = l.pr, this.commit = l.commit, this.diff = l.diff, this.composerId = l.composerId, this.cursorRuleFilename = l.cursorRuleFilename, this.cursorCommand = l.cursorCommand, this.terminalFile = l.terminalFile, this.terminalSelection = l.terminalSelection, this.consoleLog = l.consoleLog, this.browserSelection = l.browserSelection, this.agentStore = l.agentStore, this.isLoadMore = l.isLoadMore, this.tooltip = l.tooltip);
        }
        overrideScore(t) {
          this._score = t;
        }
        set score(t) {
          this._score = t;
        }
        get score() {
          return this._score;
        }
        clone() {
          return new VYm(this.name, this.picture, this.type, this._score, this.selectionPrecursor, this.docSelection, this.secondaryText, this.onSettingClick, this.payload, this.sizeBytes, this.aliases);
        }
      }, Xul = {
        "cmd-k": ["cmdKDefinitions"],
        generic: [],
        "terminal-cmd-k": []
      }, Kwn = {
        insertTextSearch: () => {},
        selectedTextSearches: [],
        removeTextSearch: () => {},
        insertDocs: () => {},
        selectedDocs: [],
        removeDocs: () => {},
        insertSelection: () => {},
        selections: [],
        removeSelection: () => {},
        insertFileSelection: () => {},
        fileSelections: [],
        removeFileSelection: () => {},
        replaceFileSelections: () => {},
        insertImage: () => {},
        imageSelections: [],
        removeImage: () => {},
        insertBrowserSelection: () => {},
        browserSelections: [],
        removeBrowserSelection: () => {},
        insertCommit: () => {},
        commits: [],
        removeCommit: () => {},
        insertPullRequest: () => {},
        pullRequests: [],
        removePullRequest: () => {},
        insertGitDiff: () => {},
        removeGitDiff: () => {},
        gitDiffUuid: void 0,
        insertDiffToMain: () => {},
        removeDiffToMain: () => {},
        diffToMainUuid: void 0,
        addCurrentFile: () => {},
        removeCurrentFile: () => {},
        addPlaywrightMcp: () => {},
        removePlaywrightMcp: () => {},
        insertFolderSelection: () => {},
        folderSelections: [],
        removeFolderSelection: () => {},
        mentionIdToDelete: null,
        setMentionIdToDelete: () => {},
        insertLink: () => {},
        linksSelections: [],
        removeLink: () => {},
        removeMention: () => !1,
        insertComposer: () => {},
        composers: [],
        removeComposer: () => {},
        insertCursorRule: () => {},
        cursorRuleIds: [],
        removeCursorRule: () => {},
        insertCursorCommand: () => {},
        cursorCommandIds: [],
        removeCursorCommand: () => {},
        insertSubagent: () => {},
        subagentSelections: [],
        removeSubagent: () => {},
        addUiElement: () => {},
        removeUiElement: () => {},
        insertWorkflow: () => {},
        removeWorkflow: () => {}
      }, BEi = "Commit (Diff of Working State)", Ywn = "Branch (Diff with Main)", Dvt = 32, Xwn = 3;
    }
  });
function Zwn(e) {
  const t = e;
  return !!t && typeof t.getSelection == "function" && !!t.onDidChangeSelection;
}
function Lgs(e) {
  const t = e;
  return !!t && typeof t.getScrollPosition == "function" && typeof t.setScrollPosition == "function" && !!t.onDidChangeScroll;
}
function Y9t(e, t, n) {
  for (const i of n.visibleEditorPanes) if (i.group.id === t && e.matches(i.input)) return i.getViewState();
}
function A$(e) {
  if (oy(e)) return !1;
  const t = e;
  return Ae.isUri(t?.resource);
}
function VV(e) {
  if (oy(e)) return !1;
  const t = e;
  return t?.original !== void 0 && t.modified !== void 0;
}
function X9t(e) {
  if (oy(e)) return !1;
  const t = e;
  return !t || t.resources && !Array.isArray(t.resources) ? !1 : !!t.resources || !!t.multiDiffSource;
}
function Z9t(e) {
  if (oy(e)) return !1;
  const t = e;
  return Array.isArray(t?.resources) && t.resources.every(n => Ae.isUri(n));
}
function C0e(e) {
  if (oy(e) || VV(e)) return !1;
  const t = e;
  return t?.primary !== void 0 && t.secondary !== void 0;
}
function Zul(e) {
  if (oy(e)) return !1;
  const t = e;
  return t ? t.resource === void 0 || t.resource.scheme === ft.untitled || t.forceUntitled === !0 : !1;
}
function $ve(e) {
  if (oy(e)) return !1;
  const t = e;
  return Ae.isUri(t?.base?.resource) && Ae.isUri(t?.input1?.resource) && Ae.isUri(t?.input2?.resource) && Ae.isUri(t?.result?.resource);
}
function oy(e) {
  return e instanceof $gs;
}
function RJg(e) {
  const t = e;
  return Ae.isUri(t?.preferredResource);
}
function Qul(e) {
  const t = e;
  return oy(t?.primary) && oy(t?.secondary);
}
function Ngs(e) {
  const t = e;
  return oy(t?.modified) && oy(t?.original);
}
function Ogs(e, t, n, i, r) {
  return e6t(i, [uh({
    id: "workbench.action.openLargeFile",
    label: k(4356, null),
    run: () => {
      const s = {
        ...n,
        limits: {
          size: Number.MAX_VALUE
        }
      };
      e.openEditor(t, s);
    }
  }), uh({
    id: "workbench.action.configureEditorLargeFileConfirmation",
    label: k(4357, null),
    run: () => r.openUserSettings({
      query: "workbench.editorLargeFileConfirmation"
    })
  })], {
    forceMessage: !0,
    forceSeverity: Ws.Warning
  });
}
function Pvt(e) {
  return oy(e?.editor);
}
function Q9t(e) {
  const t = e;
  return Pvt(e) && t?.group !== void 0;
}
function Fgs(e) {
  const t = e;
  return typeof t?.groupId == "number" && oy(t.editor);
}
function UEi(e) {
  return typeof e?.groupId == "number";
}
function Bgs(e, t, n, i) {
  if (!e.isSticky(t)) return !1;
  switch (i.preventPinnedEditorClose) {
    case "keyboardAndMouse":
      return n === 2 || n === 1;
    case "mouse":
      return n === 2;
    case "keyboard":
      return n === 1;
  }
  return !1;
}
async function $Ei(e, t, n) {
  return !e || !e.length ? [] : await Promise.all(e.map(async i => {
    const r = Ae.revive(i.fileUri);
    if (!r) {
      n.info("Cannot resolve the path because it is not valid.", i);
      return;
    }
    if (!(await t.canHandleResource(r))) {
      n.info("Cannot resolve the path because it cannot be handled", i);
      return;
    }
    let o = i.exists,
      a = i.type;
    if (typeof o != "boolean" || typeof a != "number") try {
      a = (await t.stat(r)).isDirectory ? GP.Directory : GP.Unknown, o = !0;
    } catch (l) {
      n.error(l), o = !1;
    }
    if (!o && i.openOnlyIfExists) {
      n.info("Cannot resolve the path because it does not exist", i);
      return;
    }
    if (a === GP.Directory) {
      n.info("Cannot resolve the path because it is a directory", i);
      return;
    }
    const c = {
      ...i.options,
      pinned: !0
    };
    return o ? {
      resource: r,
      options: c
    } : {
      resource: r,
      options: c,
      forceUntitled: !0
    };
  }));
}
function Qwn(e) {
  const t = e;
  if (!t) return !1;
  const n = t;
  if (n.modified) return Qwn(n.modified);
  const i = t;
  return !!(i.contributionsState && i.viewState && Array.isArray(i.cursorState));
}
function J9t(e) {
  return cki(e);
}
function e6t(e, t, n) {
  const i = I3t(e, t);
  return i.forceMessage = n?.forceMessage, i.forceSeverity = n?.forceSeverity, i.allowDialog = n?.allowDialog, i;
}
var Bh,
  yS,
  Jul,
  HEi,
  Ugs,
  edl,
  U5,
  $gs,
  qV,
  Qd,
  tdl,
  Jwn,
  Cd,
  ndl,
  Nc = W({
    "editor.js"() {
      "use strict";

      I(), ut(), Ir(), Qt(), we(), nt(), pr(), Wi(), hi(), GS(), zo(), Zp(), Bh = {
        EditorPane: "workbench.contributions.editors",
        EditorFactory: "workbench.contributions.editor.inputFactories"
      }, yS = {
        id: "default",
        displayName: k(4354, null),
        providerDisplayName: k(4355, null)
      }, Jul = "workbench.editor.sidebysideEditor", HEi = "workbench.editors.textDiffEditor", Ugs = "workbench.editors.binaryResourceDiffEditor", edl = class {
        constructor() {
          this.mapIdToSaveSource = new Map();
        }
        registerSource(e, t) {
          let n = this.mapIdToSaveSource.get(e);
          return n || (n = {
            source: e,
            label: t
          }, this.mapIdToSaveSource.set(e, n)), n.source;
        }
        getSourceLabel(e) {
          return this.mapIdToSaveSource.get(e)?.label ?? e;
        }
      }, U5 = new edl(), $gs = class extends Ee {}, qV = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.REPLACE = 1] = "REPLACE", e[e.MOVE = 2] = "MOVE", e[e.UNPIN = 3] = "UNPIN", e))(qV || {}), Qd = (e => (e[e.PRIMARY = 1] = "PRIMARY", e[e.SECONDARY = 2] = "SECONDARY", e[e.BOTH = 3] = "BOTH", e[e.ANY = 4] = "ANY", e))(Qd || {}), tdl = class {
        getOriginalUri(e, t) {
          if (!e) return;
          if ($ve(e)) return Cd.getOriginalUri(e.result, t);
          if (t?.supportSideBySide) {
            const {
              primary: i,
              secondary: r
            } = this.getSideEditors(e);
            if (i && r) {
              if (t?.supportSideBySide === 3) return {
                primary: this.getOriginalUri(i, {
                  filterByScheme: t.filterByScheme
                }),
                secondary: this.getOriginalUri(r, {
                  filterByScheme: t.filterByScheme
                })
              };
              if (t?.supportSideBySide === 4) return this.getOriginalUri(i, {
                filterByScheme: t.filterByScheme
              }) ?? this.getOriginalUri(r, {
                filterByScheme: t.filterByScheme
              });
              e = t.supportSideBySide === 1 ? i : r;
            }
          }
          if (VV(e) || X9t(e) || C0e(e) || $ve(e) || Z9t(e)) return;
          const n = RJg(e) ? e.preferredResource : e.resource;
          return !n || !t || !t.filterByScheme ? n : this.filterUri(n, t.filterByScheme);
        }
        getSideEditors(e) {
          return Qul(e) || C0e(e) ? {
            primary: e.primary,
            secondary: e.secondary
          } : Ngs(e) || VV(e) ? {
            primary: e.modified,
            secondary: e.original
          } : {
            primary: void 0,
            secondary: void 0
          };
        }
        getCanonicalUri(e, t) {
          if (!e) return;
          if ($ve(e)) return Cd.getCanonicalUri(e.result, t);
          if (t?.supportSideBySide) {
            const {
              primary: i,
              secondary: r
            } = this.getSideEditors(e);
            if (i && r) {
              if (t?.supportSideBySide === 3) return {
                primary: this.getCanonicalUri(i, {
                  filterByScheme: t.filterByScheme
                }),
                secondary: this.getCanonicalUri(r, {
                  filterByScheme: t.filterByScheme
                })
              };
              if (t?.supportSideBySide === 4) return this.getCanonicalUri(i, {
                filterByScheme: t.filterByScheme
              }) ?? this.getCanonicalUri(r, {
                filterByScheme: t.filterByScheme
              });
              e = t.supportSideBySide === 1 ? i : r;
            }
          }
          if (VV(e) || X9t(e) || C0e(e) || $ve(e) || Z9t(e)) return;
          const n = e.resource;
          return !n || !t || !t.filterByScheme ? n : this.filterUri(n, t.filterByScheme);
        }
        filterUri(e, t) {
          if (Array.isArray(t)) {
            if (t.some(n => e.scheme === n)) return e;
          } else if (t === e.scheme) return e;
        }
      }, Jwn = (e => (e[e.UNKNOWN = 0] = "UNKNOWN", e[e.KEYBOARD = 1] = "KEYBOARD", e[e.MOUSE = 2] = "MOUSE", e))(Jwn || {}), Cd = new tdl(), ndl = class {
        constructor() {
          this.editorSerializerConstructors = new Map(), this.editorSerializerInstances = new Map();
        }
        start(e) {
          const t = this.instantiationService ??= e.get(wt);
          for (const [n, i] of this.editorSerializerConstructors) this.createEditorSerializer(n, i, t);
          this.editorSerializerConstructors.clear();
        }
        createEditorSerializer(e, t, n) {
          const i = n.createInstance(t);
          this.editorSerializerInstances.set(e, i);
        }
        registerFileEditorFactory(e) {
          if (this.fileEditorFactory) throw new Error("Can only register one file editor factory.");
          this.fileEditorFactory = e;
        }
        getFileEditorFactory() {
          return al(this.fileEditorFactory);
        }
        registerEditorSerializer(e, t) {
          if (this.editorSerializerConstructors.has(e) || this.editorSerializerInstances.has(e)) throw new Error(`A editor serializer with type ID '${e}' was already registered.`);
          return this.instantiationService ? this.createEditorSerializer(e, t, this.instantiationService) : this.editorSerializerConstructors.set(e, t), en(() => {
            this.editorSerializerConstructors.delete(e), this.editorSerializerInstances.delete(e);
          });
        }
        getEditorSerializer(e) {
          return this.editorSerializerInstances.get(typeof e == "string" ? e : e.typeId);
        }
      }, yn.add(Bh.EditorFactory, new ndl());
    }
  });
function idl(e) {
  const t = e;
  return oy(t?.editor) && oy(t?.replacement);
}
function Hgs(e) {
  const t = e;
  return !!t && typeof t.id == "number" && Array.isArray(t.editors);
}
function cDe(e) {
  return e.getValue("workbench.editor.openSideBySideDirection") === "down" ? 1 : 3;
}
var ys,
  Gc = W({
    "editorGroupsService.js"() {
      "use strict";

      I(), nt(), Nc(), ys = vn("editorGroupsService");
    }
  });
function MJg(e) {
  return typeof e == "number" || Hgs(e);
}
var hn,
  f1,
  cb,
  WEi,
  $i = W({
    "editorService.js"() {
      "use strict";

      I(), nt(), Gc(), hn = vn("editorService"), f1 = -1, cb = -2, WEi = -3;
    }
  });
function PI(e) {
  return JSON.parse(JSON.stringify(e));
}
function DJg(e) {
  const t = PI(e);
  return delete t.selectedDocuments, delete t.mentions?.selectedDocuments, delete t.selectedVideos, delete t.mentions?.selectedVideos, t;
}
function Wgs(e) {
  return Ae.revive(e.uri).toString();
}
function PJg(e) {
  if (e.toLowerCase().startsWith(`${ft.file}:`)) try {
    return Ae.parse(e);
  } catch {
    return;
  }
}
function Lvt(e, t, n) {
  switch (e) {
    case "file":
      {
        const i = t;
        if (!i) return n;
        try {
          const r = Ae.revive(i.uri);
          return r.fsPath || r.path;
        } catch {
          return n;
        }
      }
    case "commit":
      if (t?.sha) {
        const i = t;
        return `Commit: ${i.sha.slice(0, 7)} "${i.message}"`;
      }
      return;
    case "pr":
      if (t?.number) {
        const i = t;
        return i.title ? `PR #${i.number}: ${i.title}` : `Pull Request #${i.number}`;
      }
      return;
    case "diff":
      return "Current changes in the repository";
    case "diffToMain":
      return "Changes from current branch to main branch";
    case "image":
      return "Image";
    case "attachedFile":
      return t?.path || n;
    case "video":
      return t?.path || n;
    case "web":
      return "Enable web search capability";
    case "folder":
      return t?.relativePath || n;
    case "terminalFile":
      return t?.uri?.path || n;
    case "terminal":
      if (t?.range) {
        const i = t;
        return `Terminal selection from line ${i.range.selectionStartLineNumber} to ${i.range.positionLineNumber}`;
      }
      return n;
    case "composer":
      return n ? `Composer: ${n}` : "Composer";
    case "cursorRules":
      return `Cursor rule: ${t || n}`;
    case "ideEditorsState":
      return "hello world";
    case "docs":
      return `Documentation: ${n || t}`;
    case "cursorCommand":
      return `Command: ${n || t}`;
    default:
      return n;
  }
}
function t6t(e) {
  if (e === void 0) return;
  const t = e.split(`
`),
    n = t.filter(s => s.trim().length > 0),
    i = Math.min(...n.map(s => s.search(/\S|$/)));
  return t.map(s => s.trim().length === 0 ? s : s.slice(i)).join(`
`);
}
async function GEi(e, t, n) {
  let i;
  try {
    i = await e.createModelReference(t);
    const r = i.object.textEditorModel;
    let s;
    n === void 0 ? s = r.getFullModelRange() : s = n;
    const o = Math.max(s.startLineNumber, 1),
      a = Math.max(s.startColumn, 1),
      c = Math.min(s.endLineNumber, r.getLineCount()),
      l = Math.min(r.getLineMaxColumn(c), s.endColumn),
      u = new _t(o, a, c, l);
    return await Ggs({
      model: r,
      inBoundsSelectionRange: u
    });
  } finally {
    i?.dispose();
  }
}
async function Ggs({
  model: e,
  inBoundsSelectionRange: t
}) {
  let n, i, r;
  return i = e?.getValueInRange(t), n = t6t(i), n = `\`\`\`${e?.getLanguageIdAtPosition(t.startLineNumber, t.startColumn) ?? ""}
${n ?? ""}
\`\`\``, r = e?.uri, {
    text: n,
    rawText: i,
    range: {
      selectionStartLineNumber: t.startLineNumber,
      selectionStartColumn: t.startColumn,
      positionLineNumber: t.endLineNumber,
      positionColumn: t.endColumn
    },
    uri: r
  };
}
function jgs(e, t, n) {
  if (n = n ?? !0, !e || e?.isEmpty()) return;
  let i = e;
  n && (i = i.setStartPosition(e.startLineNumber, 1));
  const r = t?.getLineMaxColumn(e.endLineNumber) ?? e.endColumn;
  return n && (i = i.setEndPosition(e.endLineNumber, r)), i;
}
async function rdl(e, t, n) {
  let i = n ?? e.getLastActiveFileEditor()?.getControl(),
    r,
    s,
    o,
    a;
  if (i) {
    let c;
    if ("activeCodeEditor" in i && (i = i.activeCodeEditor), Wp(i)) c = i.getModel() ?? void 0, t ? r = t : r = jgs(i.getSelection() ?? void 0, c);else if (XP(i)) {
      const l = i.getModel();
      l && (c = l.modified, r = jgs(i.getSelection() ?? void 0, l.modified));
    }
    if (r === void 0) return;
    if (o = c?.getValueInRange(r), a = c?.uri, s = t6t(o), s) {
      let l = c?.getLanguageId();
      l || (l = c?.getLanguageIdAtPosition(r.startLineNumber, r.startColumn) ?? ""), s = `\`\`\`${l}
${s ?? ""}
\`\`\``;
    } else return;
  } else return;
  if (s && r && a) return {
    text: s,
    rawText: o,
    range: {
      selectionStartLineNumber: r.startLineNumber,
      selectionStartColumn: r.startColumn,
      positionLineNumber: r.endLineNumber,
      positionColumn: r.endColumn
    },
    uri: a
  };
}
async function LJg(e, t, n) {
  let i = n ?? e.getLastActiveFileEditor()?.getControl() ?? t.getActiveCodeEditor() ?? t.getFocusedCodeEditor() ?? null;
  if (!i) return [];
  const r = [];
  let s, o;
  if (i && "activeCodeEditor" in i && (i = i.activeCodeEditor), Wp(i)) s = i.getModel() ?? void 0, o = i.getSelections() ?? void 0;else if (XP(i)) {
    const a = i.getModel();
    a && (s = a.modified, o = i.getSelections() ?? void 0);
  }
  if (!s || !o || o.length === 0) return r;
  for (const a of o) {
    const c = jgs(a, s);
    if (!c) continue;
    let l = s.getValueInRange(c);
    const u = s.uri;
    let h = t6t(l);
    if (!h) continue;
    let p = s.getLanguageId();
    p || (p = s.getLanguageIdAtPosition(c.startLineNumber, c.startColumn) ?? ""), h = `\`\`\`${p}
${h ?? ""}
\`\`\``, r.push({
      text: h,
      rawText: l,
      range: {
        selectionStartLineNumber: c.startLineNumber,
        selectionStartColumn: c.startColumn,
        positionLineNumber: c.endLineNumber,
        positionColumn: c.endColumn
      },
      uri: u
    });
  }
  return r;
}
async function NJg(e) {
  let t = e.text;
  const n = e.range;
  let i = e.languageId;
  const r = e.uri;
  let s = t6t(t);
  if (s) s = `\`\`\`${i}
${s ?? ""}
\`\`\``;else return;
  if (s && n) return {
    text: s,
    rawText: t,
    range: n,
    uri: r ?? zgs
  };
}
async function sdl(e, t) {
  const n = await GEi(e, Ae.revive(t.uri));
  if (n !== void 0) return {
    ...n,
    uuid: t.uuid,
    summarizationStrategy: t.summarizationStrategy
  };
}
async function odl(e, t, n) {
  const i = Ae.parse(n.docId + "_pages");
  let r = await e.getPages({
    docIdentifier: n.docId
  });
  const s = r.pages.reduce((a, c, l) => (c !== "" && a.push({
    page: c,
    url: r.pageUrls[l]
  }), a), []);
  let o = "";
  return s.length > 0 && (o = s.map(c => `
- [${c.page}](${c.url})`).join("")), {
    name: n.name,
    uuid: n.uuid,
    text: o,
    uri: i,
    url: n.url,
    doc: t.applicationUserPersistentStorage.personalDocs.find(a => a.identifier === n.docId)
  };
}
async function adl(e, t) {
  let n;
  t == Fve.DIFF_FROM_BRANCH_TO_MAIN ? n = await e.getDiffDetailsFromGitDiff({
    gitDiff: void 0,
    gitDiffFromBranchToMain: !0
  }) : n = await e.getDiffDetailsFromGitDiff({
    gitDiff: !0,
    gitDiffFromBranchToMain: void 0
  });
  let i = "",
    r = [];
  for (const s of n) {
    s.diffType === Fve.DIFF_FROM_BRANCH_TO_MAIN ? i = Ywn : s.diffType === Fve.DIFF_TO_HEAD && (i = BEi);
    for (const o of s.diffs) r.push(o);
  }
  return {
    title: i,
    diffs: r
  };
}
async function OJg(e, t) {
  const n = [t],
    i = await e.getCommitDetailsFromPartialCommits(n);
  let r = [];
  if (i.length === 0) return {
    title: "",
    diffs: r
  };
  const s = i[0];
  for (const o of s.diff) r.push(o);
  return {
    title: s.message,
    diffs: r
  };
}
async function cdl(e, t) {
  const n = e.getInstanceFromResource(t);
  if (!n || !n.xterm) return;
  let i = "",
    r = 0,
    s = 0;
  for (const h of n.xterm.getBufferReverseIterator()) {
    if (i.length + h.length > ddl) break;
    i = h + (i ? `
` + i : ""), r++, r === 1 && (s = h.length);
  }
  const o = n.xterm.getBufferLength(),
    a = Math.max(1, o - r + 1),
    c = o,
    l = n.resource,
    u = l ? {
      scheme: l.scheme,
      authority: l.authority,
      path: l.path,
      query: l.query,
      fragment: l.fragment
    } : zgs;
  return {
    text: `\`\`\`bash
${i}
\`\`\``,
    rawText: i,
    range: {
      selectionStartLineNumber: a,
      selectionStartColumn: 1,
      positionLineNumber: c,
      positionColumn: s
    },
    uri: u
  };
}
function ldl(e, t) {
  if (aG(e.workbenchEnvironmentService.remoteAuthority) !== void 0 || !t) return !1;
  const n = e.composerDataService.getComposerData(t);
  return e.composerModesService.getComposerUnifiedMode(t.composerId) === "background" || n?.createdFromBackgroundAgent?.bcId !== void 0;
}
var eCn,
  Vgs,
  udl,
  qgs,
  zgs,
  ddl,
  iT = W({
    "utils.js"() {
      "use strict";

      I(), Su(), A_(), hi(), ga(), Ui(), Qt(), Dv(), rr(), xD(), lo(), aEi(), S2(), VY(), $i(), eCn = (e, {
        filePathOrUri: t,
        selection: n
      }) => {
        if (!e.workbenchEnvironmentService.isGlass) return !1;
        let i = typeof t == "string" ? PJg(t) ?? t : t,
          r = n;
        if (Ae.isUri(i)) {
          const a = avt(i);
          i = a.uri, r ??= a.selection;
        }
        const s = r ? {
          startLineNumber: r.startLineNumber,
          startColumn: r.startColumn ?? 1,
          endLineNumber: r.endLineNumber ?? r.startLineNumber,
          endColumn: r.endColumn ?? r.startColumn ?? 1
        } : void 0;
        let o;
        return typeof i == "string" ? o = {
          path: i,
          selection: s
        } : o = {
          uri: i,
          selection: s
        }, o && e.commandService.executeCommand("glass.openFileInStableTab", o).catch(a => {
          console.error("Failed to open file in Glass stable tab:", a), e.notificationService.error("Failed to open file");
        }), !0;
      }, Vgs = async ({
        uri: e,
        originalUri: t,
        services: n,
        openToSide: i,
        fromGroup: r,
        preserveFocus: s
      }) => {
        if (!(await n.fileService.exists(e))) return;
        let a = f1;
        if (i) {
          const u = r ?? n.editorService.activeEditorPane?.group;
          if (u) {
            const h = n.editorGroupsService.findGroup({
                direction: 3
              }, u),
              p = n.editorGroupsService.findGroup({
                direction: 2
              }, u),
              g = n.editorGroupsService.findGroup({
                direction: 1
              }, u),
              v = oDe([h, p, g]);
            if (v) a = v;else {
              const b = oDe(n.editorGroupsService.mainPart.getGroups(1).filter(y => y.id !== u.id));
              b ? a = b : a = cb;
            }
          } else a = cb;
        } else {
          const u = r ?? n.editorService.activeEditorPane?.group,
            h = n.editorGroupsService.mainPart.getGroups(1),
            p = u ? [u, ...h.filter(f => f.id !== u.id)] : h,
            g = oDe(p);
          g && (a = g);
        }
        let {
          selection: c,
          uri: l
        } = avt(e);
        l.scheme === ft.file && (l = Myi(l)), n.editorService.openEditor({
          ...(t !== void 0 ? {
            original: {
              resource: t
            },
            modified: {
              resource: l
            }
          } : {
            resource: l
          }),
          options: {
            selection: c,
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: SR.USER,
            preserveFocus: s ?? !0
          }
        }, a);
      }, udl = (e, t) => {
        if (t === "/" || t === "\\") {
          const n = e.workspaceContextService.getWorkspace().folders;
          if (n.length === 1) return du(n[0].uri.path);
        }
        return "";
      }, qgs = e => ({
        ...e,
        fileSelections: e.fileSelections?.map(t => ({
          ...t,
          uri: Ae.revive(t.uri)
        })),
        selectedImages: e.selectedImages?.map(t => ({
          ...t,
          loadedAt: Date.now()
        }))
      }), zgs = {
        authority: "",
        fragment: "",
        path: "",
        query: "",
        scheme: "terminal"
      }, ddl = 1e4;
    }
  });
function FJg(e, t) {
  return function (i, ...r) {
    const s = new URL(e);
    return s.searchParams.set("code", i.toString()), r.forEach(o => s.searchParams.append("args[]", o)), `${t} error #${i}; visit ${s} for the full message.`;
  };
}
var G_,
  Ey = W({
    "formatErrorMessage.js"() {
      I(), G_ = FJg("https://base-ui.com/production-error", "Base UI");
    }
  });
import * as BJg from "./react-runtime/react/esm-index-production.js";
function oF(e, t) {
  const n = BJg.useRef(Kgs);
  return n.current === Kgs && (n.current = e(t)), n;
}
var Kgs,
  R$ = W({
    "useRefWithInit.js"() {
      I(), Kgs = {};
    }
  });
function xse(e, t, n, i) {
  const r = oF(hdl).current;
  return $Jg(r, e, t, n, i) && pdl(r, [e, t, n, i]), r.callback;
}
function UJg(e) {
  const t = oF(hdl).current;
  return HJg(t, e) && pdl(t, e), t.callback;
}
function hdl() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function $Jg(e, t, n, i, r) {
  return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== i || e.refs[3] !== r;
}
function HJg(e, t) {
  return e.refs.length !== t.length || e.refs.some((n, i) => n !== t[i]);
}
function pdl(e, t) {
  if (e.refs = t, t.every(n => n == null)) {
    e.callback = null;
    return;
  }
  e.callback = n => {
    if (e.cleanup && (e.cleanup(), e.cleanup = null), n != null) {
      const i = Array(t.length).fill(null);
      for (let r = 0; r < t.length; r += 1) {
        const s = t[r];
        if (s != null) switch (typeof s) {
          case "function":
            {
              const o = s(n);
              typeof o == "function" && (i[r] = o);
              break;
            }
          case "object":
            {
              s.current = n;
              break;
            }
          default:
        }
      }
      e.cleanup = () => {
        for (let r = 0; r < t.length; r += 1) {
          const s = t[r];
          if (s != null) switch (typeof s) {
            case "function":
              {
                const o = i[r];
                typeof o == "function" ? o() : s(null);
                break;
              }
            case "object":
              {
                s.current = null;
                break;
              }
            default:
          }
        }
      };
    }
  };
}
var Hve = W({
  "useMergedRefs.js"() {
    I(), R$();
  }
});
import * as WJg from "./react-runtime/react/esm-index-production.js";
function Ygs(e) {
  return mdl >= e;
}
var mdl,
  Xgs = W({
    "reactVersion.js"() {
      I(), mdl = parseInt(WJg.version, 10);
    }
  });
import * as GJg from "./react-runtime/react/esm-index-production.js";
function gdl(e) {
  if (!GJg.isValidElement(e)) return null;
  const t = e,
    n = t.props;
  return (Ygs(19) ? n?.ref : t.ref) ?? null;
}
var jJg = W({
  "getReactElementRef.js"() {
    I(), Xgs();
  }
});
function Zgs(e, t) {
  if (e && !t) return e;
  if (!e && t) return t;
  if (e || t) return {
    ...e,
    ...t
  };
}
var fdl = W({
  "mergeObjects.js"() {
    I();
  }
});
function vdl(e, t) {
  return function (...i) {
    if (process.env.NODE_ENV !== "production") {
      const r = i.join(" "),
        s = t ? `${t}: ${r}` : r,
        o = `${e}:${s}`;
      Qgs.has(o) || (Qgs.add(o), e === "warn" ? console.warn(s) : console.error(s));
    }
  };
}
var Qgs,
  _dl = W({
    "createLogOnce.js"() {
      I(), process.env.NODE_ENV !== "production" && (Qgs = new Set());
    }
  }),
  n6t,
  tCn = W({
    "warn.js"() {
      I(), _dl(), n6t = vdl("warn", "Base UI");
    }
  });
function Bw() {}
var ZU,
  BE,
  e0 = W({
    "empty.js"() {
      I(), ZU = Object.freeze([]), BE = Object.freeze({});
    }
  });
function VJg(e, t) {
  const n = {};
  for (const i in e) {
    const r = e[i];
    if (t?.hasOwnProperty(i)) {
      const s = t[i](r);
      s != null && Object.assign(n, s);
      continue;
    }
    r === !0 ? n[`data-${i.toLowerCase()}`] = "" : r && (n[`data-${i.toLowerCase()}`] = r.toString());
  }
  return n;
}
var qJg = W({
  "getStateAttributesProps.js"() {
    I();
  }
});
function zJg(e, t) {
  return typeof e == "function" ? e(t) : e;
}
var KJg = W({
  "resolveClassName.js"() {
    I();
  }
});
function bdl(e, t) {
  return typeof e == "function" ? e(t) : e;
}
var ydl = W({
  "resolveStyle.js"() {
    I();
  }
});
function QU(e, t, n, i, r) {
  if (!n && !i && !r && !e) return jEi(t);
  let s = jEi(e);
  return t && (s = nCn(s, t)), n && (s = nCn(s, n)), i && (s = nCn(s, i)), r && (s = nCn(s, r)), s;
}
function YJg(e) {
  if (e.length === 0) return qEi;
  if (e.length === 1) return jEi(e[0]);
  let t = jEi(e[0]);
  for (let n = 1; n < e.length; n += 1) t = nCn(t, e[n]);
  return t;
}
function jEi(e) {
  return Jgs(e) ? {
    ...kdl(e, qEi)
  } : XJg(e);
}
function nCn(e, t) {
  return Jgs(t) ? kdl(t, e) : ZJg(e, t);
}
function XJg(e) {
  const t = {
    ...e
  };
  for (const n in t) {
    const i = t[n];
    Sdl(n, i) && (t[n] = wdl(i));
  }
  return t;
}
function ZJg(e, t) {
  if (!t) return e;
  for (const n in t) {
    const i = t[n];
    switch (n) {
      case "style":
        {
          e[n] = Zgs(e.style, i);
          break;
        }
      case "className":
        {
          e[n] = Cdl(e.className, i);
          break;
        }
      default:
        Sdl(n, i) ? e[n] = QJg(e[n], i) : e[n] = i;
    }
  }
  return e;
}
function Sdl(e, t) {
  const n = e.charCodeAt(0),
    i = e.charCodeAt(1),
    r = e.charCodeAt(2);
  return n === 111 && i === 110 && r >= 65 && r <= 90 && (typeof t == "function" || typeof t > "u");
}
function Jgs(e) {
  return typeof e == "function";
}
function kdl(e, t) {
  return Jgs(e) ? e(t) : e ?? qEi;
}
function QJg(e, t) {
  return t ? e ? (...n) => {
    const i = n[0];
    if (Tdl(i)) {
      const s = i;
      VEi(s);
      const o = t(...n);
      return s.baseUIHandlerPrevented || e?.(...n), o;
    }
    const r = t(...n);
    return e?.(...n), r;
  } : wdl(t) : e;
}
function wdl(e) {
  return e && ((...t) => {
    const n = t[0];
    return Tdl(n) && VEi(n), e(...t);
  });
}