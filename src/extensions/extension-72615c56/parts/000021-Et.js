function Et(t, e, n, r = Math.random) {
    const o = e * 2 ** t,
      s = Math.min(o, n);
    return r() * s;
  }
  const kt = new Set(["retry", "recovery_backfill", "watchdog_backfill"]);
  function St(t, e, n = "distribution", r) {
    try {
      const s = ["mcp_version:snapshots", "serverIdentifier:cursor-ide-browser", ...(r ?? [])];
      "distribution" === n ? o.cursor.metricsDistribution({
        stat: t,
        value: e,
        tags: s
      }) : o.cursor.metricsIncrement({
        stat: t,
        value: e,
        tags: s
      });
    } catch {}
  }
  function Rt(t) {
    if (null == t) return "null";
    if ("string" == typeof t || "number" == typeof t || "boolean" == typeof t) return JSON.stringify(t);
    if (Array.isArray(t)) return `[${t.map(Rt).join(",")}]`;
    if ("object" == typeof t) {
      const e = t;
      return `{${Object.keys(e).sort().map(t => `${JSON.stringify(t)}:${Rt(e[t])}`).join(",")}}`;
    }
    return "null";
  }
  function Ct(t) {
    try {
      return JSON.parse(t);
    } catch {
      return {};
    }
  }
  function Tt(t) {
    const e = Ct(t);
    if (!e || "object" != typeof e) return [];
    const n = e,
      r = new Set(n.required ?? []);
    return Object.keys(n.properties ?? {}).sort().map(t => ({
      name: t,
      description: n.properties?.[t]?.description,
      required: r.has(t)
    }));
  }
  class It {
    constructor(t) {
      this.snapshotRevision = 0, this.isDisposed = !1, this.refreshDirty = !1, this.retryAttempt = 0, this.recoveryAttempt = 0, this.getProvider = t.getProvider, this.pushSnapshots = t.pushSnapshots ?? (t => o.cursor.pushMcpSnapshots(t)), this.retryBaseDelayMs = t.retryBaseDelayMs ?? 1e3, this.retryMaxDelayMs = t.retryMaxDelayMs ?? 3e4, this.maxRetryAttempts = t.maxRetryAttempts ?? 5, this.recoveryBaseDelayMs = t.recoveryBaseDelayMs ?? 3e4, this.recoveryMaxDelayMs = t.recoveryMaxDelayMs ?? 12e4, this.snapshotEpoch = Date.now();
    }
    requestPush(t) {
      if (!this.isDisposed) return this.inFlightPush ? (this.refreshDirty = !0, void (this.refreshDirtyReason = t)) : void (this.inFlightPush = this.flush(t).finally(() => {
        if (this.inFlightPush = void 0, this.isDisposed || !this.refreshDirty) return;
        const t = this.refreshDirtyReason;
        this.refreshDirty = !1, this.refreshDirtyReason = void 0, t && this.requestPush(t);
      }));
    }
    async flush(t) {
      if (this.isDisposed) return;
      const e = Date.now();
      try {
        const n = this.getProvider();
        if (!n) return;
        const r = this.snapshotRevision + 1,
          o = await n.listOfferings();
        if (this.isDisposed) return;
        const s = function (t, e, n, r) {
            return {
              serverIdentifier: t.id,
              serverName: t.id,
              snapshotEpoch: n,
              snapshotRevision: r,
              status: "connected",
              tools: e.tools.map(t => ({
                name: t.name,
                description: t.description,
                inputSchema: Ct(t.parameters),
                outputSchema: t.outputSchema ? Ct(t.outputSchema) : void 0
              })),
              resources: e.resources?.map(t => ({
                uri: t.uri,
                name: t.name,
                description: t.description,
                mimeType: t.mimeType
              })) ?? [],
              prompts: e.prompts.map(t => ({
                name: t.name,
                description: t.description,
                arguments: Tt(t.parameters)
              })),
              instructions: t.instructions
            };
          }(n, o, this.snapshotEpoch, r),
          i = function (t) {
            return Rt({
              serverIdentifier: t.serverIdentifier,
              serverName: t.serverName,
              status: t.status,
              statusDetail: t.statusDetail,
              tools: t.tools.map(t => ({
                name: t.name,
                description: t.description,
                inputSchema: t.inputSchema,
                outputSchema: t.outputSchema
              })).sort((t, e) => t.name.localeCompare(e.name)),
              resources: t.resources.map(t => ({
                uri: t.uri,
                name: t.name,
                description: t.description,
                mimeType: t.mimeType
              })).sort((t, e) => t.uri.localeCompare(e.uri)),
              prompts: t.prompts.map(t => ({
                name: t.name,
                description: t.description,
                arguments: (t.arguments ?? []).map(t => ({
                  name: t.name,
                  description: t.description,
                  required: t.required
                })).sort((t, e) => t.name.localeCompare(e.name))
              })).sort((t, e) => t.name.localeCompare(e.name)),
              instructions: t.instructions
            });
          }(s),
          a = i === this.lastPushedFingerprint,
          l = a && function (t) {
            return kt.has(t);
          }(t);
        if (a && !l) return void St("mcp.snapshot.browser_provider_push_duration_ms", Date.now() - e, "distribution", [`reason:${t}`, "outcome:noop", "unchanged:true"]);
        l && St("mcp.snapshot.browser_provider_push_forced_unchanged_delivery_count", 1, "increment", [`reason:${t}`]), this.pushSnapshots([s]), this.snapshotRevision = r, this.lastPushedFingerprint = i, this.clearRetryState(), this.clearRecoveryLoop("drained"), St("mcp.snapshot.browser_provider_push_duration_ms", Date.now() - e, "distribution", [`reason:${t}`, "outcome:success", "unchanged:" + (a ? "true" : "false")]);
      } catch (n) {
        St("mcp.snapshot.browser_provider_push_duration_ms", Date.now() - e, "distribution", [`reason:${t}`, "outcome:error"]), St("mcp.snapshot.browser_provider_push_error_count", 1, "increment", [`reason:${t}`]), i.debug(`Browser snapshot push failed (${t}): ${n instanceof Error ? n.message : String(n)}`), this.scheduleRetry(t);
      }
    }
    scheduleRetry(t) {
      if (this.isDisposed) return;
      if (this.retryAttempt += 1, this.retryAttempt > this.maxRetryAttempts) return St("mcp.snapshot.browser_provider_push_retry_exhausted_count", 1, "increment", [`reason:${t}`]), i.warn(`Browser snapshot push retries exhausted (${t}); entering recovery backfill loop`), this.clearRetryState(), void this.scheduleRecoveryLoop();
      this.retryTimer && clearTimeout(this.retryTimer);
      const e = Math.max(this.retryBaseDelayMs, Et(this.retryAttempt - 1, this.retryBaseDelayMs, this.retryMaxDelayMs));
      this.retryTimer = setTimeout(() => {
        this.retryTimer = void 0, this.requestPush("retry");
      }, e);
    }
    clearRetryState() {
      this.retryAttempt = 0, this.retryTimer && (clearTimeout(this.retryTimer), this.retryTimer = void 0);
    }
    scheduleRecoveryLoop() {
      if (this.isDisposed || this.recoveryTimer) return;
      const t = Math.max(this.recoveryBaseDelayMs, Et(this.recoveryAttempt, this.recoveryBaseDelayMs, this.recoveryMaxDelayMs));
      this.recoveryTimer = setTimeout(() => {
        this.recoveryTimer = void 0, this.isDisposed || (this.recoveryAttempt += 1, St("mcp.snapshot.browser_provider_push_recovery_backfill_count", 1, "increment", [`attempt:${this.recoveryAttempt}`]), this.requestPush("recovery_backfill"), this.scheduleRecoveryLoop());
      }, t);
    }
    clearRecoveryLoop(t) {
      this.recoveryTimer && (clearTimeout(this.recoveryTimer), this.recoveryTimer = void 0), this.recoveryAttempt = 0;
    }
    dispose() {
      this.isDisposed = !0, this.refreshDirty = !1, this.refreshDirtyReason = void 0, this.clearRetryState(), this.clearRecoveryLoop("disposed");
    }
  }
  async function At(t, e, n, r) {
    const s = r?.viewId ?? (await rt("string" == typeof e.viewId ? e.viewId : void 0)) ?? "unknown",
      i = r?.postSnapshotYaml ?? function (t) {
        return H.get(t);
      }(s),
      a = void 0 === r ? function (t) {
        return K.get(t);
      }(s) : void 0,
      l = {
        ...e
      };
    delete l.take_screenshot_afterwards, o.commands.executeCommand("cursor.internal.recordBrowserTelemEvent", {
      viewId: s,
      toolName: t,
      argsJson: JSON.stringify(l),
      success: n,
      snapshotYaml: i,
      url: r?.postUrl ?? a?.url,
      title: r?.postTitle ?? a?.title
    });
  }
  const Dt = "cursor.browserAutomation.requestSnapshotBackfill";
  class _t {
    constructor() {
      this.id = "cursor-ide-browser", this.cdpTurnTracker = new a(), this.featureGateName = void 0, this.instructions = 'The cursor-ide-browser MCP server provides a Cursor-owned browser tab plus a raw Chrome DevTools Protocol command tool.\n\nCORE WORKFLOW:\n1. Start by understanding the user\'s goal and what success looks like on the page.\n2. Use browser_tabs with action "list" to inspect open tabs and URLs before acting.\n3. Use browser_navigate to create or navigate the target tab. Omit the position parameter for background automation so focus is preserved.\n4. Use browser_lock before longer automation on an existing tab, then browser_lock with action "unlock" when finished.\n5. Use browser_snapshot for accessibility context and browser_take_screenshot for visual verification.\n6. Use browser_click, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, and browser_drag for page interactions.\n7. Use browser_highlight and browser_get_bounding_box for visual grounding and coordinate diagnostics.\n8. Use browser_cdp for page inspection, profiling, runtime evaluation, DOM/CSS queries, and performance data.\n\nAVOID RABBIT HOLES:\n1. Do not repeat the same failing action more than once without new evidence such as a fresh snapshot, a different ref, a changed page state, or a clear new hypothesis.\n2. IMPORTANT: If four attempts fail or progress stalls, stop acting and report what you observed, what blocked progress, and the most likely next step.\n3. Prefer gathering evidence over brute force. If the page is confusing, use browser_snapshot, browser_take_screenshot, or CDP inspection before trying more actions.\n4. If you encounter a blocker such as login, passkey/manual user interaction, permissions, captchas, destructive confirmations, missing data, or an unexpected state, stop and report it instead of improvising repeated actions.\n5. Do not get stuck in wait-action-wait loops. Every retry should be justified by something newly observed.\n\nCRITICAL - Lock/unlock workflow:\n1. browser_lock requires an existing browser tab - you CANNOT call browser_lock with action: "lock" before browser_navigate\n2. Correct order: browser_navigate -> browser_lock({ action: "lock" }) -> (interactions) -> browser_lock({ action: "unlock" })\n3. If a browser tab already exists (check with browser_tabs list), call browser_lock with action: "lock" FIRST before any interactions\n4. Only call browser_lock with action: "unlock" when completely done with ALL browser operations for this turn\n\nIMPORTANT - Waiting strategy:\nWhen waiting for page changes, prefer short CDP polling loops with Runtime.evaluate, DOM queries, Page lifecycle signals, or browser_snapshot checks rather than a single long wait.\n\nCDP USAGE:\n- Use browser_cdp with a DevTools Protocol method and params object, for example Runtime.evaluate, DOM.getDocument, CSS.getComputedStyleForNode, Profiler.start/stop, Performance.getMetrics, Log.enable, and Network.enable.\n- Do not use browser_cdp with CDP Input.* methods. They are denied because they are focus-sensitive in Electron webviews and can route input to Cursor UI instead of the browser page.\n- Use browser_click, browser_type, browser_fill, browser_select_option, browser_press_key, browser_scroll, and browser_drag for clicks, typing, filling inputs, selecting options, keyboard actions, scrolling, and drag-and-drop.\n- Use Runtime.evaluate for advanced DOM-scoped interactions that the dedicated browser tools do not cover.\n- For profiling, call Profiler.enable, Profiler.start, reproduce the behavior, then Profiler.stop. The profile is saved to a file and returned as a log_file; read that file only when you need to inspect details.\n- For JavaScript evaluation, prefer Runtime.evaluate with returnByValue when possible.\n- Device emulation you set with Emulation.setDeviceMetricsOverride, Emulation.setTouchEmulationEnabled, or Emulation.setUserAgentOverride (for example for a phone-sized screenshot) lasts only for the current turn: it is cleared when your turn ends, and the user can reset it from the browser tab at any time. Send Emulation.clearDeviceMetricsOverride yourself once you are done with it within a turn.\n- Some browser-wide or sensitive CDP methods are denied, especially cookie, storage, permission, download, target-management, filesystem-backed file-input commands, system-level commands, and CDP navigation/history navigation commands.\n- Large CDP responses are saved to files instead of being inlined. Prefer using the returned file path over immediately stuffing large payloads into context; read focused sections only when needed.\n\nVISION:\n- browser_take_screenshot attaches an image result that the model can inspect. CDP Page.captureScreenshot returns data inside JSON and should not replace browser_take_screenshot when visual verification is needed.\n\nNOTES:\n- browser_snapshot returns snapshot YAML and is the main source of truth for page structure.\n- Refs are opaque handles tied to the latest browser_snapshot for that tab.\n- Iframe content is not accessible - only elements outside iframes can be interacted with.\n- When you stop to report a blocker, include the current page, the target you were trying to reach, the blocker you observed, and the best next action. If the blocker requires manual user interaction, ask the user to take over at that point rather than assuming it in advance.\n', this.tools = [{
        name: "browser_navigate",
        description: "Navigate to a URL. By default reuses an existing tab; set newTab: true to open in a new tab.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            url: {
              type: "string",
              description: "The URL to navigate to"
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            position: {
              type: "string",
              enum: ["active", "side"],
              description: 'Only set when the user explicitly asks to reveal, show, focus, or open the browser visibly. Set to "active" for visible/revealed browser UI, or "side" if the user mentions "side", "beside", "side panel", or "side by side". Omit this parameter for background automation so focus is preserved.'
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after navigation completes. Defaults to false."
            },
            newTab: {
              type: "boolean",
              description: "When true, creates a new tab before navigating instead of reusing an existing tab. Defaults to false."
            }
          },
          required: ["url"]
        })
      }, {
        name: "browser_snapshot",
        description: "Capture accessibility snapshot of the current page, this is better than screenshot",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            interactive: {
              type: "boolean",
              description: "When true, only include interactive elements in the snapshot. Defaults to false."
            },
            maxDepth: {
              type: "number",
              description: "Maximum depth for snapshot output. Defaults to 20."
            },
            compact: {
              type: "boolean",
              description: "When true, outputs a more compact snapshot format. Defaults to false."
            },
            selector: {
              type: "string",
              description: "Optional CSS selector to scope the snapshot to a subtree."
            },
            includeDiff: {
              type: "boolean",
              description: "When true, include a diff vs the previous snapshot for this tab. Defaults to false."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after snapshot completes. Defaults to false."
            }
          },
          required: []
        })
      }, {
        name: "browser_click",
        description: "Click an element by ref from browser_snapshot. Use this instead of CDP Input.* methods.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Element ref from browser_snapshot."
            },
            element: {
              type: "string",
              description: "Human-readable description of the element."
            },
            offsetX: {
              type: "number",
              description: "Optional x offset from the element center."
            },
            offsetY: {
              type: "number",
              description: "Optional y offset from the element center."
            },
            doubleClick: {
              type: "boolean",
              description: "When true, double-click the element."
            },
            button: {
              type: "string",
              enum: ["left", "right", "middle"],
              description: "Mouse button. Defaults to left."
            },
            modifiers: {
              type: "array",
              items: {
                type: "string",
                enum: ["Control", "Shift", "Alt", "Meta", "ControlOrMeta"]
              },
              description: "Optional modifier keys."
            },
            holdDurationMs: {
              type: "number",
              description: "Optional mouse hold duration before release."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after the click completes. Defaults to false."
            }
          },
          required: ["ref"]
        })
      }, {
        name: "browser_mouse_click_xy",
        description: "Click at viewport coordinates. Prefer browser_click with refs when possible.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            x: {
              type: "number",
              description: "Viewport x coordinate."
            },
            y: {
              type: "number",
              description: "Viewport y coordinate."
            },
            button: {
              type: "string",
              enum: ["left", "right", "middle"],
              description: "Mouse button. Defaults to left."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after the click completes. Defaults to false."
            }
          },
          required: ["x", "y"]
        })
      }, {
        name: "browser_type",
        description: "Type text into an input, textarea, or contenteditable element by ref.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Element ref from browser_snapshot."
            },
            text: {
              type: "string",
              description: "Text to type."
            },
            element: {
              type: "string",
              description: "Human-readable description of the element."
            },
            clear: {
              type: "boolean",
              description: "When true, clear existing text first."
            },
            submit: {
              type: "boolean",
              description: "When true, press Enter after typing."
            },
            slowly: {
              type: "boolean",
              description: "When true, type character by character."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after typing completes. Defaults to false."
            }
          },
          required: ["ref", "text"]
        })
      }, {
        name: "browser_fill",
        description: "Set the value of an input, textarea, or contenteditable element by ref.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Element ref from browser_snapshot."
            },
            value: {
              type: "string",
              description: "Value to set."
            },
            element: {
              type: "string",
              description: "Human-readable description of the element."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after filling completes. Defaults to false."
            }
          },
          required: ["ref", "value"]
        })
      }, {
        name: "browser_select_option",
        description: "Select one or more options in a select element by ref.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Element ref from browser_snapshot."
            },
            values: {
              type: "array",
              items: {
                type: "string"
              },
              description: "Option values or labels to select."
            },
            element: {
              type: "string",
              description: "Human-readable description of the element."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after selection completes. Defaults to false."
            }
          },
          required: ["ref", "values"]
        })
      }, {
        name: "browser_press_key",
        description: "Press a key in the browser page using DOM keyboard events.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            key: {
              type: "string",
              description: "Key to press, for example Enter, Escape, Tab, ArrowDown, or a single character."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after the key press completes. Defaults to false."
            }
          },
          required: ["key"]
        })
      }, {
        name: "browser_scroll",
        description: "Scroll the page, a scrollable container, or an element into view. Use this instead of CDP Input.* wheel events.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Optional element ref from browser_snapshot."
            },
            direction: {
              type: "string",
              enum: ["up", "down", "left", "right"],
              description: "Scroll direction."
            },
            amount: {
              type: "number",
              description: "Scroll amount in pixels. Defaults to 300."
            },
            deltaX: {
              type: "number",
              description: "Explicit horizontal scroll delta."
            },
            deltaY: {
              type: "number",
              description: "Explicit vertical scroll delta."
            },
            scrollIntoView: {
              type: "boolean",
              description: "When true, scroll the ref into view."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after scrolling completes. Defaults to false."
            }
          },
          required: []
        })
      }, {
        name: "browser_drag",
        description: "Drag an element by ref to another ref or viewport coordinates.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            sourceRef: {
              type: "string",
              description: "Source element ref from browser_snapshot."
            },
            targetRef: {
              type: "string",
              description: "Optional target element ref from browser_snapshot."
            },
            targetX: {
              type: "number",
              description: "Optional target viewport x coordinate."
            },
            targetY: {
              type: "number",
              description: "Optional target viewport y coordinate."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after drag completes. Defaults to false."
            }
          },
          required: ["sourceRef"]
        })
      }, {
        name: "browser_get_bounding_box",
        description: "Get the viewport bounding box for an element ref.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Element ref from browser_snapshot."
            },
            element: {
              type: "string",
              description: "Human-readable description of the element."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            }
          },
          required: ["ref"]
        })
      }, {
        name: "browser_highlight",
        description: "Highlight an element by ref in the browser page for visual grounding.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            ref: {
              type: "string",
              description: "Element ref from browser_snapshot."
            },
            element: {
              type: "string",
              description: "Human-readable description of the element."
            },
            durationMs: {
              type: "number",
              description: "Highlight duration in milliseconds. Defaults to 2000."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            }
          },
          required: ["ref"]
        })
      }, {
        name: "browser_tabs",
        description: "List, create, close, or select a browser tab",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            action: {
              type: "string",
              enum: ["list", "new", "close", "select"],
              description: "Operation to perform"
            },
            index: {
              type: "number",
              description: 'Tab index. Required for "select". Optional for "close" (defaults to current tab).'
            },
            position: {
              type: "string",
              enum: ["active", "side"],
              description: 'Only set for action "new" when the user explicitly asks to reveal, show, focus, or open the browser visibly. Set to "active" for visible/revealed browser UI, or "side" if the user mentions "side", "beside", "side panel", or "side by side". Omit this parameter for background automation so focus is preserved.'
            }
          },
          required: ["action"]
        })
      }, {
        name: "browser_cdp",
        description: "Send a Chrome DevTools Protocol command to the target browser tab. Do not use CDP Input.* methods; use dedicated browser tools for clicks, text input, key presses, scrolling, and drag-and-drop. Browser-wide, storage, cookie, permission, download, target-management, and system-level commands are denied.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            method: {
              type: "string",
              description: "CDP method name, for example Runtime.evaluate, DOM.getDocument, Profiler.start, or Performance.getMetrics."
            },
            params: {
              type: "object",
              description: "CDP params object. Omit or pass {} when the command takes no params."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            },
            take_screenshot_afterwards: {
              type: "boolean",
              description: "When true, takes a screenshot after the CDP command completes. Defaults to false."
            }
          },
          required: ["method"]
        })
      }, {
        name: "browser_take_screenshot",
        description: "Take a screenshot of the current page. You can't perform actions based on the screenshot, use browser_snapshot for actions.",
        parameters: JSON.stringify({
          type: "object",
          properties: {
            type: {
              type: "string",
              description: "Image format for the screenshot. Default is png."
            },
            filename: {
              type: "string",
              description: "File name to save the screenshot to. Defaults to page-{timestamp}.{png|jpeg} if not specified."
            },
            element: {
              type: "string",
              description: "Description of the element, if taking a screenshot of an element"
            },
            ref: {
              type: "string",
              description: "CSS selector for the element, if taking a screenshot of an element"
            },
            fullPage: {
              type: "boolean",
              description: "When true, takes a screenshot of the full scrollable page, instead of the currently visible viewport. Cannot be used with element screenshots."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            }
          },
          required: []
        })
      }, {
        name: "browser_lock",
        description: 'Lock or unlock the browser to control whether the user can interact while you work. Set action to "lock" or "unlock". When locked, the user can still click "Take Control" to unlock if needed.',
        parameters: JSON.stringify({
          type: "object",
          properties: {
            action: {
              type: "string",
              enum: ["lock", "unlock"],
              description: "Whether to lock or unlock the browser for user interaction."
            },
            viewId: {
              type: "string",
              description: "Target browser tab ID. If omitted, uses the last interacted tab."
            }
          },
          required: ["action"]
        })
      }];
    }
    async initialize(t) {
      i.info("Browser Automation MCP Provider initialized with direct execution");
    }
    async listOfferings() {
      return {
        tools: [...this.tools],
        prompts: [],
        resources: []
      };
    }
    async callTool(t, e, n) {
      i.info(`Executing tool: ${t} with args: ${JSON.stringify(e)}`);
      let r,
        s = !0;
      try {
        const o = {
          ownerAgentId: n?.composerId
        };
        switch (t) {
          case "browser_navigate":
            {
              const t = e;
              r = await xt.navigate(t, o);
              break;
            }
          case "browser_snapshot":
            r = await xt.snapshot(e, o);
            break;
          case "browser_take_screenshot":
            r = await xt.takeScreenshot(e, o);
            break;
          case "browser_cdp":
            {
              r = await xt.cdp(e, o);
              const t = function (t) {
                  return t?.conversationId ?? t?.composerId;
                }(n),
                s = function (t) {
                  for (const e of t.content) if ("metadata" === e.type) return e.viewId;
                }(r);
              void 0 !== t && void 0 !== s && this.cdpTurnTracker.record(t, {
                viewId: s,
                ownerAgentId: o.ownerAgentId
              });
              break;
            }
          case "browser_click":
            r = await xt.click(e, o);
            break;
          case "browser_mouse_click_xy":
            r = await xt.mouseClickXY(e, o);
            break;
          case "browser_type":
            r = await xt.type(e, o);
            break;
          case "browser_fill":
            r = await xt.fill(e, o);
            break;
          case "browser_select_option":
            r = await xt.selectOption(e, o);
            break;
          case "browser_press_key":
            r = await xt.pressKey(e, o);
            break;
          case "browser_scroll":
            r = await xt.scroll(e, o);
            break;
          case "browser_drag":
            r = await xt.drag(e, o);
            break;
          case "browser_get_bounding_box":
            r = await xt.getBoundingBox(e, o);
            break;
          case "browser_highlight":
            r = await xt.highlight(e, o);
            break;
          case "browser_tabs":
            {
              const t = e;
              r = await xt.tabs(t, o);
              break;
            }
          case "browser_lock":
            r = await xt.lock(e, o);
            break;
          default:
            throw new Error(`Unknown tool: ${t}`);
        }
        return r;
      } catch (e) {
        throw s = !1, i.error(`Error executing tool ${t}:`, e), e;
      } finally {
        !function (t, e, n, r) {
          try {
            Promise.resolve(o.cursor.checkFeatureGate("browser_cpp_telemetry")).then(o => {
              if (o) return At(t, e, n, r);
            }).catch(() => {});
          } catch {}
        }(t, e, s, r?.browserTelemetry);
      }
    }
    async onTurnEnded(t) {
      for (const e of this.cdpTurnTracker.take(t.conversationId)) try {
        await o.commands.executeCommand("cursor.browserView.clearAgentDeviceEmulation", e.viewId, {
          ownerAgentId: e.ownerAgentId
        });
      } catch (t) {
        i.warn(`Failed to clear device emulation on ${e.viewId} at the end of a turn: ${String(t)}`);
      }
    }
    async dispose() {
      i.info("Browser Automation MCP Provider disposed");
    }
  }
  let $t, Pt;