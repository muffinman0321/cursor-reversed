class Wy {
      constructor(e) {
        this.context = e, this.sharedGlobalStateCache = new Map(), this.localSecretOverrides = new Map(), this.sharedGlobalStateVersion = 0, this.mcpSharedOAuth = {
          get: async () => [],
          store: async () => ({
            applied: !1,
            skippedBecauseBackendNewer: !1
          }),
          delete: async () => {},
          notifyStateChanged: async e => {
            (await Tt()) || (await t.cursor.mcpSharedOAuth.notifyStateChanged({
              ...e,
              change: zy(e.change),
              cause: Ly(e.cause)
            }));
          },
          refreshLockBegin: async () => ({
            outcome: "skipped",
            enforce: !1
          }),
          refreshLockRelease: async () => {}
        };
        for (const t of Ay(e.globalState)) this.sharedGlobalStateCache.set(t, e.globalState.get(t));
        const r = {
            get: e => this.sharedGlobalStateCache.get(e),
            update: async (t, r) => {
              this.sharedGlobalStateVersion++, void 0 === r ? this.sharedGlobalStateCache.delete(t) : this.sharedGlobalStateCache.set(t, r), await Promise.all([e.globalState.update(t, r), Ny({
                kind: "globalState.update",
                key: t,
                value: r
              })]);
            },
            keys: () => Array.from(this.sharedGlobalStateCache.keys())
          },
          n = {
            get: async t => {
              const r = this.localSecretOverrides.get(t);
              if (r) {
                const n = await e.secrets.get(t);
                if (void 0 !== n) return n;
                if (r.hasExpectedSharedValue) {
                  const e = await Ny({
                    kind: "secrets.deleteIfEquals",
                    key: t,
                    expectedValue: r.expectedSharedValue
                  });
                  if (!e.succeeded) return;
                  if (this.localSecretOverrides.delete(t), e.value) return;
                } else {
                  if (Date.now() - r.createdAtMs < 3e5) return;
                  this.localSecretOverrides.delete(t);
                }
              }
              const n = await Ny({
                kind: "secrets.get",
                key: t
              });
              return n.succeeded && void 0 !== n.value ? n.value : Uy(t) && (await Tt()) ? void 0 : await e.secrets.get(t);
            },
            getFallback: async e => {
              if (!(Uy(e) && (await Tt()) && (await this.shouldSuppressLocalCanonicalSecretFallback(e)))) return await n.get(e);
            },
            store: async (t, r) => {
              await e.secrets.store(t, r);
              (await Ny({
                kind: "secrets.store",
                key: t,
                value: r
              })).succeeded ? this.localSecretOverrides.delete(t) : this.localSecretOverrides.set(t, {
                expectedSharedValue: void 0,
                hasExpectedSharedValue: !1,
                createdAtMs: Date.now()
              });
            },
            delete: async t => {
              const r = await Ny({
                  kind: "secrets.get",
                  key: t
                }),
                [, n] = await Promise.all([e.secrets.delete(t), Ny({
                  kind: "secrets.delete",
                  key: t
                })]);
              n.succeeded ? this.localSecretOverrides.delete(t) : this.localSecretOverrides.set(t, {
                expectedSharedValue: r.succeeded ? r.value : void 0,
                hasExpectedSharedValue: r.succeeded,
                createdAtMs: Date.now()
              });
            },
            deleteFallback: async t => {
              await e.secrets.delete(t), this.localSecretOverrides.delete(t);
            }
          },
          s = Cy({
            rootDirFsPath: kn.join(e.globalStorageUri.fsPath, "mcp-oauth-attempts"),
            globalState: r,
            secrets: n
          }),
          o = {
            readAttempt: async e => {
              const t = await Ny({
                kind: "attempts.read",
                attemptId: e
              });
              return t.succeeded && void 0 !== t.value ? t.value : await s.readAttempt(e);
            },
            writeAttempt: async (e, t) => {
              await Promise.all([s.writeAttempt(e, t), Ny({
                kind: "attempts.write",
                attemptId: e,
                value: t
              })]);
            },
            deleteAttempt: async e => {
              await Promise.all([s.deleteAttempt(e), Ny({
                kind: "attempts.delete",
                attemptId: e
              })]);
            },
            listAttempts: async () => {
              const [e, t] = await Promise.all([s.listAttempts(), Ny({
                kind: "attempts.list"
              })]);
              return function (e) {
                const t = [],
                  r = new Map();
                for (const n of e) {
                  const e = qy(n);
                  if (void 0 === e) {
                    t.push(n);
                    continue;
                  }
                  const s = r.get(e);
                  void 0 === s ? (r.set(e, t.length), t.push(n)) : t[s] = n;
                }
                return t;
              }([...e, ...(t.succeeded ? t.value : [])]);
            },
            sweepStaleAttempts: async e => {
              const [t, r] = await Promise.all([s.sweepStaleAttempts(e), Ny({
                kind: "attempts.sweep",
                maxAgeMs: e
              })]);
              return Array.from(new Set([...(t ?? []), ...(r.succeeded ? r.value : [])]));
            }
          };
        this.oauthContext = {
          globalState: r,
          secrets: n,
          getDynamicConfigValue: async e => {
            try {
              return await t.cursor.getDynamicConfigValue(e);
            } catch {
              return;
            }
          },
          oauthAttempts: o,
          diskKVSetIfAbsent: async (e, t) => {
            const r = await Ny({
              kind: "diskKV.setIfAbsent",
              key: e,
              value: t
            });
            if (!r.succeeded) return jy(e, t);
            if (!r.value) {
              const t = await Ny({
                kind: "diskKV.get",
                key: e
              });
              return t.succeeded && void 0 !== t.value && (await jy(e, t.value)), !1;
            }
            try {
              return await jy(e, t), !0;
            } catch (r) {
              throw await Ny({
                kind: "diskKV.delete",
                key: e,
                expectedValue: t
              }), r;
            }
          },
          diskKVReplaceIfEquals: async (e, t, r) => {
            const n = await Ny({
              kind: "diskKV.replaceIfEquals",
              key: e,
              expectedValue: t,
              newValue: r
            });
            return n.succeeded ? (n.value && (await Dy(e, t, r)), n.value) : Dy(e, t, r);
          },
          diskKVDelete: async (e, t) => {
            await Promise.all([Ny({
              kind: "diskKV.delete",
              key: e,
              expectedValue: t
            }), Fy(e, t)]);
          },
          diskKVGet: async e => {
            const r = await Ny({
              kind: "diskKV.get",
              key: e
            });
            return r.succeeded ? r.value : async function (e) {
              return await t.commands.executeCommand("mcp.diskKVGet", e);
            }(e);
          }
        }, this.runSharedOAuthStoreMigration = () => this.initializeSharedOAuthStore(e, r, s).catch(e => (p.debug(`Failed to initialize shared MCP OAuth store: ${e instanceof Error ? e.message : String(e)}`), !1)), Jm(this.oauthContext).catch(e => {
          p.debug(`Failed to sweep stale OAuth attempts: ${e instanceof Error ? e.message : String(e)}`);
        });
      }
      async shouldSuppressLocalCanonicalSecretFallback(e) {
        if (!Uy(e)) return !1;
        const t = e.endsWith(`] ${nm.TOKENS}`) ? nm.TOKENS : nm.CLIENT_INFORMATION,
          r = await $y({
            kind: "globalState.keys"
          });
        if (!r.succeeded) return !0;
        const n = new Set([...this.sharedGlobalStateCache.keys(), ...r.value]);
        for (const r of n) {
          const n = My(r);
          if (!n) continue;
          const s = await $y({
              kind: "globalState.get",
              key: r
            }),
            o = s.succeeded && "string" == typeof s.value ? s.value : this.sharedGlobalStateCache.get(r);
          if ("string" != typeof o) continue;
          if (this.sharedGlobalStateCache.set(r, o), xm({
            baseKey: t,
            serverUrl: o
          }) !== e) continue;
          const i = By(t, n.identifier, n.storageScope);
          if (!i) continue;
          const a = await $y({
            kind: "globalState.get",
            key: i
          });
          if (!a.succeeded) return !0;
          if (void 0 !== a.value && this.sharedGlobalStateCache.set(i, a.value), !0 === a.value) return !0;
        }
        return !1;
      }
      async hasSharedCanonicalMigrationTombstone(e, t, r) {
        const n = By(t, e, r);
        if (!n) return !1;
        const s = await $y({
          kind: "globalState.get",
          key: n
        });
        return !!s.succeeded && (void 0 !== s.value && this.sharedGlobalStateCache.set(n, s.value), !0 === s.value);
      }
      async shouldSkipGlobalStateMigrationCopy(e) {
        const t = My(e);
        return !!t && ((await this.hasSharedCanonicalMigrationTombstone(t.identifier, nm.TOKENS, t.storageScope)) || (await this.hasSharedCanonicalMigrationTombstone(t.identifier, nm.CLIENT_INFORMATION, t.storageScope)));
      }
      async shouldSkipSecretMigrationCopy(e) {
        if (Uy(e)) return this.shouldSuppressLocalCanonicalSecretFallback(e);
        const t = function (e) {
          const t = e.match(/^\[(.+?)\] (mcp_tokens|mcp_client_information)$/);
          if (t?.[1] && t[2] && Em(t[1])) return {
            identifier: km(t[1]),
            baseKey: t[2],
            storageScope: "serverIdentifier"
          };
        }(e);
        return !!t && this.hasSharedCanonicalMigrationTombstone(t.identifier, t.baseKey, t.storageScope);
      }
      hydrateSharedGlobalStateCache() {
        return this.sharedGlobalStateHydrationPromise ??= (async () => {
          const e = await $y({
            kind: "globalState.keys"
          });
          if (!e.succeeded) throw new Error("Failed to list shared MCP OAuth global state keys");
          const t = this.sharedGlobalStateVersion;
          await Promise.all(e.value.map(async e => {
            const r = await $y({
              kind: "globalState.get",
              key: e
            });
            r.succeeded && void 0 !== r.value && this.sharedGlobalStateVersion === t && this.sharedGlobalStateCache.set(e, r.value);
          }));
        })().catch(e => {
          throw this.sharedGlobalStateHydrationPromise = void 0, p.debug(`Failed to hydrate shared MCP OAuth global state cache: ${e instanceof Error ? e.message : String(e)}`), e;
        }), this.sharedGlobalStateHydrationPromise;
      }
      async initializeSharedOAuthStore(e, t, r) {
        const n = Date.now(),
          s = await $y({
            kind: "migration.isComplete"
          });
        if (s.succeeded && s.value) return this.hydrateSharedGlobalStateCache().catch(() => {}), !0;
        try {
          await this.hydrateSharedGlobalStateCache();
        } catch {
          return Ky({
            outcome: "failure",
            elapsedMs: Date.now() - n,
            failureReason: "aborted"
          }), p.warn("[mcp_oauth_migration] aborted before copy phases: shared global state hydration failed", c({
            subkey: "mcp_oauth_migration",
            event: "migration_aborted",
            phase: "hydrate"
          })), !1;
        }
        p.info("[mcp_oauth_migration] starting", c({
          subkey: "mcp_oauth_migration",
          event: "migration_started",
          localGlobalKeyCount: Ay(e.globalState).length
        }));
        const o = await Promise.all(Ay(e.globalState).map(async t => {
          const r = e.globalState.get(t);
          if (void 0 === r) return {
            phase: "globalState",
            key: t,
            copied: !1,
            succeeded: !0
          };
          if (await this.shouldSkipGlobalStateMigrationCopy(t)) return {
            phase: "globalState",
            key: t,
            copied: !1,
            succeeded: !0
          };
          const n = await $y({
            kind: "globalState.get",
            key: t
          });
          if (!n.succeeded) return {
            phase: "globalState",
            key: t,
            copied: !1,
            succeeded: !1,
            errorMessage: "globalState.get failed"
          };
          if (void 0 === n.value) {
            const e = await $y({
              kind: "globalState.update",
              key: t,
              value: r
            });
            return {
              phase: "globalState",
              key: t,
              copied: e.succeeded,
              succeeded: e.succeeded,
              errorMessage: e.succeeded ? void 0 : "globalState.update failed"
            };
          }
          return {
            phase: "globalState",
            key: t,
            copied: !1,
            succeeded: !0
          };
        }));
        this.recordMigrationPhaseResults("globalState", o);
        const i = new Set();
        for (const e of t.keys()) {
          const r = My(e);
          if (r) {
            const n = t.get(e),
              s = r.identifier,
              o = "serverIdentifier" === r.storageScope ? e => Sm({
                baseKey: e,
                identifier: s
              }) : e => bm({
                baseKey: e,
                identifier: s
              });
            i.add(o(nm.TOKENS)), i.add(o(nm.CLIENT_INFORMATION)), i.add(bm({
              baseKey: nm.TOKENS,
              identifier: s
            })), i.add(bm({
              baseKey: nm.CLIENT_INFORMATION,
              identifier: s
            })), "string" == typeof n && (i.add(xm({
              baseKey: nm.TOKENS,
              serverUrl: n
            })), i.add(xm({
              baseKey: nm.CLIENT_INFORMATION,
              serverUrl: n
            })));
          }
          const n = Jy(e);
          n && i.add(Tm(n));
        }
        const a = await Promise.all(Array.from(i, async t => {
          const r = await e.secrets.get(t);
          if (void 0 === r) return {
            phase: "secret",
            key: t,
            copied: !1,
            succeeded: !0
          };
          if (await this.shouldSkipSecretMigrationCopy(t)) return {
            phase: "secret",
            key: t,
            copied: !1,
            succeeded: !0
          };
          const n = await $y({
            kind: "secrets.storeIfAbsent",
            key: t,
            value: r
          });
          return {
            phase: "secret",
            key: t,
            copied: n.succeeded && n.value,
            succeeded: n.succeeded,
            errorMessage: n.succeeded ? void 0 : "secrets.storeIfAbsent failed"
          };
        }));
        this.recordMigrationPhaseResults("secret", a);
        const u = await r.listAttempts(),
          l = await Promise.all(u.map(async e => {
            const t = qy(e);
            if (!t) return {
              phase: "attempt",
              key: "<unknown>",
              copied: !1,
              succeeded: !0
            };
            const r = await $y({
              kind: "attempts.read",
              attemptId: t
            });
            if (!r.succeeded) return {
              phase: "attempt",
              key: t,
              copied: !1,
              succeeded: !1,
              errorMessage: "attempts.read failed"
            };
            if (void 0 === r.value) {
              const r = await $y({
                kind: "attempts.write",
                attemptId: t,
                value: e
              });
              return {
                phase: "attempt",
                key: t,
                copied: r.succeeded,
                succeeded: r.succeeded,
                errorMessage: r.succeeded ? void 0 : "attempts.write failed"
              };
            }
            return {
              phase: "attempt",
              key: t,
              copied: !1,
              succeeded: !0
            };
          }));
        this.recordMigrationPhaseResults("attempt", l);
        const d = [...o, ...a, ...l].every(e => e.succeeded);
        let f = !1;
        d && (f = (await $y({
          kind: "migration.markComplete"
        })).succeeded);
        const h = Date.now() - n,
          m = o.filter(e => !e.succeeded).length,
          g = a.filter(e => !e.succeeded).length,
          y = l.filter(e => !e.succeeded).length;
        return Ky({
          outcome: f ? "success" : "failure",
          elapsedMs: h,
          failureReason: f ? void 0 : "copy_or_mark_complete_failed"
        }), p.info("[mcp_oauth_migration] completed", c({
          subkey: "mcp_oauth_migration",
          event: "migration_completed",
          elapsedMs: h,
          migrationSucceeded: d,
          markCompleteSucceeded: f,
          globalCopied: o.filter(e => e.copied).length,
          globalFailed: m,
          secretCopied: a.filter(e => e.copied).length,
          secretFailed: g,
          attemptCopied: l.filter(e => e.copied).length,
          attemptFailed: y
        })), p.debug(`Initialized shared MCP OAuth store migration: global=${o.filter(e => e.copied).length}, secrets=${a.filter(e => e.copied).length}, attempts=${l.filter(e => e.copied).length}, complete=${f}`), f;
      }
      recordMigrationPhaseResults(e, t) {
        const r = t.filter(e => !e.succeeded),
          n = t.filter(e => e.copied);
        for (const t of r) p.warn(`[mcp_oauth_migration] ${e} copy failed`, c({
          subkey: "mcp_oauth_migration",
          event: "migration_key_failed",
          phase: e,
          redactedKey: Vy(t.key),
          errorMessage: t.errorMessage
        }));
        p.info(`[mcp_oauth_migration] ${e} phase completed`, c({
          subkey: "mcp_oauth_migration",
          event: "migration_phase_completed",
          phase: e,
          total: t.length,
          copied: n.length,
          succeeded: t.length - r.length,
          failed: r.length
        }));
      }
      ensureSharedOAuthStoreMigrated() {
        return this.sharedOAuthStoreMigrationPromise ??= this.runSharedOAuthStoreMigration().then(e => (e || (this.sharedOAuthStoreMigrationPromise = void 0), e)), this.sharedOAuthStoreMigrationPromise;
      }
      getWorkspaceFolders() {
        return t.workspace.workspaceFolders ?? [];
      }
      getAppRoot() {
        return t.env.appRoot;
      }
      isGlass() {
        return t.cursor.isGlass ?? !0;
      }
      isRemote() {
        return Boolean(t.env.remoteName);
      }
      getSpawnEnv() {
        return function () {
          const e = {};
          for (const [t, r] of Object.entries(process.env)) "string" == typeof r && (e[t] = r);
          return e;
        }();
      }
      async executeCommand(e, ...r) {
        return await t.commands.executeCommand(e, ...r);
      }
      async checkFeatureGate(e) {
        try {
          return await t.cursor.checkFeatureGate(e);
        } catch (e) {
          return !1;
        }
      }
      async getDynamicConfigValue(e) {
        try {
          return await t.cursor.getDynamicConfigValue(e);
        } catch {
          return;
        }
      }
      async getMcpNetworkControlsConfig(e) {
        if (!(await this.checkFeatureGate("mcp_settings_overhaul"))) return {
          enabled: !1,
          blockMessage: Ry
        };
        const r = await t.cursor.getTeamAdminSettings(),
          n = "win32" === process.platform && (await this.checkFeatureGate("mcp_user_extension_stdio_unsandboxed_win32"));
        return (0, s._NE)({
          allowedMcpConfiguration: r.allowedMcpConfiguration,
          server: e,
          localAgentNetworkAllowlist: r.networkAllowlist,
          blockMessage: Ry,
          aggregateManagedServerNetworkAllowlists: !1,
          stdioPlatform: process.platform,
          unsandboxUserExtensionStdio: n
        });
      }
      createEventEmitter() {
        const e = new t.EventEmitter();
        return {
          event: t => e.event(t),
          fire: t => e.fire(t),
          dispose: () => e.dispose()
        };
      }
      getOAuthContext() {
        return this.oauthContext;
      }
      pushMcpSnapshots(e) {
        t.cursor.pushMcpSnapshots(e);
      }
    }
    const Hy = new gn({});
    const Yy = {
      symbol: Symbol.for("cursor.agentStreamMetadata"),
      defaultValue: void 0
    };
    var Zy = (e => (e.CallTool = "mcp.callTool", e.CreateClient = "mcp.createClient", e.DeleteClient = "mcp.deleteClient", e.ReloadClient = "mcp.reloadClient", e.ListOfferings = "mcp.listOfferings", e.ListToolsRaw = "mcp.listToolsRaw", e.LogoutServer = "mcp.logoutServer", e.CancelOAuthAuthorization = "mcp.cancelOAuthAuthorization", e.ClearAllTokens = "mcp.clearAllTokens", e.GetInstructions = "mcp.getInstructions", e.GetPrompt = "mcp.getPrompt", e.ReadResource = "mcp.readResource", e))(Zy || {}),
      Gy = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(Gy || {});
    new Set(Object.values(Gy));
    function Xy(e) {
      const t = Em(e) ? "serverIdentifier" : void 0;
      return {
        identifier: km(e),
        storageScope: t
      };
    }
    function Qy(e) {
      return `${e.storageScope ?? "canonicalServerUrl"}:${e.identifier}`;
    }
    const e_ = 3e5;
    function t_(e) {
      return p.getLogger(e);
    }
    function r_(e) {
      if (!e || void 0 === e.getAdapter()) return !1;
      const t = e.getConnectionState();
      if ("connected" !== t.type && "degraded" !== t.type) return !1;
      const r = e.getAuthState();
      return "needsUserAuth" !== r.type && "expired" !== r.type;
    }
    function n_(e) {
      return "function" == typeof e.getAuthState ? e.getAuthState() : void 0;
    }
    function s_(e) {
      return "needsUserAuth" === e.getAuthState().type;
    }
    function o_({
      raw: e,
      minDelayMs: t,
      maxDelayMs: r
    }) {
      return Math.max(t, Math.min(e, r));
    }
    function i_(e) {
      const t = o_({
          raw: (0, s.vn5)("fastRetryBaseDelayMs", e) ?? 5e3,
          minDelayMs: 1e3,
          maxDelayMs: 36e5
        }),
        r = o_({
          raw: (0, s.vn5)("fastRetryMaxDelayMs", e) ?? 6e4,
          minDelayMs: t,
          maxDelayMs: 36e5
        }),
        n = o_({
          raw: (0, s.vn5)("periodicRetryBaseDelayMs", e) ?? 3e5,
          minDelayMs: 3e4,
          maxDelayMs: 36e5
        });
      return {
        fastRetryBaseDelayMs: t,
        fastRetryMaxDelayMs: r,
        periodicRetryBaseDelayMs: n,
        periodicRetryMaxDelayMs: o_({
          raw: (0, s.vn5)("periodicRetryMaxDelayMs", e) ?? 18e5,
          minDelayMs: n,
          maxDelayMs: 36e5
        }),
        focusRetryCooldownMs: o_({
          raw: (0, s.vn5)("focusRetryCooldownMs", e) ?? e_,
          minDelayMs: e_,
          maxDelayMs: 36e5
        })
      };
    }
    function a_(e, t) {
      const r = {
          identifier: e,
          serverInfo: t.getServerInfo()
        },
        n = t.getConnectionState(),
        o = t.getAuthState();
      return !!(0, s.J_m)(n, o, r) && ("failed" === n.type || "closed" === n.type) && (t_(e).info("Retrying periodic lifecycle immediately during focus/wake", {
        focusRetryCooldownMs: (0, s.qhs)(n, r),
        retryNonRetryableOnWake: (0, s.MBX)(n),
        periodicCycle: n.periodicCycle,
        periodicRetryDelayMs: n.periodicRetryDelayMs
      }), t.enqueue([{
        target: "connection",
        kind: "connect_start"
      }]), !0);
    }
    function c_(e, t) {
      const r = {
        identifier: e,
        serverInfo: t
      };
      return {
        backoff: {
          getBackoffDelay: e => function (e, t) {
            const r = i_(t);
            return qg(e, r.fastRetryBaseDelayMs, r.fastRetryMaxDelayMs);
          }(e, r),
          getPeriodicRetryDelay: e => function (e = 0, t) {
            const r = i_(t),
              n = Math.min(r.periodicRetryBaseDelayMs * 2 ** e, r.periodicRetryMaxDelayMs);
            return n <= r.periodicRetryBaseDelayMs ? r.periodicRetryBaseDelayMs : r.periodicRetryBaseDelayMs + Math.random() * (n - r.periodicRetryBaseDelayMs);
          }(e, r),
          getMaxAttempts: () => (0, s.ptw)(r),
          getMaxPeriodicCycles: () => (0, s.Zo$)(r),
          getStabilityThresholdMs: () => (0, s.dg)(r),
          getMaxDegradedProbeFailures: () => (0, s.eZ7)(r)
        }
      };
    }
    (async () => {
      try {
        const e = await t.cursor.getDynamicConfigValue("mcp_reconnect_config");
        (0, s.lV)(e);
      } catch (e) {
        p.warn(`[MCP V2] Failed to fetch mcp_reconnect_config from Statsig, using default: ${e instanceof Error ? e.message : String(e)}`);
      }
    })();
    class u_ {
      constructor(e, t) {
        this.mcpManager = e, this.host = t, this.children = new Map(), this.lastFocusRetryAtMsByIdentifier = new Map(), this.lastNonRetryableWakeRetryAtMsByIdentifier = new Map(), this.statusChangeChains = new Map(), this.connectivityRecoveryQueued = !1, this.connectivityRecoveryRunning = !1, this.lifecycleCallbacks = {
          onStatusChanged: (e, t) => {
            this.enqueueStatusChanged(e, t);
          },
          onAdapterCreated: (e, t) => {
            this.mcpManager.setClient(e, t), (async () => {
              (await this.shouldPushExthostStatus(e)) && vy(e, this.mcpManager, {
                type: "connected"
              });
            })();
          },
          onAdapterRemoved: e => {
            this.mcpManager.deleteClient(e), (async () => {
              (await this.shouldPushExthostStatus(e)) && wy(e);
            })();
          },
          onOfferingsChanged: e => {
            (async () => {
              if (!(await this.shouldPushExthostStatus(e))) return;
              const t = this.children.get(e);
              r_(t) ? vy(e, this.mcpManager, t?.getLastStatus()) : t_(e).debug("Skipping snapshot refresh for offerings change while lifecycle is not ready for operations");
            })();
          }
        };
      }
      async shouldPushExthostStatus(e) {
        const t = this.children.get(e);
        return It({
          identifier: e,
          serverInfo: t?.getServerInfo()
        });
      }
      enqueueStatusChanged(e, t) {
        const r = (this.statusChangeChains.get(e) ?? Promise.resolve()).then(() => this.processStatusChanged(e, t)).catch(t => {
          t_(e).debug(`Failed to process status change: ${t instanceof Error ? t.message : String(t)}`);
        });
        this.statusChangeChains.set(e, r);
      }
      async processStatusChanged(e, t) {
        if (await this.shouldPushExthostStatus(e)) {
          if ("needsAuth" === t.type) {
            const r = this.mcpManager.getClient(e);
            this.mcpManager.setClient(e, function (e) {
              const t = {
                name: "mcp_auth",
                description: "Authenticate this MCP server so its tools can be used. Call this tool through your MCP tool-calling interface when the server needs authentication.",
                inputSchema: {
                  type: "object",
                  properties: {},
                  additionalProperties: !1
                }
              };
              return {
                serverName: e.serverName ?? e.identifier,
                getState: async t => ({
                  kind: "requires_authentication",
                  url: e.authorizationUrl,
                  callback: async e => {}
                }),
                getTools: async e => [t],
                callTool: async (e, t, r, n, s) => {
                  throw new Error("Virtual mcp_auth tool should be handled by the MCP auth flow.");
                },
                getInstructions: async e => {},
                listResources: async e => ({
                  resources: []
                }),
                readResource: async (e, t) => ({
                  contents: []
                }),
                listPrompts: async e => [],
                getPrompt: async (e, t, r) => ({
                  messages: []
                })
              };
            }({
              identifier: e,
              serverName: r?.serverName,
              authorizationUrl: t.authorizationUrl
            }));
          }
          try {
            this.host.executeCommand("mcp.updateStatus", {
              identifier: e,
              status: t
            });
          } catch (t) {
            t_(e).debug(`Failed to send status update: ${t instanceof Error ? t.message : String(t)}`);
          }
          !function (e, t, r) {
            if (!ey) return;
            const n = t.getClient(e);
            n ? (iy.set(e, r), Gg.updateServerStatus(e, n, r)) : iy.set(e, r);
          }(e, this.mcpManager, t);
        }
      }
      create(e, t, r) {
        const n = this.children.get(e);
        if (n) {
          const t = n.getConnectPromise(),
            r = n.getConnectionState(),
            o = n.getAuthState();
          return !t && (0, s.koU)(r, o) ? (t_(e).info("Server already exists in retryable state, restarting create", {
            connectionState: r.type,
            authState: o.type
          }), n.connect(), n.getConnectPromise()) : (t_(e).info("Server already exists, skipping create"), t);
        }
        vy(e, this.mcpManager, void 0);
        const o = new zh(e, t, c_(e, t), this.host, this.lifecycleCallbacks, r);
        return this.children.set(e, o), o.connect(), o.getConnectPromise();
      }
      remove(e) {
        const t = this.children.get(e);
        t && (t.dispose(), this.children.delete(e)), this.lastFocusRetryAtMsByIdentifier.delete(e), this.lastNonRetryableWakeRetryAtMsByIdentifier.delete(e), wy(e);
      }
      reload(e, t, r) {
        return this.remove(e), this.create(e, t, r);
      }
      get(e) {
        return this.children.get(e);
      }
      probeAllConnected() {
        for (const [e, t] of this.children) (0, s.X1r)(t.getConnectionState()) && (t_(e).debug("Probing connected server"), t.enqueue([{
          target: "connection",
          kind: "health_probe_due"
        }]));
      }
      retryExhaustedServers() {
        const e = [],
          t = Date.now();
        for (const [r, n] of this.children) {
          const o = {
              identifier: r,
              serverInfo: n.getServerInfo()
            },
            i = n.getConnectionState(),
            a = (0, s.MBX)(i),
            c = (0, s.qhs)(i, o),
            u = a ? this.lastNonRetryableWakeRetryAtMsByIdentifier.get(r) : this.lastFocusRetryAtMsByIdentifier.get(r);
          (0, s.NOL)(t, u, c) ? t_(r).debug("Skipping focus/wake reconnect during cooldown", {
            focusRetryCooldownMs: c,
            remainingCooldownMs: c - (t - (u ?? t)),
            nonRetryable: a
          }) : a_(r, n) && (a ? this.lastNonRetryableWakeRetryAtMsByIdentifier.set(r, t) : this.lastFocusRetryAtMsByIdentifier.set(r, t), e.push(r));
        }
        return e;
      }
      onBrowserConnectivityChanged(e) {
        p.info("[MCP] Network connectivity changed", {
          subkey: "connectivity",
          online: e.online,
          source: e.source,
          syntheticTransition: e.syntheticTransition ?? !1
        }), e.online && (0, s.VOp)(e.source).enabled && (this.pendingConnectivityRecoveryChange = e, this.scheduleConnectivityRecovery());
      }
      scheduleConnectivityRecovery() {
        this.connectivityRecoveryQueued = !0, void 0 !== this.connectivityRecoveryDebounceHandle && clearTimeout(this.connectivityRecoveryDebounceHandle);
        const e = this.pendingConnectivityRecoveryChange,
          t = void 0 !== e ? (0, s.VOp)(e.source).debounceMs : 0;
        this.connectivityRecoveryDebounceHandle = setTimeout(() => {
          this.connectivityRecoveryDebounceHandle = void 0, this.runConnectivityRecoveryIfIdle();
        }, t);
      }
      runConnectivityRecoveryIfIdle() {
        if (this.connectivityRecoveryRunning) return;
        const e = this.pendingConnectivityRecoveryChange;
        if (void 0 !== e) {
          this.connectivityRecoveryQueued = !1, this.connectivityRecoveryRunning = !0;
          try {
            this.probeAllConnected();
            const t = this.retryExhaustedServers();
            p.info("[MCP] Network connectivity recovery completed", {
              subkey: "connectivity",
              source: e.source,
              retriedCount: t.length
            });
          } finally {
            this.connectivityRecoveryRunning = !1, this.connectivityRecoveryQueued && void 0 === this.connectivityRecoveryDebounceHandle && this.scheduleConnectivityRecovery();
          }
        } else this.connectivityRecoveryQueued = !1;
      }
      has(e) {
        return this.children.has(e);
      }
      dispose() {
        void 0 !== this.connectivityRecoveryDebounceHandle && (clearTimeout(this.connectivityRecoveryDebounceHandle), this.connectivityRecoveryDebounceHandle = void 0);
        for (const [, e] of this.children) e.dispose();
        this.children.clear(), this.lastFocusRetryAtMsByIdentifier.clear(), this.lastNonRetryableWakeRetryAtMsByIdentifier.clear(), this.statusChangeChains.clear();
      }
    }
    let l_, d_;