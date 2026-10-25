function ujf(e, t) {
  const n = t?.conversationDensity,
    i = n ?? U8t,
    r = {
      groupThinking: t?.groupThinking ?? !0,
      groupText: t?.groupText ?? !0,
      textMaxLength: t?.textMaxLength ?? 100,
      textMaxLines: t?.textMaxLines ?? 2,
      minGroupSize: t?.minGroupSize ?? 1,
      conversationDensity: i,
      separateShellGroups: t?.separateShellGroups ?? !1,
      isToolGroupable: t?.isToolGroupable ?? (n !== void 0 ? (g, f) => ZGf(g, f, n) : Deu),
      resolveFileChangeSummary: t?.resolveFileChangeSummary
    },
    s = t?.shouldSkip,
    o = t?.shouldDrop,
    a = t?.isCompleted ?? !1,
    c = [],
    l = [],
    u = [],
    h = [],
    p = () => {
      h.length > 0 && (c.push(...r2s(h, r.resolveFileChangeSummary)), h.length = 0), u.length > 0 && (c.push(...i2s(u)), u.length = 0), l.length > 0 && (c.push(...Mxn(l, r.minGroupSize, r.resolveFileChangeSummary)), l.length = 0);
    };
  for (let g = 0; g < e.length; g++) {
    const f = e[g];
    if (s?.(f, g) || o?.(f, e[g + 1], g)) continue;
    if (h.length > 0) if (ijf(f)) c.push(...r2s(h, r.resolveFileChangeSummary)), h.length = 0;else if (ajf(f)) {
      h.push({
        step: f,
        index: g
      });
      continue;
    } else c.push(...r2s(h, r.resolveFileChangeSummary)), h.length = 0;
    if (Neu(f)) {
      u.length > 0 && (c.push(...i2s(u)), u.length = 0);
      let y;
      l.length > 0 && l[l.length - 1].step.type === "thinking" && (y = l.pop()), l.length > 0 && (c.push(...Mxn(l, r.minGroupSize, r.resolveFileChangeSummary)), l.length = 0), y && h.push(y), h.push({
        step: f,
        index: g
      });
      continue;
    }
    if (a && g === e.length - 1 && f.type === "assistant-message") {
      p(), c.push({
        type: "single",
        step: f,
        stepIndex: g
      });
      continue;
    }
    const v = Peu(f),
      b = u.length > 0 && f.type === "thinking";
    if (v || b) l.length > 0 && (c.push(...Mxn(l, r.minGroupSize, r.resolveFileChangeSummary)), l.length = 0), u.push({
      step: f,
      index: g
    });else {
      u.length > 0 && (c.push(...i2s(u)), u.length = 0);
      const y = l.length > 0;
      ejf(f, y, r) ? (l.length > 0 && sjf(l, f, r.separateShellGroups, r.conversationDensity) && (c.push(...Mxn(l, r.minGroupSize, r.resolveFileChangeSummary)), l.length = 0), l.push({
        step: f,
        index: g
      })) : (l.length > 0 && (c.push(...Mxn(l, r.minGroupSize, r.resolveFileChangeSummary)), l.length = 0), c.push({
        type: "single",
        step: f,
        stepIndex: g
      }));
    }
  }
  return p(), c;
}
var Feu,
  Beu,
  Ueu,
  $eu,
  Byt = W({
    "step-grouping.js"() {
      "use strict";

      I(), Nyt(), beu(), YNs(), YFi(), KFi(), Feu = 2, Beu = new Set(["readToolCall", "grepToolCall", "globToolCall", "lsToolCall", "semSearchToolCall", "searchConversationsToolCall", "readLintsToolCall", "readTodosToolCall", "fetchToolCall", "webFetchToolCall", "webSearchToolCall", "getMcpToolsToolCall", "generateImageToolCall"]), Ueu = new Set(["readToolCall", "lsToolCall"]), $eu = ["cursor-ide-browser", "cursor-browser-extension"];
    }
  });
function Heu(e) {
  return o2s[e];
}
function s2s(e) {
  return o2s[e];
}
function XFi({
  toolCase: e,
  isNewFile: t = !1
}) {
  return e === "editToolCall" && t ? Weu : Heu(e);
}
var o2s,
  Weu,
  j8t = W({
    "tool-action-labels.js"() {
      "use strict";

      I(), o2s = {
        shellToolCall: {
          loading: "Running",
          completed: "Ran",
          error: "Run"
        },
        deleteToolCall: {
          loading: "Deleting",
          completed: "Deleted",
          error: "Delete"
        },
        globToolCall: {
          loading: "Searching files",
          completed: "Searched files",
          error: "Search files"
        },
        grepToolCall: {
          loading: "Grepping",
          completed: "Grepped",
          error: "Grep"
        },
        readToolCall: {
          loading: "Reading",
          completed: "Read",
          error: "Read"
        },
        updateTodosToolCall: {
          loading: "Updating todos",
          completed: "Updated todos",
          error: "Update todos"
        },
        readTodosToolCall: {
          loading: "Reading todos",
          completed: "Read todos",
          error: "Read todos"
        },
        editToolCall: {
          loading: "Editing",
          completed: "Edited",
          error: "Edit"
        },
        lsToolCall: {
          loading: "Listing",
          completed: "Listed",
          error: "List"
        },
        readLintsToolCall: {
          loading: "Reading lints",
          completed: "Read lints",
          error: "Read lints"
        },
        mcpToolCall: {
          loading: "Running",
          completed: "Ran",
          error: "Run"
        },
        getMcpToolsToolCall: {
          loading: "Exploring tools",
          completed: "Explored tools",
          error: "Explore tools"
        },
        semSearchToolCall: {
          loading: "Searching",
          completed: "Searched",
          error: "Search"
        },
        createPlanToolCall: {
          loading: "Writing plan",
          completed: "Wrote plan",
          error: "Write plan"
        },
        webSearchToolCall: {
          loading: "Searching web",
          completed: "Searched web",
          error: "Search web"
        },
        xSearchToolCall: {
          loading: "Searching X",
          completed: "Searched X",
          error: "Search X"
        },
        taskToolCall: {
          loading: "Working on task",
          completed: "Completed task",
          error: "Work on task"
        },
        getAgentStatusToolCall: {
          loading: "Checking agents",
          completed: "Checked agents",
          error: "Check agents"
        },
        sendToAgentToolCall: {
          loading: "Messaging agent",
          completed: "Messaged agent",
          error: "Message agent"
        },
        readAgentTranscriptToolCall: {
          loading: "Reading transcript",
          completed: "Read transcript",
          error: "Read transcript"
        },
        createAgentToolCall: {
          loading: "Creating agent",
          completed: "Created agent",
          error: "Create agent"
        },
        stopAgentToolCall: {
          loading: "Stopping agent",
          completed: "Stopped agent",
          error: "Stop agent"
        },
        listTrackedTasksToolCall: {
          loading: "Listing tasks",
          completed: "Listed tasks",
          error: "List tasks"
        },
        createTrackedTasksToolCall: {
          loading: "Creating tasks",
          completed: "Created tasks",
          error: "Create tasks"
        },
        updateTrackedTasksToolCall: {
          loading: "Updating tasks",
          completed: "Updated tasks",
          error: "Update tasks"
        },
        deleteTrackedTasksToolCall: {
          loading: "Deleting tasks",
          completed: "Deleted tasks",
          error: "Delete tasks"
        },
        updateTrackedTaskStatusesToolCall: {
          loading: "Updating task statuses",
          completed: "Updated task statuses",
          error: "Update task statuses"
        },
        listMcpResourcesToolCall: {
          loading: "Listing resources",
          completed: "Listed resources",
          error: "List resources"
        },
        readMcpResourceToolCall: {
          loading: "Reading resource",
          completed: "Read resource",
          error: "Read resource"
        },
        applyAgentDiffToolCall: {
          loading: "Applying diff",
          completed: "Applied diff",
          error: "Apply diff"
        },
        askQuestionToolCall: {
          loading: "Asking questions",
          completed: "Asked questions",
          error: "Ask question"
        },
        blameByFilePathToolCall: {
          loading: "Looking up blame",
          completed: "Looked up blame",
          error: "Look up blame"
        },
        awaitToolCall: {
          loading: "Waiting",
          completed: "Waited",
          error: "Wait"
        },
        fetchToolCall: {
          loading: "Fetching",
          completed: "Fetched",
          error: "Fetch"
        },
        switchModeToolCall: {
          loading: "Switching mode",
          completed: "Switched mode",
          error: "Switch mode"
        },
        generateImageToolCall: {
          loading: "Generating image",
          completed: "Generated image",
          error: "Generate image"
        },
        generateVideoToolCall: {
          loading: "Generating video",
          completed: "Generated video",
          error: "Generate video"
        },
        recordScreenToolCall: {
          loading: "Recording screen",
          completed: "Recorded screen",
          error: "Record screen"
        },
        computerUseToolCall: {
          loading: "Using computer",
          completed: "Used computer",
          error: "Use computer"
        },
        writeShellStdinToolCall: {
          loading: "Writing to shell",
          completed: "Wrote to shell",
          error: "Write to shell"
        },
        reflectToolCall: {
          loading: "Reflecting",
          completed: "Reflected",
          error: "Reflect"
        },
        setupVmEnvironmentToolCall: {
          loading: "Setting up VM",
          completed: "Set up VM",
          error: "Set up VM"
        },
        replaceEnvToolCall: {
          loading: "Replacing environment",
          completed: "Replaced environment",
          error: "Replace environment"
        },
        searchConversationsToolCall: {
          loading: "Searching conversations",
          completed: "Searched conversations",
          error: "Search conversations"
        },
        createGoalToolCall: {
          loading: "Creating goal",
          completed: "Created goal",
          error: "Create goal"
        },
        updateGoalToolCall: {
          loading: "Updating goal",
          completed: "Updated goal",
          error: "Update goal"
        },
        truncatedToolCall: {
          loading: "Processing",
          completed: "Processed",
          error: "Process"
        },
        startGrindExecutionToolCall: {
          loading: "Executing",
          completed: "Executed",
          error: "Execute"
        },
        startGrindPlanningToolCall: {
          loading: "Planning",
          completed: "Planned",
          error: "Plan"
        },
        webFetchToolCall: {
          loading: "Fetching page",
          completed: "Fetched page",
          error: "Fetch page"
        },
        reportBugfixResultsToolCall: {
          loading: "Reporting results",
          completed: "Reported results",
          error: "Report results"
        },
        aiAttributionToolCall: {
          loading: "Learning from Cursor Blame",
          completed: "Learned from Cursor Blame",
          error: "Learn from Cursor Blame"
        },
        communicateUpdateToolCall: {
          loading: "Updating progress",
          completed: "Updated progress",
          error: "Update progress"
        },
        prManagementToolCall: {
          loading: "Managing PR",
          completed: "Managed PR",
          error: "Manage PR"
        },
        editPrLabelsToolCall: {
          loading: "Editing PR labels",
          completed: "Edited PR labels",
          error: "Edit PR labels"
        },
        fetchCloudAgentDataToolCall: {
          loading: "Fetching cloud agent data",
          completed: "Fetched cloud agent data",
          error: "Fetch cloud agent data"
        },
        mcpAuthToolCall: {
          loading: "Authenticating MCP server",
          completed: "Authenticated MCP server",
          error: "MCP authentication"
        },
        connectScmToolCall: {
          loading: "Connecting GitHub",
          completed: "Connected GitHub",
          error: "Connect GitHub"
        },
        reportBugToolCall: {
          loading: "Reporting bug",
          completed: "Reported bug",
          error: "Report bug"
        },
        sendFinalSummaryToolCall: {
          loading: "Recording final summary",
          completed: "Recorded final summary",
          error: "Record final summary"
        },
        sendMessageToolCall: {
          loading: "Sending message",
          completed: "Sent message",
          error: "Send message"
        },
        sendToUserToolCall: {
          loading: "Sending message",
          completed: "Sent message",
          error: "Send message"
        },
        setActiveBranchToolCall: {
          loading: "Updating metadata",
          completed: "Updated metadata",
          error: "Update metadata"
        },
        updateOriginPrCodeTourToolCall: {
          loading: "Updating code tour",
          completed: "Updated code tour",
          error: "Update code tour"
        },
        getOriginPrCodeTourToolCall: {
          loading: "Reading code tour",
          completed: "Read code tour",
          error: "Read code tour"
        },
        writeCanvasToolCall: {
          loading: "Writing canvas",
          completed: "Wrote canvas",
          error: "Write canvas"
        },
        readCanvasToolCall: {
          loading: "Reading canvas",
          completed: "Read canvas",
          error: "Read canvas"
        },
        recordCiInvestigationFindingsToolCall: {
          loading: "Recording CI findings",
          completed: "Recorded CI findings",
          error: "Record CI findings"
        },
        piReadToolCall: {
          loading: "Reading",
          completed: "Read",
          error: "Read"
        },
        piBashToolCall: {
          loading: "Running",
          completed: "Ran",
          error: "Run"
        },
        piEditToolCall: {
          loading: "Editing",
          completed: "Edited",
          error: "Edit"
        },
        piWriteToolCall: {
          loading: "Writing",
          completed: "Wrote",
          error: "Write"
        },
        piGrepToolCall: {
          loading: "Grepping",
          completed: "Grepped",
          error: "Grep"
        },
        piFindToolCall: {
          loading: "Searching files",
          completed: "Searched files",
          error: "Search files"
        },
        piLsToolCall: {
          loading: "Listing",
          completed: "Listed",
          error: "List"
        }
      }, Weu = {
        loading: "Creating",
        completed: "Created",
        error: "Create"
      };
    }
  });
function djf(e) {
  return e.case === "unrendered" ? e.toolCase : e.case;
}
function Geu(e, t) {
  const n = s2s(e);
  return n ? t.loading ? n.loading : t.hasError ? n.error : n.completed : "Tool";
}
function KQe(e) {
  switch (e.case) {
    case "awaitToolCall":
      {
        const t = e.awaitOutcome.awaitCase;
        return t !== "complete" && t !== "stillRunning";
      }
    case "mcpToolCall":
      {
        const t = e.result;
        return t === void 0 ? !1 : t.resultCase === "success" ? t.isError === !0 : !0;
      }
    case "askQuestionToolCall":
      return e.outcome.resultCase === "error";
    default:
      {
        const t = e.outcome.resultCase;
        return t !== void 0 && t !== "success";
      }
  }
}
function ZFi(e) {
  if (!(e.case !== "editToolCall" && e.case !== "deleteToolCall") && tFl(e.path)) return e.case === "editToolCall" ? "update" : "delete";
}
function QFi(e) {
  return C1f(e, {
    wholeSeconds: !0
  }) ?? "0s";
}
function jeu(e, t) {
  return e ? t && t.length > 0 ? `for ${t} in ${e}` : `for ${e}` : "";
}
function hjf(e) {
  if (e.awaitOutcome.awaitCase !== "stillRunning") return !1;
  const t = e.blockUntilMs ?? 3e4,
    n = !!e.awaitOutcome.regexMatch;
  return t > 0 && !n;
}
function pjf({
  vm: e,
  loading: t,
  nowMs: n,
  startMs: i
}) {
  const r = xeu(e.taskId),
    s = e.blockUntilMs,
    o = e.regex?.trim() ?? "",
    a = !t && hjf(e),
    c = !t && KQe(e);
  if (t) {
    const h = jeu(r, void 0);
    if (s !== void 0 && s > 0) {
      const p = Math.max(0, n - i),
        g = Math.max(0, s - p);
      return {
        action: "Waiting",
        details: h.length > 0 ? g > 0 ? `up to ${QFi(g)} ${h}` : h : g > 0 ? QFi(g) : ""
      };
    }
    return {
      action: "Waiting",
      details: h
    };
  }
  if (c) return {
    action: "Wait skipped",
    details: ""
  };
  if (a || e.awaitOutcome.awaitCase === "stillRunning" && s === 0) return {
    action: "Waited",
    details: s === 0 ? "briefly" : s !== void 0 && s > 0 ? QFi(s) : ""
  };
  const l = e.awaitOutcome.awaitCase === "complete" || e.awaitOutcome.awaitCase === "stillRunning" ? !!e.awaitOutcome.regexMatch : !1,
    u = jeu(r, l ? o : void 0);
  return {
    action: "Waited",
    details: u.length > 0 ? u : s !== void 0 && s > 0 ? QFi(s) : ""
  };
}
function N_e({
  vm: e,
  loading: t,
  hasError: n,
  nowMs: i = Date.now(),
  startedAtMs: r
}) {
  const s = djf(e),
    {
      details: o
    } = Aeu(e),
    a = n ?? (!t && KQe(e)),
    c = Geu(s, {
      loading: t,
      hasError: a
    }),
    l = a ? "attempted" : o,
    u = ZFi(e);
  if (u !== void 0) return GNs({
    kind: u,
    loading: t,
    hasError: a
  });
  switch (e.case) {
    case "awaitToolCall":
      {
        const h = pjf({
          vm: e,
          loading: t,
          nowMs: i,
          startMs: r ?? i
        });
        return {
          action: h.action,
          details: h.details
        };
      }
    case "readToolCall":
      {
        const h = keu(e.path);
        return {
          action: h && !a ? t ? h.loadingAction : h.completedAction : c,
          details: h && !a ? h.details : l
        };
      }
    case "editToolCall":
      {
        const h = XFi({
          toolCase: "editToolCall",
          isNewFile: e.isNewFile
        });
        return {
          action: t ? h.loading : a ? h.error : h.completed,
          details: l
        };
      }
    case "getMcpToolsToolCall":
      return {
        action: t ? "Exploring" : "Explored",
        details: "available tools"
      };
    case "updateTodosToolCall":
      return JNs(e, t);
    case "askQuestionToolCall":
      {
        const h = Ceu(QNs(e));
        return e.isSettled ? a || KQe(e) ? {
          action: Geu(s, {
            loading: !1,
            hasError: !0
          }),
          details: "attempted",
          loading: !1
        } : e.isSkipped ? {
          action: "Skipped",
          details: h,
          loading: !1
        } : {
          action: "Asked",
          details: h,
          loading: !1
        } : {
          action: "Asking questions",
          details: "",
          loading: !0
        };
      }
    case "mcpToolCall":
      {
        const h = W8t(e),
          p = !!(e.providerIdentifier ?? e.toolName ?? e.rawName);
        if (p && G8t(h)) {
          const f = Aeu(e);
          return {
            action: f.action,
            details: f.details
          };
        }
        if (p && jNs(e.providerIdentifier)) {
          const f = h.toolName || h.name,
            v = f.trim().startsWith("fsd-") ? f.trim() : `fsd-${f.trim()}`,
            b = yGf({
              toolName: v,
              loading: t,
              hasError: a
            });
          if (b) return b;
        }
        const g = a ? void 0 : GGf(p ? h : void 0);
        return {
          action: c,
          details: l,
          mcp: g
        };
      }
    case "unrendered":
      return e.displayOverride ? {
        action: e.displayOverride.action,
        details: e.displayOverride.details
      } : {
        action: c,
        details: l
      };
    default:
      return {
        action: c,
        details: l
      };
  }
}
function mjf(e) {
  return e.details ? `${e.action} ${e.details}` : e.action;
}
function gjf(e) {
  return e.details ? !1 : e.action === "Locked browser" || e.action === "Unlocked browser";
}
function a2s(e) {
  const t = N_e(e);
  if (!gjf(t)) return mjf(t);
}
var xde = W({
  "tool-call-view-model-display-state.js"() {
    "use strict";

    I(), ueu(), qNs(), Byt(), j8t(), YNs(), YFi(), cFl(), T1f();
  }
});
import { c as fjf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Dxn, useEffect as Veu } from "./react-runtime/react/esm-index-production.js";
function vjf(e) {
  const t = fjf(20);
  let n;
  t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
  const {
      rootMargin: i,
      defaultRoot: r
    } = n,
    s = Dxn(r),
    o = Dxn(r),
    a = Dxn(null);
  let c;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (c = new Map(), t[2] = c) : c = t[2];
  const l = Dxn(c);
  let u;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (u = new Set(), t[3] = u) : u = t[3];
  const h = Dxn(u);
  let p;
  t[4] !== i ? (p = () => {
    a.current?.disconnect(), a.current = null;
    const O = s.current;
    if (O === void 0) return;
    const F = new IntersectionObserver(H => {
      if (a.current === F) for (const B of H) {
        if (O !== null && B.rootBounds !== null && (B.rootBounds.width === 0 || B.rootBounds.height === 0)) continue;
        l.current.get(B.target)?.(B);
      }
    }, {
      root: O ?? null,
      rootMargin: i,
      threshold: 0
    });
    a.current = F;
    for (const H of h.current) F.observe(H);
  }, t[4] = i, t[5] = p) : p = t[5];
  const g = p;
  let f;
  t[6] !== g ? (f = O => {
    s.current !== O && (s.current = O, g());
  }, t[6] = g, t[7] = f) : f = t[7];
  const v = f;
  let b;
  t[8] !== g ? (b = (O, F) => (l.current.set(O, F), h.current.add(O), a.current === null && s.current !== void 0 && g(), a.current?.observe(O), () => {
    l.current.delete(O), h.current.delete(O), a.current?.unobserve(O);
  }), t[8] = g, t[9] = b) : b = t[9];
  const y = b;
  let w, E;
  t[10] !== g ? (w = () => {
    g();
  }, E = [g], t[10] = g, t[11] = w, t[12] = E) : (w = t[11], E = t[12]), Veu(w, E);
  let x, A;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (A = () => {
    const O = l.current,
      F = h.current;
    return () => {
      a.current?.disconnect(), a.current = null, O.clear(), F.clear(), s.current = o.current;
    };
  }, x = [], t[13] = x, t[14] = A) : (x = t[13], A = t[14]), Veu(A, x);
  let M;
  t[15] !== y ? (M = {
    observe: y
  }, t[15] = y, t[16] = M) : M = t[16];
  const D = M;
  let L;
  return t[17] !== D || t[18] !== v ? (L = {
    intersectionObserver: D,
    setRootRef: v
  }, t[17] = D, t[18] = v, t[19] = L) : L = t[19], L;
}
var _jf = W({
  "useVirtualizedIntersectionObserver.js"() {
    "use strict";

    I();
  }
});
function bjf(e) {
  const t = e.split("/").pop() ?? e,
    i = t.toLowerCase().split(".")[0];
  if (i && c2s[i]) return c2s[i];
  const r = t.split(".").pop()?.toLowerCase();
  return r ? qeu[r] ?? "text" : "text";
}
var qeu,
  c2s,
  yjf = W({
    "languageDetection.js"() {
      "use strict";

      I(), qeu = {
        js: "javascript",
        jsx: "jsx",
        mjs: "javascript",
        cjs: "javascript",
        ts: "typescript",
        tsx: "tsx",
        mts: "typescript",
        cts: "typescript",
        py: "python",
        pyw: "python",
        pyi: "python",
        java: "java",
        kt: "kotlin",
        kts: "kotlin",
        scala: "scala",
        groovy: "groovy",
        gradle: "groovy",
        c: "c",
        h: "c",
        cpp: "cpp",
        cc: "cpp",
        cxx: "cpp",
        hpp: "cpp",
        hxx: "cpp",
        hh: "cpp",
        cs: "csharp",
        fs: "fsharp",
        fsx: "fsharp",
        go: "go",
        rs: "rust",
        rb: "ruby",
        erb: "erb",
        rake: "ruby",
        gemspec: "ruby",
        php: "php",
        swift: "swift",
        m: "objective-c",
        mm: "objective-cpp",
        sh: "zsh",
        bash: "bash",
        zsh: "zsh",
        fish: "fish",
        ps1: "powershell",
        psm1: "powershell",
        html: "html",
        htm: "html",
        css: "css",
        scss: "scss",
        sass: "sass",
        less: "less",
        vue: "vue",
        svelte: "svelte",
        json: "json",
        ndjson: "json",
        jsonc: "jsonc",
        json5: "json5",
        yaml: "yaml",
        yml: "yaml",
        toml: "toml",
        xml: "xml",
        svg: "xml",
        ini: "ini",
        cfg: "ini",
        conf: "ini",
        properties: "properties",
        env: "dotenv",
        md: "markdown",
        mdx: "mdx",
        rst: "rst",
        tex: "latex",
        latex: "latex",
        sql: "sql",
        mysql: "sql",
        pgsql: "sql",
        lua: "lua",
        perl: "perl",
        pl: "perl",
        pm: "perl",
        r: "r",
        R: "r",
        dart: "dart",
        ex: "elixir",
        exs: "elixir",
        erl: "erlang",
        hrl: "erlang",
        hs: "haskell",
        lhs: "haskell",
        clj: "clojure",
        cljs: "clojure",
        cljc: "clojure",
        lisp: "lisp",
        cl: "lisp",
        elm: "elm",
        ml: "ocaml",
        mli: "ocaml",
        nim: "nim",
        zig: "zig",
        v: "v",
        cr: "crystal",
        jl: "julia",
        tf: "terraform",
        tfvars: "terraform",
        hcl: "hcl",
        dockerfile: "dockerfile",
        containerfile: "dockerfile",
        nginx: "nginx",
        apache: "apache",
        graphql: "graphql",
        gql: "graphql",
        prisma: "prisma",
        proto: "protobuf",
        diff: "diff",
        patch: "diff",
        asm: "asm",
        s: "asm",
        makefile: "makefile",
        mk: "makefile",
        cmake: "cmake",
        wat: "wasm",
        wast: "wasm",
        glsl: "glsl",
        vert: "glsl",
        frag: "glsl",
        hlsl: "hlsl",
        gitignore: "text"
      }, c2s = {
        dockerfile: "dockerfile",
        containerfile: "dockerfile",
        makefile: "makefile",
        gnumakefile: "makefile",
        cmakelists: "cmake",
        gemfile: "ruby",
        rakefile: "ruby",
        procfile: "yaml",
        vagrantfile: "ruby"
      };
    }
  });
function Sjf(e) {
  if (e == null || !e.hasChanges) return;
  const {
    lines: t
  } = e;
  let n,
    i,
    r = 0;
  for (let s = 0; s < t.length; s++) {
    const o = t[s];
    if (o.originalLineNumber !== void 0 && o.modifiedLineNumber !== void 0 && (r = o.modifiedLineNumber - o.originalLineNumber), o.type === "unchanged" || o.isSyntheticUnchanged) continue;
    let a;
    if (o.type === "added" ? (a = o.modifiedLineNumber, r++) : o.originalLineNumber !== void 0 && (a = o.originalLineNumber + r, r--), a !== void 0) {
      if (n === void 0) {
        n = a, i = a;
        continue;
      }
      a < n ? n = a : a > i && (i = a);
    }
  }
  if (!(n === void 0 || i === void 0)) return {
    startLine: n,
    endLine: i
  };
}
var kjf = W({
  "edit-tool-call-file-range.js"() {
    "use strict";

    I();
  }
});
import { createContext as wjf, useContext as Cjf } from "./react-runtime/react/esm-index-production.js";
function Uyt(e) {
  const t = Cjf(l2s);
  if (t === null) throw new Error(`${e} must be used within TranscriptCard.Root`);
  return t;
}
var l2s,
  YQe = W({
    "TranscriptCardContext.js"() {
      "use strict";

      I(), l2s = wjf(null);
    }
  });
import { jsx as Tjf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ejf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ijf(e) {
  const t = Ejf(13),
    {
      children: n,
      inset: i,
      rootStyle: r,
      contentRef: s,
      style: o
    } = e,
    a = i === void 0 ? "tool-card" : i,
    {
      layout: c
    } = Uyt("TranscriptCard.Content");
  let l;
  t[0] !== a || t[1] !== c || t[2] !== r ? (l = Pn(JFi.content, a === "tool-card" ? JFi.contentInset : null, c === "row" ? JFi.contentRow : null, r), t[0] = a, t[1] = c, t[2] = r, t[3] = l) : l = t[3];
  const u = l;
  let h;
  t[4] !== u.style || t[5] !== o ? (h = o === void 0 ? u.style : {
    ...u.style,
    ...o
  }, t[4] = u.style, t[5] = o, t[6] = h) : h = t[6];
  let p;
  return t[7] !== u.className || t[8] !== n || t[9] !== s || t[10] !== a || t[11] !== h ? (p = Tjf("div", {
    ref: s,
    className: u.className,
    "data-component": "transcript-card-content",
    "data-inset": a,
    style: h,
    children: n
  }), t[7] = u.className, t[8] = n, t[9] = s, t[10] = a, t[11] = h, t[12] = p) : p = t[12], p;
}
var JFi,
  xjf = W({
    "TranscriptCardContent.js"() {
      "use strict";

      I(), Ac(), YQe(), JFi = {
        content: {
          kB7OPa: "ui-9f619",
          k7Eaqz: "ui-euugli",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-1tczf2g",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        contentInset: {
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          $$css: !0
        },
        contentRow: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          kCS8Yb: "ui-1t1x2f9",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-1tczf2g",
          $$css: !0
        }
      };
    }
  });
import { jsx as u2s, jsxs as Ajf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Rjf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Mjf(e) {
  const t = Rjf(15),
    {
      insetLeading: n,
      tertiaryAction: i,
      secondaryAction: r,
      primaryAction: s,
      rootStyle: o
    } = e,
    a = n === void 0 ? !1 : n;
  Uyt("TranscriptCard.Footer");
  const c = a ? d2s.insetLeading : null;
  let l;
  t[0] !== o || t[1] !== c ? (l = qr({
    rootClass: "ui-transcript-card-footer",
    stylexStyles: [d2s.root, c, o]
  }), t[0] = o, t[1] = c, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-78zum5 ui-6s0dn4 ui-ack27t ui-euugli"
  }, t[3] = h) : h = t[3];
  const p = h,
    g = a || void 0;
  let f;
  t[4] !== i ? (f = i != null ? u2s("div", {
    className: p.className,
    "data-component": "transcript-card-footer-tertiary",
    style: p.style,
    children: i
  }) : null, t[4] = i, t[5] = f) : f = t[5];
  let v;
  t[6] !== r ? (v = r != null ? u2s(LI, {
    buttonVariant: "text",
    children: r
  }) : null, t[6] = r, t[7] = v) : v = t[7];
  let b;
  return t[8] !== u.className || t[9] !== u.style || t[10] !== s || t[11] !== g || t[12] !== f || t[13] !== v ? (b = u2s(LI, {
    buttonRounded: !0,
    buttonSize: "md",
    children: Ajf("div", {
      className: u.className,
      "data-component": "transcript-card-footer",
      "data-inset-leading": g,
      style: u.style,
      children: [f, v, s]
    })
  }), t[8] = u.className, t[9] = u.style, t[10] = s, t[11] = g, t[12] = f, t[13] = v, t[14] = b) : b = t[14], b;
}
var d2s,
  Djf = W({
    "TranscriptCardFooter.js"() {
      "use strict";

      I(), YQe(), yh(), xM(), d2s = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-13a6bvl",
          kOIVth: "ui-pkkfsy",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        insetLeading: {
          kE3dHu: "ui-1lz5kvy",
          $$css: !0
        }
      };
    }
  });
import { createContext as Pjf, useContext as Ljf } from "./react-runtime/react/esm-index-production.js";
function $yt(e) {
  if (!Ljf(h2s)) throw new Error(`${e} must be used within TranscriptCard.Header`);
}
var h2s,
  XQe = W({
    "TranscriptCardHeaderContext.js"() {
      "use strict";

      I(), h2s = Pjf(!1);
    }
  });
import { jsx as zeu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Njf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ojf(e) {
  return [Keu, Hyt.header, e.inset === 12 ? Hyt.inset12 : null, e.paddingBottom === !1 ? Hyt.noPaddingBottom : null, e.variant !== "flat" ? Hyt.headerHoverable : null, e.withDivider && e.variant === "default" ? Hyt.headerWithDivider : null, e.clickable ? Hyt.headerClickable : null, e.rootStyle];
}
function Fjf(e) {
  const t = Njf(16),
    {
      children: n,
      variant: i,
      inset: r,
      withDivider: s,
      paddingBottom: o,
      title: a,
      onClick: c,
      rootStyle: l
    } = e,
    u = i === void 0 ? "default" : i,
    h = r === void 0 ? 8 : r,
    p = s === void 0 ? !1 : s,
    g = o === void 0 ? !0 : o;
  Uyt("TranscriptCard.Header");
  let f;
  t[0] !== h || t[1] !== c || t[2] !== g || t[3] !== l || t[4] !== u || t[5] !== p ? (f = Pn(Ojf({
    clickable: c !== void 0,
    inset: h,
    paddingBottom: g,
    rootStyle: l,
    variant: u,
    withDivider: p
  })), t[0] = h, t[1] = c, t[2] = g, t[3] = l, t[4] = u, t[5] = p, t[6] = f) : f = t[6];
  const v = f,
    b = g ? void 0 : "false";
  let y;
  return t[7] !== v.className || t[8] !== v.style || t[9] !== n || t[10] !== h || t[11] !== c || t[12] !== b || t[13] !== a || t[14] !== u ? (y = zeu(h2s.Provider, {
    value: !0,
    children: zeu("div", {
      className: v.className,
      "data-component": "transcript-card-header",
      "data-variant": u,
      "data-inset": h,
      "data-padding-bottom": b,
      style: v.style,
      title: a,
      onClick: c,
      children: n
    })
  }), t[7] = v.className, t[8] = v.style, t[9] = n, t[10] = h, t[11] = c, t[12] = b, t[13] = a, t[14] = u, t[15] = y) : y = t[15], y;
}
var Keu,
  Hyt,
  Bjf = W({
    "TranscriptCardHeader.js"() {
      "use strict";

      I(), Ac(), YQe(), XQe(), Keu = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, Hyt = {
        header: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-1cy8zhl",
          kLKAdn: "ui-13ly8rp",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-1xlntvz",
          kE3dHu: "ui-yab65l",
          kWkggS: "ui-jbqb8w",
          k7Eaqz: "ui-euugli",
          kOIVth: "ui-pkkfsy",
          kB7OPa: "ui-9f619",
          kzqmXN: "ui-h8yej3",
          kMwMTN: "ui-1heor9g",
          kMv6JI: "ui-jb2p0i",
          k63SB2: "ui-1pd3egz",
          k9WMMc: "ui-dpxx8g",
          $$css: !0
        },
        noPaddingBottom: {
          kGO01o: "ui-18d9i69",
          $$css: !0
        },
        headerHoverable: {
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          k1ekBW: "ui-15406qy",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        headerWithDivider: {
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kL6WhQ: "ui-8daab9",
          $$css: !0
        },
        headerClickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        inset12: {
          kpe85a: "ui-1jkygx",
          kE3dHu: "ui-1o7kk3e",
          $$css: !0
        }
      };
    }
  });
import { jsx as Ujf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $jf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Hjf(e) {
  const t = $jf(3),
    {
      children: n
    } = e;
  $yt("TranscriptCard.HeaderContent");
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-euugli ui-4jlmx6 ui-l56j7k ui-137clkk ui-dpxx8g"
  }, t[0] = i) : i = t[0];
  const r = i;
  let s;
  return t[1] !== n ? (s = Ujf("div", {
    className: r.className,
    "data-component": "transcript-card-header-content",
    style: r.style,
    children: n
  }), t[1] = n, t[2] = s) : s = t[2], s;
}
var Wjf = W({
  "TranscriptCardHeaderContent.js"() {
    "use strict";

    I(), XQe();
  }
});
import { jsx as Gjf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as jjf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Vjf(e) {
  const t = jjf(7),
    {
      children: n,
      lineClamp: i
    } = e,
    r = i === void 0 ? 1 : i;
  $yt("TranscriptCard.HeaderDescription");
  const s = r === 2 ? p2s.clamp2 : null;
  let o;
  t[0] !== s ? (o = [p2s.root, s], t[0] = s, t[1] = o) : o = t[1];
  const a = r === 1 ? !0 : void 0;
  let c;
  return t[2] !== n || t[3] !== r || t[4] !== o || t[5] !== a ? (c = Gjf($s, {
    as: "span",
    color: "tertiary",
    "data-component": "transcript-card-header-description",
    "data-line-clamp": r,
    rootStyle: o,
    size: "md",
    truncate: a,
    weight: "regular",
    children: n
  }), t[2] = n, t[3] = r, t[4] = o, t[5] = a, t[6] = c) : c = t[6], c;
}