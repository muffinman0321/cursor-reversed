async function Vt(t) {
      let e, n;
      try {
        e = await (0, r.lstat)(t), n = await (0, r.realpath)(t);
      } catch (t) {
        return {
          status: "invalid",
          reason: t instanceof Error && "code" in t ? `stat-${String(t.code)}` : "stat-failed"
        };
      }
      return !e.isFile() || e.isSymbolicLink() ? {
        status: "invalid",
        reason: "path-not-regular-file"
      } : {
        stats: e,
        realPath: n
      };
    }
    async function Kt(t, e) {
      try {
        for (const e of t) {
          const t = await (0, r.lstat)(e);
          if (!t.isDirectory() || t.isSymbolicLink()) return;
        }
        return await (0, r.realpath)(e);
      } catch {
        return;
      }
    }
    function Xt(t) {
      const e = i.resolve(t.path);
      if (i.basename(e) === K.Rj) for (const n of t.replicaFilesDirs) {
        const t = i.resolve(n, It.sz),
          a = i.relative(t, e).split(i.sep);
        if (2 !== a.length || void 0 === a[0] || !Lt.test(a[0]) || a[1] !== K.Rj) continue;
        const r = a[0].toLowerCase(),
          s = i.join(t, r);
        return {
          filesDir: i.resolve(n),
          canvasId: r,
          canvasDir: s,
          sourcePath: i.join(s, It.EN),
          bundlePath: e
        };
      }
    }
    function Yt(t) {
      const e = i.dirname(t.canvasDir);
      return Kt([t.filesDir, e, t.canvasDir], e);
    }
    async function Zt(t) {
      if (!zt(t) || !Bt(t)) return {
        status: "invalid",
        reason: "path-not-managed-canvas"
      };
      const e = await Vt(t);
      return "status" in e ? e : zt(e.realPath) && Bt(e.realPath) ? {
        status: "valid",
        stats: e.stats,
        realPath: e.realPath
      } : {
        status: "invalid",
        reason: "realpath-not-managed-canvas"
      };
    }
    async function Qt(t) {
      const {
          path: e,
          peerAgentStoreFilesDirs: n,
          replicaAgentStoreFilesDirs: a,
          cloudCanvasCacheDir: r
        } = t,
        s = i.basename(e);
      if (!zt(e) || !tt(s) && s !== K.Rj) return {
        status: "invalid",
        reason: "path-not-canvas-bundle"
      };
      const o = await Vt(e);
      if ("status" in o) return o;
      const c = {
        status: "valid",
        stats: o.stats,
        realPath: o.realPath
      };
      if (void 0 !== r) {
        const t = await Kt([r], r);
        if (void 0 !== t && Ut(i.relative(t, o.realPath), tt)) return c;
      }
      const l = Xt({
        path: e,
        replicaFilesDirs: a
      });
      if (void 0 !== l) {
        const t = await Yt(l),
          e = void 0 === t ? void 0 : i.relative(t, o.realPath).split(i.sep);
        return void 0 === e || 2 !== e.length || e[0]?.toLowerCase() !== l.canvasId || e[1] !== s ? {
          status: "invalid",
          reason: "realpath-not-replica-canvas-store"
        } : c;
      }
      for (const t of n) {
        const e = i.join(t, "artifacts"),
          n = i.join(e, ...X.split("/")),
          a = await Kt([t, e, n], n);
        if (void 0 !== a && Ut(i.relative(a, o.realPath), tt)) return c;
      }
      return {
        status: "invalid",
        reason: "realpath-not-peer-canvas-store"
      };
    }
    async function te(t) {
      const {
        path: e,
        cloudCanvasCacheDir: n
      } = t;
      if (void 0 === n || !zt(e) || !qt(i.basename(e))) return {
        status: "invalid",
        reason: "path-not-managed-canvas"
      };
      const a = await Vt(e);
      if ("status" in a) return a;
      const r = await Kt([n], n);
      return void 0 !== r && Ut(i.relative(r, a.realPath), qt) ? {
        status: "valid",
        stats: a.stats,
        realPath: a.realPath
      } : {
        status: "invalid",
        reason: "path-not-managed-canvas"
      };
    }
    const ee = (0, B.h)("canvas-server");
    class ne {
      constructor(t) {
        this._started = !1, this.logContext = t.logContext ?? (0, q.q6)(), this.canvasServer = new Et({
          logContext: this.logContext,
          runtimeDir: t.runtimeDir,
          nodeExecPath: t.nodeExecPath
        });
      }
      onAction(t) {
        this.canvasServer.onAction(t);
      }
      onError(t) {
        this.canvasServer.onError(t);
      }
      onErrorCleared(t) {
        this.canvasServer.onErrorCleared(t);
      }
      async _ensureStarted() {
        this._started || (this._startPromise || (this._startPromise = this.canvasServer.start().then(() => {
          this._started = !0;
        }).catch(t => {
          throw this._startPromise = void 0, t;
        })), await this._startPromise);
      }
      get sessionToken() {
        return this.canvasServer.sessionToken;
      }
      async stop() {
        this._startPromise && !this._started && (await this._startPromise.catch(() => {})), this._started && (await this.canvasServer.stop(), this._started = !1, this._startPromise = void 0, ee.info(this.logContext, "Canvas server stopped"));
      }
      async registerCanvas(t) {
        await this._ensureStarted();
        const e = await this.canvasServer.registerCanvas(t);
        return ee.info(this.logContext, "Registered canvas", {
          path: t.path,
          kind: t.kind ?? "source",
          canvasId: e.canvasId
        }), e;
      }
      getCanvasUrl(t) {
        return this.canvasServer.getUrl(t.canvasId, t.preview);
      }
      async destroyCanvas(t) {
        await this.canvasServer.destroyCanvas({
          canvasId: t.canvasId
        });
      }
      getRegisteredCanvasPath(t) {
        return this.canvasServer.getRegisteredCanvasPath(t);
      }
      async getShareArtifact(t) {
        return await this._ensureStarted(), this.canvasServer.getShareArtifact({
          path: t.path
        });
      }
      pushState(t) {
        return this.canvasServer.pushState({
          canvasId: t.canvasId,
          channel: t.channel,
          jsonPayload: t.payload
        });
      }
      pushStateAll(t) {
        this.canvasServer.pushStateAll({
          channel: t.channel,
          jsonPayload: t.payload
        });
      }
      get isRunning() {
        return this._started;
      }
    }
    var ae = n(73136);
    const re = "cursor/canvas",
      se = "grok/canvas",
      ie = new Map([[re, "cursor"], [se, "grok"]]),
      oe = /^\s*(?:import|export)(\s+type)?\s+(?!default\b)((?:[\w\s*,{}]+)\s+from\s+|(?=["']))["']([^"']+)["']/gm;
    function ce(t) {
      const e = [];
      oe.lastIndex = 0;
      for (const n of t.matchAll(oe)) {
        const t = n[1],
          a = n[2] ?? "",
          r = n[3];
        void 0 !== r && e.push({
          specifier: r,
          isTypeOnly: void 0 !== t || ue(a)
        });
      }
      return e;
    }
    function le(t) {
      const e = new Set();
      for (const {
        specifier: n
      } of t) {
        const t = ie.get(n);
        void 0 !== t && e.add(t);
      }
      return e;
    }
    function ue(t) {
      const e = t.replace(/\s+from\s+$/u, "").trim();
      if (!e.startsWith("{") || !e.endsWith("}")) return !1;
      const n = e.slice(1, -1).split(",").map(t => t.trim()).filter(t => t.length > 0);
      return n.length > 0 && n.every(t => /^type\s+\S/u.test(t));
    }
    function de(t) {
      let e = "",
        n = 0;
      for (; n < t.length;) {
        const a = t[n],
          r = t[n + 1];
        if ("/" !== a || "/" !== r) {
          if ("/" !== a || "*" !== r) e += a ?? "", n += 1;else {
            for (n += 2; n < t.length && ("*" !== t[n] || "/" !== t[n + 1]);) "\n" === t[n] && (e += "\n"), n += 1;
            n += 2;
          }
        } else for (n += 2; n < t.length && "\n" !== t[n];) n += 1;
      }
      return e;
    }
    async function he(t) {
      const e = await Promise.resolve().then(n.t.bind(n, 41503, 19)),
        a = ot((await e.transform(t.source, {
          loader: pe(t.canvasPath),
          jsx: "transform",
          jsxFactory: "React.createElement",
          jsxFragment: "React.Fragment",
          format: "esm",
          target: "es2022",
          sourcefile: i.basename(t.canvasPath),
          logLevel: "silent"
        })).code);
      var r;
      const s = rt(Z({
        runtimeEsm: await async function (t, e) {
          const a = function (t) {
              return "grok" === t ? "canvas-runtime-grok.esm.js" : "canvas-runtime.esm.js";
            }(e),
            r = i.join(t ?? i.join(i.dirname((0, ae.fileURLToPath)(require("url").pathToFileURL(__filename).href)), "runtime"), a);
          try {
            const t = await Promise.resolve().then(n.t.bind(n, 51455, 19));
            return await t.readFile(r, "utf-8");
          } catch (t) {
            throw new Error(`Missing canvas runtime module "${a}" in ${i.dirname(r)}.`, {
              cause: t
            });
          }
        }(t.runtimeDir, t.kit ?? (r = t.source, le(ce(de(r))).has("grok") ? "grok" : "cursor")),
        userModule: a
      }));
      if (!et(s, {})) throw new Error("Canvas share exceeds content limits.");
      return {
        appJs: new Uint8Array(s),
        userModule: a
      };
    }
    function pe(t) {
      switch (i.extname(t).toLowerCase()) {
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
    (0, i.resolve)((0, ae.fileURLToPath)(new URL(".", require("url").pathToFileURL(__filename).href)), "..");
    const fe = [30, 120, 300];
    function ve(t) {
      const e = t?.code;
      return "EPERM" === e || "EACCES" === e || "EBUSY" === e;
    }
    const me = t => new Promise(e => setTimeout(e, t));
    async function ge(t) {
      const {
          filePath: e,
          contents: n,
          mode: s
        } = t,
        i = `${e}.tmp-${(0, a.randomBytes)(6).toString("hex")}`;
      try {
        await (0, r.writeFile)(i, n, {
          mode: s
        });
        try {
          return void (await (0, r.rename)(i, e));
        } catch (t) {
          if (!ve(t)) throw t;
          for (const t of fe) {
            await me(t);
            try {
              return void (await (0, r.rename)(i, e));
            } catch (t) {
              if (!ve(t)) throw t;
            }
          }
          await (0, r.writeFile)(e, n, {
            mode: s
          }), await (0, r.unlink)(i).catch(() => {});
        }
      } catch (t) {
        throw await (0, r.unlink)(i).catch(() => {}), t;
      }
    }
    async function ye(t) {
      const e = await async function (t, e) {
        try {
          const n = Q((0, P.gunzipSync)(t, {
              maxOutputLength: 2e7
            }).toString("utf8")),
            a = "bundle-v1" === n.kind ? n.bundle.userModule : n.source;
          return await ge({
            filePath: e,
            contents: a
          }), e;
        } catch {
          return;
        }
      }(t.bundleGzip, t.sourcePath);
      return void 0 === e ? {
        bundlePath: t.bundlePath
      } : {
        bundlePath: t.bundlePath,
        sourcePath: e
      };
    }
    async function we(t) {
      const {
        bundleGzip: e,
        cacheDir: n
      } = t;
      if (e.byteLength > wt) throw new Error("Cloud canvas bundle exceeds the compressed size limit");
      if (!(0, K.IR)(e)) throw new Error("Cloud canvas bundle is not gzip data");
      const s = (0, a.createHash)("sha256").update(e).digest("hex"),
        o = i.join(n, `${s}.canvas.bundle.gz`),
        c = i.join(n, `${s}.canvas.tsx`);
      try {
        const t = new Date();
        await (0, r.utimes)(o, t, t);
        try {
          return await (0, r.utimes)(c, t, t), {
            bundlePath: o,
            sourcePath: c
          };
        } catch (t) {
          if ("ENOENT" !== t.code) throw t;
          return ye({
            bundleGzip: e,
            bundlePath: o,
            sourcePath: c
          });
        }
      } catch (t) {
        if ("ENOENT" !== t.code) throw t;
      }
      return await (0, r.mkdir)(n, {
        recursive: !0
      }), await ge({
        filePath: o,
        contents: e
      }), ye({
        bundleGzip: e,
        bundlePath: o,
        sourcePath: c
      });
    }
    async function be(t) {
      let e;
      try {
        e = await (0, r.readdir)(t);
      } catch {
        return;
      }
      const n = async (t, e) => {
          try {
            const n = await (0, r.lstat)(t);
            return n.mtimeMs > e ? 0 : (await (0, r.unlink)(t), n.size);
          } catch {
            return 0;
          }
        },
        a = [];
      for (const n of e) {
        const e = i.join(t, n);
        try {
          const t = await (0, r.lstat)(e);
          t.isFile() && !t.isSymbolicLink() && a.push({
            path: e,
            mtimeMs: t.mtimeMs,
            size: t.size
          });
        } catch {}
      }
      const s = Date.now(),
        o = [];
      for (const t of a) s - t.mtimeMs > 12096e5 ? await n(t.path, t.mtimeMs) : o.push(t);
      o.sort((t, e) => t.mtimeMs - e.mtimeMs);
      let c = o.reduce((t, e) => t + e.size, 0);
      for (const t of o) {
        if (c <= 268435456) break;
        c -= await n(t.path, t.mtimeMs);
      }
    }
    new Map();
    new Set(["transparent", "currentcolor", "none", "inherit", "initial", "unset", "revert", "revert-layer", "auto"]), new Set("aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue\nblueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk\ncrimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki\ndarkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen\ndarkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue\ndimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite\ngold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki\nlavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan\nlightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen\nlightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen\nmagenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen\nmediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream\nmistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid\npalegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum\npowderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown\nseagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen\nsteelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow\nyellowgreen".split(/\s+/u));
    new Set("=([{,:;?+|&!~^%*<"), new Set(["return", "case", "typeof", "in", "of", "default", "yield", "await", "throw", "else", "do"]);
    new Set(["(", "[", "{"]), new Set([")", "]", "}"]);
    var Se = n(46144);
    (0, Se.Pu)("canvas.compile.result", {
      description: "compileCanvasSource outcomes by result",
      labelNames: ["result"]
    }), (0, Se.v5)("canvas.compile.phase_ms", {
      description: "Wall time for each compileCanvasSource phase (bootstrap, queue_wait, typecheck, bundle, total)",
      labelNames: ["phase"]
    }), (0, Se.v5)("canvas.compile.source_bytes", {
      description: "UTF-8 byte length of canvas source at compile start"
    }), (0, Se.v5)("canvas.compile.bundle_bytes", {
      description: "UTF-8 byte length of the uncompressed canvas share bundle before gzip"
    }), (0, Se.v5)("canvas.compile.gzip_bytes", {
      description: "Byte length of the gzipped canvas share bundle (appJs)"
    });
    new Map();
    (0, i.resolve)((0, ae.fileURLToPath)(new URL(".", require("url").pathToFileURL(__filename).href)), ".."), new Map();
    const _e = /^\s*\/\/\s*cursor-canvas-title:[ \t]*(.*)$/m;
    function Ce(t) {
      return (0, a.createHash)("sha256").update(t, "utf8").digest("hex");
    }
    class ke extends Error {
      constructor() {
        super("Canvas source changed after diagnostics; save again to type-check the new source"), this.name = "CanvasDiagnosticsSourceMismatchError";
      }
    }
    async function xe(t) {
      try {
        const e = JSON.parse(await (0, r.readFile)(i.join(t, K._g), "utf8"));
        if (null === e || "object" != typeof e || Array.isArray(e)) return;
        const n = e,
          a = t => "string" == typeof t ? t : void 0;
        return {
          createdAt: a(n.createdAt),
          title: a(n.title),
          sourceSha256: a(n.sourceSha256)
        };
      } catch {
        return;
      }
    }
    async function Pe(t) {
      const e = i.join(t.layout.canvasDir, K._g);
      for (const n of [t.layout.bundlePath, e]) {
        const t = await (0, r.lstat)(n).catch(() => {});
        if (t?.isSymbolicLink()) throw new Error(`Refusing to write replica canvas artifact through a symlink: ${i.basename(n)}`);
      }
      const n = await (0, r.readFile)(t.layout.sourcePath);
      if (void 0 !== t.expectedSourceSha256 && function (t) {
        return (0, a.createHash)("sha256").update(t).digest("hex");
      }(n) !== t.expectedSourceSha256) throw new ke();
      const s = n.toString("utf8"),
        o = await he({
          source: s,
          canvasPath: t.layout.sourcePath,
          runtimeDir: t.runtimeDir
        }),
        c = await (0, r.readFile)(t.layout.sourcePath);
      if (!n.equals(c)) throw new ke();
      await ge({
        filePath: t.layout.bundlePath,
        contents: Buffer.from(o.appJs),
        mode: 438
      });
      const l = new Date().toISOString(),
        u = await xe(t.layout.canvasDir),
        d = function (t) {
          const e = _e.exec(t)?.[1]?.trim();
          if (void 0 !== e && 0 !== e.length) return e.slice(0, 120);
        }(s) ?? u?.title,
        h = {
          version: 1,
          canvasId: t.layout.canvasId,
          ...(void 0 !== d ? {
            title: d
          } : {}),
          createdAt: u?.createdAt ?? l,
          updatedAt: l,
          sourceSha256: Ce(s),
          compiledAt: l
        };
      await ge({
        filePath: e,
        contents: JSON.stringify(h),
        mode: 438
      });
    }
    async function De(t) {
      const e = await (0, r.lstat)(t.layout.bundlePath).catch(() => {}),
        n = !0 === e?.isFile() && !e.isSymbolicLink();
      let a;
      try {
        const e = await (0, r.lstat)(t.layout.sourcePath);
        if (!e.isFile() || e.isSymbolicLink()) return n;
        a = await (0, r.readFile)(t.layout.sourcePath, "utf8");
      } catch {
        return n;
      }
      if (n) {
        const e = await xe(t.layout.canvasDir);
        if (e?.sourceSha256 === Ce(a)) return !0;
      }
      try {
        return await Pe(t), !0;
      } catch {
        return n;
      }
    }
    function Te(t) {
      let e;
      const n = i.basename(t.layout.sourcePath),
        a = (0, C.watch)(t.layout.canvasDir, {
          persistent: !1
        }, (a, r) => {
          r === n && (clearTimeout(e), e = setTimeout(() => {
            Pe({
              layout: t.layout,
              runtimeDir: t.runtimeDir
            }).catch(e => {
              t.onError?.(e);
            });
          }, 200));
        });
      return a.on("error", e => {
        t.onError?.(e);
      }), {
        close() {
          clearTimeout(e), e = void 0, a.close();
        }
      };
    }