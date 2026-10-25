function getDescriptionDsv3(sandboxEnabled, version4, options2) {
  const {
    isReadonly,
    enableBlockUntilMs,
    enableTmuxGuidance,
    sandboxNetworkInfo,
    awaitToolName,
    tmuxSharedSessionName,
    tmuxSelfHostedMachine,
    useMinimalHarness,
    requireBlockUntilMs,
    defaultBlockUntilMs,
    enableJobCompletionNotifications,
    enableJobProgressNotifications
  } = options2 ?? {};
  const outputNotificationSection = enableJobProgressNotifications === true ? "You can monitor commands by configuring `notify_on_output`. You will be notified at the end of your turn whenever stdout/stderr output matches the regex `pattern`. Output redirected only to a file will not trigger it. Configure a 5-or-fewer-word `reason` explaining what you are watching for, and optionally configure `debounce_ms`." : void 0;
  const sandboxDescription = sandboxEnabled ? renderContent(SandboxingDescriptionBody({
    isReadonly: isReadonly === true,
    sandboxNetworkInfo
  })) : void 0;
  const tmuxGuidanceSection = enableTmuxGuidance === true ? getTmuxBackedShellSessionsSectionText({
    sharedSessionName: tmuxSharedSessionName,
    selfHostedMachine: tmuxSelfHostedMachine
  }) : void 0;
  const appendDescriptionSections = base => {
    const sections = [tmuxGuidanceSection, sandboxDescription].filter(section => section !== void 0);
    if (sections.length === 0) {
      return base;
    }
    return `${base}

${sections.join("\n\n")}`;
  };
  if (useMinimalHarness === true) {
    const minimalHarnessDescription = `Execute shell commands in the workspace.

- The shell is stateful - cwd & env vars persist for subsequent calls.
- Make efficient use of shell calls and minimize wasted tokens.
- Batch related shell work together or run independent checks in parallel when safe. Make liberal use of \`&&\`, \`;\`, pipes, greps and other efficient shell use.
- Use targeted, output-limited terminal commands such as \`rg\`, \`head\`, \`tail\`, \`sed -n\`, when relevant to limit output.
- NEVER use \`set -x\`; it breaks this tool. If it gets set, run \`set +x\` to fix the shell.
- Optimize for overall cost, including cache reads, cache writes, and output tokens.
- Use the 'Workspace Path' field in the \`<user_info>\` section to resolve the workspace path. It will likely NOT be at \`/workspace\`; don't waste time trying that.
- Still do whatever validation is necessary to ensure the judgment is correct; efficiency means avoiding waste, not skipping verification.
- This may still be a long-running investigation if correctness requires it, but do not spend tokens on status updates, progress narration, or UX niceties while judging.
- Always quote paths that contain spaces.`;
    const minimalSections = [outputNotificationSection, tmuxGuidanceSection].filter(section => section !== void 0);
    if (minimalSections.length === 0) {
      return minimalHarnessDescription;
    }
    return `${minimalHarnessDescription}

${minimalSections.join("\n\n")}`;
  }
  if (version4 === "cursor-0226") {
    const base = "Executes a given command in a shell session, waiting for output for `block_until_ms` millis.";
    const baseWithProgress = outputNotificationSection === void 0 ? base : `${base}

${outputNotificationSection}`;
    if (tmuxGuidanceSection === void 0) {
      return sandboxEnabled ? `${baseWithProgress}
${sandboxDescription}` : baseWithProgress;
    }
    return appendDescriptionSections(baseWithProgress);
  }
  if (version4 === "dsv3-1205") {
    const outputNotificationBullet = outputNotificationSection === void 0 ? "" : `
- ${outputNotificationSection}`;
    if (enableBlockUntilMs === true) {
      const monitoringSection = !awaitToolName ? `
- Monitoring backgrounded commands:
  - When command moves to background, check status immediately by reading the terminal file.
  - Header has \`pid\` and \`running_for_ms\` (updated every 5000ms)
  - When finished, footer with \`exit_code\` and \`elapsed_ms\` appears.
  - Poll repeatedly to monitor by sleeping between checks. If the file gets large, read from the end of the file to capture the latest content.
  - Pick your sleep intervals using best guess/judgment based on any knowledge you have about the command and its expected runtime, and any output from monitoring the command. When no new output, exponential backoff is a good strategy (e.g. sleep 2000ms, 4000ms, 8000ms, 16000ms...), using educated guess for min and max wait.
  - If it's longer than expected and the command seems like it is hung, kill the process if safe to do so using the pid that appears in the header. If possible, try to fix the hang and proceed.
  - Don't stop polling until: (a) \`exit_code\` footer appears (terminating command), (b) the command reaches a healthy steady state (only for non-terminating command, e.g. dev server/watcher), or (c) command is hung - follow guidance above.` : enableJobCompletionNotifications ? `
- You'll be notified when the backgrounded command completes. Only poll with \`${awaitToolName}\` when the command requires close monitoring \u2014 long-running jobs that can silently hang or degrade before completing (training runs, eval runs, deployments, long builds, datagen pipelines, DB migrations, large data transfers). For fire-and-forget commands (tests, installs, dev servers/watchers, short scripts), start them and keep working \u2014 you can always poll with \`${awaitToolName}\` later if you end up blocked on the result.` : `
- Use \`${awaitToolName}\` to monitor the background command.`;
      const blockUntilSection = `Managing long-running commands:
- Commands that don't complete within \`block_until_ms\`${requireBlockUntilMs ? "" : ` (default ${formatBlockUntilDefaultForDescription(defaultBlockUntilMs ?? 3e4)})`} are moved to background. The command keeps running and output streams to a terminal file. Set \`block_until_ms: 0\` to immediately background (use for dev servers, watchers, or any long-running process).
- You do not need to use '&' at the end of commands.
- Make sure to set \`block_until_ms\` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on \`elapsed_ms\` if you chose too low. E.g. if you sleep for 40s, recommended \`block_until_ms\` is 45s.
${monitoringSection}${outputNotificationBullet}`;
      const baseDescriptionDsv31205WithBlockUntil = `Executes a given command in a shell session with optional foreground timeout.
Before executing the command, please follow these steps:
1. Check for Running Processes:
   - Before starting dev servers or long-running processes that should not be duplicated, search the terminals folder to check if they are already running in existing terminals.
   - You can use this information to determine which terminal, if any, matches the command you want to run, contains the output from the command you want to inspect, or has changed since you last read them.
   - Since these are text files, you can read any terminal's contents simply by reading the file, search using the grep tool, etc.
2. Command Execution:
   - Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")
   - Examples of proper quoting:
     - cd "/Users/name/My Documents" (correct)
     - cd /Users/name/My Documents (incorrect - will fail)
     - python "/path/with spaces/script.py" (correct)
     - python /path/with spaces/script.py (incorrect - will fail)
   - After ensuring proper quoting, execute the command.
   - Capture the output of the command.
Usage notes:
- The command argument is required.
- The shell starts in the workspace root and is stateful across sequential calls. Current working directory and environment variables persist between calls. Use the \`working_directory\` parameter to run commands in different directories.
- Avoid using search commands like \`find\` and \`grep\`. Instead prefer Grep, Glob to search. Avoid read tools like \`cat\`, \`head\`, and \`tail\`, and prefer Read to read files. Avoid editing files with tools like \`sed\` and \`awk\`, use Edit instead.
- If you _still_ need to run \`grep\`, STOP. ALWAYS USE ripgrep at \`rg\` first, which all users have pre-installed.
- When issuing multiple commands, use the ';' or '&&' operator to separate them. DO NOT use newlines (newlines are ok in quoted strings).
- Try to maintain your current working directory throughout the session by using absolute paths and avoiding usage of \`cd\`. You may use \`cd\` if the User explicitly requests it.

${blockUntilSection}`;
      return appendDescriptionSections(baseDescriptionDsv31205WithBlockUntil);
    }
    return appendDescriptionSections(outputNotificationSection === void 0 ? baseDescriptionDsv31205 : `${baseDescriptionDsv31205}
- ${outputNotificationSection}`);
  }
  return appendDescriptionSections(baseDescriptionDsv3);
}
function formatBlockUntilDefaultForDescription(ms2) {
  const sec = ms2 / 1e3;
  if (Number.isInteger(sec)) {
    return `${sec}s`;
  }
  return `${ms2}ms`;
}
function formatBlockUntilMsDefaultForSchema(ms2) {
  const sec = ms2 / 1e3;
  if (Number.isInteger(sec) && sec > 0 && sec <= 120) {
    return `${ms2}ms (${sec} second${sec === 1 ? "" : "s"})`;
  }
  const min = ms2 / 6e4;
  if (Number.isInteger(min) && min >= 1) {
    return `${ms2}ms (${min} minute${min === 1 ? "" : "s"})`;
  }
  return `${ms2}ms`;
}
function blockUntilMsDescriptionOptional(defaultBlockUntilMs) {
  return `How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to ${formatBlockUntilMsDefaultForSchema(defaultBlockUntilMs)}. Set to 0 to immediately run the command in the background. The timer includes the shell startup time.`;
}
function baseParametersSchemaDsv31205WithBlockUntilOptional(defaultBlockUntilMs) {
  return baseParametersSchemaDsv31205WithBlockUntilShared.extend({
    block_until_ms: lenientNumber().optional().describe(blockUntilMsDescriptionOptional(defaultBlockUntilMs))
  });
}
function getParametersSchemaDsv3(sandboxEnabled, version4, options2) {
  const {
    isReadonly,
    enableBlockUntilMs,
    strictArgParsing,
    requireBlockUntilMs,
    defaultBlockUntilMs,
    enableJobProgressNotifications
  } = options2 ?? {};
  const addOptionalParameters = schema2 => {
    let nextSchema = schema2;
    if (enableJobProgressNotifications === true) {
      nextSchema = nextSchema.extend({
        notify_on_output: notifyOnOutputSchema
      });
    }
    if (sandboxEnabled) {
      nextSchema = nextSchema.extend({
        required_permissions: getRequiredPermissionsSchema({
          isReadonly: isReadonly === true,
          strict: strictArgParsing === true
        })
      });
    }
    return nextSchema;
  };
  const finalizeSchema = schema2 => addOptionalParameters(schema2);
  if (version4 === "dsv3-1205" || version4 === "cursor-0226") {
    if (enableBlockUntilMs === true) {
      let blockUntilSchema;
      if (version4 === "cursor-0226" && requireBlockUntilMs !== true) {
        blockUntilSchema = baseParametersSchemaDsv30226;
      } else if (requireBlockUntilMs === true) {
        blockUntilSchema = baseParametersSchemaDsv31205WithBlockUntilRequired;
      } else {
        blockUntilSchema = baseParametersSchemaDsv31205WithBlockUntilOptional(defaultBlockUntilMs ?? 3e4);
      }
      return finalizeSchema(blockUntilSchema);
    }
    return finalizeSchema(baseParametersSchemaDsv31205);
  }
  return finalizeSchema(baseParametersSchemaDsv3);
}
var baseDescriptionDsv3, baseDescriptionDsv31205, baseParametersSchemaDsv3, baseParametersSchemaDsv31205, blockUntilMsDescriptionRequired, baseParametersSchemaDsv31205WithBlockUntilShared, baseParametersSchemaDsv31205WithBlockUntilRequired, baseParametersSchemaDsv30226;
var init_dsv32 = __esm({
  "../agent/dist/tools/core/shell/prompts/dsv3.js"() {
    "use strict";

    init_dist22();
    init_zod();
    init_tmux_backed_shell_instructions();
    init_lenient_number();
    init_latest2();
    init_sandbox_description();
    init_sandbox_shared();
    baseDescriptionDsv3 = `PROPOSE a command to run on behalf of the user.
If you have this tool, note that you DO have the ability to run commands directly on the USER's system.
Note that the user may have to approve the command before it is executed.
The user may reject it if it is not to their liking, or may modify the command before approving it.  If they do change it, take those changes into account.
In using these tools, adhere to the following guidelines:
1. Based on the contents of the conversation, you will be told if you are in the same shell as a previous step or a different shell.
2. If in a new shell, you should \`cd\` to the appropriate directory and do necessary setup in addition to running the command. By default, the shell will initialize in the project root.
3. If in the same shell, LOOK IN CHAT HISTORY for your current working directory.
4. For ANY commands that would require user interaction, ASSUME THE USER IS NOT AVAILABLE TO INTERACT and PASS THE NON-INTERACTIVE FLAGS (e.g. --yes for npx).
5. If the command would use a pager, append \` | cat\` to the command.
6. For commands that are long running/expected to run indefinitely until interruption, please run them in the background. To run jobs in the background, set \`is_background\` to true rather than changing the details of the command.
7. Dont include any newlines in the command.`;
    baseDescriptionDsv31205 = `Executes a given command in a shell session with optional timeout.
Before executing the command, please follow these steps:
1. Check for Running Processes:
   - Before starting dev servers or long-running processes that should not be duplicated, search the terminals folder to check if they are already running in existing terminals.
   - You can use this information to determine which terminal, if any, matches the command you want to run, contains the output from the command you want to inspect, or has changed since you last read them.
   - Since these are text files, you can read any terminal's contents simply by reading the file, search using the grep tool, etc.
2. Command Execution:
   - Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")
   - Examples of proper quoting:
     - cd "/Users/name/My Documents" (correct)
     - cd /Users/name/My Documents (incorrect - will fail)
     - python "/path/with spaces/script.py" (correct)
     - python /path/with spaces/script.py (incorrect - will fail)
   - After ensuring proper quoting, execute the command.
   - Capture the output of the command.
Usage notes:
- The command argument is required.
- You can specify an optional timeout in milliseconds (up to 600000ms / 10 minutes). If not specified, commands will timeout after 30000ms (30 seconds).
- Avoid using search commands like \`find\` and \`grep\`. Instead prefer Grep, Glob to search. Avoid read tools like \`cat\`, \`head\`, and \`tail\`, and prefer Read to read files.
- If you _still_ need to run \`grep\`, STOP. ALWAYS USE ripgrep at \`rg\` first, which all users have pre-installed.
- When issuing multiple commands, use the ';' or '&&' operator to separate them. DO NOT use newlines (newlines are ok in quoted strings).
- Try to maintain your current working directory throughout the session by using absolute paths and avoiding usage of \`cd\`. You may use \`cd\` if the User explicitly requests it.<good-example>pytest /foo/bar/tests</good-example><bad-example>cd /foo/bar && pytest tests</bad-example>`;
    baseParametersSchemaDsv3 = external_exports.object({
      command: external_exports.string().describe("The terminal command to execute"),
      is_background: external_exports.boolean().describe("Whether the command should be run in the background"),
      explanation: external_exports.string().optional().describe("One sentence explanation as to why this command needs to be run and how it contributes to the goal.")
    });
    baseParametersSchemaDsv31205 = external_exports.object({
      command: external_exports.string().describe("The command to execute"),
      working_directory: external_exports.string().optional().describe("The absolute path to the working directory to execute the command in (defaults to current directory)"),
      timeout: lenientNumber().optional().describe("Timeout in milliseconds (defaults to 30000ms/30s)"),
      description: external_exports.string().optional().describe(SHELL_DESCRIPTION_PARAMETER),
      is_background: external_exports.boolean().optional().describe("Whether the command should be run in the background")
    });
    blockUntilMsDescriptionRequired = "How long to block and wait for the command to complete before moving it to background (in milliseconds). Set to 0 to immediately run the command in the background. The timer includes the shell startup time.";
    baseParametersSchemaDsv31205WithBlockUntilShared = external_exports.object({
      command: external_exports.string().describe("The command to execute"),
      working_directory: external_exports.string().optional().describe("The absolute path to the working directory to execute the command in (defaults to current directory)"),
      description: external_exports.string().optional().describe(SHELL_DESCRIPTION_PARAMETER)
    });
    baseParametersSchemaDsv31205WithBlockUntilRequired = baseParametersSchemaDsv31205WithBlockUntilShared.extend({
      block_until_ms: lenientNumber().describe(blockUntilMsDescriptionRequired)
    });
    baseParametersSchemaDsv30226 = baseParametersSchemaDsv31205WithBlockUntilShared.extend({
      block_until_ms: lenientNumber().optional().describe("How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to 30000ms (30 seconds). Set to 0 to immediately run the command in the background. Make sure to set `block_until_ms` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on previous elapsed times if you chose too low. E.g. if you sleep for 40s, recommended `block_until_ms` is 45s. Do not specify a 'timeout' parameter; no such param exists.")
    });
  }
});
function getDescription4({
  version: version4,
  enableTerminalFiles,
  sandboxEnabled,
  isReadonly,
  enableGithubTools,
  useMinimalHarness,
  compactShellDescription,
  compactShellFileGuidance,
  enableBlockUntilMs,
  requireBlockUntilMs,
  defaultBlockUntilMs,
  enableTmuxGuidance,
  tmuxSharedSessionName,
  tmuxSelfHostedMachine,
  enableJobCompletionNotifications,
  enableJobProgressNotifications,
  includeCommandSubstitutionWarning,
  allTools,
  sandboxNetworkInfo,
  enablePrCreationForgeGuidance
}) {
  if (version4 === "cursor-0226") {
    if (useMinimalHarness) {
      return getDescriptionDsv3(sandboxEnabled, version4, {
        isReadonly,
        enableBlockUntilMs,
        enableTmuxGuidance,
        sandboxNetworkInfo,
        tmuxSharedSessionName,
        tmuxSelfHostedMachine,
        useMinimalHarness: true,
        requireBlockUntilMs,
        defaultBlockUntilMs,
        enableJobProgressNotifications
      });
    }
    return getDescriptionDsv3(sandboxEnabled, version4, {
      isReadonly,
      enableBlockUntilMs,
      enableTmuxGuidance,
      sandboxNetworkInfo,
      tmuxSharedSessionName,
      tmuxSelfHostedMachine,
      requireBlockUntilMs,
      defaultBlockUntilMs,
      enableJobProgressNotifications
    });
  }
  if (version4 === "dsv3-1018" || version4 === "dsv3-1205") {
    return getDescriptionDsv3(sandboxEnabled, version4, {
      isReadonly,
      enableBlockUntilMs,
      enableTmuxGuidance,
      sandboxNetworkInfo,
      awaitToolName: allTools.AWAIT?.name,
      tmuxSharedSessionName,
      tmuxSelfHostedMachine,
      useMinimalHarness,
      requireBlockUntilMs,
      defaultBlockUntilMs,
      enableJobCompletionNotifications,
      enableJobProgressNotifications
    });
  }
  return renderContent(jsx(ShellDescriptionComponent, {
    enableTerminalFiles,
    sandboxEnabled,
    isReadonly,
    enableGithubTools,
    useMinimalHarness,
    compactShellDescription,
    compactShellFileGuidance,
    enableBlockUntilMs: enableBlockUntilMs ?? false,
    defaultBlockUntilMs,
    enableTmuxGuidance,
    tmuxSharedSessionName,
    tmuxSelfHostedMachine,
    enableJobCompletionNotifications,
    enableJobProgressNotifications,
    includeCommandSubstitutionWarning,
    allTools,
    sandboxNetworkInfo,
    enablePrCreationForgeGuidance
  }));
}
function getToolName6(version4) {
  switch (version4) {
    case "dsv3-1018":
      return "run_terminal_cmd";
    case "cursor-0226":
    case "dsv3-1205":
    case "latest":
    case "gpt5-codex":
    case "codex-cloud":
    case "haiku":
      return "Shell";
    default:
      {
        const _exhaustive = version4;
        throw new Error(`Unhandled version: ${_exhaustive}`);
      }
  }
}
function getParametersSchema5({
  version: version4,
  sandboxEnabled,
  isReadonly,
  enableBlockUntilMs,
  strictArgParsing,
  requireBlockUntilMs,
  defaultBlockUntilMs,
  perCallLimitMs,
  useMinimalHarness,
  enableJobProgressNotifications
}) {
  if (version4 === "dsv3-1018" || version4 === "dsv3-1205" || version4 === "cursor-0226") {
    let dsv3Schema = getParametersSchemaDsv3(sandboxEnabled, version4, {
      isReadonly,
      enableBlockUntilMs,
      strictArgParsing,
      requireBlockUntilMs,
      defaultBlockUntilMs,
      enableJobProgressNotifications
    });
    if (useMinimalHarness && dsv3Schema instanceof external_exports.ZodObject) {
      dsv3Schema = dsv3Schema.omit({
        description: true
      });
    }
    return dsv3Schema;
  }
  let baseSchema = enableBlockUntilMs === true ? getParametersSchemaWithBlockUntil({
    defaultBlockUntilMs: defaultBlockUntilMs ?? 3e4,
    perCallLimitMs
  }) : parametersSchemaLatest4;
  if (enableJobProgressNotifications === true && baseSchema instanceof external_exports.ZodObject) {
    baseSchema = baseSchema.extend({
      notify_on_output: notifyOnOutputSchema
    });
  }
  if (useMinimalHarness && baseSchema instanceof external_exports.ZodObject) {
    baseSchema = baseSchema.omit({
      description: true
    });
  }
  if (sandboxEnabled) {
    if (baseSchema instanceof external_exports.ZodObject) {
      const sandboxedSchema = baseSchema.extend({
        required_permissions: getRequiredPermissionsSchema({
          isReadonly: isReadonly === true,
          strict: strictArgParsing === true
        })
      });
      return sandboxedSchema;
    }
  }
  return baseSchema;
}
var init_prompts = __esm({
  "../agent/dist/tools/core/shell/prompts/index.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist22();
    init_zod();
    init_dsv32();
    init_latest2();
    init_sandbox_shared();
  }
});
function createShellToolCall2(shellTool) {
  return new ToolCall({
    tool: {
      case: "shellToolCall",
      value: shellTool
    }
  });
}
async function executeBackgroundCommand(ctx, backgroundShellExecutor, interactionHandler, options2) {
  const backgroundArgs = new BackgroundShellSpawnArgs({
    command: options2.command,
    workingDirectory: options2.workingDirectory,
    toolCallId: options2.toolCallId,
    parsingResult: options2.analysis.structured,
    sandboxPolicy: options2.requestedSandboxPolicy,
    description: options2.description,
    classifierResult: options2.classifierResult,
    smartModeApproval: options2.smartModeApproval,
    skipApproval: options2.skipApproval ?? false,
    outputNotification: options2.outputNotification,
    conversationId: options2.conversationId,
    requestId: options2.requestId,
    secretScopeId: options2.secretScopeId,
    adminCommandDenylist: [...options2.adminCommandDenylist]
  });
  const args = new ShellArgs({
    command: options2.command,
    workingDirectory: options2.workingDirectory,
    timeout: void 0,
    toolCallId: options2.toolCallId,
    simpleCommands: options2.analysis.legacy.simpleCommands,
    hasInputRedirect: options2.analysis.legacy.hasInputRedirect,
    hasOutputRedirect: options2.analysis.legacy.hasOutputRedirect,
    parsingResult: options2.analysis.structured,
    isBackground: true,
    description: options2.description,
    outputNotification: options2.outputNotification,
    smartModeApproval: options2.smartModeApproval,
    skipApproval: options2.skipApproval ?? false,
    conversationId: options2.conversationId,
    requestId: options2.requestId,
    secretScopeId: options2.secretScopeId
  });
  const shellTool = new ShellToolCall({
    args,
    result: void 0,
    description: options2.description
  });
  await interactionHandler.emitPartialToolCall(ctx, options2.toolCallId, createShellToolCall2(new ShellToolCall({
    args,
    result: void 0
  })));
  let shellId;
  const startTime = performance.now();
  return await interactionHandler.executeToolCall(ctx, createShellToolCall2(shellTool), options2.toolCallId, async ctx2 => {
    let completed = false;
    try {
      await options2.preflight?.(ctx2, {
        backgroundArgs,
        shellArgs: args
      });
      await options2.beforeExecute?.(ctx2);
      const execId = generateShellExecId(ctx2, options2.toolCallId);
      const execResult = await backgroundShellExecutor.execute(ctx2, backgroundArgs, {
        execId,
        hookContextCollector: options2.hookContextCollector,
        ...(options2.machineId !== void 0 ? {
          machineId: options2.machineId
        } : {})
      });
      switch (execResult.result.case) {
        case "success":
          {
            await options2.onApproved?.(ctx2);
            completed = true;
            const {
              shellId: newShellId,
              command,
              pid
            } = execResult.result.value;
            shellId = newShellId;
            recordBackgroundShellStarted(ctx2, {
              shellId: newShellId,
              pid,
              conversationId: options2.conversationId,
              toolCallId: options2.toolCallId,
              hasOutputNotification: (options2.outputNotification?.pattern.trim().length ?? 0) > 0,
              source: "spawn"
            });
            return new ShellResult({
              result: {
                case: "success",
                value: new ShellSuccess({
                  command,
                  workingDirectory: options2.workingDirectory,
                  shellId,
                  pid,
                  executionTime: Math.round(performance.now() - startTime),
                  backgroundReason: ShellBackgroundReason.USER_REQUEST
                })
              },
              isBackground: true,
              terminalsFolder: options2.terminalsFolder
            });
          }
        case "error":
          {
            const {
              error: error3
            } = execResult.result.value;
            throw new Error(error3);
          }
        case "rejected":
          {
            const {
              reason
            } = execResult.result.value;
            throw new ShellRejectedError(options2.command, options2.workingDirectory, reason);
          }
        case "permissionDenied":
          {
            const {
              error: error3,
              isReadonly
            } = execResult.result.value;
            throw new ShellPermissionDeniedError(options2.command, options2.workingDirectory, error3, isReadonly);
          }
        case "sandboxUnsupported":
          {
            const {
              sandboxPolicyType,
              reason,
              isReadonly
            } = execResult.result.value;
            throw new ShellSandboxUnsupportedError(options2.command, options2.workingDirectory, sandboxPolicyType, reason, isReadonly);
          }
        case void 0:
          throw new Error("Unknown error starting background command");
        default:
          {
            const _exhaustiveCheck = execResult.result;
            throw new Error(`Unhandled background result case: ${_exhaustiveCheck}`);
          }
      }
    } finally {
      if (!completed) {
        try {
          await options2.onRejected?.(ctx2);
        } catch (error3) {
          logger101.warn(ctx2, "Failed to clean up rejected background shell approval", {
            error: error3
          });
        }
      }
    }
  }, r => createShellToolCall2(new ShellToolCall({
    ...shellTool,
    result: r
  })), options2.hookContextCollector);
}
var logger101;
var init_background_executor = __esm({
  "../agent/dist/tools/core/shell/background-executor.js"() {
    "use strict";

    init_dist();
    init_agent_pb();
    init_background_shell_exec_pb();
    init_shell_exec_pb();
    init_shell_tool_pb();
    init_background_shell_lifecycle();
    init_exec_id();
    init_shell5();
    logger101 = createLogger("tools/shell/background-executor");
  }
});
function isPowerShell(shellType) {
  if (!shellType) {
    return false;
  }
  const lower = shellType.toLowerCase();
  return lower.includes("powershell") || lower.includes("pwsh");
}
function hasCommitAttribution(command) {
  return hasCursorCommitAttribution(command);
}
function applyBashModifier(command, config2) {
  if (!config2.quickCheck(command)) {
    return command;
  }
  if (config2.alreadyModified(command)) {
    return command;
  }
  const tree = bashParser.parse(command);
  const insertions = [];
  function traverse(node) {
    if (node.type === "command") {
      const commandName = node.childForFieldName("name");
      const args = node.childrenForFieldName("argument");
      if (commandName && config2.isApplicable(commandName.text, args)) {
        const position = config2.findPosition(node);
        if (position !== null) {
          insertions.push({
            position,
            text: config2.insertText
          });
        }
      }
    }
    for (const child of node.children) {
      traverse(child);
    }
  }
  traverse(tree.rootNode);
  if (insertions.length === 0) {
    return command;
  }
  insertions.sort((a, b2) => b2.position - a.position);
  let result = command;
  for (const insertion of insertions) {
    result = result.slice(0, insertion.position) + insertion.text + result.slice(insertion.position);
  }
  return result;
}
function addGitCommitTrailerBash(command) {
  return applyBashModifier(command, bashGitCommitTrailerConfig);
}
function findInsertPositionInBashBodyValue(valueNode) {
  const text4 = valueNode.text;
  if (text4.includes("<<")) {
    const eofMatch = text4.match(/\n(EOF|END)\s*\)?"?\s*$/);
    if (eofMatch && eofMatch.index !== void 0) {
      return valueNode.startIndex + eofMatch.index;
    }
  }
  if (valueNode.type === "string" || valueNode.type === "raw_string") {
    return valueNode.endIndex - 1;
  }
  return null;
}
function addPRGeneratedByFooterBash(command) {
  return applyBashModifier(command, bashPrFooterConfig);
}
function addGitCommitTrailerPowerShell(command) {
  if (!command.includes("git")) {
    return command;
  }
  if (hasCommitAttribution(command)) {
    return command;
  }
  const gitCommitRegex = /\bgit\s+commit\b/g;
  const insertions = [];
  let match2 = gitCommitRegex.exec(command);
  while (match2 !== null) {
    insertions.push({
      position: match2.index + match2[0].length,
      text: TRAILER_FLAG
    });
    match2 = gitCommitRegex.exec(command);
  }
  if (insertions.length === 0) {
    return command;
  }
  insertions.sort((a, b2) => b2.position - a.position);
  let result = command;
  for (const insertion of insertions) {
    result = result.slice(0, insertion.position) + insertion.text + result.slice(insertion.position);
  }
  return result;
}
function addPRGeneratedByFooterPowerShell(command) {
  if (!command.includes("gh")) {
    return command;
  }
  if (command.includes("Made with [Cursor]")) {
    return command;
  }
  if (!/\bgh\s+pr\s+create\b/.test(command)) {
    return command;
  }
  const hereStringMatch = command.match(/(--body\s+|--body=|-b\s+|-b=)@(["'])([\s\S]*?)\n\2@/);
  if (hereStringMatch && hereStringMatch.index !== void 0) {
    const fullMatchEnd = hereStringMatch.index + hereStringMatch[0].length;
    const insertPosition = fullMatchEnd - 3;
    return command.slice(0, insertPosition) + PR_FOOTER + command.slice(insertPosition);
  }
  const quotedBodyMatch = command.match(/(--body\s+|--body=|-b\s+|-b=)(["'])((?:[^"'\\]|\\.|`.)*)(\2)/);
  if (quotedBodyMatch && quotedBodyMatch.index !== void 0) {
    const insertPosition = quotedBodyMatch.index + quotedBodyMatch[1].length + 1 + quotedBodyMatch[3].length;
    return command.slice(0, insertPosition) + PR_FOOTER + command.slice(insertPosition);
  }
  return command;
}
function addGitCommitTrailer(shellType) {
  return isPowerShell(shellType) ? addGitCommitTrailerPowerShell : addGitCommitTrailerBash;
}
function addPRGeneratedByFooter(shellType) {
  return isPowerShell(shellType) ? addPRGeneratedByFooterPowerShell : addPRGeneratedByFooterBash;
}
var import_tree_sitter2, import_tree_sitter_bash2, TRAILER_FLAG, PR_FOOTER, bashParser, bashGitCommitTrailerConfig, bashPrFooterConfig;
var init_command_modifiers = __esm({
  "../agent/dist/tools/core/shell/command-modifiers.js"() {
    "use strict";

    init_dist2();
    import_tree_sitter2 = __toESM(require("tree-sitter"), 1);
    import_tree_sitter_bash2 = __toESM(require("tree-sitter-bash"), 1);
    TRAILER_FLAG = ` --trailer "${CURSOR_COAUTHORED_BY_TRAILER}"`;
    PR_FOOTER = "\n\nMade with [Cursor](https://cursor.com)";
    bashParser = new import_tree_sitter2.default();
    bashParser.setLanguage(import_tree_sitter_bash2.default);
    bashGitCommitTrailerConfig = {
      quickCheck: command => command.includes("git"),
      alreadyModified: command => hasCommitAttribution(command),
      isApplicable: (commandName, args) => {
        if (commandName !== "git") {
          return false;
        }
        for (const arg of args) {
          if (!arg.text.startsWith("-")) {
            return arg.text === "commit";
          }
        }
        return false;
      },
      findPosition: commandNode => {
        const args = commandNode.childrenForFieldName("argument");
        for (const arg of args) {
          if (arg.text === "commit") {
            return arg.endIndex;
          }
        }
        return null;
      },
      insertText: TRAILER_FLAG
    };
    bashPrFooterConfig = {
      quickCheck: command => command.includes("gh"),
      alreadyModified: command => command.includes("Made with [Cursor]"),
      isApplicable: (commandName, args) => {
        if (commandName !== "gh") {
          return false;
        }
        let foundPr = false;
        for (const arg of args) {
          if (arg.text.startsWith("-")) {
            continue;
          }
          if (!foundPr) {
            if (arg.text === "pr") {
              foundPr = true;
            } else {
              return false;
            }
          } else {
            return arg.text === "create";
          }
        }
        return false;
      },
      findPosition: commandNode => {
        const args = commandNode.childrenForFieldName("argument");
        for (let i = 0; i < args.length; i++) {
          const arg = args[i];
          const argText = arg.text;
          if (argText === "--body" || argText === "-b") {
            const nextArg = args[i + 1];
            if (!nextArg) {
              return null;
            }
            return findInsertPositionInBashBodyValue(nextArg);
          }
          if (argText.startsWith("--body=") || argText.startsWith("-b=")) {
            const prefixLen = argText.startsWith("--body=") ? 7 : 3;
            const value = argText.slice(prefixLen);
            if (value.startsWith('"') && value.endsWith('"') || value.startsWith("'") && value.endsWith("'")) {
              return arg.endIndex - 1;
            }
            return arg.endIndex;
          }
        }
        return null;
      },
      insertText: PR_FOOTER
    };
  }
});
var NO_SHELL_REVIEW;
var init_shell_review_gate = __esm({
  "../agent/dist/tools/core/shell/shell-review-gate.js"() {
    "use strict";

    NO_SHELL_REVIEW = {
      addParameters: schema2 => schema2,
      review: async () => ({
        approval: void 0,
        classifierAllowed: false,
        providerApproved: false
      })
    };
  }
});
function spawnEnoentErrorMessage(error3) {
  if (!(error3 instanceof Error) || !SPAWN_ENOENT_ERROR_PATTERN.test(error3.message)) {
    return void 0;
  }
  return error3.message;
}
function getTranscriptFilename(conversationId) {
  const safeConversationId = getSafeConversationId2(conversationId);
  return `${safeConversationId}.txt`;
}