async $unregisterMcpLeaseChangeListener() {
    this._mcpLeaseChangeListenerRefCount > 0 && this._mcpLeaseChangeListenerRefCount--, !(this._mcpLeaseChangeListenerRefCount > 0) && (this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseNotifyActive = !1, this._mcpLeaseNotifyFlushScheduled = !1, this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = void 0, this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds.clear(), this._mcpLeaseChangeListenerDisposable.clear());
  }
  async $getMcpLeaseResources(e, t) {
    return t.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_lease_resources", () => this._doGetMcpLeaseResources(), {
      serializableContext: e
    });
  }
  async _doGetMcpLeaseResources() {
    const e = this.mcpService.allServers(),
      t = this.mcpService.resourcesCache(),
      n = [];
    for (const i of e) {
      if (!this.mcpService.isServerEnabled(i)) continue;
      const r = t[i.identifier];
      if (!r) continue;
      const s = i.name;
      for (const o of r) n.push({
        uri: o.uri,
        name: o.name,
        description: o.description,
        mimeType: o.mimeType,
        serverIdentifier: i.identifier,
        serverName: s
      });
    }
    return n;
  }
  async $readMcpLeaseResource(e, t, n, i) {
    return i.isCancellationRequested ? {
      contents: []
    } : this._tracedAsyncIpc("main_thread.read_lease_resource", () => this._doReadMcpLeaseResource(e, t), {
      serializableContext: n,
      spanAttrs: {
        "mcp.ipc.server_identifier": e
      }
    });
  }
  async _doReadMcpLeaseResource(e, t) {
    try {
      const n = await this.mcpService.readResource(t, e);
      if (n && typeof n == "object" && "contents" in n) {
        const i = n;
        if (Array.isArray(i.contents)) return {
          contents: i.contents.map(r => {
            if (typeof r == "object" && r !== null) {
              const s = r;
              return {
                uri: s.uri,
                mimeType: s.mimeType,
                text: s.text,
                blob: s.blob
              };
            }
            return {};
          })
        };
      }
      return {
        contents: []
      };
    } catch (n) {
      return this.logService.error("[MainThreadCursor] Error reading MCP resource:", n), {
        contents: []
      };
    }
  }
  async $getMcpLeasePrompts(e, t) {
    return t.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_lease_prompts", () => this._doGetMcpLeasePrompts(), {
      serializableContext: e
    });
  }
  async _doGetMcpLeasePrompts() {
    const e = this.mcpService.allServers(),
      t = this.mcpService.promptsCache(),
      n = [];
    for (const i of e) {
      if (!this.mcpService.isServerEnabled(i)) continue;
      const r = t[i.identifier];
      if (!r) continue;
      const s = i.name;
      for (const o of r) n.push({
        name: o.name,
        description: o.description,
        serverIdentifier: i.identifier,
        serverName: s,
        arguments: this._extractPromptArguments(o.inputSchema)
      });
    }
    return n;
  }
  _extractPromptArguments(e) {
    if (!e || typeof e != "object") return;
    const t = e;
    if (!t.properties) return;
    const n = new Set(t.required ?? []);
    return Object.entries(t.properties).map(([i, r]) => ({
      name: i,
      description: r?.description,
      required: n.has(i)
    }));
  }
  async $getMcpLeasePrompt(e, t, n, i, r) {
    return r.isCancellationRequested ? {
      messages: []
    } : this._tracedAsyncIpc("main_thread.get_lease_prompt", () => this._doGetMcpLeasePrompt(e, t, n), {
      serializableContext: i,
      spanAttrs: {
        "mcp.ipc.server_identifier": e
      }
    });
  }
  async _doGetMcpLeasePrompt(e, t, n) {
    try {
      const i = await this.mcpService.getPromptForServer(e, t, n);
      if (i === void 0) return {
        messages: []
      };
      if (i && typeof i == "object" && "messages" in i) {
        const r = i;
        if (Array.isArray(r.messages)) return {
          messages: r.messages.map(s => {
            if (typeof s == "object" && s !== null) {
              const o = s,
                a = o.role === "assistant" ? "assistant" : o.role === "system" ? "system" : "user";
              let c = [];
              return typeof o.content == "string" ? c = [{
                type: "text",
                text: o.content
              }] : Array.isArray(o.content) && (c = o.content.map(l => {
                if (typeof l == "object" && l !== null) {
                  const u = l;
                  if (u.type === "image" && u.data !== void 0) return {
                    type: "image",
                    data: u.data,
                    mimeType: u.mimeType
                  };
                  if (u.text !== void 0) return {
                    type: "text",
                    text: u.text
                  };
                }
                return {
                  type: "text",
                  text: String(l)
                };
              })), {
                role: a,
                content: c
              };
            }
            return {
              role: "user",
              content: []
            };
          })
        };
      }
      return {
        messages: []
      };
    } catch (i) {
      return this.logService.error("[MainThreadCursor] Error getting MCP prompt:", i), {
        messages: []
      };
    }
  }