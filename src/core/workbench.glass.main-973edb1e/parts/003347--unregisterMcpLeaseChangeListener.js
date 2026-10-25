async $unregisterMcpLeaseChangeListener() {
    this._mcpLeaseChangeListenerRefCount > 0 && this._mcpLeaseChangeListenerRefCount--, !(this._mcpLeaseChangeListenerRefCount > 0) && (this._mcpLeaseChangeListenerRefCount = 0, this._mcpLeaseNotifyActive = !1, this._mcpLeaseNotifyFlushScheduled = !1, this._pendingMcpLeaseFull = !1, this._pendingMcpLeaseServerIds.clear(), this._pendingMcpLeaseReason = void 0, this._pendingMcpSnapshotFull = !1, this._pendingMcpSnapshotIds.clear(), this._mcpLeaseChangeListenerDisposable.clear());
  }
  async $getMcpLeaseResources(t, e) {
    return e.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_lease_resources", () => this._doGetMcpLeaseResources(), {
      serializableContext: t
    });
  }
  async _doGetMcpLeaseResources() {
    const t = this.mcpService.allServers(),
      e = this.mcpService.resourcesCache(),
      n = [];
    for (const i of t) {
      if (!this.mcpService.isServerEnabled(i)) continue;
      const r = e[i.identifier];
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
  async $readMcpLeaseResource(t, e, n, i) {
    return i.isCancellationRequested ? {
      contents: []
    } : this._tracedAsyncIpc("main_thread.read_lease_resource", () => this._doReadMcpLeaseResource(t, e), {
      serializableContext: n,
      spanAttrs: {
        "mcp.ipc.server_identifier": t
      }
    });
  }
  async _doReadMcpLeaseResource(t, e) {
    try {
      const n = await this.mcpService.readResource(e, t);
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
  async $getMcpLeasePrompts(t, e) {
    return e.isCancellationRequested ? [] : this._tracedAsyncIpc("main_thread.get_lease_prompts", () => this._doGetMcpLeasePrompts(), {
      serializableContext: t
    });
  }
  async _doGetMcpLeasePrompts() {
    const t = this.mcpService.allServers(),
      e = this.mcpService.promptsCache(),
      n = [];
    for (const i of t) {
      if (!this.mcpService.isServerEnabled(i)) continue;
      const r = e[i.identifier];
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
  _extractPromptArguments(t) {
    if (!t || typeof t != "object") return;
    const e = t;
    if (!e.properties) return;
    const n = new Set(e.required ?? []);
    return Object.entries(e.properties).map(([i, r]) => ({
      name: i,
      description: r?.description,
      required: n.has(i)
    }));
  }
  async $getMcpLeasePrompt(t, e, n, i, r) {
    return r.isCancellationRequested ? {
      messages: []
    } : this._tracedAsyncIpc("main_thread.get_lease_prompt", () => this._doGetMcpLeasePrompt(t, e, n), {
      serializableContext: i,
      spanAttrs: {
        "mcp.ipc.server_identifier": t
      }
    });
  }
  async _doGetMcpLeasePrompt(t, e, n) {
    try {
      const i = await this.mcpService.getPromptForServer(t, e, n);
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
              let l = [];
              return typeof o.content == "string" ? l = [{
                type: "text",
                text: o.content
              }] : Array.isArray(o.content) && (l = o.content.map(c => {
                if (typeof c == "object" && c !== null) {
                  const u = c;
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
                  text: String(c)
                };
              })), {
                role: a,
                content: l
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