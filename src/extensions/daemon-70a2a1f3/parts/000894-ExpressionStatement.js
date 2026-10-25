ManagerMcpLease = class {
      constructor(manager) {
        this.manager = manager;
      }
      async getClients(_ctx) {
        return this.manager.getClients();
      }
      async getClient(_ctx, name17) {
        return this.manager.getClient(name17);
      }
      async getInstructions(ctx) {
        const env_12 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_12, createSpan(ctx.withName("ManagerMcpLease.getInstructions")), false);
          return await this.manager.getInstructions(span.ctx);
        } catch (e_12) {
          env_12.error = e_12;
          env_12.hasError = true;
        } finally {
          __disposeResources34(env_12);
        }
      }
      async getToolSet(ctx) {
        const env_13 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_13, createSpan(ctx.withName("ManagerMcpLease.getToolSet")), false);
          return await this.manager.getToolSet(span.ctx);
        } catch (e_13) {
          env_13.error = e_13;
          env_13.hasError = true;
        } finally {
          __disposeResources34(env_13);
        }
      }
      async getTools(ctx) {
        const env_14 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_14, createSpan(ctx.withName("ManagerMcpLease.getTools")), false);
          const toolSet = await this.getToolSet(span.ctx);
          return toolSet.getTools();
        } catch (e_14) {
          env_14.error = e_14;
          env_14.hasError = true;
        } finally {
          __disposeResources34(env_14);
        }
      }
      async getToolsForServers(ctx, serverIdentifiers) {
        const requestedServerIds = new Set(serverIdentifiers);
        const allTools = await this.getTools(ctx);
        return allTools.filter(tool => requestedServerIds.has(tool.clientKey));
      }
      onDidChange(listener) {
        const unsubscribe = this.manager.onDidChange(() => listener(void 0));
        return {
          dispose: unsubscribe
        };
      }
      async reconcileSelection(ctx, changes, loadClient) {
        for (const identifier2 of changes.removed) {
          const existing = this.manager.getClient(identifier2);
          this.manager.deleteClient(identifier2);
          try {
            await existing?.close?.();
          } catch {}
        }
        for (const identifier2 of changes.added) {
          if (this.manager.getClient(identifier2)) {
            continue;
          }
          const client = await loadClient(ctx, identifier2);
          this.manager.setClient(identifier2, client);
        }
      }
    };
    McpManager = class {
      constructor(clients, elicitationFactory) {
        this.clients = clients;
        this.elicitationFactory = elicitationFactory;
        this.changeListeners = new Set();
        this.warnedToolNameCollisions = new Set();
      }
      onDidChange(listener) {
        this.changeListeners.add(listener);
        return () => {
          this.changeListeners.delete(listener);
        };
      }
      fireDidChange() {
        for (const listener of this.changeListeners) {
          try {
            listener();
          } catch (e) {
            console.error("Error in McpManager change listener:", e);
          }
        }
      }
      getClients() {
        return this.clients;
      }
      getClient(name17) {
        return this.clients[name17];
      }
      setClient(name17, client) {
        this.clients[name17] = client;
        this.fireDidChange();
      }
      deleteClient(name17) {
        delete this.clients[name17];
        this.fireDidChange();
      }
      setListingDeadline(deadlineMs) {
        this.listingDeadlineAt = deadlineMs === void 0 ? void 0 : performance.now() + deadlineMs;
      }
      async closeAllClients() {
        const clients = Object.values(this.clients);
        await Promise.all(clients.map(async client => {
          try {
            await client.close?.();
          } catch {}
        }));
      }
      async getToolSet(ctx) {
        const env_15 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_15, createSpan(ctx.withName("McpManager.getToolSet")), false);
          const deadline = __addDisposableResource34(env_15, startListingDeadline(this.listingDeadlineAt), false);
          const clientTools = await asyncMapValues(Object.entries(this.clients), ([key, client]) => deadline.within(client.getTools(span.ctx)).then(tools2 => (tools2 ?? []).map(tool => ({
            ...tool,
            clientKey: key,
            clientName: client.serverName,
            client
          }))).catch(() => []), {
            max: deadline.concurrency
          });
          const tools = Array.from(clientTools.values()).flat();
          const toolsByKey = new Map();
          for (const tool of tools) {
            const key = `${tool.clientName}-${tool.name}`;
            const existing = toolsByKey.get(key);
            if (existing === void 0) {
              toolsByKey.set(key, [tool]);
            } else {
              existing.push(tool);
            }
          }
          const toolsMap = {};
          for (const [key, group] of toolsByKey) {
            const first = group[0];
            if (first === void 0) {
              continue;
            }
            const collides = group.some(candidate => candidate.clientName !== first.clientName || candidate.name !== first.name);
            if (collides) {
              if (!this.warnedToolNameCollisions.has(key)) {
                this.warnedToolNameCollisions.add(key);
                const listed = group.map(candidate => `${candidate.clientName}/${candidate.name}`).join(", ");
                console.warn("Colliding MCP tool name; exposing neither:", `${key} (${listed})`);
              }
              continue;
            }
            const lastClientKey = group[group.length - 1]?.clientKey;
            const copies = group.filter(candidate => candidate.clientKey === lastClientKey);
            const tool = copies[0] ?? first;
            if (copies.length > 1 && !this.warnedToolNameCollisions.has(key)) {
              this.warnedToolNameCollisions.add(key);
              console.warn("MCP server lists a tool name more than once; using the first:", `${tool.clientName}/${tool.name}`);
            }
            toolsMap[key] = {
              definition: {
                ...tool,
                clientKey: tool.clientKey,
                providerIdentifier: tool.clientName,
                toolName: tool.name
              },
              execute: async (args, toolCallId, elicitationFactory) => {
                const elicitationProvider = elicitationFactory?.createProvider(tool.clientName, tool.name, toolCallId);
                const result = await tool.client.callTool(span.ctx, tool.name, args, toolCallId, elicitationProvider);
                return result;
              }
            };
          }
          return new ExecutableMcpToolSet(toolsMap);
        } catch (e_15) {
          env_15.error = e_15;
          env_15.hasError = true;
        } finally {
          __disposeResources34(env_15);
        }
      }
      async getInstructions(ctx) {
        const env_16 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource34(env_16, createSpan(ctx.withName("McpManager.getInstructions")), false);
          const deadline = __addDisposableResource34(env_16, startListingDeadline(this.listingDeadlineAt), false);
          const instructionResults = await asyncMapValues(Object.entries(this.clients), ([_2, client]) => deadline.within(client.getInstructions(span.ctx)).then(instructions => {
            if (!instructions || instructions.trim().length === 0) {
              return null;
            }
            return new McpInstructions({
              serverName: client.serverName,
              instructions: instructions.trim()
            });
          }).catch(() => null), {
            max: deadline.concurrency
          });
          return Array.from(instructionResults.values()).filter(result => result !== null);
        } catch (e_16) {
          env_16.error = e_16;
          env_16.hasError = true;
        } finally {
          __disposeResources34(env_16);
        }
      }
    };