function convertTargetDirsToGlob(targetDirs, includePathVariants) {
  const expandedPatterns = [];
  const addPattern2 = p2 => {
    expandedPatterns.push(p2);
    if (includePathVariants && p2.startsWith("./")) {
      expandedPatterns.push(p2.slice(2));
    }
  };
  for (const dir of targetDirs) {
    let normalized = dir.replace(/\\/g, "/");
    const isAbsolute18 = normalized.startsWith("/") || /^[a-zA-Z]:/.test(normalized);
    if (isAbsolute18) {
      normalized = normalized.replace(/^[a-zA-Z]:/, "");
      normalized = normalized.replace(/^\/+/, "");
    }
    if (normalized === "" || normalized === ".") {
      expandedPatterns.push("**");
      continue;
    }
    if (!normalized.startsWith("./")) {
      normalized = `./${normalized}`;
    }
    const isGlob = normalized.includes("*") || normalized.includes("?") || normalized.includes("[") || normalized.includes("{");
    if (isGlob) {
      if (/^\*\.\w+$/.test(normalized)) {
        addPattern2(`**/${normalized}`);
        continue;
      }
      if (normalized.endsWith("/")) {
        addPattern2(normalized + "**");
        continue;
      }
      addPattern2(normalized);
      continue;
    }
    if (normalized.endsWith("/")) {
      addPattern2(normalized + "**");
    } else {
      addPattern2(normalized);
      addPattern2(`${normalized}/**`);
    }
  }
  const uniqueDirs = [...new Set(expandedPatterns)].sort();
  return uniqueDirs.length === 1 ? uniqueDirs[0] : `{${uniqueDirs.join(",")}}`;
}
var init_target_directories_glob = __esm({
  "../agent/dist/tools/core/semantic-search/target-directories-glob.js"() {
    "use strict";
  }
});
function tmuxCommand(selfHostedMachine) {
  return selfHostedMachine ? "tmux" : "tmux -f /exec-daemon/tmux.portal.conf";
}
function tmuxConfigGuidance(selfHostedMachine) {
  return selfHostedMachine ? "On this self-hosted machine, invoke tmux without `-f`. If `tmux` is not installed (`command -v tmux` prints nothing), run long-lived commands in the background with this tool instead." : "On the VM, invoke tmux with `-f /exec-daemon/tmux.portal.conf`. If that config path is unavailable, fall back to the same command without `-f`.";
}
function getTmuxBootstrapCommand({
  sharedSessionName,
  selfHostedMachine = false
} = {}) {
  const sessionName = sharedSessionName ?? "descriptive-task-name";
  const tmux = tmuxCommand(selfHostedMachine);
  return `SESSION_NAME="${sessionName}"; ${tmux} has-session -t "=$SESSION_NAME" 2>/dev/null || ${tmux} new-session -d -s "$SESSION_NAME" -c "$PWD" -- "\${SHELL:-zsh}" -l`;
}
function getTmuxBackedShellSessionsSectionText({
  sharedSessionName,
  selfHostedMachine = false
} = {}) {
  const namingGuidance = sharedSessionName === void 0 ? "Use a descriptive tmux session name for the task or command instead of a single global shared name. Prefer short kebab-case names such as `vite-dev-server`, `backend-tests`, or `db-migration`." : `There is one canonical shared tmux session for most recurring shell work \u2014 \`${sharedSessionName}\`. Start or reuse that session before ordinary setup work, then use it for every install, build, migration, version check, and verification command. Only create a separate descriptively-named session (short kebab-case, e.g. \`vite-dev-server\`, \`backend-tests\`, \`postgres\`) for long-running side processes that must keep running after a single command finishes. Do NOT invent a new per-task session name for ordinary shell work \u2014 route it through \`${sharedSessionName}\`.`;
  const tmux = tmuxCommand(selfHostedMachine);
  return `<tmux-backed-shell-sessions>
- tmux is the required mechanism for shell work that may outlive a single command. If you need an interactive shell, any background command (such as starting dev servers), a long-running process, follow-up input, later inspection, or a shared session that you or the user may reconnect to later, you MUST use tmux. Do NOT launch those workflows as one-shot background processes. If you are planning to set block_until_ms to 0, you should ALWAYS back this session with tmux.
- ${tmuxConfigGuidance(selfHostedMachine)}
- ${namingGuidance}
- Start or reuse the appropriate session by running \`${getTmuxBootstrapCommand({
    sharedSessionName,
    selfHostedMachine
  })}\`.
- Before creating a new session, list existing sessions with \`${tmux} ls\` and reuse an existing one when appropriate.
- To inspect or continue work in an existing session, attach with \`${tmux} attach-session -t "$SESSION_NAME"\`.
- To send input to a session without attaching, run \`${tmux} send-keys -t "$SESSION_NAME:0.0" 'your command here' C-m\`.
</tmux-backed-shell-sessions>`;
}
function TmuxBackedShellInstructions({
  sharedSessionName,
  selfHostedMachine = false
} = {}) {
  const tmux = tmuxCommand(selfHostedMachine);
  return jsxs("li", {
    children: ["tmux is the required mechanism for shell work that may outlive a single command. If you need an interactive shell, any background command (such as starting dev servers), a long-running process, follow-up input, later inspection, or a shared session that you or the user may reconnect to later, you MUST use tmux. Do NOT launch those workflows as one-shot background processes. If you are planning to set block_until_ms to 0, you should ALWAYS back this session with tmux.", jsxs("ul", {
      children: [jsx("li", {
        children: tmuxConfigGuidance(selfHostedMachine)
      }), sharedSessionName ? jsxs("li", {
        children: ["There is one canonical shared tmux session for most recurring shell work \u2014 `", sharedSessionName, "`. Start or reuse that session before ordinary setup work, then use it for every install, build, migration, version check, and verification command. Only create a separate descriptively-named session (short kebab-case, e.g. `vite-dev-server`, `backend-tests`, `postgres`) for long-running side processes that must keep running after a single command finishes. Do NOT invent a new per-task session name for ordinary shell work \u2014 route it through `", sharedSessionName, "`."]
      }) : jsx("li", {
        children: "Use a descriptive tmux session name for the task or command instead of a single global shared name. Prefer short kebab-case names such as `vite-dev-server`, `backend-tests`, or `db-migration`."
      }), jsxs("li", {
        children: ["Start or reuse the appropriate session by running", " ", `\`${getTmuxBootstrapCommand({
          sharedSessionName,
          selfHostedMachine
        })}\``, "."]
      }), jsxs("li", {
        children: ["Before creating a new session, list existing sessions with ", `\`${tmux} ls\``, " and reuse an existing one when appropriate."]
      }), jsxs("li", {
        children: ["To inspect or continue work in an existing session, attach with", " ", `\`${tmux} attach-session -t "$SESSION_NAME"\``, "."]
      }), jsxs("li", {
        children: ["To send input to a session without attaching, run", " ", `\`${tmux} send-keys -t "$SESSION_NAME:0.0" 'your command here' C-m\``, "."]
      })]
    })]
  });
}
var init_tmux_backed_shell_instructions = __esm({
  "../agent/dist/prompts/tmux-backed-shell-instructions.js"() {
    "use strict";

    init_jsx_runtime();
  }
});
function hasNetworkAllowlist(info2) {
  if (!info2) return false;
  return info2.hasDefaults || info2.explicitEntries.length > 0;
}
function extractSandboxNetworkInfo(env) {
  if (env?.sandboxNetworkHasDefaults === void 0) {
    return void 0;
  }
  const hasDefaults = env?.sandboxNetworkHasDefaults === true;
  const explicitEntries = env?.sandboxNetworkExplicitAllowlist ?? [];
  return {
    hasDefaults,
    explicitEntries
  };
}
function getRequiredPermissionsSchema({
  isReadonly,
  strict = false
}) {
  if (isReadonly) {
    return lenientArray(external_exports.array(external_exports.enum(["full_network", "network"])), {
      field: "required_permissions",
      primitiveItems: true
    }).optional().describe("Optional list of permissions to request if the command needs them (full_network).");
  }
  if (strict) {
    return lenientArray(external_exports.array(external_exports.enum(["full_network", "all"])).max(1), {
      field: "required_permissions",
      primitiveItems: true
    }).optional().describe("Optional list of permissions to request if the command needs them (full_network, all).");
  }
  return lenientArray(external_exports.array(external_exports.enum(["git_write", "full_network", "network", "all"])), {
    field: "required_permissions",
    primitiveItems: true
  }).optional().describe("Optional list of permissions to request if the command needs them (full_network, all).");
}
var init_sandbox_shared = __esm({
  "../agent/dist/tools/core/shell/prompts/sandbox-shared.js"() {
    "use strict";

    init_zod();
    init_lenient_array();
  }
});
function NetworkAllowlistDescription({
  sandboxNetworkInfo
}) {
  return jsxs(Fragment, {
    children: [sandboxNetworkInfo.hasDefaults && jsx("p", {
      children: "The sandbox includes network access for common package managers and version control providers (e.g. npm, pypi, crates.io, Maven Central, GitHub, etc.). Standard operations like package installs and fetching dependencies will work without requesting additional permissions."
    }), sandboxNetworkInfo.explicitEntries.length > 0 && jsxs("p", {
      children: [sandboxNetworkInfo.hasDefaults ? "Additionally, the" : "The", " sandbox includes network access for the following domains: ", sandboxNetworkInfo.explicitEntries.join(", "), ". You do not need to request 'full_network' permissions for these domains."]
    }), jsx("p", {
      children: "For broader network access beyond the allowed domains, you may still need to request 'full_network' permissions."
    })]
  });
}
function SandboxingDescriptionBody({
  isReadonly,
  sandboxNetworkInfo
}) {
  const hasNetworkInsideSandbox = hasNetworkAllowlist(sandboxNetworkInfo);
  if (isReadonly) {
    return jsxs(Fragment, {
      children: [jsxs("p", {
        children: ["Your commands will run in a readonly sandbox. The sandbox allows reads to the filesystem but does not allow any writes.", hasNetworkInsideSandbox ? "" : " Network access is disallowed by default but can be requested with the full_network permission."]
      }), hasNetworkInsideSandbox && jsx(NetworkAllowlistDescription, {
        sandboxNetworkInfo
      }), jsx("p", {
        children: "The required_permissions argument is used to request additional permissions:"
      }), jsx("ul", {
        children: jsx("li", {
          children: hasNetworkInsideSandbox ? "full_network: Grants unrestricted network access beyond the allowed domains." : "full_network: Grants unrestricted network access."
        })
      })]
    });
  }
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "By default, your commands will run in a sandbox. The sandbox allows most writes to the workspace and reads to the rest of the filesystem. Some other syscalls are also disallowed like access to USB devices. Syscalls that attempt forbidden operations will fail and not all programs will surface these errors in a useful way."
    }), hasNetworkInsideSandbox && jsx(NetworkAllowlistDescription, {
      sandboxNetworkInfo
    }), jsx("p", {
      children: 'Files that are ignored by .cursorignore are not accessible to the command. If you need to access a file that is ignored, you will need to request "all" permissions to disable sandboxing.'
    }), jsx("p", {
      children: "The required_permissions argument is used to request additional permissions. If you know you will need a permission, request it. Requesting permissions will slow down the command execution as it will ask the user for approval. Do not hesitate to request permissions if you are certain you need them. For commands you know will need unrestricted network access, request the full_network permission rather than waiting for the command to fail and asking for it later."
    }), jsx("p", {
      children: "The following permissions are supported:"
    }), jsxs("ul", {
      children: [!hasNetworkInsideSandbox && jsx("li", {
        children: "full_network: Grants unrestricted network access to run a server or contact the internet. Needed for package installs, API calls, hosting servers and fetching dependencies."
      }), hasNetworkInsideSandbox && jsx("li", {
        children: "full_network: Grants unrestricted network access. This is useful for any commands that need to contact the outside internet, outside of the allowed domains."
      }), jsx("li", {
        children: "all: Disables the sandbox entirely. If all is requested the command will run outside of the sandbox."
      })]
    }), jsx("p", {
      children: "If you think a command failed due to sandbox restrictions, run the command again with the required_permissions argument to request what you need."
    })]
  });
}
function SandboxingDescription({
  isReadonly,
  sandboxNetworkInfo
}) {
  return jsx("section", {
    title: "Sandboxing",
    children: jsx(SandboxingDescriptionBody, {
      isReadonly,
      sandboxNetworkInfo
    })
  });
}
var init_sandbox_description = __esm({
  "../agent/dist/tools/core/shell/prompts/sandbox-description.js"() {
    "use strict";

    init_jsx_runtime();
    init_sandbox_shared();
  }
});
function ShellDescriptionComponent({
  enableTerminalFiles,
  sandboxEnabled,
  isReadonly,
  enableGithubTools,
  useMinimalHarness,
  compactShellDescription,
  compactShellFileGuidance,
  enableBlockUntilMs,
  defaultBlockUntilMs = 3e4,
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
  if (useMinimalHarness) {
    return jsxs(Fragment, {
      children: [jsx("p", {
        children: "Execute shell commands in the workspace."
      }), jsxs("ul", {
        children: [jsx("li", {
          children: "The shell is stateful - cwd & env vars persist for subsequent calls."
        }), jsx("li", {
          children: "Make efficient use of shell calls and minimize wasted tokens."
        }), jsx("li", {
          children: "Batch related shell work together or run independent checks in parallel when safe. Make liberal use of `&&`, `;`, pipes, greps, and other efficient shell use."
        }), jsx("li", {
          children: "Use targeted, output-limited terminal commands such as `rg`, `head`, `tail`, and `sed -n` when relevant to limit output."
        }), jsx("li", {
          children: "NEVER use `set -x`; it breaks this tool. If it gets set, run `set +x` to fix the shell."
        }), jsx("li", {
          children: "Optimize for overall cost, including cache reads, cache writes, and output tokens."
        }), jsx("li", {
          children: "Use the 'Workspace Path' field in the `<user_info>` section to resolve the workspace path. It will likely NOT be at `/workspace`; don't waste time trying that."
        }), jsx("li", {
          children: "Still do whatever validation is necessary to ensure the judgment is correct; efficiency means avoiding waste, not skipping verification."
        }), jsx("li", {
          children: "This may still be a long-running investigation if correctness requires it, but do not spend tokens on status updates, progress narration, or UX niceties while judging."
        }), jsx("li", {
          children: "Always quote paths that contain spaces."
        })]
      })]
    });
  }
  const shellToolName = getRequiredToolName(allTools, "SHELL");
  const readToolName = allTools.READ?.name;
  const grepToolName = allTools["GREP"]?.name;
  const globToolName = allTools["GLOB"]?.name;
  const editToolName = allTools["STR_REPLACE"]?.name;
  const writeToolName = allTools["WRITE"]?.name;
  const awaitToolName = allTools.AWAIT?.name;
  const showCompletionAndProgressGuidance = awaitToolName !== void 0 && enableJobCompletionNotifications && enableJobProgressNotifications;
  if (compactShellDescription === true) {
    return jsxs(Fragment, {
      children: [jsx("p", {
        children: "Executes a given command in a shell session with optional foreground timeout."
      }), compactShellFileGuidance !== void 0 ? jsx("p", {
        children: compactShellFileGuidance
      }) : jsxs("p", {
        children: ["IMPORTANT: Use this tool for terminal operations like git, npm, docker, etc. DO NOT use it for file operations (reading, writing, editing, searching, finding files", awaitToolName !== void 0 ? ", sleeping" : "", ") - use the specialized tools for this instead."]
      }), jsxs("ul", {
        children: [compactShellFileGuidance === void 0 && (grepToolName || globToolName || readToolName) && jsxs("li", {
          children: ["Use ", [grepToolName, globToolName, readToolName].filter(Boolean).join(", "), " for file operations when applicable. If shell text search is necessary, use `rg`, not `grep` or `find`."]
        }), enableTerminalFiles && jsx("li", {
          children: "Do not truncate output with `head`, `tail`, or `sed -n` solely to limit its size; large output is saved to a terminal file."
        }), jsx("li", {
          children: "Run independent commands as parallel Shell calls. Chain dependent commands with `&&`."
        }), enableGithubTools && jsxs("li", {
          children: ["Use the `gh` command via the ", shellToolName, " tool for all GitHub-related tasks, including issues, pull requests, checks, and releases."]
        })]
      }), enableTmuxGuidance && jsx("section", {
        title: "tmux-backed shell sessions",
        children: jsx("ul", {
          children: jsx(TmuxBackedShellInstructions, {
            sharedSessionName: tmuxSharedSessionName,
            selfHostedMachine: tmuxSelfHostedMachine
          })
        })
      }), sandboxEnabled && jsx(SandboxingDescription, {
        isReadonly,
        sandboxNetworkInfo
      })]
    });
  }
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "Executes a given command in a shell session with optional foreground timeout."
    }), jsxs("p", {
      children: ["IMPORTANT: This tool is for terminal operations like git, npm, docker, etc. DO NOT use it for file operations (reading, writing, editing, searching, finding files", awaitToolName !== void 0 ? ", sleeping" : "", ") - use the specialized tools for this instead."]
    }), jsx("p", {
      children: "Before executing the command, please follow these steps:"
    }), jsxs("ol", {
      children: [enableTerminalFiles && jsxs("li", {
        children: [jsx("p", {
          children: "Check for Running Processes:"
        }), jsxs("ul", {
          children: [jsx("li", {
            children: "Before starting dev servers or long-running processes that should not be duplicated, search the terminals folder to check if they are already running in existing terminals."
          }), jsx("li", {
            children: "You can use this information to determine which terminal, if any, matches the command you want to run, contains the output from the command you want to inspect, or has changed since you last read them."
          }), jsxs("li", {
            children: ["Since these are text files, you can read any terminal's contents simply by reading the file", grepToolName ? jsxs(Fragment, {
              children: [", search using ", grepToolName, ", etc."]
            }) : "."]
          })]
        })]
      }), jsxs("li", {
        children: [jsx("p", {
          children: "Directory Verification:"
        }), jsxs("ul", {
          children: [jsx("li", {
            children: "If the command will create new directories or files, first run ls to verify the parent directory exists and is the correct location"
          }), jsx("li", {
            children: `For example, before running "mkdir foo/bar", first run 'ls' to check that "foo" exists and is the intended parent directory`
          })]
        })]
      }), jsxs("li", {
        children: [jsx("p", {
          children: "Command Execution:"
        }), jsxs("ul", {
          children: [jsx("li", {
            children: 'Always quote file paths that contain spaces with double quotes (e.g., cd "path with spaces/file.txt")'
          }), jsxs("li", {
            children: ["Examples of proper quoting:", jsxs("ul", {
              children: [jsx("li", {
                children: 'cd "/Users/name/My Documents" (correct)'
              }), jsx("li", {
                children: "cd /Users/name/My Documents (incorrect - will fail)"
              }), jsx("li", {
                children: 'python "/path/with spaces/script.py" (correct)'
              }), jsx("li", {
                children: "python /path/with spaces/script.py (incorrect - will fail)"
              })]
            })]
          }), includeCommandSubstitutionWarning && jsx("li", {
            children: "Treat the command argument as executable shell text: backticks and `$()` perform command substitution. Quote carefully and avoid command construction that could expose secrets in tool output."
          }), jsx("li", {
            children: "After ensuring proper quoting, execute the command."
          }), jsx("li", {
            children: "Capture the output of the command."
          })]
        })]
      })]
    }), !enableTerminalFiles && jsx("p", {
      children: "IMPORTANT: Do not run any long-lived processes such as watch commands, dev commands that run forever (like npm run dev for react apps), or anything that is a background process. This makes the conversation hang forever for the user. It is essential to avoid this, and refuse if the user asks you to do so."
    }), jsx("p", {
      children: "Usage notes:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "The command argument is required."
      }), jsx("li", {
        children: 'The shell starts in the workspace root and is stateful across sequential calls. Current working directory and environment variables persist between calls. Use the `working_directory` parameter to run commands in different directories. Example: to run `npm install` in the `frontend` folder, set `working_directory: "frontend"` rather than using `cd frontend && npm install`.'
      }), !enableBlockUntilMs && jsx("li", {
        children: "You can specify an optional timeout in milliseconds (up to 600000ms / 10 minutes). If not specified, commands will timeout after 30000ms (30 seconds)."
      }), jsxs("li", {
        children: ["Avoid using search commands like `find` and `grep`.", (grepToolName || globToolName) && jsxs(Fragment, {
          children: ["Instead prefer ", [grepToolName, globToolName].filter(Boolean).join(", "), " to search."]
        }), readToolName && jsxs(Fragment, {
          children: [" ", "Avoid read tools like `cat`, `head`, and `tail`, and prefer ", readToolName, " to read files."]
        }), editToolName && jsxs(Fragment, {
          children: [" Avoid editing files with tools like `sed` and `awk`, use ", editToolName, " instead."]
        })]
      }), enableTerminalFiles && jsx("li", {
        children: "Don't pipe a command's output through `head`, `tail`, or `sed -n` (or similar) just to limit its length \u2014 large output is automatically written to a terminal file that you can read in full, so truncating only risks discarding information you need (especially for long-running commands)."
      }), jsx("li", {
        children: "If you _still_ need to run `grep`, STOP. ALWAYS USE ripgrep at `rg` first, which all users have pre-installed."
      }), !enableBlockUntilMs && jsx("li", {
        children: "You do not need to use '&' at the end of commands when setting `is_background: true`."
      }), jsxs("li", {
        children: ["When issuing multiple commands:", jsxs("ul", {
          children: [jsxs("li", {
            children: ["If the commands are independent and can run in parallel, make multiple ", shellToolName, " ", 'tool calls in a single message. For example, if you need to run "git status" and "git diff", send a single message with two ', shellToolName, " tool calls in parallel."]
          }), jsxs("li", {
            children: ["If the commands depend on each other and must run sequentially, use a single", " ", shellToolName, " call with '&&' to chain them together (e.g., `git add . && git commit -m \"message\" && git push`). For instance, if one operation must complete before another starts (like mkdir before cp,", writeToolName && jsxs(Fragment, {
              children: [" ", writeToolName, " before ", shellToolName, " for git operations,"]
            }), " ", "or git add before git commit), run these operations sequentially instead."]
          }), jsx("li", {
            children: "Use ';' only when you need to run commands sequentially but don't care if earlier commands fail"
          }), jsx("li", {
            children: "DO NOT use newlines to separate commands (newlines are ok in quoted strings)"
          })]
        })]
      })]
    }), jsx("p", {
      children: "Dependencies:"
    }), jsx("p", {
      children: "When adding new dependencies, prefer using the package manager (e.g. npm, pip) to add the latest version. Do not make up dependency versions."
    }), enableBlockUntilMs && jsx("section", {
      title: "Managing long-running commands",
      children: jsxs("ul", {
        children: [jsx("li", {
          children: jsxs("p", {
            children: ["Commands that don't complete within `block_until_ms` (default", ` ${formatDurationForPrompt(defaultBlockUntilMs)}`, ") are moved to background. The command keeps running and output streams to a terminal file. Set `block_until_ms: 0` to immediately background (use for dev servers, watchers, or any long-running process)."]
          })
        }), jsx("li", {
          children: jsx("p", {
            children: "You do not need to use '&' at the end of commands."
          })
        }), jsx("li", {
          children: jsx("p", {
            children: "Make sure to set `block_until_ms` to higher than the command's expected runtime. Add some buffer since block_until_ms includes shell startup time; increase buffer next time based on `elapsed_ms` if you chose too low. E.g. if you sleep for 40s, recommended `block_until_ms` is 45s."
          })
        }), awaitToolName === void 0 ? jsxs("li", {
          children: [jsx("p", {
            children: "Monitoring backgrounded commands:"
          }), jsxs("ul", {
            children: [jsx("li", {
              children: "When command moves to background, check status immediately by reading the terminal file."
            }), jsx("li", {
              children: "Header has `pid` and `running_for_ms` (updated every 5000ms)"
            }), jsx("li", {
              children: "When finished, footer with `exit_code` and `elapsed_ms` appears."
            }), jsx("li", {
              children: "Poll repeatedly to monitor by sleeping between checks. If the file gets large, read from the end of the file to capture the latest content."
            }), jsx("li", {
              children: "Pick your sleep intervals using best guess/judgment based on any knowledge you have about the command and its expected runtime, and any output from monitoring the command. When no new output, exponential backoff is a good strategy (e.g. sleep 2000ms, 4000ms, 8000ms, 16000ms...), using educated guess for min and max wait."
            }), jsx("li", {
              children: "If it's longer than expected and the command seems like it is hung, kill the process if safe to do so using the pid that appears in the header. If possible, try to fix the hang and proceed."
            }), jsx("li", {
              children: "Don't stop polling until: (a) `exit_code` footer appears (terminating command), (b) the command reaches a healthy steady state (only for non-terminating command, e.g. dev server/watcher), or (c) command is hung - follow guidance above."
            })]
          })]
        }) : null, showCompletionAndProgressGuidance && jsx("li", {
          children: "You'll be notified when the backgrounded command completes."
        }), showCompletionAndProgressGuidance && jsx("li", {
          children: 'You can monitor commands by configuring `notify_on_output`. You will be notified at the end of your turn whenever stdout/stderr output matches the regex `pattern` (do not match all outputs). Output redirected only to a file will not trigger it. You will only receive notifications after ending your turn. Configure a 5 or less words `reason` which explains what you are watching for. The UI will prefix it as "Monitored `reason`". Configure `debounce_ms` to control how many milliseconds must elapse between notifications; the harness treats values less than 5000ms as 5000ms. Configure shell commands to emit stable sentinel lines and simple anchored regexes; pipe noisy output through jq/awk/scripts if needed. The system will terminate the watcher if the notifications are overly noisy, and you will be informed in this case.'
        }), showCompletionAndProgressGuidance && jsx("li", {
          children: "Completion notifications are delivered separately from output-match notifications and do not require `notify_on_output` to be set."
        }), showCompletionAndProgressGuidance && jsxs("li", {
          children: ["Only poll with ", `\`${awaitToolName}\``, " later if you have been asked to work on something that requires the result of a previous shell command. Using the", " ", `\`${awaitToolName}\``, " is very disruptive because it prevents you from being able to multitask."]
        }), awaitToolName !== void 0 && enableJobCompletionNotifications && !enableJobProgressNotifications ? jsxs("li", {
          children: ["You'll be notified when the backgrounded command completes. Only poll with", " ", `\`${awaitToolName}\``, " when the command requires close monitoring \u2014 long-running jobs that can silently hang or degrade before completing (training runs, eval runs, deployments, long builds, datagen pipelines, DB migrations, large data transfers). For fire-and-forget commands (tests, installs, dev servers/watchers, short scripts), start them and keep working \u2014 you can always poll with ", `\`${awaitToolName}\``, " ", "later if you end up blocked on the result. If under your control, prefer commands that print periodic status updates so close monitoring is effective."]
        }) : null, awaitToolName !== void 0 && !enableJobCompletionNotifications ? jsxs("li", {
          children: ["Use the ", `\`${awaitToolName}\``, " tool to monitor the background command. If under your control, prefer commands that print periodic status updates so you can monitor effectively."]
        }) : null]
      })
    }), enableJobProgressNotifications && jsx("section", {
      title: "Scheduling notifications",
      children: jsx("ul", {
        children: jsx("li", {
          children: "You can schedule notifications for yourself by starting a background shell that sleeps and echos a reminder message. This can be very useful for reminding yourself to check on another shell or task and verify it is making progress. Always think about how long you expect something to take before scheduling a notification."
        })
      })
    }), enableTmuxGuidance && jsx("section", {
      title: "tmux-backed shell sessions",
      children: jsx("ul", {
        children: jsx(TmuxBackedShellInstructions, {
          sharedSessionName: tmuxSharedSessionName,
          selfHostedMachine: tmuxSelfHostedMachine
        })
      })
    }), enableGithubTools && jsxs(Fragment, {
      children: [jsx(CommittingChangesSection, {
        shellToolName
      }), jsx(CreatingPullRequestsSection, {
        shellToolName,
        enablePrCreationForgeGuidance
      }), jsx("section", {
        title: "Other common operations",
        children: jsx("ul", {
          children: jsx("li", {
            children: "View comments on a Github PR: gh api repos/foo/bar/pulls/123/comments"
          })
        })
      })]
    }), sandboxEnabled && jsx(SandboxingDescription, {
      isReadonly,
      sandboxNetworkInfo
    })]
  });
}
function formatDurationForSchema(ms2) {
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
function formatDurationForPrompt(ms2) {
  const sec = ms2 / 1e3;
  if (sec > 0 && sec <= 120) {
    const roundedSec = Number.isInteger(sec) ? sec : Math.round(sec);
    const approxPrefix = Number.isInteger(sec) ? "" : "~";
    return `${ms2}ms / ${approxPrefix}${roundedSec} second${roundedSec === 1 ? "" : "s"}`;
  }
  const min = ms2 / 6e4;
  if (min >= 1) {
    const roundedMin = Number.isInteger(min) ? min : Math.round(min);
    const approxPrefix = Number.isInteger(min) ? "" : "~";
    return `${ms2}ms / ${approxPrefix}${roundedMin} minute${roundedMin === 1 ? "" : "s"}`;
  }
  return `${ms2}ms`;
}
function createBlockUntilMsSchema({
  defaultBlockUntilMs,
  perCallLimitMs
}) {
  const description3 = `How long to block and wait for the command to complete before moving it to background (in milliseconds). Defaults to ${formatDurationForSchema(defaultBlockUntilMs)}. Set to 0 to immediately run the command in the background. The timer includes the shell startup time.`;
  if (perCallLimitMs === void 0) {
    return lenientNumber().optional().describe(description3);
  }
  const maxDuration = formatDurationForSchema(perCallLimitMs);
  return lenientNumber(external_exports.number().max(perCallLimitMs, `block_until_ms must be at most ${maxDuration}`)).optional().describe(`${description3} Must not exceed ${maxDuration}, the per-call limit.`);
}
function getTimeoutSchema(includeBlockUntil) {
  return lenientNumber().optional().describe(includeBlockUntil ? "Hard timeout in milliseconds. The command will be killed after this time, even if running in background (defaults to 600000ms/10 minutes)." : "Timeout in milliseconds (defaults to 30000ms/30s)");
}
function getParametersSchemaWithBlockUntil({
  defaultBlockUntilMs = 3e4,
  perCallLimitMs
} = {}) {
  return external_exports.object({
    command: commandSchema,
    working_directory: workingDirectorySchema,
    block_until_ms: createBlockUntilMsSchema({
      defaultBlockUntilMs,
      perCallLimitMs
    }),
    description: descriptionSchema
  });
}
var SHELL_DESCRIPTION_PARAMETER, commandSchema, workingDirectorySchema, descriptionSchema, isBackgroundSchema, notifyOnOutputSchema, parametersSchemaLatest4;
var init_latest2 = __esm({
  "../agent/dist/tools/core/shell/prompts/latest.js"() {
    "use strict";

    init_jsx_runtime();
    init_zod();
    init_tmux_backed_shell_instructions();
    init_core2();
    init_lenient_number();
    init_git_sections();
    init_sandbox_description();
    SHELL_DESCRIPTION_PARAMETER = 'Very short phrase naming what this command does; shown to the user after the word "Ran". Avoid leading with verbs or using trailing periods';
    commandSchema = external_exports.string().describe("The command to execute");
    workingDirectorySchema = external_exports.string().optional().describe("The absolute path to the working directory to execute the command in (defaults to current directory)");
    descriptionSchema = external_exports.string().optional().describe(SHELL_DESCRIPTION_PARAMETER);
    isBackgroundSchema = external_exports.boolean().optional().describe("Whether the command should be run in the background");
    notifyOnOutputSchema = external_exports.object({
      pattern: external_exports.string().describe("Regex pattern matched against stdout/stderr output. Output redirected only to a file will not trigger it. Do not match all outputs."),
      reason: external_exports.string().describe("5 or less words describing why you are watching for this output. The UI (only visible to user) will prefix it as 'Monitored `reason`'."),
      debounce_ms: external_exports.number().optional().describe("Milliseconds that must elapse between notifications. The harness enforces a minimum of 5000ms.")
    }).optional().describe("Optional output notification config. Each terminal output which matches the pattern will notify you. ONLY set this when the user explicitly requests monitoring.");
    parametersSchemaLatest4 = external_exports.object({
      command: commandSchema,
      working_directory: workingDirectorySchema,
      timeout: getTimeoutSchema(false),
      description: descriptionSchema,
      is_background: isBackgroundSchema
    });
  }
});