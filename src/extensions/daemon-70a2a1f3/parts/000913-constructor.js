constructor(mcpLease, projectDir, options2) {
        this.cachedFingerprints = new Map();
        this.disposed = false;
        this.hasPendingLeaseChangeEvent = false;
        this.lastDivergenceCheckMs = 0;
        this.mcpLease = mcpLease;
        this.projectDir = projectDir;
        this.debounceMs = options2?.debounceMs ?? DEFAULT_DEBOUNCE_MS;
        this.mcpAuthCopyOverrides = options2?.mcpAuthCopyOverrides;
        this.exposeVirtualMcpAuthTool = options2?.exposeVirtualMcpAuthTool ?? true;
        this.alwaysExposeVirtualMcpAuthTool = options2?.alwaysExposeVirtualMcpAuthTool ?? false;
        this.snapshotProvider = options2?.snapshotProvider;
        this.mcpVersion = options2?.mcpVersion ?? (this.snapshotProvider ? "snapshots" : "v1");
        this.onDidWrite = options2?.onDidWrite;
        this.ctx = this.getContext(options2?.loggerBackend);
        this.startupCleanupPromise = this.cleanupStaleStagingDirs(this.ctx);
        this.leaseChangeDisposable = this.mcpLease.onDidChange(event => {
          logger46.info(this.ctx, "Lease change event received", {
            serverIdentifiers: event?.serverIdentifiers,
            reason: event?.reason
          });
          this.onLeaseChanged(this.ctx, event);
        });
        logger46.info(this.ctx, "Constructor: scheduling initial write");
        this.scheduleWrite(this.ctx);
        this.ensureCursorDirGitignore();
      }
      ensureCursorDirGitignore() {
        void ensureCursorDirGitignore((0, import_node_path53.join)((0, import_node_os16.homedir)(), ".cursor")).catch(err => {
          logger46.warn(this.ctx, "Failed to ensure ~/.cursor/.gitignore", err);
        });
      }
      async cleanupStaleStagingDirs(ctx) {
        const logCtx = this.getLogContext(ctx);
        const mcpsPath = (0, import_node_path53.join)(this.projectDir, MCPS_SUBDIR);
        try {
          const entries = await (0, import_promises30.readdir)(mcpsPath);
          await Promise.allSettled(entries.filter(entry => entry.endsWith(STAGING_SUFFIX)).map(entry => (0, import_promises30.rm)((0, import_node_path53.join)(mcpsPath, entry), {
            recursive: true,
            force: true
          })));
        } catch (err) {
          if (err?.code !== "ENOENT") {
            logger46.error(logCtx, "Error clearing stale mcps staging dirs", err);
          }
        }
      }
      onLeaseChanged(ctx, event) {
        if (this.disposed) {
          return;
        }
        const normalizedEvent = event ?? {
          serverIdentifiers: void 0
        };
        if (this.hasPendingLeaseChangeEvent) {
          this.pendingLeaseChangeEvent = mergeMcpLeaseEvents(this.pendingLeaseChangeEvent ?? {
            serverIdentifiers: void 0
          }, normalizedEvent);
        } else {
          this.pendingLeaseChangeEvent = normalizedEvent;
          this.hasPendingLeaseChangeEvent = true;
        }
        if (this.debounceTimer !== void 0) {
          clearTimeout(this.debounceTimer);
        }
        this.debounceTimer = setTimeout(() => {
          this.debounceTimer = void 0;
          const pendingEvent = this.takePendingLeaseChangeEvent();
          this.scheduleWrite(ctx, pendingEvent);
        }, this.debounceMs);
      }
      takePendingLeaseChangeEvent() {
        if (!this.hasPendingLeaseChangeEvent) {
          return void 0;
        }
        const pendingEvent = this.pendingLeaseChangeEvent ?? {
          serverIdentifiers: void 0
        };
        this.pendingLeaseChangeEvent = void 0;
        this.hasPendingLeaseChangeEvent = false;
        return pendingEvent;
      }
      scheduleWrite(ctx, leaseChangeEvent) {
        const logCtx = this.getLogContext(ctx);
        if (this.disposed) {
          return;
        }
        const previousPromise = this.writePromise;
        this.writePromise = (async () => {
          if (previousPromise) {
            try {
              await previousPromise;
            } catch (error3) {
              logger46.error(logCtx, "Error waiting for previous write", error3);
            }
          }
          if (this.disposed) {
            return;
          }
          await this.startupCleanupPromise;
          if (this.disposed) {
            return;
          }
          await this.fetchAndWrite(ctx, leaseChangeEvent);
        })();
      }
      getContext(loggerBackend) {
        let ctx = createContext();
        if (loggerBackend) {
          ctx = ctx.with(loggerKey, loggerBackend);
        }
        return ctx;
      }
      getLogContext(ctx) {
        return ctx.with(loggerKey, this.ctx.get(loggerKey));
      }
      getMetricTags(labels) {
        return {
          ...labels,
          mcp_version: this.mcpVersion
        };
      }
      getMcpAuthToolDescription() {
        return getValidCopyOverride(this.mcpAuthCopyOverrides?.authToolDescription) ?? DEFAULT_MCP_AUTH_TOOL_DESCRIPTION;
      }
      shouldExposeVirtualMcpAuthToolForStatus(serverIdentifier, status) {
        return this.exposeVirtualMcpAuthTool && supportsInteractiveMcpAuth(serverIdentifier) && (this.alwaysExposeVirtualMcpAuthTool || status === "needsAuth");
      }
      getErrorStatusMessage() {
        return getValidCopyOverride(this.mcpAuthCopyOverrides?.errorStatusMessage) ?? DEFAULT_MCP_ERROR_STATUS_MESSAGE;
      }
      getNeedsAuthStatusMessage(serverIdentifier) {
        const template = getValidCopyOverride(this.mcpAuthCopyOverrides?.needsAuthStatusMessageWithAuthTool) ?? DEFAULT_MCP_NEEDS_AUTH_STATUS_MESSAGE;
        return interpolateMcpAuthTemplate(template, {
          serverIdentifier,
          authToolName: MCP_AUTH_TOOL_NAME2
        });
      }
      getNeedsAuthStatusMessageForWrite(serverIdentifier) {
        if (!this.exposeVirtualMcpAuthTool || !supportsInteractiveMcpAuth(serverIdentifier)) {
          return getValidCopyOverride(this.mcpAuthCopyOverrides?.needsAuthStatusMessageWithoutVirtualTool) ?? DEFAULT_MCP_NEEDS_AUTH_STATUS_MESSAGE_NO_VIRTUAL_TOOL;
        }
        return this.getNeedsAuthStatusMessage(serverIdentifier);
      }
      async getToolsForServers(ctx, serverIdentifiers) {
        if (serverIdentifiers.length === 0) {
          return [];
        }
        const logCtx = this.getLogContext(ctx);
        try {
          return await this.mcpLease.getToolsForServers(ctx, serverIdentifiers);
        } catch (err) {
          logger46.warn(logCtx, `getToolsForServers() threw, falling back to filtered getTools(): ${err}`);
          const allTools = await this.mcpLease.getTools(ctx).catch(e => {
            logger46.warn(logCtx, `getTools() threw during scoped-tool fallback, defaulting to []: ${e}`);
            return [];
          });
          const requestedServerIds = new Set(serverIdentifiers);
          return allTools.filter(tool => requestedServerIds.has(tool.clientKey));
        }
      }
      async fetchClientDataForServer(ctx, clientKey, client, options2) {
        const state = await withTimeout2(client.getState(ctx), {
          kind: "error"
        }).then(s3 => {
          if (s3.kind === "error" && !("message" in s3)) {
            logger46.warn(ctx, `getState() timed out for "${clientKey}", defaulting to error`);
          }
          return s3;
        });
        const isReachable = state.kind === "ready" || state.kind === "requires_authentication";
        const [resources, prompts, instructions] = await Promise.all([isReachable ? withTimeout2(client.listResources(ctx), {
          resources: []
        }) : Promise.resolve({
          resources: []
        }), isReachable ? withTimeout2(client.listPrompts(ctx), []) : Promise.resolve([]), isReachable && options2?.fetchInstructions ? withTimeout2(client.getInstructions(ctx), void 0) : Promise.resolve(void 0)]);
        return {
          clientKey,
          serverName: client.serverName,
          plugin: client.plugin,
          marketplace: client.marketplace,
          pluginId: client.pluginId,
          marketplaceId: client.marketplaceId,
          resources: resources.resources.map(r => ({
            ...r,
            serverIdentifier: clientKey,
            serverName: client.serverName
          })),
          prompts: prompts.map(p2 => ({
            ...p2,
            serverIdentifier: clientKey,
            serverName: client.serverName
          })),
          instructions,
          status: clientStateToServerStatus(state)
        };
      }
      buildServerDataMap(tools, clientData, instructions) {
        const serverDataMap = new Map();
        for (const data of clientData) {
          const sanitizedId = sanitizeServerName(data.clientKey);
          serverDataMap.set(data.clientKey, {
            serverIdentifier: data.clientKey,
            serverName: data.serverName,
            plugin: data.plugin,
            marketplace: data.marketplace,
            pluginId: data.pluginId,
            marketplaceId: data.marketplaceId,
            sanitizedId,
            folderPath: (0, import_node_path53.join)(this.projectDir, MCPS_SUBDIR, sanitizedId),
            tools: [],
            resources: data.resources,
            prompts: data.prompts,
            instructions: data.instructions,
            status: data.status
          });
        }
        for (const tool of tools) {
          let serverData = serverDataMap.get(tool.clientKey);
          if (!serverData) {
            const sanitizedId = sanitizeServerName(tool.clientKey);
            serverData = {
              serverIdentifier: tool.clientKey,
              serverName: tool.providerIdentifier,
              plugin: tool.plugin,
              marketplace: tool.marketplace,
              pluginId: tool.pluginId,
              marketplaceId: tool.marketplaceId,
              sanitizedId,
              folderPath: (0, import_node_path53.join)(this.projectDir, MCPS_SUBDIR, sanitizedId),
              tools: [],
              resources: [],
              prompts: [],
              instructions: void 0,
              status: void 0
            };
            serverDataMap.set(tool.clientKey, serverData);
          }
          serverData.tools.push(tool);
        }
        if (instructions !== void 0) {
          for (const instruction of instructions) {
            const instructionIdentifier = instruction.serverIdentifier?.trim();
            let serverData = instructionIdentifier ? Array.from(serverDataMap.values()).find(s3 => s3.serverIdentifier === instructionIdentifier) : void 0;
            if (!serverData) {
              const instructionServerName = instruction.serverName?.trim();
              serverData = instructionServerName ? Array.from(serverDataMap.values()).find(s3 => s3.serverName === instructionServerName) : void 0;
            }
            if (!serverData) {
              continue;
            }
            if (instruction.instructions) {
              serverData.instructions = instruction.instructions;
            }
          }
        }
        if (this.exposeVirtualMcpAuthTool) {
          for (const server of serverDataMap.values()) {
            if (!this.shouldExposeVirtualMcpAuthToolForStatus(server.serverIdentifier, server.status)) {
              continue;
            }
            const hasAuthTool = server.tools.some(tool => tool.toolName === MCP_AUTH_TOOL_NAME2);
            if (!hasAuthTool) {
              server.tools.push(createVirtualMcpAuthToolDefinition({
                serverIdentifier: server.serverIdentifier,
                serverName: server.serverName,
                plugin: server.plugin,
                marketplace: server.marketplace,
                pluginId: server.pluginId,
                marketplaceId: server.marketplaceId,
                authToolDescription: this.getMcpAuthToolDescription()
              }));
            }
          }
        }
        return serverDataMap;
      }
      buildServersToWrite(ctx, serverDataMap) {
        const serversToWrite = [];
        const seenSanitizedIds = new Set();
        for (const server of serverDataMap.values()) {
          const hasContent = server.tools.length > 0 || server.resources.length > 0 || server.prompts.length > 0 || server.instructions;
          const shouldWriteEmptyState = server.status === "error" || server.status === "needsAuth" || server.status === "initializing";
          if (!hasContent && !shouldWriteEmptyState) {
            logger46.info(ctx, `Server "${server.serverIdentifier}" excluded from write: tools=${server.tools.length}, resources=${server.resources.length}, prompts=${server.prompts.length}, hasInstructions=${!!server.instructions}, status=${server.status}`);
            continue;
          }
          if (seenSanitizedIds.has(server.sanitizedId)) {
            logger46.warn(ctx, `Skipping server "${server.serverIdentifier}" \u2014 sanitizedId "${server.sanitizedId}" collides with another server`);
            continue;
          }
          seenSanitizedIds.add(server.sanitizedId);
          serversToWrite.push(server);
        }
        return serversToWrite;
      }
      mergeScopedRefreshWithCachedServerData(cachedServerData, refreshedServerData) {
        const tools = [...refreshedServerData.tools];
        if (this.shouldExposeVirtualMcpAuthToolForStatus(cachedServerData.serverIdentifier, cachedServerData.status) && !tools.some(tool => tool.toolName === MCP_AUTH_TOOL_NAME2)) {
          const cachedAuthTool = cachedServerData.tools.find(tool => tool.toolName === MCP_AUTH_TOOL_NAME2);
          if (cachedAuthTool !== void 0) {
            tools.push(cachedAuthTool);
          }
        }
        return {
          ...cachedServerData,
          ...refreshedServerData,
          tools,
          resources: cachedServerData.resources,
          prompts: cachedServerData.prompts,
          instructions: cachedServerData.instructions,
          status: cachedServerData.status,
          plugin: refreshedServerData.plugin ?? cachedServerData.plugin,
          marketplace: refreshedServerData.marketplace ?? cachedServerData.marketplace,
          pluginId: refreshedServerData.pluginId ?? cachedServerData.pluginId,
          marketplaceId: refreshedServerData.marketplaceId ?? cachedServerData.marketplaceId
        };
      }
      async refreshServersFromLease(ctx, leaseChangeEvent) {
        const logCtx = this.getLogContext(ctx);
        const uniqueServerIdentifiers = [...new Set(leaseChangeEvent.serverIdentifiers ?? [])];
        logger46.info(logCtx, `fetchAndWrite: refreshing ${uniqueServerIdentifiers.length} targeted servers`, {
          serverIdentifiers: uniqueServerIdentifiers
        });
        const tools = await this.getToolsForServers(ctx, uniqueServerIdentifiers);
        const instructions = await this.mcpLease.getInstructions(ctx).catch(err => {
          logger46.warn(logCtx, `getInstructions() threw during scoped refresh, defaulting to []: ${err}`);
          return [];
        });
        const clientLookups = await Promise.all(uniqueServerIdentifiers.map(async serverIdentifier => {
          try {
            const client = await this.mcpLease.getClient(ctx, serverIdentifier);
            if (client === void 0) {
              return {
                serverIdentifier,
                kind: "missing"
              };
            }
            return {
              serverIdentifier,
              kind: "client",
              client
            };
          } catch (error3) {
            logger46.warn(logCtx, `getClient("${serverIdentifier}") threw during scoped refresh, preserving cached data: ${error3}`);
            return {
              serverIdentifier,
              kind: "error",
              error: error3
            };
          }
        }));
        const missingServerIdentifiers = clientLookups.filter(lookup4 => lookup4.kind === "missing").map(lookup4 => lookup4.serverIdentifier);
        let confirmedMissingServerIdentifiers = new Set();
        if (missingServerIdentifiers.length > 0) {
          const allClients = await this.mcpLease.getClients(ctx).catch(err => {
            logger46.warn(logCtx, `getClients() threw while confirming targeted server removal, preserving cached data: ${err}`);
            return void 0;
          });
          if (allClients !== void 0) {
            confirmedMissingServerIdentifiers = new Set(missingServerIdentifiers.filter(serverIdentifier => allClients[serverIdentifier] === void 0));
          }
        }
        const clientData = await Promise.all(clientLookups.filter(lookup4 => lookup4.kind === "client").map(({
          serverIdentifier,
          client
        }) => this.fetchClientDataForServer(ctx, serverIdentifier, client, {
          fetchInstructions: true
        })));
        const nextServerDataMap = new Map((this.cachedServerData ?? []).map(server => [server.serverIdentifier, server]));
        const refreshedServerDataMap = this.buildServerDataMap(tools, clientData, instructions);
        const targetedSet = new Set(uniqueServerIdentifiers);
        const transientlyUnavailableServerIdentifiers = new Set(clientLookups.filter(lookup4 => {
          if (lookup4.kind === "error") {
            return true;
          }
          return lookup4.kind === "missing" && !confirmedMissingServerIdentifiers.has(lookup4.serverIdentifier);
        }).map(lookup4 => lookup4.serverIdentifier));
        for (const serverIdentifier of uniqueServerIdentifiers) {
          const cachedServerData = nextServerDataMap.get(serverIdentifier);
          const refreshedServerData = refreshedServerDataMap.get(serverIdentifier);
          if (refreshedServerData !== void 0) {
            if (transientlyUnavailableServerIdentifiers.has(serverIdentifier) && cachedServerData !== void 0) {
              nextServerDataMap.set(serverIdentifier, this.mergeScopedRefreshWithCachedServerData(cachedServerData, refreshedServerData));
              logger46.warn(logCtx, `refreshServersFromLease: preserving cached metadata for "${serverIdentifier}" because the client was unavailable during targeted refresh`);
              continue;
            }
            nextServerDataMap.set(serverIdentifier, refreshedServerData);
            continue;
          }
          if (confirmedMissingServerIdentifiers.has(serverIdentifier)) {
            nextServerDataMap.delete(serverIdentifier);
            continue;
          }
          logger46.warn(logCtx, `refreshServersFromLease: preserving cached data for "${serverIdentifier}" because targeted refresh returned no replacement`);
        }
        const leaseSanitizedIdMap = new Map(Array.from(nextServerDataMap.values()).map(server => [server.sanitizedId, server.serverIdentifier]));
        for (const [id, fp] of this.cachedFingerprints) {
          if (!targetedSet.has(id) && !nextServerDataMap.has(id)) {
            const sanitizedId = sanitizeServerName(id);
            leaseSanitizedIdMap.set(sanitizedId, id);
          }
        }
        const serversToWrite = this.buildServersToWrite(ctx, nextServerDataMap);
        await this.writeServerData(ctx, serversToWrite, leaseSanitizedIdMap);
        this.cachedServerData = serversToWrite;
        this.fireOnDidWrite(serversToWrite);
      }
      async fetchAndWrite(ctx, leaseChangeEvent) {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource36(env_1, createSpan(ctx.withName("McpFileSystemWriter.fetchAndWrite")), false);
          const logCtx = this.getLogContext(ctx);
          try {
            if (this.cachedServerData !== void 0 && leaseChangeEvent !== void 0 && !isFullMcpLeaseInvalidation(leaseChangeEvent)) {
              const targetedServerIdentifiers = [...new Set(leaseChangeEvent.serverIdentifiers ?? [])];
              if (targetedServerIdentifiers.length > 0) {
                await this.refreshServersFromLease(ctx, leaseChangeEvent);
                return;
              }
            }
            const [tools, instructions, clients] = await Promise.all([this.mcpLease.getTools(ctx).catch(err => {
              logger46.warn(logCtx, `getTools() threw, defaulting to []: ${err}`);
              return [];
            }), this.mcpLease.getInstructions(ctx).catch(() => []), this.mcpLease.getClients(ctx).catch(err => {
              logger46.warn(logCtx, `getClients() threw, defaulting to {}: ${err}`);
              return {};
            })]);
            const clientKeys = Object.keys(clients);
            logger46.info(logCtx, `fetchAndWrite: lease returned ${tools.length} tools across ${clientKeys.length} clients`);
            const clientEntries = Object.entries(clients);
            const clientDataPromises = clientEntries.map(([clientKey, client]) => this.fetchClientDataForServer(ctx, clientKey, client));
            const clientData = await Promise.all(clientDataPromises);
            const serverDataMap = this.buildServerDataMap(tools, clientData, instructions);
            const serversToWrite = this.buildServersToWrite(ctx, serverDataMap);
            const leaseSanitizedIdMap = new Map(Array.from(serverDataMap.values()).map(s3 => [s3.sanitizedId, s3.serverIdentifier]));
            await this.writeServerData(ctx, serversToWrite, leaseSanitizedIdMap);
            this.cachedServerData = serversToWrite;
            this.fireOnDidWrite(serversToWrite);
          } catch (error3) {
            logger46.error(logCtx, "Error fetching/writing MCP state", error3);
          }
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources36(env_1);
        }
      }
      fireOnDidWrite(servers) {
        if (!this.onDidWrite) {
          return;
        }
        try {
          const descriptors = servers.map(server => ({
            serverIdentifier: server.serverIdentifier,
            folderPath: server.folderPath,
            tools: server.tools.map(tool => ({
              toolName: tool.toolName,
              definitionPath: (0, import_node_path53.join)(server.folderPath, MCP_TOOLS_SUBDIR, `${sanitizeFileName(tool.toolName)}.json`)
            }))
          }));
          this.onDidWrite(descriptors);
        } catch {}
      }
      async writeServerData(ctx, servers, leaseSanitizedIdMap) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource36(env_2, createSpan(ctx.withName("McpFileSystemWriter.writeServerData")), false);
          const logCtx = this.getLogContext(ctx);
          const mcpsPath = (0, import_node_path53.join)(this.projectDir, MCPS_SUBDIR);
          await (0, import_promises30.mkdir)(mcpsPath, {
            recursive: true
          });
          const newFingerprints = new Map();
          for (const server of servers) {
            try {
              newFingerprints.set(server.serverIdentifier, serverFingerprint(server));
            } catch (error3) {
              logger46.error(logCtx, "Error computing server fingerprint, will force write", error3, {
                serverIdentifier: server.serverIdentifier
              });
              newFingerprints.set(server.serverIdentifier, `__error_${Date.now()}_${Math.random()}`);
            }
          }
          const toWrite = [];
          for (const server of servers) {
            const oldFp = this.cachedFingerprints.get(server.serverIdentifier);
            const newFp = newFingerprints.get(server.serverIdentifier);
            if (oldFp !== newFp) {
              toWrite.push(server);
              if (oldFp !== void 0) {
                logger46.info(logCtx, `Server "${server.serverIdentifier}" fingerprint changed: tools=${server.tools.length}, status=${server.status}`);
              }
            }
          }
          for (const server of servers) {
            if (toWrite.includes(server)) {
              continue;
            }
            try {
              await (0, import_promises30.stat)((0, import_node_path53.join)(mcpsPath, server.sanitizedId));
            } catch {
              logger46.info(logCtx, `Server "${server.serverIdentifier}" directory missing on disk, forcing write`);
              toWrite.push(server);
            }
          }
          const toRemove = new Set();
          for (const [id] of this.cachedFingerprints) {
            if (!newFingerprints.has(id)) {
              const old = this.cachedServerData?.find(s3 => s3.serverIdentifier === id);
              const sanitizedId = old?.sanitizedId ?? sanitizeServerName(id);
              if (!leaseSanitizedIdMap.has(sanitizedId)) {
                logger46.info(logCtx, `Server "${id}" (sanitized="${sanitizedId}") left the lease, scheduling directory removal`);
                toRemove.add(sanitizedId);
              } else {
                logger46.info(logCtx, `Server "${id}" (sanitized="${sanitizedId}") still in lease but excluded from write, preserving directory`);
                newFingerprints.set(id, this.cachedFingerprints.get(id));
              }
            }
          }
          const coldStartReconcile = this.cachedServerData === void 0;
          if (coldStartReconcile) {
            try {
              const existingEntries = await (0, import_promises30.readdir)(mcpsPath);
              const liveEntries = new Set(existingEntries.filter(e => !e.endsWith(STAGING_SUFFIX) && !e.endsWith(PREV_SUFFIX)));
              for (const entry of existingEntries) {
                if (entry.endsWith(STAGING_SUFFIX)) {
                  await (0, import_promises30.rm)((0, import_node_path53.join)(mcpsPath, entry), {
                    recursive: true,
                    force: true
                  });
                } else if (entry.endsWith(PREV_SUFFIX)) {
                  const liveName = entry.slice(0, -PREV_SUFFIX.length);
                  if (!liveEntries.has(liveName)) {
                    try {
                      await (0, import_promises30.rename)((0, import_node_path53.join)(mcpsPath, entry), (0, import_node_path53.join)(mcpsPath, liveName));
                      liveEntries.add(liveName);
                    } catch {
                      await (0, import_promises30.rm)((0, import_node_path53.join)(mcpsPath, entry), {
                        recursive: true,
                        force: true
                      }).catch(() => {});
                    }
                  } else {
                    await (0, import_promises30.rm)((0, import_node_path53.join)(mcpsPath, entry), {
                      recursive: true,
                      force: true
                    });
                  }
                }
              }
              for (const liveEntry of liveEntries) {
                if (!leaseSanitizedIdMap.has(liveEntry)) {
                  toRemove.add(liveEntry);
                } else {
                  const serverIdentifier = leaseSanitizedIdMap.get(liveEntry);
                  if (!newFingerprints.has(serverIdentifier)) {
                    newFingerprints.set(serverIdentifier, `__preserved_${liveEntry}`);
                  }
                }
              }
            } catch (error3) {
              logger46.error(logCtx, "Error clearing mcps directory", error3);
            }
          }
          const toRemoveIds = Array.from(toRemove);
          if (toWrite.length > 0 || toRemove.size > 0) {
            const changedServers = toWrite.map(server => ({
              serverIdentifier: server.serverIdentifier,
              sanitizedId: server.sanitizedId,
              toolCount: server.tools.length
            }));
            logger46.info(logCtx, `Incremental write: ${toWrite.length} changed, ${toRemove.size} removed, ${servers.length - toWrite.length} unchanged`, {
              changedServerCount: toWrite.length,
              changedServers,
              removedServerCount: toRemove.size,
              removedServerSanitizedIds: toRemoveIds,
              unchangedServerCount: servers.length - toWrite.length,
              totalServerCount: servers.length,
              leaseServerCount: leaseSanitizedIdMap.size,
              coldStartReconcile,
              projectDirHash: (0, import_node_crypto23.createHash)("sha256").update(this.projectDir).digest("hex")
            }, {
              includeStructuredLogs: true
            });
          }
          const writeResults = await Promise.allSettled(toWrite.map(server => this.writeServerAtomic(ctx, server, mcpsPath)));
          for (let i = 0; i < toWrite.length; i++) {
            const result = writeResults[i];
            if (result.status === "rejected") {
              const server = toWrite[i];
              const oldFp = this.cachedFingerprints.get(server.serverIdentifier);
              if (oldFp !== void 0) {
                newFingerprints.set(server.serverIdentifier, oldFp);
              } else {
                newFingerprints.delete(server.serverIdentifier);
              }
              logger46.error(ctx, "Error writing server directory", result.reason, {
                serverIdentifier: server.serverIdentifier,
                sanitizedId: server.sanitizedId
              }, {
                includeStructuredLogs: true
              });
            }
          }
          const removalResults = await Promise.allSettled(toRemoveIds.map(sanitizedId => (0, import_promises30.rm)((0, import_node_path53.join)(mcpsPath, sanitizedId), {
            recursive: true,
            force: true
          })));
          for (let i = 0; i < removalResults.length; i++) {
            const removalResult = removalResults[i];
            if (removalResult.status === "rejected") {
              const sanitizedId = toRemoveIds[i];
              logger46.error(ctx, "Error removing server directory", removalResult.reason, {
                sanitizedId,
                removalIndex: i,
                removalAttemptCount: removalResults.length,
                removedServerCount: toRemoveIds.length,
                removedServerSanitizedIds: toRemoveIds,
                changedServerCount: toWrite.length,
                unchangedServerCount: servers.length - toWrite.length,
                totalServerCount: servers.length
              }, {
                includeStructuredLogs: true
              });
            }
          }
          this.cachedFingerprints = newFingerprints;
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources36(env_2);
        }
      }
      async writeServerAtomic(ctx, server, mcpsPath) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource36(env_3, createSpan(ctx.withName("McpFileSystemWriter.writeServerAtomic")), false);
          const stagingName = `${server.sanitizedId}${STAGING_SUFFIX}`;
          const prevName = `${server.sanitizedId}${PREV_SUFFIX}`;
          const stagingDir = (0, import_node_path53.join)(mcpsPath, stagingName);
          const prevDir = (0, import_node_path53.join)(mcpsPath, prevName);
          const liveDir = (0, import_node_path53.join)(mcpsPath, server.sanitizedId);
          await (0, import_promises30.rm)(stagingDir, {
            recursive: true,
            force: true
          });
          try {
            await (0, import_promises30.rename)(prevDir, liveDir);
          } catch {
            await (0, import_promises30.rm)(prevDir, {
              recursive: true,
              force: true
            });
          }
          await this.writeServerDirectory(ctx, server, {
            basePath: mcpsPath,
            dirName: stagingName
          });
          try {
            try {
              await (0, import_promises30.rename)(liveDir, prevDir);
            } catch {}
            await (0, import_promises30.rename)(stagingDir, liveDir);
          } catch (error3) {
            logger46.error(ctx, "Per-server swap failed", error3, {
              serverIdentifier: server.serverIdentifier,
              sanitizedId: server.sanitizedId
            }, {
              includeStructuredLogs: true
            });
            try {
              await (0, import_promises30.rename)(prevDir, liveDir);
            } catch {}
            await (0, import_promises30.rm)(stagingDir, {
              recursive: true,
              force: true
            });
            throw error3;
          }
          await (0, import_promises30.rm)(prevDir, {
            recursive: true,
            force: true
          }).catch(() => {});
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources36(env_3);
        }
      }
      async writeServerDirectory(ctx, server, opts) {
        const env_4 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource36(env_4, createSpan(ctx.withName("McpFileSystemWriter.writeServerDirectory")), false);
          const serverDir = (0, import_node_path53.join)(opts.basePath, opts.dirName ?? server.sanitizedId);
          await (0, import_promises30.mkdir)(serverDir, {
            recursive: true
          });
          if (server.tools.length > 0) {
            const toolsDir = (0, import_node_path53.join)(serverDir, MCP_TOOLS_SUBDIR);
            await (0, import_promises30.mkdir)(toolsDir, {
              recursive: true
            });
            for (const tool of server.tools) {
              const safeToolName = sanitizeFileName(tool.toolName);
              const toolPath = (0, import_node_path53.join)(toolsDir, `${safeToolName}.json`);
              const content = buildMcpToolFileContent(tool);
              await (0, import_promises30.writeFile)(toolPath, JSON.stringify(content, null, 2));
            }
          }
          if (server.resources.length > 0) {
            const resourcesDir = (0, import_node_path53.join)(serverDir, MCP_RESOURCES_SUBDIR);
            await (0, import_promises30.mkdir)(resourcesDir, {
              recursive: true
            });
            for (const resource of server.resources) {
              const resourceName = resource.name || resource.uri.replace(/[^a-zA-Z0-9_-]/g, "_");
              const safeResourceName = sanitizeFileName(resourceName);
              const resourcePath = (0, import_node_path53.join)(resourcesDir, `${safeResourceName}.json`);
              const content = {
                uri: resource.uri,
                name: resource.name,
                description: resource.description,
                mimeType: resource.mimeType
              };
              await (0, import_promises30.writeFile)(resourcePath, JSON.stringify(content, null, 2));
            }
          }
          if (server.prompts.length > 0) {
            const promptsDir = (0, import_node_path53.join)(serverDir, MCP_PROMPTS_SUBDIR);
            await (0, import_promises30.mkdir)(promptsDir, {
              recursive: true
            });
            for (const prompt of server.prompts) {
              const safePromptName = sanitizeFileName(prompt.name);
              const promptPath = (0, import_node_path53.join)(promptsDir, `${safePromptName}.json`);
              const content = {
                name: prompt.name,
                description: prompt.description,
                arguments: prompt.arguments
              };
              await (0, import_promises30.writeFile)(promptPath, JSON.stringify(content, null, 2));
            }
          }
          if (server.instructions && server.instructions.trim().length > 0) {
            const instructionsPath = (0, import_node_path53.join)(serverDir, INSTRUCTIONS_FILENAME);
            await (0, import_promises30.writeFile)(instructionsPath, server.instructions.trim());
          }
          if (server.status === "error" || server.status === "needsAuth") {
            const statusPath = (0, import_node_path53.join)(serverDir, STATUS_FILENAME);
            const statusMessage = server.status === "error" ? this.getErrorStatusMessage() : this.getNeedsAuthStatusMessageForWrite(server.serverIdentifier);
            await (0, import_promises30.writeFile)(statusPath, statusMessage);
          }
          const metadataPath = (0, import_node_path53.join)(serverDir, SERVER_METADATA_FILENAME);
          const metadataContent = {
            serverIdentifier: server.serverIdentifier,
            serverName: server.serverName
          };
          await (0, import_promises30.writeFile)(metadataPath, JSON.stringify(metadataContent, null, 2));
        } catch (e_4) {
          env_4.error = e_4;
          env_4.hasError = true;
        } finally {
          __disposeResources36(env_4);
        }
      }