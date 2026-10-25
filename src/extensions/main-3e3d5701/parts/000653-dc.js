class dc {
      constructor(e) {
        this._registrations = new Map(), this._dataWriteTimers = new Map(), this.logContext = e.logContext ?? (0, f.q6)(), this._runtimeDir = e.runtimeDir, this._nodeExecPath = e.nodeExecPath;
      }
      onAction(e) {
        this._actionCallback = e;
      }
      onError(e) {
        this._errorCallback = e;
      }
      onErrorCleared(e) {
        this._errorClearedCallback = e;
      }
      _readBody(e, t) {
        return new Promise((r, n) => {
          let s = "",
            o = 0,
            i = !1;
          e.on("data", e => {
            o += e.length, o > t ? i = !0 : i || (s += e.toString());
          }), e.on("end", () => {
            i ? n(new ac()) : r(s);
          }), e.on("error", n);
        });
      }
      get registeredCanvasCount() {
        return this._registrations.size;
      }
      get sessionToken() {
        return this._sessionToken;
      }
      async start() {
        if (this._server) return {
          port: this._port,
          sessionToken: this._sessionToken
        };
        Qa(this._nodeExecPath, this.logContext);
        const e = Date.now();
        this._sessionToken = Ht.randomBytes(32).toString("hex"), this._runtimeModule ??= await vc(this._runtimeDir);
        const t = ia.createServer((e, t) => {
            this._handleRequest(e, t);
          }),
          r = new Ia({
            noServer: !0
          });
        t.on("upgrade", (e, t, n) => {
          const s = new URL(e.url ?? "/", "http://127.0.0.1"),
            o = s.pathname;
          if (!this._isValidOrigin(e.headers.origin)) return void t.destroy();
          if (s.searchParams.get("token") !== this._sessionToken) return void t.destroy();
          const i = o.match(/^\/canvas\/([a-f0-9]{12})\/ws$/);
          if (!i) return void t.destroy();
          const a = this._registrations.get(i[1]);
          a ? r.handleUpgrade(e, t, n, e => {
            a.eventClients.add(e);
            for (const [t, r] of a.hostState) e.send(`{"type":"state","channel":${JSON.stringify(t)},"payload":${r}}`);
            for (const [t, r] of Object.entries(a.canvasData)) e.send(JSON.stringify({
              type: "canvas-data",
              key: t,
              value: r
            }));
            e.on("close", () => {
              a.eventClients.delete(e);
            }), e.on("error", () => {
              a.eventClients.delete(e);
            });
          }) : t.destroy();
        });
        try {
          this._port = await this._listen(t);
        } catch (e) {
          throw t.close(), e;
        }
        return this._server = t, this._wss = r, Ga.info(this.logContext, "Canvas server started", {
          port: this._port,
          startDurationMs: Date.now() - e
        }), {
          port: this._port,
          sessionToken: this._sessionToken
        };
      }
      async stop() {
        await this._flushPendingDataWrites();
        for (const e of this._registrations.values()) this._stopFileWatcher(e), this._stopDataFileWatcher(e), this._closeEventClients(e), "source" === e.kind && this._deleteStatusFile(e);
        this._registrations.clear(), this._wss?.close(), this._wss = void 0, this._server?.close(), this._server = void 0, this._port = void 0, this._sessionToken = void 0, Ga.info(this.logContext, "Canvas server stopped");
      }
      _validateId(e) {
        return /^[a-f0-9]{12}$/.test(e);
      }
      getUrl(e, t) {
        if (!this._validateId(e)) return;
        if (!this._port || !this._sessionToken) return;
        if (!this._registrations.has(e)) return;
        const r = `http://localhost:${this._port}/canvas/${e}/`,
          n = new URL(r);
        return n.searchParams.set("token", this._sessionToken), t && n.searchParams.set("preview", "1"), n.toString();
      }
      async _registerCanvas(e) {
        if (void 0 === this._port) throw new Error("CanvasServer.start() must be called before registerCanvas()");
        const t = function (e) {
          return "bundle" === e.kind ? e : {
            kind: "source",
            path: e.path
          };
        }(e);
        if ("bundle" === t.kind && !Da(r = v.basename(t.path)) && r !== Pa.Rj) throw new Error(`Canvas bundle path must end with ".canvas.bundle.gz" or be a user-store "canvas.bundle.gz": ${t.path}`);
        var r;
        const n = sc(t.path);
        if (!this._validateId(n)) throw new Error(`Invalid canvas ID: ${n}`);
        const s = this._registrations.get(n);
        if (s && (this._stopFileWatcher(s), this._stopDataFileWatcher(s), this._closeEventClients(s)), "bundle" === t.kind) {
          const e = this._dataWriteTimers.get(n);
          void 0 !== e && (clearTimeout(e), this._dataWriteTimers.delete(n));
        }
        const o = {
          kind: t.kind,
          canvasId: n,
          path: t.path,
          eventClients: new Set(),
          hostState: new Map(),
          canvasData: "source" === t.kind ? await this._readDataFile(t.path) : {},
          pendingBuild: !1,
          notifyClientsOnBuild: !1
        };
        return this._startFileWatcher(o), "source" === o.kind && this._startDataFileWatcher(o), this._registrations.set(n, o), n;
      }
      async registerCanvas(e) {
        return {
          canvasId: await this._registerCanvas(e),
          path: e.path
        };
      }
      getRegisteredCanvasPath(e) {
        if (this._validateId(e)) return this._registrations.get(e)?.path;
      }
      async getShareArtifact(e) {
        const t = sc(e.path),
          r = this._registrations.get(t);
        if (!r) return {
          appJs: "",
          dataJson: {},
          status: {
            status: "canvas-missing"
          }
        };
        const n = await this._ensureBuildState(r),
          s = mc(n);
        if ("rendered" !== s.status) return {
          appJs: "",
          dataJson: {},
          status: s
        };
        const o = {
          ...r.canvasData
        };
        let i = n.runtimeModule;
        void 0 === i && (this._runtimeModule ??= await vc(this._runtimeDir), i = this._runtimeModule);
        const a = Ua(Oa({
          runtimeEsm: i,
          userModule: n.appModule
        }));
        return qa(a, o) ? {
          appJs: a.toString("base64"),
          dataJson: o,
          status: s
        } : {
          appJs: "",
          dataJson: {},
          status: {
            status: "content-too-large"
          }
        };
      }
      pushState(e) {
        if (!this._validateId(e.canvasId)) return !1;
        const t = this._registrations.get(e.canvasId);
        return !!t && (t.hostState.set(e.channel, e.jsonPayload), this._sendStateEvent(t, e.channel, e.jsonPayload), !0);
      }
      pushStateAll(e) {
        for (const t of this._registrations.values()) t.hostState.set(e.channel, e.jsonPayload), this._sendStateEvent(t, e.channel, e.jsonPayload);
      }
      _sendStateEvent(e, t, r) {
        const n = `{"type":"state","channel":${JSON.stringify(t)},"payload":${r}}`;
        for (const t of e.eventClients) try {
          t.readyState === Ea.OPEN && t.send(n);
        } catch {
          e.eventClients.delete(t);
        }
      }
      _sendCanvasDataEvent(e, t, r) {
        const n = JSON.stringify({
          type: "canvas-data",
          key: t,
          value: r
        });
        for (const t of e.eventClients) try {
          t.readyState === Ea.OPEN && t.send(n);
        } catch {
          e.eventClients.delete(t);
        }
      }
      async destroyCanvas(e) {
        if (!this._validateId(e.canvasId)) return;
        const t = this._registrations.get(e.canvasId);
        t && ("source" === t.kind && (await this._flushDataWriteForCanvas(e.canvasId, t)), this._registrations.delete(e.canvasId), this._stopFileWatcher(t), this._stopDataFileWatcher(t), this._closeEventClients(t), "source" === t.kind && this._deleteStatusFile(t));
      }
      _startFileWatcher(e) {
        const t = e.fileWatcherSnapshot;
        this._stopFileWatcher(e);
        try {
          const r = this._captureFileWatcherSnapshot(e.path);
          e.fileWatcherSnapshot = r;
          const n = Kt.watch(e.path, {
            persistent: !1
          }, t => {
            this._registrations.get(e.canvasId) === e && (e.fileWatcherSnapshot = this._captureFileWatcherSnapshot(e.path), this._requestBuild(e, {
              notifyClients: !0
            }), "rename" === t && (this._startParentDirectoryFileWatcher(e), this._scheduleFileWatcherReattach(e)));
          });
          e.fileWatcher = n;
          const s = this._captureFileWatcherSnapshot(e.path);
          e.fileWatcherSnapshot = s, (r !== s || void 0 !== t && t !== s) && this._registrations.get(e.canvasId) === e && this._requestBuild(e, {
            notifyClients: !0
          }), n.on("error", () => {
            e.fileWatcher === n && this._startParentDirectoryFileWatcher(e);
          });
        } catch {
          this._startParentDirectoryFileWatcher(e);
        }
      }
      _startParentDirectoryFileWatcher(e) {
        const t = e.fileWatcherSnapshot;
        this._stopFileWatcher(e);
        const r = v.basename(e.path);
        try {
          const n = this._captureFileWatcherSnapshot(e.path);
          e.fileWatcherSnapshot = n;
          const s = Kt.watch(v.dirname(e.path), {
            persistent: !1
          }, (t, n) => {
            if (this._registrations.get(e.canvasId) === e) {
              if (null !== n) {
                if (n.toString() !== r) return;
                e.fileWatcherSnapshot = this._captureFileWatcherSnapshot(e.path);
              } else {
                const t = this._captureFileWatcherSnapshot(e.path);
                if (t === e.fileWatcherSnapshot) return;
                e.fileWatcherSnapshot = t;
              }
              this._requestBuild(e, {
                notifyClients: !0
              }), this._scheduleFileWatcherReattach(e);
            }
          });
          e.fileWatcher = s;
          const o = this._captureFileWatcherSnapshot(e.path);
          e.fileWatcherSnapshot = o, (n !== o || void 0 !== t && t !== o) && this._registrations.get(e.canvasId) === e && this._requestBuild(e, {
            notifyClients: !0
          }), s.on("error", () => {
            e.fileWatcher === s && this._stopFileWatcher(e);
          });
        } catch {}
      }
      _captureFileWatcherSnapshot(e) {
        try {
          const t = Kt.statSync(e, {
            bigint: !0
          });
          return [t.dev, t.ino, t.size, t.mtimeNs].join(":");
        } catch {
          return "missing";
        }
      }
      _scheduleFileWatcherReattach(e) {
        void 0 !== e.fileWatcherReattachTimer && clearTimeout(e.fileWatcherReattachTimer), e.fileWatcherReattachTimer = setTimeout(() => {
          e.fileWatcherReattachTimer = void 0, this._registrations.get(e.canvasId) === e && this._startFileWatcher(e);
        }, 100);
      }
      _stopFileWatcher(e) {
        void 0 !== e.fileWatcherReattachTimer && (clearTimeout(e.fileWatcherReattachTimer), e.fileWatcherReattachTimer = void 0), e.fileWatcher && (e.fileWatcher.close(), e.fileWatcher = void 0);
      }
      _startDataFileWatcher(e) {
        this._stopDataFileWatcher(e);
        const t = ic(e.path);
        try {
          e.dataFileWatcher = Kt.watch(t, {
            persistent: !1
          }, t => {
            this._dataWriteTimers.has(e.canvasId) || this._reloadDataFile(e), "rename" === t && setTimeout(() => {
              this._registrations.get(e.canvasId) === e && this._startDataFileWatcher(e);
            }, 100);
          }), e.dataFileWatcher.on("error", () => {
            this._stopDataFileWatcher(e);
          });
        } catch {}
      }
      _stopDataFileWatcher(e) {
        e.dataFileWatcher && (e.dataFileWatcher.close(), e.dataFileWatcher = void 0);
      }
      async _reloadDataFile(e) {
        const t = await this._tryReadDataFile(e.path);
        if (void 0 === t) return;
        if (JSON.stringify(e.canvasData) === JSON.stringify(t)) return;
        const r = e.canvasData;
        e.canvasData = t;
        const n = new Set([...Object.keys(r), ...Object.keys(t)]);
        for (const s of n) JSON.stringify(r[s]) !== JSON.stringify(t[s]) && this._sendCanvasDataEvent(e, s, t[s]);
      }
      _notifyReload(e) {
        for (const t of e.eventClients) try {
          t.readyState === Ea.OPEN && t.send('{"type":"reload"}');
        } catch {
          e.eventClients.delete(t);
        }
      }
      _closeEventClients(e) {
        for (const t of e.eventClients) try {
          t.close();
        } catch {}
        e.eventClients.clear();
      }
      async _requestBuild(e, t) {
        return e.pendingBuild = !0, e.notifyClientsOnBuild = e.notifyClientsOnBuild || t.notifyClients, e.buildPromise || (e.buildPromise = (async () => {
          for (; e.pendingBuild;) {
            const t = e.notifyClientsOnBuild;
            e.pendingBuild = !1, e.notifyClientsOnBuild = !1;
            const r = e.buildState?.status,
              n = Date.now();
            e.buildState = await this._buildCanvas(e);
            const s = Date.now() - n;
            this._logBuildOutcome(e.path, r, e.buildState, s), "source" === e.kind && this._writeStatusFile(e, mc(e.buildState)), "compile-error" === e.buildState.status ? this._errorCallback?.({
              canvasId: e.canvasId,
              canvasPath: e.path,
              error: e.buildState.diagnosticsText ?? "Unknown compile error",
              errorKind: "compile-error"
            }) : "canvas-missing" === e.buildState.status ? this._errorCallback?.({
              canvasId: e.canvasId,
              canvasPath: e.path,
              error: "",
              errorKind: "canvas-missing"
            }) : "ready" === e.buildState.status && this._errorClearedCallback?.(e.canvasId, e.path), t && this._notifyReload(e);
          }
        })().finally(() => {
          e.buildPromise = void 0, e.pendingBuild && this._requestBuild(e, {
            notifyClients: !1
          });
        })), e.buildPromise;
      }
      async _ensureBuildState(e) {
        return e.buildState || e.buildPromise ? e.buildPromise && (await e.buildPromise) : await this._requestBuild(e, {
          notifyClients: !1
        }), e.buildState ?? hc("Canvas build did not produce any output.");
      }
      _serve404(e, t) {
        const r = `<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>Canvas not found</title>\n<style>\n*{margin:0;padding:0;box-sizing:border-box}\nbody{font-family:${xa};background:#1e1e1e;color:#ccc;display:flex;align-items:center;justify-content:center;min-height:100vh}\n.c{text-align:center;padding:40px}\nh1{font-size:18px;color:#888;margin-bottom:8px}\np{font-size:13px;color:#666}\ncode{background:#2a2a2a;padding:2px 6px;border-radius:4px;font-size:12px}\n</style></head><body><div class="c">\n<h1>Canvas not found</h1>\n<p>${t ? `<code>${t}</code> may have been deleted or expired.` : "Invalid canvas URL."}</p>\n</div></body></html>`;
        e.writeHead(404, {
          "Content-Type": "text/html; charset=utf-8"
        }), e.end(r);
      }
      _isValidOrigin(e) {
        if (!e) return !0;
        try {
          const t = new URL(e).hostname;
          return "localhost" === t || "127.0.0.1" === t;
        } catch {
          return !1;
        }
      }
      _rejectForbidden(e) {
        e.writeHead(403, {
          "Content-Type": "application/json"
        }), e.end('{"error":"forbidden"}');
      }
      _rejectReadOnly(e) {
        e.writeHead(403, {
          "Content-Type": "application/json"
        }), e.end('{"error":"canvas bundle is read only"}');
      }
      async _handleRequest(e, t) {
        const r = new URL(e.url ?? "/", "http://127.0.0.1"),
          n = r.pathname;
        if (!this._isValidOrigin(e.headers.origin)) return void this._rejectForbidden(t);
        if (r.searchParams.get("token") !== this._sessionToken) return void this._rejectForbidden(t);
        if (n === Za) return void this._serveRuntimeModule(t);
        const s = n.match(/^\/canvas\/([a-z0-9]+)\/runtime\.js$/);
        if (s) return void (await this._serveBundleRuntimeModule(t, s[1]));
        if (/^\/canvas\/([a-z0-9]+)\/(data|version)\.json$/.test(n)) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        const o = n.match(/^\/canvas\/([a-z0-9]+)\/state$/);
        if (o) return "GET" === e.method ? void this._handleStateGet(t, o[1]) : "POST" === e.method ? void (await this._handleStatePost(t, o[1], e)) : (t.writeHead(405, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"method not allowed"}'));
        const i = n.match(/^\/canvas\/([a-z0-9]+)\/report-error$/);
        if (i && "POST" === e.method) return void (await this._handleErrorReport(t, i[1], e));
        const a = n.match(/^\/canvas\/([a-z0-9]+)\/action$/);
        if (a && "POST" === e.method) return void (await this._handleAction(t, a[1], e));
        const c = n.match(/^\/canvas\/([a-z0-9]+)\/app\.js$/);
        if (c) return void (await this._serveCanvasApp(t, c[1]));
        const l = n.match(/^\/canvas\/([a-z0-9]+)\/?$/);
        if (!l) return void this._serve404(t);
        const u = l[1],
          d = this._registrations.get(u);
        if (!d) return void this._serve404(t, u);
        const p = ["default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "font-src 'self'", "img-src 'self' data: blob:", "connect-src 'self'"].join("; ");
        t.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy": p,
          "Cache-Control": "no-store"
        });
        const m = "bundle" === d.kind ? `/canvas/${u}/runtime.js` : Za;
        t.end(nc(u, this._sessionToken, m));
      }
      _serveRuntimeModule(e) {
        if (!this._runtimeModule) return e.writeHead(503, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"server not started"}');
        e.writeHead(200, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "public, max-age=31536000, immutable"
        }), e.end(this._runtimeModule);
      }
      async _serveBundleRuntimeModule(e, t) {
        const r = this._registrations.get(t);
        if (!r || "bundle" !== r.kind) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        const n = await this._ensureBuildState(r);
        if ("ready" !== n.status || void 0 === n.runtimeModule) return e.writeHead(422, {
          "Content-Type": "application/json"
        }), void e.end(JSON.stringify({
          error: n.diagnosticsText ?? "Canvas bundle is not available."
        }));
        e.writeHead(200, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }), e.end(n.runtimeModule);
      }
      async _handleErrorReport(e, t, r) {
        const n = this._registrations.get(t);
        if (!n) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        let s;
        try {
          s = await this._readBody(r, ec);
        } catch (t) {
          if (t instanceof ac) return e.writeHead(413, {
            "Content-Type": "application/json"
          }), void e.end('{"error":"request body too large"}');
          throw t;
        }
        let o = "Unknown runtime error";
        try {
          const e = JSON.parse(s);
          null != e.message && (o = String(e.message));
        } catch {
          const e = s.trim();
          e && (o = e.slice(0, 500));
        }
        "source" === n.kind && this._writeStatusFile(n, {
          status: "runtime-error",
          error: o
        }), this._errorCallback?.({
          canvasId: t,
          canvasPath: n.path,
          error: o,
          errorKind: "runtime-error"
        }), Ga.warn(this.logContext, "Canvas runtime error reported", {
          canvasId: t,
          path: n.path,
          errorSummary: o.split("\n")[0]?.slice(0, 200)
        }), e.writeHead(200, {
          "Content-Type": "application/json"
        }), e.end('{"ok":true}');
      }
      async _handleAction(e, t, r) {
        const n = this._registrations.get(t);
        if (!n) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        if ("bundle" === n.kind) return void this._rejectReadOnly(e);
        let s, o;
        try {
          s = await this._readBody(r, ec);
        } catch (t) {
          if (t instanceof ac) return e.writeHead(413, {
            "Content-Type": "application/json"
          }), void e.end('{"error":"request body too large"}');
          throw t;
        }
        try {
          o = JSON.parse(s);
        } catch {
          return e.writeHead(400, {
            "Content-Type": "application/json"
          }), void e.end('{"error":"invalid JSON body"}');
        }
        const i = Ca(o);
        if (!i) return e.writeHead(400, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"invalid action"}');
        if (this._actionCallback) try {
          this._actionCallback(t, i);
        } catch (e) {
          Ga.warn(this.logContext, "Canvas action callback error", {
            canvasId: t,
            actionType: i.type,
            error: e instanceof Error ? e.message : String(e)
          });
        }
        e.writeHead(200, {
          "Content-Type": "application/json"
        }), e.end('{"ok":true}');
      }
      _handleStateGet(e, t) {
        const r = this._registrations.get(t);
        if (!r) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        e.writeHead(200, {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }), e.end(JSON.stringify(r.canvasData));
      }
      async _handleStatePost(e, t, r) {
        const n = this._registrations.get(t);
        if (!n) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        if ("bundle" === n.kind) return void this._rejectReadOnly(e);
        let s, o;
        try {
          s = await this._readBody(r, ec);
        } catch (t) {
          if (t instanceof ac) return e.writeHead(413, {
            "Content-Type": "application/json"
          }), void e.end('{"error":"request body too large"}');
          throw t;
        }
        try {
          o = JSON.parse(s);
        } catch {
          return e.writeHead(400, {
            "Content-Type": "application/json"
          }), void e.end('{"error":"invalid JSON body"}');
        }
        if ("string" != typeof o.key) return e.writeHead(400, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"key must be a string"}');
        const i = o.key,
          a = o.value;
        if (void 0 === a) delete n.canvasData[i];else {
          const t = n.canvasData[i];
          n.canvasData[i] = a;
          const r = JSON.stringify(n.canvasData);
          if (Buffer.byteLength(r, "utf-8") > 1048576) return n.canvasData[i] = t, void 0 === t && delete n.canvasData[i], e.writeHead(413, {
            "Content-Type": "application/json"
          }), void e.end('{"error":"canvas state size limit exceeded"}');
        }
        this._scheduleDataFileWrite(n.canvasId, n.path, n.canvasData), this._sendCanvasDataEvent(n, i, a), e.writeHead(200, {
          "Content-Type": "application/json"
        }), e.end('{"ok":true}');
      }
      async _serveCanvasApp(e, t) {
        const r = this._registrations.get(t);
        if (!r) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        const n = await this._ensureBuildState(r);
        e.writeHead(200, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }), e.end(n.appModule);
      }
      _listen(e) {
        return new Promise((t, r) => {
          e.listen(0, "127.0.0.1", () => {
            const n = e.address();
            n && "object" == typeof n ? t(n.port) : r(new Error("Failed to bind canvas server"));
          }), e.on("error", r);
        });
      }
      async _buildCanvas(e) {
        switch (e.kind) {
          case "source":
            return this._buildCanvasSource(e.path);
          case "bundle":
            return this._buildCanvasBundle(e.path);
          default:
            return e.kind;
        }
      }
      async _buildCanvasSource(e) {
        try {
          const t = await Kt.promises.readFile(e, "utf-8"),
            r = await this._transformCanvasSource(t, e);
          if (!r.code) return hc("Canvas build completed without producing output.");
          return {
            appModule: ja(r.code),
            status: "ready"
          };
        } catch (e) {
          if (gc(e)) return {
            appModule: "export default function CanvasMissing() { return null; }\n",
            status: "canvas-missing"
          };
          return hc(await yc(e));
        }
      }
      async _buildCanvasBundle(e) {
        try {
          const t = await async function (e, t) {
              const r = "number" == typeof Kt.constants.O_NOFOLLOW ? Kt.constants.O_NOFOLLOW : 0,
                n = await Kt.promises.open(e, Kt.constants.O_RDONLY | r),
                s = [];
              let o = 0;
              try {
                if (!(await n.stat()).isFile()) throw new Error("Canvas bundle must be a regular file.");
                for (;;) {
                  const e = Buffer.allocUnsafe(Math.min(65536, t + 1 - o)),
                    {
                      bytesRead: r
                    } = await n.read(e, 0, e.length, null);
                  if (0 === r) return Buffer.concat(s, o);
                  if (o += r, o > t) throw new cc();
                  s.push(e.subarray(0, r));
                }
              } finally {
                await n.close();
              }
            }(e, tc),
            r = await function (e, t) {
              return new Promise((r, n) => {
                const s = aa.createGunzip(),
                  o = [];
                let i = 0,
                  a = !1;
                s.on("data", e => {
                  if (!a) {
                    if (i += e.length, i > t) return a = !0, o.length = 0, void s.destroy(new lc());
                    o.push(e);
                  }
                }), s.once("error", n), s.once("end", () => {
                  r(Buffer.concat(o, i));
                }), s.end(e);
              });
            }(t, rc),
            n = uc(r.toString("utf-8"));
          return {
            appModule: n.userModule,
            runtimeModule: n.runtimeEsm,
            status: "ready"
          };
        } catch (e) {
          if (gc(e)) return {
            appModule: "export default function CanvasMissing() { return null; }\n",
            status: "canvas-missing"
          };
          return hc(await yc(e));
        }
      }
      async _transformCanvasSource(e, t) {
        const r = Va;
        try {
          return await this._runCanvasTransform(e, t);
        } catch (n) {
          const s = function (e) {
            const t = e instanceof Error ? e.message : String(e);
            if (Ha.test(t)) return "nonretryable-startup";
            return t.includes("The service is no longer running") || "The service was stopped" === t || t.includes("write EPIPE") || t.includes("ECONNRESET") ? "retryable-disconnect" : void 0;
          }(n);
          if ("retryable-disconnect" !== s) throw n;
          const o = await async function (e) {
            if (e !== Va) return "restart-already-complete";
            if (Ka) return await Ka, "reused-inflight-restart";
            let t = !1;
            return Ka = (async () => {
              if (e !== Va) return;
              const r = await Wa();
              await r.stop(), Va += 1, t = !0;
            })().finally(() => {
              Ka = void 0;
            }), await Ka, t ? "performed-restart" : "restart-already-complete";
          }(r);
          "performed-restart" === o && Ga.warn(this.logContext, "Canvas build service disconnected; restarting esbuild and retrying", {
            path: t,
            error: n instanceof Error ? n.message : String(n)
          });
          try {
            const r = await this._runCanvasTransform(e, t);
            return "performed-restart" === o && Ga.info(this.logContext, "Canvas build recovered after restarting esbuild", {
              path: t
            }), r;
          } catch (e) {
            throw Ga.warn(this.logContext, "Canvas build retry failed after recovery", {
              path: t,
              recoveryResult: o,
              error: e instanceof Error ? e.message : String(e)
            }), e;
          }
        }
      }
      async _runCanvasTransform(e, t) {
        return (await Wa()).transform(e, {
          loader: pc(t),
          jsx: "transform",
          jsxFactory: "React.createElement",
          jsxFragment: "React.Fragment",
          format: "esm",
          target: "es2022",
          sourcefile: v.basename(t),
          logLevel: "silent"
        });
      }
      _logBuildOutcome(e, t, r, n) {
        "compile-error" !== r.status ? "canvas-missing" !== r.status ? "compile-error" !== t && "canvas-missing" !== t || Ga.info(this.logContext, "Canvas build recovered", {
          path: e,
          buildDurationMs: n
        }) : Ga.info(this.logContext, "Canvas source file missing", {
          path: e,
          buildDurationMs: n
        }) : Ga.warn(this.logContext, "Canvas build failed", {
          path: e,
          diagnosticsSummary: wc(r.diagnosticsText),
          buildDurationMs: n
        });
      }
      _writeStatusFile(e, t) {
        const r = oc(e.path);
        try {
          const n = JSON.stringify(t);
          if (e.lastStatusJson === n && Kt.existsSync(r)) return;
          Kt.writeFileSync(r, n, "utf-8"), e.lastStatusJson = n;
        } catch {
          Ga.warn(this.logContext, "Failed to write canvas status file", {
            path: r
          });
        }
      }
      _deleteStatusFile(e) {
        e.lastStatusJson = void 0;
        const t = oc(e.path);
        try {
          Kt.unlinkSync(t);
        } catch {}
      }
      async _readDataFile(e) {
        return (await this._tryReadDataFile(e)) ?? {};
      }
      async _tryReadDataFile(e) {
        let t, r;
        try {
          t = await Kt.promises.readFile(ic(e), "utf-8");
        } catch {
          return {};
        }
        try {
          r = JSON.parse(t);
        } catch {
          return;
        }
        return r && "object" == typeof r && !Array.isArray(r) ? r : {};
      }
      _scheduleDataFileWrite(e, t, r) {
        const n = this._dataWriteTimers.get(e);
        void 0 !== n && clearTimeout(n);
        const s = JSON.stringify(r, null, 2);
        this._dataWriteTimers.set(e, setTimeout(() => {
          this._dataWriteTimers.delete(e);
          const r = ic(t);
          Kt.promises.writeFile(r, s, "utf-8").catch(() => {
            Ga.warn(this.logContext, "Failed to write canvas data file", {
              path: r
            });
          });
        }, 300));
      }
      async _flushDataWriteForCanvas(e, t) {
        const r = this._dataWriteTimers.get(e);
        if (void 0 === r) return;
        clearTimeout(r), this._dataWriteTimers.delete(e);
        const n = ic(t.path);
        try {
          await Kt.promises.writeFile(n, JSON.stringify(t.canvasData, null, 2), "utf-8");
        } catch {
          Ga.warn(this.logContext, "Failed to flush canvas data file", {
            path: n
          });
        }
      }
      async _flushPendingDataWrites() {
        const e = [];
        for (const [t, r] of this._dataWriteTimers) {
          clearTimeout(r);
          const n = this._registrations.get(t);
          if (!n || "source" !== n.kind) continue;
          const s = ic(n.path);
          e.push(Kt.promises.writeFile(s, JSON.stringify(n.canvasData, null, 2), "utf-8").catch(() => {
            Ga.warn(this.logContext, "Failed to flush canvas data file", {
              path: s
            });
          }));
        }
        this._dataWriteTimers.clear(), await Promise.all(e);
      }
    }
    function pc(e) {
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
    function mc(e) {
      switch (e.status) {
        case "compile-error":
          return {
            status: "compile-error",
            diagnostics: e.diagnosticsText ?? ""
          };
        case "canvas-missing":
          return {
            status: "canvas-missing"
          };
        case "ready":
          return {
            status: "rendered"
          };
        default:
          return e.status;
      }
    }
    function hc(e) {
      return {
        appModule: fc(e),
        status: "compile-error",
        diagnosticsText: e
      };
    }
    function fc(e) {
      return `\nvar diagnostics = ${JSON.stringify(e)};\n\nexport default function CanvasCompileError() {\n  return React.createElement("div", {\n    style: {\n      minHeight: "100vh",\n      padding: "24px 32px",\n      boxSizing: "border-box",\n      background: ${JSON.stringify("#181818")},\n      color: ${JSON.stringify("#E4E4E4EB")},\n      fontFamily: ${JSON.stringify(xa)},\n    },\n  },\n    React.createElement("h1", {\n      style: { margin: "0 0 12px 0", fontSize: "20px", fontWeight: "700" },\n    }, "Canvas Compile Error"),\n    React.createElement("p", {\n      style: {\n        margin: "0 0 16px 0",\n        color: ${JSON.stringify("#E4E4E48D")},\n        lineHeight: "1.5",\n      },\n    }, "Cursor could not compile this canvas. Fix the errors below and save again."),\n    React.createElement("pre", {\n      style: {\n        margin: "0",\n        padding: "16px",\n        whiteSpace: "pre-wrap",\n        wordBreak: "break-word",\n        overflowX: "auto",\n        borderRadius: "12px",\n        border: "1px solid #E4E4E426",\n        background: ${JSON.stringify("#1e1e1e")},\n        color: ${JSON.stringify("#f5c2c7")},\n        fontFamily: ${JSON.stringify('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace')},\n        fontSize: "13px",\n        lineHeight: "1.6",\n      },\n    }, diagnostics)\n  );\n}\n`;
    }
    function gc(e) {
      return "object" == typeof e && null !== e && "ENOENT" === e.code;
    }
    async function yc(e) {
      if (function (e) {
        return "object" == typeof e && null !== e && "errors" in e && Array.isArray(e.errors);
      }(e)) {
        const t = await Wa(),
          r = await t.formatMessages(e.errors, {
            color: !1,
            kind: "error",
            terminalWidth: 100
          });
        if (r.length > 0) return r.join("\n\n");
      }
      return e instanceof Error ? e.message : String(e);
    }
    function wc(e) {
      const t = e?.trim();
      if (t) return t.split("\n")[0];
    }
    async function vc(e) {
      const t = v.join(e, Xa);
      try {
        return await Kt.promises.readFile(t, "utf-8");
      } catch {
        throw new Error(`Missing canvas runtime module "${Xa}" in ${e}.`);
      }
    }
    const _c = /(?:^|[\\/])\.cursor[\\/]projects[\\/][^\\/]+[\\/]canvases[\\/][^\\/]+\.canvas\.tsx$/i,
      bc = /^[A-Za-z]:[\\/]/,
      Sc = /^[a-f0-9]{64}\.canvas\.tsx$/i,
      kc = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    function xc(e) {
      return v.isAbsolute(e) || bc.test(e);
    }
    function Ec(e) {
      return _c.test(e);
    }
    function Ic(e) {
      return Sc.test(e);
    }
    function Tc(e, t) {
      return "" !== e && !e.startsWith(`..${v.sep}`) && ".." !== e && !v.isAbsolute(e) && !e.includes(v.sep) && t(e);
    }