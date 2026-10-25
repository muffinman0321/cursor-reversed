class us {
        constructor(e) {
          this.mode = e;
        }
        static isInstalled() {
          return !!(0, I.existsSync)(us.serviceExecutablePath()) || (0, I.existsSync)(us.serviceStatePath());
        }
        screenshot(e) {
          return this.callTool(e, "computer_use_screenshot", {});
        }
        click(e, t) {
          return this.callTool(e, "computer_use_click", {
            method: "coordinate",
            ...(void 0 !== t.coordinate && {
              x: t.coordinate.x,
              y: t.coordinate.y
            }),
            button: t.button,
            count: t.count,
            modifier_keys: t.modifierKeys
          });
        }
        scroll(e, t) {
          return this.callTool(e, "computer_use_scroll", {
            x: t.coordinate?.x,
            y: t.coordinate?.y,
            direction: t.direction,
            amount: t.amount,
            modifier_keys: t.modifierKeys
          });
        }
        move(e, t) {
          return this.callTool(e, "computer_use_mouse_move", {
            x: t.x,
            y: t.y
          });
        }
        mouseButton(e, t) {
          return this.callTool(e, "computer_use_mouse_button", {
            button: t.button,
            action: t.action
          });
        }
        drag(e, t) {
          return this.callTool(e, "computer_use_drag", {
            button: t.button,
            path: t.path,
            modifier_keys: t.modifierKeys
          });
        }
        typeText(e, t) {
          return this.callTool(e, "computer_use_typing", {
            value: t
          });
        }
        pressKey(e, t) {
          return this.callTool(e, "computer_use_press_key", {
            key: t.key,
            hold_duration_ms: t.holdDurationMs
          });
        }
        checkPermissions(e) {
          return this.callTool(e, "computer_use_check_permissions", {});
        }
        async startControl(e) {
          if ("remote" !== this.mode || void 0 !== this.activeSessionId) return;
          us.throwIfAborted(e.signal);
          const t = (0, et.randomUUID)(),
            r = await this.sendWithRelaunchRetry(e, () => ({
              id: us.requestID,
              method: "control/start",
              requestID: t,
              mode: this.mode
            }), "control/start");
          if (void 0 !== r.error) throw us.rpcError(r);
          if (void 0 === r.sessionId) throw new as("local-cua control/start returned no session");
          this.activeSessionId = r.sessionId;
        }
        async releaseControl(e) {
          const t = this.activeSessionId;
          if (void 0 !== t) {
            this.activeSessionId = void 0;
            try {
              const e = await us.readServiceState();
              if (void 0 === e) return;
              const r = await us.sendOnce(us.socketPathFrom(e), {
                id: us.requestID,
                method: "control/release",
                requestID: (0, et.randomUUID)(),
                mode: this.mode,
                sessionId: t
              }, us.defaultCallTimeoutMs);
              if (void 0 !== r.error) throw us.rpcError(r);
            } catch (t) {
              us.logger.warn(e, "local-cua control release failed", {
                error: cs(t)
              });
            }
          }
        }
        async callTool(e, t, r) {
          us.throwIfAborted(e.signal);
          const n = us.defaultCallTimeoutMs,
            s = await this.sendWithRelaunchRetry(e, () => {
              const e = Date.now() / 1e3,
                s = this.activeSessionId;
              return {
                id: us.requestID,
                method: "tools/call",
                requestID: (0, et.randomUUID)(),
                name: t,
                arguments: r,
                timeoutSeconds: n / 1e3,
                startedAtEpochSeconds: e,
                deadlineEpochSeconds: e + n / 1e3,
                mode: this.mode,
                ...(void 0 !== s && {
                  sessionId: s
                })
              };
            }, t);
          if (void 0 !== s.error) throw us.rpcError(s, t);
          const o = s.result;
          if (void 0 === o) throw new as(`local-cua tool ${t} returned no result`, {
            tool: t
          });
          if (o.isError) {
            const e = o.message.trim();
            throw new as(e.length > 0 ? e : `local-cua tool ${t} reported an error`, {
              tool: t,
              userFacing: e.length > 0
            });
          }
          return o;
        }
        async sendWithRelaunchRetry(e, t, r) {
          const n = us.defaultCallTimeoutMs,
            s = await this.ensureSocketPath(e);
          us.throwIfAborted(e.signal);
          try {
            return await us.sendOnce(s, t(), n, e.signal);
          } catch (s) {
            if (!us.isPreDeliveryConnectionError(s)) throw s;
            us.logger.warn(e, "local-cua callTool failed; relaunching and retrying", {
              tool: r,
              error: us.spawnErrorCode(s)
            });
            const o = await this.ensureSocketPath(e, !0);
            return us.throwIfAborted(e.signal), void 0 !== this.activeSessionId && (this.activeSessionId = void 0, await this.startControl(e)), await us.sendOnce(o, t(), n, e.signal);
          }
        }
        static rpcError(e, t) {
          return new as(e.error, {
            code: e.errorCode,
            userFacing: !0,
            tool: t
          });
        }
        async ensureSocketPath(e, t = !1) {
          if (us.throwIfAborted(e.signal), !t) {
            const e = await us.readServiceState();
            if (e) return us.socketPathFrom(e);
          }
          await this.launchAndWait(e);
          const r = await us.readServiceState();
          if (!r) throw new as("local-cua sidecar did not publish service.json after launch");
          return us.socketPathFrom(r);
        }
        async launchAndWait(e) {
          const t = us.serviceAppPath();
          us.logger.info(e, "launching local-cua sidecar", us.sidecarLaunchLogFields(t)), "1" === process.env[us.directLaunchEnv] ? await us.spawnSidecarProcess(e, us.serviceExecutablePath(), [], {
            detached: !0
          }) : await us.spawnSidecarProcess(e, "/usr/bin/open", ["-g", t]);
          const r = Date.now() + us.launchReadyTimeoutMs;
          for (; Date.now() < r;) {
            us.throwIfAborted(e.signal);
            const t = await us.readServiceState();
            if (t) try {
              if ("ok" in (await us.sendOnce(us.socketPathFrom(t), {
                id: us.requestID,
                method: "ping"
              }, 2e3, e.signal))) return;
            } catch {}
            await (0, Se.cb)(us.launchPollIntervalMs);
          }
          throw new as("local-cua sidecar did not become ready in time");
        }
        static isPreDeliveryConnectionError(e) {
          const t = cs(e);
          return "ENOENT" === t || "ECONNREFUSED" === t;
        }
        static appSupportDirectory() {
          const e = process.env[us.appSupportOverrideEnv];
          return e && e.length > 0 ? e : s.join(fe.homedir(), "Library", "Application Support", us.appSupportFolder);
        }
        static serviceStatePath() {
          return s.join(us.appSupportDirectory(), "service.json");
        }
        static serviceAppPath() {
          const e = process.env[us.serviceAppOverrideEnv];
          return e && e.length > 0 ? e : s.join(fe.homedir(), ".cursor", "cursor-computer-use", `${us.serviceAppBundleName}.app`);
        }
        static sidecarLaunchLogFields(e) {
          const t = `${us.serviceAppBundleName}.app`;
          return {
            appName: s.basename(e) === t ? t : "custom",
            appPathHash: (0, et.createHash)("sha256").update(e).digest("hex"),
            usingOverride: Boolean(process.env[us.serviceAppOverrideEnv])
          };
        }
        static spawnErrorCode(e) {
          return cs(e);
        }
        static socketError(e) {
          const t = cs(e);
          return new as(`local-cua RPC connection failed: ${t}`, {
            code: t
          });
        }
        static serviceExecutablePath() {
          return s.join(us.serviceAppPath(), "Contents", "MacOS", "CUCursorService");
        }
        static spawnSidecarProcess(e, t, r, n) {
          return new Promise((s, o) => {
            const i = (0, Bn.spawn)(t, [...r], {
                detached: !0 === n?.detached,
                stdio: "ignore"
              }),
              a = e => {
                o(new as(`local-cua sidecar launch failed: ${us.spawnErrorCode(e)}`));
              };
            i.once("error", a), i.once("spawn", () => {
              i.removeListener("error", a), i.on("error", t => {
                us.logger.warn(e, "local-cua sidecar process error after launch", {
                  error: us.spawnErrorCode(t)
                });
              }), i.unref(), s();
            });
          });
        }
        static async readServiceState() {
          try {
            const e = await (0, n.readFile)(us.serviceStatePath(), "utf8");
            return is.parseServiceState(e);
          } catch (e) {
            if (e instanceof Error && "code" in e && "ENOENT" === e.code) return;
            if (e instanceof Xn) return;
            throw new as("local-cua service state could not be read");
          }
        }
        static socketPathFrom(e) {
          return e.rpcSocketPath;
        }
        static abortError(e) {
          return e.reason instanceof Error ? e.reason : new as("local-cua RPC aborted");
        }
        static throwIfAborted(e) {
          if (e.aborted) throw us.abortError(e);
        }
        static sendOnce(e, t, r, n) {
          return n?.aborted ? Promise.reject(us.abortError(n)) : new Promise((s, o) => {
            let i = !1,
              a = [],
              c = 0,
              l = !1;
            const u = (0, Zn.createConnection)({
                path: e
              }),
              d = e => {
                i || (i = !0, clearTimeout(m), n?.removeEventListener("abort", p), u.destroy(), e());
              },
              p = () => {
                d(() => o(void 0 === n ? new as("local-cua RPC aborted") : us.abortError(n)));
              },
              m = setTimeout(() => {
                d(() => o(new as(`local-cua RPC timed out after ${r}ms`)));
              }, r);
            n?.addEventListener("abort", p, {
              once: !0
            }), n?.aborted ? p() : (u.on("connect", () => {
              u.write(`${JSON.stringify(t)}\n`, e => {
                null == e ? l = !0 : d(() => o(us.socketError(e)));
              });
            }), u.on("data", e => {
              const t = e.indexOf(10),
                r = c + (t < 0 ? e.length : t);
              if (r > is.responseMaxBytes) return void d(() => o(new as("local-cua RPC response exceeded the size limit")));
              if (t < 0) return a.push(e), void (c += e.length);
              a.push(e.subarray(0, t));
              const n = Buffer.concat(a, r);
              a = [], c = 0;
              try {
                const e = is.parseResponse({
                  line: n,
                  expectedID: us.requestID
                });
                d(() => s(e));
              } catch (e) {
                d(() => o(e));
              }
            }), u.on("error", e => {
              d(l ? () => o(new as("local-cua RPC connection failed after request delivery")) : () => o(us.socketError(e)));
            }), u.on("close", () => {
              const e = c > 0 ? "local-cua RPC response ended without a newline" : l ? "local-cua RPC connection closed after request delivery" : "local-cua RPC connection closed";
              d(() => o(new as(e)));
            }));
          });
        }
      }
      us.logger = (0, x.h)("local-cua:rpc"), us.serviceAppBundleName = "Cursor Computer Use", us.appSupportFolder = "cursor-computer-use", us.appSupportOverrideEnv = "CUA_APP_SUPPORT_DIR", us.serviceAppOverrideEnv = "CUA_SERVICE_APP", us.directLaunchEnv = "CUA_DIRECT_LAUNCH", us.defaultCallTimeoutMs = 45e3, us.launchReadyTimeoutMs = 8e3, us.launchPollIntervalMs = 200, us.requestID = 1;
      var ds = r(5393),
        ps = r(98995),
        ms = r.t(ps, 2),
        hs = r(73136);
      const fs = "mac-webp-runtime.cjs";
      const gs = () => {
        const e = Error.prepareStackTrace;
        try {
          Error.prepareStackTrace = (e, t) => t;
          const e = new Error().stack,
            t = Array.isArray(e) ? e[0]?.getFileName() : void 0;
          return function () {
            const e = ms,
              t = e.createRequire ?? e.default?.createRequire;
            if ("function" != typeof t) throw new Error("node:module createRequire is unavailable");
            return t;
          }()("string" == typeof t && t.length > 0 ? t : (0, s.join)(process.cwd(), "package.json"));
        } finally {
          Error.prepareStackTrace = e;
        }
      };
      let ys;
      function ws() {
        return ys ??= gs(), ys;
      }
      function vs() {
        const e = [],
          t = new Set(),
          r = r => {
            t.has(r) || (t.add(r), e.push(r));
          };
        for (const e of function () {
          const e = Error.prepareStackTrace;
          try {
            Error.prepareStackTrace = (e, t) => t;
            const e = new Error().stack;
            if (!Array.isArray(e)) return [];
            const t = [];
            for (const r of e) {
              const e = r.getFileName();
              "string" == typeof e && e.length > 0 && t.push(e);
            }
            return t;
          } finally {
            Error.prepareStackTrace = e;
          }
        }()) {
          const t = (0, s.dirname)((n = e).startsWith("file:") ? (0, hs.fileURLToPath)(n) : n);
          r((0, s.join)(t, fs)), r((0, s.join)(t, "..", "..", "src", "computer-use", fs));
        }
        var n;
        "string" == typeof process.argv[1] && process.argv[1].length > 0 && r((0, s.join)((0, s.dirname)(process.argv[1]), fs)), r((0, s.join)(process.cwd(), "src", "computer-use", fs)), r((0, s.join)(process.cwd(), "computer-use", fs));
        try {
          const e = (0, s.dirname)(ws().resolve("@anysphere/local-exec/package.json"));
          r((0, s.join)(e, "src", "computer-use", fs)), r((0, s.join)(e, "dist", "computer-use", fs));
        } catch {}
        for (const t of e) try {
          const e = ws()(t);
          if ("function" == typeof e.importFile) return e.importFile.bind(e);
        } catch {}
        throw new Error("mac-webp runtime importer was not found next to the bundle");
      }
      let _s;
      function bs() {
        const e = globalThis.__MAC_WEBP_IMPORT__;
        return "function" == typeof e ? e : (_s ??= vs(), _s);
      }
      function Ss(...e) {
        return t = ["@jsquash", "webp", ...e].join("/"), ws().resolve(t);
        var t;
      }
      const ks = [["decode.js"], ["utils.js"], ["meta.js"], ["codec", "dec", "webp_dec.js"], ["codec", "dec", "webp_dec.wasm"], ["codec", "enc", "webp_enc.js"], ["codec", "enc", "webp_enc.wasm"]];
      async function Is(...e) {
        return await (t = (0, hs.pathToFileURL)(Ss(...e)).href, bs()(t));
        var t;
      }
      const xs = e => {
          let t;
          return () => {
            if (void 0 === t) {
              const r = e();
              r.catch(() => {
                t === r && (t = void 0);
              }), t = r;
            }
            return t;
          };
        },
        Es = xs(async () => {
          const e = await Is("decode.js");
          return await e.init({
            wasmBinary: await I.promises.readFile(Ss("codec", "dec", "webp_dec.wasm"))
          }), e;
        }),
        Cs = xs(async () => {
          const [e, t, r] = await Promise.all([Is("utils.js"), Is("meta.js"), Is("codec", "enc", "webp_enc.js")]);
          return {
            module: await e.initEmscriptenModule(r.default, void 0, {
              wasmBinary: await I.promises.readFile(Ss("codec", "enc", "webp_enc.wasm"))
            }),
            defaultOptions: t.defaultOptions
          };
        }),
        Ts = async e => {
          const t = await Es(),
            r = await t.default(e);
          return {
            data: new Uint8Array(r.data.buffer, r.data.byteOffset, r.data.byteLength),
            width: r.width,
            height: r.height
          };
        },
        Ps = async (e, t) => {
          const {
              module: r,
              defaultOptions: n
            } = await Cs(),
            s = new Uint8ClampedArray(e.data.buffer, e.data.byteOffset, e.data.byteLength);
          return Buffer.from(r.encode(s, e.width, e.height, {
            ...n,
            ...t
          }));
        },
        As = "image/png",
        Js = {
          async normalize(e) {
            if (e.mimeType !== As) throw new Error(`Mac screenshot must be ${As}, received ${e.mimeType}`);
            const t = await (0, ds.I)(),
              r = await t.read(Buffer.from(e.data, "base64"));
            var n;
            return (await (n = {
              data: r.bitmap.data,
              width: r.bitmap.width,
              height: r.bitmap.height
            }, Ps(n, {
              lossless: 1,
              exact: 1
            }))).toString("base64");
          }
        };
      class Rs {
        constructor({
          ctx: e,
          actions: t,
          sidecar: r
        }) {
          this.startTime = Date.now(), this.geometryPrimed = !1, this.actionCount = 0, this.hasCompletedActuation = !1, this.staleAfterWait = !1, this.ctx = e, this.actions = t, this.sidecar = r;
        }
        async execute() {
          const e = this.actions.some(e => Rs.isInputAction(e.action.case));
          try {
            this.throwIfAborted(), e && (await this.sidecar.startControl(this.ctx));
            for (const e of this.actions) {
              this.throwIfAborted();
              const t = e.action;
              if (void 0 === t.case) throw new Error("Computer use action case is undefined");
              switch (this.actionCount += 1, t.case) {
                case "screenshot":
                case "cursorPosition":
                  await this.captureScreen();
                  break;
                case "click":
                  void 0 !== t.value.coordinate && (await this.ensureGeometryCached()), this.recordActuation(await this.sidecar.click(this.ctx, {
                    coordinate: t.value.coordinate,
                    button: Rs.mouseButtonName(t.value.button),
                    count: t.value.count > 0 ? t.value.count : 1,
                    modifierKeys: t.value.modifierKeys
                  }), t.value.coordinate);
                  break;
                case "scroll":
                  void 0 !== t.value.coordinate && (await this.ensureGeometryCached()), this.recordActuation(await this.sidecar.scroll(this.ctx, {
                    coordinate: t.value.coordinate,
                    direction: Rs.scrollDirectionName(t.value.direction),
                    amount: t.value.amount > 0 ? t.value.amount : 3,
                    modifierKeys: t.value.modifierKeys
                  }), t.value.coordinate);
                  break;
                case "mouseMove":
                  if (void 0 === t.value.coordinate) throw new Error("MouseMoveAction requires coordinate");
                  await this.ensureGeometryCached(), this.recordActuation(await this.sidecar.move(this.ctx, {
                    x: t.value.coordinate.x,
                    y: t.value.coordinate.y
                  }), t.value.coordinate);
                  break;
                case "mouseDown":
                  this.recordActuation(await this.sidecar.mouseButton(this.ctx, {
                    button: Rs.mouseButtonName(t.value.button),
                    action: "down"
                  }));
                  break;
                case "mouseUp":
                  this.recordActuation(await this.sidecar.mouseButton(this.ctx, {
                    button: Rs.mouseButtonName(t.value.button),
                    action: "up"
                  }));
                  break;
                case "drag":
                  {
                    const e = t.value.path.map(e => ({
                      x: e.x,
                      y: e.y
                    }));
                    await this.ensureGeometryCached(), this.recordActuation(await this.sidecar.drag(this.ctx, {
                      button: Rs.mouseButtonName(t.value.button),
                      path: e,
                      modifierKeys: t.value.modifierKeys
                    }), e.at(-1));
                    break;
                  }
                case "type":
                  this.recordActuation(await this.sidecar.typeText(this.ctx, t.value.text));
                  break;
                case "key":
                  if (t.value.stroke === Rn.EB.DOWN || t.value.stroke === Rn.EB.UP) throw new Error("Held keys (KeyAction.stroke DOWN/UP) are not supported by the macOS computer-use sidecar; use hold_duration_ms");
                  this.recordActuation(await this.sidecar.pressKey(this.ctx, {
                    key: t.value.key,
                    holdDurationMs: t.value.holdDurationMs
                  }));
                  break;
                case "wait":
                  await this.delay(Math.max(0, t.value.durationMs)), this.staleAfterWait = !0;
                  break;
                default:
                  {
                    const e = t;
                    throw new Error(`Unknown computer use action: ${JSON.stringify(e)}`);
                  }
              }
            }
            this.throwIfAborted(), (void 0 === this.screenshot || this.staleAfterWait) && (await this.captureScreen()), this.throwIfAborted();
            const t = await this.normalizeRetainedScreenshots();
            return t.screenshotFailed && !this.hasCompletedActuation ? this.screenshotUnavailableResult(t.failureReason) : (this.throwIfAborted(), new Rn.ks({
              result: {
                case: "success",
                value: new Rn.Wd({
                  actionCount: this.actionCount,
                  durationMs: Date.now() - this.startTime,
                  screenshot: t.screenshot,
                  cursorPosition: this.cursor,
                  log: t.screenshotFailed ? "Screenshot unavailable" : void 0
                })
              }
            }));
          } catch (e) {
            return this.ctx.signal.aborted ? this.abortedResult() : this.errorResult(e);
          } finally {
            e && (await this.sidecar.releaseControl(this.ctx));
          }
        }
        static isInputAction(e) {
          switch (e) {
            case "click":
            case "scroll":
            case "mouseMove":
            case "mouseDown":
            case "mouseUp":
            case "drag":
            case "type":
            case "key":
              return !0;
            default:
              return !1;
          }
        }
        async captureScreen() {
          const e = await this.sidecar.screenshot(this.ctx);
          this.screenshot = e.screenshot, this.cursor = Rs.cursorFromResult(e) ?? this.cursor, this.geometryPrimed = !0, this.staleAfterWait = !1;
        }
        async ensureGeometryCached() {
          this.geometryPrimed || (await this.captureScreen());
        }
        recordActuation(e, t) {
          this.screenshot = e.screenshot, this.hasCompletedActuation = !0, this.staleAfterWait = !1, void 0 !== e.screenshot && (this.geometryPrimed = !0), this.cursor = Rs.cursorFromResult(e) ?? Rs.coordinateFromPoint(t) ?? this.cursor;
        }
        async errorResult(e) {
          let t;
          if (Rs.logger.error(this.ctx, "local-cua execute failed", void 0, {
            error: cs(e)
          }), !function (e) {
            return e instanceof as && ("computer_use_screenshot" === e.tool || "permission_required" === e.code);
          }(e)) try {
            const e = await this.sidecar.screenshot(this.ctx);
            t = (await this.normalizeScreenshot(e.screenshot, "error")).data;
          } catch (e) {
            Rs.logger.warn(this.ctx, "local-cua error screenshot capture failed", {
              error: cs(e)
            });
          }
          const r = function (e) {
            if (e instanceof as && e.userFacing && e.message.trim().length > 0 && !ls(e.message)) return e.message.trim();
          }(e);
          return new Rn.ks({
            result: {
              case: "error",
              value: new Rn.Jb({
                error: void 0 === r ? "Computer use failed" : `Computer use failed: ${r}`,
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime,
                screenshot: t
              })
            }
          });
        }
        screenshotUnavailableResult(e) {
          return new Rn.ks({
            result: {
              case: "error",
              value: new Rn.Jb({
                error: "Screenshot unavailable",
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime,
                log: e
              })
            }
          });
        }
        abortedResult() {
          return new Rn.ks({
            result: {
              case: "error",
              value: new Rn.Jb({
                error: "Computer use aborted",
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime
              })
            }
          });
        }
        static mouseButtonName(e) {
          return Rs.mouseButtonNames[e] ?? "left";
        }
        static scrollDirectionName(e) {
          return Rs.scrollDirectionNames[e] ?? "down";
        }
        async normalizeRetainedScreenshots() {
          const e = await this.normalizeScreenshot(this.screenshot, "post-action");
          return {
            screenshot: e.data,
            screenshotFailed: void 0 === this.screenshot || e.failed,
            failureReason: void 0 === this.screenshot ? "sidecar returned no image" : e.reason
          };
        }
        async normalizeScreenshot(e, t) {
          if (void 0 === e) return {
            failed: !1
          };
          try {
            return {
              data: await Js.normalize(e),
              failed: !1
            };
          } catch (r) {
            const n = cs(r);
            return Rs.logger.error(this.ctx, "local-cua screenshot conversion failed", void 0, {
              frame: t,
              error: n
            }), "image/png" === e.mimeType && e.data.length > 0 ? {
              data: e.data,
              failed: !1
            } : {
              failed: !0,
              reason: n
            };
          }
        }
        static coordinateFromPoint(e) {
          if (void 0 !== e && Number.isFinite(e.x) && Number.isFinite(e.y)) return new Rn.xp({
            x: Math.round(e.x),
            y: Math.round(e.y)
          });
        }
        static cursorFromResult(e) {
          const t = e.structuredContent;
          if ("object" != typeof t || null === t || !("cursor" in t)) return;
          const r = t.cursor;
          return "object" == typeof r && null !== r && "x" in r && "y" in r && "number" == typeof r.x && "number" == typeof r.y && Number.isFinite(r.x) && Number.isFinite(r.y) ? new Rn.xp({
            x: Math.round(r.x),
            y: Math.round(r.y)
          }) : void 0;
        }
        throwIfAborted() {
          if (this.ctx.signal.aborted) throw this.ctx.signal.reason ?? new Error("Computer use aborted");
        }
        delay(e) {
          return this.throwIfAborted(), new Promise((t, r) => {
            const n = () => {
                clearTimeout(s), r(this.ctx.signal.reason ?? new Error("Computer use aborted"));
              },
              s = setTimeout(() => {
                this.ctx.signal.removeEventListener("abort", n), t();
              }, e);
            this.ctx.signal.addEventListener("abort", n, {
              once: !0
            }), this.ctx.signal.aborted && n();
          });
        }
      }
      Rs.logger = (0, x.h)("local-cua:actions"), Rs.mouseButtonNames = {
        [Rn.w3.UNSPECIFIED]: "left",
        [Rn.w3.LEFT]: "left",
        [Rn.w3.RIGHT]: "right",
        [Rn.w3.MIDDLE]: "middle",
        [Rn.w3.BACK]: "left",
        [Rn.w3.FORWARD]: "left"
      }, Rs.scrollDirectionNames = {
        [Rn.Dh.UNSPECIFIED]: "down",
        [Rn.Dh.UP]: "up",
        [Rn.Dh.DOWN]: "down",
        [Rn.Dh.LEFT]: "left",
        [Rn.Dh.RIGHT]: "right"
      };
      s.join("Contents", "MacOS", "CUCursorService");
      var Bs,
        Ms = r(19260);
      !function (e) {
        e.Write = "write", e.Read = "read", e.Shell = "shell", e.Delete = "delete", e.Mcp = "mcp";
      }(Bs || (Bs = {}));
      var qs = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Os = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class Ds {
        constructor(e, t, r, n, s) {
          this.pendingDecisionProvider = e, this.fileChangeTracker = t, this.permissionsService = r, this.workspacePath = n, this.onDeleteForAiTracking = s;
        }
        async execute(e, t) {
          const r = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            qs(r, (0, E.VI)(e.withName("LocalDeleteExecutor.execute")), !1);
            const s = t.path;
            if ("" === s.trim()) return new Ms.Pi({
              result: {
                case: "error",
                value: new Ms.GU({
                  path: s,
                  error: B
                })
              }
            });
            const o = (0, R.o1)(s, this.workspacePath),
              i = await this.permissionsService.shouldBlockWrite(e, o, "");
            if (i) {
              const e = await xt(i, {
                onNeedsApproval: async (e, t) => null,
                onUserRejected: e => new Ms.Pi({
                  result: {
                    case: "rejected",
                    value: new Ms.iq({
                      path: o,
                      reason: e || ""
                    })
                  }
                }),
                onPermissionDenied: (e, t) => new Ms.Pi({
                  result: {
                    case: "permissionDenied",
                    value: new Ms.QG({
                      path: o,
                      clientVisibleError: e,
                      isReadonly: t?.isReadonly ?? !1
                    })
                  }
                })
              });
              if (null !== e) return e;
            }
            const a = await this.pendingDecisionProvider.requestApproval({
              type: Bs.Delete,
              details: {
                path: o
              },
              toolCallId: t.toolCallId
            });
            if (!a.approved) return new Ms.Pi({
              result: {
                case: "rejected",
                value: new Ms.iq({
                  path: o,
                  reason: a.reason || ""
                })
              }
            });
            let c;
            try {
              c = await (0, n.stat)(o);
            } catch (e) {
              return "ENOENT" === e.code ? new Ms.Pi({
                result: {
                  case: "fileNotFound",
                  value: new Ms.n0({
                    path: o
                  })
                }
              }) : new Ms.Pi({
                result: {
                  case: "error",
                  value: new Ms.GU({
                    path: o,
                    error: e.message
                  })
                }
              });
            }
            if (!c.isFile()) {
              const e = c.isDirectory() ? "directory" : "other";
              return new Ms.Pi({
                result: {
                  case: "notFile",
                  value: new Ms.LX({
                    path: o,
                    actualType: e
                  })
                }
              });
            }
            const l = c.size;
            let u;
            if (l <= it) try {
              u = await (0, ke.yR)(o);
            } catch {}
            const d = u ?? "",
              p = await (0, n.stat)(o).catch(() => {});
            if (p?.dev !== c.dev || p.ino !== c.ino) return new Ms.Pi({
              result: {
                case: "error",
                value: new Ms.GU({
                  path: o,
                  error: "File changed while deleting; nothing was removed"
                })
              }
            });
            try {
              await (0, n.unlink)(o);
            } catch (e) {
              return "EACCES" === e.code ? new Ms.Pi({
                result: {
                  case: "permissionDenied",
                  value: new Ms.QG({
                    path: o,
                    clientVisibleError: "Permission denied"
                  })
                }
              }) : "EBUSY" === e.code ? new Ms.Pi({
                result: {
                  case: "fileBusy",
                  value: new Ms.vX({
                    path: o
                  })
                }
              }) : new Ms.Pi({
                result: {
                  case: "error",
                  value: new Ms.GU({
                    path: o,
                    error: e.message
                  })
                }
              });
            }
            if (this.fileChangeTracker && void 0 !== u) {
              const e = t.toolCallId ? {
                toolCallId: t.toolCallId
              } : void 0;
              await this.fileChangeTracker.trackChange(o, u, void 0, e);
            }
            return this.onDeleteForAiTracking && this.onDeleteForAiTracking({
              path: o
            }).catch(() => {}), new Ms.Pi({
              result: {
                case: "success",
                value: new Ms.fl({
                  path: o,
                  deletedFile: o,
                  fileSize: BigInt(l),
                  prevContent: d
                })
              }
            });
          } catch (e) {
            r.error = e, r.hasError = !0;
          } finally {
            Os(r);
          }
        }
      }
      var Ns = r(34175);