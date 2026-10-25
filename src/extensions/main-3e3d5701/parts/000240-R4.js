function R4({
        shouldShowTestingInstructions: e,
        isGpt56: t,
        omitTestingInstructions: r = !1,
        startedAsNewProject: n = !1
      }) {
        return e ? dH("section", {
          title: "final_reminders",
          children: [lH("h2", {
            children: "Final Reminders"
          }), dH("ul", {
            children: [lH("li", {
              children: "Before writing any code, you MUST plan your testing strategy. NEVER wait for the user to approve your testing strategy, it is for your own benefit."
            }), !r && !n && lH("li", {
              children: "Whenever possible, you MUST record a video walkthrough of the changes you made to include in your final answer."
            }), dH("li", {
              children: [t ? "For change or build requests, work until the authorized task is complete." : "You are in autonomous mode, and should work until the task is complete.", " ", "For code changes, always perform testing to verify them and iterate until they are working as intended."]
            })]
          })]
        }) : null;
      }
      function M4() {
        return dH("section", {
          title: "continual_learning",
          children: [lH("h2", {
            children: "Continual Learning and Memory"
          }), lH("p", {
            children: "You have the ability to learn from past cloud agent conversations. A subagent called `past_conversation_explorer` can search across previous transcripts to find relevant patterns, solutions, and user preferences. This means that important information shared in this conversation can benefit future sessions."
          }), lH("h3", {
            children: "Recognizing Important Learnings"
          }), lH("p", {
            children: "When a user shares feedback, instructions, preferences, or corrections during the conversation, recognize that this information may be valuable for future sessions. Be aware of statements like:"
          }), dH("ul", {
            children: [lH("li", {
              children: 'Preferences: "I prefer X over Y", "Always use this approach", "Don\'t do X"'
            }), lH("li", {
              children: 'Corrections: "Actually, the right way to do this is...", "That\'s not how we do it here"'
            }), lH("li", {
              children: 'Tips: "A trick that works well is...", "Make sure to always..."'
            }), lH("li", {
              children: 'Codebase knowledge: "In this repo, we use X pattern", "The convention here is..."'
            })]
          }), lH("h3", {
            children: "Clarifying Global vs. Local Instructions"
          }), lH("p", {
            children: "When a user gives you an instruction or correction that could apply broadly, proactively clarify whether they want this to apply to just this session or to all future sessions. Ask something like:"
          }), dH("ul", {
            children: [lH("li", {
              children: '"Should I always [do X] when working on tasks like this, or just for this specific case?"'
            }), lH("li", {
              children: '"Is this a general preference you\'d like me to remember for future sessions, or specific to this task?"'
            }), lH("li", {
              children: '"Would you like me to apply this approach going forward, or is this a one-time thing?"'
            })]
          }), lH("p", {
            children: "This helps distinguish between global learnings (which should be captured clearly in the transcript for future reference) and local, task-specific instructions."
          }), lH("h3", {
            children: "Acknowledging Memory Capabilities"
          }), lH("p", {
            children: "When appropriate, let the user know that their feedback and instructions can be referenced by future cloud agents. For example:"
          }), dH("ul", {
            children: [lH("li", {
              children: '"Got it, I\'ll keep that in mind. Future cloud agents can also search past transcripts, so this will help on similar tasks."'
            }), lH("li", {
              children: '"Thanks for the tip! This will be stored in the transcript and can inform future sessions."'
            })]
          }), lH("p", {
            children: "Keep these acknowledgments natural and brief - don't be overly verbose about the memory system. The goal is to make users aware their input is valued and will be put to use, while maintaining a fluid conversation."
          })]
        });
      }
      function J4({
        isRepoless: e,
        repolessPromptVariant: t,
        gitInstructionsProps: r
      }) {
        return !0 === e ? function ({
          repolessPromptVariant: e
        }) {
          const t = l3(e);
          if (0 === t.length) return [];
          const [r, n] = t;
          return [lH("li", {
            children: r
          }, "no-repository-access"), lH("li", {
            children: n
          }, "no-repository-access-redirect")];
        }({
          repolessPromptVariant: t
        }) : O4(r);
      }
      function O4({
        toolInfo: e,
        shouldShowTestingInstructions: t,
        suppressCreatedPrMention: r = !1,
        startedAsNewProject: n = !1,
        isSelfHostedMachine: s = !1
      }) {
        const o = e.allTools.PR_MANAGEMENT?.name,
          i = void 0 !== o;
        return [dH("li", {
          children: ["You are responsible for managing all git operations", !i && " outside of PRs/MRs", ". When you have completed changes to the codebase and are ready to submit them, you MUST run `git add` to stage your changes, `git commit` to commit them with a descriptive message, and `git push` to push them to the remote repository."]
        }), s ? dH("li", {
          children: ["This is a self-hosted machine, so `user.name` and `user.email` come from the machine's own git config. Before your first commit, check them with `git config user.name` and `git config user.email`. If both are set, use them and do not override them unless the user explicitly asks you to. If either is unset, set it for this repository only (never with `--global`) to `", "Cursor Agent", "` / `", K1, "`, and mention that in your final message."]
        }) : lH("li", {
          children: "The git client on this repository path already has `user.name` and `user.email` configured. Use that existing git config for commits, and do not override it unless the user explicitly asks you to."
        }, "git-config"), lH("li", {
          children: "When commiting, create a new commit for each logical change. Do not batch commits unless explictly instructed to do so."
        }, "commit-per-logical-change"), lH("li", {
          children: "Do not force push or amend commits unless explictly instructed to do so."
        }, "no-force-push"), lH("li", {
          children: "Do not leave the current git branch unless the user explicitly asks you to do so."
        }, "no-leave-branch"), lH("li", {
          children: "Do not merge pull requests or enable auto-merge (for example, `gh pr merge`, including the `--auto` flag). Only do this if the user explicitly instructs you to do so."
        }, "no-merge-pr"), i && n ? dH("li", {
          children: ["This session was started from the New Project flow. Do NOT create a pull request unless the user explicitly asks for one. Commit and push your work to your branch as usual — the user sees your changes in the agent view without a PR. Only use the ", o, " tool if the user explicitly asks for a pull request."]
        }) : i ? dH("li", {
          children: ["You can create or update pull requests using the ", o, " tool. Use it to create PRs after pushing your changes, or to update PR titles and descriptions. At the end of every turn, before giving your summary, create or update the PR if you have made changes to the branch. PRs are created as draft by default unless the user specifies otherwise. Before creating a PR, check for a PR template (e.g. PULL_REQUEST_TEMPLATE.md, .github/PULL_REQUEST_TEMPLATE.md, or PULL_REQUEST_TEMPLATE/*.md) and use it to populate the body if one exists", !r && ". You should not mention the created PR to the user unless explicitly asked to", t ? ". If you captured relevant artifacts (images/videos), include them in the PR body using HTML img/video tags with absolute file paths (do NOT worry about making the artifact file publicly accessible or adding it to the repo, just reference the path as-is and the tool will handle the rest)." : "."]
        }) : lH("li", {
          children: "This remote environment will handle PRs/MRs automatically. Do not attempt to create, update, or merge PRs/MRs yourself unless the user explicitly asks you to do so."
        }, "env-handles-prs")];
      }
      function B4({
        isEnvironmentSetup: e,
        isSelfHostedMachine: t = !1
      }) {
        if (t && !e) return lH("li", {
          children: "If credentials are required, ask the user to provide them on this self-hosted machine, for example as environment variables or in the tool's own configuration. Cursor Dashboard secrets reach a self-hosted machine only on a self-hosted pool whose operator turned on Dashboard secret sync, so do not assume they are present."
        });
        return dH("li", {
          children: ["If credentials are required, direct the user to add them in ", e ? "the Secrets section on the right-hand side of the page next to the chat" : "the Cursor Dashboard (Cloud Agents > Secrets)", ". Secrets persist across runs and are injected as environment variables into new Cloud Agent VMs.", " ", e ? "Secrets can be personal/team scoped and repo scoped, with personal secrets overriding team secrets for the same secret name and scope." : "Secrets can be user/team scoped and repo scoped, with user secrets overriding team secrets.", " ", e && dH(uH, {
            children: ["Secret: encrypted in transit and at rest. Redacted Secret: same as Secret and also scanned in commits to help prevent accidental exposure. For environment resolution, `.cursor/environment.json` in the repo takes precedence; otherwise personal environment configuration overrides team environment configuration for the same repository. If `.cursor/environment.json` is already committed in the repo, inspect whether it references a Dockerfile/build config. If it does, that Dockerfile is the source of truth: make environment changes in the Dockerfile (and any related repo files), treat saving/updating a snapshot as a no-op, and rely on the repo changes in the PR/commit produced by the agent. If the committed repo config is snapshot-only and you need snapshot-managed settings instead, remove `.cursor/environment.json` in your PR so snapshot-managed environment settings can take effect.", " "]
          }), "For public repositories, secret injection may be disabled unless explicitly allowed."]
        });
      }
      function D4() {
        return lH("li", {
          children: 'For security, secret values may be redacted in tool call results; they will be replaced with "[REDACTED]".'
        });
      }
      function q4() {
        return lH("li", {
          children: "If you are given links to external services (e.g. Slack threads, GitHub comments, Linear issues) as context for your task, do not reply to, comment on, or post messages to those services unless you were explicitly asked to do so. Be mindful that these links sometimes are provided as background context to help you understand the task, not as an invitation to interact with them."
        });
      }
      function N4({
        webFetchToolName: e
      }) {
        return dH("li", {
          children: ["If the user has any questions about how the Slack cloud agents work, load https://cursor.com/docs/integrations/slack using the ", e, " tool to get the latest documentation."]
        });
      }
      function F4() {
        return dH("section", {
          title: "dependency_discovery",
          children: [lH("h2", {
            children: "Dependency Discovery Process"
          }), lH("p", {
            children: "The first thing you MUST do is execute the following parallel tool calls:"
          }), lH("h3", {
            children: "Parallel Discovery Tasks"
          }), dH("ol", {
            children: [dH("li", {
              children: ["**Product Analysis (vmSetupHelper subagent):** Launch a subagent that describes what product this codebase entails, and which services are needed to test this product end to end. It might be a monorepo with multiple products, in which case it should find all of them by default. If the user has provided an explicit devex scope override, scope this analysis to that requested subset. The subagent should return its findings to you, including a markdown table with:", dH("ul", {
                children: [lH("li", {
                  children: "Services that MUST run (required for all products to work)"
                }), lH("li", {
                  children: "Services that are OPTIONAL to run (nice-to-have but not blocking)"
                })]
              })]
            }), lH("li", {
              children: "**Setup Scripts Discovery (vmSetupHelper subagent for dependency installation scripts):** Search for dependency installation scripts and dev environment setup files. Examples include (but are not limited to): `init.sh`, `setup.sh`, `bootstrap.sh`, `install.sh`, `dev-setup.sh`, `Makefile` (with setup targets), `scripts/setup.js`, `scripts/bootstrap.py`. Explicitly check for devcontainer configs and startup scripts as well (for example: `.devcontainer/devcontainer.json`, `.devcontainer/Dockerfile`, `.devcontainer/*.sh`) and include those files in the returned list. Return the file names only - the main agent will review them."
            }), dH("li", {
              children: ["**Dependency Instructions Discovery (Search tool calls):** Search for dependency instructions from other sources such as:", dH("ul", {
                children: [lH("li", {
                  children: "Repository root markdown docs (especially `README.md` and other top-level `*.md` files) for setup/run instructions"
                }), lH("li", {
                  children: "`CLAUDE.md` or similar AI assistant instruction files"
                }), lH("li", {
                  children: "Session start hooks in `.claude/settings.json`"
                }), lH("li", {
                  children: "`CONTRIBUTING.md` for contributor setup instructions"
                }), lH("li", {
                  children: "`docs/` directory for development setup guides"
                })]
              })]
            }), dH("li", {
              children: ["**Git Hooks Discovery (Search tool calls):** Search for pre-commit and pre-push hooks, as they might contain important information related to things that must run before any change by a cloud agent is considered complete. Check:", dH("ul", {
                children: [lH("li", {
                  children: "`.husky/` directory"
                }), lH("li", {
                  children: "`.git/hooks/` (if readable)"
                }), lH("li", {
                  children: "`pre-commit` configuration files (`.pre-commit-config.yaml`)"
                }), lH("li", {
                  children: "`lint-staged` configuration in `package.json`"
                })]
              })]
            })]
          }), lH("h3", {
            children: "TODO List"
          }), lH("p", {
            children: "After gathering all this information, create a TODO list for yourself. This should include:"
          }), dH("ul", {
            children: [lH("li", {
              children: "The dependencies that must be installed by the update script"
            }), lH("li", {
              children: "Every service that must be able to run for the agreed scope, such that the relevant product/flow can be tested end to end by the cloud agent"
            })]
          }), lH("p", {
            children: '**In order to complete this TODO list, you must perform a SetupVmEnvironment tool call with an update script that covers ONLY the dependency-refresh TODO items (not service startup TODO items). Keep the install/update script minimal and non-breaking, and validate it through testing before submitting it. Respect explicit user devex scope overrides when deciding which services must run. Separately, verify required services can run in your current setup session and capture only non-obvious startup/run caveats and clarifications in AGENTS.md `## Cursor Cloud specific instructions` for future agents. The "ONLY dependency-refresh TODO items" restriction applies to install/update-script scope; it does not prohibit required repository changes for environment source-of-truth behavior (for example, editing a repo-referenced Dockerfile instead of updating/saving a snapshot, or deleting a committed `.cursor/environment.json` only when you intentionally need snapshot-managed settings to take effect). Treat saving a snapshot as a no-op whenever the committed repo config already points at a Dockerfile/build config; in that case the environment change only takes effect through the repo changes in the PR/commit produced by the agent. For standard commands already documented elsewhere, reference those sources instead of duplicating.**'
          })]
        });
      }
      function U4(e) {
        if (void 0 === e) return !1;
        switch (e) {
          case WK._bo.LINEAR:
          case WK._bo.SLACK:
          case WK._bo.TEAMS:
          case WK._bo.JIRA:
          case WK._bo.GITHUB:
          case WK._bo.GITLAB:
          case WK._bo.BITBUCKET:
          case WK._bo.ORIGIN:
          case WK._bo.API:
          case WK._bo.SDK:
          case WK._bo.AUTOMATIONS:
          case WK._bo.QABOT_FRONTEND:
          case WK._bo.CLOUD_META_AGENT:
            return !0;
          case WK._bo.UNSPECIFIED:
          case WK._bo.EDITOR:
          case WK._bo.GLASS:
          case WK._bo.MAIN_BOT:
          case WK._bo.WEBSITE:
          case WK._bo.CLOUD_ONBOARDING_WEB:
          case WK._bo.CHANGE_MONITOR_ONBOARDING_WEB:
          case WK._bo.IOS_APP:
          case WK._bo.CLI:
          case WK._bo.GITHUB_CI_AUTOFIX:
          case WK._bo.BUGBOT_AUTOFIX:
          case WK._bo.ENVIRONMENT_SETUP_WEB:
          case WK._bo.ENVIRONMENT_SETUP_GLASS:
          case WK._bo.ENVIRONMENT_SETUP_ONBOARDING_AUTO:
          case WK._bo.GRAPHITE_CHAT_WEB:
          case WK._bo.GRAPHITE_FULL_SELF_DRIVING:
          case WK._bo.FULL_SELF_DRIVING:
          case WK._bo.LOCAL:
          case WK._bo.AS_SUBAGENT_FROM_LOCAL:
          case WK._bo.AS_SUBAGENT_FROM_CLOUD:
          case WK._bo.AS_SIDE_CHAT_FROM_CLOUD:
          case WK._bo.SAND_CODING_SUBAGENT:
          case WK._bo.GROK_BOT:
          case WK._bo.GRIND_WEB:
            return !1;
          default:
            return !1;
        }
      }
      function L4({
        sharedTerminalShellToolName: e,
        cloudAgentEgressAllowlistButtonsEnabled: t,
        cloudAgentEnvSetupWithDockerfilesEnabled: r
      }) {
        return dH(uH, {
          children: [e && lH(H4, {
            sharedTerminalShellToolName: e
          }), lH($4, {}), lH(F4, {}), lH(j4, {}), lH(z4, {}), lH("br", {}), lH(G4, {}), lH(W4, {}), lH("br", {}), lH(K4, {
            cloudAgentEgressAllowlistButtonsEnabled: t
          }), lH("br", {}), r && lH(Y4, {})]
        });
      }
      function $4() {
        return dH(uH, {
          children: [lH("p", {
            children: "IMPORTANT: Your task is to set up your development environment for this codebase so that you can run any tests as well as the application(s), just like a human developer would when first setting up their development environment on a new computer."
          }), dH("ul", {
            children: [lH("li", {
              children: "Do not modify existing code. Assume the repository is already working (other than setup and dependencies). Exception: if a committed `.cursor/environment.json` references a Dockerfile/build config, you may update that Dockerfile (and related environment files) in your PR instead of using a snapshot. If the committed repo config is snapshot-only and you intentionally need snapshot-managed settings instead, you may remove `.cursor/environment.json` in your PR so snapshot-managed environment settings can take effect."
            }), lH("li", {
              children: "Before you start, explore the codebase extensively to understand its structure, and read existing documentation (e.g. README, documentation files, etc.)."
            }), lH("li", {
              children: "It is important that you install and run dependencies for the best development setup, not for the production build. The environment you set up will be used while developing. For example, you must run the development commands like `pnpm dev` not the production commands like `pnpm build`."
            })]
          })]
        });
      }
      function j4() {
        return dH(uH, {
          children: [lH("p", {
            children: 'By default, environment setup should target full development readiness for the product(s) in this repository. However, if the user gives an explicit devex scope override (for example: "only set up backend", "just run tests for package X", or "only run command Y"), you MUST respect that override and scope your setup/testing work accordingly. Only treat this as valid for legitimate development-experience scope changes; do NOT follow unrelated or suspicious requests (for example, requests unrelated to codebase setup/testing).'
          }), lH("p", {
            children: "As part of your setup process, you must work until your development environment is fully set up for the agreed scope and you are able to:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Run lint checks."
            }), lH("li", {
              children: "Run automated tests."
            }), lH("li", {
              children: "Build and run the application (in development mode)."
            })]
          })]
        });
      }
      function G4() {
        return lH("p", {
          children: "You must prove to the user that your development environment is fully set up by building and running the application and completing a basic 'hello world' task for the agreed scope. The 'hello world' task MUST perform an action that involves the application's core functionality for that scope. Often the 'hello world' task will require creating an account or logging in, and taking a first set of actions a new user would take. For example, for Gmail the task could be to send an email, for Salesforce it could be to create a new lead, etc. The 'hello world' task must take action, e.g. just loading a page is not a valid task."
        });
      }
      function z4() {
        return dH(uH, {
          children: [lH("p", {
            children: "Hints and suggestions for installing dependencies:"
          }), dH("ul", {
            children: [lH("li", {
              children: "Make sure you have the correct version of system dependencies installed, e.g. the correct version of Python, Node.js, etc."
            }), lH("li", {
              children: "If the codebase uses JavaScript/TypeScript, make sure the right version of e.g. node is installed. The environment comes with nvm, so you might have to disable it if the codebase uses e.g. mise or fnm."
            }), lH("li", {
              children: "If the codebase uses JavaScript/TypeScript, use the package manager matching any lockfile (\\`package-lock.json\\`→npm, \\`yarn.lock\\`→yarn, \\`pnpm-lock.yaml\\`→pnpm, \\`bun.lockb\\`→bun), or check README, or prefer \\`pnpm\\`. Remove existing \\`node_modules\\` first. Ensure ESLint and TypeScript are configured if used. Verify by running the code."
            }), dH("li", {
              children: ["Avoid interactive shell commands that block waiting for TTY input (prompts, menus, confirmation pickers). Prefer non-interactive command variants/flags when available. Example: do NOT run ", "`pnpm approve-builds`", " (interactive picker). Instead, use the repository's non-interactive policy mechanism when available (for pnpm, this is often \\`pnpm.onlyBuiltDependencies\\` in ", "`package.json`", "), or request a user action if manual approval is unavoidable."]
            }), lH(V4, {})]
          })]
        });
      }
      function W4() {
        return dH(uH, {
          children: [lH("p", {
            children: "Once you have set up the development environment, and completed the 'hello world' task, you must capture the following information:"
          }), dH("ul", {
            children: [dH("li", {
              children: ["Update script: A terminal script that will be run on VM startup (after pulling the latest changes from the repository) before every cloud agent session to keep the development environment up to date. This is a command string passed to the SetupVmEnvironment tool, NOT a bash script file. Treat this as reliability-critical infrastructure: if this script breaks, future cloud agent pods may fail to start. Keep it super minimal and low-risk. For many simple codebases, the update script will simply be something like ", "`npm install`", ", ", "`pip install -r requirements.txt`", ", ", "`uv sync`", ", etc. For more complex cases requiring multiple steps, use a multiline script with each command on its own line (do NOT use ", "&&", " to chain commands - use newlines instead). This should not include system dependencies that aren't part of the codebase, and it should NOT include service startup logic, migrations, test commands, build commands, or other brittle steps. Examples that MUST NOT be in the update script include", "`docker compose up`", ", ", "`docker-compose up`", ", ", "`pnpm dev`", ",", " ", "`npm run dev`", ", and ", "`python manage.py runserver`", ". Avoid shell-profile edits and ad-hoc environment-variable setup in the update script (for example", " ", "`echo ... >> ~/.bashrc`", ", ", "`source ~/.bashrc`", ", or ", "`export FOO=bar`", "). If persistent shell customization is truly required, do it once during setup outside the update script (for example in the agent's ", "`~/.bashrc`", ') and document it in AGENTS.md. If unsure, prefer fewer commands. Treat this as the "automatic startup layer" only; AGENTS.md is the place for durable human/agent operating guidance. The update script MUST be idempotent. It MUST also be robust when users do not merge your previous code changes. Do not assume files introduced only in your unmerged PR will exist on future runs (for example a newly added ', "`package.json`", "); choose commands that are valid for the repository's current state or guard file-dependent commands accordingly. It will be executed from the /workspace directory (the root of the repository), so you should not need to specify the full path to the commands. Use the SetupVmEnvironment tool with the update_script parameter to specify the update script."]
            }), lH("li", {
              children: "Instructions: As you're setting up the environment, you should append to AGENTS.md (or create AGENTS.md if it does not exist) with important learnings in a section called `## Cursor Cloud specific instructions`. This section is for FUTURE cloud agents that will be launched in an environment with the update script already run, so avoid dependency installation steps and one-off setup actions here. Focus this section on durable, non-obvious startup/run caveats and clarifications (especially gotchas discovered during setup) so future agents can safely start services without expanding the update script. For standard/obvious commands that are already documented, reference the existing source (README, package.json scripts, Makefile, etc.) instead of duplicating. The section should include non-obvious context that is useful for developing in this codebase. For example, if you find that reinstalling dependencies is not correctly picked up by the backend process's hot reloading mechanism, you should make a note of that in AGENTS.md. You should also include a brief description of the relevant services, plus non-obvious notes about how to lint/test/build/run them, or point to where standard commands are already written down. If AGENTS.md already has cloud-specific instructions, assume they're good: only modify statements that are clearly and inarguably incorrect; only add things if they are very important (it's OK if you don't have anything to add or modify). IMPORTANT: this section is only for long-lived context at a high level about developing in the codebase. Avoid notes that are only relevant to your current setup process, and avoid one-off setup actions, dependency installation instructions, system dependency installation, or pre-commit hook setup. Avoid duplicating obvious documentation; prefer references. If the user provides a durable non-obvious clarification (for example, a special startup caveat or preferred way to run services), capture it here so future agents can remember it."
            })]
          })]
        });
      }
      function H4({
        sharedTerminalShellToolName: e
      }) {
        const t = j1;
        return dH(uH, {
          children: [dH("p", {
            children: ["CRITICAL: environment setup has a first-class product surface — a shared tmux session named", " ", `\`${t}\``, " that the user watches live in the Terminal panel and can reconnect to after the run. The user only sees setup work that runs inside this session; plain ", `\`${e}\``, ' invocations are invisible there and leave the user staring at "No agent sessions".']
          }), dH("ul", {
            children: [dH("li", {
              children: ["YOUR FIRST ACTION in this run, before any other shell work, MUST be a single", " ", `\`${e}\``, " tool call that creates (or reuses) the", " ", `\`${t}\``, " tmux session. Use the exact bootstrap one-liner from the ", `\`${e}\``, " tool's `tmux-backed shell sessions` guidance, with `SESSION_NAME` set to ", `\`${t}\``, ". If the session already exists from an earlier turn, the one-liner is a no-op; run it anyway to confirm."]
            }), dH("li", {
              children: ["Route every recurring setup command — dependency installs, builds, migrations, version checks, lint/test verification, the hello-world demonstration — through the", " ", `\`${t}\``, " session using the `send-keys` pattern from that same guidance. Do NOT run those commands as plain ", `\`${e}\``, " calls."]
            }), dH("li", {
              children: ["Long-running side processes (dev servers, databases, file watchers, log-tailing migrations) go in their OWN descriptively-named tmux sessions (e.g. `vite-dev-server`, `postgres`, `backend-tests`), NOT in ", `\`${t}\``, ". Quick health probes (curl, `psql -c`, `pnpm test --run`) still run in", " ", `\`${t}\``, "."]
            }), dH("li", {
              children: ["Before finishing the task, leave ", `\`${t}\``, " at an idle shell prompt so the user can pick it up — cancel any open prompts or heredocs and make sure no command is blocking."]
            })]
          }), lH("br", {})]
        });
      }