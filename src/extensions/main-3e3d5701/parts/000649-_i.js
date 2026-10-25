function _i(e) {
      const {
          pluginsService: t,
          pluginMcpService: r,
          pluginHooksService: n,
          pluginCommandsService: s,
          githubPluginsStore: o,
          refreshPlugins: i,
          pluginMetricsLogger: a,
          backendMarketplaceClient: c,
          workspacePaths: l,
          requestRefreshSchedule: u,
          secretStorage: d,
          primitiveAuthorshipResolver: p
        } = e,
        m = "localPluginVariables:",
        h = new gi(e => {
          a.log("info", hi, {
            ...e
          }), ko({
            subkey: pi,
            message: hi,
            metadata: {
              event: mi,
              ...e
            }
          });
        }),
        f = async e => Promise.all(e.map(async e => {
          const t = e.identifier.sourceInfo.name,
            r = e.identifier.source,
            n = (0, fe.xJd)(e.identifier) ?? (0, fe.s4m)(e.identifier),
            s = "cursor-first-party" === e.identifier.source || "cursor-third-party" === e.identifier.source || "claude-plugin" === e.identifier.source ? e.identifier.sourceInfo.version : void 0,
            o = "extension" === e.identifier.source ? e.identifier.sourceInfo.localPath : void 0,
            i = "extension" === e.identifier.source ? e.identifier.sourceInfo.extensionId : void 0;
          let a;
          if ("user-local" === r) try {
            const e = await d.get(`${m}${t}`);
            e && (a = JSON.parse(e));
          } catch {}
          const c = (0, fe.R3Q)(e.identifier),
            l = void 0 !== e.hooks && "config" in e.hooks,
            u = wi(e.hooks);
          return {
            id: n,
            name: t,
            source: r,
            version: s,
            manifestVersion: e.version,
            homepageUrl: e.homepage,
            repositoryUrl: e.repository,
            ...(void 0 !== c && {
              marketplace: c
            }),
            installPath: e.installPath,
            localPath: o,
            extensionId: i,
            loadError: e.loadError,
            logoUrl: e.logoUrl,
            skillsCount: e.skills.length,
            agentsCount: e.agents.length,
            commandsCount: e.commands.length,
            hasHooks: l,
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
            configuredVariables: a
          };
        })),
        g = (e, t, r) => {
          const n = e.identifier.sourceInfo,
            s = e.hooks && "config" in e.hooks ? e.hooks.sourcePath : void 0;
          return {
            rawIdentifier: t,
            name: n.name,
            displayName: e.displayName ?? n.name,
            description: e.description ?? "",
            sources: r,
            projectInstallKey: r.includes("project") ? t : void 0,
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
            hooks: wi(e.hooks).map(e => ({
              name: e,
              sourcePath: s
            })),
            mcpServers: e.mcpConfig?.mcpServers ? Object.keys(e.mcpConfig.mcpServers).map(t => ({
              name: t,
              sourcePath: e.mcpConfig?.mcpServerSourcePaths?.[t]
            })) : []
          };
        },
        y = (e, t = 0) => (e.sort((e, t) => e.rawIdentifier.localeCompare(t.rawIdentifier)), e.map((e, r) => ({
          plugin: {
            id: -(t + r + 1),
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
        w = async () => {
          const e = [],
            r = new Set();
          try {
            const {
                userEnabledPluginIds: n,
                projectEnabledPluginIds: s
              } = await async function (e, t) {
                const r = (0, fo.join)(e, ".claude", "settings.json"),
                  [n, s] = await Promise.all([vi(r), Promise.all(t.map(async e => {
                    const [t, r] = await Promise.all([vi((0, fo.join)(e, ".claude", "settings.json")), vi((0, fo.join)(e, ".claude", "settings.local.json"))]);
                    return {
                      ...(t?.enabledPlugins ?? {}),
                      ...(r?.enabledPlugins ?? {})
                    };
                  }))]),
                  o = new Set(Object.entries(n?.enabledPlugins ?? {}).filter(([, e]) => !0 === e).map(([e]) => e)),
                  i = new Set();
                for (const e of s) for (const [t, r] of Object.entries(e)) !0 === r && i.add(t);
                return {
                  userEnabledPluginIds: o,
                  projectEnabledPluginIds: i
                };
              }(ho.homedir(), l),
              o = await t.getAllEnabledPlugins();
            for (const t of o) {
              if ("claude-plugin" !== t.identifier.source) continue;
              const o = t.identifier.sourceInfo,
                i = "raw" in o && "string" == typeof o.raw ? o.raw : o.name;
              if (r.has(i)) continue;
              r.add(i);
              const a = [];
              n.has(i) && a.push("user"), s.has(i) && a.push("project"), 0 === a.length && a.push("user"), e.push(g(t, i, a));
            }
          } catch (e) {
            console.error("[cursor-agent-exec] Failed to get imported external plugins:", e);
          }
          return y(e, 0);
        },
        v = async () => {
          const e = [],
            r = new Set();
          try {
            const n = await (0, fe.JJ1)(l),
              s = await t.getAllEnabledPlugins();
            for (const t of s) {
              if ("cursor-third-party" !== t.identifier.source) continue;
              const s = t.identifier.sourceInfo,
                o = s.name;
              if (r.has(o)) continue;
              r.add(o);
              const i = n.find(({
                key: e
              }) => {
                const t = (0, fe.kXx)(e);
                return t.name === s.name && t.marketplaceName === s.marketplace;
              });
              if (!i) continue;
              const a = g(t, i.key, ["project"]);
              a.projectInstallKey = i.key, e.push(a);
            }
          } catch (e) {
            console.error("[cursor-agent-exec] Failed to get cursor third-party plugins:", e);
          }
          return y(e, 1e6);
        },
        _ = async e => {
          const t = [];
          try {
            const r = await H.cursor.getEffectiveUserPlugins(e);
            for (const e of r?.plugins ?? []) e.plugin && e.isEnabled && t.push({
              plugin: e.plugin,
              source: e.isTeamRequired ? "team" : "user",
              isTeamRequired: e.isTeamRequired,
              installMode: di(e),
              pinnedGitRef: e.pinnedGitRef,
              configuredVariables: e.configuredVariables,
              hasTeamConfiguredVariables: e.hasTeamConfiguredVariables
            });
          } catch (e) {
            throw se(e) || console.error("[cursor-agent-exec] Failed to get effective user plugins for installed list:", e), e;
          }
          try {
            const e = (await (0, fe.JJ1)(l)).filter(e => !e.entry.gitUrl);
            if (e.length > 0) {
              const r = e.map(e => (0, fe.kXx)(e.key)),
                n = await H.cursor.resolveProjectPlugins(r.map(e => ({
                  name: e.name,
                  marketplaceName: e.marketplaceName
                })));
              for (const r of n?.plugins ?? []) {
                const n = e.find(e => {
                  const t = (0, fe.kXx)(e.key);
                  return t.name === r.name && t.marketplaceName === r.marketplace?.name;
                });
                t.push({
                  plugin: r,
                  source: "project",
                  projectInstallKey: n?.key
                });
              }
            }
          } catch (e) {
            console.error("[cursor-agent-exec] Failed to resolve project plugins for installed list:", e);
          }
          const r = {
              project: 0,
              team: 1,
              user: 2
            },
            n = new Map();
          for (const e of t) {
            const t = void 0 !== e.plugin.id ? String(e.plugin.id) : void 0;
            if (!t) continue;
            const s = n.get(t);
            if (!s) {
              n.set(t, {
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
            s.scopes.includes(e.source) || s.scopes.push(e.source);
            const o = s.scopes[0];
            (void 0 === o || r[e.source] < r[o]) && (s.isTeamRequired = e.isTeamRequired, s.pinnedGitRef = e.pinnedGitRef), void 0 !== e.installMode && (s.installMode = e.installMode), void 0 !== e.hasTeamConfiguredVariables && (s.hasTeamConfiguredVariables = e.hasTeamConfiguredVariables), void 0 !== e.projectInstallKey && (s.projectInstallKey = e.projectInstallKey), n.set(t, s);
          }
          return Array.from(n.values()).map(e => ({
            ...e,
            scopes: [...e.scopes].sort((e, t) => r[e] - r[t])
          }));
        };
      return {
        getPluginMcpServers: async () => {
          const e = await r.getPluginMcpServers();
          var n, s;
          return h.report({
            execHostRemoteName: (n = {
              diagnostics: t.getLoadDiagnostics(),
              mcpDescriptorsProduced: e.length,
              execHostRemoteName: H.env.remoteName
            }).execHostRemoteName ?? fi,
            pluginHomeDirHash: (s = n.diagnostics.userHomeDirectory, (0, Ht.createHash)("sha256").update(s).digest("hex")),
            pluginsLoaded: n.diagnostics.pluginsLoaded,
            retainedFromPreviousLoad: n.diagnostics.retainedFromPreviousLoad,
            wasFirstLoad: n.diagnostics.wasFirstLoad,
            sourceUnavailable: n.diagnostics.sourceUnavailable,
            mcpDescriptorsProduced: n.mcpDescriptorsProduced
          }), e.map(e => ({
            ...e,
            plugin: e.pluginName,
            pluginSource: "cursor-third-party" === e.pluginSource ? "cursor-first-party" : e.pluginSource
          }));
        },
        getPluginHooks: async () => n.getPluginHooks(),
        getPluginCommands: async () => s.getPluginCommands(),
        getLoadedPluginsSummary: async () => f((await yi(t)).plugins),
        getPluginLoadFailures: async () => (await yi(t)).loadFailures,
        getPluginSetIncomplete: async () => (await yi(t)).pluginSetIncomplete,
        getInstalledGitHubPlugins: async () => o.listPlugins(),
        addGitHubPlugin: async e => {
          throw new Error("Direct GitHub plugin installs are no longer supported. Use a marketplace instead.");
        },
        removeGitHubPlugin: async e => {
          await o.removePlugin(e), await i();
        },
        removeLocalPlugin: async e => {
          await (0, fe._fm)(e, {
            userHomeDir: ho.homedir(),
            log: a
          }), await i();
        },
        saveLocalPluginVariables: async (e, t) => {
          if ((r = e).includes("/") || r.includes("\\") || ".." === r || "." === r) throw new Error(`Invalid local plugin variables key: ${e}`);
          var r;
          await d.store(`${m}${e}`, JSON.stringify(t)), u();
        },
        discoverMarketplacePlugins: async (e, t, r) => c.discoverMarketplacePlugins(e, t, r),
        parseGitHubRepoForPluginsLocally: async (e, t) => {
          try {
            const r = (0, fe.z4A)(e) ? (0, ai.fileURLToPath)(e.trim()) : void 0,
              n = (0, fo.join)(ho.homedir(), ".cursor", "plugins", "marketplaces"),
              s = void 0 !== r ? await (0, fe.e1t)({
                localPath: r,
                pluginMetricsLogger: a
              }) : await (0, fe.U27)({
                gitUrl: e,
                gitRef: t,
                marketplaceCacheRoot: n,
                allowNonGitHubHosts: !0,
                pluginMetricsLogger: a,
                sparsePluginClones: !0
              }),
              o = e => new j.ngG({
                name: e.name,
                description: e.description
              }),
              i = e => new j.Vdt({
                name: e.name,
                description: e.description
              }),
              c = e => new j.$el({
                name: e.name,
                description: e.description
              }),
              l = e => new j.Q63({
                name: e.name,
                description: e.description
              }),
              u = e => new j.UCU({
                name: e.name,
                description: e.description
              }),
              d = e => new j.tlS({
                name: e.name,
                description: e.description
              });
            return (0, vt.toPlainMessage)(new j.nXe({
              marketplaceName: s.marketplaceName,
              marketplaceDescription: s.marketplaceDescription,
              defaultBranch: s.defaultBranch,
              repositoryUrl: s.repositoryUrl,
              commitSha: s.commitSha,
              plugins: s.plugins.map(e => new j.HvA({
                name: e.name,
                displayName: e.displayName,
                description: e.description,
                gitPath: e.gitPath,
                logoUrl: e.logoUrl,
                variables: e.variables ? vt.Struct.fromJson(e.variables) : void 0,
                sourceGitUrl: e.externalUrl,
                sourceGitRef: e.externalRef,
                skills: e.skills.map(o),
                subagents: e.subagents.map(i),
                hooks: e.hooks.map(c),
                rules: e.rules.map(l),
                mcpServers: e.mcpServers.map(u),
                commands: e.commands.map(d),
                parseError: e.parseError
              }))
            }));
          } catch (e) {
            throw a.captureException(e, {
              error_type: "parse_github_repo_for_plugins_locally"
            }), e;
          }
        },
        discoverClaudeMarketplacePayloads: async e => {
          const t = {
            log: (e, t) => {
              a.log("info", `[cc-marketplace-import] ${e}`, t ?? {});
            }
          };
          try {
            const {
              payloads: r
            } = await (0, fe.kxb)({
              existingUserMarketplaceNames: e,
              logger: t
            });
            return r.map(e => ({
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
            throw a.captureException(e, {
              error_type: "discover_claude_marketplace_payloads"
            }), e;
          }
        },
        installProjectPlugin: async e => {
          const t = l[0];
          if (!t) throw new Error("No workspace path available for project plugin installation");
          "third-party" === e.type ? await (0, fe.YUn)(t, e.key, e.gitInfo) : await (0, fe.QOY)(t, e.key), await i();
        },
        removeProjectPlugin: async e => {
          if (0 === l.length) throw new Error("No workspace path available for project plugin removal");
          await (0, fe.Lsv)(l, e), await i();
        },
        getEffectiveInstalledPlugins: _,
        getPluginsSnapshot: async e => async function (e) {
          const [t, r, n, s, o] = await Promise.all([e.getEffectiveInstalledPlugins(), e.getImportedExternalPlugins(), e.getCursorThirdPartyPlugins(), e.getInstalledGitHubPlugins(), e.readLoadedPlugins()]);
          return {
            effectiveInstalledPlugins: t,
            importedExternalPlugins: r,
            installedCursorThirdPartyPlugins: n,
            installedGitHubPlugins: s,
            ...o
          };
        }({
          getEffectiveInstalledPlugins: () => _(e),
          getImportedExternalPlugins: w,
          getCursorThirdPartyPlugins: v,
          getInstalledGitHubPlugins: () => o.listPlugins(),
          readLoadedPlugins: async () => {
            const {
              plugins: e,
              loadFailures: r,
              pluginSetIncomplete: n
            } = await yi(t);
            return {
              loadedPluginsSummary: await f(e),
              loadFailures: r,
              pluginSetIncomplete: n
            };
          }
        }),
        getPluginComponentFiles: async () => {
          const e = await t.getAllEnabledPlugins();
          let r = [];
          try {
            r = await _(!1);
          } catch (e) {
            se(e) || a.log("error", "Failed to resolve installed plugins for component metadata", {
              error: String(e)
            });
          }
          const n = new Map();
          for (const e of r) {
            const t = e.plugin;
            if (void 0 === t.name) continue;
            n.set(t.name, t);
            const r = t.marketplace?.name;
            void 0 !== r && "cursor-public" !== r && n.set(`${t.name}@${r}`, t);
          }
          return Promise.all(e.map(async e => {
            const t = e.identifier.sourceInfo.name,
              r = e.identifier.source,
              s = e.identifier.sourceInfo;
            let o = t;
            if ("claude-plugin" === e.identifier.source) {
              const r = e.identifier.sourceInfo.marketplace;
              r && "cursor-public" !== r && (o = `${t}@${r}`);
            } else "cursor-first-party" !== e.identifier.source && "cursor-third-party" !== e.identifier.source || !("marketplace" in s) || "string" != typeof s.marketplace || "cursor-public" === s.marketplace || (o = `${t}@${s.marketplace}`);
            const i = n.get(o) ?? n.get(t),
              a = [],
              c = e => {
                const t = e.split("/");
                return t.length >= 2 ? t[t.length - 2] : t[0] ?? e;
              };
            for (const t of e.skills) a.push({
              type: "Skills",
              name: c(t.path),
              filePath: (0, fo.join)(e.installPath, t.path),
              description: t.description
            });
            for (const t of e.rules) a.push({
              type: "Rules",
              name: t.name,
              filePath: (0, fo.join)(e.installPath, t.path),
              description: t.description
            });
            for (const t of e.agents) a.push({
              type: "Subagents",
              name: t.name,
              filePath: (0, fo.join)(e.installPath, t.path),
              description: t.description
            });
            for (const t of e.commands) a.push({
              type: "Commands",
              name: t.name,
              filePath: (0, fo.join)(e.installPath, t.path),
              description: t.description
            });
            if (e.hooks && "config" in e.hooks && a.push({
              type: "Hooks",
              name: "hooks.json",
              filePath: e.hooks.sourcePath ?? (0, fo.join)(e.installPath, "hooks", "hooks.json")
            }), e.mcpConfig?.mcpServers) {
              const t = (0, fo.join)(e.installPath, ".mcp.json");
              let r = (0, fo.join)(e.installPath, "mcp.json");
              try {
                await (0, ii.access)(t), r = t;
              } catch {}
              for (const t of Object.keys(e.mcpConfig.mcpServers)) a.push({
                type: "MCPs",
                name: t,
                filePath: e.mcpConfig.mcpServerSourcePaths?.[t] ?? r
              });
            }
            return {
              pluginName: t,
              pluginId: i?.id?.toString(),
              marketplaceId: i?.marketplace?.id?.toString(),
              pluginKey: o,
              pluginSource: r,
              publisherName: e.authorName,
              components: a
            };
          }));
        },
        getPrimitiveAuthorship: async e => p.getPrimitiveAuthorship(e),
        requestRefresh: async () => {
          u();
        },
        addExtensionPlugin: async ({
          path: e,
          extensionId: r
        }) => {
          await t.registerExtensionPlugin({
            path: e,
            extensionId: r
          }), await i();
        },
        removeExtensionPlugin: async ({
          path: e,
          extensionId: r
        }) => {
          (await t.unregisterExtensionPlugin({
            path: e,
            extensionId: r
          })) && (await i());
        }
      };
    }
    const bi = 5e3;
    async function Si(e, t, r) {
      const n = [];
      let s = 0;
      const o = Array.from({
        length: Math.min(t, e.length)
      }, () => async function () {
        for (; s < e.length;) {
          const t = s;
          s += 1;
          const o = e[t];
          void 0 !== o && (n[t] = await r(o));
        }
      }());
      return await Promise.all(o), n;
    }
    class ki {
      constructor(e) {
        this.options = e;
      }
      async getPrimitiveAuthorship(e) {
        return Si(e, 4, async e => {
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
            r = (0, f.q6)(),
            n = (0, fo.dirname)(e.filePath),
            s = await (0, L.ky5)(r, t, n);
          if (null === s) return;
          const o = (0, fo.relative)(s, e.filePath);
          if (".." === o || o.startsWith(`..${fo.sep}`)) return;
          return function (e) {
            const t = [...e.split("\n")].reverse().find(e => e.trim().length > 0);
            if (void 0 === t) return;
            const [r, n, s, o] = t.trim().split("\0");
            return r && n ? {
              label: n,
              kind: "git",
              authorName: n,
              ...(void 0 !== s && s.length > 0 && {
                authorEmail: s
              }),
              commitSha: r,
              ...(void 0 !== o && o.length > 0 && {
                committedAt: o
              })
            } : void 0;
          }((await t.exec(r, s, ["log", "--follow", "--diff-filter=AR", "--format=%H%x00%an%x00%ae%x00%aI", "--", o], {
            timeout: 3e4,
            caller: "primitiveAuthorship"
          })).stdout);
        } catch (e) {
          return void this.options.logDebug?.(`[primitive-authorship] git authorship failed: ${String(e)}`);
        }
      }
    }
    async function xi(e) {
      try {
        await e.reload(), e.notifyPluginsChanged();
      } catch (t) {
        throw e.onFailure?.(t), t;
      }
    }
    async function Ei(e) {
      try {
        await xi(e);
      } catch {}
    }
    function Ii(e, t) {
      let r;
      return {
        schedule: () => {
          r && clearTimeout(r), r = setTimeout(async () => {
            r = void 0, await t();
          }, e);
        },
        dispose: () => {
          r && (clearTimeout(r), r = void 0);
        }
      };
    }
    async function Ti() {
      delete process.env.CURSOR_PLUGIN_ROOT, delete process.env.CLAUDE_PLUGIN_ROOT;
    }