function tryParseIpAddress3(input) {
  return tryParseIpv43(input) ?? tryParseIpv63(input);
}
function matchesCidrPattern2(host, pattern) {
  const slashIndex = pattern.lastIndexOf("/");
  if (slashIndex <= 0 || slashIndex === pattern.length - 1) {
    return false;
  }
  const network = tryParseIpAddress3(pattern.slice(0, slashIndex));
  const hostIp = tryParseIpAddress3(host);
  if (!network || !hostIp || network.version !== hostIp.version) {
    return false;
  }
  const prefixLength = Number(pattern.slice(slashIndex + 1));
  const totalBits = network.version === 4 ? 32 : 128;
  if (!Number.isInteger(prefixLength) || prefixLength < 0 || prefixLength > totalBits) {
    return false;
  }
  const shift = BigInt(totalBits - prefixLength);
  return hostIp.value >> shift === network.value >> shift;
}
function matchesDomainPattern3(domain, pattern) {
  const normalizedDomain = normalizeHost(domain);
  const normalizedPattern = normalizeHost(pattern);
  if (normalizedPattern === "*") {
    return true;
  }
  if (normalizedPattern.includes("/")) {
    return matchesCidrPattern2(normalizedDomain, normalizedPattern);
  }
  if (normalizedPattern.startsWith("*.")) {
    const suffix = normalizedPattern.slice(2);
    return normalizedDomain === suffix || normalizedDomain.endsWith(`.${suffix}`);
  }
  return normalizedDomain === normalizedPattern;
}
function normalizeServerUrlPattern2(rawPattern) {
  const rawValue = stripMarkdownLink(rawPattern).trim();
  if (rawValue.length === 0) {
    return void 0;
  }
  const cidrSlashIndex = rawValue.lastIndexOf("/");
  if (!rawValue.includes("://") && cidrSlashIndex > 0 && /^\d+$/.test(rawValue.slice(cidrSlashIndex + 1).trim())) {
    const normalizedIp = normalizeHost(rawValue.slice(0, cidrSlashIndex));
    if (normalizedIp.length > 0) {
      return `${normalizedIp}/${rawValue.slice(cidrSlashIndex + 1).trim()}`;
    }
  }
  const parsed = tryParseUrl3(rawValue);
  if (parsed) {
    return normalizeHost(parsed.hostname);
  }
  let value = rawValue;
  const schemeIndex = value.indexOf("://");
  if (schemeIndex !== -1) {
    value = value.slice(schemeIndex + 3);
  }
  const slashIndex = value.indexOf("/");
  if (slashIndex !== -1) {
    value = value.slice(0, slashIndex);
  }
  const normalized = normalizeHost(stripPort(value));
  if (normalized.length === 0) {
    return void 0;
  }
  if (normalized.startsWith("*.")) {
    const suffix = normalized.slice(2);
    if (suffix.length === 0 || suffix.includes("*") || suffix.includes("?")) {
      return void 0;
    }
    return normalized;
  }
  if (normalized.includes("*") || normalized.includes("?")) {
    return void 0;
  }
  return normalized;
}
function normalizeServerUrlHost(rawServerUrl) {
  const parsed = tryParseUrl3(rawServerUrl);
  if (parsed) {
    return normalizeHost(parsed.hostname);
  }
  const normalized = normalizeHost(rawServerUrl);
  return normalized.length > 0 ? normalized : void 0;
}
function matchesWildcardPattern2(pattern, stringToMatch) {
  if (!pattern.includes("*")) {
    return pattern === stringToMatch;
  }
  const escapedPattern = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const regexPattern = escapedPattern.replace(/\*/g, ".*");
  const regex = new RegExp(`^${regexPattern}$`);
  return regex.test(stringToMatch);
}
function matchesServerUrlPattern(pattern, serverUrl) {
  if (matchesWildcardPattern2(pattern, serverUrl)) {
    return true;
  }
  if (pattern.includes("://")) {
    let parsedPattern;
    let parsedServerUrl;
    try {
      parsedPattern = new URL(pattern);
      parsedServerUrl = new URL(serverUrl);
    } catch {
      return false;
    }
    if (parsedPattern.username !== "" || parsedPattern.password !== "" || parsedServerUrl.username !== "" || parsedServerUrl.password !== "" || parsedPattern.protocol !== parsedServerUrl.protocol || parsedPattern.port !== parsedServerUrl.port) {
      return false;
    }
    const normalizedPatternHost = normalizeHost(parsedPattern.hostname);
    const normalizedServerHost2 = normalizeHost(parsedServerUrl.hostname);
    if (!matchesDomainPattern3(normalizedServerHost2, normalizedPatternHost)) {
      return false;
    }
    return matchesWildcardPattern2(`${parsedPattern.pathname}${parsedPattern.search}`, `${parsedServerUrl.pathname}${parsedServerUrl.search}`);
  }
  const normalizedPattern = normalizeServerUrlPattern2(pattern);
  const normalizedServerHost = normalizeServerUrlHost(serverUrl);
  if (!normalizedPattern || !normalizedServerHost) {
    return false;
  }
  return matchesDomainPattern3(normalizedServerHost, normalizedPattern);
}
function getLegacyMcpServerNetworkAllowlistBlockInfo({
  isMcpAccessNetworkAllowlistEnabled,
  server,
  settings
}) {
  if (!isMcpAccessNetworkAllowlistEnabled || settings?.allowedMcpConfiguration?.requireMcpServersInTeamNetworkAllowlist !== true) {
    return {
      blocked: false
    };
  }
  return getMcpServerTeamNetworkAllowlistBlockInfo({
    failOpenWhenEmpty: true,
    server,
    settings
  });
}
function getMcpServerTeamNetworkAllowlistBlockInfo({
  failOpenWhenEmpty,
  server,
  settings
}) {
  if (settings?.allowedMcpConfiguration?.requireMcpServersInTeamNetworkAllowlist !== true || server.url === void 0) {
    return {
      blocked: false
    };
  }
  const networkAllowlist = (settings.networkAllowlist ?? []).map(entry => entry.trim()).filter(entry => entry.length > 0);
  if (networkAllowlist.length === 0 && failOpenWhenEmpty) {
    return {
      blocked: false
    };
  }
  if (isUrlAllowedByPatterns(server.url, networkAllowlist)) {
    return {
      blocked: false
    };
  }
  return {
    blocked: true,
    reason: "teamNetworkAllowlist",
    message: "Not on the team network allowlist"
  };
}
function matchesWildcard(pattern, stringToMatch) {
  if (!pattern.includes("*")) {
    return pattern === stringToMatch;
  }
  const escapedPattern = pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
  const regexPattern = escapedPattern.replace(/\*/g, ".*");
  const regex = new RegExp(`^${regexPattern}$`);
  return regex.test(stringToMatch);
}
function getConfiguredMcpAllowlistField2(value) {
  const trimmedValue = value?.trim();
  return trimmedValue && trimmedValue.length > 0 ? trimmedValue : void 0;
}
function matchesAllowedMcpServerEntry2(serverEntry, server) {
  const commandPattern = getConfiguredMcpAllowlistField2(serverEntry.command);
  const serverUrlPattern = getConfiguredMcpAllowlistField2(serverEntry.serverUrl);
  const hasCommandPattern = commandPattern !== void 0;
  const hasServerUrlPattern = serverUrlPattern !== void 0;
  if (!hasCommandPattern && !hasServerUrlPattern) {
    return false;
  }
  const passesCommandPolicy = commandPattern === void 0 || server.command !== void 0 && matchesWildcard(commandPattern, server.command);
  const passesServerUrlPolicy = serverUrlPattern === void 0 || server.url !== void 0 && matchesServerUrlPattern(serverUrlPattern, server.url);
  return passesCommandPolicy && passesServerUrlPolicy;
}
function isMcpServerBlockedByAdminPolicy(server, allowedMCPConfig, options2) {
  if (options2?.useCorePolicy === true) {
    return !isMcpServerAllowedByAdminPolicy(server, allowedMCPConfig);
  }
  if (allowedMCPConfig === void 0) {
    return false;
  }
  if (allowedMCPConfig.disableAll === true) {
    return true;
  }
  const allowedMcpServers = allowedMCPConfig.allowedMcpServers;
  if (allowedMcpServers.length === 0) {
    return false;
  }
  return !allowedMcpServers.some(serverEntry => matchesAllowedMcpServerEntry2(serverEntry, server));
}
function adminSandboxReadBoundaryFromProto(mode) {
  return mode === SandboxReadBoundaryMode.WORKSPACE ? "workspace" : "system";
}
function sandboxReadAllowlistPathsFromProto(boundary, paths) {
  if (boundary !== "workspace") {
    return [];
  }
  const normalized = [];
  const seen = new Set();
  for (const path57 of paths ?? []) {
    const trimmed = path57.trim();
    if (trimmed.length === 0 || seen.has(trimmed)) {
      continue;
    }
    seen.add(trimmed);
    normalized.push(trimmed);
  }
  return normalized;
}
var CACHE_EXPIRY_MS, CACHE_MAX_STALE_MS, BIGINT_ZERO3, BIGINT_EIGHT3, BIGINT_SIXTEEN3, IPV4_LOW_HEXTET_MASK3, ConnectTeamAdminSettingsProvider, StaleWhileRevalidateCache, CachedTeamSettingsService;
var init_team_settings_service = __esm({
  "../local-exec/dist/services/team-settings-service.js"() {
    "use strict";

    init_dist7();
    init_dist29();
    init_admin_mcp_tool_allowlist();
    init_dashboard_pb();
    CACHE_EXPIRY_MS = 5 * 60 * 1e3;
    CACHE_MAX_STALE_MS = 2 * CACHE_EXPIRY_MS;
    BIGINT_ZERO3 = BigInt(0);
    BIGINT_EIGHT3 = BigInt(8);
    BIGINT_SIXTEEN3 = BigInt(16);
    IPV4_LOW_HEXTET_MASK3 = BigInt(65535);
    ConnectTeamAdminSettingsProvider = class {
      constructor(dashboardClient) {
        this.dashboardClient = dashboardClient;
      }
      getTeamAdminSettings() {
        return this.dashboardClient.getTeamAdminSettingsOrEmptyIfNotInTeam(new GetTeamAdminSettingsRequest({}));
      }
      getTeamRepos() {
        return this.dashboardClient.getTeamReposOrEmptyIfNotInTeam(new GetTeamReposRequest({}));
      }
    };
    StaleWhileRevalidateCache = class {
      constructor(fetch2) {
        this.fetch = fetch2;
      }
      get() {
        const cached2 = this.cached;
        const age = cached2 === void 0 ? Infinity : Date.now() - cached2.fetchedAt;
        if (cached2 === void 0 || age > CACHE_MAX_STALE_MS) {
          this.cached = void 0;
          return this.refresh();
        }
        if (age > CACHE_EXPIRY_MS) {
          this.refresh().catch(() => {});
        }
        return Promise.resolve(cached2.value);
      }
      invalidate() {
        this.cached = void 0;
        this.inFlight = void 0;
      }
      refresh() {
        if (this.inFlight === void 0) {
          const inFlight = this.fetch().then(value => {
            if (this.inFlight === inFlight && (value !== void 0 || this.cached === void 0)) {
              this.cached = {
                value,
                fetchedAt: Date.now()
              };
            }
            return value;
          }).finally(() => {
            if (this.inFlight === inFlight) {
              this.inFlight = void 0;
            }
          });
          this.inFlight = inFlight;
        }
        return this.inFlight;
      }
    };
    CachedTeamSettingsService = class {
      constructor(teamAdminSettingsProvider, defaultAllowlistProvider, options2 = {}) {
        this.teamAdminSettingsProvider = teamAdminSettingsProvider;
        this.defaultAllowlistProvider = defaultAllowlistProvider;
        this.options = options2;
        this.lastFetchSucceeded = true;
        this.settings = new StaleWhileRevalidateCache(() => this.fetchSettings());
        this.teamRepos = new StaleWhileRevalidateCache(() => this.teamAdminSettingsProvider.getTeamRepos());
        this.defaultAllowlist = new StaleWhileRevalidateCache(() => this.fetchDefaultAllowlist());
        void this.getTeamAdminSettings();
      }
      invalidateCache() {
        this.settings.invalidate();
        this.defaultAllowlist.invalidate();
      }
      async fetchSettings() {
        try {
          const settings = await this.teamAdminSettingsProvider.getTeamAdminSettings();
          this.lastFetchSucceeded = true;
          return settings;
        } catch (error3) {
          this.lastFetchSucceeded = false;
          throw error3;
        }
      }
      getTeamAdminSettings() {
        return this.settings.get().catch(() => void 0);
      }
      async getDotCursorProtection() {
        const settings = await this.getTeamAdminSettings();
        return settings?.dotCursorProtection ?? true;
      }
      async getShouldBlockMcp() {
        const settings = await this.getTeamAdminSettings();
        if (settings?.autoRunControls?.enabled && settings?.autoRunControls?.disableMcpAutoRun) {
          return true;
        }
        return false;
      }
      async getDeleteFileProtection() {
        const settings = await this.getTeamAdminSettings();
        if (settings?.autoRunControls?.enabled && settings?.autoRunControls?.deleteFileProtection) {
          return true;
        }
        return false;
      }
      async getIsHeadlessDisabled() {
        return (await this.getHeadlessCliPolicy()).kind === "disabled";
      }
      async getHeadlessCliPolicy() {
        const settings = await this.getTeamAdminSettings();
        if (settings === void 0 && !this.lastFetchSucceeded) {
          return {
            kind: "unavailable"
          };
        }
        return settings?.cliSettings?.disableHeadless === true ? {
          kind: "disabled"
        } : {
          kind: "enabled"
        };
      }
      async getMcpServerBlockInfo(server) {
        const settings = await this.getTeamAdminSettings();
        const allowedMCPConfig = settings?.allowedMcpConfiguration;
        const overhaulEnabled = await this.isMcpSettingsOverhaulEnabled({
          disableExposureLog: true
        });
        if (allowedMCPConfig?.disableAll === true) {
          return {
            blocked: true,
            reason: "teamPolicy",
            message: "Blocked by team policy"
          };
        }
        if (overhaulEnabled) {
          if (isMcpServerBlockedByAdminPolicy(server, allowedMCPConfig, {
            useCorePolicy: true
          })) {
            return {
              blocked: true,
              reason: "teamPolicy",
              message: "Blocked by team policy"
            };
          }
          const config2 = await this.getMcpNetworkControlsConfig(server);
          const result = server.url === void 0 ? {
            allowed: true
          } : checkMcpNetworkUrl(server.url, config2);
          if (!result.allowed) {
            return {
              blocked: true,
              reason: "teamNetworkAllowlist",
              message: result.message
            };
          }
          const teamNetworkAllowlistBlockInfo = getMcpServerTeamNetworkAllowlistBlockInfo({
            failOpenWhenEmpty: false,
            server,
            settings
          });
          if (teamNetworkAllowlistBlockInfo.blocked) {
            return teamNetworkAllowlistBlockInfo;
          }
        } else {}
        if (!overhaulEnabled) {
          const legacyNetworkAllowlistBlockInfo = getLegacyMcpServerNetworkAllowlistBlockInfo({
            isMcpAccessNetworkAllowlistEnabled: await this.isMcpAccessNetworkAllowlistEnabled(),
            server,
            settings
          });
          if (legacyNetworkAllowlistBlockInfo.blocked) {
            return legacyNetworkAllowlistBlockInfo;
          }
        }
        return {
          blocked: false
        };
      }
      async getMcpNetworkControlsConfig(server) {
        const settings = await this.getTeamAdminSettings();
        const allowedMCPConfig = settings?.allowedMcpConfiguration;
        const overhaulEnabled = await this.isMcpSettingsOverhaulEnabled();
        if (overhaulEnabled) {
          const unsandboxUserExtensionStdio = process.platform === "win32" && (await this.isWin32UserExtensionStdioUnsandboxEnabled());
          return resolveMcpNetworkControlsConfigFromAdminPolicy({
            allowedMcpConfiguration: allowedMCPConfig,
            server,
            localAgentNetworkAllowlist: settings?.networkAllowlist,
            blockMessage: "Not on the team network allowlist",
            aggregateManagedServerNetworkAllowlists: false,
            stdioPlatform: process.platform,
            unsandboxUserExtensionStdio
          });
        }
        return {
          enabled: false,
          localAgentNetworkAllowlist: settings?.networkAllowlist,
          blockMessage: "Not on the team network allowlist"
        };
      }
      async isServerBlocked(server) {
        return (await this.getMcpServerBlockInfo(server)).blocked;
      }
      async getAutoRunControls() {
        const settings = await this.getTeamAdminSettings();
        if (!settings?.autoRunControls?.enabled) {
          return void 0;
        }
        return {
          enabled: settings.autoRunControls.enabled,
          allowed: settings.autoRunControls.allowed ?? [],
          blocked: settings.autoRunControls.blocked ?? [],
          enableAllowlistMode: settings.autoRunControls.enableAllowlistMode ?? true,
          enableRunEverything: settings.autoRunControls.enableRunEverything ?? false,
          enableSmartAuto: settings.autoRunControls.enableSmartAuto ?? true,
          mcpToolAllowlist: settings.autoRunControls.mcpToolAllowlist ?? []
        };
      }
      async isReadControlEnabled() {
        try {
          return (await this.options.isReadControlEnabled?.()) ?? true;
        } catch {
          return false;
        }
      }
      async isDenylistEnforcementKilled() {
        try {
          return (await this.options.isAdminCommandDenylistEnforcementKilled?.()) === true;
        } catch {
          return false;
        }
      }
      async getAdminCommandDenylist() {
        if (await this.isDenylistEnforcementKilled()) {
          return {
            rules: []
          };
        }
        const settings = await this.getTeamAdminSettings();
        return {
          rules: settings?.autoRunControls?.adminCommandDenylist?.rules ?? []
        };
      }
      async isMcpSettingsOverhaulEnabled(options2) {
        const enabled = this.options.isMcpSettingsOverhaulEnabled?.(options2);
        if (enabled === void 0) {
          return false;
        }
        return await enabled;
      }
      async isWin32UserExtensionStdioUnsandboxEnabled() {
        try {
          const enabled = this.options.isWin32UserExtensionStdioUnsandboxEnabled?.();
          if (enabled === void 0) {
            return false;
          }
          return await enabled;
        } catch {
          return false;
        }
      }
      async getMcpToolControls() {
        const settings = await this.getTeamAdminSettings();
        const allowedMCPConfig = settings?.allowedMcpConfiguration;
        if (allowedMCPConfig === void 0) {
          return void 0;
        }
        const mcpToolAllowlistOptions = resolveAdminMcpToolAllowlistConfig({
          autoRunControls: settings?.autoRunControls,
          allowedMcpServers: allowedMCPConfig?.allowedMcpServers
        });
        const hasAdminMcpOwner = mcpToolAllowlistOptions.policies.length > 0 || mcpToolAllowlistOptions.tools.length > 0;
        if (!hasAdminMcpOwner) {
          return void 0;
        }
        return {
          enabled: true,
          mcpToolAllowlist: mcpToolAllowlistOptions.tools,
          allowUserOverride: allowedMCPConfig?.allowUserOverrideMcpServers ?? false,
          serverPolicies: mcpToolAllowlistOptions.policies
        };
      }
      async getNetworkAccessControls() {
        const settings = await this.getTeamAdminSettings();
        if (settings === void 0 && !this.lastFetchSucceeded) {
          return {
            allowlist: [],
            denylist: [],
            available: false
          };
        }
        return {
          allowlist: settings?.networkAllowlist ?? [],
          denylist: settings?.networkDenylist ?? [],
          available: true
        };
      }
      async getSandboxingControls() {
        const settings = await this.getTeamAdminSettings();
        const controls = settings?.autoRunControls?.sandboxingControls;
        const readBoundary = adminSandboxReadBoundaryFromProto(controls?.sandboxReadBoundary);
        return {
          sandboxingDisabled: controls?.sandboxing === SandboxingMode.DISABLED,
          networkingDisabled: controls?.sandboxNetworking === NetworkingMode.ALWAYS_DISABLED,
          gitDisabled: controls?.sandboxGit === GitMode.ALWAYS_DISABLED,
          readBoundary,
          readAllowlistPaths: sandboxReadAllowlistPathsFromProto(readBoundary, controls?.sandboxReadAllowlistPaths),
          allowUserOverrideReadAllowlist: controls?.allowUserOverrideSandboxReadAllowlist !== false
        };
      }
      async isAttributionDisabledByAdmin() {
        const settings = await this.getTeamAdminSettings();
        if (settings === void 0 && !this.lastFetchSucceeded) {
          return true;
        }
        return settings?.attributionControls?.disableAttribution ?? false;
      }
      getDefaultNetworkAllowlist() {
        return this.defaultAllowlist.get().catch(() => ({
          allowlist: [],
          available: false
        }));
      }
      async fetchDefaultAllowlist() {
        if (!this.defaultAllowlistProvider) {
          return {
            allowlist: [],
            available: true
          };
        }
        const allowlist = await this.defaultAllowlistProvider.getDefaultNetworkAllowlist();
        return {
          allowlist,
          available: true
        };
      }
      getTeamRepos() {
        return this.teamRepos.get();
      }
      async isMcpAccessNetworkAllowlistEnabled() {
        return (await this.options.isMcpAccessNetworkAllowlistEnabled?.()) ?? false;
      }
    };
  }
});
var init_shell_manager = __esm({
  "../local-exec/dist/shell-manager.js"() {
    "use strict";
  }
});
var init_static_mcp_lease = __esm({
  "../local-exec/dist/static-mcp-lease.js"() {
    "use strict";
  }
});
var init_common11 = __esm({
  "../local-exec/dist/tests/common.js"() {
    "use strict";
  }
});
var init_webp_codec2 = __esm({
  "../local-exec/dist/webp-codec.js"() {
    "use strict";

    init_mac_webp();
  }
});
var init_dist30 = __esm({
  "../local-exec/dist/index.js"() {
    "use strict";

    init_mcp_tool_annotations();
    init_agent_data_cleanup();
    init_agent_store_conflict2();
    init_agent_store_conflict_drain_accessor();
    init_agent_store_conflict_journal();
    init_background_shell3();
    init_background_shell_served_urls();
    init_bare_git_workspace();
    init_canvas_diagnostics2();
    init_combined_mcp_lease();
    init_computer_use5();
    init_delete3();
    init_extra_tools_mcp_lease();
    init_fetch3();
    init_file_change_tracker();
    init_git_diff_parser();
    init_git_executor();
    init_grep3();
    init_detector();
    init_process();
    init_provider();
    init_indexed_grep_ignore();
    init_ls3();
    init_mcp8();
    init_mcp7();
    init_mcp_disk_catalog_read();
    init_mcp_disk_freshness_on_access();
    init_mcp_file_system_writer();
    init_mini_swe_agent_bash2();
    init_pending_decision_provider();
    init_pi();
    init_provider2();
    init_read4();
    init_record_screen3();
    init_request_context3();
    init_ripgrep_invocation_recorder();
    init_ripwalk_cache();
    init_sandbox_source_loader();
    init_admin_command_denylist2();
    init_cloud_rules_service();
    init_common8();
    init_agent_skills_catalog_cache();
    init_agent_skills_service();
    init_builtin_skills_sync_service();
    init_cursor_rules_service();
    init_managed_skills_sync_service();
    init_nested_extensibility();
    init_plugin_commands_service();
    init_plugin_hooks_service();
    init_plugin_mcp_service();
    init_plugins_service();
    init_recursive_file_discovery();
    init_skill_dedupe();
    init_skill_discovery();
    init_subagents_service();
    init_ignore_service();
    init_permissions_service();
    init_server_config_service();
    init_team_settings_service();
    init_shell4();
    init_shell_core();
    init_shell_manager();
    init_shell_stream3();
    init_static_mcp_lease();
    init_common11();
    init_webp_codec2();
    init_write4();
  }
});
function escapePromptXmlText(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var init_prompt_xml_escape = __esm({
  "../agent/dist/utils/prompt-xml-escape.js"() {
    "use strict";
  }
});
function isPreformattedResponseBody(text4) {
  return text4.includes("<response>") && text4.includes("</response>");
}
function neutralizeMetaParentWrapperTags(detail) {
  return detail.replace(new RegExp(`<\\/\\s*${META_PARENT_COMPLETION_TAG}\\s*>`, "gi"), `&lt;/${META_PARENT_COMPLETION_TAG}>`).replace(/<(\/?)\s*user_query\s*>/gi, "&lt;$1user_query>");
}
function normalizeMetaParentResponseBody(rawText) {
  const trimmedText = rawText.trim();
  if (isPreformattedResponseBody(trimmedText)) {
    return neutralizeMetaParentWrapperTags(trimmedText);
  }
  const escapedText = escapePromptXmlText(trimmedText);
  return ["<response>", escapedText.length > 0 ? escapedText : "No output", "</response>"].join("\n");
}
var META_PARENT_COMPLETION_TAG, META_PARENT_COMPLETION_OPEN_TAG, META_PARENT_COMPLETION_CLOSE_TAG, META_PARENT_COMPLETION_SYSTEM_REMINDER;
var init_meta_parent_completion_protocol = __esm({
  "../agent/dist/utils/meta-parent-completion-protocol.js"() {
    "use strict";

    init_prompt_xml_escape();
    META_PARENT_COMPLETION_TAG = "agent_notification";
    META_PARENT_COMPLETION_OPEN_TAG = `<${META_PARENT_COMPLETION_TAG}>`;
    META_PARENT_COMPLETION_CLOSE_TAG = `</${META_PARENT_COMPLETION_TAG}>`;
    META_PARENT_COMPLETION_SYSTEM_REMINDER = `<system_reminder>
Do not reiterate or repeat the contents of this agent notification to the user unless asked to do so.

Follow your instructions for Handling subagent notifications.
</system_reminder>`;
  }
});