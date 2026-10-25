class Do {
        constructor(e, t, r) {
          this.cachedFingerprints = new Map(), this.disposed = !1, this.hasPendingLeaseChangeEvent = !1, this.lastDivergenceCheckMs = 0, this.mcpLease = e, this.projectDir = t, this.debounceMs = r?.debounceMs ?? 100, this.mcpAuthCopyOverrides = r?.mcpAuthCopyOverrides, this.exposeVirtualMcpAuthTool = r?.exposeVirtualMcpAuthTool ?? !0, this.alwaysExposeVirtualMcpAuthTool = r?.alwaysExposeVirtualMcpAuthTool ?? !1, this.snapshotProvider = r?.snapshotProvider, this.mcpVersion = r?.mcpVersion ?? (this.snapshotProvider ? "snapshots" : "v1"), this.onDidWrite = r?.onDidWrite, this.ctx = this.getContext(r?.loggerBackend), this.startupCleanupPromise = this.cleanupStaleStagingDirs(this.ctx), this.leaseChangeDisposable = this.mcpLease.onDidChange(e => {
            vo.info(this.ctx, "Lease change event received", {
              serverIdentifiers: e?.serverIdentifiers,
              reason: e?.reason
            }), this.onLeaseChanged(this.ctx, e);
          }), vo.info(this.ctx, "Constructor: scheduling initial write"), this.scheduleWrite(this.ctx), this.ensureCursorDirGitignore();
        }
        ensureCursorDirGitignore() {
          (async function (e) {
            const t = (0, s.join)(e, ".gitignore"),
              r = `${Eo}\n${To}\n${Co}\n`;
            let o;
            await (0, n.mkdir)(e, {
              recursive: !0
            });
            try {
              o = await (0, n.readFile)(t, "utf-8");
            } catch (e) {
              if ("ENOENT" !== e?.code) throw e;
            }
            if (void 0 === o) return void (await (0, n.writeFile)(t, r));
            const i = o.indexOf(Eo),
              a = o.indexOf(Co, i + 30);
            if (-1 === i || -1 === a) await (0, n.writeFile)(t, r);else {
              const e = `${o.slice(0, i)}${r}${o.slice(a + 30).replace(/^\n/, "")}`;
              e !== o && (await (0, n.writeFile)(t, e));
            }
          })((0, s.join)((0, fe.homedir)(), ".cursor")).catch(e => {
            vo.warn(this.ctx, "Failed to ensure ~/.cursor/.gitignore", e);
          });
        }
        async cleanupStaleStagingDirs(e) {
          const t = this.getLogContext(e),
            r = (0, s.join)(this.projectDir, _o);
          try {
            const e = await (0, n.readdir)(r);
            await Promise.allSettled(e.filter(e => e.endsWith(So)).map(e => (0, n.rm)((0, s.join)(r, e), {
              recursive: !0,
              force: !0
            })));
          } catch (e) {
            "ENOENT" !== e?.code && vo.error(t, "Error clearing stale mcps staging dirs", e);
          }
        }
        onLeaseChanged(e, t) {
          if (this.disposed) return;
          const r = t ?? {
            serverIdentifiers: void 0
          };
          this.hasPendingLeaseChangeEvent ? this.pendingLeaseChangeEvent = (0, d.sfj)(this.pendingLeaseChangeEvent ?? {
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
              vo.error(r, "Error waiting for previous write", e);
            }
            this.disposed || (await this.startupCleanupPromise, this.disposed || (await this.fetchAndWrite(e, t)));
          })();
        }
        getContext(e) {
          let t = (0, ge.q6)();
          return e && (t = t.with(x._O, e)), t;
        }
        getLogContext(e) {
          return e.with(x._O, this.ctx.get(x._O));
        }
        getMetricTags(e) {
          return {
            ...e,
            mcp_version: this.mcpVersion
          };
        }
        getMcpAuthToolDescription() {
          return Jo(this.mcpAuthCopyOverrides?.authToolDescription) ?? xo;
        }
        shouldExposeVirtualMcpAuthToolForStatus(e, t) {
          return this.exposeVirtualMcpAuthTool && (0, d.N1y)(e) && (this.alwaysExposeVirtualMcpAuthTool || "needsAuth" === t);
        }
        getErrorStatusMessage() {
          return Jo(this.mcpAuthCopyOverrides?.errorStatusMessage) ?? "The MCP server errored. If this server is important for completing the task, concisely inform the user and ask them to check the MCP status in Cursor's Customize page > MCPs; otherwise continue with a different approach.";
        }
        getNeedsAuthStatusMessage(e) {
          return function (e, t) {
            return e.replace(/\{serverIdentifier\}/g, t.serverIdentifier).replace(/\{authToolName\}/g, t.authToolName);
          }(Jo(this.mcpAuthCopyOverrides?.needsAuthStatusMessageWithAuthTool) ?? 'The MCP server needs authentication. Authenticate it by calling the `{authToolName}` tool for server "{serverIdentifier}" through your MCP tool-calling interface using an empty arguments object. If this server is important for completing the task, authenticate it first; otherwise continue with a different approach.', {
            serverIdentifier: e,
            authToolName: Io
          });
        }
        getNeedsAuthStatusMessageForWrite(e) {
          return this.exposeVirtualMcpAuthTool && (0, d.N1y)(e) ? this.getNeedsAuthStatusMessage(e) : Jo(this.mcpAuthCopyOverrides?.needsAuthStatusMessageWithoutVirtualTool) ?? "This MCP server requires authentication before its tools can be used. Open Cursor's Customize page > MCPs, select this server, and use Authenticate/Reopen, or refresh credentials in your MCP configuration (for example mcp.json), then restart this environment. If this server is not required for the task, continue without it.";
        }
        async getToolsForServers(e, t) {
          if (0 === t.length) return [];
          const r = this.getLogContext(e);
          try {
            return await this.mcpLease.getToolsForServers(e, t);
          } catch (n) {
            vo.warn(r, `getToolsForServers() threw, falling back to filtered getTools(): ${n}`);
            const s = await this.mcpLease.getTools(e).catch(e => (vo.warn(r, `getTools() threw during scoped-tool fallback, defaulting to []: ${e}`), [])),
              o = new Set(t);
            return s.filter(e => o.has(e.clientKey));
          }
        }
        async fetchClientDataForServer(e, t, r, n) {
          const s = await Po(r.getState(e), {
              kind: "error"
            }).then(r => ("error" !== r.kind || "message" in r || vo.warn(e, `getState() timed out for "${t}", defaulting to error`), r)),
            o = "ready" === s.kind || "requires_authentication" === s.kind,
            [i, a, c] = await Promise.all([o ? Po(r.listResources(e), {
              resources: []
            }) : Promise.resolve({
              resources: []
            }), o ? Po(r.listPrompts(e), []) : Promise.resolve([]), o && n?.fetchInstructions ? Po(r.getInstructions(e), void 0) : Promise.resolve(void 0)]);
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
            instructions: c,
            status: Ro(s)
          };
        }
        buildServerDataMap(e, t, r) {
          const n = new Map();
          for (const e of t) {
            const t = Go(e.clientKey);
            n.set(e.clientKey, {
              serverIdentifier: e.clientKey,
              serverName: e.serverName,
              plugin: e.plugin,
              marketplace: e.marketplace,
              pluginId: e.pluginId,
              marketplaceId: e.marketplaceId,
              sanitizedId: t,
              folderPath: (0, s.join)(this.projectDir, _o, t),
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
              const r = Go(t.clientKey);
              e = {
                serverIdentifier: t.clientKey,
                serverName: t.providerIdentifier,
                plugin: t.plugin,
                marketplace: t.marketplace,
                pluginId: t.pluginId,
                marketplaceId: t.marketplaceId,
                sanitizedId: r,
                folderPath: (0, s.join)(this.projectDir, _o, r),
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
            e.tools.some(e => e.toolName === Io) || e.tools.push({
              clientKey: (o = {
                serverIdentifier: e.serverIdentifier,
                serverName: e.serverName,
                plugin: e.plugin,
                marketplace: e.marketplace,
                pluginId: e.pluginId,
                marketplaceId: e.marketplaceId,
                authToolDescription: this.getMcpAuthToolDescription()
              }).serverIdentifier,
              providerIdentifier: o.serverName,
              plugin: o.plugin,
              marketplace: o.marketplace,
              pluginId: o.pluginId,
              marketplaceId: o.marketplaceId,
              toolName: Io,
              name: Io,
              description: o.authToolDescription,
              inputSchema: {
                type: "object",
                properties: {},
                additionalProperties: !1
              }
            });
          }
          var o;
          return n;
        }
        buildServersToWrite(e, t) {
          const r = [],
            n = new Set();
          for (const s of t.values()) {
            const t = s.tools.length > 0 || s.resources.length > 0 || s.prompts.length > 0 || s.instructions,
              o = "error" === s.status || "needsAuth" === s.status || "initializing" === s.status;
            t || o ? n.has(s.sanitizedId) ? vo.warn(e, `Skipping server "${s.serverIdentifier}" — sanitizedId "${s.sanitizedId}" collides with another server`) : (n.add(s.sanitizedId), r.push(s)) : vo.info(e, `Server "${s.serverIdentifier}" excluded from write: tools=${s.tools.length}, resources=${s.resources.length}, prompts=${s.prompts.length}, hasInstructions=${!!s.instructions}, status=${s.status}`);
          }
          return r;
        }
        mergeScopedRefreshWithCachedServerData(e, t) {
          const r = [...t.tools];
          if (this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status) && !r.some(e => e.toolName === Io)) {
            const t = e.tools.find(e => e.toolName === Io);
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
          vo.info(r, `fetchAndWrite: refreshing ${n.length} targeted servers`, {
            serverIdentifiers: n
          });
          const s = await this.getToolsForServers(e, n),
            o = await this.mcpLease.getInstructions(e).catch(e => (vo.warn(r, `getInstructions() threw during scoped refresh, defaulting to []: ${e}`), [])),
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
                return vo.warn(r, `getClient("${t}") threw during scoped refresh, preserving cached data: ${e}`), {
                  serverIdentifier: t,
                  kind: "error",
                  error: e
                };
              }
            })),
            a = i.filter(e => "missing" === e.kind).map(e => e.serverIdentifier);
          let c = new Set();
          if (a.length > 0) {
            const t = await this.mcpLease.getClients(e).catch(e => {
              vo.warn(r, `getClients() threw while confirming targeted server removal, preserving cached data: ${e}`);
            });
            void 0 !== t && (c = new Set(a.filter(e => void 0 === t[e])));
          }
          const l = await Promise.all(i.filter(e => "client" === e.kind).map(({
              serverIdentifier: t,
              client: r
            }) => this.fetchClientDataForServer(e, t, r, {
              fetchInstructions: !0
            }))),
            u = new Map((this.cachedServerData ?? []).map(e => [e.serverIdentifier, e])),
            d = this.buildServerDataMap(s, l, o),
            p = new Set(n),
            m = new Set(i.filter(e => "error" === e.kind || "missing" === e.kind && !c.has(e.serverIdentifier)).map(e => e.serverIdentifier));
          for (const e of n) {
            const t = u.get(e),
              n = d.get(e);
            if (void 0 === n) c.has(e) ? u.delete(e) : vo.warn(r, `refreshServersFromLease: preserving cached data for "${e}" because targeted refresh returned no replacement`);else {
              if (m.has(e) && void 0 !== t) {
                u.set(e, this.mergeScopedRefreshWithCachedServerData(t, n)), vo.warn(r, `refreshServersFromLease: preserving cached metadata for "${e}" because the client was unavailable during targeted refresh`);
                continue;
              }
              u.set(e, n);
            }
          }
          const h = new Map(Array.from(u.values()).map(e => [e.sanitizedId, e.serverIdentifier]));
          for (const [e, t] of this.cachedFingerprints) if (!p.has(e) && !u.has(e)) {
            const t = Go(e);
            h.set(t, e);
          }
          const f = this.buildServersToWrite(e, u);
          await this.writeServerData(e, f, h), this.cachedServerData = f, this.fireOnDidWrite(f);
        }
        async fetchAndWrite(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            ao(r, (0, E.VI)(e.withName("McpFileSystemWriter.fetchAndWrite")), !1);
            const n = this.getLogContext(e);
            try {
              if (void 0 !== this.cachedServerData && void 0 !== t && !(0, d._1u)(t)) {
                if ([...new Set(t.serverIdentifiers ?? [])].length > 0) return void (await this.refreshServersFromLease(e, t));
              }
              const [r, s, o] = await Promise.all([this.mcpLease.getTools(e).catch(e => (vo.warn(n, `getTools() threw, defaulting to []: ${e}`), [])), this.mcpLease.getInstructions(e).catch(() => []), this.mcpLease.getClients(e).catch(e => (vo.warn(n, `getClients() threw, defaulting to {}: ${e}`), {}))]),
                i = Object.keys(o);
              vo.info(n, `fetchAndWrite: lease returned ${r.length} tools across ${i.length} clients`);
              const a = Object.entries(o).map(([t, r]) => this.fetchClientDataForServer(e, t, r)),
                c = await Promise.all(a),
                l = this.buildServerDataMap(r, c, s),
                u = this.buildServersToWrite(e, l),
                p = new Map(Array.from(l.values()).map(e => [e.sanitizedId, e.serverIdentifier]));
              await this.writeServerData(e, u, p), this.cachedServerData = u, this.fireOnDidWrite(u);
            } catch (e) {
              vo.error(n, "Error fetching/writing MCP state", e);
            }
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            co(r);
          }
        }
        fireOnDidWrite(e) {
          if (this.onDidWrite) try {
            const t = e.map(e => ({
              serverIdentifier: e.serverIdentifier,
              folderPath: e.folderPath,
              tools: e.tools.map(t => ({
                toolName: t.toolName,
                definitionPath: (0, s.join)(e.folderPath, bo, `${Ao(t.toolName)}.json`)
              }))
            }));
            this.onDidWrite(t);
          } catch {}
        }
        async writeServerData(e, t, r) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            ao(o, (0, E.VI)(e.withName("McpFileSystemWriter.writeServerData")), !1);
            const i = this.getLogContext(e),
              a = (0, s.join)(this.projectDir, _o);
            await (0, n.mkdir)(a, {
              recursive: !0
            });
            const c = new Map();
            for (const e of t) try {
              c.set(e.serverIdentifier, Oo(e));
            } catch (t) {
              vo.error(i, "Error computing server fingerprint, will force write", t, {
                serverIdentifier: e.serverIdentifier
              }), c.set(e.serverIdentifier, `__error_${Date.now()}_${Math.random()}`);
            }
            const l = [];
            for (const e of t) {
              const t = this.cachedFingerprints.get(e.serverIdentifier);
              t !== c.get(e.serverIdentifier) && (l.push(e), void 0 !== t && vo.info(i, `Server "${e.serverIdentifier}" fingerprint changed: tools=${e.tools.length}, status=${e.status}`));
            }
            for (const e of t) if (!l.includes(e)) try {
              await (0, n.stat)((0, s.join)(a, e.sanitizedId));
            } catch {
              vo.info(i, `Server "${e.serverIdentifier}" directory missing on disk, forcing write`), l.push(e);
            }
            const u = new Set();
            for (const [e] of this.cachedFingerprints) if (!c.has(e)) {
              const t = this.cachedServerData?.find(t => t.serverIdentifier === e),
                n = t?.sanitizedId ?? Go(e);
              r.has(n) ? (vo.info(i, `Server "${e}" (sanitized="${n}") still in lease but excluded from write, preserving directory`), c.set(e, this.cachedFingerprints.get(e))) : (vo.info(i, `Server "${e}" (sanitized="${n}") left the lease, scheduling directory removal`), u.add(n));
            }
            const d = void 0 === this.cachedServerData;
            if (d) try {
              const e = await (0, n.readdir)(a),
                t = new Set(e.filter(e => !e.endsWith(So) && !e.endsWith(ko)));
              for (const r of e) if (r.endsWith(So)) await (0, n.rm)((0, s.join)(a, r), {
                recursive: !0,
                force: !0
              });else if (r.endsWith(ko)) {
                const e = r.slice(0, -5);
                if (t.has(e)) await (0, n.rm)((0, s.join)(a, r), {
                  recursive: !0,
                  force: !0
                });else try {
                  await (0, n.rename)((0, s.join)(a, r), (0, s.join)(a, e)), t.add(e);
                } catch {
                  await (0, n.rm)((0, s.join)(a, r), {
                    recursive: !0,
                    force: !0
                  }).catch(() => {});
                }
              }
              for (const e of t) if (r.has(e)) {
                const t = r.get(e);
                c.has(t) || c.set(t, `__preserved_${e}`);
              } else u.add(e);
            } catch (e) {
              vo.error(i, "Error clearing mcps directory", e);
            }
            const p = Array.from(u);
            if (l.length > 0 || u.size > 0) {
              const e = l.map(e => ({
                serverIdentifier: e.serverIdentifier,
                sanitizedId: e.sanitizedId,
                toolCount: e.tools.length
              }));
              vo.info(i, `Incremental write: ${l.length} changed, ${u.size} removed, ${t.length - l.length} unchanged`, {
                changedServerCount: l.length,
                changedServers: e,
                removedServerCount: u.size,
                removedServerSanitizedIds: p,
                unchangedServerCount: t.length - l.length,
                totalServerCount: t.length,
                leaseServerCount: r.size,
                coldStartReconcile: d,
                projectDirHash: (0, et.createHash)("sha256").update(this.projectDir).digest("hex")
              }, {
                includeStructuredLogs: !0
              });
            }
            const m = await Promise.allSettled(l.map(t => this.writeServerAtomic(e, t, a)));
            for (let t = 0; t < l.length; t++) {
              const r = m[t];
              if ("rejected" === r.status) {
                const n = l[t],
                  s = this.cachedFingerprints.get(n.serverIdentifier);
                void 0 !== s ? c.set(n.serverIdentifier, s) : c.delete(n.serverIdentifier), vo.error(e, "Error writing server directory", r.reason, {
                  serverIdentifier: n.serverIdentifier,
                  sanitizedId: n.sanitizedId
                }, {
                  includeStructuredLogs: !0
                });
              }
            }
            const h = await Promise.allSettled(p.map(e => (0, n.rm)((0, s.join)(a, e), {
              recursive: !0,
              force: !0
            })));
            for (let r = 0; r < h.length; r++) {
              const n = h[r];
              if ("rejected" === n.status) {
                const s = p[r];
                vo.error(e, "Error removing server directory", n.reason, {
                  sanitizedId: s,
                  removalIndex: r,
                  removalAttemptCount: h.length,
                  removedServerCount: p.length,
                  removedServerSanitizedIds: p,
                  changedServerCount: l.length,
                  unchangedServerCount: t.length - l.length,
                  totalServerCount: t.length
                }, {
                  includeStructuredLogs: !0
                });
              }
            }
            this.cachedFingerprints = c;
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            co(o);
          }
        }
        async writeServerAtomic(e, t, r) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            ao(o, (0, E.VI)(e.withName("McpFileSystemWriter.writeServerAtomic")), !1);
            const i = `${t.sanitizedId}${So}`,
              a = `${t.sanitizedId}${ko}`,
              c = (0, s.join)(r, i),
              l = (0, s.join)(r, a),
              u = (0, s.join)(r, t.sanitizedId);
            await (0, n.rm)(c, {
              recursive: !0,
              force: !0
            });
            try {
              await (0, n.rename)(l, u);
            } catch {
              await (0, n.rm)(l, {
                recursive: !0,
                force: !0
              });
            }
            await this.writeServerDirectory(e, t, {
              basePath: r,
              dirName: i
            });
            try {
              try {
                await (0, n.rename)(u, l);
              } catch {}
              await (0, n.rename)(c, u);
            } catch (r) {
              vo.error(e, "Per-server swap failed", r, {
                serverIdentifier: t.serverIdentifier,
                sanitizedId: t.sanitizedId
              }, {
                includeStructuredLogs: !0
              });
              try {
                await (0, n.rename)(l, u);
              } catch {}
              throw await (0, n.rm)(c, {
                recursive: !0,
                force: !0
              }), r;
            }
            await (0, n.rm)(l, {
              recursive: !0,
              force: !0
            }).catch(() => {});
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            co(o);
          }
        }
        async writeServerDirectory(e, t, r) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            ao(o, (0, E.VI)(e.withName("McpFileSystemWriter.writeServerDirectory")), !1);
            const i = (0, s.join)(r.basePath, r.dirName ?? t.sanitizedId);
            if (await (0, n.mkdir)(i, {
              recursive: !0
            }), t.tools.length > 0) {
              const e = (0, s.join)(i, bo);
              await (0, n.mkdir)(e, {
                recursive: !0
              });
              for (const r of t.tools) {
                const t = Ao(r.toolName),
                  o = (0, s.join)(e, `${t}.json`),
                  i = (0, d.kUN)(r);
                await (0, n.writeFile)(o, JSON.stringify(i, null, 2));
              }
            }
            if (t.resources.length > 0) {
              const e = (0, s.join)(i, "resources");
              await (0, n.mkdir)(e, {
                recursive: !0
              });
              for (const r of t.resources) {
                const t = Ao(r.name || r.uri.replace(/[^a-zA-Z0-9_-]/g, "_")),
                  o = (0, s.join)(e, `${t}.json`),
                  i = {
                    uri: r.uri,
                    name: r.name,
                    description: r.description,
                    mimeType: r.mimeType
                  };
                await (0, n.writeFile)(o, JSON.stringify(i, null, 2));
              }
            }
            if (t.prompts.length > 0) {
              const e = (0, s.join)(i, "prompts");
              await (0, n.mkdir)(e, {
                recursive: !0
              });
              for (const r of t.prompts) {
                const t = Ao(r.name),
                  o = (0, s.join)(e, `${t}.json`),
                  i = {
                    name: r.name,
                    description: r.description,
                    arguments: r.arguments
                  };
                await (0, n.writeFile)(o, JSON.stringify(i, null, 2));
              }
            }
            if (t.instructions && t.instructions.trim().length > 0) {
              const e = (0, s.join)(i, "INSTRUCTIONS.md");
              await (0, n.writeFile)(e, t.instructions.trim());
            }
            if ("error" === t.status || "needsAuth" === t.status) {
              const e = (0, s.join)(i, "STATUS.md"),
                r = "error" === t.status ? this.getErrorStatusMessage() : this.getNeedsAuthStatusMessageForWrite(t.serverIdentifier);
              await (0, n.writeFile)(e, r);
            }
            const a = (0, s.join)(i, "SERVER_METADATA.json"),
              c = {
                serverIdentifier: t.serverIdentifier,
                serverName: t.serverName
              };
            await (0, n.writeFile)(a, JSON.stringify(c, null, 2));
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            co(o);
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
            ao(r, (0, E.VI)(e.withName("McpFileSystemWriter.getMcpFileSystemOptions")), !1);
            const n = this.getLogContext(e),
              o = await this.ensureWritesSettled(e, t?.timeoutMs);
            if (this.snapshotProvider && !o) return this.buildOptionsFromSnapshots(e);
            this.snapshotProvider && o && vo.warn(n, "Snapshot mode write barrier timed out; falling back to cached descriptors", {
              timeoutMs: t?.timeoutMs
            }, {
              includeStructuredLogs: !0
            });
            const i = (this.cachedServerData ?? []).map(e => {
              const t = e.tools.map(t => {
                const r = Ao(t.toolName),
                  n = (0, s.join)(e.folderPath, bo, `${r}.json`);
                return new Ns.E$({
                  toolName: t.toolName,
                  definitionPath: n,
                  ...(0, io.hT)(t.annotations)
                });
              });
              return new Ns.UC({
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
            return this.checkDescriptorsVsFilesystem(e, i, "workbench_lease"), new Ns.Is({
              enabled: !0,
              workspaceProjectDir: this.projectDir,
              mcpDescriptors: i
            });
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            co(r);
          }
        }
        async ensureWritesSettled(e, t) {
          const r = this.getLogContext(e),
            n = void 0 !== this.debounceTimer;
          if (void 0 !== this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = void 0, this.scheduleWrite(e, this.takePendingLeaseChangeEvent())), n && vo.info(r, "getMcpFileSystemOptions force-fired pending debounce"), !this.writePromise) return !1;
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
              vo.error(r, "Error waiting for pending write to complete", e);
            } finally {
              clearTimeout(e);
            }
            return n && vo.warn(r, `getMcpFileSystemOptions timed out after ${t}ms waiting for write; returning stale cache`), n;
          }
          try {
            await this.writePromise;
          } catch (e) {
            vo.error(r, "Error waiting for pending write to complete", e);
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
            ao(t, (0, E.VI)(e.withName("McpFileSystemWriter.buildOptionsFromSnapshots")), !1);
            const r = this.getLogContext(e),
              n = Date.now(),
              o = await this.snapshotProvider.getAllSnapshots(e),
              i = (0, s.join)(this.projectDir, _o),
              a = o.filter(e => e.tools.length > 0 || e.resources.length > 0 || e.prompts.length > 0 || void 0 !== e.instructions || this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status) || "needsAuth" === e.status || "error" === e.status).map(e => {
                const t = Go(e.serverIdentifier),
                  r = (0, s.join)(i, t),
                  n = e.tools.map(e => {
                    const t = Ao(e.name);
                    return new Ns.E$({
                      toolName: e.name,
                      definitionPath: (0, s.join)(r, bo, `${t}.json`),
                      ...(0, io.hT)(e.annotations)
                    });
                  });
                if (this.shouldExposeVirtualMcpAuthToolForStatus(e.serverIdentifier, e.status) && !e.tools.some(e => e.name === Io)) {
                  const e = Ao(Io);
                  n.push(new Ns.E$({
                    toolName: Io,
                    definitionPath: (0, s.join)(r, bo, `${e}.json`)
                  }));
                }
                return new Ns.UC({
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
              c = a.reduce((e, t) => e + t.tools.length, 0);
            return vo.info(r, `buildOptionsFromSnapshots completed in ${Date.now() - n}ms: ${o.length} snapshots, ${a.length} descriptors, ${c} tools`), this.checkDescriptorsVsFilesystem(e, a, "snapshot"), new Ns.Is({
              enabled: !0,
              workspaceProjectDir: this.projectDir,
              mcpDescriptors: a
            });
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            co(t);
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
            s = Date.now();
          s - this.lastDivergenceCheckMs < Do.DIVERGENCE_CHECK_COOLDOWN_MS || (this.lastDivergenceCheckMs = s, this._checkDescriptorsVsFilesystemAsync(e, t, r).catch(e => {
            vo.warn(n, "Divergence check failed", e);
          }));
        }
        async _checkDescriptorsVsFilesystemAsync(e, t, r) {
          const o = this.getLogContext(e),
            i = (0, s.join)(this.projectDir, _o),
            a = new Set(),
            c = new Map();
          for (const e of t) {
            const t = Go(e.serverIdentifier);
            a.add(t), c.set(t, e.tools.length);
          }
          let l = [];
          try {
            l = await (0, n.readdir)(i), l = l.filter(e => !e.endsWith(So) && !e.endsWith(ko));
          } catch (e) {
            if ("ENOENT" !== e?.code) throw e;
          }
          const u = new Set(l);
          let d = !0,
            p = 0,
            m = 0,
            h = 0;
          const f = function (e) {
            return 0 === e ? "0" : e <= 3 ? "1-3" : e <= 6 ? "4-6" : e <= 10 ? "7-10" : "11+";
          }(a.size);
          for (const t of a) u.has(t) || (d = !1, p++, lo.increment(e, 1, this.getMetricTags({
            divergence_type: "server_missing",
            mcp_source: r,
            configured_servers: f
          })), vo.warn(o, "Divergence detected: server missing from filesystem", {
            mcpFileSystemMeta: {
              divergenceType: "server_missing",
              serverId: t,
              source: r,
              configuredServers: a.size,
              configuredServersBucket: f
            }
          }, {
            includeStructuredLogs: !0
          }));
          for (const t of u) a.has(t) || (d = !1, m++, lo.increment(e, 1, this.getMetricTags({
            divergence_type: "server_stale",
            mcp_source: r,
            configured_servers: f
          })));
          for (const t of a) {
            if (!u.has(t)) continue;
            const l = c.get(t) ?? 0,
              p = (0, s.join)(i, t, bo);
            let m = 0;
            try {
              m = (await (0, n.readdir)(p)).filter(e => e.endsWith(".json")).length;
            } catch {}
            m !== l && (d = !1, h++, lo.increment(e, 1, this.getMetricTags({
              divergence_type: "tool_count_mismatch",
              mcp_source: r,
              configured_servers: f
            })), vo.warn(o, "Divergence detected: tool count mismatch", {
              mcpFileSystemMeta: {
                divergenceType: "tool_count_mismatch",
                serverId: t,
                expected: l,
                actual: m,
                source: r,
                configuredServers: a.size,
                configuredServersBucket: f
              }
            }, {
              includeStructuredLogs: !0
            }));
          }
          uo.increment(e, 1, this.getMetricTags({
            synced: String(d),
            mcp_source: r,
            configured_servers: f
          })), po.gauge(e, a.size, this.getMetricTags({
            mcp_source: r
          })), mo.gauge(e, u.size, this.getMetricTags({
            mcp_source: r
          })), ho.gauge(e, p, this.getMetricTags({
            mcp_source: r
          })), fo.gauge(e, h, this.getMetricTags({
            mcp_source: r
          })), vo.info(o, "MCP filesystem sync check", {
            mcpFileSystemMeta: {
              synced: d,
              expectedServers: a.size,
              actualServers: u.size,
              serversMissing: p,
              serversStale: m,
              toolMismatches: h,
              source: r,
              configuredServers: a.size,
              configuredServersBucket: f
            }
          }, {
            includeStructuredLogs: !0
          }), d || vo.warn(o, "MCP filesystem divergence summary", {
            mcpFileSystemMeta: {
              synced: d,
              expectedServers: a.size,
              actualServers: u.size,
              serversMissing: p,
              serversStale: m,
              toolMismatches: h,
              source: r,
              configuredServers: a.size,
              configuredServersBucket: f
            }
          }, {
            includeStructuredLogs: !0
          });
        }
        dispose() {
          this.disposed || (this.disposed = !0, void 0 !== this.debounceTimer && (clearTimeout(this.debounceTimer), this.debounceTimer = void 0), this.leaseChangeDisposable && (this.leaseChangeDisposable.dispose(), this.leaseChangeDisposable = void 0), this.cachedServerData = void 0, this.cachedFingerprints.clear());
        }
      }