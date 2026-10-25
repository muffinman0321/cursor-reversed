var aic,
  eDv,
  tDv,
  lic = L({
    "settingsCatalog.js"() {
      "use strict";

      E(), Vze(), d9i(), JMv(), UO(), aic = "Agent Voice", eDv = {
        "background-composer": ["connect slack", "manage settings"],
        voice: ["voice mode", "dictation", "read aloud", "speech"],
        indexing: ["indexing", "codebase index", "code intelligence", "lsp", "language server", "cursor tab", "tab"],
        "git-prs": ["pull requests", "prs", "agent review", "bugbot", "review", "git & prs", "git", "worktrees"]
      }, tDv = [Tu("general", "sign-in", {
        label: "Sign In",
        condition: "signed-out",
        description: "Sign in to get started with Cursor's AI features"
      }), Tu("general", "cursor-account", {
        label: "Cursor Account",
        condition: "signed-in",
        description: "Manage your account and billing"
      }), Tu("general", "preferences", {
        label: "Preferences",
        surface: "ide"
      }), Tu("general", "editor-settings", {
        label: "Editor Settings",
        surface: "ide",
        description: "Configure font, formatting, minimap and more"
      }), Tu("general", "keyboard-shortcuts", {
        label: "Keyboard Shortcuts",
        surface: "ide",
        description: "Configure keyboard shortcuts"
      }), Tu("general", "import-vscode", {
        label: "Import Settings from VS Code",
        surface: "ide",
        description: "Import settings, extensions, and keybindings from VS Code"
      }), Tu("general", "reset-dialogs", {
        label: 'Reset "Don\u2019t Ask Again" Dialogs',
        surface: "ide",
        description: "See warnings and tips that you\u2019ve hidden"
      }), Tu("general", "layout", {
        label: "Layout",
        surface: "ide"
      }), Tu("general", "conversation-density", {
        label: "Conversation Density",
        surface: "ide",
        description: "Choose how much detail Agent tool calls show in the conversation",
        aliases: ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact"]
      }), Tu("general", "status-bar", {
        label: "Status Bar",
        surface: "ide"
      }), Tu("general", "review-controls", {
        label: "Review Control Location",
        surface: "ide"
      }), Tu("general", "auto-hide-editor", {
        label: "Auto-Hide Editor When Empty",
        surface: "ide"
      }), Tu("general", "chat-editor-tabs", {
        label: "Open Chat as Editor Tabs",
        surface: "ide"
      }), Tu("general", "startup", {
        label: "Startup"
      }), Tu("general", "tips", {
        label: "Tips",
        surface: "glass",
        description: "Show rotating tips on the empty screen",
        aliases: ["tips", "rotating tips", "new chat", "empty screen"]
      }), Tu("general", "open-agents-on-startup", {
        label: "Window Restoration",
        description: "Controls which windows Cursor restores on startup",
        aliases: ["startup", "agents window", "launch", "open agents window on startup"]
      }), Tu("general", "auto-continue-interrupted-agents", {
        label: "Continue Interrupted Agents",
        surface: "glass",
        description: "Automatically resume working on agents and their subagents after a reload or restart",
        elementId: Yvl,
        aliases: ["automatically resume", "continue agents", "continue working", "relaunch agents", "reload", "resume interrupted agents", "resume working", "subagents"]
      }), Tu("general", "notifications", {
        label: "Notifications"
      }), Tu("general", "system-notifications", {
        label: "System Notifications",
        description: "Show system notifications when Agent completes or needs attention"
      }), Tu("general", "cloud-agent-approval-notifications-while-focused", {
        label: "Cloud Agent Approval Banners While Focused",
        description: "Also show the approval banner while Cursor is focused; the request card in the agent conversation always shows"
      }), Tu("general", "warning-notifications", {
        label: "Warning Notifications",
        surface: "glass",
        description: "Show notifications for less urgent issues"
      }), Tu("general", "menu-bar-icon", {
        label: "Menu Bar Icon",
        condition: "macos",
        description: "Show Cursor in the menu bar"
      }), Tu("general", "system-tray-icon", {
        label: "System Tray Icon",
        condition: "not-macos",
        description: "Show Cursor in the system tray"
      }), Tu("general", "completion-sound", {
        label: "Completion Sound",
        description: "Play a sound when Agent finishes responding"
      }), Tu("general", "verify-extension-signatures", {
        label: "Verify Extension Signatures",
        condition: "extension-signature-verification"
      }), Tu("profile", "email", {
        label: "Email",
        surface: "glass",
        description: "Account email shown on the profile page",
        aliases: ["email", "account email"]
      }), Tu("profile", "profile-image", {
        label: "Profile Image",
        surface: "glass",
        description: "Upload or remove the profile photo",
        aliases: ["avatar", "photo", "picture", "profile picture"]
      }), Tu("profile", "first-name", {
        label: "First Name",
        surface: "glass",
        description: "Name shown on the public profile page",
        aliases: ["name", "display name"]
      }), Tu("profile", "last-name", {
        label: "Last Name",
        surface: "glass",
        description: "Name shown on the public profile page",
        aliases: ["name", "display name", "surname"]
      }), Tu("profile", "handle", {
        label: "Handle",
        surface: "glass",
        description: "Claim a handle for your public profile page",
        aliases: ["claim", "claim handle", "username", "profile URL", "public profile"]
      }), Tu("profile", "links", {
        label: "Links",
        surface: "glass",
        description: "Social and website links on the public profile page",
        aliases: ["link", "github", "linkedin", "website", "x.com", "twitter"]
      }), Tu("profile", "public-profile", {
        label: "Public Profile",
        surface: "glass",
        description: "Make the cursor.com profile page visible to anyone with the link",
        aliases: ["visibility", "private", "public profile"]
      }), Tu("appearance", "follow-system", {
        label: "Follow System Color Scheme",
        surface: "glass",
        condition: "custom-theme",
        description: "Match the active theme to your OS dark/light setting",
        aliases: ["system", "theme", "dark mode", "light mode"]
      }), Tu("appearance", "theme", {
        label: "Theme",
        surface: "glass",
        condition: "single-theme",
        description: "Choose which theme to use",
        aliases: ["dark mode", "light mode", "high contrast", "system", "color theme", "cursor theme"]
      }), Tu("appearance", "light-theme", {
        label: "Light Theme",
        surface: "glass",
        condition: "follow-system-theme",
        description: "Choose the theme used when your system is in light mode",
        aliases: ["theme", "light mode", "system", "color theme"]
      }), Tu("appearance", "dark-theme", {
        label: "Dark Theme",
        surface: "glass",
        condition: "follow-system-theme",
        description: "Choose the theme used when your system is in dark mode",
        aliases: ["theme", "dark mode", "system", "color theme"]
      }), Tu("appearance", "follow-system-high-contrast", {
        label: "Follow System High Contrast",
        surface: "glass",
        condition: "theme-sync-with-ide",
        description: "Switch to a high contrast theme when your OS is in a high contrast mode",
        aliases: ["high contrast", "contrast", "accessibility", "system", "theme"]
      }), Tu("appearance", "high-contrast-light-theme", {
        label: "High Contrast Light Theme",
        surface: "glass",
        condition: "follow-system-high-contrast",
        description: "Choose the theme used when your system is in light high contrast mode",
        aliases: ["high contrast", "contrast", "accessibility", "light mode", "theme"]
      }), Tu("appearance", "high-contrast-dark-theme", {
        label: "High Contrast Dark Theme",
        surface: "glass",
        condition: "follow-system-high-contrast",
        description: "Choose the theme used when your system is in dark high contrast mode",
        aliases: ["high contrast", "contrast", "accessibility", "dark mode", "theme"]
      }), Tu("appearance", "manage-themes", {
        label: "Manage Themes",
        surface: "glass",
        condition: "custom-theme",
        description: "Create your own themes, tweak the vibe, and import your favorites",
        aliases: ["theme", "custom theme", "import theme"]
      }), Tu("appearance", "colors", {
        label: "Colors",
        surface: "glass"
      }), Tu("appearance", "hue", {
        label: "Hue",
        surface: "glass",
        description: "Choose a tint color",
        aliases: ["hue", "tint", "custom", "color"]
      }), Tu("appearance", "intensity", {
        label: "Intensity",
        surface: "glass",
        description: "Control how strongly the tint is applied",
        aliases: ["intensity", "tint", "custom"]
      }), Tu("appearance", "reduce-transparency", {
        label: "Reduce Transparency",
        surface: "glass",
        description: "Replace translucent surfaces with opaque backgrounds",
        aliases: ["transparency", "vibrancy", "opaque", "accessibility"]
      }), Tu("appearance", "agent-conversations", {
        label: "Agent Conversations",
        surface: "glass"
      }), Tu("appearance", "tool-call-density", {
        label: "Tool Call Density",
        surface: "glass",
        description: "Adjust how much detail is shown for tool calls",
        aliases: ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact", "grouped"]
      }), Tu("appearance", "chat-max-width", {
        label: QKe.label,
        surface: "glass",
        description: QKe.description,
        aliases: QKe.searchAliases
      }), Tu("appearance", "code-word-wrap", {
        label: see.label,
        surface: "glass",
        description: see.description,
        aliases: see.searchAliases
      }), Tu("appearance", "themed-diff-backgrounds", {
        label: oee.label,
        surface: "glass",
        description: oee.description,
        aliases: oee.searchAliases
      }), Tu("appearance", "typography", {
        label: "Typography",
        surface: "glass"
      }), Tu("appearance", "ui-font-size", {
        label: "UI Font Size",
        surface: "glass",
        description: "Font size for the Cursor user interface",
        aliases: ["font size", "window scale", "zoom", "ui scale"]
      }), Tu("appearance", "code-font-size", {
        label: "Code Font Size",
        surface: "glass",
        description: "Font size for code editors and diffs",
        aliases: ["font size", "editor font", "diff font", "code scale"]
      }), Tu("appearance", "ui-font-family", {
        label: "UI Font Family",
        surface: "glass",
        description: "Override the Cursor user interface typeface",
        aliases: ["font family", "typeface", "ui font", "sans serif"]
      }), Tu("appearance", "code-font-family", {
        label: "Code Font Family",
        surface: "glass",
        description: "Override the font for code editors and diffs",
        aliases: ["font family", "monospace", "editor font", "code font"]
      }), Tu("appearance", "font-smoothing", {
        label: "Font Smoothing",
        surface: "glass",
        condition: "macos",
        description: "Use native macOS font anti-aliasing",
        aliases: ["font smoothing", "antialiasing", "sharp text", "crisp text"]
      }), Tu("appearance", "motion", {
        label: "Motion",
        surface: "glass"
      }), Tu("appearance", "reduce-motion", {
        label: "Reduce Motion",
        surface: "glass",
        description: "Minimize interface animations",
        aliases: ["reduce motion", "animation", "accessibility", "motion"]
      }), Tu("appearance", "fun", {
        label: "Fun",
        surface: "glass",
        condition: "confetti"
      }), Tu("appearance", "confetti", {
        label: "Give the Agent a Confetti Cannon",
        surface: "glass",
        condition: "confetti",
        description: "Allow the agent to celebrate with a shower of confetti",
        aliases: ["confetti", "celebration", "celebrations", "cannon", "agent", "fun"]
      }), Tu("appearance", "privacy", {
        label: "Privacy",
        surface: "glass"
      }), Tu("appearance", "hide-email", {
        label: "Hide Email Address",
        surface: "glass",
        description: "Partially mask your email address in the Cursor user interface"
      }), Tu("plan-usage", "monthly-limit", {
        label: "Monthly Limit",
        description: "Set a fixed amount or make on-demand usage unlimited",
        aliases: ["monthly", "monthly limit", "limit", "spend limit", "spending limit", "hard limit", "on-demand limit"]
      }), Tu("indexing", "cursor-tab", {
        label: "Cursor Tab",
        description: "Context-aware, multi-line suggestions around your cursor based on recent edits",
        elementId: Gds
      }), Tu("chat", "conversation", {
        label: "Conversation"
      }), Tu("chat", "usage-summary", {
        label: "Usage Summary",
        condition: "usage-summary",
        description: "When to show the usage summary at the bottom of the chat pane"
      }), Tu("chat", "text-size", {
        label: "Text Size",
        surface: "ide",
        description: "Adjust the conversation text size"
      }), Tu("chat", "default-environment", {
        label: "Default Environment",
        surface: "glass",
        description: "Where new agents start by default",
        aliases: ["default agent environment", "new agent environment", "last used", "new worktree"],
        condition: "new-agent-default-environment"
      }), Tu("chat", "queue-messages", {
        label: "Queue Messages",
        condition: "not-agent-steering",
        description: "Adjust the default behavior of sending a message while Agent is running"
      }), Tu("chat", "new-messages", {
        label: "New Messages",
        condition: "agent-steering",
        description: "What sending a message while Agent is running does",
        aliases: ["queue", "queue messages"]
      }), Tu("chat", "queue-manual-send", {
        label: "Manually Sent Messages from Queue",
        condition: "agent-steering",
        description: "What the queued-message Send Now action does",
        aliases: ["queue", "send now", "steer", "manual send"]
      }), Tu("chat", "code-word-wrap", {
        label: see.label,
        surface: "ide",
        description: see.description,
        aliases: see.searchAliases
      }), Tu("chat", "agent-autocomplete", {
        label: "Agent Autocomplete",
        description: "Contextual suggestions while prompting Agent"
      }), Tu("chat", "auto-approve-transitions", {
        label: "Auto-Approve Mode Transitions",
        description: "Allow agent to switch to modes without asking. When off, skips if unanswered within 15 seconds."
      }), Tu("chat", "voice-submit-keywords", {
        label: "Voice Submit Keywords",
        condition: "not-realtime-voice"
      }), Tu("voice", "agent-voice", {
        label: aic,
        description: "Default voice for voice chats",
        aliases: ["default voice", "voice picker"]
      }), Tu("voice", "speed", {
        label: "Speed",
        description: "How quickly the voice speaks in voice chats",
        aliases: ["voice speed", "speech rate"]
      }), Tu("voice", "language", {
        label: "Language",
        description: "Language used in voice chats",
        aliases: ["voice language"]
      }), Tu("voice", "submit-keywords", {
        label: "Submit Keywords",
        condition: "realtime-voice",
        description: "Words that send your prompt while you dictate",
        aliases: ["voice submit keywords", "voice", "dictation"]
      }), Tu("chat", "context-tools", {
        label: "Context and Tools"
      }), Tu("chat", "web-search", {
        label: "Web Search Tool",
        description: "Allow Agent to search the web for relevant information",
        aliases: ["auto accept web search", "skip web search approval"]
      }), Tu("chat", "web-fetch", {
        label: "Web Fetch Tool",
        description: "Allow Agent to fetch content from URLs"
      }), Tu("chat", "wait-auth", {
        label: "Wait for MCP Authentication",
        description: "Wait indefinitely; otherwise skip prompts after 30 seconds",
        aliases: ["mcp", "authentication", "auth", "oauth", "timeout", "wait"],
        elementId: t_l
      }), Tu("chat", "execution-approvals", {
        label: "Execution and Approvals",
        aliases: ["command allowlist", "command blocklist", "command denylist", "external file protection", "fetch domain allowlist", "file deletion protection", "mcp allowlist", "mcp tools protection", "smart allowlist"]
      }), Tu("chat", "run-mode", {
        label: "Run Mode",
        aliases: ["sandbox"],
        elementId: Kvl
      }), Tu("chat", "file-read-access", {
        label: "Read Access",
        description: "Control whether agents can read files outside the workspace without approval.",
        aliases: ["read access", "agent read access", "read boundary", "workspace read", "system read", "file read"],
        elementId: Qvl,
        condition: "sandbox-read-control-portal"
      }), Tu("chat", "read-allowlist", {
        label: "Read Allowlist",
        description: "File paths and glob patterns agents can read without approval.",
        aliases: ["file read allowlist", "path allowlist", "read access", "path patterns"],
        elementId: Zvl,
        condition: "sandbox-read-control-portal"
      }), Tu("chat", "terminal-editing", {
        label: "Terminal and Editing"
      }), Tu("chat", "legacy-terminal", {
        label: "Legacy Terminal Tool",
        description: "Use legacy terminal tool on unsupported shells"
      }), Tu("chat", "auto-parse-links", {
        label: "Auto-Parse Links",
        description: "Automatically parse links pasted into Quick Edit"
      }), Tu("indexing", "lsp", {
        label: "LSP",
        surface: "glass",
        aliases: ["language server", "code intelligence"],
        elementId: r_l
      }), Tu("indexing", "lsp-enabled", {
        label: "Enable LSPs",
        surface: "glass",
        description: "Enable language server by default to provide code intelligence in workspaces",
        aliases: ["language server", "code intelligence"]
      }), Tu("indexing", "lsp-worktrees-enabled", {
        label: "Enable LSPs for Worktrees",
        surface: "glass",
        description: "Enable language server by default to provide code intelligence in agent worktree workspaces",
        aliases: ["language server", "worktree"]
      }), Tu("indexing", "lsp-max-local-workspaces", {
        label: "Maximum Local LSP Workspaces",
        surface: "glass",
        description: "Maximum local workspaces that can run language servers at the same time",
        aliases: ["language server", "local", "limit"]
      }), Tu("indexing", "lsp-max-remote-workspaces", {
        label: "Maximum Remote LSP Workspaces",
        surface: "glass",
        description: "Maximum remote workspaces that can run language servers at the same time",
        aliases: ["language server", "remote", "SSH", "limit"]
      }), Tu("chat", "themed-diff-backgrounds", {
        label: oee.label,
        surface: "ide",
        description: oee.description,
        aliases: oee.searchAliases
      }), Tu("chat", "inline-diffs", {
        label: "Inline Diffs",
        surface: "ide",
        description: "Show inline diff decorations in the editor",
        aliases: ["jump to next diff on accept"]
      }), Tu("chat", "auto-format", {
        label: "Auto Format on Agent Finish",
        surface: "ide",
        description: "Automatically format files when Agent finishes"
      }), Tu("chat", "skills-sync", {
        label: "Sync Skills for Cloud Agents",
        surface: "glass",
        description: "Cursor syncs your local skills so they can be used with Cloud Agents",
        aliases: ["skills", ".cursor/skills", "cloud agents", "agent store"]
      }), Tu("chat", "toolbar-selection", {
        label: "Toolbar on Selection",
        surface: "ide",
        description: "Show Add to Chat and Quick Edit buttons"
      }), Tu("chat", "terminal-hint", {
        label: "Terminal Hint",
        surface: "ide",
        description: "Show the Cmd/Ctrl+K hint in Terminal"
      }), Tu("chat", "terminal-preview-box", {
        label: "Preview Box for Terminal Cmd/Ctrl+K",
        surface: "ide",
        description: "Use the preview box instead of shell streaming",
        elementId: n_l
      }), Tu("models", "task-models", {
        label: "Task Models"
      }), Tu("models", "explore-subagent-model", {
        label: "Explore Subagent Model",
        description: "Choose the model used by Explore subagent for initial research"
      }), Tu("models", "gateway", {
        label: "Gateway",
        condition: "local-mode",
        description: "Configure the local agent LLM gateway",
        aliases: ["gateway", "local agent", "base url", "api key"]
      }), Tu("git-prs", "pull-requests", {
        label: "Pull Requests",
        condition: "signed-in"
      }), Tu("git-prs", "review-provider", {
        label: "Review Provider",
        condition: "signed-in",
        aliases: ["pull request", "pr", "github", "graphite", "origin", "cursor review"]
      }), Tu("git-prs", "pr-link-destination", {
        label: "PR Link Destination",
        condition: "signed-in",
        description: "Open pull request links inside Cursor or the default browser",
        aliases: ["pull request", "pr", "open in browser"]
      }), Tu("git-prs", "attribution", {
        label: "Attribution"
      }), Tu("git-prs", "commit-attribution", {
        label: "Commit Attribution"
      }), Tu("git-prs", "pr-attribution", {
        label: "PR Attribution"
      }), Tu("git-prs", "branches", {
        label: "Branches"
      }), Tu("git-prs", "branch-prefix", {
        label: "Branch Prefix",
        description: "Prefix for new Agent branches"
      }), Tu("chat", "third-party-configs", {
        label: "Include Third-Party Plugins, Skills, and Other Configs",
        description: "Automatically import agent configs from other tools",
        elementId: $ds
      }), Tu("chat", "import-claude-agents", {
        label: "Import Claude Code Conversations",
        surface: "glass",
        condition: "import-cc-conversation",
        description: "Sync chats and continue them in Cursor",
        elementId: i_l
      }), Tu("indexing", "codebase", {
        label: "Codebase"
      }), Tu("indexing", "cursorignore-files", {
        label: "Ignore Files in .cursorignore",
        surface: "ide",
        description: "Files to exclude from indexing in addition to .gitignore"
      }), Tu("indexing", "ignore-files", {
        label: "Ignore Files"
      }), Tu("indexing", "hierarchical-ignore", {
        label: "Hierarchical Cursor Ignore",
        description: "Apply .cursorignore files to subdirectories"
      }), Tu("indexing", "ignore-symlinks", {
        label: "Ignore Symlinks in Cursor Ignore Search",
        description: "Skip symlinks during discovery"
      }), Tu("browser", "http-compatibility", {
        label: "HTTP Compatibility Mode",
        description: "Configure HTTP compatibility for proxies and VPNs"
      }), Tu("browser", "required-domains", {
        label: "Required Domains",
        description: "Domains required for Cursor"
      }), Tu("browser", "diagnostics", {
        label: "Network Diagnostics",
        description: "Check connectivity to all Cursor services"
      }), Tu("beta", "update-access", {
        label: "Update Access"
      }), Tu("beta", "dedicated-local-agent-runtime", {
        label: "Dedicated Agent Runtime",
        surface: "ide",
        description: "Run Private Inference in a separate local process to isolate it from remote workspace activity. Reload Cursor after changing this setting."
      }), Tu("git-prs", "cleanup", {
        label: "Worktree Cleanup",
        description: "Cursor periodically removes old worktrees to free disk space",
        elementId: Wds,
        aliases: ["worktrees", "cleanup"]
      }), Tu("git-prs", "max-count", {
        label: "Max Worktrees",
        description: "Maximum retained Cursor-managed worktrees",
        aliases: ["max", "worktree", "count", "limit", "retention"]
      }), Tu("git-prs", "max-size", {
        label: "Max Total Size (GB)",
        description: "Maximum aggregate worktree size",
        aliases: ["size", "disk", "storage", "gb", "gigabytes", "limit"]
      }), Tu("git-prs", "managed", {
        label: "Cursor-Managed Worktrees"
      }), Tu("developer", "tracing", {
        label: "Tracing"
      }), Tu("developer", "local-trace", {
        label: "Local Trace Mode",
        aliases: ["rpc", "trace", "tracing", "devtools", "network", "performance"]
      }), Tu("developer", "continuous-rpc", {
        label: "Continuous RPC File Recording",
        aliases: ["rpc", "tracer", "recording", "perfetto"]
      })];
    }
  });
function nDv(t) {
  const {
    storage: e
  } = t;
  return {
    signedIn: t.signedIn,
    membershipType: t.membershipType,
    isEnterpriseUser: e.isEnterprise === !0,
    hasAutoSpillover: e.hasAutoSpillover === !0,
    hasTieredSelfServeTeamSpillover: e.hasTieredSelfServeTeamSpillover === !0,
    appearanceEnabled: t.appearanceEnabled,
    developerToolsEnabled: t.developerToolsEnabled,
    profileTabEnabled: t.profileTabEnabled ?? !1,
    useClaudeKey: e.useClaudeKey ?? !1,
    useOpenAIKey: e.useOpenAIKey ?? !1,
    dismissedClaudeKeyWarning: t.dismissedClaudeKeyWarning,
    dismissedOpenAIKeyWarning: t.dismissedOpenAIKeyWarning,
    customizeSidebarTabEnabled: t.customizeSidebarTabEnabled ?? !1,
    voiceTabEnabled: t.voiceTabEnabled ?? !1
  };
}
function H5w(t) {
  return t.membershipType !== Ur.FREE && t.useClaudeKey && !t.dismissedClaudeKeyWarning;
}
function W5w(t) {
  return t.membershipType !== Ur.FREE && t.useOpenAIKey && !t.dismissedOpenAIKeyWarning;
}
function G5w(t, e) {
  return t === "plugins" || t === "rules" || t === "mcp" || t === "hooks" ? !1 : t === "customize" ? e.customizeSidebarTabEnabled : t === "appearance" ? e.appearanceEnabled : t === "fun" || t === "network" ? !1 : t === "vscode-settings" ? !e.appearanceEnabled : t === "plan-usage" ? e.signedIn ? e.hasTieredSelfServeTeamSpillover === !0 ? !0 : e.membershipType === Ur.ENTERPRISE ? e.isEnterpriseUser : e.hasAutoSpillover === !0 : !1 : t === "background-composer" ? !0 : t === "worktrees" || t === "tab" ? !1 : t === "developer" ? e.developerToolsEnabled : t === "profile" ? e.signedIn && e.profileTabEnabled : t === "voice" ? e.voiceTabEnabled : !0;
}
function q5w(t) {
  return M4i.filter(e => G5w(e, t));
}
function z5w() {
  return [...Cxv];
}
function V5w(t, e) {
  if (t !== "models") return 0;
  let n = 0;
  return H5w(e) && n++, W5w(e) && n++, n;
}
function iDv(t, e) {
  const n = q5w(t),
    i = Oxv(e);
  return {
    visibleTabs: n,
    tabsWithDividers: ODw(n),
    visibleFooterItems: z5w(),
    tabTitles: i,
    tabTitle: r => i[r],
    tabNotificationCount: r => V5w(r, t)
  };
}
var rDv = L({
  "settingsNavVisibility.js"() {
    "use strict";

    E(), Hm(), oEe();
  }
});
function K5w(t, e) {
  Z5w(t);
  const n = new Map();
  for (const i of t) {
    if (i.destination.kind === "tab") continue;
    const r = n.get(i.destination.tab) ?? [];
    r.push(i.label, i.description ?? "", ...(i.aliases ?? [])), n.set(i.destination.tab, r);
  }
  return t.map(i => {
    const r = e(i.destination.tab),
      s = i.destination.kind === "tab" ? lDv(n.get(i.destination.tab) ?? []) : [],
      o = lDv([i.destination.tab, i.label, i.description ?? "", r, ...(i.aliases ?? []), ...s]);
    return {
      entry: i,
      normalizedAliases: (i.aliases ?? []).map(jme),
      normalizedChildKeywords: s.map(jme),
      normalizedDescription: jme(i.description ?? ""),
      normalizedKeywords: jme(o.join(" ")),
      normalizedLabel: jme(i.label)
    };
  });
}
function sDv(t, e, n) {
  const i = e.trim();
  if (i.length === 0) return n?.browseWhenEmpty === !0 ? Y5w(t, n) : [];
  const r = jme(i);
  if (r.length === 0) return [];
  const s = {
      text: r,
      tokens: aDv(r)
    },
    o = n?.limit ?? cDv,
    a = t.map((d, h) => {
      const p = J5w(d, s);
      if (p !== void 0) return {
        index: h,
        row: d,
        score: p
      };
    }).filter(d => d !== void 0).sort((d, h) => h.score - d.score || d.index - h.index),
    l = new Set(a.filter(({
      row: d
    }) => d.entry.destination.kind !== "tab").map(({
      row: d
    }) => d.entry.destination.tab)),
    c = new Set(a.filter(({
      row: d
    }) => eFw(d, s)).map(({
      row: d
    }) => d.entry.id)),
    u = a.filter(({
      row: d
    }) => d.entry.destination.kind !== "tab" || c.has(d.entry.id) || !l.has(d.entry.destination.tab));
  return [...u.filter(({
    row: d
  }) => c.has(d.entry.id)), ...u.filter(({
    row: d
  }) => !c.has(d.entry.id))].slice(0, o).map(({
    row: d
  }) => d);
}
function Y5w(t, e) {
  const n = t.map((i, r) => ({
    index: r,
    row: i
  })).sort((i, r) => e.browseRank !== void 0 ? e.browseRank(i.row, r.row, i.index, r.index) : i.index - r.index).map(({
    row: i
  }) => i);
  return e.limit === void 0 ? n : n.slice(0, e.limit);
}
function jme(t) {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function X5w(t, e) {
  if (e.length !== 0) return t !== void 0 && e.some(n => n.entry.id === t) ? t : e[0].entry.id;
}
function oDv(t, e, n) {
  if (e.length === 0) return;
  const i = e.findIndex(o => o.entry.id === t),
    s = ((i === -1 ? 0 : i) + n + e.length) % e.length;
  return e[s].entry.id;
}
function Q5w(t, e) {
  if (t !== void 0) return e.find(n => n.entry.id === t);
}
function Z5w(t) {
  const e = new Set();
  for (const n of t) {
    if (e.has(n.id)) throw new Error(`Duplicate settings search entry id: ${n.id}`);
    e.add(n.id);
  }
}
function J5w(t, e) {
  const n = t.entry.destination.kind === "tab";
  return tFw([{
    texts: [t.normalizedLabel],
    weight: n ? 92e3 : 1e5
  }, {
    texts: t.normalizedAliases,
    weight: n ? 64e3 : 98e3
  }, {
    minimumLexicalScore: 8700,
    texts: t.normalizedChildKeywords,
    weight: 98e3
  }, {
    texts: [t.normalizedDescription],
    weight: 38e3
  }, ...(n || e.tokens.length < 2 ? [] : [{
    minimumLexicalScore: 6800,
    texts: [t.normalizedKeywords],
    weight: 6e4
  }])], e);
}
function eFw(t, e) {
  return t.entry.destination.kind === "tab" && (cic(t.normalizedLabel, e) !== void 0 || t.normalizedAliases.some(n => cic(n, e) !== void 0));
}
function tFw(t, e) {
  let n;
  for (const i of t) for (const r of i.texts) {
    const s = cic(r, e);
    if (s === void 0 || i.minimumLexicalScore !== void 0 && s < i.minimumLexicalScore) continue;
    const o = i.weight + s;
    (n === void 0 || o > n) && (n = o);
  }
  return n;
}
function cic(t, e) {
  if (t.length === 0) return;
  const n = aDv(t);
  if (t === e.text) return 1e4;
  if (t.startsWith(`${e.text} `)) return 9200;
  if (n.some(i => i === e.text)) return 8700;
  if (n.some(i => i.startsWith(e.text))) return 8e3;
  if (e.tokens.every(i => n.includes(i))) return 7400;
  if (e.tokens.every(i => n.some(r => r.startsWith(i)))) return 6800;
}
function aDv(t) {
  return t.split(" ");
}
function lDv(t) {
  return t.filter((e, n, i) => e.length > 0 && i.indexOf(e) === n);
}
var cDv,
  uic = L({
    "settingsSearchEngine.js"() {
      "use strict";

      E(), cDv = 12;
    }
  });
import { c as uDv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as nFw, useLayoutEffect as iFw } from "./react-runtime/react/esm-index-production.js";
function dDv(t) {
  const e = new Pt();
  try {
    t(e);
  } catch (n) {
    try {
      e.dispose();
    } catch (i) {
      Sr(i);
    }
    throw n;
  }
  return () => e.dispose();
}
function cx(t, e) {
  const n = uDv(2);
  let i;
  n[0] !== t ? (i = () => dDv(t), n[0] = t, n[1] = i) : i = n[1], nFw(i, e);
}
function P6n(t, e) {
  const n = uDv(2);
  let i;
  n[0] !== t ? (i = () => dDv(t), n[0] = t, n[1] = i) : i = n[1], iFw(i, e);
}
var WA = L({
  "use-disposable-effect.react.js"() {
    "use strict";

    E(), bi(), Ve();
  }
});
import { jsx as dic, jsxs as hDv } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rK({
  title: t,
  description: e,
  children: n,
  banner: i,
  width: r = "constrained",
  legacyScrollGutter: s = !1
}) {
  return hDv("div", {
    ...{
      0: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-h8yej3 glass-1443d3o glass-euugli"
      },
      2: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-h8yej3 glass-euugli glass-1x1rfll"
      },
      1: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-1443d3o glass-euugli glass-1htix5v glass-h56yct"
      },
      3: {
        className: "glass-78zum5 glass-dt5ytf glass-12h1iku glass-1qqbgdy glass-1jowytg glass-1xpa7k glass-10ha4xm glass-1uhho1l glass-euugli glass-1x1rfll glass-1htix5v glass-h56yct"
      }
    }[(r === "fluid") << 1 | !!s << 0],
    "data-component": "glass-settings-tab",
    children: [i, hDv("header", {
      className: "glass-78zum5 glass-dt5ytf glass-11twubx glass-exx8yu glass-1yxiud8 glass-18d9i69 glass-yab65l",
      children: [dic("h1", {
        className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-1wd3ewq glass-19d36u7 glass-1yl5bsf glass-dod15v",
        children: t
      }), e !== void 0 ? dic("p", {
        className: "glass-dj266r glass-1yf7rl7 glass-at24cr glass-j3b58b glass-19aaqeu glass-4z9k3i glass-20ajya glass-d4r4e8",
        children: e
      }) : null]
    }), dic("div", {
      className: "glass-78zum5 glass-dt5ytf glass-3qzy4x glass-h8yej3",
      children: n
    })]
  });
}
var qye = L({
  "settingsTabContainer.react.js"() {
    "use strict";

    E();
  }
});
import { useCallback as rFw } from "./react-runtime/react/esm-index-production.js";
function hic(t) {
  const e = ji(t, Zr);
  return rFw((n, i, r) => {
    e.trackEvent("ide_settings.setting_changed", {
      settingId: n,
      section: i,
      value: String(r)
    });
  }, [e]);
}
var pic = L({
  "useTrackSettingChange.react.js"() {
    "use strict";

    E(), Ss(), Nc();
  }
});
import { c as sFw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as nDs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GA(t) {
  const e = sFw(12),
    {
      checked: n,
      onCheckedChange: i,
      disabled: r,
      disabledReason: s
    } = t,
    o = r === void 0 ? !1 : r,
    l = Qe(cs).isGlass ? "md" : "regular";
  let c;
  e[0] !== n || e[1] !== o || e[2] !== i || e[3] !== l ? (c = nDs(Tv, {
    checked: n,
    disabled: o,
    onCheckedChange: i,
    size: l
  }), e[0] = n, e[1] = o, e[2] = i, e[3] = l, e[4] = c) : c = e[4];
  const u = c;
  if (!o || s === void 0) return u;
  let d;
  e[5] !== s ? (d = nDs(to, {
    title: s
  }), e[5] = s, e[6] = d) : d = e[6];
  let h;
  e[7] !== u ? (h = nDs("span", {
    className: "glass-3nfvp2",
    children: u
  }), e[7] = u, e[8] = h) : h = e[8];
  let p;
  return e[9] !== d || e[10] !== h ? (p = nDs(Cs, {
    content: d,
    placement: "top",
    children: h
  }), e[9] = d, e[10] = h, e[11] = p) : p = e[11], p;
}
var ZKe = L({
  "settings-switch.react.js"() {
    "use strict";

    E(), Rt(), ao(), Nc();
  }
});
import { c as oFw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as iDs, Fragment as aFw, jsxs as lFw } from "./react-runtime/react/esm-jsx-runtime-production.js";