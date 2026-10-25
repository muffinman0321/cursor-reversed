class yue {
        constructor(e) {
          this.events = [], this.recordingStartTime = 0, this.lastKnownPosition = {
            x: 0,
            y: 0
          }, this.isRunning = !1, this.pending = Promise.resolve();
          const t = e.displayNum ?? 1;
          this.env = {
            DISPLAY: `:${t}`
          }, this.scaler = new fue(e.resolution);
        }
        async start() {
          this.events = [], this.recordingStartTime = Date.now(), this.isRunning = !0, this.pending = Promise.resolve();
          try {
            this.lastKnownPosition = await this.captureCurrentPosition();
          } catch {
            this.lastKnownPosition = {
              x: Math.floor(this.scaler.apiWidth / 2),
              y: Math.floor(this.scaler.apiHeight / 2)
            };
          }
        }
        logEvent(e, t, r) {
          if (!this.isRunning) return;
          const n = {
              ...this.lastKnownPosition
            },
            o = this.getExpectedPositionAfterAction(e, n);
          this.lastKnownPosition = o;
          const s = async () => {
            let s, i;
            try {
              [s, i] = await Promise.all([this.captureCurrentPosition(), this.detectCursorType()]), this.lastKnownPosition = s;
            } catch {
              s = o, i = mue.ARROW;
            }
            const a = {
              executionTimestampMs: r - this.recordingStartTime,
              action: e,
              commandDurationMs: r - t,
              positionBefore: n,
              positionAfter: s,
              cursorTypeAfter: i
            };
            this.events.push(a);
          };
          this.pending = this.pending.then(() => s()).catch(() => {});
        }
        async stop() {
          return this.isRunning = !1, await this.pending, [...this.events];
        }
        getEvents() {
          return [...this.events];
        }
        getRecordingStartTime() {
          return this.recordingStartTime;
        }
        getIsRunning() {
          return this.isRunning;
        }
        async captureCurrentPosition() {
          const e = await aue("xdotool", ["getmouselocation", "--shell"], {
              env: this.env
            }),
            t = e.match(/X=(\d+)/),
            r = e.match(/Y=(\d+)/);
          if (!t || !r) throw new Error(`Failed to parse cursor position: ${e}`);
          const n = parseInt(t[1], 10),
            o = parseInt(r[1], 10);
          return this.scaler.displayToApi(n, o);
        }
        async detectCursorType() {
          try {
            const e = (await aue("xdotool", ["getmouselocation", "--shell"], {
              env: this.env
            })).match(/CURSOR=(\S+)/i);
            if (e) {
              const t = e[1].toLowerCase();
              return gue[t] ?? mue.ARROW;
            }
            try {
              const e = await aue("xprop", ["-root", "_XSERVER_CURSOR"], {
                env: this.env,
                timeoutMs: 500
              });
              for (const [t, r] of Object.entries(gue)) if (e.toLowerCase().includes(t)) return r;
            } catch {}
            return mue.ARROW;
          } catch {
            return mue.ARROW;
          }
        }
        getExpectedPositionAfterAction(e, t) {
          const r = e.action;
          if (!r) return t;
          switch (r.case) {
            case "mouseMove":
              {
                const e = r.value.coordinate;
                if (e) return {
                  x: e.x,
                  y: e.y
                };
                break;
              }
            case "click":
              {
                const e = r.value.coordinate;
                if (e) return {
                  x: e.x,
                  y: e.y
                };
                break;
              }
            case "drag":
              {
                const e = r.value.path;
                if (e.length > 0) {
                  const t = e[e.length - 1];
                  return {
                    x: t.x,
                    y: t.y
                  };
                }
                break;
              }
            case "scroll":
              {
                const e = r.value.coordinate;
                if (e) return {
                  x: e.x,
                  y: e.y
                };
                break;
              }
          }
          return t;
        }
      }
      (0, dt.h)("computer-use-lazy");
      const vue = require("node:net");
      class wue extends Error {
        constructor(e) {
          super(e), this.name = "MacRPCProtocolError";
        }
      }
      const bue = ys.Ik({
          rpcSocketPath: ys.Yj().min(1).optional(),
          appControlSocketPath: ys.Yj().min(1).optional()
        }).passthrough(),
        _ue = ys.Ik({
          data: ys.Yj(),
          mimeType: ys.Yj().min(1)
        }).strip(),
        Sue = ys.Ik({
          message: ys.Yj(),
          screenshot: _ue.optional(),
          screenshotBefore: _ue.optional(),
          structuredContent: ys.L5().optional(),
          isError: ys.zM()
        }).strip(),
        xue = ys.Ik({
          accessibilityTrusted: ys.zM(),
          screenRecordingGranted: ys.zM()
        }).strip(),
        kue = ys.KC([ys.Ik({
          id: ys.ai().int(),
          result: Sue,
          ok: ys.Zm().optional(),
          error: ys.Zm().optional(),
          errorCode: ys.Zm().optional(),
          permissionStatus: ys.Zm().optional(),
          sessionId: ys.Zm().optional()
        }).strip(), ys.Ik({
          id: ys.ai().int(),
          sessionId: ys.Yj().min(1),
          ok: ys.eu(!0).optional(),
          result: ys.Zm().optional(),
          error: ys.Zm().optional(),
          errorCode: ys.Zm().optional(),
          permissionStatus: ys.Zm().optional()
        }).strip(), ys.Ik({
          id: ys.ai().int(),
          ok: ys.eu(!0),
          result: ys.Zm().optional(),
          error: ys.Zm().optional(),
          errorCode: ys.Zm().optional(),
          permissionStatus: ys.Zm().optional(),
          sessionId: ys.Zm().optional()
        }).strip(), ys.Ik({
          id: ys.ai().int().nullable().optional(),
          error: ys.Yj().min(1),
          errorCode: ys.Yj().min(1).optional(),
          result: ys.Zm().optional(),
          ok: ys.Zm().optional(),
          permissionStatus: ys.Zm().optional(),
          sessionId: ys.Zm().optional()
        }).strip(), ys.Ik({
          id: ys.ai().int(),
          permissionStatus: xue,
          result: ys.Zm().optional(),
          ok: ys.Zm().optional(),
          error: ys.Zm().optional(),
          errorCode: ys.Zm().optional(),
          sessionId: ys.Zm().optional()
        }).strip()]);
      function Tue(e, t) {
        try {
          return JSON.parse(e);
        } catch {
          throw new wue(`local-cua ${t} is not valid JSON`);
        }
      }
      const Eue = {
        responseMaxBytes: 33554432,
        parseServiceState(e) {
          const t = bue.safeParse(Tue(e, "service state")),
            r = t.success ? t.data.rpcSocketPath ?? t.data.appControlSocketPath : void 0;
          if (!t.success || void 0 === r) throw new wue("local-cua service state is malformed");
          return {
            ...t.data,
            rpcSocketPath: r
          };
        },
        parseResponse({
          line: e,
          expectedID: t
        }) {
          const r = kue.safeParse(Tue(e.toString("utf8"), "RPC response"));
          if (!r.success) throw new wue("local-cua RPC response is malformed");
          if (void 0 !== r.data.id && null !== r.data.id && r.data.id !== t) throw new wue("local-cua RPC response ID did not match");
          return r.data;
        }
      };
      class Cue extends Error {
        constructor(e, t) {
          super(e), this.name = "MacComputerUseRPCError", this.code = t?.code, this.userFacing = !0 === t?.userFacing, this.tool = t?.tool;
        }
      }
      function Iue(e) {
        return "object" == typeof e && null !== e && "code" in e && "string" == typeof e.code ? e.code : e instanceof Error ? Aue(e.message) ? e.name : e.message.length > 0 ? `${e.name}: ${e.message}` : e.name : "unknown";
      }
      function Aue(e) {
        return !!e.includes(Sn.homedir()) || e.includes("node_modules") || e.includes("Application Support") || /\.wasm\b/.test(e) || /(?:^|[\s'`"])(?:\/|\.{1,2}\/|[A-Za-z]:[\\/]|\\\\)/.test(e);
      }
      class Pue {
        constructor(e) {
          this.mode = e;
        }
        static isInstalled() {
          return !!(0, _n.existsSync)(Pue.serviceExecutablePath()) || (0, _n.existsSync)(Pue.serviceStatePath());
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
          Pue.throwIfAborted(e.signal);
          const t = (0, Ah.randomUUID)(),
            r = await this.sendWithRelaunchRetry(e, () => ({
              id: Pue.requestID,
              method: "control/start",
              requestID: t,
              mode: this.mode
            }), "control/start");
          if (void 0 !== r.error) throw Pue.rpcError(r);
          if (void 0 === r.sessionId) throw new Cue("local-cua control/start returned no session");
          this.activeSessionId = r.sessionId;
        }
        async releaseControl(e) {
          const t = this.activeSessionId;
          if (void 0 !== t) {
            this.activeSessionId = void 0;
            try {
              const e = await Pue.readServiceState();
              if (void 0 === e) return;
              const r = await Pue.sendOnce(Pue.socketPathFrom(e), {
                id: Pue.requestID,
                method: "control/release",
                requestID: (0, Ah.randomUUID)(),
                mode: this.mode,
                sessionId: t
              }, Pue.defaultCallTimeoutMs);
              if (void 0 !== r.error) throw Pue.rpcError(r);
            } catch (t) {
              Pue.logger.warn(e, "local-cua control release failed", {
                error: Iue(t)
              });
            }
          }
        }
        async callTool(e, t, r) {
          Pue.throwIfAborted(e.signal);
          const n = Pue.defaultCallTimeoutMs,
            o = await this.sendWithRelaunchRetry(e, () => {
              const e = Date.now() / 1e3,
                o = this.activeSessionId;
              return {
                id: Pue.requestID,
                method: "tools/call",
                requestID: (0, Ah.randomUUID)(),
                name: t,
                arguments: r,
                timeoutSeconds: n / 1e3,
                startedAtEpochSeconds: e,
                deadlineEpochSeconds: e + n / 1e3,
                mode: this.mode,
                ...(void 0 !== o && {
                  sessionId: o
                })
              };
            }, t);
          if (void 0 !== o.error) throw Pue.rpcError(o, t);
          const s = o.result;
          if (void 0 === s) throw new Cue(`local-cua tool ${t} returned no result`, {
            tool: t
          });
          if (s.isError) {
            const e = s.message.trim();
            throw new Cue(e.length > 0 ? e : `local-cua tool ${t} reported an error`, {
              tool: t,
              userFacing: e.length > 0
            });
          }
          return s;
        }
        async sendWithRelaunchRetry(e, t, r) {
          const n = Pue.defaultCallTimeoutMs,
            o = await this.ensureSocketPath(e);
          Pue.throwIfAborted(e.signal);
          try {
            return await Pue.sendOnce(o, t(), n, e.signal);
          } catch (o) {
            if (!Pue.isPreDeliveryConnectionError(o)) throw o;
            Pue.logger.warn(e, "local-cua callTool failed; relaunching and retrying", {
              tool: r,
              error: Pue.spawnErrorCode(o)
            });
            const s = await this.ensureSocketPath(e, !0);
            return Pue.throwIfAborted(e.signal), void 0 !== this.activeSessionId && (this.activeSessionId = void 0, await this.startControl(e)), await Pue.sendOnce(s, t(), n, e.signal);
          }
        }
        static rpcError(e, t) {
          return new Cue(e.error, {
            code: e.errorCode,
            userFacing: !0,
            tool: t
          });
        }
        async ensureSocketPath(e, t = !1) {
          if (Pue.throwIfAborted(e.signal), !t) {
            const e = await Pue.readServiceState();
            if (e) return Pue.socketPathFrom(e);
          }
          await this.launchAndWait(e);
          const r = await Pue.readServiceState();
          if (!r) throw new Cue("local-cua sidecar did not publish service.json after launch");
          return Pue.socketPathFrom(r);
        }
        async launchAndWait(e) {
          const t = Pue.serviceAppPath();
          Pue.logger.info(e, "launching local-cua sidecar", Pue.sidecarLaunchLogFields(t)), "1" === process.env[Pue.directLaunchEnv] ? await Pue.spawnSidecarProcess(e, Pue.serviceExecutablePath(), [], {
            detached: !0
          }) : await Pue.spawnSidecarProcess(e, "/usr/bin/open", ["-g", t]);
          const r = Date.now() + Pue.launchReadyTimeoutMs;
          for (; Date.now() < r;) {
            Pue.throwIfAborted(e.signal);
            const t = await Pue.readServiceState();
            if (t) try {
              if ("ok" in (await Pue.sendOnce(Pue.socketPathFrom(t), {
                id: Pue.requestID,
                method: "ping"
              }, 2e3, e.signal))) return;
            } catch {}
            await (0, au.cb)(Pue.launchPollIntervalMs);
          }
          throw new Cue("local-cua sidecar did not become ready in time");
        }
        static isPreDeliveryConnectionError(e) {
          const t = Iue(e);
          return "ENOENT" === t || "ECONNREFUSED" === t;
        }
        static appSupportDirectory() {
          const e = process.env[Pue.appSupportOverrideEnv];
          return e && e.length > 0 ? e : xn.join(Sn.homedir(), "Library", "Application Support", Pue.appSupportFolder);
        }
        static serviceStatePath() {
          return xn.join(Pue.appSupportDirectory(), "service.json");
        }
        static serviceAppPath() {
          const e = process.env[Pue.serviceAppOverrideEnv];
          return e && e.length > 0 ? e : xn.join(Sn.homedir(), ".cursor", "cursor-computer-use", `${Pue.serviceAppBundleName}.app`);
        }
        static sidecarLaunchLogFields(e) {
          const t = `${Pue.serviceAppBundleName}.app`;
          return {
            appName: xn.basename(e) === t ? t : "custom",
            appPathHash: (0, Ah.createHash)("sha256").update(e).digest("hex"),
            usingOverride: Boolean(process.env[Pue.serviceAppOverrideEnv])
          };
        }
        static spawnErrorCode(e) {
          return Iue(e);
        }
        static socketError(e) {
          const t = Iue(e);
          return new Cue(`local-cua RPC connection failed: ${t}`, {
            code: t
          });
        }
        static serviceExecutablePath() {
          return xn.join(Pue.serviceAppPath(), "Contents", "MacOS", "CUCursorService");
        }
        static spawnSidecarProcess(e, t, r, n) {
          return new Promise((o, s) => {
            const i = (0, p.spawn)(t, [...r], {
                detached: !0 === n?.detached,
                stdio: "ignore"
              }),
              a = e => {
                s(new Cue(`local-cua sidecar launch failed: ${Pue.spawnErrorCode(e)}`));
              };
            i.once("error", a), i.once("spawn", () => {
              i.removeListener("error", a), i.on("error", t => {
                Pue.logger.warn(e, "local-cua sidecar process error after launch", {
                  error: Pue.spawnErrorCode(t)
                });
              }), i.unref(), o();
            });
          });
        }
        static async readServiceState() {
          try {
            const e = await (0, ZW.readFile)(Pue.serviceStatePath(), "utf8");
            return Eue.parseServiceState(e);
          } catch (e) {
            if (e instanceof Error && "code" in e && "ENOENT" === e.code) return;
            if (e instanceof wue) return;
            throw new Cue("local-cua service state could not be read");
          }
        }
        static socketPathFrom(e) {
          return e.rpcSocketPath;
        }
        static abortError(e) {
          return e.reason instanceof Error ? e.reason : new Cue("local-cua RPC aborted");
        }
        static throwIfAborted(e) {
          if (e.aborted) throw Pue.abortError(e);
        }
        static sendOnce(e, t, r, n) {
          return n?.aborted ? Promise.reject(Pue.abortError(n)) : new Promise((o, s) => {
            let i = !1,
              a = [],
              l = 0,
              c = !1;
            const u = (0, vue.createConnection)({
                path: e
              }),
              d = e => {
                i || (i = !0, clearTimeout(h), n?.removeEventListener("abort", p), u.destroy(), e());
              },
              p = () => {
                d(() => s(void 0 === n ? new Cue("local-cua RPC aborted") : Pue.abortError(n)));
              },
              h = setTimeout(() => {
                d(() => s(new Cue(`local-cua RPC timed out after ${r}ms`)));
              }, r);
            n?.addEventListener("abort", p, {
              once: !0
            }), n?.aborted ? p() : (u.on("connect", () => {
              u.write(`${JSON.stringify(t)}\n`, e => {
                null == e ? c = !0 : d(() => s(Pue.socketError(e)));
              });
            }), u.on("data", e => {
              const t = e.indexOf(10),
                r = l + (t < 0 ? e.length : t);
              if (r > Eue.responseMaxBytes) return void d(() => s(new Cue("local-cua RPC response exceeded the size limit")));
              if (t < 0) return a.push(e), void (l += e.length);
              a.push(e.subarray(0, t));
              const n = Buffer.concat(a, r);
              a = [], l = 0;
              try {
                const e = Eue.parseResponse({
                  line: n,
                  expectedID: Pue.requestID
                });
                d(() => o(e));
              } catch (e) {
                d(() => s(e));
              }
            }), u.on("error", e => {
              d(c ? () => s(new Cue("local-cua RPC connection failed after request delivery")) : () => s(Pue.socketError(e)));
            }), u.on("close", () => {
              const e = l > 0 ? "local-cua RPC response ended without a newline" : c ? "local-cua RPC connection closed after request delivery" : "local-cua RPC connection closed";
              d(() => s(new Cue(e)));
            }));
          });
        }
      }
      Pue.logger = (0, dt.h)("local-cua:rpc"), Pue.serviceAppBundleName = "Cursor Computer Use", Pue.appSupportFolder = "cursor-computer-use", Pue.appSupportOverrideEnv = "CUA_APP_SUPPORT_DIR", Pue.serviceAppOverrideEnv = "CUA_SERVICE_APP", Pue.directLaunchEnv = "CUA_DIRECT_LAUNCH", Pue.defaultCallTimeoutMs = 45e3, Pue.launchReadyTimeoutMs = 8e3, Pue.launchPollIntervalMs = 200, Pue.requestID = 1;
      const Mue = require("node:module");
      var Rue = r.t(Mue, 2);
      const Oue = "mac-webp-runtime.cjs";
      const Due = () => {
        const e = Error.prepareStackTrace;
        try {
          Error.prepareStackTrace = (e, t) => t;
          const e = new Error().stack,
            t = Array.isArray(e) ? e[0]?.getFileName() : void 0;
          return function () {
            const e = Rue,
              t = e.createRequire ?? e.default?.createRequire;
            if ("function" != typeof t) throw new Error("node:module createRequire is unavailable");
            return t;
          }()("string" == typeof t && t.length > 0 ? t : (0, xn.join)(process.cwd(), "package.json"));
        } finally {
          Error.prepareStackTrace = e;
        }
      };
      let Nue;
      function Fue() {
        return Nue ??= Due(), Nue;
      }
      function Lue() {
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
          const t = (0, xn.dirname)((n = e).startsWith("file:") ? (0, sK.fileURLToPath)(n) : n);
          r((0, xn.join)(t, Oue)), r((0, xn.join)(t, "..", "..", "src", "computer-use", Oue));
        }
        var n;
        "string" == typeof process.argv[1] && process.argv[1].length > 0 && r((0, xn.join)((0, xn.dirname)(process.argv[1]), Oue)), r((0, xn.join)(process.cwd(), "src", "computer-use", Oue)), r((0, xn.join)(process.cwd(), "computer-use", Oue));
        try {
          const e = (0, xn.dirname)(Fue().resolve("@anysphere/local-exec/package.json"));
          r((0, xn.join)(e, "src", "computer-use", Oue)), r((0, xn.join)(e, "dist", "computer-use", Oue));
        } catch {}
        for (const t of e) try {
          const e = Fue()(t);
          if ("function" == typeof e.importFile) return e.importFile.bind(e);
        } catch {}
        throw new Error("mac-webp runtime importer was not found next to the bundle");
      }
      let Uue;
      function Bue() {
        const e = globalThis.__MAC_WEBP_IMPORT__;
        return "function" == typeof e ? e : (Uue ??= Lue(), Uue);
      }
      function $ue(...e) {
        return t = ["@jsquash", "webp", ...e].join("/"), Fue().resolve(t);
        var t;
      }
      async function que(...e) {
        return await (t = (0, sK.pathToFileURL)($ue(...e)).href, Bue()(t));
        var t;
      }
      const jue = e => {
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
        Jue = (jue(async () => {
          const e = await que("decode.js");
          return await e.init({
            wasmBinary: await _n.promises.readFile($ue("codec", "dec", "webp_dec.wasm"))
          }), e;
        }), jue(async () => {
          const [e, t, r] = await Promise.all([que("utils.js"), que("meta.js"), que("codec", "enc", "webp_enc.js")]);
          return {
            module: await e.initEmscriptenModule(r.default, void 0, {
              wasmBinary: await _n.promises.readFile($ue("codec", "enc", "webp_enc.wasm"))
            }),
            defaultOptions: t.defaultOptions
          };
        })),
        zue = e => (async (e, t) => {
          const {
              module: r,
              defaultOptions: n
            } = await Jue(),
            o = new Uint8ClampedArray(e.data.buffer, e.data.byteOffset, e.data.byteLength);
          return Buffer.from(r.encode(o, e.width, e.height, {
            ...n,
            ...t
          }));
        })(e, {
          lossless: 1,
          exact: 1
        }),
        Hue = "image/png",
        Wue = {
          async normalize(e) {
            if (e.mimeType !== Hue) throw new Error(`Mac screenshot must be ${Hue}, received ${e.mimeType}`);
            const t = await cu(),
              r = await t.read(Buffer.from(e.data, "base64"));
            return (await zue({
              data: r.bitmap.data,
              width: r.bitmap.width,
              height: r.bitmap.height
            })).toString("base64");
          }
        };
      class Gue {
        constructor({
          ctx: e,
          actions: t,
          sidecar: r
        }) {
          this.startTime = Date.now(), this.geometryPrimed = !1, this.actionCount = 0, this.hasCompletedActuation = !1, this.staleAfterWait = !1, this.ctx = e, this.actions = t, this.sidecar = r;
        }
        async execute() {
          const e = this.actions.some(e => Gue.isInputAction(e.action.case));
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
                    button: Gue.mouseButtonName(t.value.button),
                    count: t.value.count > 0 ? t.value.count : 1,
                    modifierKeys: t.value.modifierKeys
                  }), t.value.coordinate);
                  break;
                case "scroll":
                  void 0 !== t.value.coordinate && (await this.ensureGeometryCached()), this.recordActuation(await this.sidecar.scroll(this.ctx, {
                    coordinate: t.value.coordinate,
                    direction: Gue.scrollDirectionName(t.value.direction),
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
                    button: Gue.mouseButtonName(t.value.button),
                    action: "down"
                  }));
                  break;
                case "mouseUp":
                  this.recordActuation(await this.sidecar.mouseButton(this.ctx, {
                    button: Gue.mouseButtonName(t.value.button),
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
                      button: Gue.mouseButtonName(t.value.button),
                      path: e,
                      modifierKeys: t.value.modifierKeys
                    }), e.at(-1));
                    break;
                  }
                case "type":
                  this.recordActuation(await this.sidecar.typeText(this.ctx, t.value.text));
                  break;
                case "key":
                  if (t.value.stroke === J.EB.DOWN || t.value.stroke === J.EB.UP) throw new Error("Held keys (KeyAction.stroke DOWN/UP) are not supported by the macOS computer-use sidecar; use hold_duration_ms");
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
            return t.screenshotFailed && !this.hasCompletedActuation ? this.screenshotUnavailableResult(t.failureReason) : (this.throwIfAborted(), new J.ks({
              result: {
                case: "success",
                value: new J.Wd({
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
          this.screenshot = e.screenshot, this.cursor = Gue.cursorFromResult(e) ?? this.cursor, this.geometryPrimed = !0, this.staleAfterWait = !1;
        }
        async ensureGeometryCached() {
          this.geometryPrimed || (await this.captureScreen());
        }
        recordActuation(e, t) {
          this.screenshot = e.screenshot, this.hasCompletedActuation = !0, this.staleAfterWait = !1, void 0 !== e.screenshot && (this.geometryPrimed = !0), this.cursor = Gue.cursorFromResult(e) ?? Gue.coordinateFromPoint(t) ?? this.cursor;
        }
        async errorResult(e) {
          let t;
          if (Gue.logger.error(this.ctx, "local-cua execute failed", void 0, {
            error: Iue(e)
          }), !function (e) {
            return e instanceof Cue && ("computer_use_screenshot" === e.tool || "permission_required" === e.code);
          }(e)) try {
            const e = await this.sidecar.screenshot(this.ctx);
            t = (await this.normalizeScreenshot(e.screenshot, "error")).data;
          } catch (e) {
            Gue.logger.warn(this.ctx, "local-cua error screenshot capture failed", {
              error: Iue(e)
            });
          }
          const r = function (e) {
            if (e instanceof Cue && e.userFacing && e.message.trim().length > 0 && !Aue(e.message)) return e.message.trim();
          }(e);
          return new J.ks({
            result: {
              case: "error",
              value: new J.Jb({
                error: void 0 === r ? "Computer use failed" : `Computer use failed: ${r}`,
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime,
                screenshot: t
              })
            }
          });
        }
        screenshotUnavailableResult(e) {
          return new J.ks({
            result: {
              case: "error",
              value: new J.Jb({
                error: "Screenshot unavailable",
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime,
                log: e
              })
            }
          });
        }
        abortedResult() {
          return new J.ks({
            result: {
              case: "error",
              value: new J.Jb({
                error: "Computer use aborted",
                actionCount: this.actionCount,
                durationMs: Date.now() - this.startTime
              })
            }
          });
        }
        static mouseButtonName(e) {
          return Gue.mouseButtonNames[e] ?? "left";
        }
        static scrollDirectionName(e) {
          return Gue.scrollDirectionNames[e] ?? "down";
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
              data: await Wue.normalize(e),
              failed: !1
            };
          } catch (r) {
            const n = Iue(r);
            return Gue.logger.error(this.ctx, "local-cua screenshot conversion failed", void 0, {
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
          if (void 0 !== e && Number.isFinite(e.x) && Number.isFinite(e.y)) return new J.xp({
            x: Math.round(e.x),
            y: Math.round(e.y)
          });
        }
        static cursorFromResult(e) {
          const t = e.structuredContent;
          if ("object" != typeof t || null === t || !("cursor" in t)) return;
          const r = t.cursor;
          return "object" == typeof r && null !== r && "x" in r && "y" in r && "number" == typeof r.x && "number" == typeof r.y && Number.isFinite(r.x) && Number.isFinite(r.y) ? new J.xp({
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
                clearTimeout(o), r(this.ctx.signal.reason ?? new Error("Computer use aborted"));
              },
              o = setTimeout(() => {
                this.ctx.signal.removeEventListener("abort", n), t();
              }, e);
            this.ctx.signal.addEventListener("abort", n, {
              once: !0
            }), this.ctx.signal.aborted && n();
          });
        }
      }