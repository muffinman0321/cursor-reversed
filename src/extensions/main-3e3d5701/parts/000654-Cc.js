async function Cc(e) {
      let t, r;
      try {
        t = await (0, W.lstat)(e), r = await (0, W.realpath)(e);
      } catch (e) {
        return {
          status: "invalid",
          reason: e instanceof Error && "code" in e ? `stat-${String(e.code)}` : "stat-failed"
        };
      }
      return !t.isFile() || t.isSymbolicLink() ? {
        status: "invalid",
        reason: "path-not-regular-file"
      } : {
        stats: t,
        realPath: r
      };
    }
    async function Pc(e, t) {
      try {
        for (const t of e) {
          const e = await (0, W.lstat)(t);
          if (!e.isDirectory() || e.isSymbolicLink()) return;
        }
        return await (0, W.realpath)(t);
      } catch {
        return;
      }
    }
    function Ac(e) {
      const t = v.resolve(e.path);
      if (v.basename(t) === Pa.Rj) for (const r of e.replicaFilesDirs) {
        const e = v.resolve(r, wt.sz),
          n = v.relative(e, t).split(v.sep);
        if (2 !== n.length || void 0 === n[0] || !kc.test(n[0]) || n[1] !== Pa.Rj) continue;
        const s = n[0].toLowerCase(),
          o = v.join(e, s);
        return {
          filesDir: v.resolve(r),
          canvasId: s,
          canvasDir: o,
          sourcePath: v.join(o, wt.EN),
          bundlePath: t
        };
      }
    }
    function Rc(e) {
      const t = v.dirname(e.canvasDir);
      return Pc([e.filesDir, t, e.canvasDir], t);
    }
    async function Mc(e) {
      if (!xc(e) || !Ec(e)) return {
        status: "invalid",
        reason: "path-not-managed-canvas"
      };
      const t = await Cc(e);
      return "status" in t ? t : xc(t.realPath) && Ec(t.realPath) ? {
        status: "valid",
        stats: t.stats,
        realPath: t.realPath
      } : {
        status: "invalid",
        reason: "realpath-not-managed-canvas"
      };
    }
    const Jc = (0, g.h)("canvas-server");
    class Oc {
      constructor(e) {
        this._started = !1, this.logContext = e.logContext ?? (0, f.q6)(), this.canvasServer = new dc({
          logContext: this.logContext,
          runtimeDir: e.runtimeDir,
          nodeExecPath: e.nodeExecPath
        });
      }
      onAction(e) {
        this.canvasServer.onAction(e);
      }
      onError(e) {
        this.canvasServer.onError(e);
      }
      onErrorCleared(e) {
        this.canvasServer.onErrorCleared(e);
      }
      async _ensureStarted() {
        this._started || (this._startPromise || (this._startPromise = this.canvasServer.start().then(() => {
          this._started = !0;
        }).catch(e => {
          throw this._startPromise = void 0, e;
        })), await this._startPromise);
      }
      get sessionToken() {
        return this.canvasServer.sessionToken;
      }
      async stop() {
        this._startPromise && !this._started && (await this._startPromise.catch(() => {})), this._started && (await this.canvasServer.stop(), this._started = !1, this._startPromise = void 0, Jc.info(this.logContext, "Canvas server stopped"));
      }
      async registerCanvas(e) {
        await this._ensureStarted();
        const t = await this.canvasServer.registerCanvas(e);
        return Jc.info(this.logContext, "Registered canvas", {
          path: e.path,
          kind: e.kind ?? "source",
          canvasId: t.canvasId
        }), t;
      }
      getCanvasUrl(e) {
        return this.canvasServer.getUrl(e.canvasId, e.preview);
      }
      async destroyCanvas(e) {
        await this.canvasServer.destroyCanvas({
          canvasId: e.canvasId
        });
      }
      getRegisteredCanvasPath(e) {
        return this.canvasServer.getRegisteredCanvasPath(e);
      }
      async getShareArtifact(e) {
        return await this._ensureStarted(), this.canvasServer.getShareArtifact({
          path: e.path
        });
      }
      pushState(e) {
        return this.canvasServer.pushState({
          canvasId: e.canvasId,
          channel: e.channel,
          jsonPayload: e.payload
        });
      }
      pushStateAll(e) {
        this.canvasServer.pushStateAll({
          channel: e.channel,
          jsonPayload: e.payload
        });
      }
      get isRunning() {
        return this._started;
      }
    }
    const Bc = "cursor/canvas",
      Dc = "grok/canvas",
      qc = new Map([[Bc, "cursor"], [Dc, "grok"]]),
      Nc = /^\s*(?:import|export)(\s+type)?\s+(?!default\b)((?:[\w\s*,{}]+)\s+from\s+|(?=["']))["']([^"']+)["']/gm;
    function Fc(e) {
      const t = [];
      Nc.lastIndex = 0;
      for (const r of e.matchAll(Nc)) {
        const e = r[1],
          n = r[2] ?? "",
          s = r[3];
        void 0 !== s && t.push({
          specifier: s,
          isTypeOnly: void 0 !== e || Lc(n)
        });
      }
      return t;
    }
    function Uc(e) {
      const t = new Set();
      for (const {
        specifier: r
      } of e) {
        const e = qc.get(r);
        void 0 !== e && t.add(e);
      }
      return t;
    }
    function Lc(e) {
      const t = e.replace(/\s+from\s+$/u, "").trim();
      if (!t.startsWith("{") || !t.endsWith("}")) return !1;
      const r = t.slice(1, -1).split(",").map(e => e.trim()).filter(e => e.length > 0);
      return r.length > 0 && r.every(e => /^type\s+\S/u.test(e));
    }
    function $c(e) {
      let t = "",
        r = 0;
      for (; r < e.length;) {
        const n = e[r],
          s = e[r + 1];
        if ("/" !== n || "/" !== s) {
          if ("/" !== n || "*" !== s) t += n ?? "", r += 1;else {
            for (r += 2; r < e.length && ("*" !== e[r] || "/" !== e[r + 1]);) "\n" === e[r] && (t += "\n"), r += 1;
            r += 2;
          }
        } else for (r += 2; r < e.length && "\n" !== e[r];) r += 1;
      }
      return t;
    }
    async function jc(e) {
      const t = await Promise.resolve().then(__webpack_require__.t.bind(__webpack_require__, 41503, 19)),
        r = ja((await t.transform(e.source, {
          loader: Gc(e.canvasPath),
          jsx: "transform",
          jsxFactory: "React.createElement",
          jsxFragment: "React.Fragment",
          format: "esm",
          target: "es2022",
          sourcefile: v.basename(e.canvasPath),
          logLevel: "silent"
        })).code);
      var n;
      const s = Ua(Oa({
        runtimeEsm: await async function (e, t) {
          const r = function (e) {
              return "grok" === e ? "canvas-runtime-grok.esm.js" : "canvas-runtime.esm.js";
            }(t),
            n = v.join(e ?? v.join(v.dirname((0, D.fileURLToPath)(require("url").pathToFileURL(__filename).href)), "runtime"), r);
          try {
            const e = await Promise.resolve().then(__webpack_require__.t.bind(__webpack_require__, 51455, 19));
            return await e.readFile(n, "utf-8");
          } catch (e) {
            throw new Error(`Missing canvas runtime module "${r}" in ${v.dirname(n)}.`, {
              cause: e
            });
          }
        }(e.runtimeDir, e.kit ?? (n = e.source, Uc(Fc($c(n))).has("grok") ? "grok" : "cursor")),
        userModule: r
      }));
      if (!qa(s, {})) throw new Error("Canvas share exceeds content limits.");
      return {
        appJs: new Uint8Array(s),
        userModule: r
      };
    }
    function Gc(e) {
      switch (v.extname(e).toLowerCase()) {
        case ".tsx":
        default:
          return "tsx";
        case ".ts":
          return "ts";
        case ".jsx":
          return "jsx";
        case ".js":
          return "js";
      }
    }
    (0, v.resolve)((0, D.fileURLToPath)(new URL(".", require("url").pathToFileURL(__filename).href)), "..");
    const zc = 2e7,
      Wc = [30, 120, 300];
    function Hc(e) {
      const t = e?.code;
      return "EPERM" === t || "EACCES" === t || "EBUSY" === t;
    }
    const Kc = e => new Promise(t => setTimeout(t, e));
    async function Vc(e) {
      const {
          filePath: t,
          contents: r,
          mode: n
        } = e,
        s = `${t}.tmp-${(0, Ht.randomBytes)(6).toString("hex")}`;
      try {
        await (0, W.writeFile)(s, r, {
          mode: n
        });
        try {
          return void (await (0, W.rename)(s, t));
        } catch (e) {
          if (!Hc(e)) throw e;
          for (const e of Wc) {
            await Kc(e);
            try {
              return void (await (0, W.rename)(s, t));
            } catch (e) {
              if (!Hc(e)) throw e;
            }
          }
          await (0, W.writeFile)(t, r, {
            mode: n
          }), await (0, W.unlink)(s).catch(() => {});
        }
      } catch (e) {
        throw await (0, W.unlink)(s).catch(() => {}), e;
      }
    }
    async function Yc(e) {
      const t = await async function (e, t) {
        try {
          const r = Ba((0, aa.gunzipSync)(e, {
              maxOutputLength: zc
            }).toString("utf8")),
            n = "bundle-v1" === r.kind ? r.bundle.userModule : r.source;
          return await Vc({
            filePath: t,
            contents: n
          }), t;
        } catch {
          return;
        }
      }(e.bundleGzip, e.sourcePath);
      return void 0 === t ? {
        bundlePath: e.bundlePath
      } : {
        bundlePath: e.bundlePath,
        sourcePath: t
      };
    }
    const Qc = 12096e5,
      Xc = 268435456;
    new Map();
    new Set(["transparent", "currentcolor", "none", "inherit", "initial", "unset", "revert", "revert-layer", "auto"]), new Set("aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue\nblueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk\ncrimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki\ndarkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen\ndarkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue\ndimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite\ngold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki\nlavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan\nlightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen\nlightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen\nmagenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen\nmediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream\nmistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid\npalegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum\npowderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown\nseagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen\nsteelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow\nyellowgreen".split(/\s+/u));
    new Set("=([{,:;?+|&!~^%*<"), new Set(["return", "case", "typeof", "in", "of", "default", "yield", "await", "throw", "else", "do"]);
    new Set(["(", "[", "{"]), new Set([")", "]", "}"]);
    (0, $.Pu)("canvas.compile.result", {
      description: "compileCanvasSource outcomes by result",
      labelNames: ["result"]
    }), (0, $.v5)("canvas.compile.phase_ms", {
      description: "Wall time for each compileCanvasSource phase (bootstrap, queue_wait, typecheck, bundle, total)",
      labelNames: ["phase"]
    }), (0, $.v5)("canvas.compile.source_bytes", {
      description: "UTF-8 byte length of canvas source at compile start"
    }), (0, $.v5)("canvas.compile.bundle_bytes", {
      description: "UTF-8 byte length of the uncompressed canvas share bundle before gzip"
    }), (0, $.v5)("canvas.compile.gzip_bytes", {
      description: "Byte length of the gzipped canvas share bundle (appJs)"
    });
    new Map();
    (0, v.resolve)((0, D.fileURLToPath)(new URL(".", require("url").pathToFileURL(__filename).href)), ".."), new Map();
    const Zc = /^\s*\/\/\s*cursor-canvas-title:[ \t]*(.*)$/m,
      el = 120;
    const tl = 200;
    function rl(e) {
      return (0, Ht.createHash)("sha256").update(e, "utf8").digest("hex");
    }
    class nl extends Error {
      constructor() {
        super("Canvas source changed after diagnostics; save again to type-check the new source"), this.name = "CanvasDiagnosticsSourceMismatchError";
      }
    }
    async function sl(e) {
      try {
        const t = JSON.parse(await (0, W.readFile)(v.join(e, Pa._g), "utf8"));
        if (null === t || "object" != typeof t || Array.isArray(t)) return;
        const r = t,
          n = e => "string" == typeof e ? e : void 0;
        return {
          createdAt: n(r.createdAt),
          title: n(r.title),
          sourceSha256: n(r.sourceSha256)
        };
      } catch {
        return;
      }
    }
    async function ol(e) {
      const t = v.join(e.layout.canvasDir, Pa._g);
      for (const r of [e.layout.bundlePath, t]) {
        const e = await (0, W.lstat)(r).catch(() => {});
        if (e?.isSymbolicLink()) throw new Error(`Refusing to write replica canvas artifact through a symlink: ${v.basename(r)}`);
      }
      const r = await (0, W.readFile)(e.layout.sourcePath);
      if (void 0 !== e.expectedSourceSha256 && function (e) {
        return (0, Ht.createHash)("sha256").update(e).digest("hex");
      }(r) !== e.expectedSourceSha256) throw new nl();
      const n = r.toString("utf8"),
        s = await jc({
          source: n,
          canvasPath: e.layout.sourcePath,
          runtimeDir: e.runtimeDir
        }),
        o = await (0, W.readFile)(e.layout.sourcePath);
      if (!r.equals(o)) throw new nl();
      await Vc({
        filePath: e.layout.bundlePath,
        contents: Buffer.from(s.appJs),
        mode: 438
      });
      const i = new Date().toISOString(),
        a = await sl(e.layout.canvasDir),
        c = function (e) {
          const t = Zc.exec(e)?.[1]?.trim();
          if (void 0 !== t && 0 !== t.length) return t.slice(0, el);
        }(n) ?? a?.title,
        l = {
          version: 1,
          canvasId: e.layout.canvasId,
          ...(void 0 !== c ? {
            title: c
          } : {}),
          createdAt: a?.createdAt ?? i,
          updatedAt: i,
          sourceSha256: rl(n),
          compiledAt: i
        };
      await Vc({
        filePath: t,
        contents: JSON.stringify(l),
        mode: 438
      });
    }
    function il(e, t) {
      const r = e.split(/\r?\n/).find(e => new RegExp(`^\\s*${t}\\s*:`).test(e)),
        n = r?.replace(new RegExp(`^\\s*${t}\\s*:\\s*`), "");
      if (!n) return;
      const s = function (e) {
          let t;
          for (let r = 0; r < e.length; r++) {
            const n = e[r];
            if ('"' !== n && "'" !== n || 0 !== r && "\\" === e[r - 1]) {
              if ("#" === n && void 0 === t) return e.slice(0, r);
            } else t = t === n ? void 0 : t ?? n;
          }
          return e;
        }(n).trim(),
        o = s.match(/^(['"])(.*)\1$/);
      return o ? o[2]?.trim() : s;
    }
    function al(e) {
      return e.map(e => {
        if ("agentFetched" !== e.type?.type.case || !e.content) return e;
        if (function (e) {
          const t = e.match(/^\s*---\r?\n([\s\S]*?)\r?\n---/);
          if (!t) return !1;
          const r = t[1] ?? "";
          return "true" === il(r, "mode")?.toLowerCase() && ["icon", "color", "reminder"].every(e => {
            const t = il(r, e);
            return void 0 !== t && t.length > 0;
          });
        }(e.content)) return e;
        const t = e.clone();
        return t.content = "", t;
      });
    }
    function cl(e, t) {
      const r = [[t.canvasesDir, "<canvasesDir>"], [t.sdkSourceDir, "<sdkSourceDir>"], [(0, he.homedir)(), "~"]];
      r.sort((e, t) => t[0].length - e[0].length);
      let n = e;
      for (const [e, t] of r) 0 !== e.length && n.includes(e) && (n = n.split(e).join(t));
      return n;
    }
    function ll(e, t) {
      return e ? (0, v.join)(e, "terminals", `${t}.txt`) : void 0;
    }
    class ul {
      constructor() {
        this.tail = Promise.resolve();
      }
      queue(e) {
        const t = this.tail.then(async () => {
          await e();
        });
        this.tail = t.catch(() => {});
      }
    }
    class dl extends Oi {
      constructor(e, t, r, n, s = () => !1, o = () => {}) {
        super(), this.command = e, this.cwd = t, this.abortShell = r, this.onExit = n, this.isShellExecOutputBackpressureEnabled = s, this.getShellExecOutputSuppressionOptions = o, this.writeEmitter = this._register(new H.EventEmitter()), this.onDidWrite = this.writeEmitter.event, this.writeBufferEmitter = this._register(new H.EventEmitter()), this.onDidWriteBuffer = this.writeBufferEmitter.event, this.closeEmitter = this._register(new H.EventEmitter()), this.onDidClose = this.closeEmitter.event, this.isStarted = !1, this.hasExited = !1, this.hasClosed = !1, this.abortRequestedByUser = !1, this.pendingOutput = [], this.isOutputPaused = !1, this.pauseWaiters = [];
      }
      handleInput(e) {
        "" !== e || this.hasExited || (this.abortRequestedByUser = !0, this.abortShell());
      }
      getEventHandler() {
        return {
          onStdout: e => this.handleShellOutput(e),
          onStderr: e => this.handleShellOutput(e),
          onExit: e => this.handleExit(e),
          onStart: () => this.handleStart()
        };
      }
      open(e) {
        if (!(this.isStarted || this.hasExited || this.isDisposed)) {
          this.isStarted = !0, this.emitImmediate(this.osc633("P", `Cwd=${this.escapeOscValue(this.cwd)}`)), this.emitImmediate(this.osc633("P", "HasRichCommandDetection=True")), this.showPrompt(), this.showCommand(this.command);
          for (const e of this.pendingOutput) this.writeBufferEmitter.fire(e);
          this.pendingOutput = [];
        }
      }
      pause() {
        this.isOutputPaused = !0;
      }
      resume(e) {
        if (!this.isOutputPaused && !e?.force) return;
        this.isOutputPaused = !1;
        const t = this.pauseWaiters;
        this.pauseWaiters = [];
        for (const e of t) e();
      }
      async awaitUnpaused() {
        for (; this.isOutputPaused;) await new Promise(e => this.pauseWaiters.push(e));
      }
      close() {
        this.resume(), this.hasClosed || (this.hasClosed = !0, this.hasExited || this.emitImmediate("\r\n[Terminal closing]\r\n"), this.closeEmitter.fire());
      }
      dispose() {
        this.resume(), super.dispose();
      }
      handleStart() {}
      async handleShellOutput(e) {
        this.isTerminalClosed() || this.isDisposed || (await this.awaitUnpaused(), this.isTerminalClosed() || this.isDisposed || this.writeShellStreamOutput(e));
      }
      writeShellStreamOutput(e) {
        if (!this.isShellExecOutputBackpressureEnabled()) return void this.emitShellOutput(e);
        if (this.isDisposed) return;
        void 0 === this.outputSuppressor && (this.outputSuppressor = this._register(new G.vu(this.getShellExecOutputSuppressionOptions())));
        const t = this.outputSuppressor.record(Buffer.byteLength(e, "utf8"));
        t.noticeJustTriggered && this.emitShellOutput(G.Ls), t.shouldForward && this.emitShellOutput(e);
      }
      emitShellOutput(e) {
        const t = Buffer.from(e);
        this.isStarted ? this.writeBufferEmitter.fire(t) : this.pendingOutput.push(t);
      }
      emitImmediate(e) {
        this.emitShellOutput(e);
      }
      handleExit(e) {
        if (!this.hasExited && !this.isDisposed) {
          if (this.resume({
            force: !0
          }), !this.isStarted) return this.hasExited = !0, void this.onExit({
            code: e,
            aborted: this.abortRequestedByUser || null === e
          });
          this._completeExit(e);
        }
      }
      _completeExit(e) {
        this.hasExited = !0, this.showCommandCompleted(e ?? 0), this.emitImmediate("\r\n"), this.hasClosed || (this.hasClosed = !0, this.closeEmitter.fire(e ?? 0)), this.onExit({
          code: e,
          aborted: this.abortRequestedByUser || null === e
        });
      }
      hasExitOccurred() {
        return this.hasExited;
      }
      acknowledgeExternalTeardown() {
        this.hasExited = !0, this.resume({
          force: !0
        });
      }
      isTerminalClosed() {
        return this.hasExited || this.hasClosed;
      }
      showPrompt() {
        this.emitImmediate(this.osc633("A")), this.emitImmediate("$ "), this.emitImmediate(this.osc633("B"));
      }
      showCommand(e) {
        this.emitImmediate(this.osc633("E", this.escapeOscValue(e))), this.emitImmediate(`${e}\r\n`), this.emitImmediate(this.osc633("C"));
      }
      showCommandCompleted(e) {
        this.emitImmediate(this.osc633("D", e.toString()));
      }
      escapeOscValue(e) {
        return e.replace(/\\/g, "\\\\").replace(/;/g, "\\x3b").replace(/[\x00-\x1f]/g, e => `\\x${e.charCodeAt(0).toString(16).padStart(2, "0")}`);
      }
      osc633(e, ...t) {
        return `]633;${[e, ...t].filter(e => void 0 !== e).join(";")}`;
      }
    }
    class pl extends Oi {
      constructor(e) {
        super(), this.projectDir = e, this.terminals = new Map(), this.pseudoTerminals = new Map(), this.abortFunctions = new Map(), this.closeListeners = new Map(), this.trackedWork = new Map(), this.headlessShells = new Map(), this.completionPublishedShellIds = new Set(), this.shellWorkNotificationQueue = new ul();
      }
      async createTerminal(e) {
        const {
            shellId: t,
            command: r,
            cwd: n,
            registerEventHandler: s,
            conversationId: o,
            abortShell: i,
            description: a,
            toolCallId: c,
            isShellExecOutputBackpressureEnabled: l = () => !1,
            getShellExecOutputSuppressionOptions: u = () => {}
          } = e,
          d = `Cursor (${this.extractCommandDescription(r)})`;
        let p;
        const m = new dl(r, n, i, e => {
          const r = e.aborted ? "aborted" : 0 === e.code ? "success" : "error",
            n = e.aborted || 0 === e.code || null === e.code ? void 0 : `exit_code=${e.code}`;
          this.enqueueShellCompletion(t, r, n), this.disposeShellTerminal(t);
        }, l, u);
        this.pseudoTerminals.set(t, m), p = H.window.createTerminal({
          name: d,
          pty: m,
          convertEol: !0,
          iconPath: new H.ThemeIcon("infinity"),
          hideFromUser: !1,
          metadata: {
            backgroundShellId: t,
            conversationId: o,
            agentOwned: !0
          }
        }), this.terminals.set(t, p), this.abortFunctions.set(t, i);
        const h = this.createShellWorkItem({
          shellId: t,
          command: r,
          conversationId: o,
          description: a,
          toolCallId: c
        });
        this.trackedWork.set(t, h), this.shellWorkNotificationQueue.queue(() => this.notifyShellUpserted(h)), s(m.getEventHandler());
        const f = H.window.onDidCloseTerminal(e => {
          if (e === p) {
            m.hasExitOccurred() || this.enqueueShellCompletion(t, "aborted", "terminated_by_user");
            const e = this.abortFunctions.get(t);
            e && e(), this.cleanupShell(t);
          }
        });
        this.closeListeners.set(t, f);
      }
      async trackHeadlessShell(e) {
        const {
          shellId: t,
          command: r,
          conversationId: n,
          abortShell: s,
          description: o,
          toolCallId: i,
          onCleanup: a
        } = e;
        this.abortFunctions.set(t, s), this.headlessShells.set(t, a);
        const c = this.createShellWorkItem({
          shellId: t,
          command: r,
          conversationId: n,
          description: o,
          toolCallId: i
        });
        this.trackedWork.set(t, c), this.shellWorkNotificationQueue.queue(() => this.notifyShellUpserted(c));
      }
      shouldForwardShellOutputCompletion(e) {
        if ("task_progress" === e.reason) return !0;
        if ("task_finished" !== e.reason) return !1;
        const t = this.getShellIdFromCompletionTaskId(e.taskId);
        return void 0 !== t && (this.headlessShells.has(t) || this.terminals.has(t));
      }
      enqueueShellOutputCompletion(e) {
        if ("shell" !== e.kind) return;
        const t = this.getShellIdFromCompletionTaskId(e.taskId);
        if (void 0 === t) return;
        const r = this.trackedWork.get(t);
        if ("task_finished" === e.reason) return this.completionPublishedShellIds.has(t) || !r?.composerId || (this.completionPublishedShellIds.add(t), this.forwardShellOutputCompletion(t, r.composerId, e.toolCallId ?? r.toolCallId, e)), void this.backupDisposeShellTerminal(t);
        r?.composerId && this.forwardShellOutputCompletion(t, r.composerId, e.toolCallId ?? r.toolCallId, e);
      }
      backupDisposeShellTerminal(e) {
        if (this.headlessShells.has(e)) return void this.cleanupShell(e);
        const t = this.pseudoTerminals.get(e);
        t?.hasExitOccurred() || (t?.acknowledgeExternalTeardown(), this.disposeShellTerminal(e));
      }
      disposeShellTerminal(e) {
        const t = this.terminals.get(e),
          r = this.pseudoTerminals.get(e);
        this.cleanupShell(e, {
          disposePty: !1
        }), (t || r) && queueMicrotask(() => {
          r?.dispose(), this.pseudoTerminals.delete(e), t?.dispose();
        });
      }
      createShellWorkItem(e) {
        return {
          id: String(e.shellId),
          kind: "shell",
          composerId: e.conversationId ?? "",
          title: e.description || e.command,
          startTimeMs: Date.now(),
          ...(void 0 !== e.toolCallId ? {
            toolCallId: e.toolCallId
          } : {})
        };
      }
      async notifyShellUpserted(e) {
        try {
          await H.cursor.upsertBackgroundShellWork(e);
        } catch {}
      }
      async notifyShellCleared(e) {
        try {
          await H.cursor.clearBackgroundShellWork(String(e));
        } catch {}
      }
      async notifyBackgroundTaskCompletion(e) {
        try {
          await H.cursor.enqueueBackgroundWakeup({
            conversationId: e.composerId,
            id: e.taskId,
            source: "shell",
            payload: e
          });
        } catch {}
      }
      async getLongRunningJobsEnabled() {
        return void 0 !== this.longRunningJobsEnabled ? this.longRunningJobsEnabled : (this.longRunningJobsEnabledPromise || (this.longRunningJobsEnabledPromise = Promise.resolve(H.cursor.checkFeatureGate("long_running_jobs")).then(e => (this.longRunningJobsEnabled = e, e), () => (this.longRunningJobsEnabled = !1, !1))), this.longRunningJobsEnabledPromise);
      }
      enqueueShellCompletion(e, t, r) {
        if (this.completionPublishedShellIds.has(e)) return;
        const n = this.trackedWork.get(e);
        n && n.composerId && (this.completionPublishedShellIds.add(e), this.shellWorkNotificationQueue.queue(() => this.getLongRunningJobsEnabled().then(s => {
          if (s) return this.notifyBackgroundTaskCompletion(function (e) {
            const t = ll(e.projectDir, e.shellId);
            return {
              composerId: e.composerId,
              taskId: String(e.shellId),
              ...(void 0 !== e.toolCallId ? {
                toolCallId: e.toolCallId
              } : {}),
              kind: "shell",
              status: e.status,
              title: e.title,
              ...(e.detail ? {
                detail: e.detail
              } : {}),
              ...(t ? {
                outputPath: t
              } : {}),
              reason: "task_finished"
            };
          }({
            projectDir: this.projectDir,
            shellId: e,
            composerId: n.composerId,
            toolCallId: n.toolCallId,
            title: n.title,
            status: t,
            ...(r ? {
              detail: r
            } : {})
          }));
        })));
      }
      forwardShellOutputCompletion(e, t, r, n) {
        this.shellWorkNotificationQueue.queue(() => this.getLongRunningJobsEnabled().then(s => {
          if (!s) return;
          const o = n.outputPath ?? ll(this.projectDir, e);
          return this.notifyBackgroundTaskCompletion({
            composerId: t,
            taskId: n.taskId,
            ...(void 0 !== r ? {
              toolCallId: r
            } : {}),
            kind: n.kind,
            status: n.status,
            title: n.title,
            ...(n.detail ? {
              detail: n.detail
            } : {}),
            ...(o ? {
              outputPath: o
            } : {}),
            ...(n.reason ? {
              reason: n.reason
            } : {})
          });
        }));
      }
      getShellIdFromCompletionTaskId(e) {
        const t = e.trim().split(":", 1)[0];
        if (!t) return;
        const r = Number(t);
        return Number.isInteger(r) ? r : void 0;
      }
      cleanupShell(e, t) {
        const r = t?.disposePty ?? !0;
        this.terminals.delete(e), r && (this.pseudoTerminals.get(e)?.dispose(), this.pseudoTerminals.delete(e)), this.abortFunctions.delete(e), this.headlessShells.get(e)?.(), this.headlessShells.delete(e), this.disposeCloseListener(e), this.trackedWork.has(e) && (this.trackedWork.delete(e), this.shellWorkNotificationQueue.queue(() => this.notifyShellCleared(e)));
      }
      disposeCloseListener(e) {
        const t = this.closeListeners.get(e);
        t && (t.dispose(), this.closeListeners.delete(e));
      }
      async listBackgroundShellWork(e) {
        const t = [...this.trackedWork.values()];
        return e ? t.filter(t => t.composerId === e) : t;
      }
      async killBackgroundShell(e) {
        const t = Number(e);
        if (!Number.isInteger(t)) return !1;
        const r = this.abortFunctions.get(t);
        return !!r && (this.disposeCloseListener(t), this.terminals.get(t)?.dispose(), this.enqueueShellCompletion(t, "aborted", "terminated_by_user"), r(), this.cleanupShell(t), !0);
      }
      async showBackgroundShell(e) {
        const t = Number(e);
        if (!Number.isInteger(t)) return !1;
        const r = this.terminals.get(t);
        if (r) return r.show(!1), !0;
        if (this.headlessShells.has(t) && this.projectDir) {
          const e = ll(this.projectDir, t);
          if (void 0 === e) return !1;
          const r = H.Uri.file(e);
          return H.cursor.isGlass ? (await H.commands.executeCommand("glass.openFileInStableTab", {
            uri: {
              scheme: r.scheme,
              path: r.path
            }
          }), !0) : (await H.commands.executeCommand("vscode.open", r, {
            preview: !1
          }), !0);
        }
        return !1;
      }
      extractCommandDescription(e) {
        const t = e.split("\n")[0];
        return (t.length > 50 ? t.substring(0, 47) + "..." : t) || "Shell";
      }
      getTerminal(e) {
        return this.terminals.get(e);
      }
      dispose() {
        if (!this.isDisposed) {
          for (const e of this.abortFunctions.values()) e();
          for (const e of this.terminals.values()) e.dispose();
          for (const e of [...this.trackedWork.keys()]) this.cleanupShell(e);
          for (const e of this.pseudoTerminals.values()) e.dispose();
          this.terminals.clear(), this.pseudoTerminals.clear(), this.abortFunctions.clear(), this.closeListeners.clear(), this.trackedWork.clear(), super.dispose();
        }
      }
    }
    var ml = __webpack_require__(59903);
    class hl {
      constructor(e, t) {
        this.ignoreService = e, this.provider = t, this.worktreeGuardByRootsKey = new Map();
      }
      setWorktreeGuardInfo(e, t) {
        const r = this.getRootsKey(e);
        void 0 !== t ? this.worktreeGuardByRootsKey.set(r, t) : this.worktreeGuardByRootsKey.delete(r);
      }
      getWorktreeGuardInfo(e) {
        return this.worktreeGuardByRootsKey.get(this.getRootsKey(e));
      }
      getRootsKey(e) {
        return e.slice().sort().join("|");
      }
      async executeIndexedGrep(e, t, r) {
        const n = await this.provider();
        if (void 0 === n) return;
        const s = this.getWorktreeGuardInfo(t);
        if ((0, z.fl)({
          targetPath: r.path,
          workspacePaths: t,
          mainWorktreePath: s?.mainWorktreePath
        })) throw new Error(z.PS);
        const o = r.outputMode ?? "content",
          i = {
            path: r.path,
            context: r.context,
            contextBefore: r.contextBefore,
            contextAfter: r.contextAfter,
            literal: !1,
            caseInsensitive: r.caseInsensitive,
            multiline: r.multiline,
            sort: r.sort,
            includes: void 0 !== r.glob ? [r.glob] : void 0,
            excludes: void 0
          };
        try {
          return "content" === o ? await this.executeContentMode(n, t, r.pattern, i) : "files_with_matches" === o ? await this.executeFilesMode(n, t, r.pattern, i) : "count" === o ? await this.executeCountMode(n, t, r.pattern, i) : void 0;
        } catch (e) {
          return;
        }
      }
      async executeContentMode(e, t, r, n) {
        const s = await e.queryContent(t, r, n);
        if (null === s) return;
        const o = {};
        for (const [e, t] of Object.entries(s)) {
          const r = [];
          let n = t.totalLines,
            s = t.totalMatchedLines;
          for (const o of t.byFile) {
            const t = o.matches ?? [],
              i = await (0, L.yeE)((0, z.o1)(o.file, e));
            if (null === i || (await this.ignoreService.isIgnoredByAny(i))) {
              n -= t.length, s -= t.filter(e => !e.isContextLine).length;
              continue;
            }
            const a = new ml.uI({
              file: o.file,
              matches: t.map(e => new ml.dx({
                lineNumber: e.lineNumber,
                content: e.content,
                isContextLine: e.isContextLine
              }))
            });
            r.push(a);
          }
          const i = new ml.Zp({
            matches: r,
            totalLines: n,
            totalMatchedLines: s,
            clientTruncated: t.truncated
          });
          o[e] = new ml.vD({
            result: {
              case: "content",
              value: i
            }
          });
        }
        return o;
      }
      async executeFilesMode(e, t, r, n) {
        const s = await e.queryContent(t, r, {
          ...n,
          mode: "files_only"
        });
        if (null === s) return;
        const o = {};
        for (const [e, t] of Object.entries(s)) {
          const r = [];
          let n = 0;
          for (const s of t.byFile) {
            const t = await (0, L.yeE)((0, z.o1)(s.file, e));
            null === t || (await this.ignoreService.isIgnoredByAny(t)) ? n++ : r.push(s.file);
          }
          const s = new ml.T7({
            files: r,
            totalFiles: t.totalFiles - n,
            clientTruncated: t.truncated
          });
          o[e] = new ml.vD({
            result: {
              case: "files",
              value: s
            }
          });
        }
        return o;
      }
      async executeCountMode(e, t, r, n) {
        const s = await e.queryContent(t, r, {
          ...n,
          mode: "count"
        });
        if (null === s) return;
        const o = {};
        for (const [e, t] of Object.entries(s)) {
          const r = [];
          let n = 0,
            s = 0;
          for (const o of t.byFile) {
            const t = o.count ?? 0,
              i = await (0, L.yeE)((0, z.o1)(o.file, e));
            null === i || (await this.ignoreService.isIgnoredByAny(i)) ? s++ : (r.push(new ml.sS({
              file: o.file,
              count: t
            })), n += t);
          }
          const i = new ml.xA({
            counts: r,
            totalFiles: t.totalFiles - s,
            totalMatches: n,
            clientTruncated: t.truncated
          });
          o[e] = new ml.vD({
            result: {
              case: "count",
              value: i
            }
          });
        }
        return o;
      }
      async getTrackedState(e) {
        const t = this.provider();
        if (void 0 !== t) try {
          const r = await t.getTrackedState(e);
          if (null === r) return;
          const n = {};
          for (const [e, t] of Object.entries(r)) n[e] = {
            gitStatus: t.gitStatus,
            gitBranchName: t.gitBranchName
          };
          return n;
        } catch {
          return;
        }
      }
    }
    var fl = __webpack_require__(27647),
      gl = __webpack_require__(34175);