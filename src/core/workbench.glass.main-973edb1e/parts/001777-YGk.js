function YGk(t) {
  if (!t.tool.case || !t.tool.value.result?.result?.case) return null;
  switch (t.tool.case) {
    case "awaitToolCall":
      {
        const n = t.tool.value.result?.result;
        return n && n.case === "error" ? n.value.error || "Unknown error" : null;
      }
    case "askQuestionToolCall":
      {
        const e = t.tool.value.result;
        if (!e?.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.errorMessage || "Unknown error";
          case "success":
          case "async":
          case "rejected":
            return null;
          default:
            return null;
        }
      }
    case "readToolCall":
    case "semSearchToolCall":
    case "readLintsToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.errorMessage || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "deleteToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "fileNotFound":
            return `File not found: ${e.result.value.path}`;
          case "notFile":
            {
              const n = e.result.value;
              return `Not a file (${n.actualType}): ${n.path}`;
            }
          case "permissionDenied":
            return `Permission denied: ${e.result.value.path}`;
          case "fileBusy":
            return `File busy: ${e.result.value.path}`;
          case "rejected":
            return `Delete rejected: ${e.result.value.reason}`;
          case "error":
            return e.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "lsToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "rejected":
            return `List directory rejected: ${e.result.value.reason}`;
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "grepToolCall":
    case "globToolCall":
    case "updateTodosToolCall":
    case "createPlanToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "taskToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "editToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "fileNotFound":
            return `File not found: ${e.result.value.path}`;
          case "readPermissionDenied":
            return `Read permission denied: ${e.result.value.path}`;
          case "writePermissionDenied":
            return `Write permission denied: ${e.result.value.path}`;
          case "rejected":
            return `Edit rejected: ${e.result.value.reason}`;
          case "error":
            return e.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "getMcpToolsToolCall":
      {
        const e = t.tool.value.result;
        if (!e?.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "mcpToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "rejected":
            return `Rejected: ${e.result.value.reason}`;
          case "permissionDenied":
            return `Permission denied: ${e.result.value.error}`;
          case "success":
            {
              const n = e.result.value;
              if (!n.isError) return null;
              for (const i of n.content) if (i.content.case === "text" && i.content.value.text.trim()) return i.content.value.text;
              return "MCP tool returned an error";
            }
          default:
            return null;
        }
      }
    case "webSearchToolCall":
    case "webFetchToolCall":
    case "listMcpResourcesToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "rejected":
            return `Rejected: ${e.result.value.reason}`;
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "readMcpResourceToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Unknown error";
          case "rejected":
            return `Rejected: ${e.result.value.reason}`;
          case "notFound":
            return `Resource not found: ${e.result.value.uri}`;
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "applyAgentDiffToolCall":
      return t.tool.value.result.result.case === "error" ? t.tool.value.result.result.value.error || "Unknown error" : null;
    case "shellToolCall":
      {
        const e = t.tool.value.result;
        if (!e.result) return null;
        switch (e.result.case) {
          case "spawnError":
            {
              const n = e.result.value,
                i = n.command?.trim(),
                r = n.error || "Failed to spawn command";
              return i ? `${r}: ${i}` : r;
            }
          case "timeout":
            {
              const n = e.result.value,
                i = n.timeoutMs,
                r = n.command?.trim(),
                s = typeof i == "number" && i > 0 ? wyf(i) : void 0,
                o = s ? `Timed out after ${s}` : "Command execution timed out";
              return r ? `${o}: ${r}` : o;
            }
          case "permissionDenied":
            return `Permission denied: ${e.result.value.error || "Permission denied"}`;
          case "rejected":
          case "failure":
            return null;
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "writeShellStdinToolCall":
      {
        const e = t.tool.value.result;
        if (!e?.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Failed to write to shell stdin";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "computerUseToolCall":
      {
        const e = t.tool.value.result;
        if (!e?.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Computer use error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "generateImageToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Unknown error" : null;
      }
    case "recordScreenToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "failure" ? e.result.value.error || "Record screen error" : null;
      }
    case "aiAttributionToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "AI attribution error" : null;
      }
    case "reflectToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Reflect error" : null;
      }
    case "prManagementToolCall":
      {
        const e = t.tool.value.result;
        if (!e?.result) return null;
        switch (e.result.case) {
          case "error":
            return e.result.value.error || "Failed to manage pull request";
          case "needsConfirmation":
            return e.result.value.message || "Pull request requires confirmation";
          case "success":
          case "registered":
          case "rejected":
            return null;
          default:
            return null;
        }
      }
    case "editPrLabelsToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to edit pull request labels" : null;
      }
    case "getAgentStatusToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to get agent status" : null;
      }
    case "sendToAgentToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to message agent" : null;
      }
    case "readAgentTranscriptToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to read agent transcript" : null;
      }
    case "createAgentToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to create agent" : null;
      }
    case "stopAgentToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to stop agent" : null;
      }
    case "fetchCloudAgentDataToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to list cloud agents" : null;
      }
    case "setActiveBranchToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to update active branch" : null;
      }
    case "communicateUpdateToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to record progress update" : null;
      }
    case "sendToUserToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Failed to send message to user" : null;
      }
    case "searchConversationsToolCall":
      {
        const e = t.tool.value.result;
        return e?.result && e.result.case === "error" ? e.result.value.error || "Conversation search failed" : null;
      }
    case "createGoalToolCall":
    case "updateGoalToolCall":
      {
        const e = t.tool.value.result;
        return e?.result.case === "error" ? e.result.value.error || "Goal operation failed" : null;
      }
  }
  return null;
}
function XGk(t) {
  const e = new bgn();
  if (t.result?.result?.case === "success") {
    const n = t.result.result.value,
      i = {};
    if (n.workspaceResults) for (const [s, o] of Object.entries(n.workspaceResults)) {
      const a = new ygn();
      if (o.result?.case === "count") {
        const l = new qri({
          counts: o.result.value.counts?.map(c => new zri({
            file: c.file,
            count: c.count
          })) || [],
          totalFiles: o.result.value.totalFiles,
          totalMatches: o.result.value.totalMatches,
          clientTruncated: o.result.value.clientTruncated,
          ripgrepTruncated: o.result.value.ripgrepTruncated
        });
        a.result = {
          case: "count",
          value: l
        };
      } else if (o.result?.case === "files") {
        const l = new Vri({
          files: o.result.value.files || [],
          totalFiles: o.result.value.totalFiles,
          clientTruncated: o.result.value.clientTruncated,
          ripgrepTruncated: o.result.value.ripgrepTruncated
        });
        a.result = {
          case: "files",
          value: l
        };
      } else if (o.result?.case === "content") {
        const l = new Kri({
          matches: o.result.value.matches?.map(c => new Yri({
            file: c.file,
            matches: c.matches?.map(u => {
              const d = new Xri();
              return d.lineNumber = u.lineNumber, d.content = u.content, d.contentTruncated = u.contentTruncated, d.isContextLine = u.isContextLine, d;
            }) || []
          })) || [],
          totalLines: o.result.value.totalLines,
          totalMatchedLines: o.result.value.totalMatchedLines,
          clientTruncated: o.result.value.clientTruncated,
          ripgrepTruncated: o.result.value.ripgrepTruncated
        });
        a.result = {
          case: "content",
          value: l
        };
      }
      i[s] = a;
    }
    let r;
    if (n.activeEditorResult) {
      const s = n.activeEditorResult,
        o = new ygn();
      if (s.result?.case === "count") {
        const a = new qri({
          counts: s.result.value.counts?.map(l => new zri({
            file: l.file,
            count: vg(l.count)
          })) || [],
          totalFiles: vg(s.result.value.totalFiles),
          totalMatches: vg(s.result.value.totalMatches),
          clientTruncated: s.result.value.clientTruncated,
          ripgrepTruncated: s.result.value.ripgrepTruncated
        });
        o.result = {
          case: "count",
          value: a
        };
      } else if (s.result?.case === "files") {
        const a = new Vri({
          files: s.result.value.files || [],
          totalFiles: vg(s.result.value.totalFiles),
          clientTruncated: s.result.value.clientTruncated,
          ripgrepTruncated: s.result.value.ripgrepTruncated
        });
        o.result = {
          case: "files",
          value: a
        };
      } else if (s.result?.case === "content") {
        const a = new Kri({
          matches: s.result.value.matches?.map(l => new Yri({
            file: l.file,
            matches: l.matches?.map(c => {
              const u = new Xri();
              return u.lineNumber = c.lineNumber, u.content = c.content, u.contentTruncated = c.contentTruncated, u.isContextLine = c.isContextLine, u;
            }) || []
          })) || [],
          totalLines: vg(s.result.value.totalLines),
          totalMatchedLines: vg(s.result.value.totalMatchedLines),
          clientTruncated: s.result.value.clientTruncated,
          ripgrepTruncated: s.result.value.ripgrepTruncated
        });
        o.result = {
          case: "content",
          value: a
        };
      }
      r = o;
    }
    e.result = {
      case: "success",
      value: new RCr({
        pattern: n.pattern,
        path: n.path,
        outputMode: n.outputMode,
        workspaceResults: i,
        activeEditorResult: r
      })
    };
  } else t.result?.result?.case === "error" ? e.result = {
    case: "error",
    value: new Gri({
      error: t.result.result.value.error
    })
  } : e.result = {
    case: "error",
    value: new Gri({
      error: "Grep tool returned no result or unknown result type"
    })
  };
  return e;
}
var mul = L({
  "agentTranslationUtils.js"() {
    "use strict";

    E(), TE(), cri(), qbt(), I2(), $Ce(), Xi(), er(), Lu(), Wbt(), pBt(), Vse(), qu(), rns(), YCi(), kyf();
  }
});
function QGk(t) {
  const e = t.action ?? /^#\d+ ([a-z][a-z ]*)$/u.exec(t.headline)?.[1]?.replace(/ /gu, "_");
  return e !== void 0 && xyf.has(e) ? e : void 0;
}
function Tyf(t) {
  if (!(t === void 0 || t.url === void 0 || QGk(t) === void 0)) return vCe(t.url);
}
function Eyf(t, e) {
  return t?.source === e?.source && t?.headline === e?.headline && t?.detail === e?.detail && t?.url === e?.url && t?.action === e?.action;
}
function ZGk(t) {
  const e = [],
    n = new Set();
  for (const i of t) {
    const r = Tyf(i);
    r === void 0 || n.has(r) || (n.add(r), e.push(r));
  }
  return e;
}
function JGk(t) {
  switch (t) {
    case Xde.SLACK:
      return "slack";
    case Xde.GITHUB:
      return "github";
    case Xde.LINEAR:
      return "linear";
    case Xde.ORIGIN:
      return "origin";
    case void 0:
    case Xde.UNSPECIFIED:
      return;
    default:
      return "subscription";
  }
}
function eqk(t) {
  if (t !== void 0) return {
    title: t.title,
    url: t.url,
    source: JGk(t.subscriptionSource),
    displayLabel: t.subscriptionEventDisplay?.displayLabel,
    resourceUrl: t.subscriptionEventDisplay?.resourceUrl
  };
}
function Iyf(t) {
  return g_p({
    text: t.text,
    subagentSystemReminder: t.subagentSystemReminder,
    metadata: eqk(t.metadata)
  });
}
var xyf,
  ful = L({
    "slackSubscriptionEvent.js"() {
      "use strict";

      E(), zo(), Su(), Rt(), xyf = new Set(["opened", "reopened", "ready_for_review", "converted_to_draft", "merged", "closed"]);
    }
  });
function Ayf(t) {
  if (t === void 0) return;
  const e = Number(t);
  return Number.isSafeInteger(e) && e > 0 && Number.isFinite(new Date(e).getTime()) ? e : void 0;
}
function tqk(t) {
  switch (t.kind) {
    case "step":
      return M2k(t.step);
    case "tool":
      return t.toolCall;
    case "user":
      return t.userMessage;
    case "interaction":
      return {
        startedAtMs: t.update.messageStartedAtMs,
        completedAtMs: void 0
      };
  }
}
function gul(t) {
  return t !== void 0 && Number.isSafeInteger(t) && t > 0 && Number.isFinite(new Date(t).getTime()) ? t : void 0;
}
function nqk(t) {
  const e = gul(t.startedAtMs);
  if (e !== void 0) return e;
  if (typeof t.createdAt == "string") return gul(Date.parse(t.createdAt));
}
function fEt(t) {
  const e = tqk(t),
    n = Ayf(e.startedAtMs);
  if (n === void 0) return vul;
  const i = Ayf(e.completedAtMs);
  return {
    startedAtMs: n,
    completedAtMs: i !== void 0 && i >= n ? i : void 0
  };
}
function Ryf(t, e, n) {
  const i = t.startedAtMs ?? nqk(e);
  if (i === void 0) return t.startedAtMs === void 0 ? vul : t;
  const r = gul(e.completedAtMs),
    s = t.completedAtMs ?? (r !== void 0 && r >= i ? r : Math.max(n, i));
  return {
    startedAtMs: i,
    completedAtMs: s
  };
}
function XAn(t, e) {
  if (e?.startedAtMs === void 0) return t;
  const n = new Date(e.startedAtMs).toISOString(),
    i = t.completedAtMs !== void 0 && t.completedAtMs >= e.startedAtMs ? t.completedAtMs : void 0,
    r = e.completedAtMs ?? i;
  return t.createdAt === n && t.startedAtMs === e.startedAtMs && t.completedAtMs === r ? t : {
    ...t,
    createdAt: n,
    startedAtMs: e.startedAtMs,
    completedAtMs: r
  };
}
var vul,
  _ul = L({
    "bubbleTiming.js"() {
      "use strict";

      E(), TP(), vul = {
        startedAtMs: void 0,
        completedAtMs: void 0
      };
    }
  }),
  vxi = {};
fa(vxi, {
  buildEagerHumanMessageBubble: () => Oyf,
  convertSelectedContextToComposerMessageFields: () => ZAn,
  convertStepToBubble: () => uls,
  createHydrationBudget: () => cls,
  createSharedReferencedBlobWalkRun: () => Myf,
  extractAllReferencedBlobIds: () => fze,
  extractBlobIdsFromSelectedContext: () => lls,
  extractReachableBlobIds: () => Lyf,
  populateBackgroundSubagentRunStateForHydratedConversation: () => wul,
  populateConversationFromState: () => Hpe,
  populateTodoWriteInitialTodosForHydratedConversation: () => yul,
  projectSubscriptionEventNotification: () => QAn,
  resolveReloadedTaskAdditionalData: () => kul,
  supportsSubscriptionEventNotifications: () => Gat,
  taskAdditionalDataFromSubagentRunState: () => Sul
});
function bul(t) {
  const e = Array.isArray(t.dependencies) ? t.dependencies : [];
  return new lM({
    id: t.id,
    content: t.content,
    status: t.status,
    dependencies: [...e]
  });
}
function iqk(t) {
  const e = t.existingConversationHeaders,
    n = t.existingConversationMap;
  if (e === void 0 || e.length === 0 || n === void 0) return;
  const i = new Set(t.finalConversationHeaders.map(p => p.bubbleId)),
    r = new Set(),
    s = new Set();
  for (const p of t.finalConversationHeaders) {
    p.serverBubbleId !== void 0 && p.serverBubbleId.length > 0 && r.add(p.serverBubbleId);
    const f = t.finalConversationMap[p.bubbleId]?.toolFormerData?.toolCallId ?? p.grouping?.toolCallId;
    f !== void 0 && f.length > 0 && s.add(f);
  }
  if (t.rebuiltThroughNewestTurn) {
    const p = e.findIndex(_ => i.has(_.bubbleId) || _.serverBubbleId !== void 0 && r.has(_.serverBubbleId)),
      f = p === -1 ? e.length : p,
      g = [];
    for (const _ of e.slice(0, f)) {
      const b = n[_.bubbleId],
        y = (_.serverBubbleId ?? b?.serverBubbleId) === void 0;
      b === void 0 || y || (t.finalConversationMap[_.bubbleId] = b, g.push(_));
    }
    t.finalConversationHeaders.unshift(...g);
    return;
  }
  const o = t.finalConversationHeaders[0]?.bubbleId,
    a = t.finalConversationHeaders[t.finalConversationHeaders.length - 1]?.bubbleId,
    l = o === void 0 ? -1 : e.findIndex(p => p.bubbleId === o),
    c = a === void 0 ? -1 : e.findIndex(p => p.bubbleId === a),
    u = [],
    d = [],
    h = (p, f) => {
      const g = p.serverBubbleId ?? f?.serverBubbleId;
      if (g !== void 0 && g.length > 0 && r.has(g)) return !0;
      const _ = f?.toolFormerData?.toolCallId ?? p.grouping?.toolCallId;
      return _ !== void 0 && _.length > 0 && s.has(_);
    };
  for (let p = 0; p < e.length; p++) {
    const f = e[p];
    if (i.has(f.bubbleId)) continue;
    const g = n[f.bubbleId];
    if (g === void 0) {
      l === -1 && d.push(f);
      continue;
    }
    if (l === -1) t.finalConversationMap[f.bubbleId] = g, d.push(f);else if (p < l) t.finalConversationMap[f.bubbleId] = g, u.push(f);else if (c === -1 || p > c) {
      if (h(f, g)) continue;
      t.finalConversationMap[f.bubbleId] = g, d.push(f);
    }
  }
  u.length > 0 && t.finalConversationHeaders.unshift(...u), d.length > 0 && t.finalConversationHeaders.push(...d);
}
function yul(t) {
  let e = [];
  for (const n of t.conversationHeaders) {
    const i = t.conversationMap[n.bubbleId],
      r = i?.toolFormerData;
    if (r?.tool !== St.TODO_WRITE) continue;
    const s = r,
      o = s.result;
    if (!o?.success) continue;
    const a = new Ptt({
      success: o.success,
      readyTaskIds: [...(o.readyTaskIds ?? [])],
      needsInProgressTodos: o.needsInProgressTodos,
      finalTodos: (o.finalTodos ?? []).map(bul),
      initialTodos: e.map(bul),
      wasMerge: o.wasMerge
    });
    t.conversationMap[n.bubbleId] = {
      ...i,
      toolFormerData: {
        ...s,
        result: a
      }
    }, e = a.finalTodos.map(bul);
  }
}
function rqk(t) {
  switch (t) {
    case pP.SUCCESS:
      return "success";
    case pP.ERROR:
      return "error";
    case pP.ABORTED:
      return "aborted";
    case pP.UNSPECIFIED:
    case pP.RUNNING:
    case pP.BACKGROUNDED:
      return;
    default:
      return t;
  }
}
function sqk(t) {
  switch (t) {
    case "success":
      return "success";
    case "error":
      return "error";
    case "aborted":
      return "cancelled";
    case "unknown":
      return "success";
    default:
      return t;
  }
}
function oqk(t) {
  switch (t) {
    case "success":
    case "unknown":
      return "completed";
    case "error":
      return "error";
    case "aborted":
      return "aborted";
    default:
      return t;
  }
}
function Sul(t, e) {
  switch (t) {
    case pP.SUCCESS:
    case pP.ERROR:
    case pP.ABORTED:
      {
        const n = rqk(t);
        return n === void 0 ? void 0 : {
          ...e,
          status: sqk(n),
          terminationReason: oqk(n),
          backgroundCompletionStatus: n
        };
      }
    case pP.RUNNING:
      return {
        ...e,
        status: "running",
        terminationReason: void 0,
        backgroundCompletionStatus: void 0
      };
    case pP.BACKGROUNDED:
      return {
        ...e,
        status: "running",
        backgrounded: !0,
        terminationReason: void 0,
        backgroundCompletionStatus: void 0
      };
    case pP.UNSPECIFIED:
      return;
    default:
      return t;
  }
}
function als(t) {
  return t instanceof Map;
}
function aqk(t) {
  const e = als(t) ? t.values() : Object.values(t);
  for (const n of e) if (n.status === pP.RUNNING || n.status === pP.BACKGROUNDED) return !0;
  return !1;
}
function lqk(t) {
  return Object.values(t).some(e => {
    const n = e.toolFormerData;
    return n?.tool === St.TASK_V2 && (n.status === "loading" || FPe(n.additionalData?.status));
  });
}
function cqk(t, e) {
  return als(t) ? t.get(e) : t[e];
}
function uqk(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = e[i.stepIndex];
    i.backgrounded && r !== void 0 && n.set(r, i);
  }
  return n;
}
function dqk(t, e, n) {
  const i = (n === void 0 ? void 0 : Sul(n.status, void 0)?.status) ?? "running";
  return {
    ...t,
    isRenderable: !0,
    toolDisplayComputed: !0,
    toolFormerTool: St.TASK_V2,
    toolCallId: e.toolCallId,
    toolFormerStatus: FPe(i) ? "loading" : "completed",
    taskStatus: i
  };
}
function Pyf(t) {
  const e = new Map(),
    n = als(t) ? t.values() : Object.values(t);
  for (const i of n) {
    const r = i.subagentId?.trim();
    r && e.set(r, i);
  }
  return e;
}
function hqk(t, e) {
  return () => t?.() ?? e;
}
function kul(t) {
  const {
      toolFormerData: e,
      subagentRunsByParentToolCallId: n
    } = t,
    i = e.result?.agentId,
    s = (als(n) ? n.get(e.toolCallId) : n[e.toolCallId]) ?? (e.additionalData?.coordinatorWorker === !0 || !i || wc(i) ? void 0 : t.subagentRunsBySubagentId.get(i));
  if (s === void 0) return;
  const o = Sul(s.status, e.additionalData);
  if (o === void 0) return;
  const a = e.additionalData;
  if (!(a?.status !== void 0 && GWk({
    currentAdditionalData: a,
    currentIsActive: FPe(a.status),
    durableRunIsActive: FPe(o.status)
  })) && !(a?.status === o.status && a?.terminationReason === o.terminationReason && a?.backgroundCompletionStatus === o.backgroundCompletionStatus && a?.backgrounded === o.backgrounded)) return o;
}
function wul(t) {
  let e = !1;
  const n = Pyf(t.subagentRunsByParentToolCallId);
  for (let i = 0; i < t.conversationHeaders.length; i++) {
    const r = t.conversationHeaders[i],
      s = t.conversationMap[r.bubbleId],
      o = s?.toolFormerData;
    if (!s || o?.tool !== St.TASK_V2) continue;
    const a = o,
      l = kul({
        toolFormerData: a,
        subagentRunsByParentToolCallId: t.subagentRunsByParentToolCallId,
        subagentRunsBySubagentId: n
      });
    if (l === void 0) continue;
    const c = {
      ...s,
      toolFormerData: {
        ...a,
        additionalData: l
      }
    };
    t.conversationMap[r.bubbleId] = c, t.conversationHeaders[i] = _R(c), e = !0;
  }
  return e;
}
function Myf() {
  return {
    reachableBlobWalkState: {
      processedTurnBlobIds: new Set(),
      processedUserMessageBlobIds: new Set()
    },
    processedStepPayloadsByHex: new Set(),
    processedSubagentStateRefsByHex: new Set(),
    processedConversationStateSnapshotsByHex: new Set(),
    stepScannedTurnsByHex: new Set()
  };
}
async function pqk(t) {
  const e = `${av(t)}:user-message`,
    n = await hls;
  return await oti(e, n);
}
function mqk(t) {
  return t.isSimulatedMsg === !0 && t.text.length === 0 && t.messageId.startsWith("claude-code:") && t.messageId.includes(":synthetic-user-message:");
}
async function Dyf(t, e, n) {
  const i = e.selectedContext?.invocationContext;
  if (i?.data !== void 0) {
    if (i.data.case === "slackThread") return Avf(i.data.value);
    if (i.data.case === "blobId") try {
      const r = await n.getBlob(t, i.data.value);
      if (!r || r.length === 0) return;
      const s = xTr.fromBinary(r);
      return s.data.case === "slackThread" ? Avf(s.data.value) : void 0;
    } catch {
      return;
    }
  }
}
async function fqk(t, e, n) {
  const i = `${t}:${av(e)}:${n}`,
    r = await hls;
  return await oti(i, r);
}
async function gqk(t, e) {
  const n = `${av(t)}:${e}:unsupported-turn`,
    i = await hls;
  return await oti(n, i);
}
function vqk(t) {
  const e = xn1(t.turnCase);
  return {
    ...Q_(),
    type: qr.AI,
    text: e,
    bubbleId: xi(),
    serverBubbleId: t.shouldSetServerBubbleId ? t.serverBubbleId : void 0,
    createdAt: ""
  };
}
async function Nyf(t, e, n, i) {
  const r = Yp(),
    s = new IO(vW),
    o = new IO(Qk),
    a = await Promise.all(t.turns.map(async l => {
      const c = [l],
        u = [],
        d = av(l);
      if (i?.processedTurnBlobIds.has(d)) return {
        blobIds: c,
        conversationStateBlobIds: u
      };
      i?.processedTurnBlobIds.add(d);
      try {
        const h = await e.getBlob(r, l);
        if (h.length === 0) return i?.processedTurnBlobIds.delete(d), {
          blobIds: c,
          conversationStateBlobIds: u
        };
        const p = s.deserialize(h);
        if (p.turn.case === "agentConversationTurn") {
          const f = p.turn.value;
          if (f.userMessage && f.userMessage.length > 0) {
            c.push(f.userMessage);
            const g = av(f.userMessage);
            if (!i?.processedUserMessageBlobIds.has(g)) {
              i?.processedUserMessageBlobIds.add(g);
              try {
                const _ = await e.getBlob(r, f.userMessage);
                if (_.length === 0) i?.processedUserMessageBlobIds.delete(g);else {
                  const b = o.deserialize(_);
                  lls(b.selectedContext, c), b.conversationStateBlobId.length > 0 && u.push(b.conversationStateBlobId);
                }
              } catch {
                n?.();
              }
            }
          }
          for (const g of f.steps) c.push(g);
        } else if (p.turn.case === "shellConversationTurn") {
          const f = p.turn.value;
          f.shellCommand && f.shellCommand.length > 0 && c.push(f.shellCommand), f.shellOutput && f.shellOutput.length > 0 && c.push(f.shellOutput);
        }
      } catch {
        n?.();
      }
      return {
        blobIds: c,
        conversationStateBlobIds: u
      };
    }));
  return {
    blobIds: a.flatMap(l => l.blobIds),
    conversationStateBlobIds: a.flatMap(l => l.conversationStateBlobIds)
  };
}
async function Lyf(t, e, n) {
  return (await Nyf(t, e, n)).blobIds;
}
async function fze(t, e, n) {
  const i = new Map(),
    r = n?.sharedWalkRun,
    s = r?.processedStepPayloadsByHex ?? new Set(),
    o = r?.processedSubagentStateRefsByHex ?? new Set(),
    a = r?.processedConversationStateSnapshotsByHex ?? new Set(),
    l = r?.stepScannedTurnsByHex ?? new Set(),
    c = r?.reachableBlobWalkState ?? {
      processedTurnBlobIds: new Set(),
      processedUserMessageBlobIds: new Set()
    },
    u = Yp(),
    d = new IO(vW),
    h = new IO(gW),
    p = new IO(VBt),
    f = new IO(mg),
    g = T => {
      !T || T.length === 0 || i.set(av(T), T);
    },
    _ = async T => {
      if (T.message.case !== "toolCall") return;
      const I = T.message.value;
      switch (I.tool.case) {
        case "readToolCall":
          {
            const A = I.tool.value.result?.result;
            if (A?.case !== "success") return;
            const P = A.value.output;
            (P.case === "contentBlobId" || P.case === "dataBlobId") && g(P.value);
            return;
          }
        case "truncatedToolCall":
          await b(I.tool.value.originalStepBlobId);
          return;
        case "taskToolCall":
          {
            const A = I.tool.value.result?.result;
            if (A?.case !== "success") return;
            for (const P of A.value.conversationSteps) await _(P);
            return;
          }
      }
    },
    b = async T => {
      g(T);
      const I = av(T);
      if (!s.has(I)) {
        s.add(I);
        try {
          const A = await e.getBlob(u, T);
          if (A.length === 0) {
            s.delete(I);
            return;
          }
          await _(h.deserialize(A));
        } catch {
          n?.onIncompleteWalk?.();
          return;
        }
      }
    },
    y = async T => {
      g(T);
      const I = av(T);
      if (!o.has(I)) {
        o.add(I);
        try {
          const A = await e.getBlob(u, T);
          if (A.length === 0) {
            o.delete(I);
            return;
          }
          const P = p.deserialize(A);
          P.conversationState && (await w(P.conversationState));
        } catch {
          n?.onIncompleteWalk?.();
          return;
        }
      }
    },
    S = async T => {
      const I = av(T);
      if (!a.has(I)) {
        a.add(I), g(T);
        try {
          const A = await e.getBlob(u, T);
          if (A.length === 0) {
            a.delete(I);
            return;
          }
          await w(f.deserialize(A));
        } catch {
          i.delete(I), n?.onIncompleteWalk?.();
        }
      }
    },
    k = async T => {
      for (const I of T.turns) {
        const A = av(I);
        if (l.has(A)) continue;
        l.add(A);
        let P;
        try {
          const M = await e.getBlob(u, I);
          if (M.length === 0) {
            l.delete(A);
            continue;
          }
          P = d.deserialize(M);
        } catch {
          n?.onIncompleteWalk?.();
          continue;
        }
        if (P.turn.case === "agentConversationTurn") for (const M of P.turn.value.steps) await b(M);
      }
    },
    w = async T => {
      const I = await Nyf(T, e, n?.onIncompleteWalk, c);
      for (const A of I.blobIds) g(A);
      for (const A of I.conversationStateBlobIds) await S(A);
      n?.markAndSweep === !0 && (await k(T));
      for (const A of T.rootPromptMessagesJson) g(A);
      for (const A of T.todos) g(A);
      for (const A of T.summaryArchives) g(A);
      g(T.summary), g(T.summaryArchive), g(T.plan);
      for (const A of Object.values(T.fileStates)) g(A);
      for (const A of Object.values(T.fileStatesV2)) g(A.content), g(A.initialContent);
      for (const A of Object.values(T.subagentStates)) A.conversationState && (await w(A.conversationState));
      for (const A of Object.values(T.subagentStateRefs)) await y(A);
    };
  return await w(t), Array.from(i.values());
}
function lls(t, e) {
  if (t) {
    if (t.selectedImages) for (const n of t.selectedImages) n.dataOrBlobId?.case === "blobId" ? e.push(n.dataOrBlobId.value) : n.dataOrBlobId?.case === "blobIdWithData" && (n.dataOrBlobId.value.data && n.dataOrBlobId.value.data.length > 0 || e.push(n.dataOrBlobId.value.blobId));
    if (t.extraContextEntries) for (const n of t.extraContextEntries) n.dataOrBlobId?.case === "blobId" && e.push(n.dataOrBlobId.value);
    if (t.selectedPullRequests) for (const n of t.selectedPullRequests) n.blobId && n.blobId.length > 0 && e.push(n.blobId);
    if (t.gitPrDiffSelections) for (const n of t.gitPrDiffSelections) n.blobId && n.blobId.length > 0 && e.push(n.blobId);
    t.invocationContext?.data?.case === "blobId" && e.push(t.invocationContext.data.value);
  }
}
function Gat(t) {
  return !0;
}
function QAn(t, e) {
  if (!(!Gat(t) || e.simulatedMsgReason !== Ou.SUBSCRIPTION)) return Iyf({
    text: e.text,
    subagentSystemReminder: e.subagentSystemReminder,
    metadata: e.simulatedMessageMetadata
  });
}