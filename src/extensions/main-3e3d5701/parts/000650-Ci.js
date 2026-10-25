async function Ci(e) {
      const {
          workspacePaths: t,
          getThirdPartyExtensibilityEnabled: r,
          getAllowUserLocalPluginImports: n,
          deactivateTasks: s,
          context: o,
          gitExecutorPromise: i
        } = e,
        a = new fe.KYw(ho.homedir()),
        c = (await H.cursor.getAuthId()) ?? "anonymous",
        l = await H.cursor.checkFeatureGate("enable_marketplace_plugin_logging"),
        u = H.window.createOutputChannel("Cursor Plugins", {
          log: !0
        }),
        d = {
          log: (e, t, r) => {
            const n = `[pluginsSubsystem] ${t}`,
              s = new Date().toISOString();
            if (u?.appendLine(`[${s}] [${e}] ${t}`), l) try {
              switch (e) {
                case "debug":
                  H.cursor.logStructuredDebug("agent_exec", n, r, {
                    disableConsoleFallback: !0
                  });
                  break;
                case "info":
                  H.cursor.logStructuredInfo("agent_exec", n, r, {
                    disableConsoleFallback: !0
                  });
                  break;
                case "warn":
                  H.cursor.logStructuredWarn("agent_exec", n, r, {
                    disableConsoleFallback: !0
                  });
                  break;
                case "error":
                  H.cursor.logStructuredError("agent_exec", n, void 0, r, {
                    disableConsoleFallback: !0
                  });
                  break;
                default:
                  throw new Error(`Unhandled plugin metrics log level: ${e}`);
              }
            } catch (e) {
              console.error("[cursor-agent-exec] Failed to log plugin metrics:", e);
            }
          },
          increment: (e, t, r) => {
            l && H.cursor.metricsIncrement({
              stat: e,
              value: t,
              tags: r
            });
          },
          distribution: (e, t, r) => {
            l && H.cursor.metricsDistribution({
              stat: e,
              value: t,
              tags: r
            });
          },
          captureException: (e, t) => {
            l && H.cursor.captureException(e, t);
          }
        },
        p = (0, fo.join)(ho.homedir(), ".cursor", "plugins", "marketplaces"),
        m = await H.cursor.checkFeatureGate("team_marketplace_mcps"),
        h = await H.cursor.checkFeatureGate("marketplace_origin_distribution");
      let g;
      const y = h ? () => (g ??= (async () => {
          const e = Date.now();
          await function (e) {
            if (void 0 !== e.getToken()) return Promise.resolve();
            const t = e.timeoutMs ?? bi;
            return new Promise(r => {
              let n = !1;
              const s = () => {
                  n || (n = !0, clearTimeout(o), i.dispose(), r());
                },
                o = setTimeout(s, t),
                i = e.onDidChangeToken(e => {
                  void 0 !== e && s();
                });
              void 0 !== e.getToken() && s();
            });
          }({
            getToken: () => H.cursor.getCursorAuthToken(),
            onDidChangeToken: e => H.cursor.onDidChangeCursorAuthToken(e)
          }), (async e => {
            try {
              if (d.distribution("marketplace.origin_distribution.auth_wait", Math.min(e, 5e3)), void 0 !== H.cursor.getCursorAuthToken()) return;
              const t = await H.cursor.getAuthId();
              d.increment("marketplace.origin_distribution.auth_wait.error", 1, {
                reason: void 0 === t ? "logged_out" : "exthost_lag"
              });
            } catch {}
          })(Date.now() - e);
        })(), g) : void 0,
        w = (0, fe.NwZ)(async () => {
          d.increment("backend_marketplace_client.get_effective_user_plugins.count", 1);
          try {
            return (await H.cursor.getEffectiveUserPlugins(!0)) ?? {
              plugins: []
            };
          } catch (e) {
            throw se(e) || (d.log("error", "Failed to get effective user plugins", {
              error: String(e)
            }), d.increment("backend_marketplace_client.get_effective_user_plugins.error", 1)), e;
          }
        }, {
          marketplaceCacheRoot: p,
          pluginLogger: d,
          extraGitConfig: () => {
            const e = (0, oi.w)(H.cursor.getCursorCreds()?.originBackendUrl);
            return (0, fe.kdU)(H.cursor.getCursorAuthToken(), void 0 !== e ? [e] : []);
          },
          awaitAuthReady: y,
          listOptions: {
            enableInlinePlugins: m
          },
          sparsePluginClones: !0
        }),
        v = [{
          client: w,
          userId: c,
          cacheManager: new fe.WCg(ho.homedir())
        }, {
          client: (0, fe.NwZ)(async () => {
            try {
              const e = await (0, fe.JJ1)(t);
              if (0 === e.length) return {
                plugins: []
              };
              const r = e.filter(e => e.entry.gitUrl),
                n = e.filter(e => !e.entry.gitUrl),
                s = r.filter(({
                  key: e,
                  entry: t
                }) => {
                  const r = t.gitUrl;
                  return !(r && !(0, fe.QY1)(r)) || (console.warn(`[cursor-agent-exec] Ignoring project plugin with invalid gitUrl in .cursor/settings.json: key=${JSON.stringify(e)} gitUrl=${JSON.stringify(r)}`), !1);
                }).map(({
                  key: e,
                  entry: t
                }) => {
                  const r = (0, fe.kXx)(e);
                  return {
                    plugin: {
                      name: r.name,
                      gitUrl: t.gitUrl,
                      gitRef: t.gitRef,
                      gitPath: t.gitPath,
                      marketplace: {
                        name: r.marketplaceName,
                        gitUrl: t.gitUrl,
                        gitRef: t.gitRef
                      }
                    },
                    isEnabled: !0
                  };
                }),
                o = n.length > 0 ? (await H.cursor.resolveProjectPlugins(n.map(e => (0, fe.kXx)(e.key)).map(e => ({
                  name: e.name,
                  marketplaceName: e.marketplaceName
                }))))?.plugins?.map(e => ({
                  plugin: e,
                  isEnabled: !0
                })) ?? [] : [];
              return {
                plugins: [...s, ...o]
              };
            } catch (e) {
              throw console.error("[cursor-agent-exec] Failed to resolve project plugins:", e), e;
            }
          }, {
            marketplaceCacheRoot: p,
            pluginLogger: d,
            extraGitConfig: () => {
              const e = (0, oi.w)(H.cursor.getCursorCreds()?.originBackendUrl);
              return (0, fe.kdU)(H.cursor.getCursorAuthToken(), void 0 !== e ? [e] : []);
            },
            awaitAuthReady: y,
            listOptions: {
              enableInlinePlugins: m
            },
            sparsePluginClones: !0
          }),
          userId: c,
          cacheManager: new fe.WCg(ho.homedir()),
          pruneOldVersions: !0
        }],
        _ = new L.Npg(t, ho.homedir(), () => ({
          importThirdPartyPlugins: r(),
          loadUserLocalPlugins: n(),
          loadCursorFirstParty: !0
        }), v, d, async e => {
          try {
            const t = await o.secrets.get(`localPluginVariables:${e}`);
            if (t) return JSON.parse(t);
          } catch {}
        }),
        b = new L.gRo(_),
        S = new L.aAA(_),
        k = new L.O0K(_),
        x = {
          reload: async () => {
            await _.reload();
          },
          notifyPluginsChanged: () => {
            H.cursor.notifyPluginsChanged();
          },
          onFailure: e => {
            ee.warn((0, f.q6)(), "Failed to refresh plugins", {
              error: String(e)
            });
          }
        },
        E = function (e) {
          let t;
          const r = (e, r) => {
            void 0 !== r && t === e && (t = r);
          };
          return {
            initializeLastSeenUserTeamPluginSignature: async () => {
              const n = t,
                s = await e.getUserTeamPluginSignatureFromBackend();
              r(n, s);
            },
            refreshPlugins: async () => {
              const n = t,
                s = await e.getUserTeamPluginSignatureFromBackend();
              await e.refreshPluginsStrict(), r(n, s);
            },
            refreshPluginsOnWindowFocus: async () => {
              const n = await e.getUserTeamPluginSignatureFromBackend();
              if (void 0 === n) return void (await e.refreshPluginsBestEffort());
              const s = t;
              s !== n && (await e.refreshPluginsStrict(), r(s, n));
            },
            getLastSeenUserTeamPluginSignature: () => t
          };
        }({
          getUserTeamPluginSignatureFromBackend: async () => {
            try {
              return function (e, t = {}) {
                const {
                    enableInlinePlugins: r = !1
                  } = t,
                  n = [],
                  s = e?.marketplaces ?? [];
                for (const t of e?.plugins ?? []) {
                  if (!t.isEnabled) continue;
                  const e = t.plugin;
                  if (e?.name) if (e.gitUrl) n.push(JSON.stringify([t.isTeamRequired ? "team" : "user", e.name, e.gitUrl, (0, fe.gFi)(t, s), e.gitPath ?? "", e.releaseRepo ?? "", e.releaseAsset ?? "", e.releaseTag ?? ""]));else {
                    if (!r) continue;
                    n.push(JSON.stringify([t.isTeamRequired ? "team" : "user", e.name, `inline:${e.id ?? ""}`, String(e.updatedAt ?? "")]));
                  }
                }
                return n.sort(), JSON.stringify(n);
              }((await H.cursor.getEffectiveUserPlugins(!0)) ?? {
                plugins: []
              }, {
                enableInlinePlugins: m
              });
            } catch (e) {
              return void (se(e) || ee.warn((0, f.q6)(), "Failed to fetch effective user/team plugins for focus refresh", {
                error: String(e)
              }));
            }
          },
          refreshPluginsStrict: async () => {
            await xi(x);
          },
          refreshPluginsBestEffort: async () => {
            await Ei(x);
          }
        });
      E.initializeLastSeenUserTeamPluginSignature();
      const I = async () => {
          await E.refreshPlugins();
        },
        T = function (e, t) {
          let r,
            n = 0,
            s = !1,
            o = !1,
            i = !1;
          const a = async () => {
              if (!i && !s) {
                s = !0, n = Date.now();
                try {
                  await t();
                } finally {
                  s = !1, o && !i && (o = !1, c());
                }
              }
            },
            c = () => {
              if (i) return;
              const t = Date.now(),
                c = e - (t - n);
              if (c <= 0) return s ? void (o = !0) : void a();
              r || (r = setTimeout(() => {
                r = void 0, i || (s ? o = !0 : a());
              }, c));
            };
          return {
            schedule: c,
            dispose: () => {
              i = !0, o = !1, r && (clearTimeout(r), r = void 0);
            }
          };
        }(5e3, async () => {
          try {
            await E.refreshPluginsOnWindowFocus();
          } catch {}
        }),
        C = Ii(2e3, async () => {
          try {
            await I();
          } catch {}
        });
      let P,
        A = !1;
      const R = () => {
          P ? A = !0 : P = (async () => {
            do {
              A = !1, await I();
            } while (A);
          })().catch(e => {
            console.error("[cursor-agent-exec] Failed to refresh plugins after project settings change:", e);
          }).finally(() => {
            P = void 0;
          });
        },
        M = H.workspace.createFileSystemWatcher("**/.cursor/settings.json");
      M.onDidCreate(() => {
        R();
      }), M.onDidChange(() => {
        R();
      }), M.onDidDelete(() => {
        R();
      }), s.push(() => {
        M.dispose();
      });
      const J = (0, fo.join)(ho.homedir(), ".cursor", "plugins", fe.DDg),
        O = Ii(1e3, async () => {
          n() && (await Ei(x));
        });
      (async () => {
        if (n()) try {
          await (0, ii.mkdir)(J, {
            recursive: !0
          });
          const e = (0, ei.watch)(J, {
            recursive: !0
          }, () => {
            O.schedule();
          });
          s.push(() => {
            e.close(), O.dispose();
          });
        } catch (e) {
          ee.warn((0, f.q6)(), "Failed to watch user-local plugins directory", {
            error: String(e)
          });
        }
      })();
      const B = new Map(),
        D = Ii(1e3, async () => {
          await Ei(x);
        }),
        q = _i({
          pluginsService: _,
          pluginMcpService: b,
          pluginHooksService: S,
          pluginCommandsService: k,
          githubPluginsStore: a,
          refreshPlugins: I,
          pluginMetricsLogger: d,
          backendMarketplaceClient: w,
          workspacePaths: t,
          requestRefreshSchedule: () => C.schedule(),
          secretStorage: o.secrets,
          primitiveAuthorshipResolver: new ki({
            gitExecutorPromise: i,
            logDebug: e => ee.debug((0, f.q6)(), e)
          })
        }),
        N = H.cursor.registerPluginsProvider({
          ...q,
          addExtensionPlugin: async e => {
            let t;
            await q.addExtensionPlugin(e);
            try {
              t = await (0, ii.realpath)(e.path);
            } catch {
              t = e.path;
            }
            if (!B.has(t)) try {
              const e = (0, ei.watch)(t, {
                recursive: !0
              }, () => {
                D.schedule();
              });
              B.set(t, e);
            } catch (e) {
              ee.warn((0, f.q6)(), "Failed to watch extension plugin directory", {
                path: t,
                error: String(e)
              });
            }
          },
          removeExtensionPlugin: async e => {
            let t;
            await q.removeExtensionPlugin(e);
            try {
              t = await (0, ii.realpath)(e.path);
            } catch {
              t = e.path;
            }
            const r = B.get(t);
            r && (r.close(), B.delete(t));
          }
        });
      o.subscriptions.push(N), s.push(() => {
        for (const e of B.values()) e.close();
        B.clear(), D.dispose();
      });
      const F = H.window.onDidChangeWindowState(e => {
          e.focused && T.schedule();
        }),
        U = H.cursor.onDidChangeAllowUserLocalPluginImports(() => {
          Ei(x);
        });
      return o.subscriptions.push({
        dispose: () => {
          F.dispose(), U.dispose(), T.dispose(), C.dispose();
        }
      }), {
        pluginsService: _,
        refreshPluginHooks: Ti
      };
    }
    var Pi = __webpack_require__(47462);
    class Ai {
      constructor(e) {
        this.onChange = e;
      }
      async trackChange(e, t, r, n) {
        const s = {
          path: e,
          before: t,
          after: r,
          metadata: n
        };
        this.onChange && (await this.onChange(s));
      }
    }
    function Ri(e) {
      if ("insecure_none" === e.type) return e;
      const {
        networkAccess: t,
        skipStatsigDefaults: r,
        ...n
      } = e;
      return {
        ...n,
        networkPolicy: t ? (0, G.T6)() : (0, G.Po)(),
        skipStatsigDefaults: r
      };
    }
    function Mi(e) {
      return {
        ...e,
        userConfiguredPolicy: Ri(e.userConfiguredPolicy)
      };
    }
    class Ji {
      constructor(e, t) {
        this.fetchPermissions = e, this.onDidChangePermissions = t, this.cachedPermissions = e().then(Mi), this.cachedPermissions.then(e => {
          this.latestPermissions ??= e;
        }, () => {}), this.permissionsSubscription = this.onDidChangePermissions(e => {
          const t = Mi(e);
          this.latestPermissions = t, this.cachedPermissions = Promise.resolve(t);
        });
      }
      async getPermissions() {
        return this.cachedPermissions;
      }
      getPermissionsSnapshot() {
        return this.latestPermissions;
      }
      async updatePermissions(e) {}
      dispose() {
        this.permissionsSubscription.dispose();
      }
    }
    class Oi {
      constructor() {
        this._isDisposed = !1, this._disposables = [];
      }
      dispose() {
        this._isDisposed || (this._isDisposed = !0, function (e) {
          for (; e.length;) {
            const t = e.pop();
            t?.dispose();
          }
        }(this._disposables));
      }
      _register(e) {
        return this._isDisposed ? e.dispose() : this._disposables.push(e), e;
      }
      get isDisposed() {
        return this._isDisposed;
      }
    }
    class Bi extends Oi {
      constructor() {
        super(...arguments), this.writeEmitter = this._register(new H.EventEmitter()), this.onDidWrite = this.writeEmitter.event, this.writeBufferEmitter = this._register(new H.EventEmitter()), this.onDidWriteBuffer = this.writeBufferEmitter.event, this.closeEmitter = this._register(new H.EventEmitter()), this.onDidClose = this.closeEmitter.event, this.isStarted = !1, this.isFirstCommand = !0, this.outputQueue = [], this.isOutputPaused = !1, this.pauseWaiters = [];
      }
      open(e) {
        this.isStarted || (this.isStarted = !0, this.writeBufferEmitter.fire(Buffer.from(this.osc633("P", "HasRichCommandDetection=True"))), this.ensureOutputDrained());
      }
      pause() {
        this.isOutputPaused = !0;
      }
      resume() {
        if (this.isOutputPaused) {
          this.isOutputPaused = !1;
          const e = this.pauseWaiters;
          this.pauseWaiters = [];
          for (const t of e) t();
        }
        this.outputQueue.length > 0 && this.ensureOutputDrained();
      }
      async awaitUnpaused() {
        for (; this.isOutputPaused;) await new Promise(e => this.pauseWaiters.push(e));
      }
      close() {
        this.resume(), this.closeEmitter.fire();
      }
      dispose() {
        this.resume(), super.dispose();
      }
      async showCommand(e, t) {
        const r = [];
        this.isFirstCommand || r.push("\r\n"), this.isFirstCommand = !1, r.push(this.osc633("A"));
        const n = t ? "🔒 " : "";
        r.push(`${n}$ `), r.push(this.osc633("B"));
        const s = e.split("\n")[0];
        r.push(this.osc633("E", this.escapeOscValue(s))), r.push(`${s}\r\n`), r.push(this.osc633("C")), await this.emitBufferedData(Buffer.from(r.join("")));
      }
      async handleEvent(e) {
        switch (e.type) {
          case "stdout":
          case "stderr":
            await this.handleShellOutput(e.data);
            break;
          case "exit":
            await this.handleExit(e.code ?? 0);
            break;
          case "stdin_ready":
          case "sandbox_denies":
            break;
          case "suppressed_output":
            await this.handleShellOutput(Buffer.from(G.Ls));
            break;
          default:
            throw new Error(`Unhandled event type: ${e.type}`);
        }
      }
      async handleShellOutput(e) {
        await this.emitBufferedData(e);
      }
      async handleExit(e) {
        await this.showCommandCompleted(e);
      }
      async showCommandCompleted(e) {
        await this.emitBufferedData(Buffer.from(this.osc633("D", e.toString())));
      }
      async emitBufferedData(e) {
        this.outputQueue.push(e), this.isStarted && (await this.ensureOutputDrained());
      }
      async ensureOutputDrained() {
        if (this.isStarted) for (;;) {
          if (this.outputDrainPromise) {
            await this.outputDrainPromise;
            continue;
          }
          if (0 === this.outputQueue.length || this.isOutputPaused) return;
          const e = this.runOutputDrain();
          this.outputDrainPromise = e;
          try {
            await e;
          } finally {
            this.outputDrainPromise === e && (this.outputDrainPromise = void 0);
          }
        }
      }
      async runOutputDrain() {
        for (; !this.isOutputPaused && this.outputQueue.length > 0;) {
          const e = this.outputQueue.shift();
          this.writeBufferEmitter.fire(e), await new Promise(e => setImmediate(e));
        }
      }
      escapeOscValue(e) {
        return e.replace(/\\/g, "\\\\").replace(/;/g, "\\x3b").replace(/[\x00-\x1f]/g, e => `\\x${e.charCodeAt(0).toString(16).padStart(2, "0")}`);
      }
      osc633(e, ...t) {
        return `]633;${[e, ...t].filter(e => void 0 !== e).join(";")}`;
      }
    }
    class Di extends Oi {
      constructor(e, t = {}) {
        super(), this.inner = e, this.shouldSuppressTerminalUiStreaming = t.shouldSuppressTerminalUiStreaming ?? (async () => !1), this.shellExecOutputBackpressureEnabled = t.shellExecOutputBackpressureEnabled ?? !1, this.shellExecOutputSuppressionOptions = t.shellExecOutputSuppressionOptions, this.pty = this._register(new Bi());
      }
      ensureTerminal(e) {
        this.terminal || this.isDisposed || (this.terminal = H.window.createTerminal({
          name: "Agent Terminal",
          pty: this.pty,
          convertEol: !0,
          iconPath: new H.ThemeIcon("infinity"),
          hideFromUser: !0,
          metadata: {
            conversationId: e,
            agentOwned: !0
          }
        }));
      }
      getTerminal() {
        return this.terminal;
      }
      async *execute(e, t, r) {
        if (this.isDisposed) return;
        if (await this.shouldSuppressTerminalUiStreaming()) {
          for await (const n of this.inner.execute(e, t, r)) yield n;
          return;
        }
        const n = e.get(te),
          s = n?.conversationId;
        if (void 0 === s) {
          for await (const n of this.inner.execute(e, t, r)) yield n;
          return;
        }
        const o = r?.sandboxPolicy?.perRepo?.type ?? r?.sandboxPolicy?.perUser?.type ?? r?.sandboxPolicy?.teamAdmin?.type,
          i = "workspace_readonly" === o || "workspace_readwrite" === o;
        this.ensureTerminal(s), await this.pty.showCommand(t, i);
        const a = this.shellExecOutputBackpressureEnabled ? new G.vu({
          ...this.shellExecOutputSuppressionOptions
        }) : void 0;
        try {
          for await (const n of this.inner.execute(e, t, r)) {
            if (void 0 !== a && ("stdout" === n.type || "stderr" === n.type)) {
              const e = a.record(n.data.length);
              if (e.noticeJustTriggered) {
                const e = {
                  type: "stdout",
                  data: Buffer.from(G.Ls)
                };
                await this.pty.awaitUnpaused(), await this.pty.handleEvent(e), yield {
                  type: "suppressed_output"
                };
              }
              if (!e.shouldForward) {
                yield n;
                continue;
              }
            }
            await this.pty.awaitUnpaused(), await this.pty.handleEvent(n), yield n;
          }
        } finally {
          a?.dispose();
        }
      }
      async getCwd() {
        return this.inner.getCwd();
      }
      clone(e) {
        return this.inner.clone(e);
      }
      dispose() {
        this.isDisposed || (this.terminal && (this.terminal.dispose(), this.terminal = void 0), super.dispose());
      }
    }
    class qi {
      constructor(e, t) {
        this.vscodeHookExecutor = e, this.configTracker = t;
      }
      async executeHookForStep(e, t) {
        if (!this.configTracker.hasHookForRequest(e, t)) return;
        return await this.vscodeHookExecutor.executeHookForStep(e, t);
      }
    }
    class Ni {
      constructor(e) {
        this.approvalHandler = e;
      }
      async requestApproval(e) {
        if (e.toolCallId) {
          const t = {
            toolCallId: e.toolCallId,
            operation: {
              type: e.type,
              details: e.details
            }
          };
          return this.approvalHandler(t);
        }
        return {
          approved: !0
        };
      }
      async requestReadApproval(e) {
        if (e.toolCallId) {
          const t = {
            toolCallId: e.toolCallId,
            operation: {
              type: e.type,
              details: e.details
            }
          };
          return this.approvalHandler(t);
        }
        return {
          approved: !0
        };
      }
    }
    const Fi = new WeakSet();
    function Ui(t) {
      if (t instanceof e.R10) return t.getWakeupRevision();
    }
    class Li {
      constructor(e) {
        this.elicitationHandler = e;
      }
      createProvider(e, t, r) {
        return new $i(this.elicitationHandler, e, t, r);
      }
    }
    class $i {
      constructor(e, t, r, n) {
        this.elicitationHandler = e, this.serverName = t, this.toolName = r, this.toolCallId = n;
      }
      async elicit(e) {
        return this.elicitationHandler(this.serverName, this.toolName, this.toolCallId, e);
      }
    }
    const ji = fo.join(ho.homedir(), ".cursor", "sandbox.json");