var In,
  Nn,
  ar,
  Ot,
  T1,
  Mn,
  O1,
  Fn,
  $n,
  jn = E({
    "argv.js"() {
      "use strict";

      w(), In = Mo(tl(), 1), X(), Vt(), Nn = {
        o: b(1860, null),
        e: b(1861, null),
        t: b(1862, null)
      }, ar = ["tunnel"], Ot = {
        tunnel: {
          type: "subcommand",
          description: "Make the current machine accessible from vscode.dev or other machines through a secure tunnel",
          options: {
            "cli-data-dir": {
              type: "string",
              args: "dir",
              description: b(1863, null)
            },
            "disable-telemetry": {
              type: "boolean"
            },
            "telemetry-level": {
              type: "string"
            },
            user: {
              type: "subcommand",
              options: {
                login: {
                  type: "subcommand",
                  options: {
                    provider: {
                      type: "string"
                    },
                    "access-token": {
                      type: "string"
                    }
                  }
                }
              }
            }
          }
        },
        diff: {
          type: "boolean",
          cat: "o",
          alias: "d",
          args: ["file", "file"],
          description: b(1864, null)
        },
        merge: {
          type: "boolean",
          cat: "o",
          alias: "m",
          args: ["path1", "path2", "base", "result"],
          description: b(1865, null)
        },
        add: {
          type: "boolean",
          cat: "o",
          alias: "a",
          args: "folder",
          description: b(1866, null)
        },
        remove: {
          type: "boolean",
          cat: "o",
          args: "folder",
          description: b(1867, null)
        },
        goto: {
          type: "boolean",
          cat: "o",
          alias: "g",
          args: "file:line[:character]",
          description: b(1868, null)
        },
        "new-window": {
          type: "boolean",
          cat: "o",
          alias: "n",
          description: b(1869, null)
        },
        "reuse-window": {
          type: "boolean",
          cat: "o",
          alias: "r",
          description: b(1870, null)
        },
        "suppress-popups-on-startup": {
          type: "boolean",
          cat: "o",
          description: b(1871, null)
        },
        "web-worker-exthost": {
          type: "boolean",
          cat: "o",
          description: b(1872, null)
        },
        glass: {
          type: "boolean",
          cat: "o",
          description: b(1873, null)
        },
        classic: {
          type: "boolean",
          cat: "o",
          description: b(1874, null)
        },
        wait: {
          type: "boolean",
          cat: "o",
          alias: "w",
          description: b(1875, null)
        },
        waitMarkerFilePath: {
          type: "string"
        },
        locale: {
          type: "string",
          cat: "o",
          args: "locale",
          description: b(1876, null)
        },
        "user-data-dir": {
          type: "string",
          cat: "o",
          args: "dir",
          description: b(1877, null)
        },
        "local-mode-data-import-token": {
          type: "string"
        },
        profile: {
          type: "string",
          cat: "o",
          args: "profileName",
          description: b(1878, null)
        },
        help: {
          type: "boolean",
          cat: "o",
          alias: "h",
          description: b(1879, null)
        },
        "extensions-dir": {
          type: "string",
          deprecates: ["extensionHomePath"],
          cat: "e",
          args: "dir",
          description: b(1880, null)
        },
        "extensions-download-dir": {
          type: "string"
        },
        "builtin-extensions-dir": {
          type: "string"
        },
        "list-extensions": {
          type: "boolean",
          cat: "e",
          description: b(1881, null)
        },
        "show-versions": {
          type: "boolean",
          cat: "e",
          description: b(1882, null)
        },
        category: {
          type: "string",
          allowEmptyValue: !0,
          cat: "e",
          description: b(1883, null),
          args: "category"
        },
        "install-extension": {
          type: "string[]",
          cat: "e",
          args: "ext-id | path",
          description: b(1884, null)
        },
        "pre-release": {
          type: "boolean",
          cat: "e",
          description: b(1885, null)
        },
        "uninstall-extension": {
          type: "string[]",
          cat: "e",
          args: "ext-id",
          description: b(1886, null)
        },
        "update-extensions": {
          type: "boolean",
          cat: "e",
          description: b(1887, null)
        },
        "enable-proposed-api": {
          type: "string[]",
          allowEmptyValue: !0,
          cat: "e",
          args: "ext-id",
          description: b(1888, null)
        },
        "add-mcp": {
          type: "string[]",
          cat: "o",
          args: "json",
          description: b(1889, null)
        },
        version: {
          type: "boolean",
          cat: "t",
          alias: "v",
          description: b(1890, null)
        },
        verbose: {
          type: "boolean",
          cat: "t",
          global: !0,
          description: b(1891, null)
        },
        log: {
          type: "string[]",
          cat: "t",
          args: "level",
          global: !0,
          description: b(1892, null)
        },
        status: {
          type: "boolean",
          alias: "s",
          cat: "t",
          description: b(1893, null)
        },
        "prof-startup": {
          type: "boolean",
          cat: "t",
          description: b(1894, null)
        },
        "prof-append-timers": {
          type: "string"
        },
        "prof-duration-markers": {
          type: "string[]"
        },
        "prof-duration-markers-file": {
          type: "string"
        },
        "no-cached-data": {
          type: "boolean"
        },
        "prof-startup-prefix": {
          type: "string"
        },
        "prof-v8-extensions": {
          type: "boolean"
        },
        "disable-extensions": {
          type: "boolean",
          deprecates: ["disableExtensions"],
          cat: "t",
          description: b(1895, null)
        },
        "disable-extension": {
          type: "string[]",
          cat: "t",
          args: "ext-id",
          description: b(1896, null)
        },
        sync: {
          type: "string",
          cat: "t",
          description: b(1897, null),
          args: ["on | off"]
        },
        "inspect-extensions": {
          type: "string",
          allowEmptyValue: !0,
          deprecates: ["debugPluginHost"],
          args: "port",
          cat: "t",
          description: b(1898, null)
        },
        "inspect-brk-extensions": {
          type: "string",
          allowEmptyValue: !0,
          deprecates: ["debugBrkPluginHost"],
          args: "port",
          cat: "t",
          description: b(1899, null)
        },
        "disable-lcd-text": {
          type: "boolean",
          cat: "t",
          description: b(1900, null)
        },
        "disable-gpu": {
          type: "boolean",
          cat: "t",
          description: b(1901, null)
        },
        "disable-chromium-sandbox": {
          type: "boolean",
          cat: "t",
          description: b(1902, null)
        },
        sandbox: {
          type: "boolean"
        },
        "locate-shell-integration-path": {
          type: "string",
          cat: "t",
          args: ["shell"],
          description: b(1903, null)
        },
        telemetry: {
          type: "boolean",
          cat: "t",
          description: b(1904, null)
        },
        remote: {
          type: "string",
          allowEmptyValue: !0
        },
        "folder-uri": {
          type: "string[]",
          cat: "o",
          args: "uri"
        },
        "file-uri": {
          type: "string[]",
          cat: "o",
          args: "uri"
        },
        "locate-extension": {
          type: "string[]"
        },
        extensionDevelopmentPath: {
          type: "string[]"
        },
        extensionDevelopmentKind: {
          type: "string[]"
        },
        extensionTestsPath: {
          type: "string"
        },
        extensionEnvironment: {
          type: "string"
        },
        debugId: {
          type: "string"
        },
        debugRenderer: {
          type: "boolean"
        },
        "inspect-ptyhost": {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-brk-ptyhost": {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-search": {
          type: "string",
          deprecates: ["debugSearch"],
          allowEmptyValue: !0
        },
        "inspect-brk-search": {
          type: "string",
          deprecates: ["debugBrkSearch"],
          allowEmptyValue: !0
        },
        "inspect-sharedprocess": {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-brk-sharedprocess": {
          type: "string",
          allowEmptyValue: !0
        },
        "export-default-configuration": {
          type: "string"
        },
        "install-source": {
          type: "string"
        },
        "enable-smoke-test-driver": {
          type: "boolean"
        },
        "telemetry-source": {
          type: "string"
        },
        "smoke-test-use-real-agent-http": {
          type: "boolean"
        },
        "smoke-test-nal-stream-timeout-ms": {
          type: "string"
        },
        "smoke-test-nal-endless-retries": {
          type: "boolean"
        },
        "smoke-test-nal-retry-delay-ms": {
          type: "string"
        },
        "debug-slow-window-unload-ms": {
          type: "string"
        },
        headless: {
          type: "boolean"
        },
        "test-backend-url": {
          type: "string"
        },
        "test-feature-flags": {
          type: "string"
        },
        "test-experiments": {
          type: "string"
        },
        "test-dynamic-configs": {
          type: "string"
        },
        "test-layers": {
          type: "string"
        },
        "test-composer-chat-script": {
          type: "string"
        },
        logExtensionHostCommunication: {
          type: "boolean"
        },
        "skip-release-notes": {
          type: "boolean"
        },
        "skip-welcome": {
          type: "boolean"
        },
        "skip-onboarding": {
          type: "boolean"
        },
        "override-cursor-auth-token": {
          type: "string"
        },
        "disable-telemetry": {
          type: "boolean"
        },
        "disable-updates": {
          type: "boolean"
        },
        "agent-harness-trust-dev-key": {
          type: "boolean"
        },
        "use-inmemory-secretstorage": {
          type: "boolean",
          deprecates: ["disable-keytar"]
        },
        "password-store": {
          type: "string"
        },
        "disable-workspace-trust": {
          type: "boolean"
        },
        "disable-crash-reporter": {
          type: "boolean"
        },
        "crash-reporter-directory": {
          type: "string"
        },
        "crash-reporter-id": {
          type: "string"
        },
        "skip-add-to-recently-opened": {
          type: "boolean"
        },
        "open-url": {
          type: "boolean"
        },
        "file-write": {
          type: "boolean"
        },
        "file-chmod": {
          type: "boolean"
        },
        "install-builtin-extension": {
          type: "string[]"
        },
        force: {
          type: "boolean"
        },
        "do-not-sync": {
          type: "boolean"
        },
        "do-not-include-pack-dependencies": {
          type: "boolean"
        },
        trace: {
          type: "boolean"
        },
        "trace-memory-infra": {
          type: "boolean"
        },
        "trace-category-filter": {
          type: "string"
        },
        "trace-options": {
          type: "string"
        },
        "preserve-env": {
          type: "boolean"
        },
        "force-user-env": {
          type: "boolean"
        },
        "force-disable-user-env": {
          type: "boolean"
        },
        "open-devtools": {
          type: "boolean"
        },
        "enable-react-devtools": {
          type: "boolean"
        },
        "disable-react-devtools": {
          type: "boolean"
        },
        "react-production-bundles": {
          type: "boolean"
        },
        "react-performance-tracks": {
          type: "boolean"
        },
        "shadow-window-for-workspace-id": {
          type: "string"
        },
        "is-vm-daemon-parallel-process": {
          type: "boolean"
        },
        "disable-gpu-sandbox": {
          type: "boolean"
        },
        logsPath: {
          type: "string"
        },
        "__enable-file-policy": {
          type: "boolean"
        },
        continueOn: {
          type: "string"
        },
        "enable-coi": {
          type: "boolean"
        },
        "unresponsive-sample-interval": {
          type: "string"
        },
        "unresponsive-sample-period": {
          type: "string"
        },
        "no-proxy-server": {
          type: "boolean"
        },
        "no-sandbox": {
          type: "boolean",
          alias: "sandbox"
        },
        "proxy-server": {
          type: "string"
        },
        "proxy-bypass-list": {
          type: "string"
        },
        "proxy-pac-url": {
          type: "string"
        },
        "js-flags": {
          type: "string"
        },
        inspect: {
          type: "string",
          allowEmptyValue: !0
        },
        "inspect-brk": {
          type: "string",
          allowEmptyValue: !0
        },
        nolazy: {
          type: "boolean"
        },
        "force-device-scale-factor": {
          type: "string"
        },
        "force-renderer-accessibility": {
          type: "boolean"
        },
        "ignore-certificate-errors": {
          type: "boolean"
        },
        "allow-insecure-localhost": {
          type: "boolean"
        },
        "log-net-log": {
          type: "string"
        },
        vmodule: {
          type: "string"
        },
        _urls: {
          type: "string[]"
        },
        "disable-dev-shm-usage": {
          type: "boolean"
        },
        "profile-temp": {
          type: "boolean"
        },
        "ozone-platform": {
          type: "string"
        },
        "enable-tracing": {
          type: "string"
        },
        "trace-startup-format": {
          type: "string"
        },
        "trace-startup-file": {
          type: "string"
        },
        "trace-startup-duration": {
          type: "string"
        },
        "xdg-portal-required-version": {
          type: "string"
        },
        hmr: {
          type: "boolean"
        },
        chat: {
          type: "boolean",
          cat: "o",
          description: b(1905, null)
        },
        _: {
          type: "string[]"
        }
      }, T1 = {
        type: "subcommand",
        description: "Interact with chat threads in a running Cursor desktop app.",
        options: {
          json: {
            type: "boolean",
            description: "Machine-readable output"
          },
          force: {
            type: "boolean",
            description: "Submit immediately, interrupting a running turn (send)"
          },
          stdin: {
            type: "boolean",
            description: "Read message text from stdin (send)"
          },
          help: {
            type: "boolean",
            alias: "h",
            description: "Print usage"
          },
          _: {
            type: "string[]"
          }
        }
      }, Mn = {
        agent: {
          type: "subcommand",
          description: "Start the Cursor agent in your terminal.",
          options: {}
        },
        desktop: T1
      }, O1 = {
        ...Ot,
        ...Mn
      }, Fn = {
        ...Ot,
        desktop: T1
      }, $n = {
        onUnknownOption: () => {},
        onMultipleValues: () => {},
        onEmptyValue: () => {},
        onDeprecatedOption: () => {}
      };
    }
  }),
  ll = E({
    "telemetrySource.js"() {
      "use strict";

      w();
    }
  });
import cl from "assert";
function Wn(e, t, r) {
  const s = (c, h) => {
      console.warn(b(1915, null, c, h));
    },
    i = c => {
      console.warn(b(1916, null, c));
    },
    n = (c, h) => {
      console.warn(b(1917, null, c, h));
    },
    a = c => ({
      onUnknownOption: h => {
        ar.includes(c) || console.warn(b(1918, null, h, c));
      },
      onMultipleValues: s,
      onEmptyValue: i,
      onDeprecatedOption: n,
      getSubcommandReporter: ar.includes(c) ? a : void 0
    }),
    l = Ln(e, r, t ? {
      onUnknownOption: c => {
        console.warn(b(1919, null, c));
      },
      onMultipleValues: s,
      onEmptyValue: i,
      onDeprecatedOption: n,
      getSubcommandReporter: a
    } : void 0);
  return l.goto && l._.forEach(c => cl(/^(\w:)?[^:]+(:\d*){0,2}:?$/.test(c), b(1920, null))), l;
}
function ul(e) {
  const t = e.findIndex(r => !/^-/.test(r));
  if (t > -1) return [...e.slice(0, t), ...e.slice(t + 1)];
}
function L1(e) {
  let [,, ...t] = e;
  return process.env.VSCODE_DEV && (t = ul(t) || []), t;
}
function hl(e) {
  return Wn(L1(e), !0, Ot);
}
function fl(e) {
  return L1(e).find(r => r.length > 0 && r[0] !== "-") === "desktop";
}
function dl(e) {
  return Wn(L1(e), !0, Fn);
}
function je(e, ...t) {
  const r = e.indexOf("--");
  return r === -1 ? e.push(...t) : e.splice(r, 0, ...t), e;
}
var pl = E({
  "argvHelper.js"() {
    "use strict";

    w(), Vt(), ll(), jn();
  }
});
function Un(e) {
  return typeof e == "string" && e.length > 0;
}
function Bn(e) {
  const t = e.trim();
  return t.length > 0 && (Gn.test(t) || t.length >= 36);
}
function ml({
  homeDir: e,
  envOverride: t
}) {
  return t !== void 0 ? t : `${e.replace(/[\\/]+$/, "")}/.cursor/desktop-bridge`;
}
function qn(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function lr(e) {
  return typeof e == "string" && e.length > 0;
}
function gl(e) {
  if (!(!qn(e) || typeof e.protocolVersion != "number" || !Number.isInteger(e.protocolVersion) || typeof e.pid != "number" || !Number.isInteger(e.pid) || e.pid <= 0 || !lr(e.socketPath) || typeof e.token != "string" || !/^[0-9a-f]{64}$/.test(e.token) || !lr(e.appName) || !lr(e.appVersion) || !lr(e.userDataDir) || typeof e.createdAt != "number" || !Number.isFinite(e.createdAt) || e.createdAt < 0)) return {
    protocolVersion: e.protocolVersion,
    pid: e.pid,
    socketPath: e.socketPath,
    token: e.token,
    appName: e.appName,
    appVersion: e.appVersion,
    userDataDir: e.userDataDir,
    createdAt: e.createdAt
  };
}
function _l(e) {
  return e === "local" || e === "cloud" || e === "draft" || e === "claude-code";
}
function yl(e) {
  return e === "idle" || e === "running" || e === "completed" || e === "error" || e === "unknown";
}
function vl(e) {
  if (!(!qn(e) || !Un(e.id) || typeof e.title != "string" || !_l(e.source) || !yl(e.status) || typeof e.lastUpdatedAt != "number" || !Number.isFinite(e.lastUpdatedAt) || typeof e.windowId != "number" || !Number.isInteger(e.windowId))) return {
    id: e.id,
    title: e.title,
    source: e.source,
    status: e.status,
    lastUpdatedAt: e.lastUpdatedAt,
    windowId: e.windowId
  };
}
var Vn,
  wl,
  zn,
  Gn,
  bl = E({
    "desktop-bridge.ts"() {
      "use strict";

      w(), Vn = 1, wl = 256 * 1024, zn = 200, Gn = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    }
  }),
  Hn,
  Cl,
  Kn,
  El,
  Jn,
  Sl,
  Qn,
  Al,
  Yn,
  kl,
  Zn,
  Pl,
  Xn,
  Dl,
  eo,
  Tl,
  to,
  Ol,
  Ll = E({
    "permissions.ts"() {
      "use strict";

      w(), Hn = {
        ReadSpend: "team.spend.read",
        ReadTeamMemberSpend: "team.member_spend.read",
        ReadPrivacyMode: "team.privacy_mode.read",
        ReadSsoConfiguration: "team.sso.read",
        ReadTeamRules: "team.rules.read",
        ManageTeamRules: "team.rules.manage",
        ReadTeamHooks: "team.hooks.read",
        ManageTeamHooks: "team.hooks.manage",
        ReadCommitMetrics: "team.commit_metrics.read",
        ManageDirectoryGroups: "team.directory_groups.manage",
        ManageProtectedGitScopes: "team.protected_git_scopes.manage",
        ReadBackgroundComposers: "team.background_composers.read",
        ListTeamBackgroundComposers: "team.background_composers.list",
        ManageTeamBackgroundComposers: "team.background_composers.manage",
        ManageFullSelfDriving: "team.full_self_driving.manage",
        ManagePublicProfileSettings: "team.public_profile_settings.manage",
        ManageMemberSpendLimits: "team.member_spend_limits.manage",
        ManageTeamMcpServers: "team.mcp_servers.manage",
        ManageScimConfiguration: "team.scim_configuration.manage",
        ManageBillingGroups: "team.billing_groups.manage",
        ReadGroups: "team.groups.read",
        ManageGroups: "team.groups.manage",
        ReadTeamMembers: "team.members.read",
        ManageTeamMembers: "team.members.manage",
        ReadTeamMembership: "team.membership.read",
        ReadTeamInvites: "team.invites.read",
        ManageTeamInvites: "team.invites.manage",
        ManageTeamApiKeys: "team.api_keys.manage",
        ReadTeamRepos: "team.repos.read",
        ManageTeamRepos: "team.repos.manage",
        ReadTeamSettings: "team.settings.read",
        ManageTeamSettings: "team.settings.manage",
        ReadTeamBilling: "team.billing.read",
        ManageTeamBilling: "team.billing.manage",
        ReadAuditLogs: "team.audit_logs.read",
        ReadTeamAnalytics: "team.analytics.read",
        ManageTeamAnalytics: "team.analytics.manage",
        ManageTeamPrivacy: "team.privacy.manage",
        ReadTeamCommands: "team.commands.read",
        ManageTeamCommands: "team.commands.manage",
        ReadBugbot: "team.bugbot.read",
        ManageBugbot: "team.bugbot.manage",
        ReadTeamSharingSettings: "team.sharing_settings.read",
        ManageTeamSharingSettings: "team.sharing_settings.manage",
        ManageTeamBackgroundAgentSettings: "team.background_agent_settings.manage",
        ReadTeamPlugins: "team.plugins.read",
        ManageTeamPlugins: "team.plugins.manage",
        ReadTeamIntegrations: "team.integrations.read",
        ManageTeamIntegrations: "team.integrations.manage",
        ReadDataExports: "team.data_exports.read",
        ReadGithubIdentityMappings: "team.github_identity_mappings.read"
      }, Cl = Object.values(Hn), Kn = {
        ReadMembers: "organization.members.read",
        WriteMembers: "organization.members.write",
        ManageMemberships: "organization.memberships.manage",
        ManageOrganization: "organization.manage",
        ManageTeams: "organization.teams.manage",
        ReadGroups: "organization.groups.read",
        ManageGroups: "organization.groups.manage",
        ManageApiKeys: "organization.api_keys.manage",
        ManageIdentityProviders: "organization.identity_providers.manage",
        ReadSpend: "organization.spend.read",
        ReadAuditLogs: "organization.audit_logs.read",
        ReadBilling: "organization.billing.read",
        ManagePrivateInference: "organization.private_inference.manage"
      }, El = Object.values(Kn), Jn = {
        ReadAgentStore: "agent_store.read",
        WriteAgentStore: "agent_store.write",
        ShareAgentStore: "agent_store.share"
      }, Sl = Object.values(Jn), Qn = {
        ReadAgentStoreShare: "agent_store_share.read"
      }, Al = Object.values(Qn), Yn = {
        ReadGrokBotTemplate: "grok_bot_template.read",
        WriteGrokBotTemplate: "grok_bot_template.write",
        ShareGrokBotTemplate: "grok_bot_template.share",
        DeleteGrokBotTemplate: "grok_bot_template.delete"
      }, kl = Object.values(Yn), Zn = {
        ManageGrokBotAgent: "grok_bot_agent.manage",
        UseGrokBotAgent: "grok_bot_agent.use",
        ViewGrokBotAgent: "grok_bot_agent.view",
        ShareGrokBotAgent: "grok_bot_agent.share"
      }, Pl = Object.values(Zn), Xn = {
        ManageKeyring: "keyring.manage",
        AttachKeyring: "keyring.attach"
      }, Dl = Object.values(Xn), eo = {
        ManageEnvironmentSecurity: "environment.security.manage",
        ManageEnvironmentWorkload: "environment.workload.manage",
        UseEnvironment: "environment.use"
      }, Tl = Object.values(eo), to = {
        ReadAgentServeDeployment: "agent_serve_deployment.read",
        DeployAgentServeDeployment: "agent_serve_deployment.deploy",
        ManageAgentServeDeploymentSecrets: "agent_serve_deployment.secrets",
        ManageAgentServeDeploymentAccess: "agent_serve_deployment.manage_access"
      }, Ol = Object.values(to);
    }
  }),
  Rl = E({
    "index.ts"() {
      w(), bl(), Ll();
    }
  });
import { readdir as xl, readFile as Il } from "fs/promises";
import { request as Nl } from "http";
import { homedir as Ml } from "os";
import { join as Fl } from "path";
function cr(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function ro(e) {
  return cr(e) && typeof e.code == "string" ? e.code : void 0;
}
function $l(e) {
  try {
    return process.kill(e, 0), !0;
  } catch (t) {
    return ro(t) === "EPERM";
  }
}
async function so(e, t, r) {
  const s = new Array(e.length);
  let i = 0;
  const n = Array.from({
    length: Math.min(t, e.length)
  }, async () => {
    for (; i < e.length;) {
      const a = i++;
      s[a] = await r(e[a]);
    }
  });
  return await Promise.all(n), s;
}
function jl(e) {
  if (!cr(e) || !Array.isArray(e.threads)) return;
  const t = [];
  for (const r of e.threads) {
    const s = vl(r);
    if (!s) return;
    t.push(s);
  }
  return {
    threads: t
  };
}
function Wl(e) {
  if (!(!cr(e) || typeof e.status != "string")) switch (e.status) {
    case "submitted":
    case "queued":
      return !Un(e.threadId) || typeof e.windowId != "number" || !Number.isInteger(e.windowId) || typeof e.threadTitle != "string" ? void 0 : {
        status: e.status,
        threadId: e.threadId,
        windowId: e.windowId,
        threadTitle: e.threadTitle
      };
    case "unknown-thread":
      return {
        status: "unknown-thread"
      };
    case "timeout":
      return {
        status: "timeout"
      };
    case "not-sendable":
      return typeof e.reason == "string" ? {
        status: "not-sendable",
        reason: e.reason
      } : void 0;
    case "error":
      return typeof e.message == "string" ? {
        status: "error",
        message: e.message
      } : void 0;
    default:
      return;
  }
}
function io(e, t) {
  const r = cr(t.body) && typeof t.body.error == "string" ? `: ${t.body.error}` : "";
  return new Error(`${e.label} desktop bridge returned HTTP ${t.statusCode}${r}`);
}
function no(e, t) {
  const r = JSON.stringify(t);
  return new Promise((s, i) => {
    const n = Nl({
      socketPath: e.discovery.socketPath,
      path: "/",
      method: "POST",
      headers: {
        authorization: `Bearer ${e.discovery.token}`,
        "content-type": "application/json",
        "content-length": Buffer.byteLength(r)
      }
    }, a => {
      const o = [];
      a.on("data", l => {
        const c = Buffer.isBuffer(l) ? l : Buffer.from(l);
        o.push(c);
      }), a.on("error", i), a.on("end", () => {
        let l;
        try {
          l = JSON.parse(Buffer.concat(o).toString("utf8"));
        } catch {
          i(new Error(`${e.label} desktop bridge returned invalid JSON`));
          return;
        }
        s({
          statusCode: a.statusCode ?? 500,
          body: l
        });
      });
    });
    n.setTimeout(ao, () => {
      n.destroy(new Error(`${e.label} desktop bridge request timed out`));
    }), n.on("error", i), n.end(r);
  });
}
async function Ul() {
  try {
    return (await R1()).length > 0;
  } catch {
    return !1;
  }
}
async function R1() {
  const e = ml({
    homeDir: Ml(),
    envOverride: process.env.CURSOR_DESKTOP_BRIDGE_DIR
  });
  let t;
  try {
    t = await xl(e, {
      withFileTypes: !0
    });
  } catch (i) {
    if (ro(i) === "ENOENT") return [];
    throw i;
  }
  const r = t.filter(i => i.isFile() && i.name.endsWith(".json"));
  return (await so(r, x1, async i => {
    const n = Fl(e, i.name);
    try {
      const a = JSON.parse(await Il(n, "utf8")),
        o = gl(a);
      return !o || o.protocolVersion !== Vn || !$l(o.pid) ? void 0 : {
        discovery: o,
        label: `${o.appName} ${o.appVersion}`
      };
    } catch {
      return;
    }
  })).filter(i => i !== void 0);
}
async function Bl(e) {
  const t = await no(e, {
    type: "listThreads"
  });
  if (t.statusCode !== 200) throw io(e, t);
  const r = jl(t.body);
  if (!r) throw new Error(`${e.label} desktop bridge returned invalid threads`);
  return r.threads.map(s => ({
    ...s,
    instance: e
  }));
}
async function oo(e) {
  const t = await so(e, x1, async s => {
      try {
        return {
          status: "success",
          threads: await Bl(s)
        };
      } catch {
        return {
          status: "failure",
          instanceLabel: s.label
        };
      }
    }),
    r = t.flatMap(s => s.status === "failure" ? [s.instanceLabel] : []);
  if (e.length > 0 && r.length === e.length) throw new Error(`all desktop instances failed to list threads: ${r.join(", ")}`);
  return t.flatMap(s => s.status === "success" ? s.threads : []).sort((s, i) => i.lastUpdatedAt - s.lastUpdatedAt).slice(0, zn);
}
function ql(e) {
  return e.reduce((t, r) => r.lastUpdatedAt > t.lastUpdatedAt ? r : t);
}
function Vl(e) {
  const t = e.trim();
  return Bn(t) ? t.toLowerCase() : t;
}
function zl(e, t) {
  const r = t;
  return e.map(s => ({
    id: r,
    title: r,
    source: "local",
    status: "idle",
    lastUpdatedAt: 0,
    windowId: 0,
    instance: s
  }));
}
async function Gl(e, t) {
  const r = Vl(t);
  if (r.length === 0) throw new ur(r);
  const s = await oo(e),
    i = s.filter(a => a.id === r);
  if (i.length >= 1) return [ql(i)];
  const n = s.filter(a => a.id.startsWith(r));
  if (n.length === 1) return [n[0]];
  if (n.length > 1) throw new I1(r, n);
  if (Bn(r)) return zl(e, r);
  throw new ur(r);
}
async function Hl(e, t, r) {
  const s = await no(e.instance, {
      type: "sendMessage",
      threadId: e.id,
      text: t,
      force: r.force
    }),
    i = Wl(s.body);
  if (s.statusCode !== 200) {
    if (i?.status === "error") return i;
    throw io(e.instance, s);
  }
  if (!i) throw new Error(`${e.instance.label} desktop bridge returned an invalid send result`);
  return i;
}
async function Kl(e, t, r, s = Hl) {
  if (e.length === 0) throw new Error("Failed to send to any desktop instance");
  let i = e[0],
    n,
    a;
  const o = l => {
    switch (l.status) {
      case "submitted":
      case "queued":
      case "timeout":
        return 4;
      case "not-sendable":
      case "error":
        return 3;
      case "unknown-thread":
        return 1;
      default:
        return 0;
    }
  };
  for (const l of e) try {
    const c = await s(l, t, {
      force: r.force
    });
    if (i = l, c.status === "submitted" || c.status === "queued" || c.status === "timeout") {
      n = c;
      break;
    }
    if ((!n || o(c) >= o(n)) && (n = c), c.status === "not-sendable" || c.status === "error" || e.length === 1) break;
  } catch (c) {
    if (a = c, n = void 0, e.length === 1) throw c;
    continue;
  }
  if (!n) throw a ?? new Error("Failed to send to any desktop instance");
  return {
    thread: i,
    response: n
  };
}
var x1,
  ao,
  ur,
  I1,
  Jl = E({
    "desktopBridgeCliClient.js"() {
      "use strict";

      w(), Rl(), x1 = 4, ao = 1e4, ur = class extends Error {
        constructor(e) {
          super(`Unknown desktop thread ref "${e}"`), this.name = "UnknownThreadRefError", this.ref = e;
        }
      }, I1 = class extends Error {
        constructor(e, t) {
          super(`Desktop thread ref "${e}" is ambiguous`), this.name = "AmbiguousThreadRefError", this.ref = e, this.candidates = [...t];
        }
      };
    }
  });
function Ze(e) {
  process.stdout.write(`${e}
`);
}
function hr(e) {
  process.stderr.write(`${e}
`);
}
function ge(e, t) {
  e ? Ze(JSON.stringify({
    status: "error",
    message: t
  }, null, 2)) : hr(`error: ${t}`), process.exitCode = 1;
}
function Ql(e) {
  const t = /\x1B(?:\][^\u0007\x1B]*(?:\u0007|\x1B\\)|\[[0-?]*[ -/]*[@-~]|[@-Z\\-_])/g;
  return e.replace(t, "").replace(/[\x00-\x1F\x7F-\x9F]/g, "");
}
function Yl(e, t) {
  const r = e.map((n, a) => {
      let o = n.length;
      for (const l of t) o = Math.max(o, (l[a] ?? "").length);
      return o;
    }),
    s = (n, a) => `${n}${" ".repeat(Math.max(0, a - n.length))}`,
    i = n => n.map((a, o) => s(a, r[o])).join("  ").trimEnd();
  return [i(e), ...t.map(i)].join(`
`);
}
function Zl(e) {
  const {
    instance: t,
    ...r
  } = e;
  return {
    ...r,
    instance: {
      label: t.label,
      appName: t.discovery.appName,
      appVersion: t.discovery.appVersion,
      userDataDir: t.discovery.userDataDir
    }
  };
}
function Xl(e) {
  return Yl(["THREAD ID", "TITLE", "SOURCE", "STATUS", "WHERE"], e.map(t => [t.id, Ql(t.title || "(untitled)"), t.source, t.status, t.instance.label]));
}
function lo(e) {
  if (e instanceof ur) return `thread ref ${JSON.stringify(e.ref)} was not found`;
  if (e instanceof I1) {
    const t = e.candidates.map(r => `${r.id} ${JSON.stringify(r.title)}`).join(", ");
    return `thread ref ${JSON.stringify(e.ref)} is ambiguous: ${t}`;
  }
  return e instanceof Error ? e.message : String(e);
}
function e0(e, t, r) {
  switch (t.status) {
    case "submitted":
      {
        const s = r && e.status === "running" ? " (interrupted running turn)" : "";
        Ze(`Submitted to ${JSON.stringify(t.threadTitle)} (${t.threadId})${s}`);
        return;
      }
    case "queued":
      Ze(`Queued in ${JSON.stringify(t.threadTitle)} (agent is running; will submit when the current turn ends)`);
      return;
    case "unknown-thread":
      ge(!1, `thread ${JSON.stringify(e.id)} is no longer available`);
      return;
    case "timeout":
      ge(!1, "desktop did not confirm the message before timeout; it may have been submitted");
      return;
    case "not-sendable":
      ge(!1, `thread ${JSON.stringify(e.title)} is not sendable: ${t.reason}`);
      return;
    case "error":
      ge(!1, t.message);
      return;
    default:
      {
        const s = t;
        throw new Error(`Unhandled desktop send result: ${String(s)}`);
      }
  }
}
async function t0(e) {
  try {
    const t = await R1();
    if (t.length === 0) {
      ge(e.json, "no running Cursor desktop instance found (is the app open?)");
      return;
    }
    const r = await oo(t);
    if (e.json) {
      Ze(JSON.stringify(r.map(Zl), null, 2));
      return;
    }
    const s = `${r.length} thread${r.length === 1 ? "" : "s"} across ${t.length} running Cursor instance${t.length === 1 ? "" : "s"}`;
    Ze(`${Xl(r)}
${s}`);
  } catch (t) {
    ge(e.json, lo(t));
  }
}
async function r0() {
  const e = [];
  for await (const t of process.stdin) e.push(Buffer.isBuffer(t) ? t : Buffer.from(t));
  return Buffer.concat(e).toString("utf8");
}
async function s0(e, t, r) {
  try {
    const s = r.stdin ? await r0() : t.join(" ");
    if (s.length === 0) {
      ge(r.json, "message text is empty (provide text or use --stdin)");
      return;
    }
    const i = await R1();
    if (i.length === 0) {
      ge(r.json, "no running Cursor desktop instance found (is the app open?)");
      return;
    }
    const n = await Gl(i, e),
      {
        thread: a,
        response: o
      } = await Kl(n, s, {
        force: r.force
      });
    if (r.json) {
      Ze(JSON.stringify(o, null, 2)), o.status !== "submitted" && o.status !== "queued" && (process.exitCode = 1);
      return;
    }
    e0(a, o, r.force);
  } catch (s) {
    ge(r.json, lo(s));
  }
}
async function i0(e) {
  return e.isDevBuild ? !0 : Ul();
}