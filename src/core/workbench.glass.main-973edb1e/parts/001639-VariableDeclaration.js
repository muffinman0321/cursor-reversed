var Uts,
  UQa,
  jts,
  jQa,
  $ts,
  Hts,
  Wts,
  Gts,
  Q_,
  aVm,
  lVm,
  cVm,
  uVm,
  dVm,
  hVm,
  pVm,
  $Qa,
  qts,
  HQa,
  VIn,
  Vg = L({
    "composerData.js"() {
      "use strict";

      E(), Rt(), D1(), Su(), ju(), og(), Lu(), Yi(), Sn(), ta(), JQr(), WIn(), Bg(), _ts(), KI(), Tts(), wr(), YCi(), IM(), hbe(), FHe(), Uts = class extends Error {
        constructor(t) {
          super(t.actualErrorMessage), this.clientVisibleErrorMessage = t.clientVisibleErrorMessage, this.modelVisibleErrorMessage = t.modelVisibleErrorMessage, this.actualErrorMessage = t.actualErrorMessage, this.errorDetails = t.errorDetails;
        }
      }, UQa = 3, jts = 18, jQa = 3, $ts = 1, Hts = t => t.nonExistentFilesVersion === $ts, Wts = t => ({
        ...t,
        files: t.files.map(e => ({
          ...e,
          uri: st.revive(e.uri)
        })),
        nonExistentFiles: t.nonExistentFiles.map(e => ({
          ...e,
          uri: st.revive(e.uri)
        })),
        newlyCreatedFolders: t.newlyCreatedFolders.map(e => ({
          ...e,
          uri: st.revive(e.uri)
        })),
        activeInlineDiffs: t.activeInlineDiffs.map(e => ({
          ...e,
          uri: st.revive(e.uri),
          codeBlockId: e.codeBlockId ?? ""
        })),
        inlineDiffNewlyCreatedResources: {
          ...t.inlineDiffNewlyCreatedResources,
          files: t.inlineDiffNewlyCreatedResources.files.map(e => ({
            ...e,
            uri: st.revive(e.uri)
          })),
          folders: t.inlineDiffNewlyCreatedResources.folders.map(e => ({
            ...e,
            uri: st.revive(e.uri)
          }))
        }
      }), Gts = () => ({
        nonExistentFilesVersion: $ts,
        files: [],
        nonExistentFiles: [],
        newlyCreatedFolders: [],
        activeInlineDiffs: [],
        inlineDiffNewlyCreatedResources: {
          files: [],
          folders: []
        }
      }), Q_ = () => ({
        _v: UQa,
        type: qr.HUMAN,
        approximateLintErrors: [],
        lints: [],
        codebaseContextChunks: [],
        commits: [],
        pullRequests: [],
        attachedCodeChunks: [],
        assistantSuggestedDiffs: [],
        gitDiffs: [],
        interpreterResults: [],
        images: [],
        attachedFolders: [],
        attachedFoldersNew: [],
        bubbleId: xi(),
        userResponsesToSuggestedCodeBlocks: [],
        suggestedCodeBlocks: [],
        diffsForCompressingFiles: [],
        relevantFiles: [],
        toolResults: [],
        notepads: [],
        capabilities: [],
        multiFileLinterErrors: [],
        diffHistories: [],
        recentLocationsHistory: [],
        recentlyViewedFiles: [],
        isAgentic: !1,
        fileDiffTrajectories: [],
        existedSubsequentTerminalCommand: !1,
        existedPreviousTerminalCommand: !1,
        docsReferences: [],
        webReferences: [],
        aiWebSearchResults: [],
        requestId: "",
        attachedFoldersListDirResults: [],
        humanChanges: [],
        attachedHumanChanges: !1,
        summarizedComposers: [],
        cursorRules: [],
        cursorCommands: [],
        cursorCommandsExplicitlySet: !1,
        pastChats: [],
        pastChatsExplicitlySet: !1,
        contextPieces: [],
        editTrailContexts: [],
        allThinkingBlocks: [],
        diffsSinceLastApply: [],
        deletedFiles: [],
        supportedTools: [],
        tokenCount: {
          inputTokens: 0,
          outputTokens: 0
        },
        attachedFileCodeChunksMetadataOnly: [],
        consoleLogs: [],
        uiElementPicked: [],
        isRefunded: !1,
        knowledgeItems: [],
        documentationSelections: [],
        externalLinks: [],
        projectLayouts: [],
        unifiedMode: qtt.AGENT,
        capabilityContexts: [],
        todos: [],
        createdAt: new Date().toISOString(),
        mcpDescriptors: [],
        workspaceUris: [],
        conversationState: new mg()
      }), aVm = ["isRenderable", "capabilityType", "summarizationAborted", "toolFormerTool", "toolFormerStatus", "taskStatus", "shellStatus", "toolCallId", "toolCallCase", "toolDisplayPath", "mcpProviderIdentifier", "mcpToolName", "mcpName", "editLinesAdded", "editLinesRemoved", "editIsNewFile", "progressStep", "repliesToMainBot", "toolDisplayComputed", "isSimulatedMsg", "simulatedMsgReason", "hasContextualGitActionRichText", "simulatedMessageMetadataTitle", "simulatedMessageMetadataTaskId", "simulatedMessageMetadataSuppressUIDisplay", "backgroundTaskCompletionKind", "hasEventNotification", "eventNotificationSource", "eventNotificationHeadline", "eventNotificationDetail", "eventNotificationUrl", "isPlanExecution", "hasText", "hasThinking", "hasServiceStatus", "isShortPlainText", "textPreview", "hasSentMessage", "sentMessageReplyTo", "isToolGroupable", "isBrowserMcpTool", "turnDurationMs", "thinkingDurationMs", "routedModelLabel", "isKeptFinalAiVisibleOutsideWorkedForGroup", "isSteer"], lVm = 42, cVm = 16, uVm = 20, dVm = 10, hVm = 400, pVm = 102, $Qa = ["createdFromBackgroundAgent", "agentSessionId"], qts = [lo.TOOL_FORMER, lo.CURSOR_RULES, lo.CHIMES, lo.NOTIFICATIONS, lo.QUEUING, lo.ONLINE_METRICS, lo.AI_CODE_TRACKING, lo.BACKGROUND_COMPOSER], HQa = new Set([St.RUN_TERMINAL_COMMAND_V2, St.MCP, St.EDIT_FILE_V2, St.ASK_QUESTION, St.WEB_FETCH, St.WEB_SEARCH, St.MCP_AUTH, St.CONNECT_SCM, St.GENERATE_IMAGE]), VIn = {
        [St.RUN_TERMINAL_COMMAND_V2]: {
          accept: "Run",
          reject: "Stop",
          waitText: "Waiting for approval"
        },
        [St.EDIT_FILE]: {
          accept: "Keep",
          reject: "Undo",
          waitText: ""
        },
        [St.BACKGROUND_COMPOSER_FOLLOWUP]: {
          accept: "Send to background composer",
          reject: "Skip",
          waitText: "Waiting for approval"
        },
        [St.WEB_SEARCH]: {
          accept: "Continue",
          reject: "Cancel",
          waitText: "Waiting for approval"
        },
        [St.SWITCH_MODE]: {
          accept: "Switch",
          reject: "Skip",
          waitText: "Waiting for approval"
        },
        [St.CONNECT_SCM]: {
          accept: "Connect GitHub",
          reject: "Skip",
          waitText: "Waiting for approval"
        },
        [St.MCP_AUTH]: {
          accept: "Authenticate",
          reject: "Skip",
          waitText: "Waiting for approval"
        }
      };
    }
  });
function WQa(t) {
  return GQa[t]?.active ?? "Setting up environment";
}
function qwk(t) {
  return GQa[t]?.completed ?? t;
}
var GQa,
  zwk = L({
    "backgroundComposerTypes.js"() {
      "use strict";

      E(), GQa = {
        repoStateLock: {
          active: "Waiting for snapshot from another agent building this environment",
          completed: "Started from previous snapshot"
        },
        repositorySetup: {
          active: "Preparing repository",
          completed: "Prepared repository"
        },
        clone: {
          active: "Cloning repository",
          completed: "Cloned repository"
        },
        checkout: {
          active: "Checking out branch",
          completed: "Checked out branch"
        },
        hydration: {
          active: "Hydrating environment",
          completed: "Hydrated environment"
        },
        imagePull: {
          active: "Pulling Docker images",
          completed: "Pulled Docker images"
        },
        build: {
          active: "Building Docker image",
          completed: "Built Docker image"
        },
        prepare: {
          active: "Running prepare script",
          completed: "Ran prepare script"
        },
        install: {
          active: "Installing",
          completed: "Installed"
        },
        verify: {
          active: "Running verify script",
          completed: "Ran verify script"
        },
        start: {
          active: "Running start script",
          completed: "Ran start script"
        },
        extensionInstall: {
          active: "Installing extensions",
          completed: "Installed extensions"
        },
        snapshot: {
          active: "Creating snapshot",
          completed: "Created snapshot"
        },
        postStart: {
          active: "Completing startup",
          completed: "Completed startup"
        },
        extensionStart: {
          active: "Starting extensions",
          completed: "Started extensions"
        },
        waitingForWorker: {
          active: "Waiting for private worker",
          completed: "Private worker ready"
        },
        completion: {
          active: "Completing setup",
          completed: "Completed setup"
        }
      };
    }
  });
function mVm(t) {
  const {
    cachedMode: e,
    currentBranch: n,
    defaultBranch: i
  } = t;
  return e === "default" || n === "HEAD" ? i || "main" : n || i || "main";
}
function fVm() {
  return {
    dataVersion: yVm
  };
}
function gVm() {
  return {
    isSideBarExpanded: !1
  };
}
function vVm() {
  return -1;
}
function _Vm(t, e) {
  const n = vVm();
  let i = t.get(e, n),
    r = fVm();
  if (i) try {
    const s = JSON.parse(i);
    if (s) {
      const {
        lastOpenedBcIds: o,
        ...a
      } = s;
      r = {
        ...fVm(),
        ...a
      };
    }
  } catch (s) {
    console.error("[backgroundComposer] Error parsing stored data:", s);
  }
  return r;
}
function bVm(t, e, n) {
  let r = t.get(n, 1),
    s = gVm();
  if (r) try {
    const o = JSON.parse(r);
    o && (s = {
      ...gVm(),
      ...o,
      isSideBarExpanded: !1
    });
  } catch (o) {
    console.error("[backgroundComposer] Error parsing stored data:", o);
  }
  return s;
}
function Vwk(t) {
  const [e, n] = m0e({
    backgroundComposers: [],
    backgroundComposerFollowUpInputData: wF(t.getModelConfig("background-composer")),
    backgroundComposerFollowUpInputBoxDelegate: new sCe(),
    inWindowBackgroundComposer: {},
    viewedBcIds: new Set()
  });
  return [e, n];
}
var bCe,
  yVm,
  SVm,
  KIn = L({
    "backgroundComposerData.js"() {
      "use strict";

      E(), D1(), Fae(), Vg(), zwk(), bCe = (t => (t.DEFAULT = "default", t.CURRENT = "current", t.CURRENT_WITH_CHANGES = "current-with-changes", t))(bCe || {}), yVm = 1, SVm = new Set(["pyc", "pyo", "pyd", "exe", "dll", "so", "dylib", "a", "lib", "o", "obj", "png", "jpg", "jpeg", "gif", "bmp", "ico", "tiff", "webp", "svg", "mp4", "avi", "mov", "wmv", "flv", "webm", "mkv", "mp3", "wav", "flac", "aac", "ogg", "wma", "zip", "tar", "gz", "bz2", "xz", "rar", "7z", "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "ttf", "otf", "woff", "woff2", "eot", "db", "sqlite", "sqlite3", "bin", "dat", "dmg", "iso", "img"]);
    }
  });
function rTi(t) {
  return `${tti}${t}:`;
}
function qQa(t, e) {
  return `${rTi(t)}${String(e).padStart(XQa, "0")}`;
}
function Kwk(t, e) {
  return Array.from({
    length: e.chunkCount
  }, (n, i) => qQa(t, i));
}
function zQa(t, e) {
  return typeof t == "number" && Number.isInteger(t) && t >= e;
}
function Ywk(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  return zQa(e.chunkSize, 1) && zQa(e.chunkCount, 0) && e.chunkCount <= wVm && zQa(e.count, 0) && (e.generation === void 0 || typeof e.generation == "string");
}
function zts(t) {
  return typeof t == "object" && t !== null && Ywk(t.headerLog);
}
function VQa({
  rootKey: t,
  generation: e
}) {
  return {
    key: t,
    jsonPath: "$.headerLog.generation",
    equals: e
  };
}
function sTi(t) {
  if (!t.startsWith(tti)) return;
  const e = t.lastIndexOf(":"),
    n = t.slice(tti.length, e),
    i = t.slice(e + 1);
  if (!(n.length === 0 || i.length < XQa || !/^\d+$/.test(i))) return {
    composerId: n,
    chunkIndex: Number(i)
  };
}
function Xwk({
  headers: t,
  chunkIndex: e,
  chunkSize: n,
  keep: i
}) {
  const r = e * n,
    s = Math.min(t.length, r + n),
    o = [];
  for (let a = r; a < s; a++) i(t[a], a) && o.push(t[a]);
  return JSON.stringify(o);
}
function Qwk({
  headers: t,
  chunkSize: e,
  keep: n
}) {
  let i = 0;
  for (let r = 0; r < t.length; r++) n(t[r], r) && i++;
  return {
    chunkSize: e,
    chunkCount: Math.ceil(t.length / e),
    count: i
  };
}
function Zwk(t) {
  return Array.isArray(t) && t.every(e => typeof e == "object" && e !== null && typeof e.bubbleId == "string");
}
function Jwk(t) {
  try {
    const e = JSON.parse(t);
    return Zwk(e) ? e : void 0;
  } catch {
    return;
  }
}
function KQa(t, e, n) {
  const i = n?.firstChunk ?? 0,
    r = new Array(t.chunkCount).fill(void 0),
    s = new Array(t.chunkCount).fill(void 0);
  for (const [h, p] of e) {
    const f = sTi(h)?.chunkIndex;
    if (f === void 0 || f < i || f >= t.chunkCount) continue;
    const g = Jwk(p);
    g && (r[f] = g, s[f] = p.length);
  }
  const o = [],
    a = new Set(),
    l = [];
  let c = 0,
    u = !0;
  for (let h = i; h < t.chunkCount; h++) {
    const p = r[h],
      f = l.length;
    if (!p) o.push(h);else for (const g of p) a.has(g.bubbleId) ? c++ : (a.add(g.bubbleId), l.push(g));
    h < t.chunkCount - 1 && l.length - f !== t.chunkSize && (u = !1);
  }
  const d = [];
  return (o.length > 0 || i === 0 && l.length < t.count) && d.push("missing_chunks"), c > 0 && d.push("duplicate_ids"), l.length > t.count && (l.length = t.count, d.push("count_mismatch")), {
    headers: l,
    damage: d,
    bytesByChunk: s,
    missingChunkIndexes: o,
    aligned: u
  };
}
async function kVm(t, e, n, i) {
  const r = Kwk(e, n),
    s = i?.tail;
  if (s === void 0) return KQa(n, r.length === 0 ? [] : await t.cursorDiskKVGetBatch(r), {
    firstChunk: 0
  });
  const o = [];
  let a = n.chunkCount,
    l = Math.max(0, a - Math.ceil(s / n.chunkSize) - 1);
  for (;;) {
    if (l < a) for (const u of await t.cursorDiskKVGetBatch(r.slice(l, a))) o.push(u);
    const c = KQa(n, o, {
      firstChunk: l
    });
    if (l === 0 || c.headers.length >= s) return c;
    a = l, l = Math.max(0, l - (n.chunkCount - l));
  }
}
function eCk(t) {
  let e = 0;
  for (const [n] of t) {
    const i = sTi(n);
    i && (e = Math.max(e, i.chunkIndex + 1));
  }
  return KQa({
    chunkSize: YQa,
    chunkCount: e,
    count: Number.MAX_SAFE_INTEGER
  }, t).headers;
}
function tCk({
  chunked: t,
  inline: e
}) {
  const n = new Set(t.map(r => r.bubbleId)),
    i = t.slice();
  for (const r of e) n.has(r.bubbleId) || (n.add(r.bubbleId), i.push(r));
  return i;
}
function nCk(t, e) {
  return t.filter(n => {
    const i = sTi(n);
    if (!i) return !0;
    const r = e.get(i.composerId);
    return r ? r.kind === "chunked" && i.chunkIndex >= r.log.chunkCount : !0;
  });
}
var YQa,
  XQa,
  wVm,
  QQa = L({
    "composerHeaderLog.js"() {
      "use strict";

      E(), Smn(), YQa = 256, XQa = 6, wVm = 65536;
    }
  });
function Vts(t) {
  return t instanceof Error ? {
    abortReasonType: "error",
    abortReasonName: t.name,
    abortReasonMessage: t.message
  } : typeof t == "string" ? {
    abortReasonType: "string",
    abortReasonMessage: t
  } : t === void 0 ? {
    abortReasonType: "undefined"
  } : {
    abortReasonType: typeof t
  };
}