function IaS(t) {
  const e = uHt(t);
  if (!t.providerIdentifier && !t.toolName && !t.rawName) return {
    action: "MCP",
    details: ""
  };
  const n = e.toolName || e.name;
  if (xsp(e, n)) return waS(n.replace(/^browser_/, ""), xaS(t.args));
  const i = raS(t.providerIdentifier, n);
  return i || {
    action: "MCP",
    details: baS(e)
  };
}
function xaS(t) {
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const e = {};
  for (const [n, i] of Object.entries(t)) (i == null || typeof i == "string" || typeof i == "number" || typeof i == "boolean") && (e[n] = i);
  return e;
}
function c8r(t) {
  switch (t.case) {
    case "awaitToolCall":
      {
        const e = PCa(t.taskId),
          n = t.regex?.trim() ?? "";
        return n.length > 0 && e.length > 0 ? {
          action: "Await",
          details: `${n} in ${e}`
        } : n.length > 0 ? {
          action: "Await",
          details: n
        } : {
          action: "Await",
          details: e
        };
      }
    case "readToolCall":
      {
        const e = Isp(t.path);
        if (e) return {
          action: e.completedAction,
          details: e.details ?? ""
        };
        if (SaS(t.path)) return {
          action: "Read",
          details: "tool output"
        };
        const n = T2e(t.path);
        return t.displayRange ? {
          action: "Read",
          details: `${n} L${t.displayRange.startLine}-${t.displayRange.endLine}`
        } : {
          action: "Read",
          details: n
        };
      }
    case "readMcpResourceToolCall":
      return {
        action: "Read",
        details: Lsp(t)
      };
    case "grepToolCall":
      {
        const e = t.path ? ` in ${T2e(t.path)}` : "";
        return {
          action: "Grepped",
          details: `${t.pattern}${e}`
        };
      }
    case "globToolCall":
      {
        const e = t.targetDirectory;
        return {
          action: "Glob",
          details: e && e.length > 0 ? `${t.globPattern} in ${T2e(e)}` : t.globPattern
        };
      }
    case "lsToolCall":
      return {
        action: "LS",
        details: T2e(t.path)
      };
    case "shellToolCall":
      return {
        action: "Shell",
        details: r8r(t.description)
      };
    case "editToolCall":
      return {
        action: "Edit",
        details: t.path ? T2e(t.path) : ""
      };
    case "deleteToolCall":
      return {
        action: "Delete",
        details: t.path ? T2e(t.path) : ""
      };
    case "semSearchToolCall":
      return {
        action: "Search",
        details: Nsp(t.query, Osp)
      };
    case "webSearchToolCall":
      return {
        action: "Web Search",
        details: t.searchTerm
      };
    case "generateImageToolCall":
      {
        const e = t.prompt?.trim() ?? "";
        return {
          action: "Generated image",
          details: e ? Nsp(e, Fsp) : ""
        };
      }
    case "webFetchToolCall":
      return {
        action: "Web Fetch",
        details: t.url
      };
    case "taskToolCall":
      return {
        action: "Task",
        details: t.description || "subagent"
      };
    case "readLintsToolCall":
      return {
        action: "ReadLints",
        details: ""
      };
    case "readTodosToolCall":
      return {
        action: "Read",
        details: "to-do list"
      };
    case "updateTodosToolCall":
      return l8r(t, !1);
    case "getMcpToolsToolCall":
      return {
        action: "Explored",
        details: "available tools"
      };
    case "mcpToolCall":
      return IaS(t);
    case "askQuestionToolCall":
      {
        const e = Asp(a8r(t));
        return t.isSettled ? t.isSkipped ? {
          action: "Skipped",
          details: e
        } : {
          action: "Asked",
          details: e
        } : {
          action: "Asking",
          details: "questions"
        };
      }
    case "reflectToolCall":
      {
        const e = t.nextSteps || "";
        return {
          action: "Reflect",
          details: e.length > MCa ? `${e.slice(0, MCa - 3)}...` : e
        };
      }
    case "createPlanToolCall":
    case "computerUseToolCall":
    case "connectScmToolCall":
    case "switchModeToolCall":
    case "mcpAuthToolCall":
    case "replaceEnvToolCall":
    case "setupVmEnvironmentToolCall":
      return {
        action: RCa(t.case),
        details: ""
      };
    case "unrendered":
      return t.displayOverride ? {
        action: t.displayOverride.action,
        details: t.displayOverride.details
      } : {
        action: RCa(t.toolCase),
        details: t.detail ?? ""
      };
  }
}
var Osp,
  Fsp,
  MCa,
  i0n = L({
    "tool-call-view-model-description.js"() {
      "use strict";

      E(), Pvi(), TCa(), o8r(), i8r(), Dsp(), Osp = 40, Fsp = 48, MCa = 60;
    }
  });
function u8r(t) {
  const e = t.toolCallVm;
  return e.case === "unrendered" ? e.toolCase : e.case;
}
function DCa(t, e) {
  return Wsp.has(t);
}
function AaS(t, e) {
  return NCa(t, e, b0t);
}
function RaS(t) {
  return t.outcome.resultCase !== void 0 || t.argsPath !== void 0;
}
function NCa(t, e, n) {
  return DCa(t) ? !0 : t === "shellToolCall" ? pCa(n) : t === "deleteToolCall" ? xvi(n) : t === "editToolCall" ? xvi(n) && e.case === "editToolCall" && RaS(e) : !1;
}
function dHt(t) {
  return qsp.some(e => t.providerIdentifier.includes(e)) || t.toolName.startsWith("browser_") || t.name.startsWith("browser_");
}
function LCa(t) {
  if (t.type !== "tool-call") return !1;
  const e = t.toolCallVm;
  return e.case !== "mcpToolCall" ? !1 : dHt(uHt(e));
}
function Bsp(t) {
  return Gsp.has(t);
}
function Usp(t) {
  return t.case === "deleteToolCall" && t.outcome.resultCase === "success";
}
function OCa(t, e = 100, n = 2) {
  return !(t.length > e || t.split(`
`).length > n || /```|^#{1,6}\s|^\s*[-*]\s|\|.*\|/m.test(t));
}
function PaS(t, e, n) {
  switch (t.type) {
    case "thinking":
      return e && n.groupThinking;
    case "assistant-message":
      return e && n.groupText && OCa(t.message, n.textMaxLength, n.textMaxLines);
    case "tool-call":
      return LaS(t) ? !1 : n.isToolGroupable(u8r(t), t.toolCallVm);
  }
}
function Grt(t) {
  return t.type === "tool-call";
}
function jsp(t) {
  return Grt(t) && t.toolCallVm.case === "awaitToolCall";
}
function MaS(t) {
  return Grt(t) && t.toolCallVm.case === "readToolCall";
}
function DaS(t) {
  if (!Grt(t) || t.toolCallVm.case !== "grepToolCall") return !1;
  const e = t.toolCallVm.path;
  return e ? Esp(e) : !1;
}
function NaS(t) {
  return t.type === "assistant-message";
}
function Mvi(t) {
  return Grt(t) && t.toolCallVm.case === "shellToolCall";
}
function Dvi(t) {
  return Grt(t) && (t.toolCallVm.case === "editToolCall" || t.toolCallVm.case === "deleteToolCall");
}
function LaS(t) {
  return Dvi(t) && t.approval?.status === "pending";
}
function OaS(t, e, n, i) {
  if (e.type !== "tool-call") return !1;
  const r = Dvi(e),
    s = Mvi(e);
  if (n) {
    if (!t.some(({
      step: c
    }) => c.type === "tool-call")) return !1;
    if (t.some(({
      step: c
    }) => Grt(c) && Mvi(c)) !== s) return !0;
  }
  return !Srp(i) && t.some(({
    step: a
  }) => Grt(a) && Dvi(a) !== r) ? !0 : !krp(i) && t.some(({
    step: a
  }) => Grt(a) && Mvi(a) !== s);
}
function FaS(t) {
  return Grt(t) && t.toolCallVm.case === "mcpToolCall";
}
function BaS(t) {
  return (t.type === "thinking" || jsp(t) || MaS(t) || DaS(t) || Mvi(t) || FaS(t)) && !Dvi(t);
}
function FCa(t) {
  const e = [];
  for (const {
    step: n,
    index: i
  } of t) {
    if (n.type !== "tool-call") continue;
    const r = n.toolCallVm;
    r.case === "editToolCall" ? r.outcome.resultCase === "success" ? e.push({
      kind: "edit",
      path: r.path || void 0,
      index: i,
      beforeContent: n.editToolCallDisplay?.beforeContent ?? r.beforeContent,
      afterContent: n.editToolCallDisplay?.afterContent ?? r.afterContent,
      precomputedDiff: n.editToolCallDisplay?.precomputedDiff,
      linesAdded: r.linesAdded,
      linesRemoved: r.linesRemoved,
      isSuccessful: !0
    }) : e.push({
      kind: "edit",
      path: r.argsPath,
      index: i,
      isSuccessful: !1
    }) : r.case === "deleteToolCall" && Usp(r) && e.push({
      kind: "delete",
      path: r.path || void 0,
      index: i,
      prevContent: r.beforeContent
    });
  }
  return e;
}
function UaS(t) {
  return t.some(({
    step: e
  }) => Dvi(e));
}
function jaS(t, e) {
  const n = [],
    i = [];
  let r = 0,
    s = 0,
    o = 0,
    a = 0,
    l = 0;
  const c = new Map();
  let u = 0,
    d = 0,
    h = 0,
    p,
    f = !1;
  for (const {
    step: b
  } of t) {
    if (b.type === "thinking") {
      b.thinkingDurationMs !== void 0 && (p = (p ?? 0) + b.thinkingDurationMs);
      continue;
    }
    if (b.type === "assistant-message") {
      f = !0;
      continue;
    }
    const y = b.toolCallVm;
    switch (u8r(b)) {
      case "readToolCall":
        {
          const S = y.case === "readToolCall" ? y.path : void 0;
          S && n.push(T2e(S));
          break;
        }
      case "lsToolCall":
        {
          const S = y.case === "lsToolCall" ? y.path : void 0;
          S && i.push(T2e(S));
          break;
        }
      case "globToolCall":
      case "grepToolCall":
      case "semSearchToolCall":
      case "searchConversationsToolCall":
      case "webSearchToolCall":
      case "getMcpToolsToolCall":
        {
          r++;
          break;
        }
      case "fetchToolCall":
      case "webFetchToolCall":
        {
          s++;
          break;
        }
      case "readLintsToolCall":
        {
          o++;
          break;
        }
      case "shellToolCall":
        {
          a++;
          break;
        }
      case "mcpToolCall":
        {
          if (y.case !== "mcpToolCall") break;
          if (dHt(uHt(y))) {
            u++;
            break;
          }
          l++;
          const S = y.serverIdentifier ?? y.providerIdentifier;
          S && c.set(S, (c.get(S) ?? 0) + 1);
          break;
        }
      case "taskToolCall":
        {
          d++;
          break;
        }
      case "generateImageToolCall":
        {
          h++;
          break;
        }
      default:
        break;
    }
  }
  const g = e && UaS(t) ? e(t) : ICa(FCa(t)),
    _ = [...c.entries()].sort(([, b], [, y]) => y - b).map(([b, y]) => ({
      id: b,
      count: y
    }));
  return {
    summary: {
      files: n,
      directories: i,
      searches: r,
      fetches: s,
      lints: o,
      commands: a,
      mcpToolCalls: l,
      mcpServers: _,
      browserActions: u,
      ...g,
      taskCalls: d,
      images: h
    },
    thinkingDurationMs: p,
    hasText: f
  };
}
function d8r(t, e) {
  const n = [...t],
    {
      summary: i,
      thinkingDurationMs: r,
      hasText: s
    } = jaS(n, e);
  return {
    steps: n,
    summary: i,
    thinkingDurationMs: r,
    hasText: s
  };
}
function Nvi(t, e, n) {
  if (t.length === 0) return [];
  const i = t.some(({
      step: u
    }) => u.type === "thinking"),
    r = !i && t.every(({
      step: u
    }) => u.type === "assistant-message" ? !0 : u.type === "tool-call" ? Bsp(u8r(u)) : !1),
    s = t.filter(({
      step: u
    }) => u.type === "tool-call").length,
    o = s === 1 && t.some(({
      step: u
    }) => Mvi(u)),
    a = r ? Math.max(e, 3) : e;
  if ((o ? s : i ? t.length : s) < a) return t.map(u => ({
    type: "single",
    step: u.step,
    stepIndex: u.index
  }));
  const c = d8r(t, n);
  return [{
    type: "group",
    group: c,
    startIndex: c.steps[0].index
  }];
}
function BCa(t) {
  if (t.length === 0) return [];
  const e = t.filter(({
    step: s
  }) => s.type === "tool-call").length;
  if (e < 2) return t.map(s => ({
    type: "single",
    step: s.step,
    stepIndex: s.index
  }));
  const n = [...t];
  let i;
  for (const {
    step: s
  } of n) s.type === "thinking" && s.thinkingDurationMs !== void 0 && (i = (i ?? 0) + s.thinkingDurationMs);
  return [{
    type: "browser-group",
    group: {
      steps: n,
      summary: {
        files: [],
        directories: [],
        searches: 0,
        fetches: 0,
        lints: 0,
        commands: 0,
        browserActions: e
      },
      thinkingDurationMs: i,
      hasText: !1
    },
    startIndex: n[0].index
  }];
}
function UCa(t, e) {
  if (t.length === 0) return [];
  const n = d8r(t, e),
    i = n.steps.filter(({
      step: s
    }) => s.type === "tool-call").length;
  if (i < Hsp) return n.steps.map(s => ({
    type: "single",
    step: s.step,
    stepIndex: s.index
  }));
  const r = {
    ...n,
    summary: {
      ...n.summary,
      waitingActions: i
    }
  };
  return [{
    type: "waiting-group",
    group: r,
    startIndex: r.steps[0].index
  }];
}
function $sp(t, e) {
  const n = e?.conversationDensity,
    i = n ?? b0t,
    r = {
      groupThinking: e?.groupThinking ?? !0,
      groupText: e?.groupText ?? !0,
      textMaxLength: e?.textMaxLength ?? 100,
      textMaxLines: e?.textMaxLines ?? 2,
      minGroupSize: e?.minGroupSize ?? 1,
      conversationDensity: i,
      separateShellGroups: e?.separateShellGroups ?? !1,
      isToolGroupable: e?.isToolGroupable ?? (n !== void 0 ? (p, f) => NCa(p, f, n) : DCa),
      resolveFileChangeSummary: e?.resolveFileChangeSummary
    },
    s = e?.shouldSkip,
    o = e?.shouldDrop,
    a = e?.isCompleted ?? !1,
    l = [],
    c = [],
    u = [],
    d = [],
    h = () => {
      d.length > 0 && (l.push(...UCa(d, r.resolveFileChangeSummary)), d.length = 0), u.length > 0 && (l.push(...BCa(u)), u.length = 0), c.length > 0 && (l.push(...Nvi(c, r.minGroupSize, r.resolveFileChangeSummary)), c.length = 0);
    };
  for (let p = 0; p < t.length; p++) {
    const f = t[p];
    if (s?.(f, p) || o?.(f, t[p + 1], p)) continue;
    if (d.length > 0) if (NaS(f)) l.push(...UCa(d, r.resolveFileChangeSummary)), d.length = 0;else if (BaS(f)) {
      d.push({
        step: f,
        index: p
      });
      continue;
    } else l.push(...UCa(d, r.resolveFileChangeSummary)), d.length = 0;
    if (jsp(f)) {
      u.length > 0 && (l.push(...BCa(u)), u.length = 0);
      let b;
      c.length > 0 && c[c.length - 1].step.type === "thinking" && (b = c.pop()), c.length > 0 && (l.push(...Nvi(c, r.minGroupSize, r.resolveFileChangeSummary)), c.length = 0), b && d.push(b), d.push({
        step: f,
        index: p
      });
      continue;
    }
    if (a && p === t.length - 1 && f.type === "assistant-message") {
      h(), l.push({
        type: "single",
        step: f,
        stepIndex: p
      });
      continue;
    }
    const g = LCa(f),
      _ = u.length > 0 && f.type === "thinking";
    if (g || _) c.length > 0 && (l.push(...Nvi(c, r.minGroupSize, r.resolveFileChangeSummary)), c.length = 0), u.push({
      step: f,
      index: p
    });else {
      u.length > 0 && (l.push(...BCa(u)), u.length = 0);
      const b = c.length > 0;
      PaS(f, b, r) ? (c.length > 0 && OaS(c, f, r.separateShellGroups, r.conversationDensity) && (l.push(...Nvi(c, r.minGroupSize, r.resolveFileChangeSummary)), c.length = 0), c.push({
        step: f,
        index: p
      })) : (c.length > 0 && (l.push(...Nvi(c, r.minGroupSize, r.resolveFileChangeSummary)), c.length = 0), l.push({
        type: "single",
        step: f,
        stepIndex: p
      }));
    }
  }
  return h(), l;
}
var Hsp,
  Wsp,
  Gsp,
  qsp,
  hHt = L({
    "step-grouping.js"() {
      "use strict";

      E(), aHt(), ksp(), i8r(), i0n(), Pvi(), Hsp = 2, Wsp = new Set(["readToolCall", "grepToolCall", "globToolCall", "lsToolCall", "semSearchToolCall", "searchConversationsToolCall", "readLintsToolCall", "readTodosToolCall", "fetchToolCall", "webFetchToolCall", "webSearchToolCall", "getMcpToolsToolCall", "generateImageToolCall"]), Gsp = new Set(["readToolCall", "lsToolCall"]), qsp = ["cursor-ide-browser", "cursor-browser-extension"];
    }
  });
function jCa(t) {
  return $Ca[t];
}
function h8r(t) {
  return $Ca[t];
}
function Lvi({
  toolCase: t,
  isNewFile: e = !1
}) {
  return t === "editToolCall" && e ? zsp : jCa(t);
}
var $Ca,
  zsp,
  pHt = L({
    "tool-action-labels.js"() {
      "use strict";

      E(), $Ca = {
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
      }, zsp = {
        loading: "Creating",
        completed: "Created",
        error: "Create"
      };
    }
  });
function Vsp(t) {
  return t.case === "unrendered" ? t.toolCase : t.case;
}
function Ksp(t, e) {
  const n = h8r(t);
  return n ? e.loading ? n.loading : e.hasError ? n.error : n.completed : "Tool";
}
function nGe(t) {
  switch (t.case) {
    case "awaitToolCall":
      {
        const e = t.awaitOutcome.awaitCase;
        return e !== "complete" && e !== "stillRunning";
      }
    case "mcpToolCall":
      {
        const e = t.result;
        return e === void 0 ? !1 : e.resultCase === "success" ? e.isError === !0 : !0;
      }
    case "askQuestionToolCall":
      return t.outcome.resultCase === "error";
    default:
      {
        const e = t.outcome.resultCase;
        return e !== void 0 && e !== "success";
      }
  }
}
function Ovi(t) {
  if (!(t.case !== "editToolCall" && t.case !== "deleteToolCall") && T4h(t.path)) return t.case === "editToolCall" ? "update" : "delete";
}
function p8r(t) {
  return k91(t, {
    wholeSeconds: !0
  }) ?? "0s";
}
function Ysp(t, e) {
  return t ? e && e.length > 0 ? `for ${e} in ${t}` : `for ${t}` : "";
}
function $aS(t) {
  if (t.awaitOutcome.awaitCase !== "stillRunning") return !1;
  const e = t.blockUntilMs ?? 3e4,
    n = !!t.awaitOutcome.regexMatch;
  return e > 0 && !n;
}
function HaS({
  vm: t,
  loading: e,
  nowMs: n,
  startMs: i
}) {
  const r = PCa(t.taskId),
    s = t.blockUntilMs,
    o = t.regex?.trim() ?? "",
    a = !e && $aS(t),
    l = !e && nGe(t);
  if (e) {
    const d = Ysp(r, void 0);
    if (s !== void 0 && s > 0) {
      const h = Math.max(0, n - i),
        p = Math.max(0, s - h);
      return {
        action: "Waiting",
        details: d.length > 0 ? p > 0 ? `up to ${p8r(p)} ${d}` : d : p > 0 ? p8r(p) : ""
      };
    }
    return {
      action: "Waiting",
      details: d
    };
  }
  if (l) return {
    action: "Wait skipped",
    details: ""
  };
  if (a || t.awaitOutcome.awaitCase === "stillRunning" && s === 0) return {
    action: "Waited",
    details: s === 0 ? "briefly" : s !== void 0 && s > 0 ? p8r(s) : ""
  };
  const c = t.awaitOutcome.awaitCase === "complete" || t.awaitOutcome.awaitCase === "stillRunning" ? !!t.awaitOutcome.regexMatch : !1,
    u = Ysp(r, c ? o : void 0);
  return {
    action: "Waited",
    details: u.length > 0 ? u : s !== void 0 && s > 0 ? p8r(s) : ""
  };
}
function mwe({
  vm: t,
  loading: e,
  hasError: n,
  nowMs: i = Date.now(),
  startedAtMs: r
}) {
  const s = Vsp(t),
    {
      details: o
    } = c8r(t),
    a = n ?? (!e && nGe(t)),
    l = Ksp(s, {
      loading: e,
      hasError: a
    }),
    c = a ? "attempted" : o,
    u = Ovi(t);
  if (u !== void 0) return kCa({
    kind: u,
    loading: e,
    hasError: a
  });
  switch (t.case) {
    case "awaitToolCall":
      {
        const d = HaS({
          vm: t,
          loading: e,
          nowMs: i,
          startMs: r ?? i
        });
        return {
          action: d.action,
          details: d.details
        };
      }
    case "readToolCall":
      {
        const d = Isp(t.path);
        return {
          action: d && !a ? e ? d.loadingAction : d.completedAction : l,
          details: d && !a ? d.details : c
        };
      }
    case "editToolCall":
      {
        const d = Lvi({
          toolCase: "editToolCall",
          isNewFile: t.isNewFile
        });
        return {
          action: e ? d.loading : a ? d.error : d.completed,
          details: c
        };
      }
    case "getMcpToolsToolCall":
      return {
        action: e ? "Exploring" : "Explored",
        details: "available tools"
      };
    case "updateTodosToolCall":
      return l8r(t, e);
    case "askQuestionToolCall":
      {
        const d = Asp(a8r(t));
        return t.isSettled ? a || nGe(t) ? {
          action: Ksp(s, {
            loading: !1,
            hasError: !0
          }),
          details: "attempted",
          loading: !1
        } : t.isSkipped ? {
          action: "Skipped",
          details: d,
          loading: !1
        } : {
          action: "Asked",
          details: d,
          loading: !1
        } : {
          action: "Asking questions",
          details: "",
          loading: !0
        };
      }
    case "mcpToolCall":
      {
        const d = uHt(t),
          h = !!(t.providerIdentifier ?? t.toolName ?? t.rawName);
        if (h && dHt(d)) {
          const f = c8r(t);
          return {
            action: f.action,
            details: f.details
          };
        }
        if (h && wCa(t.providerIdentifier)) {
          const f = d.toolName || d.name,
            g = f.trim().startsWith("fsd-") ? f.trim() : `fsd-${f.trim()}`,
            _ = naS({
              toolName: g,
              loading: e,
              hasError: a
            });
          if (_) return _;
        }
        const p = a ? void 0 : CaS(h ? d : void 0);
        return {
          action: l,
          details: c,
          mcp: p
        };
      }
    case "unrendered":
      return t.displayOverride ? {
        action: t.displayOverride.action,
        details: t.displayOverride.details
      } : {
        action: l,
        details: c
      };
    default:
      return {
        action: l,
        details: c
      };
  }
}
function WaS(t) {
  return t.details ? `${t.action} ${t.details}` : t.action;
}
function GaS(t) {
  return t.details ? !1 : t.action === "Locked browser" || t.action === "Unlocked browser";
}
function Fvi(t) {
  const e = mwe(t);
  if (!GaS(e)) return WaS(e);
}
var E_e = L({
  "tool-call-view-model-display-state.js"() {
    "use strict";

    E(), msp(), TCa(), hHt(), pHt(), i8r(), i0n(), M4h(), w91();
  }
});
function qaS(t, e) {
  const n = {
      status: "settled",
      resultCase: "error"
    },
    i = t === void 0 ? void 0 : {
      ...t,
      outcome: {
        ...t.outcome,
        ...n
      }
    };
  return i !== void 0 && nGe(i) ? i : {
    callId: e,
    case: "unrendered",
    toolCase: t === void 0 ? "truncatedToolCall" : t.case === "unrendered" ? t.toolCase : t.case,
    outcome: n
  };
}
var zaS = L({
  "conversation-hydration-error-tool-call.js"() {
    "use strict";

    E(), E_e();
  }
});
import { c as VaS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as Bvi, useEffect as Xsp } from "./react-runtime/react/esm-index-production.js";
function Uvi(t) {
  const e = VaS(20);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const {
      rootMargin: i,
      defaultRoot: r
    } = n,
    s = Bvi(r),
    o = Bvi(r),
    a = Bvi(null);
  let l;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (l = new Map(), e[2] = l) : l = e[2];
  const c = Bvi(l);
  let u;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (u = new Set(), e[3] = u) : u = e[3];
  const d = Bvi(u);
  let h;
  e[4] !== i ? (h = () => {
    a.current?.disconnect(), a.current = null;
    const P = s.current;
    if (P === void 0) return;
    const M = new IntersectionObserver(N => {
      if (a.current === M) for (const O of N) {
        if (P !== null && O.rootBounds !== null && (O.rootBounds.width === 0 || O.rootBounds.height === 0)) continue;
        c.current.get(O.target)?.(O);
      }
    }, {
      root: P ?? null,
      rootMargin: i,
      threshold: 0
    });
    a.current = M;
    for (const N of d.current) M.observe(N);
  }, e[4] = i, e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] !== p ? (f = P => {
    s.current !== P && (s.current = P, p());
  }, e[6] = p, e[7] = f) : f = e[7];
  const g = f;
  let _;
  e[8] !== p ? (_ = (P, M) => (c.current.set(P, M), d.current.add(P), a.current === null && s.current !== void 0 && p(), a.current?.observe(P), () => {
    c.current.delete(P), d.current.delete(P), a.current?.unobserve(P);
  }), e[8] = p, e[9] = _) : _ = e[9];
  const b = _;
  let y, S;
  e[10] !== p ? (y = () => {
    p();
  }, S = [p], e[10] = p, e[11] = y, e[12] = S) : (y = e[11], S = e[12]), Xsp(y, S);
  let k, w;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    const P = c.current,
      M = d.current;
    return () => {
      a.current?.disconnect(), a.current = null, P.clear(), M.clear(), s.current = o.current;
    };
  }, k = [], e[13] = k, e[14] = w) : (k = e[13], w = e[14]), Xsp(w, k);
  let T;
  e[15] !== b ? (T = {
    observe: b
  }, e[15] = b, e[16] = T) : T = e[16];
  const I = T;
  let A;
  return e[17] !== I || e[18] !== g ? (A = {
    intersectionObserver: I,
    setRootRef: g
  }, e[17] = I, e[18] = g, e[19] = A) : A = e[19], A;
}
var Qsp = L({
  "useVirtualizedIntersectionObserver.js"() {
    "use strict";

    E();
  }
});
function r0n(t) {
  const e = t.split("/").pop() ?? t,
    i = e.toLowerCase().split(".")[0];
  if (i && HCa[i]) return HCa[i];
  const r = e.split(".").pop()?.toLowerCase();
  return r ? Zsp[r] ?? "text" : "text";
}