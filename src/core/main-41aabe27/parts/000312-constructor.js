constructor(e, t, n, r, s, i, a, o, l, d, u, m) {
          super(), this.mainProcessNodeIpcServer = e, this.userEnv = t, this.mainInstantiationService = n, this.logService = r, this.loggerService = s, this.environmentMainService = i, this.lifecycleMainService = a, this.configurationService = o, this.stateService = l, this.fileService = d, this.productService = u, this.userDataProfilesMainService = m, this.initialWindowOpenSettled = !1, this.configureSession(), this.registerListeners();
        }
        configureSession() {
          const e = T => T?.startsWith(`${$.vscodeFileResource}://${ep}`),
            t = T => T?.startsWith(`${$.vscodeWebview}://`),
            n = new Set(["pointerLock"]),
            r = new Set([...n, "clipboard-read", "clipboard-sanitized-write", "deprecated-sync-clipboard-read"]),
            s = new Set([...n, "media", "local-fonts", "deprecated-sync-clipboard-read"]),
            i = T => T.hostWebContents != null,
            a = T => T?.startsWith("http://") || T?.startsWith("https://") || T?.startsWith("file://"),
            o = Ub;
          qo.defaultSession.setPermissionRequestHandler((T, S, k, y) => t(y.requestingUrl) ? k(r.has(S)) : e(y.requestingUrl) ? k(s.has(S)) : T && i(T) && a(y.requestingUrl) ? k(o.has(S)) : k(!1)), qo.defaultSession.setPermissionCheckHandler((T, S, k, y) => t(y.requestingUrl) ? r.has(S) : e(y.requestingUrl) ? s.has(S) : T && i(T) && a(y.requestingUrl) ? o.has(S) : !1);
          const l = new Set([$.file, $.vscodeFileResource, $.vscodeRemoteResource, $.vscodeManagedRemoteResource, "devtools"]),
            d = T => {
              for (let S = T; S; S = S.parent) if (S.url.startsWith(`${$.vscodeWebview}://`)) return !0;
              return !1;
            },
            u = T => T.resourceType === "xhr" || d(T.frame),
            m = T => {
              const S = T.frame;
              if (!S || !this.windowsMainService) return !1;
              const k = uo();
              for (const b of k) if (S.processId === b.webContents.mainFrame.processId) return !0;
              const y = this.windowsMainService.getWindows();
              for (const b of y) {
                const I = b.webContents;
                if (I !== void 0 && S.processId === I.mainFrame.processId) return !0;
              }
              return !1;
            },
            f = (T, S) => {
              if (T.path !== "/index.html") return !0;
              const k = S.frame;
              if (!k || !this.windowsMainService) return !1;
              for (const y of this.windowsMainService.getWindows()) if (y.win) {
                if (k.processId === y.win.webContents.mainFrame.processId) return !0;
              } else if (y.webContents && k.processId === y.webContents.mainFrame.processId) return !0;
              return !1;
            };
          qo.defaultSession.webRequest.onBeforeRequest((T, S) => {
            const k = F.parse(T.url);
            return k.scheme === $.vscodeWebview && !f(k, T) ? (this.logService.error("Blocked vscode-webview request", T.url), S({
              cancel: !0
            })) : k.scheme === $.vscodeFileResource && !m(T) ? (this.logService.error("Blocked vscode-file request", T.url), S({
              cancel: !0
            })) : k.path.endsWith(".svg") && !l.has(k.scheme) ? S({
              cancel: !u(T)
            }) : S({
              cancel: !1
            });
          }), qo.defaultSession.webRequest.onHeadersReceived((T, S) => {
            const k = T.responseHeaders,
              y = k["content-type"] || k["Content-Type"];
            if (y && Array.isArray(y)) {
              const b = F.parse(T.url);
              if (b.path.endsWith(".svg") && l.has(b.scheme)) return k["Content-Type"] = ["image/svg+xml"], S({
                cancel: !1,
                responseHeaders: k
              });
              if (!b.path.endsWith($.vscodeRemoteResource) && y.some(I => I.toLowerCase().includes("image/svg"))) return S({
                cancel: !u(T)
              });
            }
            return S({
              cancel: !1
            });
          }), qo.defaultSession.webRequest.onHeadersReceived((T, S) => {
            if (T.url.startsWith("https://vscode.download.prss.microsoft.com/")) {
              const k = T.responseHeaders ?? Object.create(null);
              if (k["Access-Control-Allow-Origin"] === void 0) return k["Access-Control-Allow-Origin"] = ["*"], S({
                cancel: !1,
                responseHeaders: k
              });
            }
            return S({
              cancel: !1
            });
          });
          const v = qo.defaultSession;
          typeof v.setCodeCachePath == "function" && this.environmentMainService.codeCachePath && v.setCodeCachePath(L(this.environmentMainService.codeCachePath, "chrome")), ee && (this.configurationService.getValue("security.restrictUNCAccess") === !1 ? vFe() : Dm(this.configurationService.getValue("security.allowedUNCHosts")));
        }
        registerListeners() {
          O.once(this.lifecycleMainService.onWillShutdown)(() => this.dispose()), h8e(), Ho.on("accessibility-support-changed", (u, m) => {
            this.windowsMainService?.sendToAll("vscode:accessibilitySupportChanged", m);
          }), Ho.on("activate", async (u, m) => {
            this.logService.trace("app#activate");
            const f = this.windowsMainService;
            if (!f) return;
            const v = f.getLastActiveWindow(),
              T = dst({
                hasVisibleWindows: m,
                initialWindowOpenSettled: this.initialWindowOpenSettled,
                hasExistingWindow: v !== void 0
              });
            switch (T.kind) {
              case "ignore":
                this.logService.trace(`app#activate: no window work (${T.reason})`);
                return;
              case "focus-existing":
                v?.focus();
                return;
              case "warm-open":
                await f.openOnWarmDockActivation();
                return;
            }
          }), Ho.on("web-contents-created", (u, m) => {
            if (m?.opener?.url.startsWith(`${$.vscodeFileResource}://${ep}/`) && (this.logService.trace('[aux window]  app.on("web-contents-created"): Registering auxiliary window'), this.auxiliaryWindowsMainService?.registerWindow(m)), m.on("will-navigate", (f, v) => {
              const T = m.getURL();
              !T.startsWith(`${$.vscodeFileResource}://`) && !T.startsWith("vscode-webview://") || (this.logService.error("webContents#will-navigate: Prevented webcontent navigation"), f.preventDefault());
            }), m.getType() === "webview") {
              m.setWindowOpenHandler(f => {
                const v = m.hostWebContents;
                return v && v.send("vscode:webviewPopupOpenTab", {
                  openerWebContentsId: m.id,
                  url: f.url,
                  disposition: f.disposition
                }), {
                  action: "deny"
                };
              });
              return;
            }
            m.setWindowOpenHandler(f => f.url === "about:blank" ? (this.logService.trace("[aux window] webContents#setWindowOpenHandler: Allowing auxiliary window to open on about:blank"), {
              action: "allow",
              overrideBrowserWindowOptions: this.auxiliaryWindowsMainService?.createWindow(f, m)
            }) : (this.logService.trace(`webContents#setWindowOpenHandler: Prevented opening window with URL ${f.url}}`), this.nativeHostMainService?.openExternal(void 0, f.url), {
              action: "deny"
            }));
          });
          let e = [],
            t;
          Ho.on("open-file", (u, m) => {
            m = rd(m), this.logService.trace("app#open-file: ", m), u.preventDefault(), e.push(mo(m) ? {
              workspaceUri: F.file(m)
            } : {
              fileUri: F.file(m)
            }), t !== void 0 && (clearTimeout(t), t = void 0), t = setTimeout(async () => {
              this.trackOSFileAssociationOpen(e, "dock"), await this.windowsMainService?.open({
                context: 1,
                cli: this.environmentMainService.args,
                urisToOpen: e,
                gotoLineMode: !1,
                preferNewWindow: !0
              }), e = [], t = void 0;
            }, 100);
          }), Ho.on("new-window-for-tab", async () => {
            await this.windowsMainService?.openEmptyWindow({
              context: 4
            });
          }), ke.handle("vscode:fetchShellEnv", u => {
            const m = this.windowsMainService?.getWindowByWebContents(u.sender);
            let f, v;
            return m?.config ? (f = m.config, v = {
              ...process.env,
              ...m.config.userEnv
            }) : (f = this.environmentMainService.args, v = process.env), this.resolveShellEnvironment(f, v, !1);
          }), ke.on("vscode:toggleDevTools", u => u.sender.toggleDevTools()), ke.on("vscode:openDevTools", u => u.sender.openDevTools());
          const n = (u, m, f) => {
            const v = f.fromId(m);
            if (!v) return !1;
            const T = v.hostWebContents;
            return !!(T && T.id === u.id || v.id === u.id);
          };
          ke.handle("vscode:webviewEmulateColorScheme", async (u, m, f) => {
            if (!["light", "dark", "no-preference"].includes(f)) return;
            const {
              webContents: T
            } = await import("electron");
            if (!n(u.sender, m, T)) return;
            const S = T.fromId(m);
            if (S) try {
              const k = S.debugger;
              k.isAttached() || k.attach("1.3"), f === "no-preference" ? await k.sendCommand("Emulation.setEmulatedMedia", {
                features: []
              }) : await k.sendCommand("Emulation.setEmulatedMedia", {
                features: [{
                  name: "prefers-color-scheme",
                  value: f
                }]
              });
              const b = `
					(function() {
						const html = document.documentElement;
						const body = document.body;
						const mode = '${f === "no-preference" ? "" : f}';
						if (!mode) {
							html.removeAttribute('data-forced-theme');
							html.removeAttribute('data-theme');
							html.removeAttribute('data-color-mode');
							html.classList.remove('light', 'dark', 'theme-light', 'theme-dark');
							body.classList.remove('light', 'dark', 'theme-light', 'theme-dark');
							html.style.colorScheme = '';
							return;
						}
						html.setAttribute('data-forced-theme', mode);
						html.setAttribute('data-theme', mode);
						html.setAttribute('data-color-mode', mode);
						html.classList.remove('light', 'dark', 'theme-light', 'theme-dark');
						html.classList.add(mode);
						html.classList.add('theme-' + mode);
						body.classList.remove('light', 'dark', 'theme-light', 'theme-dark');
						body.classList.add(mode);
						body.classList.add('theme-' + mode);
						html.style.colorScheme = mode;
						window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: mode } }));
						window.dispatchEvent(new CustomEvent('colorschemechange', { detail: { colorScheme: mode } }));
					})();
				`;
              await S.executeJavaScript(b);
            } catch {}
          }), ke.handle("vscode:webviewGetMatchedCSSStyles", async (u, m, f) => {
            if (typeof f != "string" || f.length > 1e4) return null;
            const {
              webContents: v
            } = await import("electron");
            if (!n(u.sender, m, v)) return null;
            const T = v.fromId(m);
            if (!T) return null;
            try {
              return await Fst(T.debugger, f);
            } catch (S) {
              return this.logService.warn("[vscode:webviewGetMatchedCSSStyles] Failed to read matched styles:", S instanceof Error ? S.message : String(S)), null;
            }
          }), ke.handle("vscode:webviewGetNavigationState", async (u, m) => {
            const {
              webContents: f
            } = await import("electron");
            if (!n(u.sender, m, f)) return;
            const v = f.fromId(m);
            if (v) return {
              canGoBack: v.canGoBack(),
              canGoForward: v.canGoForward()
            };
          }), ke.handle("vscode:webviewNavigateHistory", async (u, m, f) => {
            const {
              webContents: v
            } = await import("electron");
            if (!n(u.sender, m, v)) return !1;
            const T = v.fromId(m);
            return T ? f === "back" ? T.canGoBack() ? (T.goBack(), !0) : !1 : f === "forward" && T.canGoForward() ? (T.goForward(), !0) : !1 : !1;
          }), ke.handle("vscode:webviewGetURL", async (u, m) => {
            const {
              webContents: f
            } = await import("electron");
            if (!n(u.sender, m, f)) return;
            const v = f.fromId(m);
            if (v) return v.getURL();
          }), ke.handle("vscode:webviewSendCDPCommand", async (u, m, f, v) => {
            const T = b6(f);
            if (T) throw this.logService.warn(`[vscode:webviewSendCDPCommand] CDP method ${f} is denied, rejecting`), new Error(T);
            const {
              webContents: S
            } = await import("electron");
            if (!n(u.sender, m, S)) return;
            const k = S.fromId(m);
            if (k) try {
              const y = k.debugger;
              return y.isAttached() || y.attach("1.3"), await y.sendCommand(f, v || {});
            } catch (y) {
              throw console.error(`[vscode:webviewSendCDPCommand] Failed to send CDP command ${f}:`, y), y;
            }
          }), ke.handle("vscode:webviewForcefullyCrashRenderer", async (u, m) => {
            const {
              webContents: f
            } = await import("electron");
            if (!n(u.sender, m, f)) return {
              success: !1,
              error: "Webview is not owned by sender"
            };
            const v = f.fromId(m);
            if (!v) return {
              success: !1,
              error: "WebContents not found"
            };
            if (v.isDestroyed()) return {
              success: !1,
              error: "WebContents already destroyed"
            };
            try {
              return v.forcefullyCrashRenderer(), this.logService.warn(`[vscode:webviewForcefullyCrashRenderer] Crashed renderer for webContentsId=${m}`), {
                success: !0
              };
            } catch (T) {
              const S = T instanceof Error ? T.message : String(T);
              return this.logService.error(`[vscode:webviewForcefullyCrashRenderer] Failed: ${S}`), {
                success: !1,
                error: S
              };
            }
          });
          const r = new Set(),
            s = new Map(),
            i = new Set(),
            a = new Map();
          ke.handle("vscode:setupWebviewCertificateHandler", async (u, m) => {
            if (i.has(m)) return;
            i.add(m);
            const f = qo.fromPartition(m);
            f.setPermissionRequestHandler((v, T, S) => S(Ub.has(T))), f.setPermissionCheckHandler((v, T) => Ub.has(T)), f.setCertificateVerifyProc((v, T) => {
              const {
                  hostname: S,
                  certificate: k,
                  verificationResult: y,
                  errorCode: b
                } = v,
                I = k.fingerprint,
                B = r.has(I);
              if (b === 0 || y === "net::OK") {
                T(0);
                return;
              }
              if (B) {
                T(0);
                return;
              }
              const x = `https://${S}/`;
              a.set(S, {
                url: x,
                error: y || `Certificate error (code: ${b})`,
                certificate: {
                  issuerName: k.issuerName,
                  subjectName: k.subjectName,
                  validStart: k.validStart,
                  validExpiry: k.validExpiry,
                  fingerprint: k.fingerprint
                }
              });
              const X = s.get(I);
              X && (clearTimeout(X.timeoutId), X.callback(-2), s.delete(I));
              const G = setTimeout(() => {
                const z = s.get(I);
                z && (s.delete(I), z.callback(-2)), a.delete(S);
              }, 6e4);
              s.set(I, {
                callback: T,
                timeoutId: G
              });
            });
          }), ke.handle("vscode:getWebviewCertificateError", async (u, m) => a.get(m) || null), ke.handle("vscode:getAnyPendingCertificateError", async () => {
            if (a.size === 0) return null;
            const u = a.entries().next().value;
            if (!u) return null;
            const [m, f] = u;
            return {
              hostname: m,
              ...f
            };
          });
          const o = u => {
            for (const [m, f] of a.entries()) if (f.certificate.fingerprint === u) {
              a.delete(m);
              break;
            }
          };
          ke.handle("vscode:webviewAcceptCertificate", async (u, m, f, v, T) => {
            const {
              webContents: S
            } = await import("electron");
            if (!n(u.sender, m, S)) return;
            r.add(f);
            const k = s.get(f);
            k && (clearTimeout(k.timeoutId), s.delete(f), k.callback(0)), o(f);
          }), ke.handle("vscode:webviewRejectCertificate", async (u, m, f) => {
            const {
              webContents: v
            } = await import("electron");
            if (!n(u.sender, m, v)) return;
            const T = s.get(f);
            T && (clearTimeout(T.timeoutId), s.delete(f), T.callback(-2)), o(f);
          }), ke.handle("vscode:webviewClearAcceptedCertificates", async () => {
            r.clear();
          }), ke.handle("vscode:webviewLoadRememberedCertificates", async (u, m) => {
            if (!(!Array.isArray(m) || m.length > 1e3)) for (const f of m) typeof f == "string" && f.length < 256 && r.add(f);
          }), ke.handle("vscode:setDevToolsWebContents", async (u, m, f, v) => {
            const {
              webContents: T
            } = await import("electron");
            if (!n(u.sender, m, T) || !n(u.sender, f, T)) throw new Error("WebContents ownership validation failed");
            const S = T.fromId(m),
              k = T.fromId(f);
            if (!S || !k) throw new Error(`WebContents not found: target=${m}, devtools=${f}`);
            const y = k.getURL();
            if (y !== "about:blank" && !y.startsWith("devtools://")) throw new Error(`DevTools WebContents has navigated to ${y}. It must be about:blank (initial state) for setDevToolsWebContents to work.`);
            S.setDevToolsWebContents(k), S.openDevTools(), y === "about:blank" && !v?.skipReconnectCycle && setTimeout(() => {
              S.closeDevTools(), setTimeout(() => {
                S.openDevTools();
              }, 100);
            }, 200);
          });
          const l = new Map(),
            d = new Map();
          ke.handle("vscode:registerGalleryBrowserWebview", async (u, m) => {
            const {
                webContents: f
              } = await import("electron"),
              v = u.sender,
              T = v.id;
            l.set(T, m), v.once("destroyed", () => {
              l.delete(T), d.delete(T);
            });
            const S = d.get(T);
            if (S) {
              d.delete(T);
              const k = f.fromId(m);
              k && (k.setDevToolsWebContents(S), k.openDevTools());
            }
          }), ke.handle("vscode:setupWebviewDevtoolsAutoConnect", async u => {
            const {
                webContents: m
              } = await import("electron"),
              f = u.sender,
              v = f.id,
              T = [];
            let S = l.get(v);
            const k = (I, B, x) => {
                T.push(x.src);
              },
              y = (I, B) => {
                const x = T.shift();
                if (x && x !== "about:blank") S = B.id;else if (x === "about:blank") if (S !== void 0) {
                  b();
                  const X = m.fromId(S);
                  X && (X.setDevToolsWebContents(B), X.openDevTools());
                } else d.set(v, B);
              },
              b = () => {
                f.off("will-attach-webview", k), f.off("did-attach-webview", y);
              };
            f.once("destroyed", b), f.on("will-attach-webview", k), f.on("did-attach-webview", y);
          }), ke.on("vscode:reloadWindow", u => u.sender.reload()), ke.handle("vscode:notifyZoomLevel", async (u, m) => {
            const f = this.windowsMainService?.getWindowByWebContents(u.sender);
            f && f.notifyZoomLevel(m);
          });
        }
        async startup() {
          this.logService.debug("Starting VS Code"), this.logService.debug(`from: ${this.environmentMainService.appRoot}`), this.logService.debug("args:", this.environmentMainService.args);
          const e = this.productService.win32AppUserModelId;
          ee && e && Ho.setAppUserModelId(e);
          try {
            q && this.configurationService.getValue("window.nativeTabs") === !0 && !c4e.getUserDefault("NSUseImprovedLayoutPass", "boolean") && c4e.setUserDefault("NSUseImprovedLayoutPass", "boolean", !0);
          } catch (v) {
            this.logService.error(v);
          }
          const t = new z6();
          O.once(this.lifecycleMainService.onWillShutdown)(v => {
            v.reason === 2 && t.dispose();
          }), this.logService.trace("Resolving machine identifier...");
          const [n, r, s, i] = await Promise.all([fit(this.stateService, this.logService), _it(this.stateService, this.logService), vit(this.stateService, this.logService), Tit(this.stateService, this.logService)]);
          this.logService.trace(`Resolved machine identifier: ${n}`);
          const {
              sharedProcessReady: a,
              sharedProcessClient: o
            } = this.setupSharedProcess(n, r, s, i),
            l = this.setupMcpProcess({
              machineId: n,
              devDeviceId: i
            });
          this.setupConversationSearchProcess();
          const d = await this.initServices(n, r, s, i, a);
          d.invokeFunction(v => this._register(new BE(v.get(Z), v.get($i)))), d.invokeFunction(v => v.get(vS)), this._register(d.createInstance(dE)), d.invokeFunction(v => this.initChannels(v, t, o, l));
          const u = await d.invokeFunction(v => this.setupProtocolUrlHandlers(v, t));
          this.setupManagedRemoteResourceUrlHandler(t), this.lifecycleMainService.phase = 2, await het(this.environmentMainService, this.logService), this.preWarmSharedProcessOnWindowCreate();
          try {
            await d.invokeFunction(v => this.openFirstWindow(v, u));
          } finally {
            this.initialWindowOpenSettled = !0;
          }
          this.lifecycleMainService.phase = 3, this._register(d.createInstance(jS)).start(), this.afterWindowOpen(), this._register(d.createInstance(M1)), this._register(new Br(() => {
            this._register(b0(() => {
              this.lifecycleMainService.phase = 4, this.eventuallyAfterWindowOpen();
            }, 2500));
          }, 2500)).schedule();
        }
        async setupProtocolUrlHandlers(e, t) {
          const n = this.windowsMainService = e.get(dt),
            r = e.get(ff),
            s = this.nativeHostMainService = e.get(Ss),
            i = e.get(ui),
            a = this._register(new LTe({
              onDidOpenMainWindow: s.onDidOpenMainWindow,
              onDidFocusMainWindow: s.onDidFocusMainWindow,
              getActiveWindowId: () => s.getActiveWindowId(-1)
            })),
            o = new m6(T => a.getActiveClientId().then(S => T === S)),
            l = new Sve(o, this.logService),
            d = t.getChannel("urlHandler", l),
            u = new kve(d),
            m = new $ge(n, u, this.environmentMainService.args, this.productService.urlProtocol, this.logService),
            f = this;
          r.registerHandler({
            async handleURL(T, S) {
              return f.handleProtocolUrl(n, i, r, m, T, S);
            }
          }), r.registerHandler(u);
          const v = await this.resolveInitialProtocolUrls(n, i);
          return this._register(new Eve(v?.urls, r, n, this.environmentMainService, this.productService, this.logService)), v;
        }
        setupManagedRemoteResourceUrlHandler(e) {
          const t = () => ({
              statusCode: 404,
              data: "Not found"
            }),
            n = new Mi(() => e.getChannel(Oke, new Lke()));
          o4e.registerBufferProtocol($.vscodeManagedRemoteResource, (r, s) => {
            const i = F.parse(r.url);
            if (!i.authority.startsWith("window:")) return s(t());
            n.value.call(E9, [i]).then(a => s({
              ...a,
              data: Buffer.from(a.body, "base64")
            }), a => {
              this.logService.warn("error dispatching remote resource call", a), s({
                statusCode: 500,
                data: String(a)
              });
            });
          });
        }
        async resolveInitialProtocolUrls(e, t) {
          const n = this.environmentMainService.args["open-url"] ? this.environmentMainService.args._urls || [] : [];
          n.length > 0 && this.logService.trace("app#resolveInitialProtocolUrls() protocol urls from command line:", n);
          const r = global.getOpenUrls() || [];
          if (r.length > 0 && this.logService.trace("app#resolveInitialProtocolUrls() protocol urls from macOS 'open-url' event:", r), n.length + r.length === 0) return;
          const s = [...n, ...r].map(o => {
              try {
                return {
                  uri: F.parse(o),
                  originalUrl: o
                };
              } catch {
                this.logService.trace("app#resolveInitialProtocolUrls() protocol url failed to parse:", o);
                return;
              }
            }),
            i = [],
            a = [];
          for (const o of s) {
            if (!o) continue;
            const l = this.getWindowOpenableFromProtocolUrl(o.uri);
            if (l) {
              if (await this.shouldBlockOpenable(l, e, t)) {
                this.logService.trace("app#resolveInitialProtocolUrls() protocol url was blocked:", o.uri.toString(!0));
                continue;
              } else this.logService.trace("app#resolveInitialProtocolUrls() protocol url will be handled as window to open:", o.uri.toString(!0), l), i.push(l);
            } else this.logService.trace("app#resolveInitialProtocolUrls() protocol url will be passed to active window for handling:", o.uri.toString(!0)), a.push(o);
          }
          return {
            urls: a,
            openables: i
          };
        }
        async shouldBlockOpenable(e, t, n) {
          let r, s;
          if (fk(e) ? (r = e.workspaceUri, s = E(146, null, r.scheme === $.file ? nd(r, {
            os: ds,
            tildify: this.environmentMainService
          }) : r.toString(!0), this.productService.nameShort)) : K8(e) ? (r = e.folderUri, s = E(147, null, r.scheme === $.file ? nd(r, {
            os: ds,
            tildify: this.environmentMainService
          }) : r.toString(!0), this.productService.nameShort)) : (r = e.fileUri, s = E(148, null, r.scheme === $.file ? nd(r, {
            os: ds,
            tildify: this.environmentMainService
          }) : r.toString(!0), this.productService.nameShort)), r.scheme !== $.file && r.scheme !== $.vscodeRemote || this.configurationService.getValue(km.SECURITY_PROTOCOL_HANDLING_CONFIRMATION_SETTING_KEY[r.scheme]) === !1) return !1;
          const {
            response: a,
            checkboxChecked: o
          } = await n.showMessageBox({
            type: "warning",
            buttons: [E(149, null), E(150, null)],
            message: s,
            detail: E(151, null),
            checkboxLabel: r.scheme === $.file ? E(152, null) : E(153, null),
            cancelId: 1
          });
          if (a !== 0) return !0;
          if (o) {
            const l = {
              channel: "vscode:disablePromptForProtocolHandling",
              args: r.scheme === $.file ? "local" : "remote"
            };
            t.sendToFocused(l.channel, l.args), t.sendToOpeningWindow(l.channel, l.args);
          }
          return !1;
        }
        getWindowOpenableFromProtocolUrl(e) {
          if (e.path) {
            if (e.authority === $.file) {
              const t = F.file(e.fsPath);
              return mo(t) ? {
                workspaceUri: t
              } : {
                fileUri: t
              };
            } else if (e.authority === $.vscodeRemote) {
              const t = e.path.indexOf(Ue.sep, 1);
              let n, r;
              t !== -1 ? (n = e.path.substring(1, t), r = e.path.substring(t)) : (n = e.path.substring(1), r = "/");
              let s = e.query;
              const i = new URLSearchParams(e.query);
              i.get("windowId") === "_blank" && (i.delete("windowId"), s = i.toString());
              const a = F.from({
                scheme: $.vscodeRemote,
                authority: n,
                path: r,
                query: s,
                fragment: e.fragment
              });
              return mo(r) ? {
                workspaceUri: a
              } : /:[\d]+$/.test(r) ? {
                fileUri: a
              } : {
                folderUri: a
              };
            }
          }
        }
        async handleProtocolUrl(e, t, n, r, s, i) {
          if (this.logService.trace("app#handleProtocolUrl():", s.toString(!0), i), this.nativeHostMainService && (await h1e(s, this.productService, this.nativeHostMainService, this.logService))) return !0;
          const a = await r.route(s, i);
          if (a !== void 0) return a;
          s.scheme === this.productService.urlProtocol && s.path === "workspace" && (s = s.with({
            authority: "file",
            path: F.parse(s.query).path,
            query: ""
          }));
          let o = !1;
          const l = new URLSearchParams(s.query);
          i?.targetWindowId === void 0 && l.get("windowId") === "_blank" ? (this.logService.trace("app#handleProtocolUrl() found 'windowId=_blank' as parameter, setting shouldOpenInNewWindow=true:", s.toString(!0)), l.delete("windowId"), s = s.with({
            query: l.toString()
          }), o = !0) : q && e.getWindowCount() === 0 && (this.logService.trace("app#handleProtocolUrl() running on macOS with no window open, setting shouldOpenInNewWindow=true:", s.toString(!0)), o = !0);
          const d = l.get("continueOn");
          d !== null && (this.logService.trace("app#handleProtocolUrl() found 'continueOn' as parameter:", s.toString(!0)), l.delete("continueOn"), s = s.with({
            query: l.toString()
          }), this.environmentMainService.continueOn = d ?? void 0);
          const u = this.getWindowOpenableFromProtocolUrl(s);
          return u ? (await this.shouldBlockOpenable(u, e, t)) ? (this.logService.trace("app#handleProtocolUrl() protocol url was blocked:", s.toString(!0)), !0) : (this.logService.trace("app#handleProtocolUrl() opening protocol url as window:", u, s.toString(!0)), (await e.open({
            context: 6,
            cli: {
              ...this.environmentMainService.args
            },
            urisToOpen: [u],
            forceNewWindow: o,
            gotoLineMode: !0
          })).at(0)?.focus(), !0) : o ? (this.logService.trace("app#handleProtocolUrl() opening empty window and passing in protocol url:", s.toString(!0)), await (await e.open({
            context: 6,
            cli: {
              ...this.environmentMainService.args
            },
            forceNewWindow: !0,
            forceEmpty: !0,
            gotoLineMode: !0,
            remoteAuthority: Fc(s)
          })).at(0)?.ready(), n.open(s, i)) : (this.logService.trace("app#handleProtocolUrl(): not handled", s.toString(!0), i), !1);
        }
        setupSharedProcess(e, t, n, r) {
          const s = this.sharedProcess = this._register(this.mainInstantiationService.createInstance(T1, e, t, n, r));
          this._register(s.onDidCrash(() => this.windowsMainService?.sendToFocused("vscode:reportSharedProcessCrash")));
          const i = (async () => {
            this.logService.trace("Main->SharedProcess#connect");
            const o = await s.connect();
            return this.logService.trace("Main->SharedProcess#connect: connection established"), new jT(o, "main");
          })();
          return {
            sharedProcessReady: (async () => (await s.whenReady(), i))(),
            sharedProcessClient: i
          };
        }
        preWarmSharedProcessOnWindowCreate() {
          const e = process.env.CURSOR_PREWARM_SHARED_PROCESS;
          if (!!(e === "0" || e === "false")) return;
          const n = this.sharedProcess,
            r = this.windowsMainService;
          if (!n || !r) return;
          this.logService.trace("[SharedProcess] preWarm enabled: will spawn on first window create");
          const s = this._register(r.onDidOpenWindow(() => {
            s.dispose(), n.preWarm();
          }));
        }
        setupMcpProcess(e) {
          const t = this._register(this.mainInstantiationService.createInstance(E1, e));
          this._register(t.onDidCrash(() => this.logService.warn("[McpProcess] crashed; will attempt restart"))), this._register(t.onDidGiveUp(() => this.logService.error("[McpProcess] gave up after exceeding restart budget; renderer will fall back to legacy MCP path")));
          const n = this._register(Ket({
            onDidConnect: t.onDidConnect,
            clientFactory: r => new jT(r, "main"),
            onReconnect: r => this.logService.trace(`Main->McpProcess#onDidConnect: rebuilding MessagePortClient (#${r})`)
          }));
          return t.connectMain().catch(r => {
            this.logService.error("[McpProcess] initial main connect failed", r);
          }), n;
        }
        setupConversationSearchProcess() {
          return this._register(this.mainInstantiationService.createInstance(S1));
        }