class lhe {
        constructor(e, t, r) {
          this.cachedFingerprints = new Map(), this.disposed = !1, this.hasPendingLeaseChangeEvent = !1, this.lastDivergenceCheckMs = 0, this.mcpLease = e, this.projectDir = t, this.debounceMs = r?.debounceMs ?? 100, this.mcpAuthCopyOverrides = r?.mcpAuthCopyOverrides, this.exposeVirtualMcpAuthTool = r?.exposeVirtualMcpAuthTool ?? !0, this.alwaysExposeVirtualMcpAuthTool = r?.alwaysExposeVirtualMcpAuthTool ?? !1, this.snapshotProvider = r?.snapshotProvider, this.mcpVersion = r?.mcpVersion ?? (this.snapshotProvider ? "snapshots" : "v1"), this.onDidWrite = r?.onDidWrite, this.ctx = this.getContext(r?.loggerBackend), this.startupCleanupPromise = this.cleanupStaleStagingDirs(this.ctx), this.leaseChangeDisposable = this.mcpLease.onDidChange(e => {
            Jpe.info(this.ctx, "Lease change event received", {
              serverIdentifiers: e?.serverIdentifiers,
              reason: e?.reason
            }), this.onLeaseChanged(this.ctx, e);
          }), Jpe.info(this.ctx, "Constructor: scheduling initial write"), this.scheduleWrite(this.ctx), this.ensureCursorDirGitignore();
        }
        ensureCursorDirGitignore() {
          (async function (e) {
            const t = (0, xn.join)(e, ".gitignore"),
              r = `${Kpe}\n${Xpe}\n${Zpe}\n`;
            let n;
            await (0, ZW.mkdir)(e, {
              recursive: !0
            });
            try {
              n = await (0, ZW.readFile)(t, "utf-8");
            } catch (e) {
              if ("ENOENT" !== e?.code) throw e;
            }
            if (void 0 === n) return void (await (0, ZW.writeFile)(t, r));
            const o = n.indexOf(Kpe),
              s = n.indexOf(Zpe, o + 30);
            if (-1 === o || -1 === s) await (0, ZW.writeFile)(t, r);else {
              const e = `${n.slice(0, o)}${r}${n.slice(s + 30).replace(/^\n/, "")}`;
              e !== n && (await (0, ZW.writeFile)(t, e));
            }
          })((0, xn.join)((0, Sn.homedir)(), ".cursor")).catch(e => {
            Jpe.warn(this.ctx, "Failed to ensure ~/.cursor/.gitignore", e);
          });
        }
        async cleanupStaleStagingDirs(e) {
          const t = this.getLogContext(e),
            r = (0, xn.join)(this.projectDir, zpe);
          try {
            const e = await (0, ZW.readdir)(r);
            await Promise.allSettled(e.filter(e => e.endsWith(Wpe)).map(e => (0, ZW.rm)((0, xn.join)(r, e), {
              recursive: !0,
              force: !0
            })));
          } catch (e) {
            "ENOENT" !== e?.code && Jpe.error(t, "Error clearing stale mcps staging dirs", e);
          }
        }
        onLeaseChanged(e, t) {
          if (this.disposed) return;
          const r = t ?? {
            serverIdentifiers: void 0
          };
          this.hasPendingLeaseChangeEvent ? this.pendingLeaseChangeEvent = (0, GW.sfj)(this.pendingLeaseChangeEvent ?? {
            serverIdentifiers: void 0
          }, r) : (this.pendingLeaseChangeEvent = r, this.hasPendingLeaseChangeEvent = !0), void 0 !== this.debounceTimer && clearTimeout(this.debounceTimer), this.debounceTimer = setTimeout(() => {
            this.debounceTimer = void 0;
            const t = this.takePendingLeaseChangeEvent();
            this.scheduleWrite(e, t);
          }, this.debounceMs);
        }
        takePendingLeaseChangeEvent() {
          if (!this.hasPendingLeaseChangeEvent) return;
          const e = this.pendingLeaseChangeEvent ?? {
            serverIdentifiers: void 0
          };
          return this.pendingLeaseChangeEvent = void 0, this.hasPendingLeaseChangeEvent = !1, e;
        }
        scheduleWrite(e, t) {
          const r = this.getLogContext(e);
          if (this.disposed) return;
          const n = this.writePromise;
          this.writePromise = (async () => {
            if (n) try {
              await n;
            } catch (e) {
              Jpe.error(r, "Error waiting for previous write", e);
            }
            this.disposed || (await this.startupCleanupPromise, this.disposed || (await this.fetchAndWrite(e, t)));
          })();
        }
        getContext(e) {
          let t = (0, yt.q6)();
          return e && (t = t.with(dt._O, e)), t;
        }
        getLogContext(e) {
          return e.with(dt._O, this.ctx.get(dt._O));
        }
        getMetricTags(e) {
          return {
            ...e,
            mcp_version: this.mcpVersion
          };
        }
        getMcpAuthToolDescription() {
          return the(this.mcpAuthCopyOverrides?.authToolDescription) ?? Vpe;
        }
        shouldExposeVirtualMcpAuthToolForStatus(e, t) {
          return this.exposeVirtualMcpAuthTool && (0, GW.N1y)(e) && (this.alwaysExposeVirtualMcpAuthTool || "needsAuth" === t);
        }
        getErrorStatusMessage() {
          return the(this.mcpAuthCopyOverrides?.errorStatusMessage) ?? "The MCP server errored. If this server is important for completing the task, concisely inform the user and ask them to check the MCP status in Cursor's Customize page > MCPs; otherwise continue with a different approach.";
        }
        getNeedsAuthStatusMessage(e) {
          return function (e, t) {
            return e.replace(/\{serverIdentifier\}/g, t.serverIdentifier).replace(/\{authToolName\}/g, t.authToolName);
          }(the(this.mcpAuthCopyOverrides?.needsAuthStatusMessageWithAuthTool) ?? 'The MCP server needs authentication. Authenticate it by calling the `{authToolName}` tool for server "{serverIdentifier}" through your MCP tool-calling interface using an empty arguments object. If this server is important for completing the task, authenticate it first; otherwise continue with a different approach.', {
            serverIdentifier: e,
            authToolName: Ype
          });
        }
        getNeedsAuthStatusMessageForWrite(e) {
          return this.exposeVirtualMcpAuthTool && (0, GW.N1y)(e) ? this.getNeedsAuthStatusMessage(e) : the(this.mcpAuthCopyOverrides?.needsAuthStatusMessageWithoutVirtualTool) ?? "This MCP server requires authentication before its tools can be used. Open Cursor's Customize page > MCPs, select this server, and use Authenticate/Reopen, or refresh credentials in your MCP configuration (for example mcp.json), then restart this environment. If this server is not required for the task, continue without it.";
        }
        async getToolsForServers(e, t) {
          if (0 === t.length) return [];
          const r = this.getLogContext(e);
          try {
            return await this.mcpLease.getToolsForServers(e, t);
          } catch (n) {
            Jpe.warn(r, `getToolsForServers() threw, falling back to filtered getTools(): ${n}`);
            const o = await this.mcpLease.getTools(e).catch(e => (Jpe.warn(r, `getTools() threw during scoped-tool fallback, defaulting to []: ${e}`), [])),
              s = new Set(t);
            return o.filter(e => s.has(e.clientKey));
          }
        }
        async fetchClientDataForServer(e, t, r, n) {
          const o = await Qpe(r.getState(e), {
              kind: "error"
            }).then(r => ("error" !== r.kind || "message" in r || Jpe.warn(e, `getState() timed out for "${t}", defaulting to error`), r)),
            s = "ready" === o.kind || "requires_authentication" === o.kind,
            [i, a, l] = await Promise.all([s ? Qpe(r.listResources(e), {
              resources: []
            }) : Promise.resolve({
              resources: []
            }), s ? Qpe(r.listPrompts(e), []) : Promise.resolve([]), s && n?.fetchInstructions ? Qpe(r.getInstructions(e), void 0) : Promise.resolve(void 0)]);
          return {
            clientKey: t,
            serverName: r.serverName,
            plugin: r.plugin,
            marketplace: r.marketplace,
            pluginId: r.pluginId,
            marketplaceId: r.marketplaceId,
            resources: i.resources.map(e => ({
              ...e,
              serverIdentifier: t,
              serverName: r.serverName
            })),
            prompts: a.map(e => ({
              ...e,
              serverIdentifier: t,
              serverName: r.serverName
            })),
            instructions: l,
            status: nhe(o)
          };
        }
        buildServerDataMap(e, t, r) {
          const n = new Map();
          for (const e of t) {
            const t = che(e.clientKey);
            n.set(e.clientKey, {
              serverIdentifier: e.clientKey,
              serverName: e.serverName,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginId: e.pluginId,
              marketplaceId: e.marketplaceId,
              sanitizedId: t,
              folderPath: (0, xn.join)(this.projectDir, zpe, t),
              tools: [],
              resources: e.resources,
              prompts: e.prompts,
              instructions: e.instructions,
              status: e.status
            });
          }
          for (const t of e) {
            let e = n.get(t.clientKey);
            if (!e) {
              const r = che(t.clientKey);
              e = {
                serverIdentifier: t.clientKey,
                serverName: t.providerIdentifier,
                plugin: t.plugin,
                marketplace: t.marketplace,
                pluginId: t.pluginId,
                marketplaceId: t.marketplaceId,
                sanitizedId: r,
                folderPath: (0, xn.join)(this.projectDir, zpe, r),
                tools: [],
                resources: [],
                prompts: [],
                instructions: void 0,
                status: void 0
              }, n.set(t.clientKey, e);
            }
            e.tools.push(t);
          }
          if (void 0 !== r) for (const e of r) {
            const t = e.serverIdentifier?.trim();
            let r = t ? Array.from(n.values()).find(e => e.serverIdentifier === t) : void 0;
            if (!r) {
              const t = e.serverName?.trim();
              r = t ? Array.from(n.values()).find(e => e.serverName === t) : void 0;
            }
            r && e.instructions && (r.instructions = e.instructions);
          }
          if (this.exposeVirtualMcpAuthTool) for (const e of n.values()) {
            if (!this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status)) continue;
            const t = e.tools.some(e => e.toolName === Ype);
            t || e.tools.push(rhe({
              serverIdentifier: e.serverIdentifier,
              serverName: e.serverName,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginId: e.pluginId,
              marketplaceId: e.marketplaceId,
              authToolDescription: this.getMcpAuthToolDescription()
            }));
          }
          return n;
        }
        buildServersToWrite(e, t) {
          const r = [],
            n = new Set();
          for (const o of t.values()) {
            const t = o.tools.length > 0 || o.resources.length > 0 || o.prompts.length > 0 || o.instructions,
              s = "error" === o.status || "needsAuth" === o.status || "initializing" === o.status;
            t || s ? n.has(o.sanitizedId) ? Jpe.warn(e, `Skipping server "${o.serverIdentifier}" — sanitizedId "${o.sanitizedId}" collides with another server`) : (n.add(o.sanitizedId), r.push(o)) : Jpe.info(e, `Server "${o.serverIdentifier}" excluded from write: tools=${o.tools.length}, resources=${o.resources.length}, prompts=${o.prompts.length}, hasInstructions=${!!o.instructions}, status=${o.status}`);
          }
          return r;
        }
        mergeScopedRefreshWithCachedServerData(e, t) {
          const r = [...t.tools];
          if (this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status) && !r.some(e => e.toolName === Ype)) {
            const t = e.tools.find(e => e.toolName === Ype);
            void 0 !== t && r.push(t);
          }
          return {
            ...e,
            ...t,
            tools: r,
            resources: e.resources,
            prompts: e.prompts,
            instructions: e.instructions,
            status: e.status,
            plugin: t.plugin ?? e.plugin,
            marketplace: t.marketplace ?? e.marketplace,
            pluginId: t.pluginId ?? e.pluginId,
            marketplaceId: t.marketplaceId ?? e.marketplaceId
          };
        }
        async refreshServersFromLease(e, t) {
          const r = this.getLogContext(e),
            n = [...new Set(t.serverIdentifiers ?? [])];
          Jpe.info(r, `fetchAndWrite: refreshing ${n.length} targeted servers`, {
            serverIdentifiers: n
          });
          const o = await this.getToolsForServers(e, n),
            s = await this.mcpLease.getInstructions(e).catch(e => (Jpe.warn(r, `getInstructions() threw during scoped refresh, defaulting to []: ${e}`), [])),
            i = await Promise.all(n.map(async t => {
              try {
                const r = await this.mcpLease.getClient(e, t);
                return void 0 === r ? {
                  serverIdentifier: t,
                  kind: "missing"
                } : {
                  serverIdentifier: t,
                  kind: "client",
                  client: r
                };
              } catch (e) {
                return Jpe.warn(r, `getClient("${t}") threw during scoped refresh, preserving cached data: ${e}`), {
                  serverIdentifier: t,
                  kind: "error",
                  error: e
                };
              }
            })),
            a = i.filter(e => "missing" === e.kind).map(e => e.serverIdentifier);
          let l = new Set();
          if (a.length > 0) {
            const t = await this.mcpLease.getClients(e).catch(e => {
              Jpe.warn(r, `getClients() threw while confirming targeted server removal, preserving cached data: ${e}`);
            });
            void 0 !== t && (l = new Set(a.filter(e => void 0 === t[e])));
          }
          const c = await Promise.all(i.filter(e => "client" === e.kind).map(({
              serverIdentifier: t,
              client: r
            }) => this.fetchClientDataForServer(e, t, r, {
              fetchInstructions: !0
            }))),
            u = new Map((this.cachedServerData ?? []).map(e => [e.serverIdentifier, e])),
            d = this.buildServerDataMap(o, c, s),
            p = new Set(n),
            h = new Set(i.filter(e => "error" === e.kind || "missing" === e.kind && !l.has(e.serverIdentifier)).map(e => e.serverIdentifier));
          for (const e of n) {
            const t = u.get(e),
              n = d.get(e);
            if (void 0 === n) l.has(e) ? u.delete(e) : Jpe.warn(r, `refreshServersFromLease: preserving cached data for "${e}" because targeted refresh returned no replacement`);else {
              if (h.has(e) && void 0 !== t) {
                u.set(e, this.mergeScopedRefreshWithCachedServerData(t, n)), Jpe.warn(r, `refreshServersFromLease: preserving cached metadata for "${e}" because the client was unavailable during targeted refresh`);
                continue;
              }
              u.set(e, n);
            }
          }
          const m = new Map(Array.from(u.values()).map(e => [e.sanitizedId, e.serverIdentifier]));
          for (const [e, t] of this.cachedFingerprints) if (!p.has(e) && !u.has(e)) {
            const t = che(e);
            m.set(t, e);
          }
          const f = this.buildServersToWrite(e, u);
          await this.writeServerData(e, f, m), this.cachedServerData = f, this.fireOnDidWrite(f);
        }
        async fetchAndWrite(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Rpe(r, (0, ph.VI)(e.withName("McpFileSystemWriter.fetchAndWrite")), !1);
            const n = this.getLogContext(e);
            try {
              if (void 0 !== this.cachedServerData && void 0 !== t && !(0, GW._1u)(t)) {
                if ([...new Set(t.serverIdentifiers ?? [])].length > 0) return void (await this.refreshServersFromLease(e, t));
              }
              const [r, o, s] = await Promise.all([this.mcpLease.getTools(e).catch(e => (Jpe.warn(n, `getTools() threw, defaulting to []: ${e}`), [])), this.mcpLease.getInstructions(e).catch(() => []), this.mcpLease.getClients(e).catch(e => (Jpe.warn(n, `getClients() threw, defaulting to {}: ${e}`), {}))]),
                i = Object.keys(s);
              Jpe.info(n, `fetchAndWrite: lease returned ${r.length} tools across ${i.length} clients`);
              const a = Object.entries(s).map(([t, r]) => this.fetchClientDataForServer(e, t, r)),
                l = await Promise.all(a),
                c = this.buildServerDataMap(r, l, o),
                u = this.buildServersToWrite(e, c),
                d = new Map(Array.from(c.values()).map(e => [e.sanitizedId, e.serverIdentifier]));
              await this.writeServerData(e, u, d), this.cachedServerData = u, this.fireOnDidWrite(u);
            } catch (e) {
              Jpe.error(n, "Error fetching/writing MCP state", e);
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Ope(r);
          }
        }
        fireOnDidWrite(e) {
          if (this.onDidWrite) try {
            const t = e.map(e => ({
              serverIdentifier: e.serverIdentifier,
              folderPath: e.folderPath,
              tools: e.tools.map(t => ({
                toolName: t.toolName,
                definitionPath: (0, xn.join)(e.folderPath, Hpe, `${ehe(t.toolName)}.json`)
              }))
            }));
            this.onDidWrite(t);
          } catch {}
        }
        async writeServerData(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Rpe(n, (0, ph.VI)(e.withName("McpFileSystemWriter.writeServerData")), !1);
            const o = this.getLogContext(e),
              s = (0, xn.join)(this.projectDir, zpe);
            await (0, ZW.mkdir)(s, {
              recursive: !0
            });
            const i = new Map();
            for (const e of t) try {
              i.set(e.serverIdentifier, ahe(e));
            } catch (t) {
              Jpe.error(o, "Error computing server fingerprint, will force write", t, {
                serverIdentifier: e.serverIdentifier
              }), i.set(e.serverIdentifier, `__error_${Date.now()}_${Math.random()}`);
            }
            const a = [];
            for (const e of t) {
              const t = this.cachedFingerprints.get(e.serverIdentifier);
              t !== i.get(e.serverIdentifier) && (a.push(e), void 0 !== t && Jpe.info(o, `Server "${e.serverIdentifier}" fingerprint changed: tools=${e.tools.length}, status=${e.status}`));
            }
            for (const e of t) if (!a.includes(e)) try {
              await (0, ZW.stat)((0, xn.join)(s, e.sanitizedId));
            } catch {
              Jpe.info(o, `Server "${e.serverIdentifier}" directory missing on disk, forcing write`), a.push(e);
            }
            const l = new Set();
            for (const [e] of this.cachedFingerprints) if (!i.has(e)) {
              const t = this.cachedServerData?.find(t => t.serverIdentifier === e),
                n = t?.sanitizedId ?? che(e);
              r.has(n) ? (Jpe.info(o, `Server "${e}" (sanitized="${n}") still in lease but excluded from write, preserving directory`), i.set(e, this.cachedFingerprints.get(e))) : (Jpe.info(o, `Server "${e}" (sanitized="${n}") left the lease, scheduling directory removal`), l.add(n));
            }
            const c = void 0 === this.cachedServerData;
            if (c) try {
              const e = await (0, ZW.readdir)(s),
                t = new Set(e.filter(e => !e.endsWith(Wpe) && !e.endsWith(Gpe)));
              for (const r of e) if (r.endsWith(Wpe)) await (0, ZW.rm)((0, xn.join)(s, r), {
                recursive: !0,
                force: !0
              });else if (r.endsWith(Gpe)) {
                const e = r.slice(0, -5);
                if (t.has(e)) await (0, ZW.rm)((0, xn.join)(s, r), {
                  recursive: !0,
                  force: !0
                });else try {
                  await (0, ZW.rename)((0, xn.join)(s, r), (0, xn.join)(s, e)), t.add(e);
                } catch {
                  await (0, ZW.rm)((0, xn.join)(s, r), {
                    recursive: !0,
                    force: !0
                  }).catch(() => {});
                }
              }
              for (const e of t) if (r.has(e)) {
                const t = r.get(e);
                i.has(t) || i.set(t, `__preserved_${e}`);
              } else l.add(e);
            } catch (e) {
              Jpe.error(o, "Error clearing mcps directory", e);
            }
            const u = Array.from(l);
            if (a.length > 0 || l.size > 0) {
              const e = a.map(e => ({
                serverIdentifier: e.serverIdentifier,
                sanitizedId: e.sanitizedId,
                toolCount: e.tools.length
              }));
              Jpe.info(o, `Incremental write: ${a.length} changed, ${l.size} removed, ${t.length - a.length} unchanged`, {
                changedServerCount: a.length,
                changedServers: e,
                removedServerCount: l.size,
                removedServerSanitizedIds: u,
                unchangedServerCount: t.length - a.length,
                totalServerCount: t.length,
                leaseServerCount: r.size,
                coldStartReconcile: c,
                projectDirHash: (0, Ah.createHash)("sha256").update(this.projectDir).digest("hex")
              }, {
                includeStructuredLogs: !0
              });
            }
            const d = await Promise.allSettled(a.map(t => this.writeServerAtomic(e, t, s)));
            for (let t = 0; t < a.length; t++) {
              const r = d[t];
              if ("rejected" === r.status) {
                const n = a[t],
                  o = this.cachedFingerprints.get(n.serverIdentifier);
                void 0 !== o ? i.set(n.serverIdentifier, o) : i.delete(n.serverIdentifier), Jpe.error(e, "Error writing server directory", r.reason, {
                  serverIdentifier: n.serverIdentifier,
                  sanitizedId: n.sanitizedId
                }, {
                  includeStructuredLogs: !0
                });
              }
            }
            const p = await Promise.allSettled(u.map(e => (0, ZW.rm)((0, xn.join)(s, e), {
              recursive: !0,
              force: !0
            })));
            for (let r = 0; r < p.length; r++) {
              const n = p[r];
              if ("rejected" === n.status) {
                const o = u[r];
                Jpe.error(e, "Error removing server directory", n.reason, {
                  sanitizedId: o,
                  removalIndex: r,
                  removalAttemptCount: p.length,
                  removedServerCount: u.length,
                  removedServerSanitizedIds: u,
                  changedServerCount: a.length,
                  unchangedServerCount: t.length - a.length,
                  totalServerCount: t.length
                }, {
                  includeStructuredLogs: !0
                });
              }
            }
            this.cachedFingerprints = i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Ope(n);
          }
        }
        async writeServerAtomic(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Rpe(n, (0, ph.VI)(e.withName("McpFileSystemWriter.writeServerAtomic")), !1);
            const o = `${t.sanitizedId}${Wpe}`,
              s = `${t.sanitizedId}${Gpe}`,
              i = (0, xn.join)(r, o),
              a = (0, xn.join)(r, s),
              l = (0, xn.join)(r, t.sanitizedId);
            await (0, ZW.rm)(i, {
              recursive: !0,
              force: !0
            });
            try {
              await (0, ZW.rename)(a, l);
            } catch {
              await (0, ZW.rm)(a, {
                recursive: !0,
                force: !0
              });
            }
            await this.writeServerDirectory(e, t, {
              basePath: r,
              dirName: o
            });
            try {
              try {
                await (0, ZW.rename)(l, a);
              } catch {}
              await (0, ZW.rename)(i, l);
            } catch (r) {
              Jpe.error(e, "Per-server swap failed", r, {
                serverIdentifier: t.serverIdentifier,
                sanitizedId: t.sanitizedId
              }, {
                includeStructuredLogs: !0
              });
              try {
                await (0, ZW.rename)(a, l);
              } catch {}
              throw await (0, ZW.rm)(i, {
                recursive: !0,
                force: !0
              }), r;
            }
            await (0, ZW.rm)(a, {
              recursive: !0,
              force: !0
            }).catch(() => {});
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Ope(n);
          }
        }
        async writeServerDirectory(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Rpe(n, (0, ph.VI)(e.withName("McpFileSystemWriter.writeServerDirectory")), !1);
            const o = (0, xn.join)(r.basePath, r.dirName ?? t.sanitizedId);
            if (await (0, ZW.mkdir)(o, {
              recursive: !0
            }), t.tools.length > 0) {
              const e = (0, xn.join)(o, Hpe);
              await (0, ZW.mkdir)(e, {
                recursive: !0
              });
              for (const r of t.tools) {
                const t = ehe(r.toolName),
                  n = (0, xn.join)(e, `${t}.json`),
                  o = (0, GW.kUN)(r);
                await (0, ZW.writeFile)(n, JSON.stringify(o, null, 2));
              }
            }
            if (t.resources.length > 0) {
              const e = (0, xn.join)(o, "resources");
              await (0, ZW.mkdir)(e, {
                recursive: !0
              });
              for (const r of t.resources) {
                const t = ehe(r.name || r.uri.replace(/[^a-zA-Z0-9_-]/g, "_")),
                  n = (0, xn.join)(e, `${t}.json`),
                  o = {
                    uri: r.uri,
                    name: r.name,
                    description: r.description,
                    mimeType: r.mimeType
                  };
                await (0, ZW.writeFile)(n, JSON.stringify(o, null, 2));
              }
            }
            if (t.prompts.length > 0) {
              const e = (0, xn.join)(o, "prompts");
              await (0, ZW.mkdir)(e, {
                recursive: !0
              });
              for (const r of t.prompts) {
                const t = ehe(r.name),
                  n = (0, xn.join)(e, `${t}.json`),
                  o = {
                    name: r.name,
                    description: r.description,
                    arguments: r.arguments
                  };
                await (0, ZW.writeFile)(n, JSON.stringify(o, null, 2));
              }
            }
            if (t.instructions && t.instructions.trim().length > 0) {
              const e = (0, xn.join)(o, "INSTRUCTIONS.md");
              await (0, ZW.writeFile)(e, t.instructions.trim());
            }
            if ("error" === t.status || "needsAuth" === t.status) {
              const e = (0, xn.join)(o, "STATUS.md"),
                r = "error" === t.status ? this.getErrorStatusMessage() : this.getNeedsAuthStatusMessageForWrite(t.serverIdentifier);
              await (0, ZW.writeFile)(e, r);
            }
            const s = (0, xn.join)(o, "SERVER_METADATA.json"),
              i = {
                serverIdentifier: t.serverIdentifier,
                serverName: t.serverName
              };
            await (0, ZW.writeFile)(s, JSON.stringify(i, null, 2));
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Ope(n);
          }
        }
        async getMcpFileSystemOptions(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            if (this.disposed) return;
            Rpe(r, (0, ph.VI)(e.withName("McpFileSystemWriter.getMcpFileSystemOptions")), !1);
            const n = this.getLogContext(e),
              o = await this.ensureWritesSettled(e, t?.timeoutMs);
            if (this.snapshotProvider && !o) return this.buildOptionsFromSnapshots(e);
            this.snapshotProvider && o && Jpe.warn(n, "Snapshot mode write barrier timed out; falling back to cached descriptors", {
              timeoutMs: t?.timeoutMs
            }, {
              includeStructuredLogs: !0
            });
            const s = (this.cachedServerData ?? []).map(e => {
              const t = e.tools.map(t => {
                const r = ehe(t.toolName),
                  n = (0, xn.join)(e.folderPath, Hpe, `${r}.json`);
                return new yC.E$({
                  toolName: t.toolName,
                  definitionPath: n,
                  ...FQ(t.annotations)
                });
              });
              return new yC.UC({
                serverIdentifier: e.serverIdentifier,
                serverName: e.serverName,
                plugin: e.plugin,
                marketplace: e.marketplace,
                pluginDbId: e.pluginId,
                marketplaceId: e.marketplaceId,
                folderPath: e.folderPath,
                serverUseInstructions: e.instructions,
                tools: t
              });
            });
            return this.checkDescriptorsVsFilesystem(e, s, "workbench_lease"), new yC.Is({
              enabled: !0,
              workspaceProjectDir: this.projectDir,
              mcpDescriptors: s
            });
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Ope(r);
          }
        }
        async ensureWritesSettled(e, t) {
          const r = this.getLogContext(e),
            n = void 0 !== this.debounceTimer;
          if (void 0 !== this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = void 0, this.scheduleWrite(e, this.takePendingLeaseChangeEvent())), n && Jpe.info(r, "getMcpFileSystemOptions force-fired pending debounce"), !this.writePromise) return !1;
          if (void 0 !== t) {
            let e,
              n = !1;
            try {
              await Promise.race([this.writePromise, new Promise(r => {
                e = setTimeout(() => {
                  n = !0, r();
                }, t);
              })]);
            } catch (e) {
              Jpe.error(r, "Error waiting for pending write to complete", e);
            } finally {
              clearTimeout(e);
            }
            return n && Jpe.warn(r, `getMcpFileSystemOptions timed out after ${t}ms waiting for write; returning stale cache`), n;
          }
          try {
            await this.writePromise;
          } catch (e) {
            Jpe.error(r, "Error waiting for pending write to complete", e);
          }
          return !1;
        }
        async buildOptionsFromSnapshots(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Rpe(t, (0, ph.VI)(e.withName("McpFileSystemWriter.buildOptionsFromSnapshots")), !1);
            const r = this.getLogContext(e),
              n = Date.now(),
              o = await this.snapshotProvider.getAllSnapshots(e),
              s = (0, xn.join)(this.projectDir, zpe),
              i = o.filter(e => e.tools.length > 0 || e.resources.length > 0 || e.prompts.length > 0 || void 0 !== e.instructions || this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status) || "needsAuth" === e.status || "error" === e.status).map(e => {
                const t = che(e.serverIdentifier),
                  r = (0, xn.join)(s, t),
                  n = e.tools.map(e => {
                    const t = ehe(e.name);
                    return new yC.E$({
                      toolName: e.name,
                      definitionPath: (0, xn.join)(r, Hpe, `${t}.json`),
                      ...FQ(e.annotations)
                    });
                  });
                if (this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status) && !e.tools.some(e => e.name === Ype)) {
                  const e = ehe(Ype);
                  n.push(new yC.E$({
                    toolName: Ype,
                    definitionPath: (0, xn.join)(r, Hpe, `${e}.json`)
                  }));
                }
                return new yC.UC({
                  serverIdentifier: e.serverIdentifier,
                  serverName: e.serverName,
                  plugin: e.plugin,
                  marketplace: e.marketplace,
                  pluginDbId: e.pluginId,
                  marketplaceId: e.marketplaceId,
                  folderPath: r,
                  serverUseInstructions: e.instructions,
                  tools: n
                });
              }),
              a = i.reduce((e, t) => e + t.tools.length, 0);
            return Jpe.info(r, `buildOptionsFromSnapshots completed in ${Date.now() - n}ms: ${o.length} snapshots, ${i.length} descriptors, ${a} tools`), this.checkDescriptorsVsFilesystem(e, i, "snapshot"), new yC.Is({
              enabled: !0,
              workspaceProjectDir: this.projectDir,
              mcpDescriptors: i
            });
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            Ope(t);
          }
        }
        async waitForPendingWrites() {
          if (void 0 !== this.debounceTimer && (await new Promise(e => {
            const t = () => {
              void 0 === this.debounceTimer ? e() : setTimeout(t, 10);
            };
            t();
          })), this.writePromise) try {
            await this.writePromise;
          } catch {}
        }
        getCachedServerData() {
          return this.cachedServerData;
        }
        checkDescriptorsVsFilesystem(e, t, r) {
          const n = this.getLogContext(e),
            o = Date.now();
          o - this.lastDivergenceCheckMs < lhe.DIVERGENCE_CHECK_COOLDOWN_MS || (this.lastDivergenceCheckMs = o, this._checkDescriptorsVsFilesystemAsync(e, t, r).catch(e => {
            Jpe.warn(n, "Divergence check failed", e);
          }));
        }
        async _checkDescriptorsVsFilesystemAsync(e, t, r) {
          const n = this.getLogContext(e),
            o = (0, xn.join)(this.projectDir, zpe),
            s = new Set(),
            i = new Map();
          for (const e of t) {
            const t = che(e.serverIdentifier);
            s.add(t), i.set(t, e.tools.length);
          }
          let a = [];
          try {
            a = await (0, ZW.readdir)(o), a = a.filter(e => !e.endsWith(Wpe) && !e.endsWith(Gpe));
          } catch (e) {
            if ("ENOENT" !== e?.code) throw e;
          }
          const l = new Set(a);
          let c = !0,
            u = 0,
            d = 0,
            p = 0;
          const h = function (e) {
            return 0 === e ? "0" : e <= 3 ? "1-3" : e <= 6 ? "4-6" : e <= 10 ? "7-10" : "11+";
          }(s.size);
          for (const t of s) l.has(t) || (c = !1, u++, Dpe.increment(e, 1, this.getMetricTags({
            divergence_type: "server_missing",
            mcp_source: r,
            configured_servers: h
          })), Jpe.warn(n, "Divergence detected: server missing from filesystem", {
            mcpFileSystemMeta: {
              divergenceType: "server_missing",
              serverId: t,
              source: r,
              configuredServers: s.size,
              configuredServersBucket: h
            }
          }, {
            includeStructuredLogs: !0
          }));
          for (const t of l) s.has(t) || (c = !1, d++, Dpe.increment(e, 1, this.getMetricTags({
            divergence_type: "server_stale",
            mcp_source: r,
            configured_servers: h
          })));
          for (const t of s) {
            if (!l.has(t)) continue;
            const a = i.get(t) ?? 0,
              u = (0, xn.join)(o, t, Hpe);
            let d = 0;
            try {
              d = (await (0, ZW.readdir)(u)).filter(e => e.endsWith(".json")).length;
            } catch {}
            d !== a && (c = !1, p++, Dpe.increment(e, 1, this.getMetricTags({
              divergence_type: "tool_count_mismatch",
              mcp_source: r,
              configured_servers: h
            })), Jpe.warn(n, "Divergence detected: tool count mismatch", {
              mcpFileSystemMeta: {
                divergenceType: "tool_count_mismatch",
                serverId: t,
                expected: a,
                actual: d,
                source: r,
                configuredServers: s.size,
                configuredServersBucket: h
              }
            }, {
              includeStructuredLogs: !0
            }));
          }
          Npe.increment(e, 1, this.getMetricTags({
            synced: String(c),
            mcp_source: r,
            configured_servers: h
          })), Fpe.gauge(e, s.size, this.getMetricTags({
            mcp_source: r
          })), Lpe.gauge(e, l.size, this.getMetricTags({
            mcp_source: r
          })), Upe.gauge(e, u, this.getMetricTags({
            mcp_source: r
          })), Bpe.gauge(e, p, this.getMetricTags({
            mcp_source: r
          })), Jpe.info(n, "MCP filesystem sync check", {
            mcpFileSystemMeta: {
              synced: c,
              expectedServers: s.size,
              actualServers: l.size,
              serversMissing: u,
              serversStale: d,
              toolMismatches: p,
              source: r,
              configuredServers: s.size,
              configuredServersBucket: h
            }
          }, {
            includeStructuredLogs: !0
          }), c || Jpe.warn(n, "MCP filesystem divergence summary", {
            mcpFileSystemMeta: {
              synced: c,
              expectedServers: s.size,
              actualServers: l.size,
              serversMissing: u,
              serversStale: d,
              toolMismatches: p,
              source: r,
              configuredServers: s.size,
              configuredServersBucket: h
            }
          }, {
            includeStructuredLogs: !0
          });
        }
        dispose() {
          this.disposed || (this.disposed = !0, void 0 !== this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = void 0), this.leaseChangeDisposable && (this.leaseChangeDisposable.dispose(), this.leaseChangeDisposable = void 0), this.cachedServerData = void 0, this.cachedFingerprints.clear());
        }
      }