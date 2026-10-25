function wrapUserQuery(inner) {
  return `<user_query>${inner}</user_query>`;
}
function neutralizeBackgroundTaskDetailCloseTags(detail) {
  return detail.replace(/<\/\s*(task|system_notification)\s*>/gi, "&lt;/$1>").replace(/<(\/?)\s*user_query\s*>/gi, "&lt;$1user_query>");
}
function getShellNotificationAcknowledgementUserQuery(parentModelInfo) {
  if (parentModelInfo?.isComposer1 || parentModelInfo?.isComposer15 || parentModelInfo?.isComposer2 || parentModelInfo?.isComposerMatterhorn) {
    return COMPOSER_SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY;
  }
  return SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY;
}
function composeCompletionPromptMessage({
  promptBody,
  systemReminderBlocks,
  acknowledgementQuery
}) {
  const remindersThenBody = [...systemReminderBlocks, promptBody].join("\n\n");
  return acknowledgementQuery === void 0 ? remindersThenBody : `${remindersThenBody}
${acknowledgementQuery}`;
}
function getNotificationAcknowledgementUserQuery(completions, opts) {
  if (completions.length > 0 && completions.every(completion => completion.notificationContext === BackgroundTaskNotificationContext.USER_DRIVEN_INTERACTIVE_CHILD)) {
    return wrapUserQuery(USER_DRIVEN_INTERACTIVE_CHILD_ACKNOWLEDGEMENT_USER_QUERY_BASE + SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_SUFFIX);
  }
  if (completions.length > 0 && completions.every(isWorkerMessageCompletion)) {
    return wrapUserQuery(WORKER_MESSAGE_ACKNOWLEDGEMENT_USER_QUERY_BASE + (opts.enableAgentChatLinks ? SUBAGENT_NOTIFICATION_NAMED_LINK_INSTRUCTION : "") + SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_SUFFIX);
  }
  if (completions.length > 0 && completions.every(isWorkerNeedsAttentionCompletion)) {
    return wrapUserQuery(WORKER_NEEDS_ATTENTION_ACKNOWLEDGEMENT_USER_QUERY_BASE + (opts.enableAgentChatLinks ? SUBAGENT_NOTIFICATION_NAMED_LINK_INSTRUCTION : "") + SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_SUFFIX);
  }
  const hasAbortedSubagent = completions.some(completion => completion.kind === BackgroundTaskKind.SUBAGENT && completion.status === BackgroundTaskStatus.ABORTED);
  const hasWorkerMessage = completions.some(isWorkerMessageCompletion);
  const hasWorkerNeedsAttention = completions.some(isWorkerNeedsAttentionCompletion);
  for (const completion of completions) {
    if (completion.kind === BackgroundTaskKind.SUBAGENT) {
      const basePrompt = SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_HIDDEN_SUMMARY_BASE;
      let chatLinkInstruction = "";
      if (opts.enableAgentChatLinks) {
        chatLinkInstruction = SUBAGENT_NOTIFICATION_NAMED_LINK_INSTRUCTION;
        if (opts.includeCloudSubagentViewLinks) {
          chatLinkInstruction += SUBAGENT_NOTIFICATION_CLOUD_VIEW_LINK_INSTRUCTION;
        }
      }
      return wrapUserQuery(basePrompt + chatLinkInstruction + (hasAbortedSubagent ? SUBAGENT_NOTIFICATION_ABORTED_INSTRUCTION : "") + (hasWorkerMessage ? MIXED_WORKER_MESSAGE_INSTRUCTION : "") + (hasWorkerNeedsAttention ? MIXED_WORKER_NEEDS_ATTENTION_INSTRUCTION : "") + SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_SUFFIX);
    }
  }
  return getShellNotificationAcknowledgementUserQuery(opts.parentModelInfo);
}
function backgroundTaskKindLabel(kind) {
  switch (kind) {
    case BackgroundTaskKind.SHELL:
      return "shell";
    case BackgroundTaskKind.SUBAGENT:
      return "subagent";
    case BackgroundTaskKind.UNSPECIFIED:
      return "unknown";
    default:
      {
        const _exhaustive = kind;
        return _exhaustive;
      }
  }
}
function backgroundTaskStatusLabel(status) {
  switch (status) {
    case BackgroundTaskStatus.SUCCESS:
      return "success";
    case BackgroundTaskStatus.ERROR:
      return "error";
    case BackgroundTaskStatus.ABORTED:
      return "aborted";
    case BackgroundTaskStatus.UNSPECIFIED:
      return "unknown";
    default:
      {
        const _exhaustive = status;
        return _exhaustive;
      }
  }
}
function BackgroundCompletionsPrompt({
  completions
}) {
  const allCompletionsAreShellOutputProgress = completions.length > 0 && completions.every(isShellOutputCompletion);
  const allCompletionsAreWorkerMessages = completions.length > 0 && completions.every(isWorkerMessageCompletion);
  const allCompletionsAreWorkerNeedsAttention = completions.length > 0 && completions.every(isWorkerNeedsAttentionCompletion);
  const intro = allCompletionsAreWorkerNeedsAttention ? completions.length === 1 ? "The following worker agent is paused waiting for the user to respond. Its turn is paused, not finished \u2014 this is not a completion." : "The following worker agents are paused waiting for the user to respond. Their turns are paused, not finished \u2014 these are not completions." : allCompletionsAreWorkerMessages ? completions.length === 1 ? "The following worker agent sent you a message. Its turn may still be running \u2014 this is not a completion." : "The following worker agents sent you messages. Their turns may still be running \u2014 these are not completions." : allCompletionsAreShellOutputProgress ? completions.length === 1 ? "The following task has notified. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks notified. If you were already aware, ignore this notification and do not restate prior responses." : completions.length === 1 ? "The following task has finished. If you were already aware, ignore this notification and do not restate prior responses." : "The following tasks finished. If you were already aware, ignore this notification and do not restate prior responses.";
  return jsxs("section", {
    title: SYSTEM_NOTIFICATION_TAG,
    children: [jsx("p", {
      children: intro
    }), completions.map((completion, i) => {
      const kind = backgroundTaskKindLabel(completion.kind);
      const status = backgroundTaskStatusLabel(completion.status);
      const lines2 = [`kind: ${kind}`, `status: ${status}`, ...(completion.reason === BackgroundTaskCompletionReason.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(completion.reason === BackgroundTaskCompletionReason.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(completion.reason === BackgroundTaskCompletionReason.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), `task_id: ${escapePromptXmlText(completion.taskId)}`, `title: ${escapePromptXmlText(completion.title)}`, ...(completion.toolCallId ? [`tool_call_id: ${escapePromptXmlText(completion.toolCallId)}`] : []), ...(completion.subagentId ? [`agent_id: ${escapePromptXmlText(completion.subagentId)}`] : []), ...(completion.detail ? [`detail: ${neutralizeBackgroundTaskDetailCloseTags(completion.detail)}`] : []), ...(completion.outputPath ? [`output_path: ${escapePromptXmlText(completion.outputPath)}`] : [])];
      return jsx("section", {
        title: "task",
        children: lines2.join("\n")
      }, i);
    })]
  });
}
function formatBackgroundCompletionsBody(completions, opts) {
  const prefix = opts.includeTimestamp ? buildTimestampPrefix(opts.timeZone, opts.mockNow) : "";
  const body = renderContent(jsx(BackgroundCompletionsPrompt, {
    completions
  }));
  return `${prefix}${body}`;
}
function formatMetaParentBackgroundCompletionsBody(completions, opts) {
  const prefix = opts.includeTimestamp ? buildTimestampPrefix(opts.timeZone, opts.mockNow) : "";
  const body = completions.map(completion => {
    const rawResultText = completion.detail ?? completion.outputPath ?? completion.title ?? "No result was provided.";
    const resultText = normalizeMetaParentResponseBody(rawResultText);
    const status = backgroundTaskStatusLabel(completion.status);
    const titleLine = completion.title ? `title: ${escapePromptXmlText(completion.title)}
` : "";
    switch (completion.status) {
      case BackgroundTaskStatus.SUCCESS:
      case BackgroundTaskStatus.ERROR:
      case BackgroundTaskStatus.ABORTED:
      case BackgroundTaskStatus.UNSPECIFIED:
        return `${META_PARENT_COMPLETION_OPEN_TAG}
agent_id: ${escapePromptXmlText(completion.taskId)}
status: ${status}
${titleLine}response:
${resultText}
${META_PARENT_COMPLETION_CLOSE_TAG}`;
      default:
        {
          const _exhaustiveCheck = completion.status;
          return _exhaustiveCheck;
        }
    }
  }).join("\n\n");
  return `${prefix}${META_PARENT_COMPLETION_SYSTEM_REMINDER}

${body}`;
}
function isUserDrivenCompletion(completion) {
  return completion.notificationContext === BackgroundTaskNotificationContext.USER_DRIVEN_INTERACTIVE_CHILD;
}
function consolidatedWakeKind(completion) {
  if (isUserDrivenCompletion(completion)) {
    return isWorkerMessageCompletion(completion) ? "user_driven_message" : "user_driven_completion";
  }
  if (isWorkerMessageCompletion(completion)) {
    return "worker_message";
  }
  if (isWorkerNeedsAttentionCompletion(completion)) {
    return "needs_attention";
  }
  if (completion.reason === BackgroundTaskCompletionReason.WORKER_REPARENTED) {
    return "reparented";
  }
  if (completion.kind === BackgroundTaskKind.SHELL) {
    return isShellOutputCompletion(completion) ? "shell_progress" : "shell_finished";
  }
  if (completion.status === BackgroundTaskStatus.ABORTED) {
    return "aborted";
  }
  if (completion.status === BackgroundTaskStatus.ERROR) {
    return "error";
  }
  return "completion";
}
function WorkerMessageWake({
  many,
  workerFileLinks
}) {
  return jsxs("p", {
    children: [many ? "Workers sent you these messages." : "A worker sent you a message.", " ", many ? "Their turns" : "Its turn", " may still be running, and", " ", many ? "each message may be a final result" : "the message may be its final result", " or an update. No separate completion notice follows a turn that sent a message, so if", " ", many ? "a message" : "this", " delivers something the user asked for, report it to the user now", workerFileLinks && LINK_REPORTED_FILES, ". If ", many ? "a" : "the", " worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."]
  });
}
function UserDrivenMessageWake({
  many
}) {
  return jsxs("p", {
    children: [many ? "Workers sent you these messages from turns" : "A worker sent you a message from a turn", " ", "the user started. The user is working with ", many ? "those workers" : "that worker", " directly, and ", many ? "their turns" : "its turn", " may still be running. Record the", " ", many ? "messages" : "message", " for coordination, but don't message the user or take over the", " ", many ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
  });
}
function FinishedTurnWake({
  many,
  workerFileLinks
}) {
  return jsxs("p", {
    children: [many ? "Workers finished their turns, and their final outputs are" : "A worker finished its turn, and its final output is", " ", "above. If ", many ? "one" : "it", " delivers something the user asked for that you haven't reported, report it to the user now", workerFileLinks && LINK_REPORTED_FILES, ". If the request needs a next step, take it. If nothing needs doing, end the turn without messaging the user."]
  });
}
function UserDrivenFinishedTurnWake({
  many
}) {
  return jsxs("p", {
    children: [many ? "Workers finished turns" : "A worker finished a turn", " the user started. The user is working with ", many ? "those workers" : "that worker", " directly. Record the", " ", many ? "results" : "result", " for coordination, but don't message the user or take over the", " ", many ? "workers' threads" : "worker's thread", ". If nothing needs recording, end the turn."]
  });
}
function ErrorWake({
  many
}) {
  return jsxs("p", {
    children: [many ? "Workers' turns ended with errors" : "A worker's turn ended with an error", ", described above. If the request still needs that work, retry it, give it to another worker, or take another route; tell the user only if they need to act or the request can't be done. If nothing needs doing, end the turn without messaging the user."]
  });
}
function StoppedWake({
  many
}) {
  return jsxs("p", {
    children: [many ? "Workers' turns were" : "A worker's turn was", " stopped on purpose, for example because the user pressed stop. Treat the", " ", many ? "stops as intentional, not failures" : "stop as intentional, not a failure", ": don't resume, restart, re-dispatch, or message ", many ? "those workers" : "the worker", " unless the user asks. If nothing needs doing, end the turn without messaging the user."]
  });
}
function BlockedWake({
  many
}) {
  return jsxs("p", {
    children: [many ? "Workers are" : "A worker is", " paused waiting for the user to answer a question or finish an authentication; ", many ? "their turns aren't" : "its turn isn't", " finished. Tell the user which ", many ? "workers are" : "worker is", " blocked and what", " ", many ? "each needs" : "it needs", ", so they can respond to ", many ? "them" : "it", " directly. Don't answer or approve for the user, don't reply with SendToAgent on their behalf, and don't poll the ", many ? "workers" : "worker", ". ", many ? "Each resumes" : "It resumes", " on its own once the user responds, and the user may already have."]
  });
}
function AttachedWake({
  many
}) {
  return jsxs("p", {
    children: [many ? "Workers were attached to you and are now among your workers. These aren't finished turns. Note them" : "A worker was attached to you and is now one of your workers. This isn't a finished turn. Note it", " ", "for coordination. If nothing needs doing, end the turn without messaging the user."]
  });
}
function ShellFinishedWake({
  many,
  composer
}) {
  return jsxs("p", {
    children: [many ? "Background commands" : "A background command", " finished, and ", many ? "their" : "its", " ", "output is above. Briefly tell the user the ", many ? "results" : "result", " and take any follow-up ", many ? "they call" : "it calls", " for. If you already reported", " ", many ? "them" : "it", ", don't restate ", many ? "them" : "it", ".", composer && " If no follow-up is needed, don't say so."]
  });
}
function ShellProgressWake({
  many,
  composer
}) {
  return jsxs("p", {
    children: [many ? "Background commands" : "A background command", " reported progress, shown above. If you already knew this, don't restate earlier replies; otherwise briefly tell the user and take any follow-up ", many ? "they call" : "it calls", " for.", composer && " If no follow-up is needed, don't say so."]
  });
}
function MixedWake({
  kinds,
  workerFileLinks
}) {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "These notifications arrived together. For each one:"
    }), jsxs("ul", {
      children: [kinds.has("worker_message") && jsxs("li", {
        children: ["`reason: worker_message`: a worker sent you a message. Its turn may still be running, and the message may be its final result or an update. No separate completion notice follows, so if it delivers something the user asked for, report it to the user now", workerFileLinks && LINK_REPORTED_FILES, "."]
      }), kinds.has("completion") && jsxs("li", {
        children: ["`status: success` with no `reason` or `started_by`: the worker finished its turn. If its output delivers something the user asked for that you haven't reported, report it now", workerFileLinks && LINK_REPORTED_FILES, ", or take the request's next step."]
      }), kinds.has("error") && jsx("li", {
        children: "`status: error`: the turn ended with an error. If the request still needs that work, retry it or route around it; tell the user only if they need to act."
      }), kinds.has("aborted") && jsx("li", {
        children: "`status: aborted`: the turn was stopped on purpose. Don't resume, restart, re-dispatch, or message that worker unless the user asks."
      }), kinds.has("needs_attention") && jsx("li", {
        children: "`reason: worker_needs_attention`: the worker is paused waiting for the user. Tell the user what it needs; don't answer for them, reply on their behalf, or poll it."
      }), (kinds.has("user_driven_message") || kinds.has("user_driven_completion")) && jsx("li", {
        children: "`started_by: user`, whatever else the entry shows: the user started that worker's turn and is working with it directly. Record it for coordination, but don't message the user about it or take over its thread."
      }), kinds.has("reparented") && jsx("li", {
        children: "`reason: worker_reparented`: the worker was attached to you. It hasn't finished anything; note it for coordination."
      }), (kinds.has("shell_finished") || kinds.has("shell_progress")) && jsx("li", {
        children: "`kind: shell`: a background command finished or reported progress. Briefly tell the user the result if you haven't."
      })]
    }), jsx("p", {
      children: "If a worker needs input, reply with SendToAgent. If nothing needs doing, end the turn without messaging the user."
    })]
  });
}
function SingleKindWake({
  kind,
  many,
  composer,
  workerFileLinks
}) {
  switch (kind) {
    case "worker_message":
      return jsx(WorkerMessageWake, {
        many,
        workerFileLinks
      });
    case "user_driven_message":
      return jsx(UserDrivenMessageWake, {
        many
      });
    case "user_driven_completion":
      return jsx(UserDrivenFinishedTurnWake, {
        many
      });
    case "needs_attention":
      return jsx(BlockedWake, {
        many
      });
    case "reparented":
      return jsx(AttachedWake, {
        many
      });
    case "shell_finished":
      return jsx(ShellFinishedWake, {
        many,
        composer
      });
    case "shell_progress":
      return jsx(ShellProgressWake, {
        many,
        composer
      });
    case "aborted":
      return jsx(StoppedWake, {
        many
      });
    case "error":
      return jsx(ErrorWake, {
        many
      });
    case "completion":
      return jsx(FinishedTurnWake, {
        many,
        workerFileLinks
      });
    default:
      {
        const _exhaustive = kind;
        return _exhaustive;
      }
  }
}
function WakeInstruction({
  completions,
  opts
}) {
  const kinds = new Set(completions.map(consolidatedWakeKind));
  const [onlyKind] = kinds;
  const viewLinks = opts.enableAgentChatLinks && opts.includeCloudSubagentViewLinks && (kinds.has("completion") || kinds.has("error"));
  return jsxs(Fragment, {
    children: [kinds.size === 1 && onlyKind !== void 0 ? jsx(SingleKindWake, {
      kind: onlyKind,
      many: completions.length > 1,
      composer: isComposerModel(opts.parentModelInfo),
      workerFileLinks: opts.workerFileLinks
    }) : jsx(MixedWake, {
      kinds,
      workerFileLinks: opts.workerFileLinks
    }), viewLinks && jsx("p", {
      children: SUBAGENT_NOTIFICATION_CLOUD_VIEW_LINK_INSTRUCTION.trim()
    })]
  });
}
function WakeTask({
  completion
}) {
  const lines2 = [`kind: ${backgroundTaskKindLabel(completion.kind)}`, `status: ${backgroundTaskStatusLabel(completion.status)}`, ...(completion.reason === BackgroundTaskCompletionReason.WORKER_REPARENTED ? ["reason: worker_reparented"] : []), ...(completion.reason === BackgroundTaskCompletionReason.WORKER_MESSAGE ? ["reason: worker_message"] : []), ...(completion.reason === BackgroundTaskCompletionReason.WORKER_NEEDS_ATTENTION ? ["reason: worker_needs_attention"] : []), ...(isUserDrivenCompletion(completion) ? ["started_by: user"] : []), `task_id: ${escapePromptXmlText(completion.taskId)}`, `title: ${escapePromptXmlText(completion.title)}`, ...(completion.toolCallId ? [`tool_call_id: ${escapePromptXmlText(completion.toolCallId)}`] : []), ...(completion.subagentId ? [`agent_id: ${escapePromptXmlText(completion.subagentId)}`] : []), ...(completion.detail ? [`detail: ${neutralizeBackgroundTaskDetailCloseTags(completion.detail)}`] : []), ...(completion.outputPath ? [`output_path: ${escapePromptXmlText(completion.outputPath)}`] : [])];
  return jsx("section", {
    title: "task",
    children: lines2.join("\n")
  });
}
function ConsolidatedWakePrompt({
  completion,
  batch,
  opts
}) {
  return jsxs("section", {
    title: SYSTEM_NOTIFICATION_TAG,
    children: [jsx(WakeTask, {
      completion
    }), batch !== void 0 && jsx(WakeInstruction, {
      completions: batch,
      opts
    })]
  });
}
function isComposerModel(parentModelInfo) {
  return parentModelInfo?.isComposer1 === true || parentModelInfo?.isComposer15 === true || parentModelInfo?.isComposer2 === true || parentModelInfo?.isComposerMatterhorn === true;
}
function consolidatedWakeLeads() {
  const texts = [renderContent(jsx(MixedWake, {
    kinds: new Set(["worker_message", "completion"]),
    workerFileLinks: false
  }))];
  for (const kind of CONSOLIDATED_WAKE_KINDS) {
    for (const many of [false, true]) {
      texts.push(renderContent(jsx(SingleKindWake, {
        kind,
        many,
        composer: false,
        workerFileLinks: false
      })));
    }
  }
  return [...new Set(texts.map(text4 => text4.slice(0, text4.indexOf(". ") + 1)))];
}
function isConsolidatedWakeText(text4) {
  const body = text4.trimEnd();
  if (!body.endsWith(SYSTEM_NOTIFICATION_CLOSE_TAG)) {
    return false;
  }
  const taskClose = "</task>";
  const lastTaskClose = body.lastIndexOf(taskClose);
  if (lastTaskClose === -1) {
    return false;
  }
  const instruction = body.slice(lastTaskClose + taskClose.length, body.length - SYSTEM_NOTIFICATION_CLOSE_TAG.length).trim();
  return SYNTHETIC_ACKNOWLEDGEMENT_USER_QUERY_PREFIXES.some(prefix => instruction.startsWith(prefix));
}
function formatConsolidatedWakeBody(completion, batch, opts) {
  const prefix = opts.includeTimestamp ? buildTimestampPrefix(opts.timeZone, opts.mockNow) : "";
  const body = renderContent(jsx(ConsolidatedWakePrompt, {
    completion,
    batch,
    opts
  }));
  return `${prefix}${body}`;
}
function summarizeBackgroundTaskCompletions(completions) {
  const kindCounts = {
    shell: 0,
    subagent: 0,
    unknown: 0
  };
  const statusCounts = {
    success: 0,
    error: 0,
    aborted: 0,
    unknown: 0
  };
  for (const completion of completions) {
    switch (completion.kind) {
      case BackgroundTaskKind.SHELL:
        kindCounts.shell += 1;
        break;
      case BackgroundTaskKind.SUBAGENT:
        kindCounts.subagent += 1;
        break;
      case BackgroundTaskKind.UNSPECIFIED:
        kindCounts.unknown += 1;
        break;
      default:
        {
          const _exhaustive = completion.kind;
          void _exhaustive;
          kindCounts.unknown += 1;
          break;
        }
    }
    switch (completion.status) {
      case BackgroundTaskStatus.SUCCESS:
        statusCounts.success += 1;
        break;
      case BackgroundTaskStatus.ERROR:
        statusCounts.error += 1;
        break;
      case BackgroundTaskStatus.ABORTED:
        statusCounts.aborted += 1;
        break;
      case BackgroundTaskStatus.UNSPECIFIED:
        statusCounts.unknown += 1;
        break;
      default:
        {
          const _exhaustive = completion.status;
          void _exhaustive;
          statusCounts.unknown += 1;
          break;
        }
    }
  }
  return {
    num_completions: completions.length,
    kind_counts: kindCounts,
    status_counts: statusCounts
  };
}
function isShellOutputCompletion(completion) {
  return completion.reason === BackgroundTaskCompletionReason.TASK_PROGRESS;
}
function isWorkerMessageCompletion(completion) {
  return completion.reason === BackgroundTaskCompletionReason.WORKER_MESSAGE;
}
function isWorkerNeedsAttentionCompletion(completion) {
  return completion.reason === BackgroundTaskCompletionReason.WORKER_NEEDS_ATTENTION;
}
function logBackgroundTaskCompletionOutcome(ctx, outcome, summary, extra) {
  logger74.info(ctx, "agent.background_task_completion", {
    event: "agent.background_task_completion",
    outcome,
    ...summary,
    ...extra
  });
}
function deriveBackgroundShellExitOutcome(completion) {
  switch (completion.status) {
    case BackgroundTaskStatus.SUCCESS:
      return {
        exitCode: 0,
        aborted: false
      };
    case BackgroundTaskStatus.ABORTED:
      return {
        exitCode: null,
        aborted: true
      };
    default:
      {
        const match2 = completion.detail?.match(/^exit_code=(-?\d+)$/);
        return {
          exitCode: match2 ? Number(match2[1]) : null,
          aborted: false
        };
      }
  }
}
function recordShellCompletionExit(ctx, completion) {
  if (completion.kind === BackgroundTaskKind.SHELL && completion.reason === BackgroundTaskCompletionReason.TASK_FINISHED) {
    recordBackgroundShellExited(ctx, completion.taskId, deriveBackgroundShellExitOutcome(completion));
  }
}
function getBackgroundTaskCompletionMetadata(completions) {
  const metadataCandidates = completions.map(completion => {
    const title = completion.title?.trim();
    const taskId = completion.taskId?.trim();
    const parsedTitle = title !== void 0 && title.length > 0 ? title : void 0;
    const parsedTaskId = taskId !== void 0 && taskId.length > 0 ? taskId : void 0;
    if (parsedTitle === void 0 && parsedTaskId === void 0) {
      return void 0;
    }
    return {
      ...(parsedTitle !== void 0 ? {
        title: parsedTitle
      } : {}),
      ...(parsedTaskId !== void 0 ? {
        taskId: parsedTaskId
      } : {})
    };
  }).filter(metadata => metadata !== void 0);
  if (metadataCandidates.length === 0) {
    return void 0;
  }
  return metadataCandidates[0];
}
function collectBackgroundTaskCompletionIds(completions) {
  return completions.map(completion => completion.taskId?.trim()).filter(taskId => taskId !== void 0 && taskId.length > 0);
}
function getBackgroundTaskCompletionThreadId(completions, stateHandler) {
  let resolvedThreadId;
  for (const completion of completions) {
    const threadId = completion.threadId?.trim() || stateHandler.getSubagentThreadId(completion.taskId);
    if (threadId === void 0 || threadId.length === 0) {
      continue;
    }
    if (resolvedThreadId === void 0) {
      resolvedThreadId = threadId;
      continue;
    }
    if (threadId !== resolvedThreadId) {
      return void 0;
    }
  }
  return resolvedThreadId;
}
var import_node_crypto32, __addDisposableResource63, __disposeResources63, logger74, SUBAGENT_NOTIFICATION_VISIBLE_SUMMARY_LEAD, HISTORICAL_VISIBLE_FINISHED_TURN_LEADS, SUBAGENT_NOTIFICATION_HIDDEN_SUMMARY_LEAD, SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_HIDDEN_SUMMARY_BASE, SUBAGENT_NOTIFICATION_ABORTED_INSTRUCTION, SUBAGENT_NOTIFICATION_NAMED_LINK_INSTRUCTION, SUBAGENT_NOTIFICATION_CLOUD_VIEW_LINK_INSTRUCTION, SUBAGENT_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_SUFFIX, MIXED_WORKER_MESSAGE_INSTRUCTION, WORKER_MESSAGE_LEAD, WORKER_MESSAGE_ACKNOWLEDGEMENT_USER_QUERY_BASE, MIXED_WORKER_NEEDS_ATTENTION_INSTRUCTION, WORKER_NEEDS_ATTENTION_LEAD, WORKER_NEEDS_ATTENTION_ACKNOWLEDGEMENT_USER_QUERY_BASE, USER_DRIVEN_INTERACTIVE_CHILD_LEAD, USER_DRIVEN_INTERACTIVE_CHILD_ACKNOWLEDGEMENT_USER_QUERY_BASE, SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY_BASE, SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY, COMPOSER_SHELL_NOTIFICATION_ACKNOWLEDGEMENT_USER_QUERY, CONSOLIDATED_WAKE_KINDS, LINK_REPORTED_FILES, SYNTHETIC_ACKNOWLEDGEMENT_USER_QUERY_PREFIXES, BackgroundTaskCompletionActionHandler;