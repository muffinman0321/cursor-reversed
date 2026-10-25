function hS_(e) {
  if (!e.tool.case || !e.tool.value.result?.result?.case) return null;
  switch (e.tool.case) {
    case "awaitToolCall":
      {
        const n = e.tool.value.result?.result;
        return n && n.case === "error" ? n.value.error || "Unknown error" : null;
      }
    case "askQuestionToolCall":
      {
        const t = e.tool.value.result;
        if (!t?.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.errorMessage || "Unknown error";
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
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.errorMessage || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "deleteToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "fileNotFound":
            return `File not found: ${t.result.value.path}`;
          case "notFile":
            {
              const n = t.result.value;
              return `Not a file (${n.actualType}): ${n.path}`;
            }
          case "permissionDenied":
            return `Permission denied: ${t.result.value.path}`;
          case "fileBusy":
            return `File busy: ${t.result.value.path}`;
          case "rejected":
            return `Delete rejected: ${t.result.value.reason}`;
          case "error":
            return t.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "lsToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "rejected":
            return `List directory rejected: ${t.result.value.reason}`;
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
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "taskToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "editToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "fileNotFound":
            return `File not found: ${t.result.value.path}`;
          case "readPermissionDenied":
            return `Read permission denied: ${t.result.value.path}`;
          case "writePermissionDenied":
            return `Write permission denied: ${t.result.value.path}`;
          case "rejected":
            return `Edit rejected: ${t.result.value.reason}`;
          case "error":
            return t.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "getMcpToolsToolCall":
      {
        const t = e.tool.value.result;
        if (!t?.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "mcpToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "rejected":
            return `Rejected: ${t.result.value.reason}`;
          case "permissionDenied":
            return `Permission denied: ${t.result.value.error}`;
          case "success":
            {
              const n = t.result.value;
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
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "rejected":
            return `Rejected: ${t.result.value.reason}`;
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "readMcpResourceToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Unknown error";
          case "rejected":
            return `Rejected: ${t.result.value.reason}`;
          case "notFound":
            return `Resource not found: ${t.result.value.uri}`;
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "applyAgentDiffToolCall":
      return e.tool.value.result.result.case === "error" ? e.tool.value.result.result.value.error || "Unknown error" : null;
    case "shellToolCall":
      {
        const t = e.tool.value.result;
        if (!t.result) return null;
        switch (t.result.case) {
          case "spawnError":
            {
              const n = t.result.value,
                i = n.command?.trim(),
                r = n.error || "Failed to spawn command";
              return i ? `${r}: ${i}` : r;
            }
          case "timeout":
            {
              const n = t.result.value,
                i = n.timeoutMs,
                r = n.command?.trim(),
                s = typeof i == "number" && i > 0 ? w1h(i) : void 0,
                o = s ? `Timed out after ${s}` : "Command execution timed out";
              return r ? `${o}: ${r}` : o;
            }
          case "permissionDenied":
            return `Permission denied: ${t.result.value.error || "Permission denied"}`;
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
        const t = e.tool.value.result;
        if (!t?.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Failed to write to shell stdin";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "computerUseToolCall":
      {
        const t = e.tool.value.result;
        if (!t?.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Computer use error";
          case "success":
            return null;
          default:
            return null;
        }
      }
    case "generateImageToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Unknown error" : null;
      }
    case "recordScreenToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "failure" ? t.result.value.error || "Record screen error" : null;
      }
    case "aiAttributionToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "AI attribution error" : null;
      }
    case "reflectToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Reflect error" : null;
      }
    case "prManagementToolCall":
      {
        const t = e.tool.value.result;
        if (!t?.result) return null;
        switch (t.result.case) {
          case "error":
            return t.result.value.error || "Failed to manage pull request";
          case "needsConfirmation":
            return t.result.value.message || "Pull request requires confirmation";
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
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to edit pull request labels" : null;
      }
    case "getAgentStatusToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to get agent status" : null;
      }
    case "sendToAgentToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to message agent" : null;
      }
    case "readAgentTranscriptToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to read agent transcript" : null;
      }
    case "createAgentToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to create agent" : null;
      }
    case "stopAgentToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to stop agent" : null;
      }
    case "fetchCloudAgentDataToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to list cloud agents" : null;
      }
    case "setActiveBranchToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to update active branch" : null;
      }
    case "communicateUpdateToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to record progress update" : null;
      }
    case "sendToUserToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Failed to send message to user" : null;
      }
    case "searchConversationsToolCall":
      {
        const t = e.tool.value.result;
        return t?.result && t.result.case === "error" ? t.result.value.error || "Conversation search failed" : null;
      }
    case "createGoalToolCall":
    case "updateGoalToolCall":
      {
        const t = e.tool.value.result;
        return t?.result.case === "error" ? t.result.value.error || "Goal operation failed" : null;
      }
  }
  return null;
}
function pS_(e) {
  const t = new DHt();
  if (e.result?.result?.case === "success") {
    const n = e.result.result.value,
      i = {};
    if (n.workspaceResults) for (const [s, o] of Object.entries(n.workspaceResults)) {
      const a = new PHt();
      if (o.result?.case === "count") {
        const c = new YDn({
          counts: o.result.value.counts?.map(l => new XDn({
            file: l.file,
            count: l.count
          })) || [],
          totalFiles: o.result.value.totalFiles,
          totalMatches: o.result.value.totalMatches,
          clientTruncated: o.result.value.clientTruncated,
          ripgrepTruncated: o.result.value.ripgrepTruncated
        });
        a.result = {
          case: "count",
          value: c
        };
      } else if (o.result?.case === "files") {
        const c = new ZDn({
          files: o.result.value.files || [],
          totalFiles: o.result.value.totalFiles,
          clientTruncated: o.result.value.clientTruncated,
          ripgrepTruncated: o.result.value.ripgrepTruncated
        });
        a.result = {
          case: "files",
          value: c
        };
      } else if (o.result?.case === "content") {
        const c = new QDn({
          matches: o.result.value.matches?.map(l => new JDn({
            file: l.file,
            matches: l.matches?.map(u => {
              const h = new ePn();
              return h.lineNumber = u.lineNumber, h.content = u.content, h.contentTruncated = u.contentTruncated, h.isContextLine = u.isContextLine, h;
            }) || []
          })) || [],
          totalLines: o.result.value.totalLines,
          totalMatchedLines: o.result.value.totalMatchedLines,
          clientTruncated: o.result.value.clientTruncated,
          ripgrepTruncated: o.result.value.ripgrepTruncated
        });
        a.result = {
          case: "content",
          value: c
        };
      }
      i[s] = a;
    }
    let r;
    if (n.activeEditorResult) {
      const s = n.activeEditorResult,
        o = new PHt();
      if (s.result?.case === "count") {
        const a = new YDn({
          counts: s.result.value.counts?.map(c => new XDn({
            file: c.file,
            count: nm(c.count)
          })) || [],
          totalFiles: nm(s.result.value.totalFiles),
          totalMatches: nm(s.result.value.totalMatches),
          clientTruncated: s.result.value.clientTruncated,
          ripgrepTruncated: s.result.value.ripgrepTruncated
        });
        o.result = {
          case: "count",
          value: a
        };
      } else if (s.result?.case === "files") {
        const a = new ZDn({
          files: s.result.value.files || [],
          totalFiles: nm(s.result.value.totalFiles),
          clientTruncated: s.result.value.clientTruncated,
          ripgrepTruncated: s.result.value.ripgrepTruncated
        });
        o.result = {
          case: "files",
          value: a
        };
      } else if (s.result?.case === "content") {
        const a = new QDn({
          matches: s.result.value.matches?.map(c => new JDn({
            file: c.file,
            matches: c.matches?.map(l => {
              const u = new ePn();
              return u.lineNumber = l.lineNumber, u.content = l.content, u.contentTruncated = l.contentTruncated, u.isContextLine = l.isContextLine, u;
            }) || []
          })) || [],
          totalLines: nm(s.result.value.totalLines),
          totalMatchedLines: nm(s.result.value.totalMatchedLines),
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
    t.result = {
      case: "success",
      value: new O8i({
        pattern: n.pattern,
        path: n.path,
        outputMode: n.outputMode,
        workspaceResults: i,
        activeEditorResult: r
      })
    };
  } else e.result?.result?.case === "error" ? t.result = {
    case: "error",
    value: new KDn({
      error: e.result.result.value.error
    })
  } : t.result = {
    case: "error",
    value: new KDn({
      error: "Grep tool returned no result or unknown result type"
    })
  };
  return t;
}
var qTo = W({
  "agentTranslationUtils.js"() {
    "use strict";

    I(), E1(), pDn(), met(), NA(), Qhe(), Xn(), Vn(), uu(), het(), ykt(), QX(), Su(), SKi(), SFn(), k1h();
  }
});
function mS_(e) {
  const t = e.action ?? /^#\d+ ([a-z][a-z ]*)$/u.exec(e.headline)?.[1]?.replace(/ /gu, "_");
  return t !== void 0 && x1h.has(t) ? t : void 0;
}
function T1h(e) {
  if (!(e === void 0 || e.url === void 0 || mS_(e) === void 0)) return fTe(e.url);
}
function E1h(e, t) {
  return e?.source === t?.source && e?.headline === t?.headline && e?.detail === t?.detail && e?.url === t?.url && e?.action === t?.action;
}
function gS_(e) {
  const t = [],
    n = new Set();
  for (const i of e) {
    const r = T1h(i);
    r === void 0 || n.has(r) || (n.add(r), t.push(r));
  }
  return t;
}
function fS_(e) {
  switch (e) {
    case kte.SLACK:
      return "slack";
    case kte.GITHUB:
      return "github";
    case kte.LINEAR:
      return "linear";
    case kte.ORIGIN:
      return "origin";
    case void 0:
    case kte.UNSPECIFIED:
      return;
    default:
      return "subscription";
  }
}
function vS_(e) {
  if (e !== void 0) return {
    title: e.title,
    url: e.url,
    source: fS_(e.subscriptionSource),
    displayLabel: e.subscriptionEventDisplay?.displayLabel,
    resourceUrl: e.subscriptionEventDisplay?.resourceUrl
  };
}
function I1h(e) {
  return mdv({
    text: e.text,
    subagentSystemReminder: e.subagentSystemReminder,
    metadata: vS_(e.metadata)
  });
}
var x1h,
  zTo = W({
    "slackSubscriptionEvent.js"() {
      "use strict";

      I(), Il(), Md(), mi(), x1h = new Set(["opened", "reopened", "ready_for_review", "converted_to_draft", "merged", "closed"]);
    }
  });
function A1h(e) {
  if (e === void 0) return;
  const t = Number(e);
  return Number.isSafeInteger(t) && t > 0 && Number.isFinite(new Date(t).getTime()) ? t : void 0;
}
function _S_(e) {
  switch (e.kind) {
    case "step":
      return jt_(e.step);
    case "tool":
      return e.toolCall;
    case "user":
      return e.userMessage;
    case "interaction":
      return {
        startedAtMs: e.update.messageStartedAtMs,
        completedAtMs: void 0
      };
  }
}
function KTo(e) {
  return e !== void 0 && Number.isSafeInteger(e) && e > 0 && Number.isFinite(new Date(e).getTime()) ? e : void 0;
}
function bS_(e) {
  const t = KTo(e.startedAtMs);
  if (t !== void 0) return t;
  if (typeof e.createdAt == "string") return KTo(Date.parse(e.createdAt));
}
function dit(e) {
  const t = _S_(e),
    n = A1h(t.startedAtMs);
  if (n === void 0) return YTo;
  const i = A1h(t.completedAtMs);
  return {
    startedAtMs: n,
    completedAtMs: i !== void 0 && i >= n ? i : void 0
  };
}
function R1h(e, t, n) {
  const i = e.startedAtMs ?? bS_(t);
  if (i === void 0) return e.startedAtMs === void 0 ? YTo : e;
  const r = KTo(t.completedAtMs),
    s = e.completedAtMs ?? (r !== void 0 && r >= i ? r : Math.max(n, i));
  return {
    startedAtMs: i,
    completedAtMs: s
  };
}
function Kqt(e, t) {
  if (t?.startedAtMs === void 0) return e;
  const n = new Date(t.startedAtMs).toISOString(),
    i = e.completedAtMs !== void 0 && e.completedAtMs >= t.startedAtMs ? e.completedAtMs : void 0,
    r = t.completedAtMs ?? i;
  return e.createdAt === n && e.startedAtMs === t.startedAtMs && e.completedAtMs === r ? e : {
    ...e,
    createdAt: n,
    startedAtMs: t.startedAtMs,
    completedAtMs: r
  };
}
var YTo,
  XTo = W({
    "bubbleTiming.js"() {
      "use strict";

      I(), YD(), YTo = {
        startedAtMs: void 0,
        completedAtMs: void 0
      };
    }
  }),
  $5n = {};
rc($5n, {
  buildEagerHumanMessageBubble: () => O1h,
  convertSelectedContextToComposerMessageFields: () => Xqt,
  convertStepToBubble: () => Ner,
  createHydrationBudget: () => Ler,
  createSharedReferencedBlobWalkRun: () => D1h,
  extractAllReferencedBlobIds: () => V7e,
  extractBlobIdsFromSelectedContext: () => nEo,
  extractReachableBlobIds: () => N1h,
  populateBackgroundSubagentRunStateForHydratedConversation: () => tEo,
  populateConversationFromState: () => eEe,
  populateTodoWriteInitialTodosForHydratedConversation: () => QTo,
  projectSubscriptionEventNotification: () => Yqt,
  resolveReloadedTaskAdditionalData: () => eEo,
  supportsSubscriptionEventNotifications: () => q7e,
  taskAdditionalDataFromSubagentRunState: () => JTo
});
function ZTo(e) {
  const t = Array.isArray(e.dependencies) ? e.dependencies : [];
  return new Dx({
    id: e.id,
    content: e.content,
    status: e.status,
    dependencies: [...t]
  });
}
function yS_(e) {
  const t = e.existingConversationHeaders,
    n = e.existingConversationMap;
  if (t === void 0 || t.length === 0 || n === void 0) return;
  const i = new Set(e.finalConversationHeaders.map(g => g.bubbleId)),
    r = new Set(),
    s = new Set();
  for (const g of e.finalConversationHeaders) {
    g.serverBubbleId !== void 0 && g.serverBubbleId.length > 0 && r.add(g.serverBubbleId);
    const f = e.finalConversationMap[g.bubbleId]?.toolFormerData?.toolCallId ?? g.grouping?.toolCallId;
    f !== void 0 && f.length > 0 && s.add(f);
  }
  if (e.rebuiltThroughNewestTurn) {
    const g = t.findIndex(b => i.has(b.bubbleId) || b.serverBubbleId !== void 0 && r.has(b.serverBubbleId)),
      f = g === -1 ? t.length : g,
      v = [];
    for (const b of t.slice(0, f)) {
      const y = n[b.bubbleId],
        w = (b.serverBubbleId ?? y?.serverBubbleId) === void 0;
      y === void 0 || w || (e.finalConversationMap[b.bubbleId] = y, v.push(b));
    }
    e.finalConversationHeaders.unshift(...v);
    return;
  }
  const o = e.finalConversationHeaders[0]?.bubbleId,
    a = e.finalConversationHeaders[e.finalConversationHeaders.length - 1]?.bubbleId,
    c = o === void 0 ? -1 : t.findIndex(g => g.bubbleId === o),
    l = a === void 0 ? -1 : t.findIndex(g => g.bubbleId === a),
    u = [],
    h = [],
    p = (g, f) => {
      const v = g.serverBubbleId ?? f?.serverBubbleId;
      if (v !== void 0 && v.length > 0 && r.has(v)) return !0;
      const b = f?.toolFormerData?.toolCallId ?? g.grouping?.toolCallId;
      return b !== void 0 && b.length > 0 && s.has(b);
    };
  for (let g = 0; g < t.length; g++) {
    const f = t[g];
    if (i.has(f.bubbleId)) continue;
    const v = n[f.bubbleId];
    if (v === void 0) {
      c === -1 && h.push(f);
      continue;
    }
    if (c === -1) e.finalConversationMap[f.bubbleId] = v, h.push(f);else if (g < c) e.finalConversationMap[f.bubbleId] = v, u.push(f);else if (l === -1 || g > l) {
      if (p(f, v)) continue;
      e.finalConversationMap[f.bubbleId] = v, h.push(f);
    }
  }
  u.length > 0 && e.finalConversationHeaders.unshift(...u), h.length > 0 && e.finalConversationHeaders.push(...h);
}
function QTo(e) {
  let t = [];
  for (const n of e.conversationHeaders) {
    const i = e.conversationMap[n.bubbleId],
      r = i?.toolFormerData;
    if (r?.tool !== ct.TODO_WRITE) continue;
    const s = r,
      o = s.result;
    if (!o?.success) continue;
    const a = new QUe({
      success: o.success,
      readyTaskIds: [...(o.readyTaskIds ?? [])],
      needsInProgressTodos: o.needsInProgressTodos,
      finalTodos: (o.finalTodos ?? []).map(ZTo),
      initialTodos: t.map(ZTo),
      wasMerge: o.wasMerge
    });
    e.conversationMap[n.bubbleId] = {
      ...i,
      toolFormerData: {
        ...s,
        result: a
      }
    }, t = a.finalTodos.map(ZTo);
  }
}
function SS_(e) {
  switch (e) {
    case UI.SUCCESS:
      return "success";
    case UI.ERROR:
      return "error";
    case UI.ABORTED:
      return "aborted";
    case UI.UNSPECIFIED:
    case UI.RUNNING:
    case UI.BACKGROUNDED:
      return;
    default:
      return e;
  }
}
function kS_(e) {
  switch (e) {
    case "success":
      return "success";
    case "error":
      return "error";
    case "aborted":
      return "cancelled";
    case "unknown":
      return "success";
    default:
      return e;
  }
}
function wS_(e) {
  switch (e) {
    case "success":
    case "unknown":
      return "completed";
    case "error":
      return "error";
    case "aborted":
      return "aborted";
    default:
      return e;
  }
}
function JTo(e, t) {
  switch (e) {
    case UI.SUCCESS:
    case UI.ERROR:
    case UI.ABORTED:
      {
        const n = SS_(e);
        return n === void 0 ? void 0 : {
          ...t,
          status: kS_(n),
          terminationReason: wS_(n),
          backgroundCompletionStatus: n
        };
      }
    case UI.RUNNING:
      return {
        ...t,
        status: "running",
        terminationReason: void 0,
        backgroundCompletionStatus: void 0
      };
    case UI.BACKGROUNDED:
      return {
        ...t,
        status: "running",
        backgrounded: !0,
        terminationReason: void 0,
        backgroundCompletionStatus: void 0
      };
    case UI.UNSPECIFIED:
      return;
    default:
      return e;
  }
}
function Per(e) {
  return e instanceof Map;
}
function CS_(e) {
  const t = Per(e) ? e.values() : Object.values(e);
  for (const n of t) if (n.status === UI.RUNNING || n.status === UI.BACKGROUNDED) return !0;
  return !1;
}
function TS_(e) {
  return Object.values(e).some(t => {
    const n = t.toolFormerData;
    return n?.tool === ct.TASK_V2 && (n.status === "loading" || mNe(n.additionalData?.status));
  });
}
function ES_(e, t) {
  return Per(e) ? e.get(t) : e[t];
}
function IS_(e, t) {
  const n = new Map();
  for (const i of e) {
    const r = t[i.stepIndex];
    i.backgrounded && r !== void 0 && n.set(r, i);
  }
  return n;
}
function xS_(e, t, n) {
  const i = (n === void 0 ? void 0 : JTo(n.status, void 0)?.status) ?? "running";
  return {
    ...e,
    isRenderable: !0,
    toolDisplayComputed: !0,
    toolFormerTool: ct.TASK_V2,
    toolCallId: t.toolCallId,
    toolFormerStatus: mNe(i) ? "loading" : "completed",
    taskStatus: i
  };
}
function M1h(e) {
  const t = new Map(),
    n = Per(e) ? e.values() : Object.values(e);
  for (const i of n) {
    const r = i.subagentId?.trim();
    r && t.set(r, i);
  }
  return t;
}
function AS_(e, t) {
  return () => e?.() ?? t;
}
function eEo(e) {
  const {
      toolFormerData: t,
      subagentRunsByParentToolCallId: n
    } = e,
    i = t.result?.agentId,
    s = (Per(n) ? n.get(t.toolCallId) : n[t.toolCallId]) ?? (t.additionalData?.coordinatorWorker === !0 || !i || Im(i) ? void 0 : e.subagentRunsBySubagentId.get(i));
  if (s === void 0) return;
  const o = JTo(s.status, t.additionalData);
  if (o === void 0) return;
  const a = t.additionalData;
  if (!(a?.status !== void 0 && oy_({
    currentAdditionalData: a,
    currentIsActive: mNe(a.status),
    durableRunIsActive: mNe(o.status)
  })) && !(a?.status === o.status && a?.terminationReason === o.terminationReason && a?.backgroundCompletionStatus === o.backgroundCompletionStatus && a?.backgrounded === o.backgrounded)) return o;
}
function tEo(e) {
  let t = !1;
  const n = M1h(e.subagentRunsByParentToolCallId);
  for (let i = 0; i < e.conversationHeaders.length; i++) {
    const r = e.conversationHeaders[i],
      s = e.conversationMap[r.bubbleId],
      o = s?.toolFormerData;
    if (!s || o?.tool !== ct.TASK_V2) continue;
    const a = o,
      c = eEo({
        toolFormerData: a,
        subagentRunsByParentToolCallId: e.subagentRunsByParentToolCallId,
        subagentRunsBySubagentId: n
      });
    if (c === void 0) continue;
    const l = {
      ...s,
      toolFormerData: {
        ...a,
        additionalData: c
      }
    };
    e.conversationMap[r.bubbleId] = l, e.conversationHeaders[i] = jE(l), t = !0;
  }
  return t;
}
function D1h() {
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
async function RS_(e) {
  const t = `${av(e)}:user-message`,
    n = await Fer;
  return await uwi(t, n);
}
function MS_(e) {
  return e.isSimulatedMsg === !0 && e.text.length === 0 && e.messageId.startsWith("claude-code:") && e.messageId.includes(":synthetic-user-message:");
}
async function P1h(e, t, n) {
  const i = t.selectedContext?.invocationContext;
  if (i?.data !== void 0) {
    if (i.data.case === "slackThread") return Twh(i.data.value);
    if (i.data.case === "blobId") try {
      const r = await n.getBlob(e, i.data.value);
      if (!r || r.length === 0) return;
      const s = EGi.fromBinary(r);
      return s.data.case === "slackThread" ? Twh(s.data.value) : void 0;
    } catch {
      return;
    }
  }
}
async function DS_(e, t, n) {
  const i = `${e}:${av(t)}:${n}`,
    r = await Fer;
  return await uwi(i, r);
}
async function PS_(e, t) {
  const n = `${av(e)}:${t}:unsupported-turn`,
    i = await Fer;
  return await uwi(n, i);
}
function LS_(e) {
  const t = fJg(e.turnCase);
  return {
    ...Ef(),
    type: kr.AI,
    text: t,
    bubbleId: zn(),
    serverBubbleId: e.shouldSetServerBubbleId ? e.serverBubbleId : void 0,
    createdAt: ""
  };
}
async function L1h(e, t, n, i) {
  const r = Vh(),
    s = new J5(LG),
    o = new J5(o0),
    a = await Promise.all(e.turns.map(async c => {
      const l = [c],
        u = [],
        h = av(c);
      if (i?.processedTurnBlobIds.has(h)) return {
        blobIds: l,
        conversationStateBlobIds: u
      };
      i?.processedTurnBlobIds.add(h);
      try {
        const p = await t.getBlob(r, c);
        if (p.length === 0) return i?.processedTurnBlobIds.delete(h), {
          blobIds: l,
          conversationStateBlobIds: u
        };
        const g = s.deserialize(p);
        if (g.turn.case === "agentConversationTurn") {
          const f = g.turn.value;
          if (f.userMessage && f.userMessage.length > 0) {
            l.push(f.userMessage);
            const v = av(f.userMessage);
            if (!i?.processedUserMessageBlobIds.has(v)) {
              i?.processedUserMessageBlobIds.add(v);
              try {
                const b = await t.getBlob(r, f.userMessage);
                if (b.length === 0) i?.processedUserMessageBlobIds.delete(v);else {
                  const y = o.deserialize(b);
                  nEo(y.selectedContext, l), y.conversationStateBlobId.length > 0 && u.push(y.conversationStateBlobId);
                }
              } catch {
                n?.();
              }
            }
          }
          for (const v of f.steps) l.push(v);
        } else if (g.turn.case === "shellConversationTurn") {
          const f = g.turn.value;
          f.shellCommand && f.shellCommand.length > 0 && l.push(f.shellCommand), f.shellOutput && f.shellOutput.length > 0 && l.push(f.shellOutput);
        }
      } catch {
        n?.();
      }
      return {
        blobIds: l,
        conversationStateBlobIds: u
      };
    }));
  return {
    blobIds: a.flatMap(c => c.blobIds),
    conversationStateBlobIds: a.flatMap(c => c.conversationStateBlobIds)
  };
}
async function N1h(e, t, n) {
  return (await L1h(e, t, n)).blobIds;
}
async function V7e(e, t, n) {
  const i = new Map(),
    r = n?.sharedWalkRun,
    s = r?.processedStepPayloadsByHex ?? new Set(),
    o = r?.processedSubagentStateRefsByHex ?? new Set(),
    a = r?.processedConversationStateSnapshotsByHex ?? new Set(),
    c = r?.stepScannedTurnsByHex ?? new Set(),
    l = r?.reachableBlobWalkState ?? {
      processedTurnBlobIds: new Set(),
      processedUserMessageBlobIds: new Set()
    },
    u = Vh(),
    h = new J5(LG),
    p = new J5(Pq),
    g = new J5(OGt),
    f = new J5(ig),
    v = M => {
      !M || M.length === 0 || i.set(av(M), M);
    },
    b = async M => {
      if (M.message.case !== "toolCall") return;
      const D = M.message.value;
      switch (D.tool.case) {
        case "readToolCall":
          {
            const L = D.tool.value.result?.result;
            if (L?.case !== "success") return;
            const O = L.value.output;
            (O.case === "contentBlobId" || O.case === "dataBlobId") && v(O.value);
            return;
          }
        case "truncatedToolCall":
          await y(D.tool.value.originalStepBlobId);
          return;
        case "taskToolCall":
          {
            const L = D.tool.value.result?.result;
            if (L?.case !== "success") return;
            for (const O of L.value.conversationSteps) await b(O);
            return;
          }
      }
    },
    y = async M => {
      v(M);
      const D = av(M);
      if (!s.has(D)) {
        s.add(D);
        try {
          const L = await t.getBlob(u, M);
          if (L.length === 0) {
            s.delete(D);
            return;
          }
          await b(p.deserialize(L));
        } catch {
          n?.onIncompleteWalk?.();
          return;
        }
      }
    },
    w = async M => {
      v(M);
      const D = av(M);
      if (!o.has(D)) {
        o.add(D);
        try {
          const L = await t.getBlob(u, M);
          if (L.length === 0) {
            o.delete(D);
            return;
          }
          const O = g.deserialize(L);
          O.conversationState && (await A(O.conversationState));
        } catch {
          n?.onIncompleteWalk?.();
          return;
        }
      }
    },
    E = async M => {
      const D = av(M);
      if (!a.has(D)) {
        a.add(D), v(M);
        try {
          const L = await t.getBlob(u, M);
          if (L.length === 0) {
            a.delete(D);
            return;
          }
          await A(f.deserialize(L));
        } catch {
          i.delete(D), n?.onIncompleteWalk?.();
        }
      }
    },
    x = async M => {
      for (const D of M.turns) {
        const L = av(D);
        if (c.has(L)) continue;
        c.add(L);
        let O;
        try {
          const F = await t.getBlob(u, D);
          if (F.length === 0) {
            c.delete(L);
            continue;
          }
          O = h.deserialize(F);
        } catch {
          n?.onIncompleteWalk?.();
          continue;
        }
        if (O.turn.case === "agentConversationTurn") for (const F of O.turn.value.steps) await y(F);
      }
    },
    A = async M => {
      const D = await L1h(M, t, n?.onIncompleteWalk, l);
      for (const L of D.blobIds) v(L);
      for (const L of D.conversationStateBlobIds) await E(L);
      n?.markAndSweep === !0 && (await x(M));
      for (const L of M.rootPromptMessagesJson) v(L);
      for (const L of M.todos) v(L);
      for (const L of M.summaryArchives) v(L);
      v(M.summary), v(M.summaryArchive), v(M.plan);
      for (const L of Object.values(M.fileStates)) v(L);
      for (const L of Object.values(M.fileStatesV2)) v(L.content), v(L.initialContent);
      for (const L of Object.values(M.subagentStates)) L.conversationState && (await A(L.conversationState));
      for (const L of Object.values(M.subagentStateRefs)) await w(L);
    };
  return await A(e), Array.from(i.values());
}
function nEo(e, t) {
  if (e) {
    if (e.selectedImages) for (const n of e.selectedImages) n.dataOrBlobId?.case === "blobId" ? t.push(n.dataOrBlobId.value) : n.dataOrBlobId?.case === "blobIdWithData" && (n.dataOrBlobId.value.data && n.dataOrBlobId.value.data.length > 0 || t.push(n.dataOrBlobId.value.blobId));
    if (e.extraContextEntries) for (const n of e.extraContextEntries) n.dataOrBlobId?.case === "blobId" && t.push(n.dataOrBlobId.value);
    if (e.selectedPullRequests) for (const n of e.selectedPullRequests) n.blobId && n.blobId.length > 0 && t.push(n.blobId);
    if (e.gitPrDiffSelections) for (const n of e.gitPrDiffSelections) n.blobId && n.blobId.length > 0 && t.push(n.blobId);
    e.invocationContext?.data?.case === "blobId" && t.push(e.invocationContext.data.value);
  }
}
function q7e(e) {
  return !0;
}
function Yqt(e, t) {
  if (!(!q7e(e) || t.simulatedMsgReason !== Jp.SUBSCRIPTION)) return I1h({
    text: t.text,
    subagentSystemReminder: t.subagentSystemReminder,
    metadata: t.simulatedMessageMetadata
  });
}