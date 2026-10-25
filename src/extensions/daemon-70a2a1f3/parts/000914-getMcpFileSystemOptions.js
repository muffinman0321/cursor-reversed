async getMcpFileSystemOptions(ctx, options2) {
        const env_5 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          if (this.disposed) {
            return void 0;
          }
          const _span = __addDisposableResource36(env_5, createSpan(ctx.withName("McpFileSystemWriter.getMcpFileSystemOptions")), false);
          const logCtx = this.getLogContext(ctx);
          const writeTimedOut = await this.ensureWritesSettled(ctx, options2?.timeoutMs);
          if (this.snapshotProvider && !writeTimedOut) {
            return this.buildOptionsFromSnapshots(ctx);
          }
          if (this.snapshotProvider && writeTimedOut) {
            logger46.warn(logCtx, "Snapshot mode write barrier timed out; falling back to cached descriptors", {
              timeoutMs: options2?.timeoutMs
            }, {
              includeStructuredLogs: true
            });
          }
          const servers = this.cachedServerData ?? [];
          const mcpDescriptors = servers.map(server => {
            const tools = server.tools.map(tool => {
              const safeToolName = sanitizeFileName(tool.toolName);
              const toolFilePath = (0, import_node_path53.join)(server.folderPath, MCP_TOOLS_SUBDIR, `${safeToolName}.json`);
              return new McpToolDescriptor({
                toolName: tool.toolName,
                definitionPath: toolFilePath,
                ...toolAnnotationsJsonField(tool.annotations)
              });
            });
            return new McpDescriptor({
              serverIdentifier: server.serverIdentifier,
              serverName: server.serverName,
              plugin: server.plugin,
              marketplace: server.marketplace,
              pluginDbId: server.pluginId,
              marketplaceId: server.marketplaceId,
              folderPath: server.folderPath,
              serverUseInstructions: server.instructions,
              tools
            });
          });
          this.checkDescriptorsVsFilesystem(ctx, mcpDescriptors, "workbench_lease");
          return new McpFileSystemOptions({
            enabled: true,
            workspaceProjectDir: this.projectDir,
            mcpDescriptors
          });
        } catch (e_5) {
          env_5.error = e_5;
          env_5.hasError = true;
        } finally {
          __disposeResources36(env_5);
        }
      }
      async ensureWritesSettled(ctx, timeoutMs) {
        const logCtx = this.getLogContext(ctx);
        const hadPendingDebounce = this.debounceTimer !== void 0;
        if (this.debounceTimer !== void 0) {
          clearTimeout(this.debounceTimer);
          this.debounceTimer = void 0;
          this.scheduleWrite(ctx, this.takePendingLeaseChangeEvent());
        }
        if (hadPendingDebounce) {
          logger46.info(logCtx, "getMcpFileSystemOptions force-fired pending debounce");
        }
        if (!this.writePromise) {
          return false;
        }
        if (timeoutMs !== void 0) {
          let timedOut = false;
          let timer2;
          try {
            await Promise.race([this.writePromise, new Promise(resolve31 => {
              timer2 = setTimeout(() => {
                timedOut = true;
                resolve31();
              }, timeoutMs);
            })]);
          } catch (error3) {
            logger46.error(logCtx, "Error waiting for pending write to complete", error3);
          } finally {
            clearTimeout(timer2);
          }
          if (timedOut) {
            logger46.warn(logCtx, `getMcpFileSystemOptions timed out after ${timeoutMs}ms waiting for write; returning stale cache`);
          }
          return timedOut;
        }
        try {
          await this.writePromise;
        } catch (error3) {
          logger46.error(logCtx, "Error waiting for pending write to complete", error3);
        }
        return false;
      }
      async buildOptionsFromSnapshots(ctx) {
        const env_6 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const _span = __addDisposableResource36(env_6, createSpan(ctx.withName("McpFileSystemWriter.buildOptionsFromSnapshots")), false);
          const logCtx = this.getLogContext(ctx);
          const startMs = Date.now();
          const snapshots = await this.snapshotProvider.getAllSnapshots(ctx);
          const mcpDir = (0, import_node_path53.join)(this.projectDir, MCPS_SUBDIR);
          const mcpDescriptors = snapshots.filter(s3 => s3.tools.length > 0 || s3.resources.length > 0 || s3.prompts.length > 0 || s3.instructions !== void 0 || this.shouldExposeVirtualMcpAuthToolForStatus(s3.serverIdentifier, s3.status) || s3.status === "needsAuth" || s3.status === "error").map(snapshot => {
            const sanitizedId = sanitizeServerName(snapshot.serverIdentifier);
            const folderPath = (0, import_node_path53.join)(mcpDir, sanitizedId);
            const tools = snapshot.tools.map(tool => {
              const safeToolName = sanitizeFileName(tool.name);
              return new McpToolDescriptor({
                toolName: tool.name,
                definitionPath: (0, import_node_path53.join)(folderPath, MCP_TOOLS_SUBDIR, `${safeToolName}.json`),
                ...toolAnnotationsJsonField(tool.annotations)
              });
            });
            if (this.shouldExposeVirtualMcpAuthToolForStatus(snapshot.serverIdentifier, snapshot.status) && !snapshot.tools.some(t => t.name === MCP_AUTH_TOOL_NAME2)) {
              const safeToolName = sanitizeFileName(MCP_AUTH_TOOL_NAME2);
              tools.push(new McpToolDescriptor({
                toolName: MCP_AUTH_TOOL_NAME2,
                definitionPath: (0, import_node_path53.join)(folderPath, MCP_TOOLS_SUBDIR, `${safeToolName}.json`)
              }));
            }
            return new McpDescriptor({
              serverIdentifier: snapshot.serverIdentifier,
              serverName: snapshot.serverName,
              plugin: snapshot.plugin,
              marketplace: snapshot.marketplace,
              pluginDbId: snapshot.pluginId,
              marketplaceId: snapshot.marketplaceId,
              folderPath,
              serverUseInstructions: snapshot.instructions,
              tools
            });
          });
          const totalToolCount = mcpDescriptors.reduce((sum, d) => sum + d.tools.length, 0);
          logger46.info(logCtx, `buildOptionsFromSnapshots completed in ${Date.now() - startMs}ms: ${snapshots.length} snapshots, ${mcpDescriptors.length} descriptors, ${totalToolCount} tools`);
          this.checkDescriptorsVsFilesystem(ctx, mcpDescriptors, "snapshot");
          return new McpFileSystemOptions({
            enabled: true,
            workspaceProjectDir: this.projectDir,
            mcpDescriptors
          });
        } catch (e_6) {
          env_6.error = e_6;
          env_6.hasError = true;
        } finally {
          __disposeResources36(env_6);
        }
      }
      async waitForPendingWrites() {
        if (this.debounceTimer !== void 0) {
          await new Promise(resolve31 => {
            const checkTimer = () => {
              if (this.debounceTimer === void 0) {
                resolve31();
              } else {
                setTimeout(checkTimer, 10);
              }
            };
            checkTimer();
          });
        }
        if (this.writePromise) {
          try {
            await this.writePromise;
          } catch {}
        }
      }
      getCachedServerData() {
        return this.cachedServerData;
      }
      checkDescriptorsVsFilesystem(ctx, descriptors, source) {
        const logCtx = this.getLogContext(ctx);
        const now2 = Date.now();
        if (now2 - this.lastDivergenceCheckMs < _McpFileSystemWriter.DIVERGENCE_CHECK_COOLDOWN_MS) {
          return;
        }
        this.lastDivergenceCheckMs = now2;
        void this._checkDescriptorsVsFilesystemAsync(ctx, descriptors, source).catch(err => {
          logger46.warn(logCtx, "Divergence check failed", err);
        });
      }
      async _checkDescriptorsVsFilesystemAsync(ctx, descriptors, source) {
        const logCtx = this.getLogContext(ctx);
        const mcpsPath = (0, import_node_path53.join)(this.projectDir, MCPS_SUBDIR);
        const expectedServerIds = new Set();
        const expectedToolCounts = new Map();
        for (const descriptor of descriptors) {
          const sanitizedId = sanitizeServerName(descriptor.serverIdentifier);
          expectedServerIds.add(sanitizedId);
          expectedToolCounts.set(sanitizedId, descriptor.tools.length);
        }
        let actualDirs = [];
        try {
          actualDirs = await (0, import_promises30.readdir)(mcpsPath);
          actualDirs = actualDirs.filter(d => !d.endsWith(STAGING_SUFFIX) && !d.endsWith(PREV_SUFFIX));
        } catch (err) {
          if (err?.code !== "ENOENT") {
            throw err;
          }
        }
        const actualServerIds = new Set(actualDirs);
        let synced = true;
        let serversMissing = 0;
        let serversStale = 0;
        let toolMismatches = 0;
        const serversBucket = configuredServersBucket(expectedServerIds.size);
        for (const expected of expectedServerIds) {
          if (!actualServerIds.has(expected)) {
            synced = false;
            serversMissing++;
            mcpFilesystemDivergence.increment(ctx, 1, this.getMetricTags({
              divergence_type: "server_missing",
              mcp_source: source,
              configured_servers: serversBucket
            }));
            logger46.warn(logCtx, "Divergence detected: server missing from filesystem", {
              mcpFileSystemMeta: {
                divergenceType: "server_missing",
                serverId: expected,
                source,
                configuredServers: expectedServerIds.size,
                configuredServersBucket: serversBucket
              }
            }, {
              includeStructuredLogs: true
            });
          }
        }
        for (const actual of actualServerIds) {
          if (!expectedServerIds.has(actual)) {
            synced = false;
            serversStale++;
            mcpFilesystemDivergence.increment(ctx, 1, this.getMetricTags({
              divergence_type: "server_stale",
              mcp_source: source,
              configured_servers: serversBucket
            }));
          }
        }
        for (const serverId of expectedServerIds) {
          if (!actualServerIds.has(serverId)) {
            continue;
          }
          const expectedCount = expectedToolCounts.get(serverId) ?? 0;
          const toolsPath = (0, import_node_path53.join)(mcpsPath, serverId, MCP_TOOLS_SUBDIR);
          let actualCount = 0;
          try {
            const files = await (0, import_promises30.readdir)(toolsPath);
            actualCount = files.filter(f2 => f2.endsWith(".json")).length;
          } catch {}
          if (actualCount !== expectedCount) {
            synced = false;
            toolMismatches++;
            mcpFilesystemDivergence.increment(ctx, 1, this.getMetricTags({
              divergence_type: "tool_count_mismatch",
              mcp_source: source,
              configured_servers: serversBucket
            }));
            logger46.warn(logCtx, "Divergence detected: tool count mismatch", {
              mcpFileSystemMeta: {
                divergenceType: "tool_count_mismatch",
                serverId,
                expected: expectedCount,
                actual: actualCount,
                source,
                configuredServers: expectedServerIds.size,
                configuredServersBucket: serversBucket
              }
            }, {
              includeStructuredLogs: true
            });
          }
        }
        mcpFilesystemSyncCheck.increment(ctx, 1, this.getMetricTags({
          synced: String(synced),
          mcp_source: source,
          configured_servers: serversBucket
        }));
        mcpFilesystemSyncExpectedServers.gauge(ctx, expectedServerIds.size, this.getMetricTags({
          mcp_source: source
        }));
        mcpFilesystemSyncActualServers.gauge(ctx, actualServerIds.size, this.getMetricTags({
          mcp_source: source
        }));
        mcpFilesystemSyncServersMissing.gauge(ctx, serversMissing, this.getMetricTags({
          mcp_source: source
        }));
        mcpFilesystemSyncToolMismatches.gauge(ctx, toolMismatches, this.getMetricTags({
          mcp_source: source
        }));
        logger46.info(logCtx, "MCP filesystem sync check", {
          mcpFileSystemMeta: {
            synced,
            expectedServers: expectedServerIds.size,
            actualServers: actualServerIds.size,
            serversMissing,
            serversStale,
            toolMismatches,
            source,
            configuredServers: expectedServerIds.size,
            configuredServersBucket: serversBucket
          }
        }, {
          includeStructuredLogs: true
        });
        if (!synced) {
          logger46.warn(logCtx, "MCP filesystem divergence summary", {
            mcpFileSystemMeta: {
              synced,
              expectedServers: expectedServerIds.size,
              actualServers: actualServerIds.size,
              serversMissing,
              serversStale,
              toolMismatches,
              source,
              configuredServers: expectedServerIds.size,
              configuredServersBucket: serversBucket
            }
          }, {
            includeStructuredLogs: true
          });
        }
      }
      dispose() {
        if (this.disposed) {
          return;
        }
        this.disposed = true;
        if (this.debounceTimer !== void 0) {
          clearTimeout(this.debounceTimer);
          this.debounceTimer = void 0;
        }
        if (this.leaseChangeDisposable) {
          this.leaseChangeDisposable.dispose();
          this.leaseChangeDisposable = void 0;
        }
        this.cachedServerData = void 0;
        this.cachedFingerprints.clear();
      }