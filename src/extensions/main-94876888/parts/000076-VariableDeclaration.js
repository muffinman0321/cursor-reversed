const Zg = p.getLogger("snapshot-push"),
      Gg = new class {
        constructor(e) {
          this._snapshots = new Map(), this._pendingRefreshes = new Map(), this._queuedRefreshArgs = new Map(), this._removedServers = new Set(), this._queuedRefreshes = [], this._activeRefreshes = 0, this._onDidChange = new s.XUi(), this.onDidChange = this._onDidChange.event, this._maxConcurrentRefreshes = Math.max(1, e?.maxConcurrentRefreshes ?? 10);
        }
        updateServerStatus(e, t, r) {
          const n = this._snapshots.get(e),
            {
              status: s,
              statusDetail: o,
              statusRetryable: i
            } = Hh(r),
            a = {
              serverIdentifier: e,
              serverName: n?.serverName ?? t.serverName,
              status: s,
              statusDetail: o,
              statusRetryable: i,
              tools: n?.tools ?? [],
              resources: n?.resources ?? [],
              prompts: n?.prompts ?? [],
              instructions: n?.instructions
            };
          return this._snapshots.set(e, a), this._onDidChange.fire(a), a;
        }
        async refreshServer(e, t, r) {
          this._removedServers.delete(e), this._queuedRefreshArgs.set(e, {
            client: t,
            currentStatus: r
          });
          const n = this._pendingRefreshes.get(e);
          if (n) return n;
          const s = this._drainRefreshes(e);
          this._pendingRefreshes.set(e, s);
          try {
            return await s;
          } finally {
            this._pendingRefreshes.delete(e);
          }
        }
        async _drainRefreshes(e) {
          let t = this._snapshots.get(e);
          for (;;) {
            const r = this._queuedRefreshArgs.get(e);
            if (!r) {
              if (t) return t;
              throw new Error(`No snapshot available for server ${e}`);
            }
            this._queuedRefreshArgs.delete(e), t = await this._doRefresh(e, r.client, r.currentStatus);
          }
        }
        async _doRefresh(e, t, r) {
          var n,
            s,
            o,
            i,
            a,
            c,
            u,
            l = [];
          try {
            const n = this._snapshots.get(e),
              s = (u = `McpCanonicalCache.refresh(${e})`, (0, yr.q6)().withName(u)),
              o = Hg(l, Rr(s));
            o.span.setAttribute("mcp.lease.connection", Lg), o.span.setAttribute("mcp.refresh.identifier", e), o.span.setAttribute("mcp.refresh.has_previous", String(!!n)), o.span.setAttribute("mcp.refresh.status", r?.type ?? "unknown");
            const {
                queueDelayMs: i,
                queuedAhead: a
              } = await this._acquireRefreshSlot(e),
              c = Date.now();
            try {
              o.span.setAttribute("mcp.refresh.queue_delay_ms", String(i)), o.span.setAttribute("mcp.refresh.queued_ahead", String(a)), Wh("mcp.snapshot.refresh_queue_delay_ms", i);
              const s = await Yh(o.ctx, e, t, r, n, {
                  preserveOfferingsOnNeedsAuth: !0
                }),
                u = Date.now() - c;
              return Wh("mcp.snapshot.refresh_duration_ms", u), Wh("mcp.snapshot.refresh_success", 1, "increment"), Wh("mcp.snapshot.refresh_tool_count", s.tools.length), o.span.setAttribute("mcp.refresh.duration_ms", String(u)), o.span.setAttribute("mcp.refresh.tool_count", String(s.tools.length)), o.span.setAttribute("mcp.refresh.outcome", "success"), this._removedServers.has(e) ? (this._removedServers.delete(e), s) : (this._snapshots.set(e, s), this._onDidChange.fire(s), s);
            } catch (r) {
              const s = Date.now() - c;
              if (Wh("mcp.snapshot.refresh_duration_ms", s), Wh("mcp.snapshot.refresh_error", 1, "increment"), o.span.setAttribute("mcp.refresh.duration_ms", String(s)), o.span.setAttribute("mcp.refresh.outcome", "error"), o.span.setAttribute("mcp.refresh.error", r instanceof Error ? r.message.slice(0, 200) : String(r).slice(0, 200)), Yg.error(`Failed to fetch snapshot for ${e}`, r), this._removedServers.has(e)) return this._removedServers.delete(e), n ?? {
                serverIdentifier: e,
                serverName: t.serverName,
                status: "error",
                statusDetail: r instanceof Error ? r.message : String(r),
                tools: [],
                resources: [],
                prompts: [],
                instructions: void 0
              };
              if (n) return this._onDidChange.fire(n), n;
              throw Yg.warn(`No previous snapshot for ${e}; skipping empty-fallback push`), r;
            } finally {
              this._releaseRefreshSlot();
            }
          } catch (e) {
            var d = e,
              p = !0;
          } finally {
            n = l, s = d, o = p, i = "function" == typeof SuppressedError ? SuppressedError : function (e, t, r, n) {
              return (n = Error(r)).name = "SuppressedError", n.error = e, n.suppressed = t, n;
            }, a = e => s = o ? new i(e, s, "An error was suppressed during disposal") : (o = !0, e), (c = e => {
              for (; e = n.pop();) try {
                var t = e[1] && e[1].call(e[2]);
                if (e[0]) return Promise.resolve(t).then(c, e => (a(e), c()));
              } catch (e) {
                a(e);
              }
              if (o) throw s;
            })();
          }
        }
        async _acquireRefreshSlot(e) {
          if (this._activeRefreshes < this._maxConcurrentRefreshes) return this._activeRefreshes++, {
            queueDelayMs: 0,
            queuedAhead: 0
          };
          const t = Date.now(),
            r = this._queuedRefreshes.length;
          return await new Promise(e => {
            this._queuedRefreshes.push({
              resolve: e,
              queueStartMs: t,
              queuedAhead: r
            });
          });
        }
        _releaseRefreshSlot() {
          const e = this._queuedRefreshes.shift();
          if (e) return 0 === this._activeRefreshes && (this._activeRefreshes = 1), void e.resolve({
            queueDelayMs: Date.now() - e.queueStartMs,
            queuedAhead: e.queuedAhead
          });
          this._activeRefreshes > 0 && this._activeRefreshes--;
        }
        removeServer(e) {
          this._pendingRefreshes.has(e) || this._queuedRefreshArgs.has(e) ? this._removedServers.add(e) : this._removedServers.delete(e), this._snapshots.delete(e), this._pendingRefreshes.delete(e), this._queuedRefreshArgs.delete(e);
        }
        getSnapshot(e) {
          return this._snapshots.get(e);
        }
        getAllSnapshots() {
          return Array.from(this._snapshots.values());
        }
        dispose() {
          for (this._onDidChange.dispose(), this._snapshots.clear(), this._pendingRefreshes.clear(), this._queuedRefreshArgs.clear(), this._removedServers.clear(); this._queuedRefreshes.length > 0;) this._queuedRefreshes.shift()?.resolve({
            queueDelayMs: 0,
            queuedAhead: 0
          });
          this._activeRefreshes = 0;
        }
      }();
    let Xg,
      Qg,
      ey = !1;
    const ty = Date.now(),
      ry = new Map(),
      ny = new Map(),
      sy = new Map(),
      oy = new Map(),
      iy = new Map(),
      ay = new Set();
    let cy,
      uy = 0;
    function ly(e) {
      cy || "drained" !== e ? (cy && (clearTimeout(cy), cy = void 0), uy = 0, Zg.debug("Snapshot recovery loop stopped", {
        reason: e,
        snapshotEpoch: ty,
        exhaustedServerCount: ay.size
      })) : uy = 0;
    }
    function dy() {
      if (!ey || 0 === ay.size || cy) return;
      const e = qg(uy, 3e4, 12e4);
      cy = setTimeout(() => {
        cy = void 0, function () {
          if (!ey) return void ly("inactive");
          if (0 === ay.size) return void ly("drained");
          uy++, Wh("mcp.snapshot.push_recovery_loop_attempt", 1, "increment"), Zg.warn("Running snapshot recovery loop backfill after retry exhaustion", {
            snapshotEpoch: ty,
            attempt: uy,
            exhaustedServerCount: ay.size
          }), _y(), dy();
        }();
      }, e), Zg.debug("Snapshot recovery loop scheduled", {
        snapshotEpoch: ty,
        delayMs: e,
        attempt: uy,
        exhaustedServerCount: ay.size
      });
    }
    function py(e, t) {
      ay.delete(e) && (Zg.debug(`Snapshot recovery state cleared for ${e}`, {
        source: t,
        snapshotEpoch: ty,
        exhaustedServerCount: ay.size
      }), 0 === ay.size && ly("drained"));
    }
    function fy(e) {
      return oy.get(e) ?? ty;
    }
    function hy(e, t, r) {
      if (!ey || !Qg) return void my(e.serverIdentifier);
      const n = fy(e.serverIdentifier),
        s = Date.now();
      try {
        const r = {
          serverIdentifier: e.serverIdentifier,
          serverName: e.serverName,
          status: e.status,
          statusDetail: e.statusDetail,
          statusRetryable: e.statusRetryable,
          tools: e.tools.map(e => ({
            name: e.name,
            description: e.description,
            inputSchema: e.inputSchema,
            outputSchema: e.outputSchema,
            annotations: e.annotations,
            _meta: e._meta
          })),
          resources: e.resources,
          prompts: e.prompts,
          instructions: e.instructions,
          snapshotEpoch: n,
          snapshotRevision: t
        };
        Qg.pushMcpSnapshots([r]), Wh("mcp.snapshot.push_duration_ms", Date.now() - s), Wh("mcp.snapshot.push_success", 1, "increment"), Wh("mcp.snapshot.push_tool_count", e.tools.length), py(e.serverIdentifier, "push_success"), my(e.serverIdentifier);
      } catch {
        Wh("mcp.snapshot.push_duration_ms", Date.now() - s), Wh("mcp.snapshot.push_error", 1, "increment"), Zg.warn(`Snapshot push failed for ${e.serverIdentifier}; scheduling retry`, {
          source: r,
          snapshotEpoch: n,
          snapshotRevision: t
        }), function (e, t, r) {
          const n = (ny.get(e) ?? 0) + 1;
          if (n > 5) return Wh("mcp.snapshot.push_retry_exhausted", 1, "increment"), Zg.warn(`Snapshot retry exhausted for ${e}`, {
            snapshotEpoch: t,
            snapshotRevision: r,
            attempt: n
          }), function (e, t, r, n) {
            const s = ay.has(e);
            ay.add(e), s || (Wh("mcp.snapshot.push_recovery_server_exhausted", 1, "increment"), Zg.warn(`Snapshot entering degraded recovery for ${e}`, {
              snapshotEpoch: t,
              snapshotRevision: r,
              attempt: n,
              exhaustedServerCount: ay.size
            })), dy();
          }(e, t, r, n), void my(e);
          ny.set(e, n);
          const s = qg(n - 1, 1e3, 3e4),
            o = ry.get(e);
          o && clearTimeout(o);
          const i = setTimeout(() => {
            if (ry.delete(e), !ey) return void my(e);
            const t = Gg.getSnapshot(e);
            t && hy(t, r, "retry");
          }, s);
          ry.set(e, i), Zg.debug(`Snapshot retry scheduled for ${e}`, {
            snapshotEpoch: t,
            snapshotRevision: r,
            attempt: n,
            delayMs: s
          });
        }(e.serverIdentifier, n, t);
      }
    }
    function my(e) {
      const t = ry.get(e);
      t && clearTimeout(t), ry.delete(e), ny.delete(e);
    }
    function gy() {
      Gg.onDidChange(e => {
        if (!ey) return;
        hy(e, function (e) {
          const t = (sy.get(e) ?? 0) + 1;
          return sy.set(e, t), t;
        }(e.serverIdentifier), "cache_change");
      });
    }
    function yy(e, t) {
      Qg = t, Xg = e, ey = !0, function (e) {
        l = e, (0, s.H$2)(e);
      }("snapshots"), _y();
    }
    function _y() {
      if (!Xg) return;
      const e = Xg.getClients(),
        t = Object.keys(e);
      if (0 !== t.length) for (const r of t) {
        const t = e[r];
        t && Gg.refreshServer(r, t, void 0).catch(e => {
          Zg.debug(`Failed to backfill snapshot for ${r}`, e);
        });
      } else Qg?.pushMcpSnapshots([]);
    }
    function vy(e, t, r) {
      if (!ey) return;
      const n = t.getClient(e);
      if (!n) return void iy.set(e, r);
      const s = iy.get(e);
      iy.delete(e);
      const o = r ?? s;
      Gg.refreshServer(e, n, o).catch(t => {
        Zg.debug(`Failed to refresh canonical snapshot for ${e}`, t);
      });
    }
    function wy(e) {
      my(e), py(e, "server_removed"), iy.delete(e), function (e) {
        const t = fy(e) + 1;
        oy.set(e, t);
      }(e), sy.delete(e), Gg.removeServer(e);
    }
    gy();
    const by = /^[0-9A-Za-z_-]+$/;
    function Sy(e) {
      return e.startsWith("[oauth-attempt:") && e.endsWith(" mcp_oauth_attempt");
    }
    function ky(e) {
      const t = e.match(/^\[oauth-attempt:(.+?)\]/);
      return t?.[1];
    }
    function Ey(e) {
      if (!e || "object" != typeof e) return;
      const t = e;
      return "string" == typeof t.attemptId && "number" == typeof t.createdAtMs && Number.isFinite(t.createdAtMs) ? {
        attemptId: t.attemptId,
        createdAtMs: t.createdAtMs
      } : void 0;
    }
    async function xy(e, t) {
      try {
        await e.delete(function (e) {
          return `[oauth-attempt:${e}] mcp_oauth_attempt_client_secret`;
        }(t));
      } catch {}
    }
    async function Ty(e, t) {
      try {
        await e.delete(function (e) {
          return `[oauth-attempt:${e}] mcp_code_verifier`;
        }(t));
      } catch {}
    }
    async function Iy(e) {
      await new Promise(t => setTimeout(t, e));
    }
    function Py(e, t, r) {
      const n = t?.code;
      p.warn("OAuth attempt store atomic write failed", c({
        event: "oauth_attempt_store_atomic_write_failed",
        phase: e,
        errno: n ?? "unknown",
        filePath: r.filePath,
        tmpPath: r.tmpPath,
        ...(void 0 !== r.attemptId ? {
          attemptId: r.attemptId
        } : {}),
        message: t instanceof Error ? t.message : String(t)
      }));
    }
    async function Oy(e) {
      let t;
      for (let r = 0; r < 3; r++) try {
        return void (await e());
      } catch (e) {
        t = e, r < 2 && (await Iy(50 * (r + 1)));
      }
      throw t;
    }
    function Cy(e) {
      const {
        rootDirFsPath: t,
        globalState: r,
        secrets: n
      } = e;
      let s;
      const o = kn.resolve(t),
        i = new Map();
      function a(e) {
        if (!by.test(e)) return;
        const t = kn.resolve(o, `${e}.json`),
          r = kn.relative(o, t);
        return r.startsWith("..") || kn.isAbsolute(r) ? void 0 : t;
      }
      async function u(e, t, r) {
        const n = kn.dirname(e),
          s = `${e}.${process.pid}.${(0, bn.randomUUID)()}.tmp`;
        try {
          await Sn.promises.mkdir(n, {
            recursive: !0
          });
        } catch (t) {
          throw Py("mkdir", t, {
            filePath: e,
            tmpPath: s,
            attemptId: r?.attemptId
          }), t;
        }
        try {
          await Sn.promises.writeFile(s, JSON.stringify(t), "utf8");
        } catch (t) {
          throw await Sn.promises.unlink(s).catch(() => {}), Py("writeFile", t, {
            filePath: e,
            tmpPath: s,
            attemptId: r?.attemptId
          }), t;
        }
        try {
          await Sn.promises.rename(s, e);
        } catch (t) {
          throw await Sn.promises.unlink(s).catch(() => {}), Py("rename", t, {
            filePath: e,
            tmpPath: s,
            attemptId: r?.attemptId
          }), t;
        }
      }
      async function l() {
        const e = [];
        let t = !1;
        for (const n of r.keys()) {
          if (!Sy(n)) continue;
          const s = r.get(n),
            o = Ey(s),
            i = o?.attemptId ?? ky(n);
          if (!i) {
            e.push(n);
            continue;
          }
          const l = a(i);
          if (l) try {
            await u(l, s, {
              attemptId: i
            }), e.push(n);
          } catch (e) {
            t = !0, p.warn("OAuth attempt legacy migration write failed", c({
              event: "oauth_attempt_store_migration_write_failed",
              attemptId: i,
              message: e instanceof Error ? e.message : String(e)
            }));
          }
        }
        if (await Zh(r, e), t) throw new Error("Failed to migrate one or more OAuth attempts");
      }
      async function d() {
        s || (s = Oy(l).catch(e => {
          throw s = void 0, e;
        })), await s;
      }
      async function f(e) {
        try {
          await Sn.promises.unlink(e);
        } catch (t) {
          const r = t?.code;
          if ("ENOENT" === r) return;
          p.debug("Failed to delete OAuth attempt file (best-effort)", {
            event: "oauth_attempt_store_unlink_failed",
            filePath: e,
            errno: r ?? "unknown",
            message: t instanceof Error ? t.message : String(t)
          });
        }
      }
      async function h(e) {
        const t = a(e);
        if (t) try {
          const e = await Sn.promises.readFile(t, "utf8");
          try {
            return JSON.parse(e);
          } catch {
            return void (await f(t));
          }
        } catch (e) {
          const t = e?.code;
          if ("ENOENT" === t) return;
          throw e;
        }
      }
      async function m(e) {
        const t = a(e);
        t && (await f(t));
      }
      return {
        readAttempt: async e => (await d(), await h(e)),
        async writeAttempt(e, t) {
          await d();
          const r = a(e);
          if (!r) throw new Error("Invalid OAuth attempt ID");
          await function (e, t) {
            const r = (i.get(e) ?? Promise.resolve()).catch(() => {}).then(t);
            let n;
            return n = r.finally(() => {
              i.get(e) === n && i.delete(e);
            }), i.set(e, n), r;
          }(e, async () => {
            await u(r, t, {
              attemptId: e
            });
          });
        },
        async deleteAttempt(e) {
          await d(), await m(e), await xy(n, e), await Ty(n, e);
        },
        async listAttempts() {
          let e;
          await d();
          try {
            e = await Sn.promises.readdir(o);
          } catch (e) {
            const t = e?.code;
            if ("ENOENT" === t) return [];
            throw e;
          }
          const t = [];
          for (const r of e) {
            if (!r.endsWith(".json")) continue;
            const e = r.slice(0, -5),
              n = await h(e);
            void 0 !== n && t.push(n);
          }
          return t;
        },
        async sweepStaleAttempts(e) {
          await d();
          const t = Date.now(),
            s = new Set(),
            i = [];
          let a,
            u = 0,
            l = 0,
            f = 0,
            g = 0;
          for (const n of r.keys()) {
            if (!Sy(n)) continue;
            const o = Ey(r.get(n));
            if (o) t - o.createdAtMs > e && (s.add(o.attemptId), i.push(n), l++);else {
              const e = ky(n);
              e && (s.add(e), i.push(n), u++);
            }
          }
          try {
            a = await Sn.promises.readdir(o);
          } catch (e) {
            const t = e?.code;
            if ("ENOENT" !== t) throw e;
            a = [];
          }
          for (const r of a) {
            if (!r.endsWith(".json")) continue;
            const n = r.slice(0, -5),
              o = Ey(await h(n));
            o ? t - o.createdAtMs > e && (s.add(o.attemptId), await m(n), g++) : (s.add(n), await m(n), f++);
          }
          for (const e of s) await xy(n, e), await Ty(n, e);
          await Zh(r, i);
          const y = s.size;
          return y > 0 && p.debug("OAuth attempt store sweep completed", c({
            event: "oauth_attempt_store_sweep",
            maxAgeMs: e,
            totalRemoved: y,
            legacyMalformedRemoved: u,
            legacyTtlExpiredRemoved: l,
            fileMalformedRemoved: f,
            fileTtlExpiredRemoved: g
          })), Array.from(s);
        }
      };
    }
    function Ay(e) {
      const t = e;
      return "function" == typeof t.keys ? t.keys() : [];
    }
    const Ry = "Not on the team network allowlist";
    async function $y(e) {
      try {
        return {
          succeeded: !0,
          value: await t.cursor.mcpOAuthStore.call(e)
        };
      } catch (t) {
        return p.debug(`Shared MCP OAuth store request failed (${e.kind}): ${t instanceof Error ? t.message : String(t)}`), {
          succeeded: !1
        };
      }
    }
    async function Ny(e) {
      return (await Tt()) ? $y(e) : {
        succeeded: !1
      };
    }
    function My(e) {
      const t = e.match(/^\[(.+?)\] mcp_server_url$/);
      if (!t?.[1]) return;
      const r = Em(t[1]) ? "serverIdentifier" : void 0;
      return {
        identifier: km(t[1]),
        keyPart: t[1],
        storageScope: r
      };
    }
    function Jy(e) {
      const t = e.match(/^\[oauth-attempt:(.+?)\] mcp_oauth_attempt$/);
      return t?.[1];
    }
    async function jy(e, r) {
      return (await t.commands.executeCommand("mcp.diskKVSetIfAbsent", e, r)) ?? !1;
    }
    async function Dy(e, r, n) {
      return (await t.commands.executeCommand("mcp.diskKVReplaceIfEquals", e, r, n)) ?? !1;
    }
    async function Fy(e, r) {
      await t.commands.executeCommand("mcp.diskKVDelete", e, r);
    }
    function qy(e) {
      if ("object" != typeof e || null === e || !("attemptId" in e)) return;
      const t = e.attemptId;
      return "string" == typeof t ? t : void 0;
    }
    function Uy(e) {
      return e.startsWith("[url:") && (e.endsWith(`] ${nm.TOKENS}`) || e.endsWith(`] ${nm.CLIENT_INFORMATION}`));
    }
    function By(e, t, r) {
      return e === nm.TOKENS ? "serverIdentifier" === r ? Sm({
        baseKey: "mcp_tokens_canonical_migration_complete",
        identifier: t
      }) : bm({
        baseKey: "mcp_tokens_canonical_migration_complete",
        identifier: t
      }) : e === nm.CLIENT_INFORMATION ? "serverIdentifier" === r ? Sm({
        baseKey: "mcp_client_information_canonical_migration_complete",
        identifier: t
      }) : bm({
        baseKey: "mcp_client_information_canonical_migration_complete",
        identifier: t
      }) : void 0;
    }
    function zy(e) {
      switch (e) {
        case "client_info_saved":
          return t.cursor.McpSharedOAuthStateChange.ClientInfoSaved;
        case "tokens_saved":
          return t.cursor.McpSharedOAuthStateChange.TokensSaved;
        case "cleared":
          return t.cursor.McpSharedOAuthStateChange.Cleared;
        default:
          throw new Error(`Unhandled shared OAuth state change: ${String(e)}`);
      }
    }
    function Ly(e) {
      switch (e) {
        case void 0:
          return;
        case "authenticate":
          return t.cursor.McpSharedOAuthStateChangeCause.Authenticate;
        case "config_server_modified":
          return t.cursor.McpSharedOAuthStateChangeCause.ConfigServerModified;
        case "config_server_removed":
          return t.cursor.McpSharedOAuthStateChangeCause.ConfigServerRemoved;
        case "clear_all_tokens":
          return t.cursor.McpSharedOAuthStateChangeCause.ClearAllTokens;
        case "extension_server_unregistered":
          return t.cursor.McpSharedOAuthStateChangeCause.ExtensionServerUnregistered;
        case "manual_or_external":
          return t.cursor.McpSharedOAuthStateChangeCause.ManualOrExternal;
        case "oauth_storage_cleared":
          return t.cursor.McpSharedOAuthStateChangeCause.OAuthStorageCleared;
        case "server_removed":
          return t.cursor.McpSharedOAuthStateChangeCause.ServerRemoved;
        case "team_server_removed_or_changed":
          return t.cursor.McpSharedOAuthStateChangeCause.TeamServerRemovedOrChanged;
        case "user_logout":
          return t.cursor.McpSharedOAuthStateChangeCause.UserLogout;
        default:
          throw new Error(`Unhandled shared OAuth state change cause: ${String(e)}`);
      }
    }
    function Vy(e) {
      const t = e.replace(/\[url:[^\]]+\]/g, "[url:<redacted>]");
      return e.includes("://") ? t.replace(/https?:\/\/[^\s\]]+/g, "<url>") : t;
    }
    function Ky(e) {
      const t = [`outcome:${e.outcome}`, `failure_reason:${e.failureReason ?? "none"}`, "mcp_version:snapshots"];
      (0, s.FMv)("mcp.ext.oauth_migration.run", 1, "increment", t), "number" == typeof e.elapsedMs && (0, s.FMv)("mcp.ext.oauth_migration.duration_ms", e.elapsedMs, "distribution", t);
    }