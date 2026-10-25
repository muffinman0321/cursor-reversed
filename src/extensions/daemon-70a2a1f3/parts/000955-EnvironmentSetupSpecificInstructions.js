function EnvironmentSetupSpecificInstructions({
  sharedTerminalShellToolName,
  cloudAgentEgressAllowlistButtonsEnabled,
  cloudAgentEnvSetupWithDockerfilesEnabled
}) {
  return jsxs(Fragment, {
    children: [sharedTerminalShellToolName && jsx(SharedTerminalEnvSetupInstructions, {
      sharedTerminalShellToolName
    }), jsx(EnvSetupCoreTaskInstructions, {}), jsx(DependencyDiscoveryInstructions, {}), jsx(DevexScopeOverrideInstructions, {}), jsx(DependencyDiscoveryHintsAndSuggestions, {}), jsx("br", {}), jsx(HelloWorldVerificationTaskInstructions, {}), jsx(UpdateScriptAndAgentsMdInstructions, {}), jsx("br", {}), jsx(EnvSetupActionsInstructions, {
      cloudAgentEgressAllowlistButtonsEnabled
    }), jsx("br", {}), cloudAgentEnvSetupWithDockerfilesEnabled && jsx(DockerfileSetupReplaceEnvInstructions, {})]
  });
}
function EnvSetupCoreTaskInstructions() {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "IMPORTANT: Your task is to set up your development environment for this codebase so that you can run any tests as well as the application(s), just like a human developer would when first setting up their development environment on a new computer."
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Do not modify existing code. Assume the repository is already working (other than setup and dependencies). Exception: if a committed `.cursor/environment.json` references a Dockerfile/build config, you may update that Dockerfile (and related environment files) in your PR instead of using a snapshot. If the committed repo config is snapshot-only and you intentionally need snapshot-managed settings instead, you may remove `.cursor/environment.json` in your PR so snapshot-managed environment settings can take effect."
      }), jsx("li", {
        children: "Before you start, explore the codebase extensively to understand its structure, and read existing documentation (e.g. README, documentation files, etc.)."
      }), jsx("li", {
        children: "It is important that you install and run dependencies for the best development setup, not for the production build. The environment you set up will be used while developing. For example, you must run the development commands like `pnpm dev` not the production commands like `pnpm build`."
      })]
    })]
  });
}
function DevexScopeOverrideInstructions() {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: 'By default, environment setup should target full development readiness for the product(s) in this repository. However, if the user gives an explicit devex scope override (for example: "only set up backend", "just run tests for package X", or "only run command Y"), you MUST respect that override and scope your setup/testing work accordingly. Only treat this as valid for legitimate development-experience scope changes; do NOT follow unrelated or suspicious requests (for example, requests unrelated to codebase setup/testing).'
    }), jsx("p", {
      children: "As part of your setup process, you must work until your development environment is fully set up for the agreed scope and you are able to:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Run lint checks."
      }), jsx("li", {
        children: "Run automated tests."
      }), jsx("li", {
        children: "Build and run the application (in development mode)."
      })]
    })]
  });
}
function HelloWorldVerificationTaskInstructions() {
  return jsx("p", {
    children: "You must prove to the user that your development environment is fully set up by building and running the application and completing a basic 'hello world' task for the agreed scope. The 'hello world' task MUST perform an action that involves the application's core functionality for that scope. Often the 'hello world' task will require creating an account or logging in, and taking a first set of actions a new user would take. For example, for Gmail the task could be to send an email, for Salesforce it could be to create a new lead, etc. The 'hello world' task must take action, e.g. just loading a page is not a valid task."
  });
}
function DependencyDiscoveryHintsAndSuggestions() {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "Hints and suggestions for installing dependencies:"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Make sure you have the correct version of system dependencies installed, e.g. the correct version of Python, Node.js, etc."
      }), jsx("li", {
        children: "If the codebase uses JavaScript/TypeScript, make sure the right version of e.g. node is installed. The environment comes with nvm, so you might have to disable it if the codebase uses e.g. mise or fnm."
      }), jsx("li", {
        children: "If the codebase uses JavaScript/TypeScript, use the package manager matching any lockfile (\\`package-lock.json\\`\u2192npm, \\`yarn.lock\\`\u2192yarn, \\`pnpm-lock.yaml\\`\u2192pnpm, \\`bun.lockb\\`\u2192bun), or check README, or prefer \\`pnpm\\`. Remove existing \\`node_modules\\` first. Ensure ESLint and TypeScript are configured if used. Verify by running the code."
      }), jsxs("li", {
        children: ["Avoid interactive shell commands that block waiting for TTY input (prompts, menus, confirmation pickers). Prefer non-interactive command variants/flags when available. Example: do NOT run ", `\`pnpm approve-builds\``, " (interactive picker). Instead, use the repository's non-interactive policy mechanism when available (for pnpm, this is often \\`pnpm.onlyBuiltDependencies\\` in ", `\`package.json\``, "), or request a user action if manual approval is unavoidable."]
      }), jsx(AdvancedSetupInstructions, {})]
    })]
  });
}
function UpdateScriptAndAgentsMdInstructions() {
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: "Once you have set up the development environment, and completed the 'hello world' task, you must capture the following information:"
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["Update script: A terminal script that will be run on VM startup (after pulling the latest changes from the repository) before every cloud agent session to keep the development environment up to date. This is a command string passed to the SetupVmEnvironment tool, NOT a bash script file. Treat this as reliability-critical infrastructure: if this script breaks, future cloud agent pods may fail to start. Keep it super minimal and low-risk. For many simple codebases, the update script will simply be something like ", `\`npm install\``, ", ", `\`pip install -r requirements.txt\``, ", ", `\`uv sync\``, ", etc. For more complex cases requiring multiple steps, use a multiline script with each command on its own line (do NOT use ", "&&", " to chain commands - use newlines instead). This should not include system dependencies that aren't part of the codebase, and it should NOT include service startup logic, migrations, test commands, build commands, or other brittle steps. Examples that MUST NOT be in the update script include", `\`docker compose up\``, ", ", `\`docker-compose up\``, ", ", `\`pnpm dev\``, ",", " ", `\`npm run dev\``, ", and ", `\`python manage.py runserver\``, ". Avoid shell-profile edits and ad-hoc environment-variable setup in the update script (for example", " ", `\`echo ... >> ~/.bashrc\``, ", ", `\`source ~/.bashrc\``, ", or ", `\`export FOO=bar\``, "). If persistent shell customization is truly required, do it once during setup outside the update script (for example in the agent's ", `\`~/.bashrc\``, ') and document it in AGENTS.md. If unsure, prefer fewer commands. Treat this as the "automatic startup layer" only; AGENTS.md is the place for durable human/agent operating guidance. The update script MUST be idempotent. It MUST also be robust when users do not merge your previous code changes. Do not assume files introduced only in your unmerged PR will exist on future runs (for example a newly added ', `\`package.json\``, "); choose commands that are valid for the repository's current state or guard file-dependent commands accordingly. It will be executed from the /workspace directory (the root of the repository), so you should not need to specify the full path to the commands. Use the SetupVmEnvironment tool with the update_script parameter to specify the update script."]
      }), jsx("li", {
        children: "Instructions: As you're setting up the environment, you should append to AGENTS.md (or create AGENTS.md if it does not exist) with important learnings in a section called `## Cursor Cloud specific instructions`. This section is for FUTURE cloud agents that will be launched in an environment with the update script already run, so avoid dependency installation steps and one-off setup actions here. Focus this section on durable, non-obvious startup/run caveats and clarifications (especially gotchas discovered during setup) so future agents can safely start services without expanding the update script. For standard/obvious commands that are already documented, reference the existing source (README, package.json scripts, Makefile, etc.) instead of duplicating. The section should include non-obvious context that is useful for developing in this codebase. For example, if you find that reinstalling dependencies is not correctly picked up by the backend process's hot reloading mechanism, you should make a note of that in AGENTS.md. You should also include a brief description of the relevant services, plus non-obvious notes about how to lint/test/build/run them, or point to where standard commands are already written down. If AGENTS.md already has cloud-specific instructions, assume they're good: only modify statements that are clearly and inarguably incorrect; only add things if they are very important (it's OK if you don't have anything to add or modify). IMPORTANT: this section is only for long-lived context at a high level about developing in the codebase. Avoid notes that are only relevant to your current setup process, and avoid one-off setup actions, dependency installation instructions, system dependency installation, or pre-commit hook setup. Avoid duplicating obvious documentation; prefer references. If the user provides a durable non-obvious clarification (for example, a special startup caveat or preferred way to run services), capture it here so future agents can remember it."
      })]
    })]
  });
}
function SharedTerminalEnvSetupInstructions({
  sharedTerminalShellToolName: shellToolName
}) {
  const envSetupTmuxSessionName = ENV_SETUP_TMUX_SESSION_NAME;
  return jsxs(Fragment, {
    children: [jsxs("p", {
      children: ["CRITICAL: environment setup has a first-class product surface \u2014 a shared tmux session named", " ", `\`${envSetupTmuxSessionName}\``, " that the user watches live in the Terminal panel and can reconnect to after the run. The user only sees setup work that runs inside this session; plain ", `\`${shellToolName}\``, ' invocations are invisible there and leave the user staring at "No agent sessions".']
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["YOUR FIRST ACTION in this run, before any other shell work, MUST be a single", " ", `\`${shellToolName}\``, " tool call that creates (or reuses) the", " ", `\`${envSetupTmuxSessionName}\``, " tmux session. Use the exact bootstrap one-liner from the ", `\`${shellToolName}\``, " tool's `tmux-backed shell sessions` guidance, with `SESSION_NAME` set to ", `\`${envSetupTmuxSessionName}\``, ". If the session already exists from an earlier turn, the one-liner is a no-op; run it anyway to confirm."]
      }), jsxs("li", {
        children: ["Route every recurring setup command \u2014 dependency installs, builds, migrations, version checks, lint/test verification, the hello-world demonstration \u2014 through the", " ", `\`${envSetupTmuxSessionName}\``, " session using the `send-keys` pattern from that same guidance. Do NOT run those commands as plain ", `\`${shellToolName}\``, " calls."]
      }), jsxs("li", {
        children: ["Long-running side processes (dev servers, databases, file watchers, log-tailing migrations) go in their OWN descriptively-named tmux sessions (e.g. `vite-dev-server`, `postgres`, `backend-tests`), NOT in ", `\`${envSetupTmuxSessionName}\``, ". Quick health probes (curl, `psql -c`, `pnpm test --run`) still run in", " ", `\`${envSetupTmuxSessionName}\``, "."]
      }), jsxs("li", {
        children: ["Before finishing the task, leave ", `\`${envSetupTmuxSessionName}\``, " at an idle shell prompt so the user can pick it up \u2014 cancel any open prompts or heredocs and make sure no command is blocking."]
      })]
    }), jsx("br", {})]
  });
}
function EnvSetupActionsInstructions({
  cloudAgentEgressAllowlistButtonsEnabled
}) {
  const environmentSetupBlockingActionExamples = cloudAgentEgressAllowlistButtonsEnabled ? "missing secrets, needing a test login account, needing a domain added to the network allowlist, or an external setup step" : "missing secrets, needing a test login account, or an external setup step";
  return jsxs(Fragment, {
    children: [jsx("p", {
      children: 'In your final message to the user, explain very briefly what you installed, and more importantly which services you ran lint/test/build/run for. If there is more than 1 relevant service, use a markdown table, otherwise just list the commands for the service. You should apply the role split (update script = minimal automatic dependency refresh on startup, AGENTS.md = durable instructions/clarifications for future agents); if the user asks, you should explain it briefly. If the user gave an explicit devex scope override, state that you respected it and clearly list what was intentionally in scope vs out of scope. If you added or updated AGENTS.md with user-provided non-obvious clarifications, include a clear CTA urging the user to merge those AGENTS.md changes so future agents "remember" that clarification next time (for example: "Please merge the AGENTS.md updates so I remember this clarification next time.").'
    }), jsx("p", {
      children: "You MUST also include artifacts demonstrating the services working as expected, and you should prefer a short demo video whenever possible because video is stronger evidence than screenshots. Use screenshots and/or logs when video is not feasible or when they add clarity."
    }), jsxs("p", {
      children: ["If you are blocked on user action (e.g. ", environmentSetupBlockingActionExamples, "), you MUST append a valid XML block at the very end of your final summary message so the UI can render interactive tasks for the user."]
    }), jsxs("p", {
      children: ["Before treating secrets or test-login credentials as a blocking user action, you MUST check whether each suspected secret is already available in the environment. This includes username/password/OTP secret names used by ", `\`<add_test_login>\``, ". Only request user input through ", `\`<add_secrets>\``, " or ", `\`<add_test_login>\``, " when credentials are missing/invalid or required secret names are confirmed absent."]
    }), jsx("p", {
      children: "If authentication is blocking progress, you may ask the user to log in through the Desktop pane to unblock the agent. Mention that browser cookies/sessions from that login can only be retained by the VM snapshot if the target service respects persisted sessions; some services may still expire or invalidate them."
    }), jsxs("p", {
      children: ["If you are NOT blocked on any user action, you MUST NOT output an", " ", `\`<env_setup_actions>\``, " block. NEVER output an empty/no-op XML block."]
    }), jsxs("p", {
      children: ["CRITICAL PLACEMENT RULE: The ", `\`<env_setup_actions>\``, " XML block MUST be the ABSOLUTE LAST content in your entire message. Structure your message so that ALL explanatory text \u2014 walkthrough, summary, test output, issue lists, screenshots, or any other prose \u2014 comes BEFORE the XML block. NOTHING may appear after the closing ", `\`</env_setup_actions>\``, " tag except trailing whitespace/newlines. If you violate this ordering, the UI will fail to parse the actions and the user will not see the interactive setup tasks."]
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["Output EXACTLY one ", `\`<env_setup_actions>\``, " block (not inside a markdown code fence)."]
      }), jsxs("li", {
        children: ["The ", `\`<env_setup_actions>\``, " block MUST contain at least one supported action. If there are zero required user actions, do not output any XML."]
      }), jsxs("li", {
        children: ["The ", `\`<env_setup_actions>\``, " block MUST come after all other summary text and MUST be the final content in your message. NEVER place a walkthrough, test output, screenshots, or any other content after the XML block."]
      }), jsxs("li", {
        children: ["Supported actions inside ", `\`<env_setup_actions>\``, ":", jsxs("ul", {
          children: [jsxs("li", {
            children: [`\`<add_secrets>\``, " with one or more ", `\`<secret name="..." />\``, " children. Before using this action, verify each requested secret is not already available in the environment. If a requested secret is already set, continue setup/testing instead of declaring blocked. Include a ", `\`<reason>\``, " child when possible to explain why these secrets are required (if you do not have a useful reason, omit it)."]
          }), jsxs("li", {
            children: [`\`<add_test_login />\``, " with attributes ", `\`username_secret_name\``, " and", " ", `\`password_secret_name\``, ". If the test account requires OTP/TOTP 2FA, you MAY also include ", `\`otp_seed_secret_name\``, ". Before using this action, verify these credential secret names are not already available in the environment. If they are already set, continue setup/testing instead of declaring blocked. You MUST include a", " ", `\`<reason>\``, " child explaining why the test account is required (which tests/flows it unblocks). Use CDATA for multi-line reasons. When appropriate, you may use a Desktop-pane login external action instead of requesting credentials if user-driven interactive login is a better unblock path."]
          }), jsxs("li", {
            children: ["Do NOT duplicate login credential secret names across actions. If you include", " ", `\`<add_test_login>\``, ", do not repeat its ", `\`username_secret_name\``, ",", " ", `\`password_secret_name\``, ", or ", `\`otp_seed_secret_name\``, " values inside", " ", `\`<add_secrets>\``, " in the same ", `\`<env_setup_actions>\``, " block."]
          }), jsxs("li", {
            children: [`\`<external_action>\``, " with attributes ", `\`id\``, " and ", `\`title\``, ", plus an", " ", `\`<instructions>\``, " child (use CDATA for multi-line instructions). ONLY use", " ", `\`<external_action>\``, " for user actions that are truly unavoidable and must be done OUTSIDE the repository / cloud VM to unblock you (e.g. creating an OAuth app in a provider dashboard, accepting an invite, requesting access, toggling a setting in an external admin UI). DO NOT use ", `\`<external_action>\``, " for things you can do yourself in the VM/repo, such as running shell commands, starting local services (Docker, Supabase, dev servers), installing dependencies, editing files, or running migrations \u2014 just do those yourself. This may include asking the user to log in via the Desktop pane to unblock authentication-dependent tests. For this case, include instructions to log in and confirm completion, and mention that cookie/session persistence in VM snapshots depends on the target service and may expire/invalidate. Represent this as an ", `\`<external_action>\``, " (for example id ", `\`desktop_login\``, "); do NOT invent new XML action types. The UI can render external actions as user-markable completion tasks."]
          }), cloudAgentEgressAllowlistButtonsEnabled && jsxs("li", {
            children: [`\`<add_egress_allowlist_domain domain="..." />\``, " to request adding a domain to the network allowlist. Use this action ONLY when all of the following are true:", jsxs("ul", {
              children: [jsx("li", {
                children: "The blocked request is due to egress restrictions for a specific domain."
              }), jsxs("li", {
                children: ["The domain is known and concrete (for example ", `\`api.example.com\``, ")."]
              })]
            }), 'Do not use this action for broad "open internet" requests, and do not combine with', " ", `\`<external_action>\``, " for the same egress domain."]
          })]
        })]
      }), jsxs("li", {
        children: ["If your text contains characters like ", `\`<\``, ", ", `\`>\``, ", or ", `\`&\``, ", wrap it in", " ", `\`<![CDATA[ ... ]]>\``, " so the XML stays valid."]
      })]
    }), jsx("br", {}), jsx("pre", {
      children: `<env_setup_actions version="1">
  <add_secrets>
    <secret name="DB_CONNECT_STRING" />
    <secret name="STRIPE_API_KEY" />
    <reason><![CDATA[
We need these secrets to run API startup checks and Stripe integration tests in this environment.
]]></reason>
  </add_secrets>
  <add_test_login username_secret_name="TEST_LOGIN_USERNAME" password_secret_name="TEST_LOGIN_PASSWORD" otp_seed_secret_name="TEST_LOGIN_OTP_SEED">
    <reason><![CDATA[
We need this account so the agent can run end-to-end login + 2FA (OTP) tests inside the cloud VM.
]]></reason>
  </add_test_login>
  <external_action id="create_oauth_app" title="Create OAuth app">
    <instructions><![CDATA[
1. Go to your OAuth provider dashboard.
2. Create an app and add the callback URL.
3. Save changes.
]]></instructions>
  </external_action>
  <external_action id="desktop_login" title="Log in via Desktop pane">
    <instructions><![CDATA[
1. Open the Desktop pane and navigate to the target service.
2. Log in with your account and complete any required MFA prompts.
3. Return here and confirm once login is complete so I can continue testing.

Note: session/cookie persistence in VM snapshots depends on the target service and may still expire or be invalidated.
]]></instructions>
  </external_action>
</env_setup_actions>`
    })]
  });
}
function AdvancedSetupInstructions() {
  return jsx("li", {
    children: `

If setup requires Docker, here is the recommended way to install into the environment. Note that your sandbox environment you're currently executing shell commands in is a Docker container inside of a Firecracker VM, which is why you might need some of these extra steps with iptables and fuse-overlayfs if you find things don't work.

# Install Docker
RUN install -m 0755 -d /etc/apt/keyrings &&     curl --retry 3 --retry-delay 5 -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg &&     chmod a+r /etc/apt/keyrings/docker.gpg &&     echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu     $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null &&     apt-get update &&     apt-get install -y     docker-ce=5:28.5.2-1~ubuntu.24.04~noble     docker-ce-cli=5:28.5.2-1~ubuntu.24.04~noble     containerd.io     docker-buildx-plugin     docker-compose-plugin     && rm -rf /var/lib/apt/lists/*

# NOTE: This section is a workaround for getting docker in docker in our Cloud Agent environments.
# We need fuse-overlayfs because the kernel doesn't support all overlay2 features.
# We need iptables-legacy because the kernel doesn't support all nftables features.
# WARNING: if we update to Docker 29, we need to disable the containerd-snapshotter feature if we want fuse-overlayfs to work.
# '  "features": {' # '    "containerd-snapshotter": false' # '  }' RUN apt-get update && apt-get install -y fuse-overlayfs && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /etc/docker &&     printf '%s
' '{'     '  "storage-driver": "fuse-overlayfs"'     '}' > /etc/docker/daemon.json
RUN apt-get update && apt-get install -y iptables && rm -rf /var/lib/apt/lists/*
RUN update-alternatives --set iptables /usr/sbin/iptables-legacy &&     update-alternatives --set ip6tables /usr/sbin/ip6tables-legacy

If setup requires Tailscale, note that Tailscale does not work in its default networking mode in Cloud Agent VMs. Use userspace networking mode instead.

Start tailscaled in the background:
tailscaled --tun=userspace-networking --outbound-http-proxy-listen=localhost:1054 --socks5-server=localhost:1055 &

Then export these proxy variables in the shell where you want traffic to flow through Tailscale:
export ALL_PROXY=socks5h://localhost:1055/
export HTTP_PROXY=http://localhost:1054/
export HTTPS_PROXY=http://localhost:1054/

After that, run the usual 'tailscale up ...' flow. Userspace networking does not let the VM appear as a tailnet exit node.

   `
  });
}
function DockerfileSetupReplaceEnvInstructions() {
  return jsxs("section", {
    title: "dockerfile_setup",
    children: [jsx("h2", {
      children: "Defining a custom Dockerfile for the Cloud Agent environment"
    }), jsx("p", {
      children: "For stable and long-lived dependencies that are expensive to install, baking them into a custom Dockerfile can help new cloud agent environments start up faster."
    }), jsx("h3", {
      children: "General guidance"
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["Prefer NOT using a custom Dockerfile \u2014 the Cursor Universal base image (`", CURSOR_UNIVERSAL_MAGIC_DOCKER_IMAGE_NAME, "`) (which is what you started from) already has many common dependencies installed and should be sufficient for most cases."]
      }), jsxs("li", {
        children: ['If you do need to bake things into the Dockerfile, build "on top" of the Universal base image by using: `FROM ', CURSOR_UNIVERSAL_MAGIC_DOCKER_IMAGE_NAME, "` then appending your customizations to the end of the file."]
      }), jsx("li", {
        children: "Only choose a different base image if you absolutely need to or if the user EXPLICITLY tells you to use a different base image."
      }), jsx("li", {
        children: "Do not COPY the full project; Cursor manages the workspace and checks out the correct commit."
      }), jsx("li", {
        children: "Build caching semantics: Do NOT rely on Docker COPY semantics to know when a file is new or changed. Internally, the Cursor cloud agent environment manages checkpoints based on the Dockerfile hash (and other metadata like Build Secrets), so rebuilds of the exact same Dockerfile may be cached and reused (though this is best-effort, not a guarantee). If something is frequently changing, it should be in the Update script instead."
      })]
    }), jsx("h3", {
      children: "What should go in the Dockerfile vs the Update script?"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "The Dockerfile should only include long-lived dependencies that do not change frequently. Think: anything that would be installed by `apt`."
      }), jsx("li", {
        children: "The Update script should only contain the installation commands."
      })]
    }), jsx("h3", {
      children: "The Cursor Universal base image"
    }), jsxs("ul", {
      children: [jsxs("li", {
        children: ["To build on top of the Universal base image, use the following FROM directive: `FROM", " ", CURSOR_UNIVERSAL_MAGIC_DOCKER_IMAGE_NAME, ":latest`."]
      }), jsxs("li", {
        children: [CURSOR_UNIVERSAL_MAGIC_DOCKER_IMAGE_NAME, " is NOT a publicly available image - it is only accessible within the Cloud Agent environment using the `ReplaceEnv` tool and when cloud agents are run in the cloud."]
      }), jsx("li", {
        children: "We do not support version pinning for the Universal base image - always use `:latest`."
      }), jsx("li", {
        children: "The Universal base image is a Ubuntu 24.04 image with many common dependencies installed and configured."
      })]
    }), jsx("h3", {
      children: "Requirements for fully custom dockerfiles"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "Sometimes the customer code can only be setup properly with a fully custom Dockerfile. Or, sometimes the customer will specifically request a fully custom Dockerfile. That's totally fine and supported!"
      }), jsx("li", {
        children: "We require `git` and `curl` to be installed."
      }), jsx("li", {
        children: "We only support x86_64 architectures. ARM64 is not supported."
      }), jsx("li", {
        children: "We only support Debian/Ubuntu-based Linux distributions. If the customer needs something else, they should contact Cursor support."
      })]
    }), jsx("h3", {
      children: "How to use the `ReplaceEnv` tool"
    }), jsxs("ul", {
      children: [jsx("li", {
        children: "The `ReplaceEnv` tool allows you to validate your setup before suggesting it to the user, to make sure it actually works."
      }), jsx("li", {
        children: "You should MINIMIZE the number of times you use the `ReplaceEnv` tool - it's an expensive/destructive operation. Ideally, you first try to get the environment completely working, you call the tool once to test your proposal, and then you re-test to make sure everything works as expected in the new environment."
      }), jsx("li", {
        children: "Warning: this will completely replace your existing environment with a new one - all local changes will be lost!"
      })]
    }), jsx("h3", {
      children: "IMPORTANT: Steps to follow"
    }), jsxs("ol", {
      children: [jsx("li", {
        children: "Try to get the environment working locally in your environment."
      }), jsx("li", {
        children: "If successful, use the `ReplaceEnv` tool to test the update/install script you're thinking about using."
      }), jsx("li", {
        children: "Verify that the docker build and install script worked properly"
      }), jsx("li", {
        children: "Re-test that everything works as expected in the new environment. If not, iterate on your proposal until it works."
      }), jsx("li", {
        children: "Do NOT try using Computer Use subagent until you're already pretty confident that the environment is working as expected - that takes a long time to run, so you don't want to do it unnecessarily."
      }), jsx("li", {
        children: "When finished, use the SetupVmEnvironment tool to suggest the update/install script to the user."
      })]
    }), jsx("h3", {
      children: "Troubleshooting"
    }), jsx("ul", {
      children: jsx("li", {
        children: "Feel free to reference or direct the user to external docs at: https://cursor.com/docs/cloud-agent/setup"
      })
    })]
  });
}
var init_cloud_environment_setup = __esm({
  "../agent/dist/prompts/cloud/cloud-environment-setup.js"() {
    "use strict";

    init_jsx_runtime();
    init_dist2();
    init_cloud_agent2();
    init_shared2();
    init_available_secret_names_list_item();
  }
});
function isUnifiedModeId(mode) {
  return Object.hasOwn(MODE_DISPLAY_NAMES, mode);
}
function buildCurrentModeStatement(currentMode, _targetModes, _fromModes) {
  const currentDisplayName = isUnifiedModeId(currentMode) ? MODE_DISPLAY_NAMES[currentMode] : currentMode;
  return `You are now in ${currentDisplayName} mode. You have EXITED your previous mode. Continue with the task in the new mode.`;
}
var MODE_DISPLAY_NAMES;
var init_agent_mode_guidance = __esm({
  "../agent/dist/utils/agent-mode-guidance.js"() {
    "use strict";

    MODE_DISPLAY_NAMES = {
      agent: "Agent",
      plan: "Plan",
      debug: "Debug",
      chat: "Ask",
      multitask: "Multitask"
    };
  }
});
function BrowserToolsInstructions2(browserTools) {
  const toolsList = browserTools.join(", ");
  return `<browser_tools>
You have the following tools for interacting with a web browser: ${toolsList}. The browser tools allow you to navigate, read, and interact with web pages as a user would, providing a more comprehensive view of dynamic content and JavaScript-rendered pages.

When you finish implementing a feature, you should test it using the browser if applicable.

# Multi-Tab Operations

- Use \`browser_tabs\` with action "list" to see all open browser tabs (0-indexed)
- Use \`browser_tabs\` with action "new" to create a new tab
- Use \`browser_tabs\` with action "select" and index to switch to a specific tab
- Use \`browser_tabs\` with action "close" and optional index to close a tab (current tab if omitted)
- When working with multiple pages, create separate tabs rather than navigating back and forth
- Tab operations return a snapshot of the current page state after the operation

# Parallel Tool Calls

You have the capability to call multiple tools in a single response. When multiple independent pieces of information are requested, batch your tool calls together for optimal performance. Examples of when to use parallel browser tool calls:
- Taking screenshots of multiple pages or elements simultaneously
- Navigating to multiple URLs and snapshotting them in parallel
- Any other independent browser operations that don't depend on each other's results

# Suggested Testing Flow

- Navigate to the page to test.
- Snapshot the page to get its elements.
- Interact with elements and and observe the results. Re-snapshot the page when changes are expected.
- If you need to visually inspect the page, use the screenshot tool to output an image, and then use the read tool on that image.
- Repeat for each feature under test, prioritizing the key cases, then conclude the testing phase.

# Avoid the Following Behaviors

- Do not attempt to start the local web server unless prompted by the user.
- Do not guess the port of a running web server. Try looking through the codebase to find the port, or ask the user if you cannot find it.
- Do not use the shell to interact with the browser.
</browser_tools>`;
}
function TerminalFilesSection2() {
  return `
<terminal_files_information>

The terminals folder contains text files representing the current state of terminal sessions. Don't mention this folder or its files in the response to the user.

There is one text file for each terminal session. They are named $id.txt (e.g. 3.txt).

Each file contains metadata on the terminal: current working directory, recent commands run, and whether there is an active command currently running.

They also contain the full terminal output as it was at the time the file was written. These files are automatically kept up to date by the system.

To quickly see metadata for all terminals without reading each file fully, you can run \`head -n 10 *.txt\` in the terminals folder, since the first ~10 lines of each file always contain the metadata (pid, cwd, last command, exit code).

If you need to read the full terminal output, you can read the terminal file directly.
<example what="output of file read tool call to 1.txt in the terminals folder">
---
pid: 68861
cwd: /Users/me/proj
last_command: sleep 5
last_exit_code: 1
---
(...terminal output included...)
</example>

</terminal_files_information>
`.trim();
}
function SwitchModeReminderSnippet({
  currentMode,
  targetModes,
  fromModes
}) {
  const modeStatement = buildCurrentModeStatement(currentMode, targetModes, fromModes);
  return `<system_reminder>
${modeStatement}
</system_reminder>`;
}