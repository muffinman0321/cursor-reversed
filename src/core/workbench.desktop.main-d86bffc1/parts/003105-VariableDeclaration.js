var hPk = [hl("general", "sign-in", {
  label: "Sign In",
  condition: "signed-out",
  description: "Sign in to get started with Cursor's AI features"
}), hl("general", "cursor-account", {
  label: "Cursor Account",
  condition: "signed-in",
  description: "Manage your account and billing"
}), hl("general", "preferences", {
  label: "Preferences",
  surface: "ide"
}), hl("general", "editor-settings", {
  label: "Editor Settings",
  surface: "ide",
  description: "Configure font, formatting, minimap and more"
}), hl("general", "keyboard-shortcuts", {
  label: "Keyboard Shortcuts",
  surface: "ide",
  description: "Configure keyboard shortcuts"
}), hl("general", "import-vscode", {
  label: "Import Settings from VS Code",
  surface: "ide",
  description: "Import settings, extensions, and keybindings from VS Code"
}), hl("general", "reset-dialogs", {
  label: 'Reset "Don\u2019t Ask Again" Dialogs',
  surface: "ide",
  description: "See warnings and tips that you\u2019ve hidden"
}), hl("general", "layout", {
  label: "Layout",
  surface: "ide"
}), hl("general", "conversation-density", {
  label: "Conversation Density",
  surface: "ide",
  description: "Choose how much detail Agent tool calls show in the conversation",
  aliases: ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact"]
}), hl("general", "status-bar", {
  label: "Status Bar",
  surface: "ide"
}), hl("general", "review-controls", {
  label: "Review Control Location",
  surface: "ide"
}), hl("general", "auto-hide-editor", {
  label: "Auto-Hide Editor When Empty",
  surface: "ide"
}), hl("general", "chat-editor-tabs", {
  label: "Open Chat as Editor Tabs",
  surface: "ide"
}), hl("general", "startup", {
  label: "Startup"
}), hl("general", "tips", {
  label: "Tips",
  surface: "glass",
  description: "Show rotating tips on the empty screen",
  aliases: ["tips", "rotating tips", "new chat", "empty screen"]
}), hl("general", "open-agents-on-startup", {
  label: "Window Restoration",
  description: "Controls which windows Cursor restores on startup",
  aliases: ["startup", "agents window", "launch", "open agents window on startup"]
}), hl("general", "auto-continue-interrupted-agents", {
  label: "Continue Interrupted Agents",
  surface: "glass",
  description: "Automatically resume working on agents and their subagents after a reload or restart",
  elementId: WDo,
  aliases: ["automatically resume", "continue agents", "continue working", "relaunch agents", "reload", "resume interrupted agents", "resume working", "subagents"]
}), hl("general", "notifications", {
  label: "Notifications"
}), hl("general", "system-notifications", {
  label: "System Notifications",
  description: "Show system notifications when Agent completes or needs attention"
}), hl("general", "cloud-agent-approval-notifications-while-focused", {
  label: "Cloud Agent Approval Banners While Focused",
  description: "Also show the approval banner while Cursor is focused; the request card in the agent conversation always shows"
}), hl("general", "warning-notifications", {
  label: "Warning Notifications",
  surface: "glass",
  description: "Show notifications for less urgent issues"
}), hl("general", "menu-bar-icon", {
  label: "Menu Bar Icon",
  condition: "macos",
  description: "Show Cursor in the menu bar"
}), hl("general", "system-tray-icon", {
  label: "System Tray Icon",
  condition: "not-macos",
  description: "Show Cursor in the system tray"
}), hl("general", "completion-sound", {
  label: "Completion Sound",
  description: "Play a sound when Agent finishes responding"
}), hl("general", "verify-extension-signatures", {
  label: "Verify Extension Signatures",
  condition: "extension-signature-verification"
}), hl("profile", "email", {
  label: "Email",
  surface: "glass",
  description: "Account email shown on the profile page",
  aliases: ["email", "account email"]
}), hl("profile", "profile-image", {
  label: "Profile Image",
  surface: "glass",
  description: "Upload or remove the profile photo",
  aliases: ["avatar", "photo", "picture", "profile picture"]
}), hl("profile", "first-name", {
  label: "First Name",
  surface: "glass",
  description: "Name shown on the public profile page",
  aliases: ["name", "display name"]
}), hl("profile", "last-name", {
  label: "Last Name",
  surface: "glass",
  description: "Name shown on the public profile page",
  aliases: ["name", "display name", "surname"]
}), hl("profile", "handle", {
  label: "Handle",
  surface: "glass",
  description: "Claim a handle for your public profile page",
  aliases: ["claim", "claim handle", "username", "profile URL", "public profile"]
}), hl("profile", "links", {
  label: "Links",
  surface: "glass",
  description: "Social and website links on the public profile page",
  aliases: ["link", "github", "linkedin", "website", "x.com", "twitter"]
}), hl("profile", "public-profile", {
  label: "Public Profile",
  surface: "glass",
  description: "Make the cursor.com profile page visible to anyone with the link",
  aliases: ["visibility", "private", "public profile"]
}), hl("appearance", "follow-system", {
  label: "Follow System Color Scheme",
  surface: "glass",
  condition: "custom-theme",
  description: "Match the active theme to your OS dark/light setting",
  aliases: ["system", "theme", "dark mode", "light mode"]
}), hl("appearance", "theme", {
  label: "Theme",
  surface: "glass",
  condition: "single-theme",
  description: "Choose which theme to use",
  aliases: ["dark mode", "light mode", "high contrast", "system", "color theme", "cursor theme"]
}), hl("appearance", "light-theme", {
  label: "Light Theme",
  surface: "glass",
  condition: "follow-system-theme",
  description: "Choose the theme used when your system is in light mode",
  aliases: ["theme", "light mode", "system", "color theme"]
}), hl("appearance", "dark-theme", {
  label: "Dark Theme",
  surface: "glass",
  condition: "follow-system-theme",
  description: "Choose the theme used when your system is in dark mode",
  aliases: ["theme", "dark mode", "system", "color theme"]
}), hl("appearance", "follow-system-high-contrast", {
  label: "Follow System High Contrast",
  surface: "glass",
  condition: "theme-sync-with-ide",
  description: "Switch to a high contrast theme when your OS is in a high contrast mode",
  aliases: ["high contrast", "contrast", "accessibility", "system", "theme"]
}), hl("appearance", "high-contrast-light-theme", {
  label: "High Contrast Light Theme",
  surface: "glass",
  condition: "follow-system-high-contrast",
  description: "Choose the theme used when your system is in light high contrast mode",
  aliases: ["high contrast", "contrast", "accessibility", "light mode", "theme"]
}), hl("appearance", "high-contrast-dark-theme", {
  label: "High Contrast Dark Theme",
  surface: "glass",
  condition: "follow-system-high-contrast",
  description: "Choose the theme used when your system is in dark high contrast mode",
  aliases: ["high contrast", "contrast", "accessibility", "dark mode", "theme"]
}), hl("appearance", "manage-themes", {
  label: "Manage Themes",
  surface: "glass",
  condition: "custom-theme",
  description: "Create your own themes, tweak the vibe, and import your favorites",
  aliases: ["theme", "custom theme", "import theme"]
}), hl("appearance", "colors", {
  label: "Colors",
  surface: "glass"
}), hl("appearance", "hue", {
  label: "Hue",
  surface: "glass",
  description: "Choose a tint color",
  aliases: ["hue", "tint", "custom", "color"]
}), hl("appearance", "intensity", {
  label: "Intensity",
  surface: "glass",
  description: "Control how strongly the tint is applied",
  aliases: ["intensity", "tint", "custom"]
}), hl("appearance", "reduce-transparency", {
  label: "Reduce Transparency",
  surface: "glass",
  description: "Replace translucent surfaces with opaque backgrounds",
  aliases: ["transparency", "vibrancy", "opaque", "accessibility"]
}), hl("appearance", "agent-conversations", {
  label: "Agent Conversations",
  surface: "glass"
}), hl("appearance", "tool-call-density", {
  label: "Tool Call Density",
  surface: "glass",
  description: "Adjust how much detail is shown for tool calls",
  aliases: ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact", "grouped"]
}), hl("appearance", "chat-max-width", {
  label: oLa.label,
  surface: "glass",
  description: oLa.description,
  aliases: oLa.searchAliases
}), hl("appearance", "code-word-wrap", {
  label: $Fe.label,
  surface: "glass",
  description: $Fe.description,
  aliases: $Fe.searchAliases
}), hl("appearance", "themed-diff-backgrounds", {
  label: HFe.label,
  surface: "glass",
  description: HFe.description,
  aliases: HFe.searchAliases
}), hl("appearance", "typography", {
  label: "Typography",
  surface: "glass"
}), hl("appearance", "ui-font-size", {
  label: "UI Font Size",
  surface: "glass",
  description: "Font size for the Cursor user interface",
  aliases: ["font size", "window scale", "zoom", "ui scale"]
}), hl("appearance", "code-font-size", {
  label: "Code Font Size",
  surface: "glass",
  description: "Font size for code editors and diffs",
  aliases: ["font size", "editor font", "diff font", "code scale"]
}), hl("appearance", "ui-font-family", {
  label: "UI Font Family",
  surface: "glass",
  description: "Override the Cursor user interface typeface",
  aliases: ["font family", "typeface", "ui font", "sans serif"]
}), hl("appearance", "code-font-family", {
  label: "Code Font Family",
  surface: "glass",
  description: "Override the font for code editors and diffs",
  aliases: ["font family", "monospace", "editor font", "code font"]
}), hl("appearance", "font-smoothing", {
  label: "Font Smoothing",
  surface: "glass",
  condition: "macos",
  description: "Use native macOS font anti-aliasing",
  aliases: ["font smoothing", "antialiasing", "sharp text", "crisp text"]
}), hl("appearance", "motion", {
  label: "Motion",
  surface: "glass"
}), hl("appearance", "reduce-motion", {
  label: "Reduce Motion",
  surface: "glass",
  description: "Minimize interface animations",
  aliases: ["reduce motion", "animation", "accessibility", "motion"]
}), hl("appearance", "fun", {
  label: "Fun",
  surface: "glass",
  condition: "confetti"
}), hl("appearance", "confetti", {
  label: "Give the Agent a Confetti Cannon",
  surface: "glass",
  condition: "confetti",
  description: "Allow the agent to celebrate with a shower of confetti",
  aliases: ["confetti", "celebration", "celebrations", "cannon", "agent", "fun"]
}), hl("appearance", "privacy", {
  label: "Privacy",
  surface: "glass"
}), hl("appearance", "hide-email", {
  label: "Hide Email Address",
  surface: "glass",
  description: "Partially mask your email address in the Cursor user interface"
}), hl("plan-usage", "monthly-limit", {
  label: "Monthly Limit",
  description: "Set a fixed amount or make on-demand usage unlimited",
  aliases: ["monthly", "monthly limit", "limit", "spend limit", "spending limit", "hard limit", "on-demand limit"]
}), hl("indexing", "cursor-tab", {
  label: "Cursor Tab",
  description: "Context-aware, multi-line suggestions around your cursor based on recent edits",
  elementId: JDo
}), hl("chat", "conversation", {
  label: "Conversation"
}), hl("chat", "usage-summary", {
  label: "Usage Summary",
  condition: "usage-summary",
  description: "When to show the usage summary at the bottom of the chat pane"
}), hl("chat", "text-size", {
  label: "Text Size",
  surface: "ide",
  description: "Adjust the conversation text size"
}), hl("chat", "default-environment", {
  label: "Default Environment",
  surface: "glass",
  description: "Where new agents start by default",
  aliases: ["default agent environment", "new agent environment", "last used", "new worktree"],
  condition: "new-agent-default-environment"
}), hl("chat", "queue-messages", {
  label: "Queue Messages",
  condition: "not-agent-steering",
  description: "Adjust the default behavior of sending a message while Agent is running"
}), hl("chat", "new-messages", {
  label: "New Messages",
  condition: "agent-steering",
  description: "What sending a message while Agent is running does",
  aliases: ["queue", "queue messages"]
}), hl("chat", "queue-manual-send", {
  label: "Manually Sent Messages from Queue",
  condition: "agent-steering",
  description: "What the queued-message Send Now action does",
  aliases: ["queue", "send now", "steer", "manual send"]
}), hl("chat", "code-word-wrap", {
  label: $Fe.label,
  surface: "ide",
  description: $Fe.description,
  aliases: $Fe.searchAliases
}), hl("chat", "agent-autocomplete", {
  label: "Agent Autocomplete",
  description: "Contextual suggestions while prompting Agent"
}), hl("chat", "auto-approve-transitions", {
  label: "Auto-Approve Mode Transitions",
  description: "Allow agent to switch to modes without asking. When off, skips if unanswered within 15 seconds."
}), hl("chat", "voice-submit-keywords", {
  label: "Voice Submit Keywords",
  condition: "not-realtime-voice"
}), hl("voice", "agent-voice", {
  label: J5m,
  description: "Default voice for voice chats",
  aliases: ["default voice", "voice picker"]
}), hl("voice", "speed", {
  label: "Speed",
  description: "How quickly the voice speaks in voice chats",
  aliases: ["voice speed", "speech rate"]
}), hl("voice", "language", {
  label: "Language",
  description: "Language used in voice chats",
  aliases: ["voice language"]
}), hl("voice", "submit-keywords", {
  label: "Submit Keywords",
  condition: "realtime-voice",
  description: "Words that send your prompt while you dictate",
  aliases: ["voice submit keywords", "voice", "dictation"]
}), hl("chat", "context-tools", {
  label: "Context and Tools"
}), hl("chat", "web-search", {
  label: "Web Search Tool",
  description: "Allow Agent to search the web for relevant information",
  aliases: ["auto accept web search", "skip web search approval"]
}), hl("chat", "web-fetch", {
  label: "Web Fetch Tool",
  description: "Allow Agent to fetch content from URLs"
}), hl("chat", "wait-auth", {
  label: "Wait for MCP Authentication",
  description: "Wait indefinitely; otherwise skip prompts after 30 seconds",
  aliases: ["mcp", "authentication", "auth", "oauth", "timeout", "wait"],
  elementId: KDo
}), hl("chat", "execution-approvals", {
  label: "Execution and Approvals",
  aliases: ["command allowlist", "command blocklist", "command denylist", "external file protection", "fetch domain allowlist", "file deletion protection", "mcp allowlist", "mcp tools protection", "smart allowlist"]
}), hl("chat", "run-mode", {
  label: "Run Mode",
  aliases: ["sandbox"],
  elementId: HDo
}), hl("chat", "file-read-access", {
  label: "Read Access",
  description: "Control whether agents can read files outside the workspace without approval.",
  aliases: ["read access", "agent read access", "read boundary", "workspace read", "system read", "file read"],
  elementId: jDo,
  condition: "sandbox-read-control-portal"
}), hl("chat", "read-allowlist", {
  label: "Read Allowlist",
  description: "File paths and glob patterns agents can read without approval.",
  aliases: ["file read allowlist", "path allowlist", "read access", "path patterns"],
  elementId: VDo,
  condition: "sandbox-read-control-portal"
}), hl("chat", "terminal-editing", {
  label: "Terminal and Editing"
}), hl("chat", "legacy-terminal", {
  label: "Legacy Terminal Tool",
  description: "Use legacy terminal tool on unsupported shells"
}), hl("chat", "auto-parse-links", {
  label: "Auto-Parse Links",
  description: "Automatically parse links pasted into Quick Edit"
}), hl("indexing", "lsp", {
  label: "LSP",
  surface: "glass",
  aliases: ["language server", "code intelligence"],
  elementId: ZDo
}), hl("indexing", "lsp-enabled", {
  label: "Enable LSPs",
  surface: "glass",
  description: "Enable language server by default to provide code intelligence in workspaces",
  aliases: ["language server", "code intelligence"]
}), hl("indexing", "lsp-worktrees-enabled", {
  label: "Enable LSPs for Worktrees",
  surface: "glass",
  description: "Enable language server by default to provide code intelligence in agent worktree workspaces",
  aliases: ["language server", "worktree"]
}), hl("indexing", "lsp-max-local-workspaces", {
  label: "Maximum Local LSP Workspaces",
  surface: "glass",
  description: "Maximum local workspaces that can run language servers at the same time",
  aliases: ["language server", "local", "limit"]
}), hl("indexing", "lsp-max-remote-workspaces", {
  label: "Maximum Remote LSP Workspaces",
  surface: "glass",
  description: "Maximum remote workspaces that can run language servers at the same time",
  aliases: ["language server", "remote", "SSH", "limit"]
}), hl("chat", "themed-diff-backgrounds", {
  label: HFe.label,
  surface: "ide",
  description: HFe.description,
  aliases: HFe.searchAliases
}), hl("chat", "inline-diffs", {
  label: "Inline Diffs",
  surface: "ide",
  description: "Show inline diff decorations in the editor",
  aliases: ["jump to next diff on accept"]
}), hl("chat", "auto-format", {
  label: "Auto Format on Agent Finish",
  surface: "ide",
  description: "Automatically format files when Agent finishes"
}), hl("chat", "skills-sync", {
  label: "Sync Skills for Cloud Agents",
  surface: "glass",
  description: "Cursor syncs your local skills so they can be used with Cloud Agents",
  aliases: ["skills", ".cursor/skills", "cloud agents", "agent store"]
}), hl("chat", "toolbar-selection", {
  label: "Toolbar on Selection",
  surface: "ide",
  description: "Show Add to Chat and Quick Edit buttons"
}), hl("chat", "terminal-hint", {
  label: "Terminal Hint",
  surface: "ide",
  description: "Show the Cmd/Ctrl+K hint in Terminal"
}), hl("chat", "terminal-preview-box", {
  label: "Preview Box for Terminal Cmd/Ctrl+K",
  surface: "ide",
  description: "Use the preview box instead of shell streaming",
  elementId: YDo
}), hl("models", "task-models", {
  label: "Task Models"
}), hl("models", "explore-subagent-model", {
  label: "Explore Subagent Model",
  description: "Choose the model used by Explore subagent for initial research"
}), hl("models", "gateway", {
  label: "Gateway",
  condition: "local-mode",
  description: "Configure the local agent LLM gateway",
  aliases: ["gateway", "local agent", "base url", "api key"]
}), hl("git-prs", "pull-requests", {
  label: "Pull Requests",
  condition: "signed-in"
}), hl("git-prs", "review-provider", {
  label: "Review Provider",
  condition: "signed-in",
  aliases: ["pull request", "pr", "github", "graphite", "origin", "cursor review"]
}), hl("git-prs", "pr-link-destination", {
  label: "PR Link Destination",
  condition: "signed-in",
  description: "Open pull request links inside Cursor or the default browser",
  aliases: ["pull request", "pr", "open in browser"]
}), hl("git-prs", "attribution", {
  label: "Attribution"
}), hl("git-prs", "commit-attribution", {
  label: "Commit Attribution"
}), hl("git-prs", "pr-attribution", {
  label: "PR Attribution"
}), hl("git-prs", "branches", {
  label: "Branches"
}), hl("git-prs", "branch-prefix", {
  label: "Branch Prefix",
  description: "Prefix for new Agent branches"
}), hl("chat", "third-party-configs", {
  label: "Include Third-Party Plugins, Skills, and Other Configs",
  description: "Automatically import agent configs from other tools",
  elementId: Xir
}), hl("chat", "import-claude-agents", {
  label: "Import Claude Code Conversations",
  surface: "glass",
  condition: "import-cc-conversation",
  description: "Sync chats and continue them in Cursor",
  elementId: XDo
}), hl("indexing", "codebase", {
  label: "Codebase"
}), hl("indexing", "cursorignore-files", {
  label: "Ignore Files in .cursorignore",
  surface: "ide",
  description: "Files to exclude from indexing in addition to .gitignore"
}), hl("indexing", "ignore-files", {
  label: "Ignore Files"
}), hl("indexing", "hierarchical-ignore", {
  label: "Hierarchical Cursor Ignore",
  description: "Apply .cursorignore files to subdirectories"
}), hl("indexing", "ignore-symlinks", {
  label: "Ignore Symlinks in Cursor Ignore Search",
  description: "Skip symlinks during discovery"
}), hl("browser", "http-compatibility", {
  label: "HTTP Compatibility Mode",
  description: "Configure HTTP compatibility for proxies and VPNs"
}), hl("browser", "required-domains", {
  label: "Required Domains",
  description: "Domains required for Cursor"
}), hl("browser", "diagnostics", {
  label: "Network Diagnostics",
  description: "Check connectivity to all Cursor services"
}), hl("beta", "update-access", {
  label: "Update Access"
}), hl("beta", "dedicated-local-agent-runtime", {
  label: "Dedicated Agent Runtime",
  surface: "ide",
  description: "Run Private Inference in a separate local process to isolate it from remote workspace activity. Reload Cursor after changing this setting."
}), hl("git-prs", "cleanup", {
  label: "Worktree Cleanup",
  description: "Cursor periodically removes old worktrees to free disk space",
  elementId: QDo,
  aliases: ["worktrees", "cleanup"]
}), hl("git-prs", "max-count", {
  label: "Max Worktrees",
  description: "Maximum retained Cursor-managed worktrees",
  aliases: ["max", "worktree", "count", "limit", "retention"]
}), hl("git-prs", "max-size", {
  label: "Max Total Size (GB)",
  description: "Maximum aggregate worktree size",
  aliases: ["size", "disk", "storage", "gb", "gigabytes", "limit"]
}), hl("git-prs", "managed", {
  label: "Cursor-Managed Worktrees"
}), hl("developer", "tracing", {
  label: "Tracing"
}), hl("developer", "local-trace", {
  label: "Local Trace Mode",
  aliases: ["rpc", "trace", "tracing", "devtools", "network", "performance"]
}), hl("developer", "continuous-rpc", {
  label: "Continuous RPC File Recording",
  aliases: ["rpc", "tracer", "recording", "perfetto"]
})];
I(), qp();
function pPk(e) {
  const {
    storage: t
  } = e;
  return {
    signedIn: e.signedIn,
    membershipType: e.membershipType,
    isEnterpriseUser: t.isEnterprise === !0,
    hasAutoSpillover: t.hasAutoSpillover === !0,
    hasTieredSelfServeTeamSpillover: t.hasTieredSelfServeTeamSpillover === !0,
    appearanceEnabled: e.appearanceEnabled,
    developerToolsEnabled: e.developerToolsEnabled,
    profileTabEnabled: e.profileTabEnabled ?? !1,
    useClaudeKey: t.useClaudeKey ?? !1,
    useOpenAIKey: t.useOpenAIKey ?? !1,
    dismissedClaudeKeyWarning: e.dismissedClaudeKeyWarning,
    dismissedOpenAIKeyWarning: e.dismissedOpenAIKeyWarning,
    customizeSidebarTabEnabled: e.customizeSidebarTabEnabled ?? !1,
    voiceTabEnabled: e.voiceTabEnabled ?? !1
  };
}
function mPk(e) {
  return e.membershipType !== Ji.FREE && e.useClaudeKey && !e.dismissedClaudeKeyWarning;
}
function gPk(e) {
  return e.membershipType !== Ji.FREE && e.useOpenAIKey && !e.dismissedOpenAIKeyWarning;
}
function fPk(e, t) {
  return e === "plugins" || e === "rules" || e === "mcp" || e === "hooks" ? !1 : e === "customize" ? t.customizeSidebarTabEnabled : e === "appearance" ? t.appearanceEnabled : e === "fun" || e === "network" ? !1 : e === "vscode-settings" ? !t.appearanceEnabled : e === "plan-usage" ? t.signedIn ? t.hasTieredSelfServeTeamSpillover === !0 ? !0 : t.membershipType === Ji.ENTERPRISE ? t.isEnterpriseUser : t.hasAutoSpillover === !0 : !1 : e === "background-composer" ? !0 : e === "worktrees" || e === "tab" ? !1 : e === "developer" ? t.developerToolsEnabled : e === "profile" ? t.signedIn && t.profileTabEnabled : e === "voice" ? t.voiceTabEnabled : !0;
}
function vPk(e) {
  return hya.filter(t => fPk(t, e));
}
function _Pk() {
  return [..._zS];
}
function bPk(e, t) {
  if (e !== "models") return 0;
  let n = 0;
  return mPk(t) && n++, gPk(t) && n++, n;
}
function yPk(e, t) {
  const n = vPk(e),
    i = NzS(t);
  return {
    visibleTabs: n,
    tabsWithDividers: FzS(n),
    visibleFooterItems: _Pk(),
    tabTitles: i,
    tabTitle: r => i[r],
    tabNotificationCount: r => bPk(r, e)
  };
}
I();
var SPk = 12;
function kPk(e, t) {
  IPk(e);
  const n = new Map();
  for (const i of e) {
    if (i.destination.kind === "tab") continue;
    const r = n.get(i.destination.tab) ?? [];
    r.push(i.label, i.description ?? "", ...(i.aliases ?? [])), n.set(i.destination.tab, r);
  }
  return e.map(i => {
    const r = t(i.destination.tab),
      s = i.destination.kind === "tab" ? n9m(n.get(i.destination.tab) ?? []) : [],
      o = n9m([i.destination.tab, i.label, i.description ?? "", r, ...(i.aliases ?? []), ...s]);
    return {
      entry: i,
      normalizedAliases: (i.aliases ?? []).map(WFe),
      normalizedChildKeywords: s.map(WFe),
      normalizedDescription: WFe(i.description ?? ""),
      normalizedKeywords: WFe(o.join(" ")),
      normalizedLabel: WFe(i.label)
    };
  });
}
function wPk(e, t, n) {
  const i = t.trim();
  if (i.length === 0) return n?.browseWhenEmpty === !0 ? CPk(e, n) : [];
  const r = WFe(i);
  if (r.length === 0) return [];
  const s = {
      text: r,
      tokens: t9m(r)
    },
    o = n?.limit ?? SPk,
    a = e.map((h, p) => {
      const g = xPk(h, s);
      if (g !== void 0) return {
        index: p,
        row: h,
        score: g
      };
    }).filter(h => h !== void 0).sort((h, p) => p.score - h.score || h.index - p.index),
    c = new Set(a.filter(({
      row: h
    }) => h.entry.destination.kind !== "tab").map(({
      row: h
    }) => h.entry.destination.tab)),
    l = new Set(a.filter(({
      row: h
    }) => APk(h, s)).map(({
      row: h
    }) => h.entry.id)),
    u = a.filter(({
      row: h
    }) => h.entry.destination.kind !== "tab" || l.has(h.entry.id) || !c.has(h.entry.destination.tab));
  return [...u.filter(({
    row: h
  }) => l.has(h.entry.id)), ...u.filter(({
    row: h
  }) => !l.has(h.entry.id))].slice(0, o).map(({
    row: h
  }) => h);
}
function CPk(e, t) {
  const n = e.map((i, r) => ({
    index: r,
    row: i
  })).sort((i, r) => t.browseRank !== void 0 ? t.browseRank(i.row, r.row, i.index, r.index) : i.index - r.index).map(({
    row: i
  }) => i);
  return t.limit === void 0 ? n : n.slice(0, t.limit);
}
function WFe(e) {
  return e.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function TPk(e, t) {
  if (t.length !== 0) return e !== void 0 && t.some(n => n.entry.id === e) ? e : t[0].entry.id;
}
function e9m(e, t, n) {
  if (t.length === 0) return;
  const i = t.findIndex(o => o.entry.id === e),
    s = ((i === -1 ? 0 : i) + n + t.length) % t.length;
  return t[s].entry.id;
}
function EPk(e, t) {
  if (e !== void 0) return t.find(n => n.entry.id === e);
}
function IPk(e) {
  const t = new Set();
  for (const n of e) {
    if (t.has(n.id)) throw new Error(`Duplicate settings search entry id: ${n.id}`);
    t.add(n.id);
  }
}
function xPk(e, t) {
  const n = e.entry.destination.kind === "tab";
  return RPk([{
    texts: [e.normalizedLabel],
    weight: n ? 92e3 : 1e5
  }, {
    texts: e.normalizedAliases,
    weight: n ? 64e3 : 98e3
  }, {
    minimumLexicalScore: 8700,
    texts: e.normalizedChildKeywords,
    weight: 98e3
  }, {
    texts: [e.normalizedDescription],
    weight: 38e3
  }, ...(n || t.tokens.length < 2 ? [] : [{
    minimumLexicalScore: 6800,
    texts: [e.normalizedKeywords],
    weight: 6e4
  }])], t);
}
function APk(e, t) {
  return e.entry.destination.kind === "tab" && (aLa(e.normalizedLabel, t) !== void 0 || e.normalizedAliases.some(n => aLa(n, t) !== void 0));
}
function RPk(e, t) {
  let n;
  for (const i of e) for (const r of i.texts) {
    const s = aLa(r, t);
    if (s === void 0 || i.minimumLexicalScore !== void 0 && s < i.minimumLexicalScore) continue;
    const o = i.weight + s;
    (n === void 0 || o > n) && (n = o);
  }
  return n;
}
function aLa(e, t) {
  if (e.length === 0) return;
  const n = t9m(e);
  if (e === t.text) return 1e4;
  if (e.startsWith(`${t.text} `)) return 9200;
  if (n.some(i => i === t.text)) return 8700;
  if (n.some(i => i.startsWith(t.text))) return 8e3;
  if (t.tokens.every(i => n.includes(i))) return 7400;
  if (t.tokens.every(i => n.some(r => r.startsWith(i)))) return 6800;
}
function t9m(e) {
  return e.split(" ");
}
function n9m(e) {
  return e.filter((t, n, i) => t.length > 0 && i.indexOf(t) === n);
}
function MPk() {
  const e = qi(Co);
  return FH(e, t => {
    const n = t.applicationUserPersistentStorage;
    return {
      isEnterprise: n.isEnterprise,
      hasAutoSpillover: n.hasAutoSpillover,
      hasTieredSelfServeTeamSpillover: n.hasTieredSelfServeTeamSpillover,
      useClaudeKey: n.useClaudeKey,
      useOpenAIKey: n.useOpenAIKey
    };
  });
}
function DPk(e, t) {
  const n = qi(oP),
    i = qi(nr),
    r = qi(KS),
    s = qi(pye),
    o = Lpe(() => n.settingsDismissedClaudeKeyWarning) ?? !1,
    a = Lpe(() => n.settingsDismissedOpenAIKeyWarning) ?? !1,
    c = ST(THe),
    l = ST("import_cc_conversation"),
    u = ST("extension_signature_verification"),
    h = ST("glass_remember_new_agent_environment_selection"),
    p = ST("sandbox_read_control_portal"),
    g = ST("agent_context_injection"),
    f = FH(s, A => A.usageDisplayEnabled()),
    v = Lkm({
      isBuilt: i.isBuilt,
      isExtensionDevelopment: i.isExtensionDevelopment,
      isDevUser: r.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1
    }),
    {
      signedIn: b,
      membershipType: y
    } = e,
    w = WAr(() => pPk({
      signedIn: b,
      membershipType: y,
      storage: t,
      appearanceEnabled: !1,
      developerToolsEnabled: v,
      dismissedClaudeKeyWarning: o,
      dismissedOpenAIKeyWarning: a,
      customizeSidebarTabEnabled: !0,
      voiceTabEnabled: c
    }), [v, o, a, y, c, b, t]),
    E = WAr(() => yPk(w, {
      isGlass: !1
    }), [w]),
    x = WAr(() => {
      const A = {
          "custom-theme": !1,
          "follow-system-theme": !1,
          "follow-system-high-contrast": !1,
          "theme-sync-with-ide": !1,
          "single-theme": !1,
          confetti: !1,
          macos: Di,
          "not-macos": !Di,
          "extension-signature-verification": u,
          "import-cc-conversation": l,
          "local-mode": Dc.localMode,
          "signed-in": b,
          "signed-out": !b,
          "usage-summary": f,
          "new-agent-default-environment": h,
          "sandbox-read-control-portal": p,
          "agent-steering": g,
          "not-agent-steering": !g,
          "realtime-voice": c,
          "not-realtime-voice": !c
        },
        M = [...lPk({
          surface: "ide",
          searchableTabs: E.visibleTabs.filter(MzS),
          conditions: A,
          getTabTitle: E.tabTitle
        }), ...uPk()];
      return kPk(M, E.tabTitle);
    }, [g, u, l, E, h, c, p, b, f]);
  return {
    navModel: E,
    searchRows: x
  };
}
function PPk(e) {
  const t = qi(Yr);
  return sPk(sLa(n => {
    const i = t.onDidUpdateKeybindings(n);
    return () => i.dispose();
  }, [t]), () => t.lookupKeybindings(e).at(0)?.getLabel() ?? void 0);
}
function LPk() {
  const e = rPk(void 0),
    t = sLa(() => {
      e.current !== void 0 && (e.current.dispose(), tF().hideHover()), e.current = void 0;
    }, []),
    n = sLa((i, r) => {
      const s = tF().showInstantHover({
        target: i,
        content: r,
        appearance: {
          compact: !1,
          showPointer: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: Al.RIGHT
        },
        persistence: {
          hideOnHover: !1
        },
        additionalClasses: ["composer-thinking-hover-tooltip"]
      });
      s && (e.current = s);
    }, []);
  return iPk(() => t, [t]), WAr(() => ({
    show: n,
    hide: t
  }), [t, n]);
}
I(), mi(), lo();
import { Fragment as NPk, useCallback as OPk, useLayoutEffect as FPk, useMemo as BPk, useRef as UPk, useState as kJn } from "./react-runtime/react/esm-index-production.js";
import { createPortal as $Pk } from "./react-runtime/react-dom/esm-index-production.js";
I(), ii(), we();
import { c as HPk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as WPk } from "./react-runtime/react/esm-index-production.js";
function GPk(e) {
  const t = new We();
  try {
    e(t);
  } catch (n) {
    try {
      t.dispose();
    } catch (i) {
      Vr(i);
    }
    throw n;
  }
  return () => t.dispose();
}
function i9m(e, t) {
  const n = HPk(2);
  let i;
  n[0] !== e ? (i = () => GPk(e), n[0] = e, n[1] = i) : i = n[1], WPk(i, t);
}
vR(), Ec(), I(), Jt(), kx(), we(), A5();
var r9m = 8,
  jPk = class extends Ee {
    constructor(e) {
      super();
      const t = e.document;
      this._viewport = t.createElement("div"), this._viewport.style.width = "100%", this._viewport.style.overflowY = "hidden", this.content = t.createElement("div"), this.content.style.display = "block", this.content.style.width = "100%", this.content.style.minHeight = "100%", this._viewport.appendChild(this.content), this._scrollable = this._register(new cve({
        forceIntegerValues: !1,
        smoothScrollDuration: 0,
        scheduleAtNextAnimationFrame: i => E_(e, i)
      })), this._element = this._register(new Sls(this._viewport, {
        mouseWheelSmoothScroll: !1,
        alwaysConsumeMouseWheel: !0
      }, this._scrollable)), this._element.updateOptions({
        vertical: u1.Auto,
        handleMouseWheel: !0
      });
      const n = this._element.getDomNode();
      n.style.width = "100%", n.style.height = "unset", this._register(this._scrollable.onScroll(i => {
        i.scrollTopChanged && (this._viewport.scrollTop = i.scrollTop);
      })), this._register(Yt(this._viewport, "scroll", () => {
        this._viewport.scrollTop !== this._scrollable.getCurrentScrollPosition().scrollTop && this._scrollable.setScrollPositionNow({
          scrollTop: this._viewport.scrollTop
        });
      }));
    }
    attach(e) {
      e.appendChild(this._element.getDomNode());
      const t = Ii(e),
        n = {
          width: y9e(e),
          height: Pgt(e),
          scrollWidth: y9e(this.content),
          scrollHeight: Pgt(this.content)
        },
        i = () => {
          this._viewport.style.height = `${Math.round(n.height)}px`, this._scrollable.setScrollDimensions(n, !0);
        };
      i();
      const r = new t.ResizeObserver(o => {
          const a = o[0]?.contentRect;
          a && (n.width = a.width, n.height = a.height, i());
        }),
        s = new t.ResizeObserver(o => {
          const a = o[0]?.contentRect;
          a && (n.scrollWidth = a.width, n.scrollHeight = a.height, i());
        });
      r.observe(e), s.observe(this.content), this._register(en(() => {
        r.disconnect(), s.disconnect(), this._element.getDomNode().remove();
      }));
    }
    reveal(e) {
      const t = this.content.ownerDocument.getElementById(e);
      if (!t || !this.content.contains(t)) return;
      const {
          scrollTop: n
        } = this._scrollable.getCurrentScrollPosition(),
        {
          height: i,
          scrollHeight: r
        } = this._scrollable.getScrollDimensions();
      if (i === 0) return;
      const s = t.getBoundingClientRect().top - this._viewport.getBoundingClientRect().top + n,
        o = s + t.offsetHeight;
      let a = n;
      s < n ? a = Math.max(0, s - r9m) : o > n + i && (a = Math.min(r - i, o - i + r9m)), a !== n && this._scrollable.setScrollPositionNow({
        scrollTop: a
      });
    }
  };
Aep();
import { jsx as L9, jsxs as qsn, Fragment as s9m } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wJn(e, t) {
  return {
    "--cursor-icon-content": `"${Aee(e)}"`,
    "--icon-size": "12px",
    color: t
  };
}
function o9m(e) {
  return `settings-search-result-${e.replaceAll(":", "-")}`;
}