Object.keys(Yg), Zg(["control", "grok_primary", "pinned_selection", "grouped_auto_expand"]), Zg(["control", "treatment"]);
    function Zg(e) {
      return Object.assign(t => {
        if (-1 === e.findIndex(e => e === t)) throw new Error(`Invalid value for enum: ${t}, expected one of: ${e.join(", ")}`);
        return t;
      }, {
        enumValues: e
      });
    }
    function Qg(e) {
      if ("boolean" != typeof e) throw new Error(`Invalid value for boolean: ${e}`);
      return e;
    }
    function Xg(e) {
      if ("string" != typeof e) throw new Error(`Invalid value for string: ${e}`);
      return e;
    }
    function ey(e) {
      if ("number" != typeof e) throw new Error(`Invalid value for number: ${e}`);
      return e;
    }
    var ty = __webpack_require__(13920);
    function ry(e) {
      if (void 0 === e) return "the CURSOR_PRIVATE_INFERENCE_* shorthand";
      switch (e.source) {
        case "policy":
          return `the managed policy config file ${e.path}`;
        case "well-known":
          return `the enterprise config file ${e.path}`;
        case "env":
          return `CURSOR_PRIVATE_INFERENCE_CONFIG=${e.path}`;
      }
    }
    function ny(e) {
      return `Private inference config: private inference is enabled for your team but no configuration is present — put ${ho} at ${fo(e)} (or set CURSOR_PRIVATE_INFERENCE_CONFIG for development), then restart`;
    }
    async function sy(e) {
      const t = c.cursor.getPrivateInferenceEnablement();
      if ("enabled" === t || void 0 === e || "env" === e.source) return t;
      return void 0 === (await c.cursor.getActiveTeamId()) ? "unavailable" : "disabled";
    }
    async function oy() {
      return c.cursor.getPrivateInferenceEnablement();
    }
    function iy() {
      return c.cursor.getPrivateInferenceEnablement();
    }
    async function ay() {
      const e = yo({
          env: process.env,
          platform: process.platform
        }),
        t = function (e) {
          if (void 0 === e.configFile && !(0, po.QO)(e.env)) switch (e.team) {
            case "disabled":
            case "unavailable":
              return {
                kind: "not-configured"
              };
            case "enabled":
              return {
                kind: "fail-closed",
                configErrorDetail: ny(e.platform)
              };
            case "pending":
              return {
                kind: "enrollment-pending",
                configErrorDetail: ny(e.platform)
              };
          }
          switch (e.team) {
            case "enabled":
            case "unavailable":
            case "pending":
              return {
                kind: "hydrate",
                configFile: e.configFile
              };
            case "disabled":
              return {
                kind: "backend-loop",
                warning: `Private inference is configured (${ry(e.configFile)}) but is not enabled for your team; ignoring it and running turns on the backend loop (Cursor-managed models)`
              };
          }
        }({
          configFile: e,
          env: process.env,
          platform: process.platform,
          team: await sy(e)
        });
      if ("not-configured" !== t.kind) {
        if ("backend-loop" !== t.kind) return "hydrate" === t.kind && void 0 !== t.configFile && oi.gW.info(`Private inference config: ${t.configFile.path} (${t.configFile.source})`), {
          decision: t,
          routing: {
            readTeamEnablement: oy,
            enrollmentUndecided: "enrollment-pending" === t.kind
          }
        };
        oi.gW.warn(t.warning);
      }
    }
    let cy;
    function ly() {
      return void 0 === cy && (cy = (0, Ds.P5)({
        getEnablement: () => c.cursor.getPrivateInferenceEnablement()
      })), cy;
    }
    class uy {
      constructor(e) {
        let t = e.globalState.get("unique_cpp_user_id");
        void 0 === t && (t = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), e.globalState.update("unique_cpp_user_id", t)), this._uniqueCppUserId = t;
      }
      static initialize(e) {
        void 0 === uy._instance && (uy._instance = new uy(e));
      }
      static getInstance() {
        if (void 0 === uy._instance) throw new Error("SpoofedIdProvider not initialized");
        return uy._instance;
      }
      maybeGetSpoofedCppAccessToken(e, t) {
        const r = c.cursor.getCursorCreds()?.backendUrl,
          n = "redacted" + this._uniqueCppUserId;
        return (r?.includes("lclhst.build") || r?.includes("localhost")) && t?.includes("cursor.sh") ? (oi.gW.info("Using spoofed CPP token"), function (e, t) {
          const r = e.split("").map(e => e.charCodeAt(0));
          for (let e = 0; e < r.length; e++) r[e] = (r[e] + 128 - t % 128) % 128;
          return String.fromCharCode(...r);
        }(n, 1)) : e;
      }
    }
    const dy = (() => {
      try {
        const e = i.totalmem();
        return Number.isFinite(e) && e > 0 ? String(Math.round(e)) : void 0;
      } catch {
        return;
      }
    })();
    class py {
      async getAccessToken() {
        return c.cursor.getCursorAuthToken();
      }
      async getApiKey() {}
      async setAuthentication(e, t, r) {
        await c.commands.executeCommand("cursorAuth.triggerTokenRefresh", !0);
      }
    }
    class my {
      constructor(e) {
        this.disposables = [], this.context = e;
        const t = function (e) {
          let t;
          const r = () => (void 0 === t && (t = c.window.createOutputChannel(e, {
            log: !0
          })), t);
          return {
            logger: {
              debug: (e, ...t) => r().debug(e, ...t),
              info: (e, ...t) => r().info(e, ...t),
              warn: (e, ...t) => r().warn(e, ...t),
              error: (e, ...t) => r().error(e, ...t),
              trace: (e, ...t) => r().trace(e, ...t)
            },
            dispose: () => t?.dispose()
          };
        }("Cursor Agent Host Network (debug)");
        this.log = oi.Wo, this.logDispose = () => oi.Wo.dispose(), this.debugLog = t.logger, this.debugLogDispose = t.dispose, void 0 !== e && uy.initialize(e);
      }
      track(e) {
        return this.disposables.push(e), e;
      }
      async initialize() {
        this.log.info("[agent-host] Builtin IDE network platform initialized");
      }
      dispose() {
        for (const e of this.disposables) e.dispose();
        this.disposables.length = 0, this.logDispose(), this.debugLogDispose();
      }
      getCreds() {
        return c.cursor.getCursorCreds();
      }
      onDidChangeCreds(e) {
        return this.track(c.cursor.onDidChangeCursorCreds(e));
      }
      getAuthToken() {
        return c.cursor.getCursorAuthToken();
      }
      onDidChangeAuthToken(e) {
        return this.track(c.cursor.onDidChangeCursorAuthToken(e));
      }
      triggerTokenRefresh() {
        c.commands.executeCommand("cursorAuth.triggerTokenRefresh", !0);
      }
      maybeGetSpoofedCppAccessToken(e, t) {
        return void 0 === this.context ? e : uy.getInstance().maybeGetSpoofedCppAccessToken(e, t);
      }
      getTeamId() {
        return c.cursor.getTeamId();
      }
      getPrivacyModeEnum() {
        return c.cursor.getPrivacyModeEnum();
      }
      getPrivateInferenceEnablement() {
        return ly();
      }
      applyRequestHeaders(e, t, r) {
        c.cursor.getAllRequestHeadersExceptAccessToken({
          req: e,
          backupRequestId: t,
          ...(void 0 !== r ? {
            clientKey: r
          } : {})
        });
        const n = e.header;
        void 0 === dy || void 0 === n || n.has("x-cursor-client-device-memory") || n.set("x-cursor-client-device-memory", dy);
      }
      checkFeatureGate(e) {
        return Promise.resolve(c.cursor.checkFeatureGate(e));
      }
      onDidChangeGates(e) {
        return this.track(c.cursor.onDidChangeGates(e));
      }
      getDynamicConfigValue(e) {
        return Promise.resolve(c.cursor.getDynamicConfigValue(e));
      }
      getDynamicConfigFallbackValues(e) {
        return Yg[e]?.fallbackValues;
      }
      async getCachedServerConfigJson() {
        return c.commands.executeCommand(ty.X7.GetCachedServerConfig);
      }
      isHttp2Disabled() {
        try {
          return c.workspace.getConfiguration().get(ty.db, !1);
        } catch {
          return !1;
        }
      }
      async setHttp2Disabled() {
        await c.workspace.getConfiguration().update(ty.db, !0, !0);
      }
      isHttp1SseDisabled() {
        try {
          return c.workspace.getConfiguration().get(ty.ak, !1);
        } catch {
          return !1;
        }
      }
      async setHttp1SseDisabled() {
        await c.workspace.getConfiguration().update(ty.ak, !0, !0);
      }
      onDidChangeHttpProtocolSettings(e) {
        return this.track(c.workspace.onDidChangeConfiguration(t => {
          (t.affectsConfiguration(ty.db) || t.affectsConfiguration(ty.ak)) && e();
        }));
      }
      getDebugTimeoutPreventionMode() {
        try {
          return c.workspace.getConfiguration().get("cursor.debug.timeoutPrevention", "local_only");
        } catch {
          return "local_only";
        }
      }
      async loadSystemCertificates() {
        const {
            loadSystemCertificates: e
          } = __webpack_require__(89018),
          t = await e({
            log: {
              error: (e, ...t) => this.debugLog.error(e, ...t),
              warn: (e, ...t) => this.debugLog.warn(e, ...t),
              info: (e, ...t) => this.debugLog.info(e, ...t),
              debug: (e, ...t) => this.debugLog.debug(e, ...t),
              trace: (e, ...t) => this.debugLog.trace(e, ...t)
            },
            loadSystemCertificatesFromNode: () => !1
          });
        return t ? [...t] : void 0;
      }
      isLocalMode() {
        return c.cursor.isLocalMode;
      }
      isDevelopment() {
        return this.context?.isDevelopment ?? !1;
      }
      metricsIncrement(e) {
        c.cursor.metricsIncrement(e);
      }
      logStructured(e) {
        (0, oi.M$)(e.key, e.level, e.message, e.metadata, e.error);
      }
      writePrivacyLog(e, t) {
        switch (void 0 === this.privacyLogChannel && (this.privacyLogChannel = c.window.createOutputChannel("Cursor Agent Host Structured Logs", {
          log: !0
        }), this.disposables.push(this.privacyLogChannel)), e) {
          case "error":
            this.privacyLogChannel.error(t);
            break;
          case "warn":
            this.privacyLogChannel.warn(t);
            break;
          default:
            this.privacyLogChannel.info(t);
        }
      }
    }
    var hy = __webpack_require__(14521),
      fy = __webpack_require__(79896);
    function gy(e, t) {
      return yy(e) || !0 === t;
    }
    function yy(e) {
      return "1" === e || "true" === e?.toLowerCase();
    }
    function wy(e) {
      if (void 0 !== e.storageSource) return e.gate ? "gate" : yy(e.envValue) ? "env" : void 0;
    }
    const vy = 6e4;
    function _y(e) {
      const t = new Map();
      return r => {
        const n = `${r.kind}:${r.store}`,
          s = Date.now(),
          o = t.get(n);
        if (void 0 !== o && s - o < vy) return;
        t.set(n, s);
        const i = function (e) {
            switch (e.kind) {
              case "host_blob_missing":
                return new Error("Host-owned session is missing a required local blob");
              case "host_owned_legacy_blob_read":
                return new Error("Host-owned session attempted a legacy blob read");
              case "mirror_write_failed":
                return new Error("Host-owned session mirror write failed");
              case "root_commit_conflict":
                return new Error("Host-owned session root commit conflicted");
              case "roots_diverged":
                return new Error(`Agent host storage ${e.kind}: ${e.relPath}`);
              default:
                return e.error instanceof Error ? e.error : new Error(`Agent host storage ${e.kind}: ${e.relPath}`);
            }
          }(r),
          a = function (e) {
            if ("sqliteErrcode" in e && void 0 !== e.sqliteErrcode) return e.sqliteErrcode;
            return "code" in e ? e.code : void 0;
          }(r);
        e(i, {
          client_error_type: "agent_host_storage_failure",
          cursor_storage_event: r.kind,
          storage_kind: r.store,
          force_upload: "forced"
        }, {
          level: "busy_exhausted" === r.kind || "root_commit_conflict" === r.kind ? "warning" : "error",
          fingerprint: ["agent_host_storage", r.kind, String(a ?? "unknown")],
          extra: by(r)
        });
      };
    }
    function by(e) {
      switch (e.kind) {
        case "host_blob_missing":
          return {
            operation: "get_blob",
            authority: "host"
          };
        case "host_owned_legacy_blob_read":
          return {
            operation: "get_blob",
            authority: "host",
            attempted_source: "renderer_callback"
          };
        case "mirror_write_failed":
          return {
            operation: "set_blob",
            authority: "host",
            attempted_source: "renderer_callback"
          };
        case "root_commit_conflict":
          return {
            operation: "commit_root",
            authority: "host"
          };
        case "roots_diverged":
          return {
            sessionId: e.sessionId,
            relPath: e.relPath,
            hostRootBlobIdHex: e.hostRootBlobIdHex,
            rendererRootBlobIdHex: e.rendererRootBlobIdHex,
            ...(void 0 === e.hostTurns ? {} : {
              hostTurns: e.hostTurns
            }),
            ...(void 0 === e.rendererTurns ? {} : {
              rendererTurns: e.rendererTurns
            }),
            ...(void 0 === e.commonPrefixTurns ? {} : {
              commonPrefixTurns: e.commonPrefixTurns
            })
          };
        case "hydrate_failed":
          return {
            sessionId: e.sessionId,
            relPath: e.relPath,
            durationMs: Math.round(e.durationMs)
          };
        default:
          return {
            relPath: e.relPath,
            durationMs: Math.round(e.durationMs)
          };
      }
    }
    const Sy = 5e3;
    function ky(e) {
      const t = process.getBuiltinModule("node:sqlite"),
        r = Ty(e),
        n = new t.DatabaseSync(e, {
          readOnly: !0
        });
      let s;
      try {
        return s = new t.DatabaseSync(e, {
          readOnly: !0
        }), s.exec(`PRAGMA busy_timeout = ${Sy}`), function (e, t, r, n) {
          e.exec(`PRAGMA busy_timeout = ${Sy}`), e.exec("BEGIN");
          const s = e.prepare("SELECT value FROM cursorDiskKV WHERE key = ?"),
            o = e.prepare(Iy),
            i = void 0 !== e.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'composerHeaders'").get(),
            a = "composerId, workspaceId, createdAt, lastUpdatedAt, isArchived, isSubagent, value",
            c = i ? e.prepare(`SELECT ${a} FROM composerHeaders WHERE composerId = ?`) : void 0,
            l = i ? e.prepare(`SELECT ${a} FROM composerHeaders`) : void 0,
            u = t.prepare(Iy),
            d = i ? t.prepare(`SELECT ${a} FROM composerHeaders WHERE composerId = ?`) : void 0,
            p = e => {
              let t;
              const r = Ey(e.value);
              if (void 0 !== r) try {
                const e = JSON.parse(r);
                t = "string" == typeof e.name ? e.name : void 0;
              } catch {}
              return {
                composerId: String(e.composerId),
                workspaceId: "string" == typeof e.workspaceId ? e.workspaceId : void 0,
                createdAt: Cy(e.createdAt),
                lastUpdatedAt: Cy(e.lastUpdatedAt),
                isArchived: 1 === Number(e.isArchived ?? 0),
                isSubagent: 1 === Number(e.isSubagent ?? 0),
                name: t
              };
            };
          return {
            getBlob: e => {
              const t = s.get(`${Yr}${e}`);
              if (void 0 !== t) {
                if (t.value instanceof Uint8Array) return 1 === t.value.length && 0 === t.value[0] ? new Uint8Array(0) : t.value;
                if ("string" == typeof t.value) try {
                  const e = (0, A.aD)(t.value);
                  return 1 === e.length && 0 === e[0] ? new Uint8Array(0) : e;
                } catch {
                  return;
                }
              }
            },
            getComposerData: e => {
              const t = s.get(`composerData:${e}`),
                r = void 0 === t ? void 0 : Ey(t.value);
              if (void 0 !== r) try {
                const e = JSON.parse(r);
                return "object" == typeof e && null !== e ? e : void 0;
              } catch {
                return;
              }
            },
            getRootWriterDiagnostic: (e, t) => {
              const r = s.get((0, vt.dI)(e));
              return (0, vt.RN)(void 0 === r ? void 0 : Ey(r.value), t);
            },
            getHeader: e => {
              const t = c?.get(e);
              return void 0 === t ? void 0 : p(t);
            },
            listHeaders: () => (l?.all() ?? []).map(p),
            getSessionVersion: e => xy(o, c, e),
            isSessionCurrent: (e, t) => {
              try {
                return s = n, o = Ty(r), void 0 !== s && void 0 !== o && s.dev === o.dev && s.ino === o.ino && function (e, t) {
                  return function (e, t) {
                    if (void 0 === e || void 0 === t) return e === t;
                    return e.valid === t.valid && e.conversationState === t.conversationState && e.lastUpdatedAt === t.lastUpdatedAt && e.unfinishedRunAt === t.unfinishedRunAt && e.status === t.status && e.generatingBubbleIds === t.generatingBubbleIds;
                  }(e.composerData, t.composerData) && function (e, t) {
                    if (void 0 === e || void 0 === t) return e === t;
                    return e.workspaceId === t.workspaceId && e.createdAt === t.createdAt && e.lastUpdatedAt === t.lastUpdatedAt && e.isArchived === t.isArchived && e.isSubagent === t.isSubagent && e.value === t.value;
                  }(e.header, t.header);
                }(t, xy(u, d, e));
              } catch {
                return !1;
              }
              var s, o;
            },
            close: () => {
              try {
                e.exec("ROLLBACK");
              } finally {
                try {
                  e.close();
                } finally {
                  t.close();
                }
              }
            }
          };
        }(n, s, e, r);
      } catch (e) {
        try {
          n.close();
        } finally {
          s?.close();
        }
        throw e;
      }
    }
    const Iy = "\n\tSELECT\n\t\tjson_valid(CAST(value AS TEXT)) AS valid,\n\t\tCASE WHEN json_valid(CAST(value AS TEXT))\n\t\t\tTHEN json_extract(CAST(value AS TEXT), '$.conversationState') END AS conversationState,\n\t\tCASE WHEN json_valid(CAST(value AS TEXT))\n\t\t\tTHEN json_extract(CAST(value AS TEXT), '$.lastUpdatedAt') END AS lastUpdatedAt,\n\t\tCASE WHEN json_valid(CAST(value AS TEXT))\n\t\t\tTHEN json_extract(CAST(value AS TEXT), '$.unfinishedRunAt') END AS unfinishedRunAt,\n\t\tCASE WHEN json_valid(CAST(value AS TEXT))\n\t\t\tTHEN json_extract(CAST(value AS TEXT), '$.status') END AS status,\n\t\tCASE WHEN json_valid(CAST(value AS TEXT))\n\t\t\tTHEN json_extract(CAST(value AS TEXT), '$.generatingBubbleIds') END AS generatingBubbleIds\n\tFROM cursorDiskKV WHERE key = ?\n";
    function xy(e, t, r) {
      const n = e.get(`composerData:${r}`),
        s = t?.get(r);
      return {
        composerData: void 0 === n ? void 0 : {
          valid: 1 === Number(n.valid ?? 0),
          conversationState: "string" == typeof n.conversationState ? n.conversationState : void 0,
          lastUpdatedAt: Cy(n.lastUpdatedAt),
          unfinishedRunAt: Cy(n.unfinishedRunAt),
          status: "string" == typeof n.status ? n.status : void 0,
          generatingBubbleIds: "string" == typeof n.generatingBubbleIds ? n.generatingBubbleIds : void 0
        },
        header: void 0 === s ? void 0 : {
          workspaceId: "string" == typeof s.workspaceId ? s.workspaceId : void 0,
          createdAt: Cy(s.createdAt),
          lastUpdatedAt: Cy(s.lastUpdatedAt),
          isArchived: 1 === Number(s.isArchived ?? 0),
          isSubagent: 1 === Number(s.isSubagent ?? 0),
          value: Ey(s.value)
        }
      };
    }
    function Ey(e) {
      return "string" == typeof e ? e : e instanceof Uint8Array ? new TextDecoder().decode(e) : void 0;
    }
    function Cy(e) {
      return "number" == typeof e ? e : "bigint" == typeof e ? Number(e) : void 0;
    }
    function Ty(e) {
      try {
        const t = Nr().statSync(e, {
          throwIfNoEntry: !1
        });
        return void 0 === t ? void 0 : {
          dev: t.dev,
          ino: t.ino
        };
      } catch {
        return;
      }
    }
    function Py(e) {
      let t = e.now();
      const r = async () => {
        await e.yieldControl(), t = e.now();
      };
      return {
        yieldIfNeeded: () => e.now() - t < e.maxSliceMs ? void 0 : r(),
        yieldNow: r
      };
    }
    const Ay = 16384;
    async function Jy(e, t, r) {
      if (e.byteLength !== t.byteLength) {
        const e = r?.yieldIfNeeded();
        return void 0 !== e && (await e), !1;
      }
      for (let n = 0; n < e.byteLength; n += Ay) {
        const s = Math.min(n + Ay, e.byteLength);
        for (let o = n; o < s; o++) if (e[o] !== t[o]) {
          const e = r?.yieldIfNeeded();
          return void 0 !== e && (await e), !1;
        }
        const o = r?.yieldIfNeeded();
        void 0 !== o && (await o);
      }
      return !0;
    }
    function Ry(e) {
      let t = !1;
      try {
        t = e.host.isCurrent();
      } catch {}
      if (!t) try {
        return e.storage.hasSessionStore(e.sessionId) ? {
          kind: "changed",
          store: "host"
        } : {
          kind: "deleted"
        };
      } catch {
        return {
          kind: "changed",
          store: "host"
        };
      }
      return My(e);
    }
    function By(e, t) {
      try {
        return e.hasSessionStore(t);
      } catch {
        return !0;
      }
    }
    function My(e) {
      return e.renderer.isSessionCurrent(e.sessionId, e.snapshot.rendererVersion) ? {
        kind: "current"
      } : {
        kind: "changed",
        store: "renderer"
      };
    }
    function qy(e) {
      const t = [];
      for (const r of e.sessions) {
        const e = r.host.meta?.title ?? r.renderer.name ?? "";
        t.push(`${r.verdict.toUpperCase().padEnd(4)} ${r.sessionId}  turns host=${r.host.turns ?? "-"} renderer=${r.renderer.turns ?? "-"}  pieces host=${r.hostReachable} renderer=${r.rendererReachable} mismatch=${r.byteMismatches.length} hostOnly=${r.hostReachableMissingInRenderer.length} rendererOnly=${r.rendererReachableMissingInHost.length} priorRoots=${r.hostPriorRoots} unreached=${r.hostDanglingBlobs}  origin=${r.host.manifest?.origin ?? "?"}${e ? `  "${e}"` : ""}`);
        for (const e of r.reasons) t.push(`      - ${e}`);
        for (const e of r.notes) t.push(`      · ${e}`);
      }
      const r = e.sessions.length,
        n = e.scoped ? `${r} host session(s) compared (scoped run)` : `${r} host session(s)`,
        s = e.cachedPassSessions > 0 ? `, ${e.cachedPassSessions} cached pass${1 === e.cachedPassSessions ? "" : "es"}` : "";
      return t.push(""), t.push(`${e.overall}: ${n}: ${e.counts.pass} pass, ${e.counts.lag} lag, ${e.counts.warn} warn, ${e.counts.fail} fail, ${e.counts.busy} skipped (busy); ${e.rendererOnlySessions.length} renderer-only chat(s) (legacy, expected); ${e.hostOnlySessions.length} host-only store(s)${e.hostOnlySessions.length > 0 ? ` (${e.hostOnlySessions.join(", ")})` : ""}${s}`), t.join("\n");
    }
    function Oy(e, t, r) {
      if (void 0 === e) return !1;
      if (0 === e.length) return t.turns.length > 0;
      let n;
      try {
        n = $t.Y9z.fromBinary(e);
      } catch {
        return !1;
      }
      return !(0 === n.turns.length || n.turns.length > t.turns.length) && n.turns.every((e, s) => 32 === e.length && r((0, A.nj)(e)) && (s === n.turns.length - 1 || Ny(e, t.turns[s])));
    }
    function Dy(e, t) {
      return e.every((e, r) => Ny(e, t[r]));
    }
    function Ny(e, t) {
      if (e.byteLength !== t.byteLength) return !1;
      for (let r = 0; r < e.byteLength; r++) if (e[r] !== t[r]) return !1;
      return !0;
    }
    function Uy(e) {
      const t = (0, Or.createHash)("sha256");
      return Ly(t, e.owned ? "owned" : "released"), Ly(t, JSON.stringify(e.entry)), t.digest("hex");
    }
    class Fy {
      constructor(e) {
        this.entries = new Map(), this.pendingPrunes = 0, this.intervalMs = e.intervalMs, this.rotationWindowMs = e.rotationWindowMs ?? 36e5, this.rotationSlots = Math.max(1, Math.min(6, Math.floor(this.rotationWindowMs / this.intervalMs)));
      }
      lookup(e) {
        const t = this.entries.get(e.sessionId);
        if (void 0 === t) return {
          kind: "miss",
          reason: "empty"
        };
        if (t.identity.digest !== e.identity.digest || !t.identity.hostCurrentness.equals(e.identity.hostCurrentness)) return this.entries.delete(e.sessionId), this.pendingPrunes++, {
          kind: "miss",
          reason: "identity"
        };
        return e.nowMs - t.fullyWalkedAtMs >= this.rotationWindowMs || e.nowMs >= t.rotateAtMs ? {
          kind: "miss",
          reason: "rotation"
        } : {
          kind: "hit",
          comparison: t.comparison,
          fullyWalkedAtMs: t.fullyWalkedAtMs
        };
      }
      remember(e) {
        const t = this.entries.get(e.sessionId);
        var r, n;
        this.entries.set(e.sessionId, {
          identity: e.identity,
          comparison: e.comparison,
          fullyWalkedAtMs: e.nowMs,
          rotateAtMs: e.nowMs + (t?.identity.digest === e.identity.digest && t.identity.hostCurrentness.equals(e.identity.hostCurrentness) ? this.rotationWindowMs : (r = e.sessionId, n = this.rotationSlots, ((0, Or.createHash)("sha256").update(r).digest()[0] % n + 1) * this.intervalMs))
        });
      }
      forget(e) {
        const t = this.entries.delete(e);
        return t && this.pendingPrunes++, t;
      }
      retainScope(e) {
        let t = 0;
        for (const r of this.entries.keys()) e.has(r) || (this.entries.delete(r), t++);
        return this.pendingPrunes += t, t;
      }
      clear() {
        const e = this.entries.size;
        return this.entries.clear(), this.pendingPrunes += e, e;
      }
      takePrunes() {
        const e = this.pendingPrunes;
        return this.pendingPrunes = 0, e;
      }
      get size() {
        return this.entries.size;
      }
    }
    function $y(e) {
      if (void 0 === e.host.manifest || void 0 !== e.host.manifestError) return;
      const t = (0, Or.createHash)("sha256");
      Ly(t, JSON.stringify(e.host.manifest)), Ly(t, JSON.stringify(e.host.listingProjection)), Ly(t, JSON.stringify(e.host.meta)), Ly(t, e.host.metaState), Ly(t, function (e) {
        return (0, Or.createHash)("sha256").update(JSON.stringify(e)).digest("hex");
      }(e.rendererVersion)), Ly(t, e.catalogIdentity);
      for (const r of e.host.listBlobIds().sort()) Ly(t, r);
      return {
        hostCurrentness: e.host.currentnessToken,
        digest: t.digest("hex")
      };
    }
    function Ly(e, t) {
      const r = t ?? "<absent>";
      e.update(String(Buffer.byteLength(r))), e.update(":"), e.update(r);
    }
    const jy = 3e4,
      Gy = 6e4,
      zy = 72e5;
    function Hy(e) {
      const t = (0, vt.T8)({
        before: e.host,
        after: e.renderer
      });
      return 1 === t.length && "fileStatesV2" === t[0]?.field && function (e) {
        const t = Object.entries(e.host.fileStatesV2),
          r = Object.entries(e.renderer.fileStatesV2);
        return r.length < t.length && r.every(([t, r]) => {
          const n = e.host.fileStatesV2[t];
          return void 0 !== n && 0 === Buffer.compare(n.toBinary(), r.toBinary());
        });
      }(e) ? "warn" : "fail";
    }
    function Wy(e, t, r, n) {
      const s = r.getHeader(e),
        o = r.getComposerData(e),
        i = r.getRootWriterDiagnostic(e, n),
        a = function (e) {
          if ("string" == typeof e && 0 !== e.length) try {
            const t = e.startsWith("~") ? new Uint8Array(Buffer.from(e.slice(1), "base64")) : (0, A.aD)(e);
            return 0 === t.length ? void 0 : $t.Y9z.fromBinary(t);
          } catch {
            return;
          }
        }(o?.conversationState),
        c = function (e) {
          const t = e?.fullConversationHeadersOnly;
          if (!Array.isArray(t)) return;
          let r = 0,
            n = 0;
          for (const e of t) {
            const t = e.type;
            1 === t ? r++ : 2 === t && n++;
          }
          return {
            user: r,
            ai: n
          };
        }(o);
      return {
        host: {
          manifest: t.manifest,
          manifestError: t.manifestError,
          listingProjection: t.listingProjection,
          meta: t.meta,
          metaState: t.metaState,
          turns: t.rootState?.turns.length
        },
        renderer: {
          hasHeader: void 0 !== s,
          hasComposerData: void 0 !== o,
          name: s?.name ?? ("string" == typeof o?.name ? o.name : void 0),
          isArchived: s?.isArchived,
          isSubagent: s?.isSubagent,
          lastUpdatedAtMs: s?.lastUpdatedAt ?? ("number" == typeof o?.lastUpdatedAt ? o.lastUpdatedAt : void 0),
          createdAtMs: s?.createdAt ?? ("number" == typeof o?.createdAt ? o.createdAt : void 0),
          workspaceId: s?.workspaceId,
          activeGenerationAtMs: "number" == typeof o?.unfinishedRunAt ? o.unfinishedRunAt : "generating" === o?.status || Array.isArray(o?.generatingBubbleIds) && o.generatingBubbleIds.length > 0 ? s?.lastUpdatedAt ?? ("number" == typeof o?.lastUpdatedAt ? o.lastUpdatedAt : void 0) : void 0,
          turns: a?.turns.length,
          userBubbles: c?.user,
          aiBubbles: c?.ai
        },
        hostState: t.rootState,
        rendererState: a,
        header: s,
        composerData: o,
        rootWriterDiagnostic: i,
        metaState: t.metaState,
        hostRootReasons: t.rootReasons
      };
    }
    function Ky(e, t, r) {
      return {
        hostReachable: 0,
        rendererReachable: 0,
        hostReachableMissingInRenderer: [],
        byteMismatches: [],
        rendererReachableMissingInHost: [],
        rendererReachableUnreachableFromHostRoot: 0,
        hostPriorRoots: 0,
        hostDanglingBlobs: 0,
        hostClosureFailures: [],
        rendererClosureFailures: [],
        hostStoreUnreadable: !1,
        hostRootBlobIdHex: void 0,
        rendererRootBlobIdHex: void 0,
        rootDifference: void 0,
        rendererRootWriterDiagnostic: {
          kind: "unavailable"
        },
        sessionId: e,
        verdict: "busy",
        reasons: [],
        notes: [Yy(r)],
        host: t.host,
        renderer: t.renderer,
        rendererRootWriterDiagnostic: t.rootWriterDiagnostic
      };
    }
    function Vy(e, t) {
      return {
        ...e,
        hostReachable: 0,
        rendererReachable: 0,
        hostReachableMissingInRenderer: [],
        byteMismatches: [],
        rendererReachableMissingInHost: [],
        rendererReachableUnreachableFromHostRoot: 0,
        hostPriorRoots: 0,
        hostDanglingBlobs: 0,
        hostClosureFailures: [],
        rendererClosureFailures: [],
        hostStoreUnreadable: !1,
        hostRootBlobIdHex: void 0,
        rendererRootBlobIdHex: void 0,
        rootDifference: void 0,
        rendererRootWriterDiagnostic: {
          kind: "unavailable"
        },
        verdict: "busy",
        reasons: [],
        notes: [Yy(`${t} store changed during compare`)]
      };
    }
    function Yy(e) {
      return `skipped (busy): ${e}; judged once quiet for ${Gy / 1e3} s`;
    }
    async function Zy(e, t, r, n, s, o, i, a) {
      const c = Kn(t, e);
      let l = !1;
      try {
        const o = r.getSessionVersion(e),
          a = {
            hostCurrentness: c.currentnessToken,
            rendererVersion: o
          };
        let p;
        const m = i?.catalogIdentities.get(e);
        if (void 0 !== i && void 0 !== m && (p = $y({
          storage: t,
          sessionId: e,
          host: c,
          rendererVersion: o,
          catalogIdentity: m
        }), void 0 !== p)) {
          const o = i.cache.lookup({
            sessionId: e,
            identity: p,
            nowMs: n
          });
          if ("hit" === o.kind) {
            const n = s?.yieldIfNeeded();
            void 0 !== n && (await n);
            const l = Ry({
              sessionId: e,
              storage: t,
              host: c,
              renderer: r,
              snapshot: a
            });
            return "deleted" === l.kind ? void i.cache.forget(e) : ("changed" === l.kind && i.cache.forget(e), {
              comparison: "current" === l.kind ? (u = o.comparison, d = o.fullyWalkedAtMs, {
                ...u,
                notes: [...u.notes, `cached pass: identities unchanged; last full comparison ${new Date(d).toISOString()}`]
              }) : Vy(o.comparison, l.store),
              snapshot: a,
              cacheIdentity: p,
              mode: "cached",
              rotationCheck: !1
            });
          }
          "rotation" === o.reason && (l = !0);
        }
        const h = Wy(e, c, r, n),
          f = s?.yieldIfNeeded();
        if (void 0 !== f && (await f), void 0 === h.host.manifest && void 0 === h.host.manifestError) return void i?.cache.forget(e);
        const g = function (e) {
          const t = void 0 === e.hostUpdatedAtMs ? void 0 : e.nowMs - e.hostUpdatedAtMs;
          if (void 0 !== t && t < Gy) return `host checkpoint ${Math.round(t / 1e3)} s ago`;
          const r = void 0 === e.rendererUpdatedAtMs ? void 0 : e.nowMs - e.rendererUpdatedAtMs;
          if (void 0 !== r && r < Gy) return `renderer header write ${Math.round(r / 1e3)} s ago`;
          if (void 0 !== e.rendererActiveGenerationAtMs && e.nowMs - e.rendererActiveGenerationAtMs <= zy) return "renderer reports an active generation";
          return void 0 !== e.hostTurns && void 0 !== e.rendererTurns && e.hostTurns === e.rendererTurns + 1 ? "host root one turn ahead of the renderer transcript" : void 0;
        }({
          hostUpdatedAtMs: h.host.meta?.updatedAtMs,
          rendererUpdatedAtMs: h.renderer.lastUpdatedAtMs,
          rendererActiveGenerationAtMs: h.renderer.activeGenerationAtMs,
          hostTurns: h.host.turns,
          rendererTurns: h.renderer.turns,
          nowMs: n
        });
        let y;
        try {
          y = {
            kind: "comparison",
            comparison: void 0 === g ? await Qy(e, c, r, h, s) : Ky(e, h, g)
          };
        } catch (e) {
          y = {
            kind: "error",
            error: e
          };
        }
        const w = Ry({
          sessionId: e,
          storage: t,
          host: c,
          renderer: r,
          snapshot: a
        });
        switch (w.kind) {
          case "current":
            return {
              comparison: "comparison" === y.kind ? y.comparison : ew(e, y.error),
              snapshot: a,
              cacheIdentity: p,
              mode: "full",
              rotationCheck: l
            };
          case "deleted":
            return void i?.cache.forget(e);
          case "changed":
            return {
              comparison: "comparison" === y.kind ? Vy(y.comparison, w.store) : Ky(e, h, `${w.store} store changed during compare`),
              snapshot: a,
              cacheIdentity: p,
              mode: "full",
              rotationCheck: l
            };
        }
      } finally {
        try {
          c.close();
        } catch (t) {
          o(`host snapshot close failed for ${e}: ${t instanceof Error ? t.message : String(t)}`);
        }
      }
      var u, d;
    }