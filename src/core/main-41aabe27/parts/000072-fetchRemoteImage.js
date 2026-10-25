async fetchRemoteImage(e, t) {
          let n;
          try {
            n = new URL(t);
          } catch {
            return;
          }
          if (!(n.protocol !== "http:" && n.protocol !== "https:")) try {
            const r = await QA.fetch(n.toString(), {
              credentials: "omit",
              signal: AbortSignal.timeout($t.REMOTE_IMAGE_TIMEOUT_MS)
            });
            if (!r.ok || !r.headers.get("content-type")?.toLowerCase().startsWith("image/") || Number(r.headers.get("content-length")) > $t.MAX_REMOTE_IMAGE_BYTES) return;
            const a = new Uint8Array(await r.arrayBuffer());
            return a.byteLength > $t.MAX_REMOTE_IMAGE_BYTES ? void 0 : ie.wrap(a);
          } catch (r) {
            const s = r instanceof Error ? r.name : "unknown";
            this.logService.error(`[image] Failed fetching remote image (${s})`);
            return;
          }
        }
        async captureLocalListeningPorts(e) {
          try {
            if (Be) {
              const [t, n] = await Promise.all([Jt.promises.readFile("/proc/net/tcp", "utf8"), Jt.promises.readFile("/proc/net/tcp6", "utf8")]);
              return {
                status: "complete",
                ports: c$(t, n)
              };
            }
            if (q) return await this.captureListeningPortsWithCommand("/usr/sbin/lsof", ["-nP", "-iTCP", "-sTCP:LISTEN", "-F0n"], yHe, !0);
            if (ee) {
              const [t, n] = await Promise.all([this.captureListeningPortsWithCommand("netstat.exe", ["-ano"], wHe, !1), this.captureRunningWslListeningPorts()]);
              return t.status === "unavailable" && n.length === 0 ? {
                status: "unavailable"
              } : {
                status: "complete",
                ports: l$(t.status === "complete" ? t.ports : [], n)
              };
            }
          } catch (t) {
            this.logService.trace(`NativeHostMainService: local listener snapshot unavailable (${t instanceof Error ? t.name : "unknown"})`);
          }
          return {
            status: "unavailable"
          };
        }
        captureListeningPortsWithCommand(e, t, n, r) {
          return MHe(Th, e, t, n, r, $t.LISTENING_PORTS_SNAPSHOT_TIMEOUT_MS);
        }
        captureRunningWslListeningPorts() {
          return new Promise(e => {
            Th("wsl.exe", ["--list", "--running", "--quiet"], {
              encoding: "utf16le",
              maxBuffer: 64 * 1024,
              timeout: $t.LISTENING_PORTS_SNAPSHOT_TIMEOUT_MS,
              windowsHide: !0
            }, (t, n) => {
              if (t || typeof n != "string") {
                e([]);
                return;
              }
              const r = JV(n).slice(0, $t.MAX_WSL_DISTROS_FOR_PORT_SNAPSHOT);
              if (r.length === 0) {
                e([]);
                return;
              }
              Promise.all(r.map(s => this.captureWslDistroListeningPorts(s))).then(s => e(l$(...s))).catch(() => e([]));
            });
          });
        }
        captureWslDistroListeningPorts(e) {
          return new Promise(t => {
            Th("wsl.exe", ["-d", e, "-e", "sh", "-c", "cat /proc/net/tcp /proc/net/tcp6"], {
              encoding: "utf8",
              maxBuffer: 1024 * 1024,
              timeout: $t.LISTENING_PORTS_SNAPSHOT_TIMEOUT_MS,
              windowsHide: !0
            }, (n, r) => {
              if (n || typeof r != "string" || r.trim() === "") {
                t([]);
                return;
              }
              t(c$(r));
            });
          });
        }
        async probeLocalServer(e, t) {
          let n;
          try {
            n = new URL(t);
          } catch {
            return {
              reachable: !1
            };
          }
          if (n.protocol !== "http:" && n.protocol !== "https:" || !a$(F.parse(n.origin))) return {
            reachable: !1
          };
          const [r, s] = await Promise.all([this.fetchLocalRootFacts(n.origin), this.isCdpDiscoveryEndpoint(n.origin)]);
          return r ? {
            reachable: !0,
            ...r,
            isCdpDiscoveryEndpoint: s
          } : {
            reachable: !1
          };
        }
        fetchLocalRootFacts(e) {
          return new Promise(t => {
            let n;
            try {
              n = QA.request({
                method: "GET",
                url: e + "/",
                redirect: "manual",
                cache: "no-store",
                useSessionCookies: !1
              });
            } catch {
              t(void 0);
              return;
            }
            let r = !1;
            const s = setTimeout(() => {
                n.abort(), i(void 0);
              }, $t.LOCAL_SERVER_PROBE_TIMEOUT_MS),
              i = o => {
                r || (r = !0, clearTimeout(s), t(o));
              };
            let a = 0;
            n.on("redirect", (o, l, d) => {
              let u;
              try {
                u = new URL(d);
              } catch {}
              if (!u || ++a > $t.LOCAL_SERVER_PROBE_MAX_REDIRECTS || !a$(F.parse(u.origin))) {
                n.abort(), i({
                  statusCode: o,
                  mediaType: void 0,
                  looksLikeHtmlDocument: !1
                });
                return;
              }
              n.followRedirect();
            }), n.on("response", o => {
              const l = o.statusCode,
                d = o.headers["content-type"],
                u = d$(Array.isArray(d) ? d[0] : d),
                m = [];
              let f = 0;
              const v = () => i({
                statusCode: l,
                mediaType: u,
                looksLikeHtmlDocument: EHe(Buffer.concat(m).subarray(0, $t.LOCAL_SERVER_PROBE_SNIFF_BYTES))
              });
              o.on("data", T => {
                m.push(T), f += T.byteLength, f >= $t.LOCAL_SERVER_PROBE_SNIFF_BYTES && (n.abort(), v());
              }), o.on("end", v), o.on("error", v);
            }), n.on("error", () => i(void 0)), n.end();
          });
        }
        async isCdpDiscoveryEndpoint(e) {
          try {
            const t = await QA.fetch(`${e}/json/version`, {
              credentials: "omit",
              cache: "no-store",
              redirect: "manual",
              signal: AbortSignal.timeout($t.CDP_DISCOVERY_PROBE_TIMEOUT_MS)
            });
            if (!t.ok || d$(t.headers.get("content-type")) !== "application/json" || Number(t.headers.get("content-length")) > $t.CDP_DISCOVERY_MAX_BYTES) return !1;
            const r = Buffer.from(await t.arrayBuffer());
            if (r.byteLength > $t.CDP_DISCOVERY_MAX_BYTES) return !1;
            const s = JSON.parse(r.toString("utf8"));
            return typeof s?.webSocketDebuggerUrl == "string" || typeof s?.Browser == "string";
          } catch {
            return !1;
          }
        }
        async writeClipboardText(e, t, n) {
          return ba.writeText(t, n);
        }
        async readClipboardFindText(e) {
          return ba.readFindText();
        }
        async writeClipboardFindText(e, t) {
          return ba.writeFindText(t);
        }
        async writeClipboardBuffer(e, t, n, r) {
          return ba.writeBuffer(t, Buffer.from(n.buffer), r);
        }
        async readClipboardBuffer(e, t) {
          return ie.wrap(ba.readBuffer(t));
        }
        async hasClipboard(e, t, n) {
          return ba.has(t, n);
        }
        async newWindowTab() {
          await this.windowsMainService.open({
            context: 5,
            cli: this.environmentMainService.args,
            forceNewTabbedWindow: !0,
            forceEmpty: !0,
            remoteAuthority: this.environmentMainService.args.remote || void 0
          });
        }
        async showPreviousWindowTab() {
          Sh.sendActionToFirstResponder("selectPreviousTab:");
        }
        async showNextWindowTab() {
          Sh.sendActionToFirstResponder("selectNextTab:");
        }
        async moveWindowTabToNewWindow() {
          Sh.sendActionToFirstResponder("moveTabToNewWindow:");
        }
        async mergeAllWindowTabs() {
          Sh.sendActionToFirstResponder("mergeAllWindows:");
        }
        async toggleWindowTabsBar() {
          Sh.sendActionToFirstResponder("toggleTabBar:");
        }
        async updateTouchBar(e, t) {
          this.codeWindowById(e)?.updateTouchBar(t);
        }
        async notifyReady(e) {
          this.codeWindowById(e)?.setReady();
        }
        async relaunch(e, t) {
          return this.lifecycleMainService.relaunch(t);
        }
        async reload(e, t) {
          const n = this.codeWindowById(e);
          if (n) {
            if (sr(n.openedWorkspace)) {
              const r = n.openedWorkspace.configPath;
              if (r.scheme === $.file && (await this.workspacesManagementMainService.resolveLocalWorkspace(r))?.transient) {
                await this.openWindow(n.id, {
                  forceReuseWindow: !0
                });
                return;
              }
            }
            return this.lifecycleMainService.reload(n, t?.disableExtensions !== void 0 || t?.hmr !== void 0 ? {
              _: [],
              "disable-extensions": t.disableExtensions,
              hmr: t.hmr
            } : void 0);
          }
        }
        async destroyWindowNoFallback(e, t) {
          return this.codeWindowById(t?.targetWindowId)?.win?.destroy();
        }
        async closeWindowNoFallback(e, t) {
          return this.codeWindowById(t?.targetWindowId)?.close();
        }
        async closeWindow(e, t) {
          return this.windowById(t?.targetWindowId, e)?.win?.close();
        }
        async quit(e) {
          const t = this.windowsMainService.getLastActiveWindow();
          t?.isExtensionDevelopmentHost && this.windowsMainService.getWindowCount() > 1 && t.win ? t.win.close() : this.lifecycleMainService.quit();
        }
        async exit(e, t) {
          await this.lifecycleMainService.kill(t);
        }
        async openGlassWindow(e, t) {
          const {
            classic: n,
            ...r
          } = this.environmentMainService.args;
          await this.windowsMainService.open({
            context: 5,
            cli: {
              ...r,
              glass: !0,
              "new-window": !0
            },
            forceNewWindow: !0,
            forceEmpty: !0,
            allowAdditionalGlassWindow: t?.forceNewWindow === !0,
            glassLaunchIntent: t?.glassLaunchIntent
          });
        }
        async cursorFocusOrOpenEditorWindow(e) {
          const t = this.windowsMainService.getWindows().find(i => i.config?.glass !== !0);
          if (t) return t.focus({
            force: !0
          }), !0;
          const {
            glass: n,
            classic: r,
            ...s
          } = this.environmentMainService.args;
          return await this.windowsMainService.open({
            context: 5,
            contextWindowId: e,
            cli: {
              ...s,
              classic: !0,
              glass: !1
            },
            forceNewWindow: !0,
            forceEmpty: !0
          }), !0;
        }
        async openGlassWindowAsNewUser(e) {
          const t = L(nM(), `cursor-new-user-${Date.now()}`),
            n = process.argv.slice(1).filter(i => !i.startsWith("--user-data-dir") && i !== "--glass" && i !== "--classic");
          n.push(`--user-data-dir=${t}`, "--glass");
          const r = n.indexOf(".");
          r !== -1 && (n[r] = xn("."));
          const s = q ? f$("open", ["-n", "-a", process.execPath, "--args", ...n], {
            detached: !0,
            stdio: "ignore"
          }) : f$(process.execPath, n, {
            detached: !0,
            stdio: "ignore"
          });
          s.on("error", i => this.logService.error("[openGlassWindowAsNewUser] spawn failed", i)), s.unref();
        }
        async resolveProxy(e, t) {
          return this.codeWindowById(e)?.win?.webContents?.session?.resolveProxy(t);
        }
        async lookupAuthorization(e, t) {
          return this.proxyAuthService.lookupAuthorization(t);
        }
        async lookupKerberosAuthorization(e, t) {
          return this.requestService.lookupKerberosAuthorization(t);
        }
        async loadCertificates(e) {
          return this.requestService.loadCertificates();
        }
        findFreePort(e, t, n, r, s = 1) {
          return $je(t, n, r, s);
        }
        async openDevTools(e, t) {
          this.windowById(t?.targetWindowId, e)?.webContents?.openDevTools(t?.mode ? {
            mode: t.mode,
            activate: t.activate
          } : void 0);
        }
        async toggleDevTools(e, t) {
          this.windowById(t?.targetWindowId, e)?.webContents?.toggleDevTools();
        }
        async openGPUInfoWindow(e) {
          const t = this.codeWindowById(e);
          if (t) {
            if (typeof this.gpuInfoWindowId != "number") {
              const n = this.instantiationService.invokeFunction(Tk, lo(), {
                forceNativeTitlebar: !0,
                hideBecauseShadowWindow: !1
              });
              n.backgroundColor = void 0;
              const r = new kh(n);
              r.setMenuBarVisibility(!1), r.loadURL("chrome://gpu"), r.once("ready-to-show", () => r.show()), r.once("close", () => this.gpuInfoWindowId = void 0), t.win?.on("close", () => {
                this.gpuInfoWindowId && (kh.fromId(this.gpuInfoWindowId)?.close(), this.gpuInfoWindowId = void 0);
              }), this.gpuInfoWindowId = r.id;
            }
            if (typeof this.gpuInfoWindowId == "number") {
              const n = kh.fromId(this.gpuInfoWindowId);
              n?.isMinimized() && n?.restore(), n?.focus();
            }
          }
        }
        async openDevToolsWindow(e, t) {
          if (!this.codeWindowById(e)) return;
          const r = this.instantiationService.invokeFunction(Tk, lo(), {
            forceNativeTitlebar: !0,
            hideBecauseShadowWindow: !1
          });
          r.backgroundColor = void 0;
          const s = new kh(r);
          s.setMenuBarVisibility(!1), s.loadURL(t), s.once("ready-to-show", () => s.show());
        }
        async reloadWindowCSS(e) {
          const t = this.codeWindowById(e);
          if (!t || !t.win) throw new Error();
          if (!this.cssDevelopmentService.isEnabled) throw new Error("CSS Dev is not enabled");
          const n = await this.cssDevelopmentService.getCssModules(!0);
          return t.config && (t.config.cssModules = n), Object.fromEntries(n);
        }
        async profileRenderer(e, t, n) {
          const r = this.codeWindowById(e);
          if (!r || !r.win) throw new Error();
          return await new xS(r.win, t, this.logService).inspect(n);
        }
        async windowsGetStringRegKey(e, t, n, r) {
          if (!ee) return;
          const s = await import("@vscode/windows-registry");
          try {
            return s.GetStringRegKey(t, n, r);
          } catch {
            return;
          }
        }
        windowById(e, t) {
          return this.codeWindowById(e) ?? this.auxiliaryWindowById(e) ?? this.codeWindowById(t);
        }
        codeWindowById(e) {
          if (typeof e == "number") return this.windowsMainService.getWindowById(e);
        }
        auxiliaryWindowById(e) {
          if (typeof e != "number") return;
          const t = tM.fromId(e);
          if (t) return this.auxiliaryWindowsMainService.getWindowByWebContents(t);
        }