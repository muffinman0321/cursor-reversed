i.d(t, {
      WP: () => me,
      Ps: () => a,
      FJ: () => E,
      Vo: () => fe,
      zT: () => ye,
      Pd: () => Ze,
      Vs: () => rt,
      zZ: () => ct,
      e6: () => ne,
      Dx: () => re,
      x7: () => u
    });
    var r = i(33002),
      n = i(91398);
    function o(e) {
      return {
        scopedTo: e.scopedTo,
        disabledEnvironments: e.disabledEnvironments,
        disableModelInvocation: e.disableModelInvocation,
        description: e.description,
        environments: e.environments,
        fullPath: e.fullPath,
        gitRemoteOrigin: e.gitRemoteOrigin,
        globs: e.globs,
        marketplace: e.marketplace,
        marketplaceId: e.marketplaceId,
        parseError: e.parseError,
        plugin: e.plugin,
        pluginId: e.pluginId,
        argumentHint: e.argumentHint,
        disableUserInvocation: e.disableUserInvocation
      };
    }
    function a(e) {
      const t = [],
        i = e.serviceCtx ?? (0, r.q6)();
      let a,
        s = !1,
        l = 0;
      const c = async e => {
        if (s) return;
        const t = function (e) {
          return e.map(e => JSON.stringify(o(e))).sort().join("\n");
        }(e);
        if (t === a) return;
        const i = ++l,
          r = e.map(o),
          c = await Promise.resolve(n.cursor.checkFeatureGate("agent_skills_batch_update")).catch(() => !1);
        s || i !== l || t === a || (c ? await n.cursor.updateAgentSkillsInBatches(r) : await n.cursor.updateAgentSkills(r), s || i !== l || (a = t));
      };
      let u;
      e.agentSkillsService.getAllAgentSkills(i).then(e => {
        s || c(e);
      }).catch(t => {
        s || e.appendLine(`Failed to load or push initial agent skills: ${String(t)}`);
      });
      const d = e.agentSkillsService.onDidChangeSkills(() => {
        s || (void 0 !== u && clearTimeout(u), u = setTimeout(() => {
          u = void 0, s || (async () => {
            const t = await e.agentSkillsService.getAllAgentSkills(i);
            s || (await c(t));
          })().catch(t => {
            s || e.appendLine(`agentSkillsService.onDidChangeSkills failed: ${String(t)}`);
          });
        }, 4e3));
      });
      return t.push({
        dispose: d
      }), t.push({
        dispose: () => {
          s = !0, void 0 !== u && clearTimeout(u);
        }
      }), n.Disposable.from(...t);
    }
    var s = i(10598),
      l = i(89350),
      c = i(11762);
    function u(e) {
      const t = function (e, t, i) {
          return {
            ctx: e,
            extensionPath: i,
            getAuthToken: () => n.cursor.getCursorAuthToken(),
            getManagedSkills: () => Promise.resolve(n.cursor.getManagedSkills()),
            syncBuiltinSkills: s.Rhp,
            ensureCanvasSdkMirror: c.I_,
            appendLine: t
          };
        }((0, r.q6)(), e.appendLine, e.extensionPath),
        i = function (e) {
          const t = e.setTimeoutFn ?? setTimeout,
            i = e.clearTimeoutFn ?? clearTimeout;
          let r,
            n = !1;
          const o = () => {
            void 0 !== r && (i(r), r = void 0);
          };
          return {
            schedule() {
              n || (o(), r = t(() => {
                r = void 0, e.run().catch(() => {});
              }, e.intervalMs));
            },
            dispose() {
              n = !0, o();
            }
          };
        }({
          intervalMs: e.intervalMs ?? 18e5,
          setTimeoutFn: e.setTimeoutFn,
          clearTimeoutFn: e.clearTimeoutFn,
          run: async () => {
            try {
              await (0, l.w)(t);
            } catch (t) {
              e.appendLine(`Failed to refresh Cursor-managed skills on schedule: ${String(t)}`);
            } finally {
              i.schedule();
            }
          }
        });
      i.schedule();
      const o = n.cursor.onDidChangeCursorAuthToken(() => {
        (0, l.w)(t).catch(t => {
          e.appendLine(`Failed to refresh Cursor-managed skills after auth change: ${String(t)}`);
        }).finally(() => {
          i.schedule();
        });
      });
      return {
        dispose: () => {
          o.dispose(), i.dispose();
        }
      };
    }
    var d = i(31421),
      p = i(51455),
      g = i(48161),
      m = i(76760);
    const f = /^[A-Za-z0-9@._~:/?=+\\][A-Za-z0-9@._~:/#?=+\\-]*$/,
      h = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
      y = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/,
      w = new Set(["PATH", "HOME", "USER", "LOGNAME", "SHELL", "TMPDIR", "LANG", "LC_ALL", "LC_CTYPE", "SSH_AUTH_SOCK", "XDG_CACHE_HOME", "XDG_CONFIG_HOME", "XDG_DATA_HOME", "HTTP_PROXY", "HTTPS_PROXY", "NO_PROXY", "http_proxy", "https_proxy", "no_proxy"]),
      v = /(?:\x1b\[|\x9b)[=?>!]?[\d;:]*["$#'* ]?[a-zA-Z@^`{}|~]|(?:\x1b\]|\x9d).*?(?:\x1b\\|\x07|\x9c)|\x1b(?:[ #%()*+\-./]?[a-zA-Z0-9|}~@])/g,
      k = /[\r\n│┃└┌├─╭╮╯╰→◇◆■□●○◒◐◓◑▲▼]+/;
    function S(e) {
      return /^[A-Za-z0-9-][A-Za-z0-9@.=-]*$/.test(e) ? e : `"${e.replace(/\\+$/, e => e + e)}"`;
    }
    function P(e) {
      return ["npx", ...e.map(S)].join(" ");
    }
    function b(e) {
      const t = {
        NO_COLOR: "1"
      };
      for (const [i, r] of Object.entries(e)) void 0 !== r && (w.has(i) || i.startsWith("GIT_")) && (t[i] = r);
      return t;
    }
    async function D(e) {
      try {
        const t = await (0, p.readdir)(e, {
          withFileTypes: !0
        });
        return new Set(t.filter(e => !e.isFile()).map(e => e.name));
      } catch {
        return new Set();
      }
    }
    function C(e) {
      return new Promise(t => {
        const i = (0, d.spawn)("npx", e, {
          cwd: (0, g.homedir)(),
          env: b(process.env),
          stdio: ["ignore", "pipe", "pipe"],
          detached: !0
        });
        let r = "";
        const n = e => {
          r = (r + e.toString()).slice(-65536);
        };
        i.stdout.on("data", n), i.stderr.on("data", n);
        let o = !1;
        const a = e => {
            o || (o = !0, clearTimeout(s), t({
              ...e,
              output: r.replace(v, "")
            }));
          },
          s = setTimeout(() => {
            !function (e) {
              if (void 0 !== e.pid) try {
                return void process.kill(-e.pid, "SIGKILL");
              } catch {}
              e.kill("SIGKILL");
            }(i), a({
              exitCode: void 0,
              reason: "Timed out after 5 minutes"
            });
          }, 3e5);
        i.on("error", t => {
          const i = "ENOENT" === t.code;
          a({
            exitCode: void 0,
            reason: i ? `npx was not found. Install Node.js (https://nodejs.org), then run: ${P(e)}` : `Could not run npx: ${t.message}`
          });
        }), i.on("close", (e, t) => {
          a(null === e ? {
            exitCode: void 0,
            reason: `The skills CLI was stopped by ${t ?? "a signal"}`
          } : {
            exitCode: e
          });
        });
      });
    }
    function I(e) {
      const t = [];
      for (const i of e.split(k)) {
        const e = i.replace(/\s+/g, " ").trim();
        e.length > 0 && e !== t[t.length - 1] && t.push(e);
      }
      const i = t.join(" ");
      return i.length <= 320 ? i : i.slice(-320).replace(/^\S+\s+/, "");
    }
    async function T(e) {
      const t = function (e) {
        return ["-y", void 0 === e.version ? "skills@1.5.23" : `skills@${e.version}`, "add", e.source, ...e.skills.flatMap(e => ["--skill", e]), "-g", "-a", "cursor", "-y"];
      }(e);
      if ("win32" === process.platform) return {
        ok: !1,
        exitCode: void 0,
        output: "",
        errorMessage: `Automatic install isn't supported on Windows yet. Run this in a terminal: ${P(t)}`,
        unsupportedPlatform: !0
      };
      const i = function () {
          const e = (0, g.homedir)();
          return [(0, m.join)(e, ".agents", "skills"), (0, m.join)(e, ".cursor", "skills")];
        }(),
        r = await Promise.all(i.map(D)),
        n = await C(t);
      if (0 !== n.exitCode) return {
        ok: !1,
        exitCode: n.exitCode,
        output: n.output,
        errorMessage: void 0 === n.exitCode ? n.reason : I(n.output) || `The skills CLI exited with code ${n.exitCode}`
      };
      const o = await Promise.all(i.map(D)),
        a = new Set();
      return o.forEach((e, t) => {
        for (const i of e) r[t].has(i) || a.add(i);
      }), {
        ok: !0,
        installedSkills: [...a].sort(),
        output: n.output
      };
    }
    function E(e) {
      e.subscriptions.push(n.commands.registerCommand("cursor.installSkills.runSkillsCliAdd", async e => (function (e) {
        if (void 0 === e || "string" != typeof e.source || !f.test(e.source) || !Array.isArray(e.skills) || e.skills.some(e => "string" != typeof e || !h.test(e)) || void 0 !== e.version && ("string" != typeof e.version || !y.test(e.version))) throw new Error("runSkillsCliAdd requires a source, skill filters, and version made of URL-safe characters");
      }(e), await T(e))));
    }
    var x = i(63553),
      R = i(47859),
      N = i(79896),
      j = i(91943),
      F = i(70857),
      _ = i(16928);
    const A = (0, i(37949).h)("cursor-agent-host");
    var M = i(16090),
      L = i(98106);
    function U(e) {
      if (e instanceof M.T) return e.code === L.C.Canceled;
      if (!(e instanceof Error)) return !1;
      if ("Canceled" === e.name && "Canceled" === e.message) return !0;
      if ("ConnectError" !== e.name) return !1;
      const t = e.code;
      return t === L.C.Canceled || "Canceled" === t || "Canceled" === e.message || e.message.startsWith("Canceled:");
    }
    var O = i(95961),
      $ = i(13342),
      H = i(87016);
    function q(e) {
      switch (e.installMode) {
        case 1:
        case "EFFECTIVE_PLUGIN_INSTALL_MODE_USER":
          return "user";
        case 2:
        case "EFFECTIVE_PLUGIN_INSTALL_MODE_TEAM_DEFAULT":
          return "team-default";
        case 3:
        case "EFFECTIVE_PLUGIN_INSTALL_MODE_TEAM_REQUIRED":
          return "team-required";
        default:
          return !0 === e.isTeamRequired ? "team-required" : "user";
      }
    }
    var G = i(77598);
    const V = "MCP plugin census";
    class W {
      constructor(e) {
        this.emit = e;
      }
      report(e) {
        const t = function (e) {
          return [e.execHostRemoteName, e.pluginHomeDirHash, e.pluginsLoaded, e.retainedFromPreviousLoad, e.wasFirstLoad, e.sourceUnavailable, e.mcpDescriptorsProduced].join("|");
        }(e);
        t !== this.lastSignature && (this.lastSignature = t, this.emit(e));
      }
    }
    var K = i(64472);
    async function z(e) {
      return {
        plugins: await e.getAllEnabledPlugins(),
        loadFailures: e.getLoadFailures(),
        pluginSetIncomplete: e.isPluginSetIncomplete()
      };
    }
    function J(e) {
      return void 0 !== e && "config" in e ? Object.keys(e.config.hooks) : [];
    }
    async function B(e) {
      try {
        const t = await (0, j.readFile)(e, "utf-8");
        return JSON.parse(t);
      } catch {
        return null;
      }
    }
    function X(e) {
      const {
          pluginsService: t,
          pluginMcpService: i,
          pluginHooksService: o,
          pluginCommandsService: a,
          githubPluginsStore: s,
          refreshPlugins: l,
          pluginMetricsLogger: c,
          backendMarketplaceClient: u,
          workspacePaths: d,
          requestRefreshSchedule: p,
          secretStorage: g,
          primitiveAuthorshipResolver: m
        } = e,
        f = "localPluginVariables:",
        h = new W(e => {
          c.log("info", V, {
            ...e
          }), (0, K.b)({
            subkey: "plugin_mcp_census",
            message: V,
            metadata: {
              event: "mcp_plugin_census",
              ...e
            }
          });
        }),
        y = async e => Promise.all(e.map(async e => {
          const t = e.identifier.sourceInfo.name,
            i = e.identifier.source,
            r = (0, x.xJd)(e.identifier) ?? (0, x.s4m)(e.identifier),
            n = "cursor-first-party" === e.identifier.source || "cursor-third-party" === e.identifier.source || "claude-plugin" === e.identifier.source ? e.identifier.sourceInfo.version : void 0,
            o = "extension" === e.identifier.source ? e.identifier.sourceInfo.localPath : void 0,
            a = "extension" === e.identifier.source ? e.identifier.sourceInfo.extensionId : void 0;
          let s;
          if ("user-local" === i) try {
            const e = await g.get(`${f}${t}`);
            e && (s = JSON.parse(e));
          } catch {}
          const l = (0, x.R3Q)(e.identifier),
            c = void 0 !== e.hooks && "config" in e.hooks,
            u = J(e.hooks);
          return {
            id: r,
            name: t,
            source: i,
            version: n,
            manifestVersion: e.version,
            homepageUrl: e.homepage,
            repositoryUrl: e.repository,
            ...(void 0 !== l && {
              marketplace: l
            }),
            installPath: e.installPath,
            localPath: o,
            extensionId: a,
            loadError: e.loadError,
            logoUrl: e.logoUrl,
            skillsCount: e.skills.length,
            agentsCount: e.agents.length,
            commandsCount: e.commands.length,
            hasHooks: c,
            hooksCount: u.length,
            mcpServersCount: e.mcpConfig?.mcpServers ? Object.keys(e.mcpConfig.mcpServers).length : 0,
            skillNames: e.skills.map(e => e.name ?? e.path),
            agentNames: e.agents.map(e => e.name),
            ruleNames: e.rules.map(e => e.name),
            commandNames: e.commands.map(e => e.name),
            hookNames: u,
            mcpServerNames: e.mcpConfig?.mcpServers ? Object.keys(e.mcpConfig.mcpServers) : [],
            capabilities: e.capabilities,
            variablesSchema: e.variablesSchema,
            configuredVariables: s
          };
        })),
        w = (e, t, i) => {
          const r = e.identifier.sourceInfo,
            n = e.hooks && "config" in e.hooks ? e.hooks.sourcePath : void 0;
          return {
            rawIdentifier: t,
            name: r.name,
            displayName: e.displayName ?? r.name,
            description: e.description ?? "",
            sources: i,
            projectInstallKey: i.includes("project") ? t : void 0,
            publisherName: e.authorName,
            skills: e.skills.map(e => ({
              name: e.name || e.path,
              description: e.description,
              sourcePath: e.path
            })),
            subagents: e.agents.map(e => ({
              name: e.name,
              description: e.description,
              sourcePath: e.path
            })),
            rules: e.rules.map(e => ({
              name: e.name,
              description: e.description,
              sourcePath: e.path
            })),
            commands: e.commands.map(e => ({
              name: e.name,
              description: e.description,
              sourcePath: e.path
            })),
            hooks: J(e.hooks).map(e => ({
              name: e,
              sourcePath: n
            })),
            mcpServers: e.mcpConfig?.mcpServers ? Object.keys(e.mcpConfig.mcpServers).map(t => ({
              name: t,
              sourcePath: e.mcpConfig?.mcpServerSourcePaths?.[t]
            })) : []
          };
        },
        v = (e, t = 0) => (e.sort((e, t) => e.rawIdentifier.localeCompare(t.rawIdentifier)), e.map((e, i) => ({
          plugin: {
            id: -(t + i + 1),
            name: e.name,
            displayName: e.displayName,
            description: e.description,
            ...(void 0 !== e.publisherName && e.publisherName.trim().length > 0 && {
              publisher: {
                name: e.publisherName,
                displayName: e.publisherName
              }
            }),
            skills: e.skills,
            subagents: e.subagents,
            rules: e.rules,
            commands: e.commands,
            hooks: e.hooks,
            mcpServers: e.mcpServers
          },
          scopes: e.sources,
          projectInstallKey: e.projectInstallKey
        }))),
        k = async () => {
          const e = [],
            i = new Set();
          try {
            const {
                userEnabledPluginIds: r,
                projectEnabledPluginIds: n
              } = await async function (e, t) {
                const i = (0, _.join)(e, ".claude", "settings.json"),
                  [r, n] = await Promise.all([B(i), Promise.all(t.map(async e => {
                    const [t, i] = await Promise.all([B((0, _.join)(e, ".claude", "settings.json")), B((0, _.join)(e, ".claude", "settings.local.json"))]);
                    return {
                      ...(t?.enabledPlugins ?? {}),
                      ...(i?.enabledPlugins ?? {})
                    };
                  }))]),
                  o = new Set(Object.entries(r?.enabledPlugins ?? {}).filter(([, e]) => !0 === e).map(([e]) => e)),
                  a = new Set();
                for (const e of n) for (const [t, i] of Object.entries(e)) !0 === i && a.add(t);
                return {
                  userEnabledPluginIds: o,
                  projectEnabledPluginIds: a
                };
              }(F.homedir(), d),
              o = await t.getAllEnabledPlugins();
            for (const t of o) {
              if ("claude-plugin" !== t.identifier.source) continue;
              const o = t.identifier.sourceInfo,
                a = "raw" in o && "string" == typeof o.raw ? o.raw : o.name;
              if (i.has(a)) continue;
              i.add(a);
              const s = [];
              r.has(a) && s.push("user"), n.has(a) && s.push("project"), 0 === s.length && s.push("user"), e.push(w(t, a, s));
            }
          } catch (e) {
            A.error((0, r.q6)(), "Failed to get imported external plugins", {
              error: String(e)
            });
          }
          return v(e, 0);
        },
        S = async () => {
          const e = [],
            i = new Set();
          try {
            const r = await (0, x.JJ1)(d),
              n = await t.getAllEnabledPlugins();
            for (const t of n) {
              if ("cursor-third-party" !== t.identifier.source) continue;
              const n = t.identifier.sourceInfo,
                o = n.name;
              if (i.has(o)) continue;
              i.add(o);
              const a = r.find(({
                key: e
              }) => {
                const t = (0, x.kXx)(e);
                return t.name === n.name && t.marketplaceName === n.marketplace;
              });
              if (!a) continue;
              const s = w(t, a.key, ["project"]);
              s.projectInstallKey = a.key, e.push(s);
            }
          } catch (e) {
            A.error((0, r.q6)(), "Failed to get cursor third-party plugins", {
              error: String(e)
            });
          }
          return v(e, 1e6);
        },
        P = async e => {
          const t = [];
          try {
            const i = await n.cursor.getEffectiveUserPlugins(e);
            for (const e of i?.plugins ?? []) e.plugin && e.isEnabled && t.push({
              plugin: e.plugin,
              source: e.isTeamRequired ? "team" : "user",
              isTeamRequired: e.isTeamRequired,
              installMode: q(e),
              pinnedGitRef: e.pinnedGitRef,
              configuredVariables: e.configuredVariables,
              hasTeamConfiguredVariables: e.hasTeamConfiguredVariables
            });
          } catch (e) {
            throw U(e) || A.error((0, r.q6)(), "Failed to get effective user plugins for installed list", {
              error: String(e)
            }), e;
          }
          try {
            const e = (await (0, x.JJ1)(d)).filter(e => !e.entry.gitUrl);
            if (e.length > 0) {
              const i = e.map(e => (0, x.kXx)(e.key)),
                r = await n.cursor.resolveProjectPlugins(i.map(e => ({
                  name: e.name,
                  marketplaceName: e.marketplaceName
                })));
              for (const i of r?.plugins ?? []) {
                const r = e.find(e => {
                  const t = (0, x.kXx)(e.key);
                  return t.name === i.name && t.marketplaceName === i.marketplace?.name;
                });
                t.push({
                  plugin: i,
                  source: "project",
                  projectInstallKey: r?.key
                });
              }
            }
          } catch (e) {
            A.error((0, r.q6)(), "Failed to resolve project plugins for installed list", {
              error: String(e)
            });
          }
          const i = {
              project: 0,
              team: 1,
              user: 2
            },
            o = new Map();
          for (const e of t) {
            const t = void 0 !== e.plugin.id ? String(e.plugin.id) : void 0;
            if (!t) continue;
            const r = o.get(t);
            if (!r) {
              o.set(t, {
                plugin: e.plugin,
                scopes: [e.source],
                projectInstallKey: e.projectInstallKey,
                isTeamRequired: e.isTeamRequired,
                installMode: e.installMode,
                pinnedGitRef: e.pinnedGitRef,
                configuredVariables: e.configuredVariables,
                hasTeamConfiguredVariables: e.hasTeamConfiguredVariables
              });
              continue;
            }
            r.scopes.includes(e.source) || r.scopes.push(e.source);
            const n = r.scopes[0];
            (void 0 === n || i[e.source] < i[n]) && (r.isTeamRequired = e.isTeamRequired, r.pinnedGitRef = e.pinnedGitRef), void 0 !== e.installMode && (r.installMode = e.installMode), void 0 !== e.hasTeamConfiguredVariables && (r.hasTeamConfiguredVariables = e.hasTeamConfiguredVariables), void 0 !== e.projectInstallKey && (r.projectInstallKey = e.projectInstallKey), o.set(t, r);
          }
          return Array.from(o.values()).map(e => ({
            ...e,
            scopes: [...e.scopes].sort((e, t) => i[e] - i[t])
          }));
        };
      return {
        getPluginMcpServers: async () => {
          const e = await i.getPluginMcpServers();
          var r, o;
          return h.report({
            execHostRemoteName: (r = {
              diagnostics: t.getLoadDiagnostics(),
              mcpDescriptorsProduced: e.length,
              execHostRemoteName: n.env.remoteName
            }).execHostRemoteName ?? "local",
            pluginHomeDirHash: (o = r.diagnostics.userHomeDirectory, (0, G.createHash)("sha256").update(o).digest("hex")),
            pluginsLoaded: r.diagnostics.pluginsLoaded,
            retainedFromPreviousLoad: r.diagnostics.retainedFromPreviousLoad,
            wasFirstLoad: r.diagnostics.wasFirstLoad,
            sourceUnavailable: r.diagnostics.sourceUnavailable,
            mcpDescriptorsProduced: r.mcpDescriptorsProduced
          }), e.map(e => ({
            ...e,
            plugin: e.pluginName,
            pluginSource: "cursor-third-party" === e.pluginSource ? "cursor-first-party" : e.pluginSource
          }));
        },
        getPluginHooks: async () => o.getPluginHooks(),
        getPluginCommands: async () => a.getPluginCommands(),
        getLoadedPluginsSummary: async () => y((await z(t)).plugins),
        getPluginLoadFailures: async () => (await z(t)).loadFailures,
        getPluginSetIncomplete: async () => (await z(t)).pluginSetIncomplete,
        getInstalledGitHubPlugins: async () => s.listPlugins(),
        addGitHubPlugin: async e => {
          throw new Error("Direct GitHub plugin installs are no longer supported. Use a marketplace instead.");
        },
        removeGitHubPlugin: async e => {
          await s.removePlugin(e), await l();
        },
        removeLocalPlugin: async e => {
          await (0, x._fm)(e, {
            userHomeDir: F.homedir(),
            log: c
          }), await l();
        },
        saveLocalPluginVariables: async (e, t) => {
          if ((i = e).includes("/") || i.includes("\\") || ".." === i || "." === i) throw new Error(`Invalid local plugin variables key: ${e}`);
          var i;
          await g.store(`${f}${e}`, JSON.stringify(t)), p();
        },
        discoverMarketplacePlugins: async (e, t, i) => u.discoverMarketplacePlugins(e, t, i),
        parseGitHubRepoForPluginsLocally: async (e, t) => {
          try {
            const i = (0, x.z4A)(e) ? (0, H.fileURLToPath)(e.trim()) : void 0,
              r = (0, _.join)(F.homedir(), ".cursor", "plugins", "marketplaces"),
              n = void 0 !== i ? await (0, x.e1t)({
                localPath: i,
                pluginMetricsLogger: c
              }) : await (0, x.U27)({
                gitUrl: e,
                gitRef: t,
                marketplaceCacheRoot: r,
                allowNonGitHubHosts: !0,
                pluginMetricsLogger: c,
                sparsePluginClones: !0
              }),
              o = e => new O.ngG({
                name: e.name,
                description: e.description
              }),
              a = e => new O.Vdt({
                name: e.name,
                description: e.description
              }),
              s = e => new O.$el({
                name: e.name,
                description: e.description
              }),
              l = e => new O.Q63({
                name: e.name,
                description: e.description
              }),
              u = e => new O.UCU({
                name: e.name,
                description: e.description
              }),
              d = e => new O.tlS({
                name: e.name,
                description: e.description
              });
            return (0, $.toPlainMessage)(new O.nXe({
              marketplaceName: n.marketplaceName,
              marketplaceDescription: n.marketplaceDescription,
              defaultBranch: n.defaultBranch,
              repositoryUrl: n.repositoryUrl,
              commitSha: n.commitSha,
              plugins: n.plugins.map(e => new O.HvA({
                name: e.name,
                displayName: e.displayName,
                description: e.description,
                gitPath: e.gitPath,
                logoUrl: e.logoUrl,
                variables: e.variables ? $.Struct.fromJson(e.variables) : void 0,
                sourceGitUrl: e.externalUrl,
                sourceGitRef: e.externalRef,
                skills: e.skills.map(o),
                subagents: e.subagents.map(a),
                hooks: e.hooks.map(s),
                rules: e.rules.map(l),
                mcpServers: e.mcpServers.map(u),
                commands: e.commands.map(d),
                parseError: e.parseError
              }))
            }));
          } catch (e) {
            throw c.captureException(e, {
              error_type: "parse_github_repo_for_plugins_locally"
            }), e;
          }
        },
        discoverClaudeMarketplacePayloads: async e => {
          const t = {
            log: (e, t) => {
              c.log("info", `[cc-marketplace-import] ${e}`, t ?? {});
            }
          };
          try {
            const {
              payloads: i
            } = await (0, x.kxb)({
              existingUserMarketplaceNames: e,
              logger: t
            });
            return i.map(e => ({
              gitUrl: e.gitUrl,
              gitRef: e.gitRef,
              marketplaceName: e.marketplaceName,
              commitSha: e.commitSha,
              plugins: e.plugins.map(e => ({
                name: e.name,
                displayName: e.displayName,
                description: e.description,
                gitPath: e.gitPath,
                gitUrl: e.gitUrl,
                gitRef: e.gitRef,
                skills: e.skills,
                subagents: e.subagents,
                hooks: e.hooks,
                rules: e.rules,
                mcpServers: e.mcpServers,
                commands: e.commands,
                logoUrl: e.logoUrl,
                variables: e.variables
              }))
            }));
          } catch (e) {
            throw c.captureException(e, {
              error_type: "discover_claude_marketplace_payloads"
            }), e;
          }
        },
        installProjectPlugin: async e => {
          const t = d[0];
          if (!t) throw new Error("No workspace path available for project plugin installation");
          "third-party" === e.type ? await (0, x.YUn)(t, e.key, e.gitInfo) : await (0, x.QOY)(t, e.key), await l();
        },
        removeProjectPlugin: async e => {
          if (0 === d.length) throw new Error("No workspace path available for project plugin removal");
          await (0, x.Lsv)(d, e), await l();
        },
        getEffectiveInstalledPlugins: P,
        getPluginsSnapshot: async e => async function (e) {
          const [t, i, r, n, o] = await Promise.all([e.getEffectiveInstalledPlugins(), e.getImportedExternalPlugins(), e.getCursorThirdPartyPlugins(), e.getInstalledGitHubPlugins(), e.readLoadedPlugins()]);
          return {
            effectiveInstalledPlugins: t,
            importedExternalPlugins: i,
            installedCursorThirdPartyPlugins: r,
            installedGitHubPlugins: n,
            ...o
          };
        }({
          getEffectiveInstalledPlugins: () => P(e),
          getImportedExternalPlugins: k,
          getCursorThirdPartyPlugins: S,
          getInstalledGitHubPlugins: () => s.listPlugins(),
          readLoadedPlugins: async () => {
            const {
              plugins: e,
              loadFailures: i,
              pluginSetIncomplete: r
            } = await z(t);
            return {
              loadedPluginsSummary: await y(e),
              loadFailures: i,
              pluginSetIncomplete: r
            };
          }
        }),
        getPluginComponentFiles: async () => {
          const e = await t.getAllEnabledPlugins();
          let i = [];
          try {
            i = await P(!1);
          } catch (e) {
            U(e) || c.log("error", "Failed to resolve installed plugins for component metadata", {
              error: String(e)
            });
          }
          const r = new Map();
          for (const e of i) {
            const t = e.plugin;
            if (void 0 === t.name) continue;
            r.set(t.name, t);
            const i = t.marketplace?.name;
            void 0 !== i && "cursor-public" !== i && r.set(`${t.name}@${i}`, t);
          }
          return Promise.all(e.map(async e => {
            const t = e.identifier.sourceInfo.name,
              i = e.identifier.source,
              n = e.identifier.sourceInfo;
            let o = t;
            if ("claude-plugin" === e.identifier.source) {
              const i = e.identifier.sourceInfo.marketplace;
              i && "cursor-public" !== i && (o = `${t}@${i}`);
            } else "cursor-first-party" !== e.identifier.source && "cursor-third-party" !== e.identifier.source || !("marketplace" in n) || "string" != typeof n.marketplace || "cursor-public" === n.marketplace || (o = `${t}@${n.marketplace}`);
            const a = r.get(o) ?? r.get(t),
              s = [],
              l = e => {
                const t = (0, _.dirname)(e);
                return "." !== t ? (0, _.basename)(t) : (0, _.basename)(e);
              };
            for (const t of e.skills) s.push({
              type: "Skills",
              name: l(t.path),
              filePath: (0, _.join)(e.installPath, t.path),
              description: t.description
            });
            for (const t of e.rules) s.push({
              type: "Rules",
              name: t.name,
              filePath: (0, _.join)(e.installPath, t.path),
              description: t.description
            });
            for (const t of e.agents) s.push({
              type: "Subagents",
              name: t.name,
              filePath: (0, _.join)(e.installPath, t.path),
              description: t.description
            });
            for (const t of e.commands) s.push({
              type: "Commands",
              name: t.name,
              filePath: (0, _.join)(e.installPath, t.path),
              description: t.description
            });
            if (e.hooks && "config" in e.hooks && s.push({
              type: "Hooks",
              name: "hooks.json",
              filePath: e.hooks.sourcePath ?? (0, _.join)(e.installPath, "hooks", "hooks.json")
            }), e.mcpConfig?.mcpServers) {
              const t = (0, _.join)(e.installPath, ".mcp.json");
              let i = (0, _.join)(e.installPath, "mcp.json");
              try {
                await (0, j.access)(t), i = t;
              } catch {}
              for (const t of Object.keys(e.mcpConfig.mcpServers)) s.push({
                type: "MCPs",
                name: t,
                filePath: e.mcpConfig.mcpServerSourcePaths?.[t] ?? i
              });
            }
            return {
              pluginName: t,
              pluginId: a?.id?.toString(),
              marketplaceId: a?.marketplace?.id?.toString(),
              pluginKey: o,
              pluginSource: i,
              publisherName: e.authorName,
              components: s
            };
          }));
        },
        getPrimitiveAuthorship: async e => m.getPrimitiveAuthorship(e),
        requestRefresh: async () => {
          p();
        },
        addExtensionPlugin: async ({
          path: e,
          extensionId: i
        }) => {
          await t.registerExtensionPlugin({
            path: e,
            extensionId: i
          }), await l();
        },
        removeExtensionPlugin: async ({
          path: e,
          extensionId: i
        }) => {
          (await t.unregisterExtensionPlugin({
            path: e,
            extensionId: i
          })) && (await l());
        }
      };
    }
    async function Z(e, t, i) {
      const r = [];
      let n = 0;
      const o = Array.from({
        length: Math.min(t, e.length)
      }, () => async function () {
        for (; n < e.length;) {
          const t = n;
          n += 1;
          const o = e[t];
          void 0 !== o && (r[t] = await i(o));
        }
      }());
      return await Promise.all(o), r;
    }
    class Y {
      constructor(e) {
        this.options = e;
      }
      async getPrimitiveAuthorship(e) {
        return Z(e, 4, async e => {
          const t = function (e) {
            if (void 0 === e.pluginSource) return;
            const t = e.publisherName?.trim();
            return t ? {
              label: t,
              kind: "publisher",
              authorName: t
            } : void 0;
          }(e) ?? (await this.resolveGitAuthorship(e));
          return {
            sourceId: e.sourceId,
            authorship: t
          };
        });
      }
      async resolveGitAuthorship(e) {
        if (void 0 === e.pluginSource) try {
          const t = await this.options.gitExecutorPromise,
            i = (0, r.q6)(),
            n = (0, _.dirname)(e.filePath),
            o = await (0, s.ky5)(i, t, n);
          if (null === o) return;
          const a = (0, _.relative)(o, e.filePath);
          if (".." === a || a.startsWith(`..${_.sep}`)) return;
          return function (e) {
            const t = [...e.split("\n")].reverse().find(e => e.trim().length > 0);
            if (void 0 === t) return;
            const [i, r, n, o] = t.trim().split("\0");
            return i && r ? {
              label: r,
              kind: "git",
              authorName: r,
              ...(void 0 !== n && n.length > 0 && {
                authorEmail: n
              }),
              commitSha: i,
              ...(void 0 !== o && o.length > 0 && {
                committedAt: o
              })
            } : void 0;
          }((await t.exec(i, o, ["log", "--follow", "--diff-filter=AR", "--format=%H%x00%an%x00%ae%x00%aI", "--", a], {
            timeout: 3e4,
            caller: "primitiveAuthorship"
          })).stdout);
        } catch (e) {
          return void this.options.logDebug?.(`[primitive-authorship] git authorship failed: ${String(e)}`);
        }
      }
    }
    async function Q(e) {
      try {
        await e.reload(), e.notifyPluginsChanged();
      } catch (t) {
        throw e.onFailure?.(t), t;
      }
    }
    async function ee(e) {
      try {
        await Q(e);
      } catch {}
    }