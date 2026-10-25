var NES = (e, t) => e === t ? !0 : !e || !t || typeof e != "object" || typeof t != "object" ? !1 : JSON.stringify(e) === JSON.stringify(t),
  OES = (e, t) => {
    if (!e) return t;
    const n = {};
    let i = !1;
    for (const r of new Set([...Object.keys(e), ...Object.keys(t)])) NES(e[r], t[r]) || (n[r] = t[r], i = !0);
    return i ? n : void 0;
  },
  FES = e => {
    if (!e) return !1;
    const t = e.toLowerCase();
    return t.startsWith("text/html") && t.includes("profile=mcp-app");
  },
  BES = e => {
    const t = atob(e),
      n = new Uint8Array(t.length);
    for (let i = 0; i < t.length; i++) n[i] = t.charCodeAt(i);
    return new TextDecoder().decode(n);
  },
  whm = e => {
    if (!e) return "";
    if (typeof e == "string") return e;
    if (Array.isArray(e)) return e.map(t => {
      if (!t || typeof t != "object") return "";
      const n = t;
      return n.type === "text" && n.text ? n.text : "";
    }).filter(Boolean).join(`

`);
    if (typeof e == "object") {
      const t = e;
      if (t.type === "text" && t.text) return t.text;
    }
    return "";
  },
  UES = (e, t) => {
    const n = e.trim();
    return t !== void 0 && n.length > 0 ? JSON.stringify({
      text: n,
      structuredContent: t
    }, null, 2) : t !== void 0 ? JSON.stringify(t, null, 2) : n;
  },
  $ES = (e, t) => {
    try {
      const n = e ? JSON.parse(e) : void 0,
        i = n?.root?.children;
      if (!Array.isArray(i)) throw new Error("invalid rich text");
      for (const r of i) if (!(r?.type !== "paragraph" || !Array.isArray(r.children))) {
        for (const s of r.children) if (s?.type === "mention" && s.typeaheadType === yhm && s.mentionName === t.mentionName) return s.mentionName = t.mentionName, s.typeaheadType = t.typeaheadType, s.storedKey = t.storedKey, s.uuid = t.uuid, s.text = t.text, s.metadata = t.metadata, JSON.stringify(n);
      }
    } catch {}
    return ETe(e, [t]);
  },
  Lat = e => (e?.join(" ") || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"),
  HES = (e, t) => {
    const n = e.match(/<head[^>]*>/i);
    if (n) {
      const r = n.index + n[0].length;
      return e.slice(0, r) + `
` + t + e.slice(r);
    }
    const i = e.match(/<html[^>]*>/i);
    if (i) {
      const r = i.index + i[0].length;
      return e.slice(0, r) + `
<head>` + t + "</head>" + e.slice(r);
    }
    return `<!DOCTYPE html><html><head>${t}</head><body>${e}</body></html>`;
  },
  WES = (e, t) => {
    const i = `<meta http-equiv="Content-Security-Policy" content="${`
		default-src 'none';
		script-src 'self' 'unsafe-inline' ${Lat(t?.resourceDomains)};
		style-src 'self' 'unsafe-inline' ${Lat(t?.resourceDomains)};
		connect-src 'self' ${Lat(t?.connectDomains)};
		img-src 'self' data: ${Lat(t?.resourceDomains)};
		font-src 'self' ${Lat(t?.resourceDomains)};
		media-src 'self' data: ${Lat(t?.resourceDomains)};
		frame-src ${Lat(t?.frameDomains) || "'none'"};
		object-src 'none';
		base-uri ${Lat(t?.baseUriDomains) || "'self'"};
	`}">`;
    return HES(e, i + `
		<script>(() => {
			const api = acquireVsCodeApi();
			const setMessageSource = (obj, src) => new Proxy(obj, {
				get: (target, prop) => {
					if (prop === 'source') return src;
					return target[prop];
				}
			});

			const wrappedFns = new WeakMap();

			let patchedPostMessage = (message, transfer) => api.postMessage(message, transfer);
			const wrap = target => new Proxy(target, {
				set: (obj, prop, value) => {
					if (prop === 'postMessage') {
						patchedPostMessage = (message, transfer) => value.call(target, message, transfer);
					} else {
						obj[prop] = value;
					}
					return true;
				},
				get: (obj, prop) => {
					if (prop === 'postMessage') return patchedPostMessage;
					return obj[prop];
				},
			});

			const originalAddEventListener = window.addEventListener.bind(window);
			window.addEventListener = (type, listener, options) => {
				if (type === 'message') {
					const originalListener = listener;
					const wrappedListener = (event) => {
						if (event.origin === document.location.origin && event.source !== window) {
							event = setMessageSource(event, window.parent);
						}
						originalListener(event);
					};
					wrappedFns.set(originalListener, wrappedListener);
					listener = wrappedListener;
				}
				return originalAddEventListener(type, listener, options);
			};

			const originalRemoveEventListener = window.removeEventListener.bind(window);
			window.removeEventListener = (type, listener, options) => {
				const wrappedListener = wrappedFns.get(listener) || listener;
				return originalRemoveEventListener(type, wrappedListener, options);
			};

			window.parent = wrap(window.parent || window);

			let lastMeasuredHeight = 0;
			let resizeRaf = 0;
			const measureContentHeight = () => {
				const body = document.body;
				const docEl = document.documentElement;
				const measured = Math.max(
					body?.scrollHeight || 0,
					body?.offsetHeight || 0,
					docEl?.scrollHeight || 0,
					docEl?.offsetHeight || 0
				);
				return Math.ceil(measured);
			};
			const postMeasuredSize = () => {
				resizeRaf = 0;
				const nextHeight = measureContentHeight();
				if (!nextHeight || nextHeight === lastMeasuredHeight) return;
				lastMeasuredHeight = nextHeight;
				api.postMessage({
					jsonrpc: '2.0',
					method: 'ui/notifications/size-changed',
					params: { height: nextHeight }
				});
			};
			const scheduleMeasuredSize = () => {
				if (resizeRaf) return;
				resizeRaf = requestAnimationFrame(postMeasuredSize);
			};

			const shouldBubbleScroll = (event) => {
				for (let node = event.target; node; node = node.parentNode) {
					if (!(node instanceof Element)) continue;
					if (node === document.documentElement || node === document.body) continue;
					const overflow = window.getComputedStyle(node).overflowY;
					if (overflow === 'hidden' || overflow === 'visible') continue;
					if (event.deltaY < 0 && node.scrollTop > 0) return false;
					if (event.deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight) {
						if (node.scrollHeight - node.scrollTop - node.clientHeight < 2) continue;
						return false;
					}
				}
				const docEl = document.documentElement;
				const scrollTop = window.scrollY || docEl.scrollTop || document.body.scrollTop || 0;
				const scrollHeight = Math.max(docEl.scrollHeight, document.body.scrollHeight);
				const clientHeight = docEl.clientHeight;
				const scrollableDistance = scrollHeight - clientHeight;
				if (scrollableDistance > 2) {
					if (event.deltaY < 0 && scrollTop > 0) return false;
					if (event.deltaY > 0 && scrollTop < scrollableDistance - 2) return false;
				}
				return true;
			};

			window.addEventListener('wheel', (event) => {
				if (event.defaultPrevented || !shouldBubbleScroll(event)) return;
				api.postMessage({
					jsonrpc: '2.0',
					method: 'ui/notifications/sandbox-wheel',
					params: {
						deltaMode: event.deltaMode,
						deltaX: event.deltaX,
						deltaY: event.deltaY,
						deltaZ: event.deltaZ,
					}
				});
			}, { passive: true });

			window.addEventListener('load', scheduleMeasuredSize);
			window.addEventListener('resize', scheduleMeasuredSize, { passive: true });

			const resizeObserver = new ResizeObserver(scheduleMeasuredSize);
			resizeObserver.observe(document.documentElement);
			if (document.body) {
				resizeObserver.observe(document.body);
			}

			const mutationObserver = new MutationObserver(scheduleMeasuredSize);
			mutationObserver.observe(document.documentElement, {
				childList: true,
				subtree: true,
				characterData: true,
				attributes: true,
			});

			scheduleMeasuredSize();
		})();</script>
	`);
  },
  GES = (e, t) => e ? e.name : t,
  jES = e => {
    const t = e?.meta?.ui?.visibility;
    return !t || t.length === 0 || t.includes("app");
  },
  VES = class {
    constructor(e, t) {
      this.services = e, this.options = t, this.disposed = !1, this.viewInitialized = !1, this.toolInputSent = !1, this.toolResultSent = !1, this.frameSize = {
        height: RES
      }, this.disposables = [], this.widthRaf = new on(), this.hostTheme = this.resolveHostTheme();
    }
    mount(e) {
      this.container = e;
      const t = Ii(e),
        n = khm.get(this.frameSizeCacheKey());
      n !== void 0 && (this.frameSize = {
        ...this.frameSize,
        height: n
      }, this.options.onHeightChange?.(n));
      const i = this.services.themeService.onDidColorThemeChange(() => {
        this.hostTheme = this.resolveHostTheme(), this.sendHostContextChanged();
      });
      if (this.disposables.push(() => i.dispose()), typeof t.ResizeObserver == "function") {
        const r = new t.ResizeObserver(() => {
          this.widthRaf.value || (this.widthRaf.value = BF(() => {
            if (this.widthRaf.clear(), !this.container) return;
            const s = Math.round(this.container.getBoundingClientRect().width);
            s <= 0 || s === this.frameSize.width || (this.frameSize = {
              ...this.frameSize,
              width: s
            }, this.sendHostContextChanged());
          }, void 0, t));
        });
        r.observe(e), this.disposables.push(() => {
          this.widthRaf.dispose(), r.disconnect();
        });
      }
      this.fetchResource();
    }
    dispose() {
      if (!this.disposed) {
        this.disposed = !0, this.readResourceAbort?.abort();
        for (const e of this.disposables.splice(0)) try {
          e();
        } catch {}
        this.teardownWebview(), this.container = void 0;
      }
    }
    resolveHostTheme() {
      return mee(this.services.themeService.getColorTheme().type) ? "dark" : "light";
    }
    frameSizeCacheKey() {
      return `${this.options.composerId}:${this.options.toolCallId ?? `${this.options.serverIdentifier}:${this.options.resourceUri}`}`;
    }
    async fetchResource() {
      const e = this.options.resourceUri;
      if (!e) {
        this.options.onError?.("Missing UI resource URI");
        return;
      }
      const t = new AbortController();
      this.readResourceAbort = t;
      try {
        const n = await this.services.mcpService.readResource(e, this.options.serverIdentifier);
        if (t.signal.aborted || this.disposed) return;
        if (n.error) {
          this.options.onError?.(n.error);
          return;
        }
        const i = n.contents?.[0];
        if (!i) {
          this.options.onError?.("No UI resource content available");
          return;
        }
        if (!FES(i.mimeType)) {
          this.options.onError?.("Unsupported UI resource type");
          return;
        }
        const r = i.text ?? (i.blob ? BES(i.blob) : "");
        if (!r) {
          this.options.onError?.("Empty UI resource content");
          return;
        }
        this.resourceMeta = i._meta?.ui, this.resourceHtml = r, this.options.onPrefersBorderChange?.(this.resourceMeta?.prefersBorder ?? !0), this.options.onError?.(void 0), this.mountWebview();
      } catch (n) {
        if (t.signal.aborted || this.disposed) return;
        this.options.onError?.(n instanceof Error ? n.message : "Failed to load UI resource");
      }
    }
    mountWebview() {
      const e = this.container,
        t = this.resourceHtml;
      if (!e || !t || this.webview || this.disposed) return;
      const n = this.services.webviewService.createWebviewElement({
        title: "MCP App",
        providedViewType: "mcpApp",
        options: {
          disableServiceWorker: !0
        },
        contentOptions: {
          allowScripts: !0,
          allowForms: !0,
          allowMultipleAPIAcquire: !0
        },
        extension: void 0
      });
      this.webview = n, n.mountTo(e, Ii(e)), n.setHtml(WES(t, this.resourceMeta?.csp));
      const i = n.onMessage(r => {
        const s = r.message;
        !s || typeof s != "object" || s.jsonrpc !== "2.0" || "method" in s && this.handleMessage(s);
      });
      this.disposables.push(() => i.dispose());
    }
    teardownWebview() {
      const e = this.webview;
      e && (this.viewInitialized && e.postMessage({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "ui/resource-teardown",
        params: {
          reason: "host-disposed"
        }
      }), e.dispose(), this.webview = void 0, this.viewInitialized = !1, this.toolInputSent = !1, this.toolResultSent = !1, this.lastSentHostContext = void 0);
    }
    hostContext() {
      const e = this.frameSize.width,
        t = typeof e == "number" && e > 0 ? Math.round(e) : void 0,
        n = this.options.tool;
      return {
        toolInfo: this.options.toolCallId && n ? {
          id: this.options.toolCallId,
          tool: n
        } : void 0,
        theme: this.hostTheme,
        displayMode: "inline",
        availableDisplayModes: ["inline"],
        containerDimensions: {
          ...(t ? {
            width: t
          } : {}),
          maxHeight: Shm
        },
        locale: navigator.language,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        platform: "desktop",
        userAgent: "cursor"
      };
    }
    sendToView(e) {
      this.webview?.postMessage(e);
    }
    sendResponse(e, t) {
      this.sendToView({
        jsonrpc: "2.0",
        id: e,
        result: t
      });
    }
    sendError(e, t) {
      this.sendToView({
        jsonrpc: "2.0",
        id: e,
        error: {
          code: -32e3,
          message: t
        }
      });
    }
    sendNotification(e, t) {
      this.sendToView({
        jsonrpc: "2.0",
        method: e,
        params: t
      });
    }
    sendToolInput() {
      this.toolInputSent || !this.options.toolArguments || (this.sendNotification("ui/notifications/tool-input", {
        arguments: this.options.toolArguments
      }), this.toolInputSent = !0);
    }
    sendToolResult() {
      if (this.toolResultSent || !this.options.toolResult) return;
      const {
        value: e,
        estimatedByteLength: t
      } = this.options.toolResult;
      this.services.metricsService.distribution({
        stat: "mcp_app.tool_result_bytes",
        value: t
      }), t >= AES ? this.services.logService.warn(`[MCP App] Tool result is ~${t} bytes; large webview postMessage payload near IPC danger zone`) : t >= xES && this.services.logService.warn(`[MCP App] Tool result is ~${t} bytes; large webview postMessage payload`), this.sendNotification("ui/notifications/tool-result", e), this.toolResultSent = !0;
    }
    sendHostContextChanged() {
      if (!this.viewInitialized) return;
      const e = this.hostContext(),
        t = OES(this.lastSentHostContext, e);
      t && (this.sendNotification(IES, t), this.lastSentHostContext = e);
    }
    resolveToolForRequest(e) {
      return (this.services.mcpService.toolsCache()[this.options.serverIdentifier] ?? []).find(n => n.name === e || n.originalName === e);
    }
    getMcpAttachmentServerName() {
      const e = this.services.mcpService.getServerDisplayName(this.options.serverIdentifier).trim();
      return e.replace(/^(?:(?:user|extension|project|plugin|dashboard)-)+/i, "") || e || this.options.serverIdentifier;
    }
    async ensureToolApprovedForAppCall(e) {
      const t = this.options.serverIdentifier,
        n = this.services.composerDecisionsService.getMcpToolApprovalForAppCall({
          toolName: e,
          serverIdentifier: t,
          composerId: this.options.composerId
        });
      if (n.approved || n.reason && n.reason !== "notInAllowlist") return n;
      const i = await this.services.dialogService.prompt({
        type: "question",
        message: `MCP App wants to call "${e}" on "${t}".`,
        buttons: [{
          label: "Approve this server",
          run: () => "server"
        }, {
          label: "Approve this tool",
          run: () => "tool"
        }],
        cancelButton: !0
      });
      if (!i.result) return {
        approved: !1,
        reason: "notInAllowlist"
      };
      if (i.result === "tool") return this.services.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", s => p2o(e, t, s ?? [])), {
        approved: !0
      };
      const r = d2o(t, Wx);
      return r !== null && this.services.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", s => {
        const o = s ?? [];
        return o.some(a => a.toLowerCase() === r.toLowerCase()) ? o : [...o, r];
      }), {
        approved: !0
      };
    }
    async handleToolsCall(e, t) {
      const n = typeof t?.name == "string" ? t.name : "";
      if (!n) {
        this.sendError(e, "Invalid tool name");
        return;
      }
      const i = this.resolveToolForRequest(n);
      if (!i) {
        this.sendError(e, `Tool not found: ${n}`);
        return;
      }
      if (!jES(i)) {
        this.sendError(e, `Tool not available to apps: ${n}`);
        return;
      }
      const r = await this.ensureToolApprovedForAppCall(i.name);
      if (!r.approved) {
        const s = r.reason;
        this.sendError(e, s && s !== "notInAllowlist" ? `Tool call blocked by policy: ${s}` : "Tool call requires approval");
        return;
      }
      try {
        const s = t?.arguments && typeof t.arguments == "object" ? t.arguments : {},
          o = GES(i, n),
          a = await this.services.mcpService.callTool(o, s, void 0, void 0, void 0, this.options.serverIdentifier);
        this.sendResponse(e, a);
      } catch (s) {
        this.sendError(e, s instanceof Error ? s.message : "Tool call failed");
      }
    }
    async handleResourceRead(e, t) {
      const n = typeof t?.uri == "string" ? t.uri : "";
      if (!n) {
        this.sendError(e, "Invalid resource URI");
        return;
      }
      try {
        const i = await this.services.mcpService.readResource(n, this.options.serverIdentifier);
        this.sendResponse(e, i);
      } catch (i) {
        this.sendError(e, i instanceof Error ? i.message : "Resource read failed");
      }
    }
    async handleOpenLink(e, t) {
      const n = typeof t?.url == "string" ? t.url : "";
      if (!n) {
        this.sendError(e, "Invalid URL");
        return;
      }
      try {
        const i = Ae.parse(n);
        if (!["http", "https"].includes(i.scheme)) {
          this.sendError(e, "Invalid URL");
          return;
        }
        await this.services.openerService.open(n, {
          openExternal: !0
        }), this.sendResponse(e, {});
      } catch (i) {
        this.sendError(e, i instanceof Error ? i.message : "Open link failed");
      }
    }
    async handleUiMessage(e, t) {
      const n = whm(t?.content);
      if (!n) {
        this.sendError(e, "Invalid message content");
        return;
      }
      try {
        const i = this.latestModelContextMention,
          r = i ? rVt({
            mentions: [i],
            format: "append",
            baseText: n
          }) : n;
        await this.services.composerChatService.submitChatMaybeAbortCurrent(this.options.composerId, n, {
          richText: r
        }), this.sendResponse(e, {});
      } catch (i) {
        this.sendError(e, i instanceof Error ? i.message : "Message send failed");
      }
    }
    handleUpdateModelContext(e, t) {
      const n = this.services.composerDataService.getHandleIfLoaded(this.options.composerId);
      if (!n) {
        this.sendError(e, "Composer not loaded");
        return;
      }
      const i = whm(t?.content) || (typeof t?.text == "string" ? t.text : "") || (typeof t?.context == "string" ? t.context : ""),
        r = !!t && Object.prototype.hasOwnProperty.call(t, "structuredContent"),
        s = r ? t?.structuredContent : void 0;
      if (!i.trim() && !r) {
        this.sendError(e, "Invalid model context");
        return;
      }
      const a = this.latestModelContextMention?.uuid ?? zn(),
        c = `${this.getMcpAttachmentServerName()} attachment`,
        l = UES(i, s),
        u = {
          display: c,
          mentionName: c,
          typeaheadType: yhm,
          storedKey: a,
          uuid: a,
          text: c,
          metadata: {
            hoverText: l
          }
        };
      this.latestModelContextMention = u;
      const h = $ES(n.data.richText, u);
      this.services.composerDataService.updateComposerData(n, {
        text: n.data.text,
        richText: h
      }), this.services.composerEventService.fireShouldForceText({
        composerId: this.options.composerId
      }), this.sendResponse(e, {
        target: "composer-input",
        attachmentUuid: a
      });
    }
    async handleMessage(e) {
      if (e.method === "ui/initialize" && "id" in e) {
        const t = this.hostContext();
        this.lastSentHostContext = t, this.sendResponse(e.id, {
          protocolVersion: EES,
          hostCapabilities: {
            openLinks: {},
            serverTools: {
              listChanged: !1
            },
            serverResources: {
              listChanged: !1
            },
            logging: {},
            sandbox: {
              permissions: this.resourceMeta?.permissions,
              csp: this.resourceMeta?.csp
            }
          },
          hostInfo: {
            name: this.services.productService.nameLong ?? "Cursor",
            version: this.services.productService.version ?? "unknown"
          },
          hostContext: t
        });
        return;
      }
      if (e.method === "ui/notifications/initialized") {
        this.viewInitialized = !0, this.sendToolInput(), this.sendToolResult(), this.sendHostContextChanged();
        return;
      }
      if (e.method === "ui/notifications/size-changed") {
        const t = typeof e.params?.width == "number" ? e.params.width : void 0,
          n = typeof e.params?.height == "number" ? e.params.height : void 0;
        this.frameSize = {
          width: t ?? this.frameSize.width,
          height: typeof n == "number" ? Math.min(n, Shm) : this.frameSize.height
        }, typeof this.frameSize.height == "number" && this.frameSize.height > 0 && (khm.set(this.frameSizeCacheKey(), this.frameSize.height), this.options.onHeightChange?.(this.frameSize.height));
        return;
      }
      if (e.method === "notifications/message") {
        const t = typeof e.params?.level == "string" ? e.params.level : "info",
          n = e.params?.data,
          i = typeof n == "string" ? n : JSON.stringify(n ?? {});
        t === "error" ? this.services.logService.error(`[MCP App] ${i}`) : t === "warn" ? this.services.logService.warn(`[MCP App] ${i}`) : this.services.logService.info(`[MCP App] ${i}`);
        return;
      }
      if (e.method === "ui/notifications/sandbox-wheel") {
        const t = e.params;
        this.container && this.container.dispatchEvent(new WheelEvent("wheel", {
          deltaX: typeof t?.deltaX == "number" ? t.deltaX : 0,
          deltaY: typeof t?.deltaY == "number" ? -t.deltaY : 0,
          deltaZ: typeof t?.deltaZ == "number" ? t.deltaZ : 0,
          deltaMode: typeof t?.deltaMode == "number" ? t.deltaMode : 0,
          bubbles: !0,
          cancelable: !0
        }));
        return;
      }
      if ("id" in e) switch (e.method) {
        case "tools/call":
          await this.handleToolsCall(e.id, e.params);
          return;
        case "resources/read":
          await this.handleResourceRead(e.id, e.params);
          return;
        case "ui/open-link":
          await this.handleOpenLink(e.id, e.params);
          return;
        case "ui/message":
          await this.handleUiMessage(e.id, e.params);
          return;
        case "ui/update-model-context":
          this.handleUpdateModelContext(e.id, e.params);
          return;
        case "ui/request-display-mode":
          this.sendResponse(e.id, {
            displayMode: "inline"
          });
          return;
        case "ping":
          this.sendResponse(e.id, {});
          return;
        default:
          this.sendError(e.id, `Unsupported method: ${e.method}`);
      }
    }
  };
import { jsx as ICr, jsxs as qES } from "./react-runtime/react/esm-jsx-runtime-production.js";
function zES(e) {
  if (!e) return {};
  let t;
  const n = e.params?.tools?.[0]?.parameters;
  if (n) try {
    const s = JSON.parse(n);
    s && typeof s == "object" && (t = s);
  } catch {
    t = void 0;
  }
  const i = e.result?.result,
    r = i ? DES(i) : void 0;
  return {
    toolCallId: e.toolCallId,
    toolArguments: t,
    toolResult: r
  };
}
function KES({
  services: e,
  resolution: t,
  composerId: n,
  toolMeta: i
}) {
  const r = TES(null),
    [s, o] = ECr(),
    [a, c] = ECr(),
    [l, u] = ECr(!0);
  _hm(() => {
    const p = r.current;
    if (!p) return;
    const g = new VES(e, {
      resourceUri: t.resourceUri,
      serverIdentifier: t.serverIdentifier,
      composerId: n,
      toolCallId: i.toolCallId,
      tool: t.tool,
      toolArguments: i.toolArguments,
      toolResult: i.toolResult,
      onHeightChange: c,
      onError: o,
      onPrefersBorderChange: u
    });
    return g.mount(p), () => g.dispose();
  }, [e, t, n, i]);
  const h = typeof a == "number" && a > 0 ? `${a}px` : "auto";
  return ICr(Qu.Root, {
    dataAttributes: {
      "data-mcp-app-card": !0,
      "data-mcp-app-prefers-border": l
    },
    outdent: !1,
    children: qES("div", {
      className: "mcp-app-view",
      children: [ICr("div", {
        className: "mcp-app-frame",
        ref: r,
        style: {
          height: h,
          width: "100%",
          display: s ? "none" : void 0
        }
      }), s !== void 0 ? ICr("div", {
        className: "mcp-app-view-error",
        children: s
      }) : null]
    })
  });
}
function YES({
  bubbleId: e,
  composerId: t,
  instantiationService: n,
  providerIdentifier: i,
  toolName: r
}) {
  const s = bhm(() => n.invokeFunction(l => ({
      mcpService: l.get($0),
      themeService: l.get(Gr),
      webviewService: l.get(Hae),
      productService: l.get(Ko),
      openerService: l.get(zs),
      composerChatService: l.get($R),
      composerDecisionsService: l.get(NTt),
      reactiveStorageService: l.get(Co),
      dialogService: l.get(Mc),
      composerDataService: l.get(Qs),
      composerEventService: l.get(Qy),
      logService: l.get(Gn),
      metricsService: l.get(yp)
    })), [n]),
    o = bhm(() => {
      const l = s.composerDataService.getHandleIfLoaded(t);
      if (!l) return {};
      const u = s.composerDataService.getComposerBubble(l, e)?.toolFormerData;
      return u?.tool !== ct.MCP ? {} : zES(u);
    }, [s, t, e]),
    [a, c] = ECr();
  return _hm(() => {
    const l = s.mcpService,
      u = () => {
        const p = l.toolsCache(),
          g = LES(i, Object.keys(p), l.allServers()),
          f = (p[g] ?? []).find(b => b.name === r || b.originalName === r),
          v = PES(f);
        !v || !f || c(b => b && b.serverIdentifier === g && b.resourceUri === v && b.tool === f ? b : {
          serverIdentifier: g,
          resourceUri: v,
          tool: f
        });
      };
    u();
    const h = new We();
    return h.add(l.onDidChangeMcpSnapshots(() => u())), h.add(l.onDidChangeServerStatus(() => u())), h.add(l.onDidInitialize(() => u())), () => h.dispose();
  }, [s, i, r]), a ? ICr(KES, {
    composerId: t,
    resolution: a,
    services: s,
    toolMeta: o
  }, `${a.serverIdentifier}:${a.resourceUri}`) : null;
}
I(), mi(), uu(), tr(), lo(), Na();
import { useMemo as Chm } from "./react-runtime/react/esm-index-production.js";
I(), tr(), FRo(), I();
var Zda = "editorWindow";
function xCr(e) {
  return `${e.scopeId}:${e.serverIdentifier}`;
}
var Qda = {
    isConnecting: !1,
    authUrlOpened: !1,
    isExchangingToken: !1
  },
  XES = class {
    constructor() {
      this.activeFlowsByConnectStateKey = new Map(), this.listenersByConnectStateKey = new Map(), this.anyChangeListeners = new Set(), this.nextRun = 0;
    }
    getState(e) {
      return this.activeFlowsByConnectStateKey.get(e)?.state ?? Qda;
    }
    isActive(e) {
      return this.activeFlowsByConnectStateKey.has(e);
    }
    subscribeToAnyChange(e) {
      return this.anyChangeListeners.add(e), () => {
        this.anyChangeListeners.delete(e);
      };
    }
    subscribe(e, t) {
      let n = this.listenersByConnectStateKey.get(e);
      return n || (n = new Set(), this.listenersByConnectStateKey.set(e, n)), n.add(t), t(this.getState(e)), () => {
        n.delete(t), n.size === 0 && this.listenersByConnectStateKey.delete(e);
      };
    }
    start(e) {
      this.activeFlowsByConnectStateKey.get(e.connectStateKey)?.abortController.abort();
      const n = this.nextRun + 1;
      return this.nextRun = n, this.activeFlowsByConnectStateKey.set(e.connectStateKey, {
        run: n,
        abortController: e.abortController,
        state: {
          isConnecting: !0,
          authUrlOpened: !1,
          isExchangingToken: !1
        }
      }), this.notifyListeners(e.connectStateKey, this.getState(e.connectStateKey)), n;
    }
    setState(e, t, n) {
      const i = this.activeFlowsByConnectStateKey.get(e);
      !i || i.run !== t || (i.state = n, this.notifyListeners(e, n));
    }
    finish(e, t) {
      const n = this.activeFlowsByConnectStateKey.get(e);
      !n || n.run !== t || (this.activeFlowsByConnectStateKey.delete(e), this.notifyListeners(e, Qda));
    }
    cancel(e) {
      const t = this.activeFlowsByConnectStateKey.get(e);
      t?.abortController.abort(), t && this.activeFlowsByConnectStateKey.delete(e), this.notifyListeners(e, Qda);
    }
    cancelIfUnobserved(e) {
      return (this.listenersByConnectStateKey.get(e)?.size ?? 0) > 0 || !this.activeFlowsByConnectStateKey.has(e) ? !1 : (this.cancel(e), !0);
    }
    dispose() {
      for (const e of this.activeFlowsByConnectStateKey.values()) e.abortController.abort();
      this.activeFlowsByConnectStateKey.clear(), this.listenersByConnectStateKey.clear(), this.anyChangeListeners.clear();
    }
    notifyAnyChangeListeners() {
      for (const e of this.anyChangeListeners) e();
    }
    notifyListeners(e, t) {
      const n = this.listenersByConnectStateKey.get(e);
      if (n) for (const i of n) i(t);
      this.notifyAnyChangeListeners();
    }
  };
function Thm(e, t) {
  return e.allServers().find(i => i.identifier === t || i.name === t)?.name ?? t;
}
function Ehm(e, t, n) {
  if (n.success || n.failureKind === "cancelled") return;
  const i = Thm(e.mcpService, t),
    r = n.error ? `: ${n.error}` : "";
  e.notificationService.notify({
    severity: n.failureKind === "authTimeout" ? _i.Warning : _i.Error,
    message: `Could not connect to MCP server "${i}"${r}`
  });
}
function ZES(e) {
  const {
      serverIdentifier: t,
      services: n,
      connectUiState: i,
      metricsSource: r,
      onError: s
    } = e,
    o = xCr({
      scopeId: e.scopeId ?? Zda,
      serverIdentifier: t
    }),
    a = new AbortController(),
    c = i.start({
      connectStateKey: o,
      abortController: a
    });
  ORo({
    serverIdentifier: t,
    mcpService: n.mcpService,
    openerService: n.openerService,
    metricsService: n.metricsService,
    analyticsService: n.analyticsService,
    structuredLogService: n.structuredLogService,
    metricsSource: r,
    analyticsLocation: "settings",
    logSource: "settings_connect_button",
    abortSignal: a.signal,
    onStateUpdate: l => {
      switch (l.phase) {
        case "waitingForAuth":
          i.setState(o, c, {
            ...i.getState(o),
            authUrlOpened: !0
          });
          break;
        case "exchangingToken":
          i.setState(o, c, {
            ...i.getState(o),
            isExchangingToken: !0
          });
          break;
        case "connecting":
        case "connected":
        case "error":
        case "cancelled":
          break;
        default:
          {
            const u = l;
          }
      }
    }
  }).then(l => {
    Ehm(n, t, l);
  }).catch(l => {
    if (s) {
      s(l);
      return;
    }
    Ehm(n, t, {
      success: !1,
      error: l instanceof Error ? l.message : String(l),
      failureKind: "error"
    });
  }).finally(() => {
    i.finish(o, c);
  });
}
function QES(e) {
  const t = e.services.mcpService.statusCache()[e.serverIdentifier];
  t?.type !== "needsAuth" || !t.authorizationUrl || e.services.openerService.open(t.authorizationUrl, {
    openExternal: !0,
    skipValidation: !0
  }).then(void 0, n => {
    const i = Thm(e.services.mcpService, e.serverIdentifier);
    e.services.notificationService?.notify({
      severity: _i.Error,
      message: `Could not open the authorization page for MCP server "${i}": ${n instanceof Error ? n.message : String(n)}`
    });
  });
}
function JES(e) {
  const t = xCr({
    scopeId: e.scopeId ?? Zda,
    serverIdentifier: e.serverIdentifier
  });
  e.connectUiState.cancel(t), e.mcpService.cancelOAuthAuthorization(e.serverIdentifier);
}
async function eIS(e, t, n) {
  try {
    await e.logoutServer(t);
  } catch (i) {
    n?.onError?.(i);
  }
}
function Ihm(e, t) {
  return e.isServerEnabledByUser(t) ? e.isServerBlocked(t) ? e.isServerBlockRetryable(t) : e.isServerEnabled(t) : !1;
}
function xhm(e, t) {
  return e.shouldUseMcpProcessOutput(t) && Ihm(e, t);
}
async function tIS(e, t, n) {
  if (!Ihm(e, t)) {
    n?.onDisabled?.();
    return;
  }
  try {
    await e.reloadClient(t.identifier);
  } catch (i) {
    n?.onError?.(i);
  }
}
function Ahm(e, t, n, i) {
  const r = e.isToolDisabled(t, n, i?.annotations);
  if (r !== "disabledByAdmin") {
    if (r === "disabledByConfig") {
      i?.openConfigFile ? i.openConfigFile(t) : e.openConfigFile(t);
      return;
    }
    e.toggleToolDisabled(t, n, i?.annotations);
  }
}
NA(), k6n(), N_(), Ks(), I();
var Rhm = 3e4;
h9(), rl(), M7h(), I(), uu(), RMo();
function nIS(e) {
  if (e.result) return e.result.success ? "success" : sA_(e.result.message) ? "prompted" : /^(Rejected|Skipped): /.test(e.result.message) ? "rejected" : "error";
  switch (e.outcomeResultCase) {
    case void 0:
    case "success":
    case "rejected":
      return e.outcomeResultCase;
    default:
      return "error";
  }
}
function iIS(e) {
  return e.cloudAnswer !== void 0 ? e.cloudAnswer === "connected" ? "authenticated" : "skipped" : e.userDecision === "rejected" ? "skipped" : e.userDecision === "accepted" ? e.resultKind === "error" || e.status === "error" ? "failed" : e.resultKind === "rejected" || e.status === "cancelled" ? "skipped" : e.resultKind === "success" ? "authenticated" : e.status === "loading" ? "authenticating" : "authenticated" : e.resultKind === "prompted" ? "pending" : e.resultKind === "success" ? "authenticated" : e.resultKind === "error" ? "failed" : e.resultKind === "rejected" ? "skipped" : e.hasPendingDecision || e.status === "loading" ? "pending" : e.hasCapability ? "skipped" : "pending";
}
function rIS(e) {
  return !e.blocking && (e.state === "authenticating" || e.state === "pending" && e.timeoutStartedAtMs !== void 0);
}
function sIS(e) {
  return e.data?.toolCallId !== void 0 && e.decision?.clientSideTool === ct.MCP_AUTH && e.decision.toolCallId === e.data.toolCallId;
}
function oIS(e) {
  return e.toolCallId !== void 0 && (e.state === "pending" || e.state === "authenticating");
}
function aIS(e) {
  if (e.state === "pending") return e.data?.additionalData?.signInFailure?.trim() || void 0;
}
function cIS(e) {
  return e?.error?.clientVisibleErrorMessage?.trim() || "An error occurred.";
}
import { jsx as Mhm } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Jda(e, t, n) {
  const i = e.getComposerBubble(t, n)?.toolFormerData;
  return i?.tool === ct.MCP_AUTH ? i : void 0;
}
function eha(e, t, n, i) {
  const r = e.getToolFormer(t)?.pendingDecisions().pendingDecisions[n];
  return sIS({
    data: i,
    decision: r
  }) ? r : void 0;
}