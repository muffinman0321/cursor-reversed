function te(e, t) {
      let i;
      return {
        schedule: () => {
          i && clearTimeout(i), i = setTimeout(async () => {
            i = void 0, await t();
          }, e);
        },
        dispose: () => {
          i && (clearTimeout(i), i = void 0);
        }
      };
    }
    async function ie() {
      delete process.env.CURSOR_PLUGIN_ROOT, delete process.env.CLAUDE_PLUGIN_ROOT;
    }
    async function re(e) {
      const {
          workspacePaths: t,
          getThirdPartyExtensibilityEnabled: i,
          getAllowUserLocalPluginImports: o,
          deactivateTasks: a,
          context: l,
          gitExecutorPromise: c
        } = e,
        u = new x.KYw(F.homedir()),
        d = (await n.cursor.getAuthId()) ?? "anonymous",
        p = await n.cursor.checkFeatureGate("enable_marketplace_plugin_logging"),
        g = n.window.createOutputChannel("Cursor Plugins", {
          log: !0
        }),
        m = {
          log: (e, t, i) => {
            const o = `[pluginsSubsystem] ${t}`,
              a = new Date().toISOString();
            if (g?.appendLine(`[${a}] [${e}] ${t}`), p) try {
              switch (e) {
                case "debug":
                  n.cursor.logStructuredDebug("agent_exec", o, i, {
                    disableConsoleFallback: !0
                  });
                  break;
                case "info":
                  n.cursor.logStructuredInfo("agent_exec", o, i, {
                    disableConsoleFallback: !0
                  });
                  break;
                case "warn":
                  n.cursor.logStructuredWarn("agent_exec", o, i, {
                    disableConsoleFallback: !0
                  });
                  break;
                case "error":
                  n.cursor.logStructuredError("agent_exec", o, void 0, i, {
                    disableConsoleFallback: !0
                  });
                  break;
                default:
                  throw new Error(`Unhandled plugin metrics log level: ${e}`);
              }
            } catch (e) {
              A.error((0, r.q6)(), "Failed to log plugin metrics", {
                error: String(e)
              });
            }
          },
          increment: (e, t, i) => {
            p && n.cursor.metricsIncrement({
              stat: e,
              value: t,
              tags: i
            });
          },
          distribution: (e, t, i) => {
            p && n.cursor.metricsDistribution({
              stat: e,
              value: t,
              tags: i
            });
          },
          captureException: (e, t) => {
            p && n.cursor.captureException(e, t);
          }
        },
        f = (0, _.join)(F.homedir(), ".cursor", "plugins", "marketplaces"),
        h = await n.cursor.checkFeatureGate("team_marketplace_mcps"),
        y = await n.cursor.checkFeatureGate("marketplace_origin_distribution");
      let w;
      const v = y ? () => (w ??= (async () => {
          const e = Date.now();
          await function (e) {
            if (void 0 !== e.getToken()) return Promise.resolve();
            const t = e.timeoutMs ?? 5e3;
            return new Promise(i => {
              let r = !1;
              const n = () => {
                  r || (r = !0, clearTimeout(o), a.dispose(), i());
                },
                o = setTimeout(n, t),
                a = e.onDidChangeToken(e => {
                  void 0 !== e && n();
                });
              void 0 !== e.getToken() && n();
            });
          }({
            getToken: () => n.cursor.getCursorAuthToken(),
            onDidChangeToken: e => n.cursor.onDidChangeCursorAuthToken(e)
          }), (async e => {
            try {
              if (m.distribution("marketplace.origin_distribution.auth_wait", Math.min(e, 5e3)), void 0 !== n.cursor.getCursorAuthToken()) return;
              const t = await n.cursor.getAuthId();
              m.increment("marketplace.origin_distribution.auth_wait.error", 1, {
                reason: void 0 === t ? "logged_out" : "exthost_lag"
              });
            } catch {}
          })(Date.now() - e);
        })(), w) : void 0,
        k = (0, x.NwZ)(async () => {
          m.increment("backend_marketplace_client.get_effective_user_plugins.count", 1);
          try {
            return (await n.cursor.getEffectiveUserPlugins(!0)) ?? {
              plugins: []
            };
          } catch (e) {
            throw U(e) || (m.log("error", "Failed to get effective user plugins", {
              error: String(e)
            }), m.increment("backend_marketplace_client.get_effective_user_plugins.error", 1)), e;
          }
        }, {
          marketplaceCacheRoot: f,
          pluginLogger: m,
          extraGitConfig: () => {
            const e = (0, R.w)(n.cursor.getCursorCreds()?.originBackendUrl);
            return (0, x.kdU)(n.cursor.getCursorAuthToken(), void 0 !== e ? [e] : []);
          },
          awaitAuthReady: v,
          listOptions: {
            enableInlinePlugins: h
          },
          sparsePluginClones: !0
        }),
        S = [{
          client: k,
          userId: d,
          cacheManager: new x.WCg(F.homedir())
        }, {
          client: (0, x.NwZ)(async () => {
            try {
              const e = await (0, x.JJ1)(t);
              if (0 === e.length) return {
                plugins: []
              };
              const i = e.filter(e => e.entry.gitUrl),
                o = e.filter(e => !e.entry.gitUrl),
                a = i.filter(({
                  key: e,
                  entry: t
                }) => {
                  const i = t.gitUrl;
                  return !(i && !(0, x.QY1)(i)) || (A.warn((0, r.q6)(), "Ignoring project plugin with invalid gitUrl in .cursor/settings.json", {
                    key: e,
                    gitUrl: i
                  }), !1);
                }).map(({
                  key: e,
                  entry: t
                }) => {
                  const i = (0, x.kXx)(e);
                  return {
                    plugin: {
                      name: i.name,
                      gitUrl: t.gitUrl,
                      gitRef: t.gitRef,
                      gitPath: t.gitPath,
                      marketplace: {
                        name: i.marketplaceName,
                        gitUrl: t.gitUrl,
                        gitRef: t.gitRef
                      }
                    },
                    isEnabled: !0
                  };
                }),
                s = o.length > 0 ? (await n.cursor.resolveProjectPlugins(o.map(e => (0, x.kXx)(e.key)).map(e => ({
                  name: e.name,
                  marketplaceName: e.marketplaceName
                }))))?.plugins?.map(e => ({
                  plugin: e,
                  isEnabled: !0
                })) ?? [] : [];
              return {
                plugins: [...a, ...s]
              };
            } catch (e) {
              throw A.error((0, r.q6)(), "Failed to resolve project plugins", {
                error: String(e)
              }), e;
            }
          }, {
            marketplaceCacheRoot: f,
            pluginLogger: m,
            extraGitConfig: () => {
              const e = (0, R.w)(n.cursor.getCursorCreds()?.originBackendUrl);
              return (0, x.kdU)(n.cursor.getCursorAuthToken(), void 0 !== e ? [e] : []);
            },
            awaitAuthReady: v,
            listOptions: {
              enableInlinePlugins: h
            },
            sparsePluginClones: !0
          }),
          userId: d,
          cacheManager: new x.WCg(F.homedir()),
          pruneOldVersions: !0
        }],
        P = function (e) {
          const t = n.cursor.getCursorAgentExecSecretStorage();
          return {
            get: async i => (await t.get(i)) ?? (await e.secrets.get(i)),
            store: (e, i) => t.store(e, i),
            delete: e => t.delete(e),
            keys: () => t.keys(),
            onDidChange: t.onDidChange
          };
        }(l),
        b = new s.Npg(t, F.homedir(), () => ({
          importThirdPartyPlugins: i(),
          loadUserLocalPlugins: o(),
          loadCursorFirstParty: !0
        }), S, m, async e => {
          try {
            const t = await P.get(`localPluginVariables:${e}`);
            if (t) return JSON.parse(t);
          } catch {}
        }),
        D = new s.gRo(b),
        C = new s.aAA(b),
        I = new s.O0K(b),
        T = {
          reload: async () => {
            await b.reload();
          },
          notifyPluginsChanged: () => {
            n.cursor.notifyPluginsChanged();
          },
          onFailure: e => {
            A.warn((0, r.q6)(), "Failed to refresh plugins", {
              error: String(e)
            });
          }
        },
        E = function (e) {
          let t;
          const i = (e, i) => {
            void 0 !== i && t === e && (t = i);
          };
          return {
            initializeLastSeenUserTeamPluginSignature: async () => {
              const r = t,
                n = await e.getUserTeamPluginSignatureFromBackend();
              i(r, n);
            },
            refreshPlugins: async () => {
              const r = t,
                n = await e.getUserTeamPluginSignatureFromBackend();
              await e.refreshPluginsStrict(), i(r, n);
            },
            refreshPluginsOnWindowFocus: async () => {
              const r = await e.getUserTeamPluginSignatureFromBackend();
              if (void 0 === r) return void (await e.refreshPluginsBestEffort());
              const n = t;
              n !== r && (await e.refreshPluginsStrict(), i(n, r));
            },
            getLastSeenUserTeamPluginSignature: () => t
          };
        }({
          getUserTeamPluginSignatureFromBackend: async () => {
            try {
              return function (e, t = {}) {
                const {
                    enableInlinePlugins: i = !1
                  } = t,
                  r = [],
                  n = e?.marketplaces ?? [];
                for (const t of e?.plugins ?? []) {
                  if (!t.isEnabled) continue;
                  const e = t.plugin;
                  if (e?.name) if (e.gitUrl) r.push(JSON.stringify([t.isTeamRequired ? "team" : "user", e.name, e.gitUrl, (0, x.gFi)(t, n), e.gitPath ?? "", e.releaseRepo ?? "", e.releaseAsset ?? "", e.releaseTag ?? ""]));else {
                    if (!i) continue;
                    r.push(JSON.stringify([t.isTeamRequired ? "team" : "user", e.name, `inline:${e.id ?? ""}`, String(e.updatedAt ?? "")]));
                  }
                }
                return r.sort(), JSON.stringify(r);
              }((await n.cursor.getEffectiveUserPlugins(!0)) ?? {
                plugins: []
              }, {
                enableInlinePlugins: h
              });
            } catch (e) {
              return void (U(e) || A.warn((0, r.q6)(), "Failed to fetch effective user/team plugins for focus refresh", {
                error: String(e)
              }));
            }
          },
          refreshPluginsStrict: async () => {
            await Q(T);
          },
          refreshPluginsBestEffort: async () => {
            await ee(T);
          }
        });
      E.initializeLastSeenUserTeamPluginSignature();
      const M = async () => {
          await E.refreshPlugins();
        },
        L = function (e, t) {
          let i,
            r = 0,
            n = !1,
            o = !1,
            a = !1;
          const s = async () => {
              if (!a && !n) {
                n = !0, r = Date.now();
                try {
                  await t();
                } finally {
                  n = !1, o && !a && (o = !1, l());
                }
              }
            },
            l = () => {
              if (a) return;
              const t = Date.now(),
                l = e - (t - r);
              if (l <= 0) return n ? void (o = !0) : void s();
              i || (i = setTimeout(() => {
                i = void 0, a || (n ? o = !0 : s());
              }, l));
            };
          return {
            schedule: l,
            dispose: () => {
              a = !0, o = !1, i && (clearTimeout(i), i = void 0);
            }
          };
        }(5e3, async () => {
          try {
            await E.refreshPluginsOnWindowFocus();
          } catch {}
        }),
        O = te(2e3, async () => {
          try {
            await M();
          } catch {}
        });
      let $,
        H = !1;
      const q = () => {
          $ ? H = !0 : $ = (async () => {
            do {
              H = !1, await M();
            } while (H);
          })().catch(e => {
            A.error((0, r.q6)(), "Failed to refresh plugins after project settings change", {
              error: String(e)
            });
          }).finally(() => {
            $ = void 0;
          });
        },
        G = n.workspace.createFileSystemWatcher("**/.cursor/settings.json");
      G.onDidCreate(() => {
        q();
      }), G.onDidChange(() => {
        q();
      }), G.onDidDelete(() => {
        q();
      }), a.push(() => {
        G.dispose();
      });
      const V = (0, _.join)(F.homedir(), ".cursor", "plugins", x.DDg),
        W = te(1e3, async () => {
          o() && (await ee(T));
        });
      (async () => {
        if (o()) try {
          await (0, j.mkdir)(V, {
            recursive: !0
          });
          const e = (0, N.watch)(V, {
            recursive: !0
          }, () => {
            W.schedule();
          });
          a.push(() => {
            e.close(), W.dispose();
          });
        } catch (e) {
          A.warn((0, r.q6)(), "Failed to watch user-local plugins directory", {
            error: String(e)
          });
        }
      })();
      const K = new Map(),
        z = te(1e3, async () => {
          await ee(T);
        }),
        J = X({
          pluginsService: b,
          pluginMcpService: D,
          pluginHooksService: C,
          pluginCommandsService: I,
          githubPluginsStore: u,
          refreshPlugins: M,
          pluginMetricsLogger: m,
          backendMarketplaceClient: k,
          workspacePaths: t,
          requestRefreshSchedule: () => O.schedule(),
          secretStorage: P,
          primitiveAuthorshipResolver: new Y({
            gitExecutorPromise: c,
            logDebug: e => A.debug((0, r.q6)(), e)
          })
        }),
        B = n.cursor.registerPluginsProvider({
          ...J,
          addExtensionPlugin: async e => {
            let t;
            await J.addExtensionPlugin(e);
            try {
              t = await (0, j.realpath)(e.path);
            } catch {
              t = e.path;
            }
            if (!K.has(t)) try {
              const e = (0, N.watch)(t, {
                recursive: !0
              }, () => {
                z.schedule();
              });
              K.set(t, e);
            } catch (e) {
              A.warn((0, r.q6)(), "Failed to watch extension plugin directory", {
                path: t,
                error: String(e)
              });
            }
          },
          removeExtensionPlugin: async e => {
            let t;
            await J.removeExtensionPlugin(e);
            try {
              t = await (0, j.realpath)(e.path);
            } catch {
              t = e.path;
            }
            const i = K.get(t);
            i && (i.close(), K.delete(t));
          }
        });
      l.subscriptions.push(B), a.push(() => {
        for (const e of K.values()) e.close();
        K.clear(), z.dispose();
      });
      const Z = n.window.onDidChangeWindowState(e => {
          e.focused && L.schedule();
        }),
        re = n.cursor.onDidChangeAllowUserLocalPluginImports(() => {
          ee(T);
        });
      return l.subscriptions.push({
        dispose: () => {
          Z.dispose(), re.dispose(), L.dispose(), O.dispose();
        }
      }), {
        pluginsService: b,
        refreshPluginHooks: ie
      };
    }
    async function ne(e) {
      const t = n.Uri.file(e).fsPath,
        i = t.endsWith(m.sep) ? t : `${t}${m.sep}`,
        r = (await Promise.all(n.workspace.textDocuments.filter(e => e.isDirty && "file" === e.uri.scheme && e.uri.fsPath.startsWith(i)).map(async e => ({
          path: e.uri.fsPath,
          saved: await e.save()
        })))).filter(({
          saved: e
        }) => !e).map(({
          path: e
        }) => e);
      if (r.length > 0) throw new Error(`Unsaved edits could not be written to disk (${r.join(", ")}).`);
    }
    function oe(e) {
      return "cursor-first-party" === e.identifier.source || "cursor-third-party" === e.identifier.source ? e.identifier.sourceInfo : void 0;
    }
    async function ae(e, t) {
      return (await e.getAllEnabledPlugins()).find(e => oe(e)?.pluginDbId === t);
    }
    function se(e) {
      return new Promise(t => setTimeout(t, e));
    }
    async function le(e, t, i, r) {
      for (let n = 0; n < 5; n++) {
        let o;
        try {
          o = await e.reloadPlugin({
            name: t.pluginName,
            pluginDbId: t.pluginId
          });
        } catch (e) {
          return void r(e);
        }
        if (i(o)) return o;
        n < 4 && (await se(500));
      }
    }
    function ce(e, t) {
      return void 0 !== e && void 0 === e.loadError && oe(e)?.version === t;
    }
    class ue extends Error {
      constructor(e) {
        super(`Refusing to remove "${e}": it is not a skill folder under the user's .cursor/skills`), this.skillDir = e, this.name = "PublishSkillGuardViolationError";
      }
    }
    function de(e) {
      return e.replace(/\\/g, "/");
    }
    function pe(e) {
      const t = (0, m.resolve)((0, m.join)(e.userHomeDirectory, ".cursor", "skills")),
        i = (0, m.relative)(t, (0, m.resolve)(e.skillDir));
      if ("" !== i && !(0, m.isAbsolute)(i) && ".." !== i.split(m.sep)[0]) return de(i);
    }
    async function ge(e, t) {
      const {
          pluginsService: i
        } = e,
        n = (0, m.dirname)(t.skillFilePath),
        o = pe({
          skillDir: n,
          userHomeDirectory: e.userHomeDirectory
        });
      if (void 0 === o) throw new ue(n);
      const a = await le(i, {
        pluginName: t.pluginName,
        pluginId: t.pluginId
      }, e => function (e, t) {
        if (void 0 === e || !ce(e, t.commitSha)) return !1;
        const i = `skills/${t.skillPath}/SKILL.md`;
        return e.skills.some(e => {
          const t = de(e.path);
          return t === i || t.endsWith(`/${i}`);
        });
      }(e, {
        commitSha: t.commitSha,
        skillPath: o
      }), e => A.warn((0, r.q6)(), "Publish skill: plugin reload failed", {
        error: String(e)
      }));
      if (void 0 === a) return {
        confirmed: !1,
        deleted: !1
      };
      if (!(await async function (e) {
        try {
          return await (0, p.stat)(e), !0;
        } catch {
          return !1;
        }
      }(t.skillFilePath))) return A.warn((0, r.q6)(), "Publish skill: local skill vanished before cleanup", {
        skillDir: n
      }), {
        confirmed: !0,
        deleted: !1
      };
      try {
        return await e.deleteDirectoryToTrash(n), {
          confirmed: !0,
          deleted: !0,
          filesMove: {
            previousDir: n,
            nextDir: (0, m.join)(a.installPath, "skills", o)
          }
        };
      } catch (e) {
        return A.warn((0, r.q6)(), "Publish skill: confirmed plugin loaded but failed to trash local skill", {
          skillDir: n,
          error: String(e)
        }), {
          confirmed: !0,
          deleted: !1
        };
      }
    }
    async function me(e) {
      await n.workspace.fs.delete(n.Uri.file(e), {
        recursive: !0,
        useTrash: !0
      });
    }
    function fe(e, t) {
      e.subscriptions.push(n.commands.registerCommand("cursor.publishSkill.packSkillPlugin", e => {
        if (void 0 === e || "string" != typeof e.skillFilePath || "" === e.skillFilePath.trim() || "string" != typeof e.pluginName || "" === e.pluginName.trim()) throw new Error("packSkillPlugin requires a non-empty skillFilePath and pluginName");
        return async function (e) {
          const t = (0, m.dirname)(e.skillFilePath),
            i = pe({
              skillDir: t,
              userHomeDirectory: (0, g.homedir)()
            });
          if (void 0 === i) throw new Error(`Only skills under ~/.cursor/skills can be published; "${t}" is not one.`);
          await ne(t);
          const r = await (0, p.mkdtemp)((0, m.join)((0, g.tmpdir)(), "publish-skill-"));
          try {
            const n = await (0, x.ALO)({
                skills: [{
                  dir: t,
                  relativePath: i
                }],
                targetDir: r,
                pluginName: e.pluginName
              }),
              o = await (0, p.readFile)((0, m.join)(n, "plugin.json"), "utf-8"),
              a = JSON.parse(o),
              s = "string" == typeof a.name && "" !== a.name.trim() ? a.name : e.pluginName;
            return {
              tarGzBase64: (await (0, x.Jwk)(n)).toString("base64"),
              pluginName: s
            };
          } finally {
            await (0, p.rm)(r, {
              recursive: !0,
              force: !0
            }).catch(() => {});
          }
        }(e);
      }), n.commands.registerCommand("cursor.publishSkill.reloadConfirmAndDeleteLocalSkill", async e => {
        if (void 0 === e || "string" != typeof e.skillFilePath || "" === e.skillFilePath.trim() || "string" != typeof e.pluginName || "" === e.pluginName.trim() || "string" != typeof e.pluginId || "" === e.pluginId.trim() || "string" != typeof e.commitSha || "" === e.commitSha.trim()) throw new Error("reloadConfirmAndDeleteLocalSkill requires skillFilePath, pluginName, pluginId, and commitSha");
        let i;
        try {
          i = await t;
        } catch {
          return {
            confirmed: !1,
            deleted: !1
          };
        }
        try {
          return await ge(i, e);
        } catch (e) {
          if (e instanceof ue) return {
            confirmed: !1,
            deleted: !1,
            guardViolation: !0
          };
          throw e;
        }
      }));
    }
    async function he(e, t) {
      const i = await ae(e.pluginsService, t.pluginId);
      if (void 0 === i) throw new Error("The published plugin is not installed locally, so its edits cannot be synced.");
      const r = oe(i)?.name;
      if (void 0 === r || "" === r) throw new Error("The installed plugin has no marketplace name to sync to.");
      if ((0, x.UDB)(r) !== r) throw new Error(`Cannot sync "${r}": its published name is not in the form a plugin manifest can carry.`);
      const n = function (e) {
        const t = (0, m.join)(e.installPath, "skills"),
          i = new Map();
        for (const r of e.skills) {
          const n = (0, m.join)(e.installPath, (0, m.dirname)(r.path)),
            o = (0, m.relative)(t, n);
          "" === o || o.startsWith("..") || (0, m.join)(t, o) !== n || i.set(n, {
            dir: n,
            relativePath: o
          });
        }
        return [...i.values()];
      }(i);
      if (0 === n.length) throw new Error("The published plugin has no skill folder to sync.");
      await e.saveDirtyDocumentsUnder(i.installPath);
      const o = await (0, p.mkdtemp)((0, m.join)((0, g.tmpdir)(), "resync-skill-"));
      try {
        const e = await (0, x.ALO)({
          skills: n,
          targetDir: o,
          pluginName: r,
          displayName: t.displayName
        });
        return {
          tarGzBase64: (await (0, x.Jwk)(e)).toString("base64"),
          pluginName: r,
          installPath: i.installPath
        };
      } finally {
        await (0, p.rm)(o, {
          recursive: !0,
          force: !0
        }).catch(() => {});
      }
    }
    function ye(e, t) {
      e.subscriptions.push(n.commands.registerCommand("cursor.resyncSkill.packInstalledSkillPlugin", async e => {
        const i = function (e) {
          const t = e;
          if (void 0 === t || "string" != typeof t.pluginId || "" === t.pluginId.trim() || "string" != typeof t.displayName || "" === t.displayName.trim()) throw new Error("packInstalledSkillPlugin requires a non-empty pluginId and displayName");
          return {
            pluginId: t.pluginId,
            displayName: t.displayName
          };
        }(e);
        return he(await t, i);
      }), n.commands.registerCommand("cursor.resyncSkill.reloadAndConfirmResync", async e => {
        const i = function (e) {
          const t = e;
          if (void 0 === t || "string" != typeof t.pluginName || "" === t.pluginName.trim() || "string" != typeof t.pluginId || "" === t.pluginId.trim() || "string" != typeof t.commitSha || "" === t.commitSha.trim()) throw new Error("reloadAndConfirmResync requires pluginName, pluginId, and commitSha");
          return {
            pluginName: t.pluginName,
            pluginId: t.pluginId,
            commitSha: t.commitSha
          };
        }(e);
        let n;
        try {
          n = await t;
        } catch {
          return {
            confirmed: !1
          };
        }
        return async function (e, t) {
          const i = await le(e.pluginsService, {
            pluginName: t.pluginName,
            pluginId: t.pluginId
          }, e => ce(e, t.commitSha), e => A.warn((0, r.q6)(), "Resync skill: plugin reload failed", {
            pluginId: t.pluginId,
            error: String(e)
          }));
          return void 0 === i ? {
            confirmed: !1
          } : {
            confirmed: !0,
            installPath: i.installPath
          };
        }(n, i);
      }));
    }
    var we = i(7334),
      ve = i(65716);
    class ke extends Error {
      constructor(e, t) {
        super(`Refusing to move "${e}": it is not a skill folder under "${t}"`), this.skillDir = e, this.expectedRoot = t, this.name = "StoreSkillGuardViolationError";
      }
    }
    function Se(e) {
      const t = e?.code;
      return "string" == typeof t ? t : e instanceof Error ? e.name : "unknown";
    }
    function Pe(e, t) {
      if (!(0, m.isAbsolute)(t) || !(0, m.isAbsolute)(e)) return;
      const i = (0, m.relative)((0, m.resolve)(t), (0, m.resolve)(e));
      return "" === i || (0, m.isAbsolute)(i) || ".." === i.split(m.sep)[0] ? void 0 : i.replace(/\\/g, "/");
    }
    function be(e) {
      return (0, m.join)(e, ".cursor", "skills");
    }
    async function De(e) {
      try {
        return await (0, p.stat)(e), !0;
      } catch {
        return !1;
      }
    }
    async function Ce(e) {
      const t = [];
      let i;
      try {
        i = await (0, p.readdir)(e, {
          withFileTypes: !0
        });
      } catch {
        return t;
      }
      for (const r of i) {
        const i = (0, m.join)(e, r.name);
        r.isDirectory() ? t.push(...(await Ce(i))) : r.isFile() && t.push(i);
      }
      return t;
    }
    async function Ie(e) {
      let t = 0;
      for (const i of await Ce(e)) try {
        t = Math.max(t, (await (0, p.stat)(i)).mtimeMs);
      } catch {}
      return t;
    }
    function Te(e) {
      return {
        confirmed: !1,
        deleted: !1,
        reason: e
      };
    }
    async function Ee(e, t, i) {
      if (!(await De(i.sourceSkillFilePath))) return {
        confirmed: !1,
        reason: t.sourceMissingReason
      };
      await e.saveDirtyDocumentsUnder(t.sourceDir);
      const r = void 0 === i.clearExistingDestination ? void 0 : {
        clear: i.clearExistingDestination,
        stagingDir: (n = t.destinationDir, (0, m.join)((0, m.dirname)(n), `.${(0, m.basename)(n)}.copy-${(0, G.randomUUID)().slice(0, 8)}`))
      };
      var n;
      const o = void 0 !== r;
      if (void 0 === r && (await async function (e) {
        try {
          return await (0, p.lstat)(e), !0;
        } catch {
          return !1;
        }
      }(t.destinationDir))) return {
        confirmed: !1,
        reason: "destination-exists"
      };
      const a = r?.stagingDir ?? t.destinationDir;
      try {
        await (0, p.mkdir)((0, m.dirname)(a), {
          recursive: !0
        }), await (0, p.cp)(t.sourceDir, a, {
          recursive: !0,
          dereference: !0,
          force: !1,
          errorOnExist: !0
        });
      } catch (i) {
        return function (e) {
          const t = e?.code;
          return "ERR_FS_CP_EEXIST" === t || "ERR_FS_CP_DIR_TO_NON_DIR" === t;
        }(i) ? {
          confirmed: !1,
          reason: "destination-exists"
        } : (e.logWarning(`${t.label}: copy failed`, {
          code: Se(i)
        }), await je({
          deps: e,
          copyTarget: a,
          label: t.label
        }), {
          confirmed: !1,
          reason: "copy-failed"
        });
      }
      if (!(await De((0, m.join)(a, "SKILL.md")))) return await je({
        deps: e,
        copyTarget: a,
        label: t.label
      }), {
        confirmed: !1,
        reason: "destination-missing"
      };
      if (void 0 !== r) {
        const i = await r.clear();
        if (void 0 !== i) return await je({
          deps: e,
          copyTarget: r.stagingDir,
          label: t.label
        }), {
          confirmed: !1,
          reason: i
        };
        try {
          await (0, p.rename)(r.stagingDir, t.destinationDir);
        } catch (i) {
          return e.logWarning(`${t.label}: could not move the staged copy in`, {
            code: Se(i)
          }), {
            confirmed: !1,
            reason: "copy-failed"
          };
        }
      }
      const s = await Ce(t.destinationDir);
      if (0 === s.length) return await je({
        deps: e,
        copyTarget: t.destinationDir,
        label: t.label
      }), {
        confirmed: !1,
        reason: "destination-missing"
      };
      let l;
      try {
        l = await t.confirmDurable(s);
      } catch (i) {
        e.logWarning(`${t.label}: durability check failed`, {
          code: Se(i)
        }), l = "not-synced";
      }
      if (void 0 !== l) return e.logWarning(`${t.label}: destination not durable, keeping source`, {
        code: l
      }), o || (await je({
        deps: e,
        copyTarget: t.destinationDir,
        label: t.label
      })), {
        confirmed: !1,
        reason: l
      };
      for (const i of s) if (!(await De(i))) return e.logWarning(`${t.label}: destination vanished during the round`, {
        code: "destination-missing"
      }), {
        confirmed: !1,
        reason: "destination-missing"
      };
      return {
        confirmed: !0,
        copiedFiles: s
      };
    }
    async function xe(e, t, i) {
      if (!(await De(i))) return {
        confirmed: !0,
        deleted: !1,
        reason: t.sourceMissingReason
      };
      try {
        await e.deleteDirectoryToTrash(t.sourceDir);
      } catch (i) {
        return e.logWarning(`${t.label}: confirmed but failed to trash the source`, {
          code: Se(i)
        }), {
          confirmed: !0,
          deleted: !1,
          reason: "delete-failed"
        };
      }
      return {
        confirmed: !0,
        deleted: !0,
        filesMove: {
          previousDir: t.sourceDir,
          nextDir: t.destinationDir
        }
      };
    }
    async function Re(e, t, i) {
      if (!(await De(i.skillFilePath))) return Te(t.sourceMissingReason);
      const r = await De(t.destinationDir);
      if (r && !0 !== i.overwriteAlreadyApproved) {
        const i = await async function (e) {
          const [t, i] = await Promise.all([Ie(e.destinationDir), Ie(e.sourceDir)]);
          return {
            relativePath: e.relativePath,
            destinationModifiedMs: t,
            sourceModifiedMs: i,
            newerCopy: t === i ? "same" : t > i ? "destination" : "source"
          };
        }({
          relativePath: t.relativePath,
          destinationDir: t.destinationDir,
          sourceDir: t.sourceDir
        });
        if (!(await e.confirmStoreOverwrite(i))) return Te("destination-declined");
      }
      const n = await Ee(e, t, {
        sourceSkillFilePath: i.skillFilePath,
        clearExistingDestination: r ? Ne({
          deps: e,
          destinationDir: t.destinationDir,
          label: t.label
        }) : void 0
      });
      return n.confirmed ? await xe(e, t, i.skillFilePath) : Te(n.reason);
    }
    function Ne(e) {
      return async () => {
        try {
          return void (await e.deps.deleteDirectoryToTrash(e.destinationDir));
        } catch (t) {
          return e.deps.logWarning(`${e.label}: failed to trash the copy being replaced`, {
            code: Se(t)
          }), "delete-failed";
        }
      };
    }
    async function je(e) {
      const t = await (0, p.lstat)(e.copyTarget).catch(() => {});
      if (void 0 !== t && t.isDirectory()) try {
        await (0, p.rm)(e.copyTarget, {
          recursive: !0,
          force: !0
        });
      } catch (t) {
        e.deps.logWarning(`${e.label}: failed to clean up a partial copy`, {
          code: Se(t)
        });
      }
    }
    async function Fe(e, t) {
      const i = (0, m.dirname)(t.skillFilePath),
        r = function (e) {
          if ((0, m.isAbsolute)(e.userHomeDirectory)) return Pe(e.skillDir, be(e.userHomeDirectory));
        }({
          skillDir: i,
          userHomeDirectory: e.userHomeDirectory
        });
      if (void 0 === r) throw new ke(i, be(e.userHomeDirectory));
      if (!(0, m.isAbsolute)(e.agentStoreSkillsDir)) throw new ke(i, e.agentStoreSkillsDir);
      return await Re(e, {
        sourceDir: i,
        destinationDir: (0, m.join)(e.agentStoreSkillsDir, ...r.split("/")),
        relativePath: r,
        sourceMissingReason: "source-missing",
        confirmDurable: async t => function (e) {
          return "synced-path" === e;
        }(await e.requestScopedSync(t)) ? void 0 : "not-synced",
        label: "Move skill to store"
      }, t);
    }
    async function _e(e, t) {
      const i = (0, m.dirname)(t.skillFilePath),
        r = function (e) {
          return Pe(e.skillDir, e.agentStoreSkillsDir);
        }({
          skillDir: i,
          agentStoreSkillsDir: e.agentStoreSkillsDir
        });
      if (void 0 === r) throw new ke(i, e.agentStoreSkillsDir);
      if (!(0, m.isAbsolute)(e.userHomeDirectory)) throw new ke(i, e.userHomeDirectory);
      return await Re(e, {
        sourceDir: i,
        destinationDir: (0, m.join)(be(e.userHomeDirectory), ...r.split("/")),
        relativePath: r,
        sourceMissingReason: "nothing-to-move",
        confirmDurable: async () => {},
        label: "Move skill out of store"
      }, t);
    }
    async function Ae(e) {
      const t = [];
      return await Me(e, e, t), t;
    }
    async function Me(e, t, i) {
      let r;
      try {
        r = await (0, p.readdir)(t, {
          withFileTypes: !0
        });
      } catch (e) {
        if ("ENOENT" === Se(e)) return;
        throw e;
      }
      r.sort((e, t) => e.name < t.name ? -1 : e.name > t.name ? 1 : 0);
      for (const n of r) {
        if (!n.isDirectory() || n.name.startsWith(".")) continue;
        const r = (0, m.join)(t, n.name),
          o = Pe(r, e);
        void 0 !== o && ((await De((0, m.join)(r, "SKILL.md"))) ? i.push(o) : await Me(e, r, i));
      }
    }