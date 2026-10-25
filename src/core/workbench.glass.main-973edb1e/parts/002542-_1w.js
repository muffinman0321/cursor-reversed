function _1w({
  bubbleId: t,
  composerDataHandle: e,
  detail: n,
  instantiationService: i,
  vm: r
}) {
  const s = Dgv(() => i.invokeFunction(O => ({
      commandService: O.get(sr),
      composerChatService: O.get(L0),
      composerDataService: O.get(no),
      composerPlanService: O.get(z4),
      experimentService: O.get(Pr),
      keybindingService: O.get(Nl)
    })), [i]),
    o = Ogv(s.composerDataService, e, t, n),
    a = Dgv(() => o ? Gae(o) : void 0, [o]),
    [l, c] = Ngv();
  Mgv(() => {
    const O = a;
    if (!O || !o) return;
    let U = !1;
    return s.composerPlanService.resolveCurrentUri(O).then(j => {
      U || c({
        source: o,
        uri: j
      });
    }).catch(() => {}), () => {
      U = !0;
    };
  }, [s.composerPlanService, a, o]);
  const u = l && l.source === o ? l.uri : a,
    [d, h] = Ngv(),
    p = u && d && Xc(d.uri, u) ? d : void 0,
    f = p?.data ?? null,
    g = p?.buildStatus ?? JI.NONE;
  Mgv(() => {
    if (!u) return;
    let O = !1;
    const U = async () => {
      try {
        const [$, H] = await Promise.all([s.composerPlanService.getPlanByUri(u), s.composerPlanService.getPlanBuildStatus(u)]);
        O || h({
          uri: u,
          data: $,
          buildStatus: H
        });
      } catch {
        O || h({
          uri: u,
          data: null,
          buildStatus: JI.NONE
        });
      }
    };
    U();
    const j = s.composerPlanService.onDidPlanUpdate(({
      planId: $,
      uri: H
    }) => {
      pYl({
        trackedUri: u,
        changedUri: H,
        changedPlanId: $
      }) && U();
    });
    return () => {
      O = !0, j.dispose();
    };
  }, [u, s.composerPlanService]);
  const _ = zl(e, O => O.data.createdFromBackgroundAgent?.bcId),
    b = n === "ide" && !_,
    y = KAs(e),
    S = f?.name?.trim() || r.name?.trim() || v1w(s.composerPlanService, s.composerDataService, e, t),
    k = f?.overview?.trim() || r.overview?.trim(),
    w = n === "ide" && u !== void 0 && g !== JI.COMPLETE,
    T = zut(O => {
      const U = s.keybindingService.onDidUpdateKeybindings(O);
      return () => U.dispose();
    }, () => s.keybindingService.lookupDefaultKeybindings(zAs).at(0)?.getLabel() ?? void 0, [s.keybindingService]),
    I = () => {
      const O = Ogv(s.composerDataService, e, t, "glass"),
        U = s.composerPlanService.getMostRecentPlanBubbleId(e) === t;
      !O && !U || s.commandService.executeCommand(NAf, {
        agentId: e.data.composerId,
        planUri: O ? Gae(O).toString() : void 0
      });
    },
    A = u ? () => void s.composerPlanService.openPlanInEditor(u, {
      composerId: e.data.composerId,
      stealFocus: !0
    }) : void 0,
    P = O => {
      if (!u) return;
      const U = e.data.createdFromBackgroundAgent?.bcId ? "background" : O;
      s.composerPlanService.acceptPlan(e, u, t, "manual", {
        unifiedMode: U
      });
    },
    M = () => {
      Rgv({
        composerDataHandle: e,
        submitChatMaybeAbortCurrent: (O, U, j) => s.composerChatService.submitChatMaybeAbortCurrent(O, U, j),
        submitEventCtx: {
          entry: "click",
          source: "unknown"
        }
      }).then(async () => {
        u && (await s.composerPlanService.acceptPlan(e, u, t, "manual", {
          unifiedMode: "multitask"
        }));
      });
    },
    N = g === JI.ACTIVE;
  return Lgv(OIa, {
    buildControls: w ? Lgv(eYl, {
      buildStatus: N ? "active" : "none",
      disabled: N,
      kbs: T,
      menuPlacement: "top-end",
      onBuild: P,
      onBuildParallel: b ? M : void 0,
      showParallelBuild: b,
      parallelBuildUsesMultitask: y
    }) : void 0,
    detail: n,
    onOpen: n === "glass" ? I : A,
    overview: k,
    title: S
  });
}
var b1w = L({
  "ComposerCreatePlanTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), tYl(), Lu(), Rr(), ds(), AJ(), nu(), bs(), p5(), VAs(), Hl(), xV(), AF(), xgv(), BB(), IRt(), UAs();
  }
});
function y1w(t) {
  const e = t.length;
  try {
    const n = JSON.parse(t);
    if (Hgv(n)) return {
      value: n,
      estimatedByteLength: e
    };
  } catch {}
  return {
    value: {
      content: [{
        type: "text",
        text: t
      }]
    },
    estimatedByteLength: e
  };
}
function S1w(t) {
  const e = t?.meta?.ui?.resourceUri ?? t?.meta?.["ui/resourceUri"];
  return typeof e == "string" && e.startsWith("ui://") ? e : void 0;
}
function k1w(t, e, n) {
  if (e.includes(t)) return t;
  const i = n.find(o => o.name === t || o.identifier === t);
  if (i) return i.identifier;
  const r = wKt(t);
  return n.find(o => o.identifier === r || wKt(o.name) === r)?.identifier ?? t;
}
var Fgv,
  Bgv,
  gYl,
  Ugv,
  jgv,
  vYl,
  $gv,
  _Yl,
  Hgv,
  Wgv,
  Ggv,
  qgv,
  zgv,
  bYl,
  Vgv,
  Kgv,
  Kut,
  Ygv,
  Xgv,
  Qgv,
  Zgv,
  Jgv,
  w1w = L({
    "mcpAppController.js"() {
      "use strict";

      E(), qn(), CR(), Ve(), Sn(), ta(), SE(), AAi(), LC(), ePn(), Fgv = "2026-01-26", Bgv = "ui/notifications/host-context-changed", gYl = "mcp-attachment", Ugv = 1 * 1024 * 1024, jgv = 4 * 1024 * 1024, vYl = 800, $gv = 0, _Yl = new Map(), Hgv = t => t !== null && typeof t == "object" && !Array.isArray(t), Wgv = (t, e) => t === e ? !0 : !t || !e || typeof t != "object" || typeof e != "object" ? !1 : JSON.stringify(t) === JSON.stringify(e), Ggv = (t, e) => {
        if (!t) return e;
        const n = {};
        let i = !1;
        for (const r of new Set([...Object.keys(t), ...Object.keys(e)])) Wgv(t[r], e[r]) || (n[r] = e[r], i = !0);
        return i ? n : void 0;
      }, qgv = t => {
        if (!t) return !1;
        const e = t.toLowerCase();
        return e.startsWith("text/html") && e.includes("profile=mcp-app");
      }, zgv = t => {
        const e = atob(t),
          n = new Uint8Array(e.length);
        for (let i = 0; i < e.length; i++) n[i] = e.charCodeAt(i);
        return new TextDecoder().decode(n);
      }, bYl = t => {
        if (!t) return "";
        if (typeof t == "string") return t;
        if (Array.isArray(t)) return t.map(e => {
          if (!e || typeof e != "object") return "";
          const n = e;
          return n.type === "text" && n.text ? n.text : "";
        }).filter(Boolean).join(`

`);
        if (typeof t == "object") {
          const e = t;
          if (e.type === "text" && e.text) return e.text;
        }
        return "";
      }, Vgv = (t, e) => {
        const n = t.trim();
        return e !== void 0 && n.length > 0 ? JSON.stringify({
          text: n,
          structuredContent: e
        }, null, 2) : e !== void 0 ? JSON.stringify(e, null, 2) : n;
      }, Kgv = (t, e) => {
        try {
          const n = t ? JSON.parse(t) : void 0,
            i = n?.root?.children;
          if (!Array.isArray(i)) throw new Error("invalid rich text");
          for (const r of i) if (!(r?.type !== "paragraph" || !Array.isArray(r.children))) {
            for (const s of r.children) if (s?.type === "mention" && s.typeaheadType === gYl && s.mentionName === e.mentionName) return s.mentionName = e.mentionName, s.typeaheadType = e.typeaheadType, s.storedKey = e.storedKey, s.uuid = e.uuid, s.text = e.text, s.metadata = e.metadata, JSON.stringify(n);
          }
        } catch {}
        return WFe(t, [e]);
      }, Kut = t => (t?.join(" ") || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;"), Ygv = (t, e) => {
        const n = t.match(/<head[^>]*>/i);
        if (n) {
          const r = n.index + n[0].length;
          return t.slice(0, r) + `
` + e + t.slice(r);
        }
        const i = t.match(/<html[^>]*>/i);
        if (i) {
          const r = i.index + i[0].length;
          return t.slice(0, r) + `
<head>` + e + "</head>" + t.slice(r);
        }
        return `<!DOCTYPE html><html><head>${e}</head><body>${t}</body></html>`;
      }, Xgv = (t, e) => {
        const i = `<meta http-equiv="Content-Security-Policy" content="${`
		default-src 'none';
		script-src 'self' 'unsafe-inline' ${Kut(e?.resourceDomains)};
		style-src 'self' 'unsafe-inline' ${Kut(e?.resourceDomains)};
		connect-src 'self' ${Kut(e?.connectDomains)};
		img-src 'self' data: ${Kut(e?.resourceDomains)};
		font-src 'self' ${Kut(e?.resourceDomains)};
		media-src 'self' data: ${Kut(e?.resourceDomains)};
		frame-src ${Kut(e?.frameDomains) || "'none'"};
		object-src 'none';
		base-uri ${Kut(e?.baseUriDomains) || "'self'"};
	`}">`;
        return Ygv(t, i + `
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
      }, Qgv = (t, e) => t ? t.name : e, Zgv = t => {
        const e = t?.meta?.ui?.visibility;
        return !e || e.length === 0 || e.includes("app");
      }, Jgv = class {
        constructor(t, e) {
          this.services = t, this.options = e, this.disposed = !1, this.viewInitialized = !1, this.toolInputSent = !1, this.toolResultSent = !1, this.frameSize = {
            height: $gv
          }, this.disposables = [], this.widthRaf = new ei(), this.hostTheme = this.resolveHostTheme();
        }
        mount(t) {
          this.container = t;
          const e = Qr(t),
            n = _Yl.get(this.frameSizeCacheKey());
          n !== void 0 && (this.frameSize = {
            ...this.frameSize,
            height: n
          }, this.options.onHeightChange?.(n));
          const i = this.services.themeService.onDidColorThemeChange(() => {
            this.hostTheme = this.resolveHostTheme(), this.sendHostContextChanged();
          });
          if (this.disposables.push(() => i.dispose()), typeof e.ResizeObserver == "function") {
            const r = new e.ResizeObserver(() => {
              this.widthRaf.value || (this.widthRaf.value = H1(() => {
                if (this.widthRaf.clear(), !this.container) return;
                const s = Math.round(this.container.getBoundingClientRect().width);
                s <= 0 || s === this.frameSize.width || (this.frameSize = {
                  ...this.frameSize,
                  width: s
                }, this.sendHostContextChanged());
              }, void 0, e));
            });
            r.observe(t), this.disposables.push(() => {
              this.widthRaf.dispose(), r.disconnect();
            });
          }
          this.fetchResource();
        }
        dispose() {
          if (!this.disposed) {
            this.disposed = !0, this.readResourceAbort?.abort();
            for (const t of this.disposables.splice(0)) try {
              t();
            } catch {}
            this.teardownWebview(), this.container = void 0;
          }
        }
        resolveHostTheme() {
          return she(this.services.themeService.getColorTheme().type) ? "dark" : "light";
        }
        frameSizeCacheKey() {
          return `${this.options.composerId}:${this.options.toolCallId ?? `${this.options.serverIdentifier}:${this.options.resourceUri}`}`;
        }
        async fetchResource() {
          const t = this.options.resourceUri;
          if (!t) {
            this.options.onError?.("Missing UI resource URI");
            return;
          }
          const e = new AbortController();
          this.readResourceAbort = e;
          try {
            const n = await this.services.mcpService.readResource(t, this.options.serverIdentifier);
            if (e.signal.aborted || this.disposed) return;
            if (n.error) {
              this.options.onError?.(n.error);
              return;
            }
            const i = n.contents?.[0];
            if (!i) {
              this.options.onError?.("No UI resource content available");
              return;
            }
            if (!qgv(i.mimeType)) {
              this.options.onError?.("Unsupported UI resource type");
              return;
            }
            const r = i.text ?? (i.blob ? zgv(i.blob) : "");
            if (!r) {
              this.options.onError?.("Empty UI resource content");
              return;
            }
            this.resourceMeta = i._meta?.ui, this.resourceHtml = r, this.options.onPrefersBorderChange?.(this.resourceMeta?.prefersBorder ?? !0), this.options.onError?.(void 0), this.mountWebview();
          } catch (n) {
            if (e.signal.aborted || this.disposed) return;
            this.options.onError?.(n instanceof Error ? n.message : "Failed to load UI resource");
          }
        }
        mountWebview() {
          const t = this.container,
            e = this.resourceHtml;
          if (!t || !e || this.webview || this.disposed) return;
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
          this.webview = n, n.mountTo(t, Qr(t)), n.setHtml(Xgv(e, this.resourceMeta?.csp));
          const i = n.onMessage(r => {
            const s = r.message;
            !s || typeof s != "object" || s.jsonrpc !== "2.0" || "method" in s && this.handleMessage(s);
          });
          this.disposables.push(() => i.dispose());
        }
        teardownWebview() {
          const t = this.webview;
          t && (this.viewInitialized && t.postMessage({
            jsonrpc: "2.0",
            id: Date.now(),
            method: "ui/resource-teardown",
            params: {
              reason: "host-disposed"
            }
          }), t.dispose(), this.webview = void 0, this.viewInitialized = !1, this.toolInputSent = !1, this.toolResultSent = !1, this.lastSentHostContext = void 0);
        }
        hostContext() {
          const t = this.frameSize.width,
            e = typeof t == "number" && t > 0 ? Math.round(t) : void 0,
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
              ...(e ? {
                width: e
              } : {}),
              maxHeight: vYl
            },
            locale: navigator.language,
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            platform: "desktop",
            userAgent: "cursor"
          };
        }
        sendToView(t) {
          this.webview?.postMessage(t);
        }
        sendResponse(t, e) {
          this.sendToView({
            jsonrpc: "2.0",
            id: t,
            result: e
          });
        }
        sendError(t, e) {
          this.sendToView({
            jsonrpc: "2.0",
            id: t,
            error: {
              code: -32e3,
              message: e
            }
          });
        }
        sendNotification(t, e) {
          this.sendToView({
            jsonrpc: "2.0",
            method: t,
            params: e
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
            value: t,
            estimatedByteLength: e
          } = this.options.toolResult;
          this.services.metricsService.distribution({
            stat: "mcp_app.tool_result_bytes",
            value: e
          }), e >= jgv ? this.services.logService.warn(`[MCP App] Tool result is ~${e} bytes; large webview postMessage payload near IPC danger zone`) : e >= Ugv && this.services.logService.warn(`[MCP App] Tool result is ~${e} bytes; large webview postMessage payload`), this.sendNotification("ui/notifications/tool-result", t), this.toolResultSent = !0;
        }
        sendHostContextChanged() {
          if (!this.viewInitialized) return;
          const t = this.hostContext(),
            e = Ggv(this.lastSentHostContext, t);
          e && (this.sendNotification(Bgv, e), this.lastSentHostContext = t);
        }
        resolveToolForRequest(t) {
          return (this.services.mcpService.toolsCache()[this.options.serverIdentifier] ?? []).find(n => n.name === t || n.originalName === t);
        }
        getMcpAttachmentServerName() {
          const t = this.services.mcpService.getServerDisplayName(this.options.serverIdentifier).trim();
          return t.replace(/^(?:(?:user|extension|project|plugin|dashboard)-)+/i, "") || t || this.options.serverIdentifier;
        }
        async ensureToolApprovedForAppCall(t) {
          const e = this.options.serverIdentifier,
            n = this.services.composerDecisionsService.getMcpToolApprovalForAppCall({
              toolName: t,
              serverIdentifier: e,
              composerId: this.options.composerId
            });
          if (n.approved || n.reason && n.reason !== "notInAllowlist") return n;
          const i = await this.services.dialogService.prompt({
            type: "question",
            message: `MCP App wants to call "${t}" on "${e}".`,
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
          if (i.result === "tool") return this.services.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", s => w1l(t, e, s ?? [])), {
            approved: !0
          };
          const r = S1l(e, UM);
          return r !== null && this.services.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "mcpAllowedTools", s => {
            const o = s ?? [];
            return o.some(a => a.toLowerCase() === r.toLowerCase()) ? o : [...o, r];
          }), {
            approved: !0
          };
        }
        async handleToolsCall(t, e) {
          const n = typeof e?.name == "string" ? e.name : "";
          if (!n) {
            this.sendError(t, "Invalid tool name");
            return;
          }
          const i = this.resolveToolForRequest(n);
          if (!i) {
            this.sendError(t, `Tool not found: ${n}`);
            return;
          }
          if (!Zgv(i)) {
            this.sendError(t, `Tool not available to apps: ${n}`);
            return;
          }
          const r = await this.ensureToolApprovedForAppCall(i.name);
          if (!r.approved) {
            const s = r.reason;
            this.sendError(t, s && s !== "notInAllowlist" ? `Tool call blocked by policy: ${s}` : "Tool call requires approval");
            return;
          }
          try {
            const s = e?.arguments && typeof e.arguments == "object" ? e.arguments : {},
              o = Qgv(i, n),
              a = await this.services.mcpService.callTool(o, s, void 0, void 0, void 0, this.options.serverIdentifier);
            this.sendResponse(t, a);
          } catch (s) {
            this.sendError(t, s instanceof Error ? s.message : "Tool call failed");
          }
        }
        async handleResourceRead(t, e) {
          const n = typeof e?.uri == "string" ? e.uri : "";
          if (!n) {
            this.sendError(t, "Invalid resource URI");
            return;
          }
          try {
            const i = await this.services.mcpService.readResource(n, this.options.serverIdentifier);
            this.sendResponse(t, i);
          } catch (i) {
            this.sendError(t, i instanceof Error ? i.message : "Resource read failed");
          }
        }
        async handleOpenLink(t, e) {
          const n = typeof e?.url == "string" ? e.url : "";
          if (!n) {
            this.sendError(t, "Invalid URL");
            return;
          }
          try {
            const i = st.parse(n);
            if (!["http", "https"].includes(i.scheme)) {
              this.sendError(t, "Invalid URL");
              return;
            }
            await this.services.openerService.open(n, {
              openExternal: !0
            }), this.sendResponse(t, {});
          } catch (i) {
            this.sendError(t, i instanceof Error ? i.message : "Open link failed");
          }
        }
        async handleUiMessage(t, e) {
          const n = bYl(e?.content);
          if (!n) {
            this.sendError(t, "Invalid message content");
            return;
          }
          try {
            const i = this.latestModelContextMention,
              r = i ? oxn({
                mentions: [i],
                format: "append",
                baseText: n
              }) : n;
            await this.services.composerChatService.submitChatMaybeAbortCurrent(this.options.composerId, n, {
              richText: r
            }), this.sendResponse(t, {});
          } catch (i) {
            this.sendError(t, i instanceof Error ? i.message : "Message send failed");
          }
        }
        handleUpdateModelContext(t, e) {
          const n = this.services.composerDataService.getHandleIfLoaded(this.options.composerId);
          if (!n) {
            this.sendError(t, "Composer not loaded");
            return;
          }
          const i = bYl(e?.content) || (typeof e?.text == "string" ? e.text : "") || (typeof e?.context == "string" ? e.context : ""),
            r = !!e && Object.prototype.hasOwnProperty.call(e, "structuredContent"),
            s = r ? e?.structuredContent : void 0;
          if (!i.trim() && !r) {
            this.sendError(t, "Invalid model context");
            return;
          }
          const a = this.latestModelContextMention?.uuid ?? xi(),
            l = `${this.getMcpAttachmentServerName()} attachment`,
            c = Vgv(i, s),
            u = {
              display: l,
              mentionName: l,
              typeaheadType: gYl,
              storedKey: a,
              uuid: a,
              text: l,
              metadata: {
                hoverText: c
              }
            };
          this.latestModelContextMention = u;
          const d = Kgv(n.data.richText, u);
          this.services.composerDataService.updateComposerData(n, {
            text: n.data.text,
            richText: d
          }), this.services.composerEventService.fireShouldForceText({
            composerId: this.options.composerId
          }), this.sendResponse(t, {
            target: "composer-input",
            attachmentUuid: a
          });
        }
        async handleMessage(t) {
          if (t.method === "ui/initialize" && "id" in t) {
            const e = this.hostContext();
            this.lastSentHostContext = e, this.sendResponse(t.id, {
              protocolVersion: Fgv,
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
              hostContext: e
            });
            return;
          }
          if (t.method === "ui/notifications/initialized") {
            this.viewInitialized = !0, this.sendToolInput(), this.sendToolResult(), this.sendHostContextChanged();
            return;
          }
          if (t.method === "ui/notifications/size-changed") {
            const e = typeof t.params?.width == "number" ? t.params.width : void 0,
              n = typeof t.params?.height == "number" ? t.params.height : void 0;
            this.frameSize = {
              width: e ?? this.frameSize.width,
              height: typeof n == "number" ? Math.min(n, vYl) : this.frameSize.height
            }, typeof this.frameSize.height == "number" && this.frameSize.height > 0 && (_Yl.set(this.frameSizeCacheKey(), this.frameSize.height), this.options.onHeightChange?.(this.frameSize.height));
            return;
          }
          if (t.method === "notifications/message") {
            const e = typeof t.params?.level == "string" ? t.params.level : "info",
              n = t.params?.data,
              i = typeof n == "string" ? n : JSON.stringify(n ?? {});
            e === "error" ? this.services.logService.error(`[MCP App] ${i}`) : e === "warn" ? this.services.logService.warn(`[MCP App] ${i}`) : this.services.logService.info(`[MCP App] ${i}`);
            return;
          }
          if (t.method === "ui/notifications/sandbox-wheel") {
            const e = t.params;
            this.container && this.container.dispatchEvent(new WheelEvent("wheel", {
              deltaX: typeof e?.deltaX == "number" ? e.deltaX : 0,
              deltaY: typeof e?.deltaY == "number" ? -e.deltaY : 0,
              deltaZ: typeof e?.deltaZ == "number" ? e.deltaZ : 0,
              deltaMode: typeof e?.deltaMode == "number" ? e.deltaMode : 0,
              bubbles: !0,
              cancelable: !0
            }));
            return;
          }
          if ("id" in t) switch (t.method) {
            case "tools/call":
              await this.handleToolsCall(t.id, t.params);
              return;
            case "resources/read":
              await this.handleResourceRead(t.id, t.params);
              return;
            case "ui/open-link":
              await this.handleOpenLink(t.id, t.params);
              return;
            case "ui/message":
              await this.handleUiMessage(t.id, t.params);
              return;
            case "ui/update-model-context":
              this.handleUpdateModelContext(t.id, t.params);
              return;
            case "ui/request-display-mode":
              this.sendResponse(t.id, {
                displayMode: "inline"
              });
              return;
            case "ping":
              this.sendResponse(t.id, {});
              return;
            default:
              this.sendError(t.id, `Unsupported method: ${t.method}`);
          }
        }
      };
    }
  }),
  C1w = L({
    "composerMcpApp.react.css"() {}
  });
import { useEffect as evv, useMemo as tvv, useRef as T1w, useState as YAs } from "./react-runtime/react/esm-index-production.js";
import { jsx as XAs, jsxs as E1w } from "./react-runtime/react/esm-jsx-runtime-production.js";
function I1w(t) {
  if (!t) return {};
  let e;
  const n = t.params?.tools?.[0]?.parameters;
  if (n) try {
    const s = JSON.parse(n);
    s && typeof s == "object" && (e = s);
  } catch {
    e = void 0;
  }
  const i = t.result?.result,
    r = i ? y1w(i) : void 0;
  return {
    toolCallId: t.toolCallId,
    toolArguments: e,
    toolResult: r
  };
}
function x1w({
  services: t,
  resolution: e,
  composerId: n,
  toolMeta: i
}) {
  const r = T1w(null),
    [s, o] = YAs(),
    [a, l] = YAs(),
    [c, u] = YAs(!0);
  evv(() => {
    const h = r.current;
    if (!h) return;
    const p = new Jgv(t, {
      resourceUri: e.resourceUri,
      serverIdentifier: e.serverIdentifier,
      composerId: n,
      toolCallId: i.toolCallId,
      tool: e.tool,
      toolArguments: i.toolArguments,
      toolResult: i.toolResult,
      onHeightChange: l,
      onError: o,
      onPrefersBorderChange: u
    });
    return p.mount(h), () => p.dispose();
  }, [t, e, n, i]);
  const d = typeof a == "number" && a > 0 ? `${a}px` : "auto";
  return XAs(Bd.Root, {
    dataAttributes: {
      "data-mcp-app-card": !0,
      "data-mcp-app-prefers-border": c
    },
    outdent: !1,
    children: E1w("div", {
      className: "mcp-app-view",
      children: [XAs("div", {
        className: "mcp-app-frame",
        ref: r,
        style: {
          height: d,
          width: "100%",
          display: s ? "none" : void 0
        }
      }), s !== void 0 ? XAs("div", {
        className: "mcp-app-view-error",
        children: s
      }) : null]
    })
  });
}
function A1w({
  bubbleId: t,
  composerId: e,
  instantiationService: n,
  providerIdentifier: i,
  toolName: r
}) {
  const s = tvv(() => n.invokeFunction(c => ({
      mcpService: c.get(Iw),
      themeService: c.get(Ul),
      webviewService: c.get(qMe),
      productService: c.get(_c),
      openerService: c.get(oc),
      composerChatService: c.get(L0),
      composerDecisionsService: c.get(xYt),
      reactiveStorageService: c.get(ia),
      dialogService: c.get(ud),
      composerDataService: c.get(no),
      composerEventService: c.get(Xb),
      logService: c.get(Ni),
      metricsService: c.get(Mh)
    })), [n]),
    o = tvv(() => {
      const c = s.composerDataService.getHandleIfLoaded(e);
      if (!c) return {};
      const u = s.composerDataService.getComposerBubble(c, t)?.toolFormerData;
      return u?.tool !== St.MCP ? {} : I1w(u);
    }, [s, e, t]),
    [a, l] = YAs();
  return evv(() => {
    const c = s.mcpService,
      u = () => {
        const h = c.toolsCache(),
          p = k1w(i, Object.keys(h), c.allServers()),
          f = (h[p] ?? []).find(_ => _.name === r || _.originalName === r),
          g = S1w(f);
        !g || !f || l(_ => _ && _.serverIdentifier === p && _.resourceUri === g && _.tool === f ? _ : {
          serverIdentifier: p,
          resourceUri: g,
          tool: f
        });
      };
    u();
    const d = new Pt();
    return d.add(c.onDidChangeMcpSnapshots(() => u())), d.add(c.onDidChangeServerStatus(() => u())), d.add(c.onDidInitialize(() => u())), () => d.dispose();
  }, [s, i, r]), a ? XAs(x1w, {
    composerId: e,
    resolution: a,
    services: s,
    toolMeta: o
  }, `${a.serverIdentifier}:${a.resourceUri}`) : null;
}
var R1w = L({
  "ComposerMcpAppTranscriptCard.react.js"() {
    "use strict";

    E(), Rt(), Lu(), Ve(), _d(), Xi(), kc(), au(), Ja(), jl(), fye(), I2(), rp(), xV(), Hl(), rPn(), iS(), w1w(), C1w();
  }
});
function QAs(t) {
  return `${t.scopeId}:${t.serverIdentifier}`;
}