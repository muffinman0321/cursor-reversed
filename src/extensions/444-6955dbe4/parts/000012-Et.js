class Et {
      constructor(t) {
        this._registrations = new Map(), this._dataWriteTimers = new Map(), this.logContext = t.logContext ?? (0, q.q6)(), this._runtimeDir = t.runtimeDir, this._nodeExecPath = t.nodeExecPath;
      }
      onAction(t) {
        this._actionCallback = t;
      }
      onError(t) {
        this._errorCallback = t;
      }
      onErrorCleared(t) {
        this._errorClearedCallback = t;
      }
      _readBody(t, e) {
        return new Promise((n, a) => {
          let r = "",
            s = 0,
            i = !1;
          t.on("data", t => {
            s += t.length, s > e ? i = !0 : i || (r += t.toString());
          }), t.on("end", () => {
            i ? a(new xt()) : n(r);
          }), t.on("error", a);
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
        vt(this._nodeExecPath, this.logContext);
        const t = Date.now();
        this._sessionToken = a.randomBytes(32).toString("hex"), this._runtimeModule ??= await Nt(this._runtimeDir);
        const e = k.createServer((t, e) => {
            this._handleRequest(t, e);
          }),
          n = new U.zu({
            noServer: !0
          });
        e.on("upgrade", (t, e, a) => {
          const r = new URL(t.url ?? "/", "http://127.0.0.1"),
            s = r.pathname;
          if (!this._isValidOrigin(t.headers.origin)) return void e.destroy();
          if (r.searchParams.get("token") !== this._sessionToken) return void e.destroy();
          const i = s.match(/^\/canvas\/([a-f0-9]{12})\/ws$/);
          if (!i) return void e.destroy();
          const o = this._registrations.get(i[1]);
          o ? n.handleUpgrade(t, e, a, t => {
            o.eventClients.add(t);
            for (const [e, n] of o.hostState) t.send(`{"type":"state","channel":${JSON.stringify(e)},"payload":${n}}`);
            for (const [e, n] of Object.entries(o.canvasData)) t.send(JSON.stringify({
              type: "canvas-data",
              key: e,
              value: n
            }));
            t.on("close", () => {
              o.eventClients.delete(t);
            }), t.on("error", () => {
              o.eventClients.delete(t);
            });
          }) : e.destroy();
        });
        try {
          this._port = await this._listen(e);
        } catch (t) {
          throw e.close(), t;
        }
        return this._server = e, this._wss = n, ct.info(this.logContext, "Canvas server started", {
          port: this._port,
          startDurationMs: Date.now() - t
        }), {
          port: this._port,
          sessionToken: this._sessionToken
        };
      }
      async stop() {
        await this._flushPendingDataWrites();
        for (const t of this._registrations.values()) this._stopFileWatcher(t), this._stopDataFileWatcher(t), this._closeEventClients(t), "source" === t.kind && this._deleteStatusFile(t);
        this._registrations.clear(), this._wss?.close(), this._wss = void 0, this._server?.close(), this._server = void 0, this._port = void 0, this._sessionToken = void 0, ct.info(this.logContext, "Canvas server stopped");
      }
      _validateId(t) {
        return /^[a-f0-9]{12}$/.test(t);
      }
      getUrl(t, e) {
        if (!this._validateId(t)) return;
        if (!this._port || !this._sessionToken) return;
        if (!this._registrations.has(t)) return;
        const n = `http://localhost:${this._port}/canvas/${t}/`,
          a = new URL(n);
        return a.searchParams.set("token", this._sessionToken), e && a.searchParams.set("preview", "1"), a.toString();
      }
      async _registerCanvas(t) {
        if (void 0 === this._port) throw new Error("CanvasServer.start() must be called before registerCanvas()");
        const e = function (t) {
          return "bundle" === t.kind ? t : {
            kind: "source",
            path: t.path
          };
        }(t);
        if ("bundle" === e.kind && !tt(n = i.basename(e.path)) && n !== K.Rj) throw new Error(`Canvas bundle path must end with ".canvas.bundle.gz" or be a user-store "canvas.bundle.gz": ${e.path}`);
        var n;
        const a = _t(e.path);
        if (!this._validateId(a)) throw new Error(`Invalid canvas ID: ${a}`);
        const r = this._registrations.get(a);
        if (r && (this._stopFileWatcher(r), this._stopDataFileWatcher(r), this._closeEventClients(r)), "bundle" === e.kind) {
          const t = this._dataWriteTimers.get(a);
          void 0 !== t && (clearTimeout(t), this._dataWriteTimers.delete(a));
        }
        const s = {
          kind: e.kind,
          canvasId: a,
          path: e.path,
          eventClients: new Set(),
          hostState: new Map(),
          canvasData: "source" === e.kind ? await this._readDataFile(e.path) : {},
          pendingBuild: !1,
          notifyClientsOnBuild: !1
        };
        return this._startFileWatcher(s), "source" === s.kind && this._startDataFileWatcher(s), this._registrations.set(a, s), a;
      }
      async registerCanvas(t) {
        return {
          canvasId: await this._registerCanvas(t),
          path: t.path
        };
      }
      getRegisteredCanvasPath(t) {
        if (this._validateId(t)) return this._registrations.get(t)?.path;
      }
      async getShareArtifact(t) {
        const e = _t(t.path),
          n = this._registrations.get(e);
        if (!n) return {
          appJs: "",
          dataJson: {},
          status: {
            status: "canvas-missing"
          }
        };
        const a = await this._ensureBuildState(n),
          r = Ft(a);
        if ("rendered" !== r.status) return {
          appJs: "",
          dataJson: {},
          status: r
        };
        const s = {
          ...n.canvasData
        };
        let i = a.runtimeModule;
        void 0 === i && (this._runtimeModule ??= await Nt(this._runtimeDir), i = this._runtimeModule);
        const o = rt(Z({
          runtimeEsm: i,
          userModule: a.appModule
        }));
        return et(o, s) ? {
          appJs: o.toString("base64"),
          dataJson: s,
          status: r
        } : {
          appJs: "",
          dataJson: {},
          status: {
            status: "content-too-large"
          }
        };
      }
      pushState(t) {
        if (!this._validateId(t.canvasId)) return !1;
        const e = this._registrations.get(t.canvasId);
        return !!e && (e.hostState.set(t.channel, t.jsonPayload), this._sendStateEvent(e, t.channel, t.jsonPayload), !0);
      }
      pushStateAll(t) {
        for (const e of this._registrations.values()) e.hostState.set(t.channel, t.jsonPayload), this._sendStateEvent(e, t.channel, t.jsonPayload);
      }
      _sendStateEvent(t, e, n) {
        const a = `{"type":"state","channel":${JSON.stringify(e)},"payload":${n}}`;
        for (const e of t.eventClients) try {
          e.readyState === U.kb.OPEN && e.send(a);
        } catch {
          t.eventClients.delete(e);
        }
      }
      _sendCanvasDataEvent(t, e, n) {
        const a = JSON.stringify({
          type: "canvas-data",
          key: e,
          value: n
        });
        for (const e of t.eventClients) try {
          e.readyState === U.kb.OPEN && e.send(a);
        } catch {
          t.eventClients.delete(e);
        }
      }
      async destroyCanvas(t) {
        if (!this._validateId(t.canvasId)) return;
        const e = this._registrations.get(t.canvasId);
        e && ("source" === e.kind && (await this._flushDataWriteForCanvas(t.canvasId, e)), this._registrations.delete(t.canvasId), this._stopFileWatcher(e), this._stopDataFileWatcher(e), this._closeEventClients(e), "source" === e.kind && this._deleteStatusFile(e));
      }
      _startFileWatcher(t) {
        const e = t.fileWatcherSnapshot;
        this._stopFileWatcher(t);
        try {
          const n = this._captureFileWatcherSnapshot(t.path);
          t.fileWatcherSnapshot = n;
          const a = C.watch(t.path, {
            persistent: !1
          }, e => {
            this._registrations.get(t.canvasId) === t && (t.fileWatcherSnapshot = this._captureFileWatcherSnapshot(t.path), this._requestBuild(t, {
              notifyClients: !0
            }), "rename" === e && (this._startParentDirectoryFileWatcher(t), this._scheduleFileWatcherReattach(t)));
          });
          t.fileWatcher = a;
          const r = this._captureFileWatcherSnapshot(t.path);
          t.fileWatcherSnapshot = r, (n !== r || void 0 !== e && e !== r) && this._registrations.get(t.canvasId) === t && this._requestBuild(t, {
            notifyClients: !0
          }), a.on("error", () => {
            t.fileWatcher === a && this._startParentDirectoryFileWatcher(t);
          });
        } catch {
          this._startParentDirectoryFileWatcher(t);
        }
      }
      _startParentDirectoryFileWatcher(t) {
        const e = t.fileWatcherSnapshot;
        this._stopFileWatcher(t);
        const n = i.basename(t.path);
        try {
          const a = this._captureFileWatcherSnapshot(t.path);
          t.fileWatcherSnapshot = a;
          const r = C.watch(i.dirname(t.path), {
            persistent: !1
          }, (e, a) => {
            if (this._registrations.get(t.canvasId) === t) {
              if (null !== a) {
                if (a.toString() !== n) return;
                t.fileWatcherSnapshot = this._captureFileWatcherSnapshot(t.path);
              } else {
                const e = this._captureFileWatcherSnapshot(t.path);
                if (e === t.fileWatcherSnapshot) return;
                t.fileWatcherSnapshot = e;
              }
              this._requestBuild(t, {
                notifyClients: !0
              }), this._scheduleFileWatcherReattach(t);
            }
          });
          t.fileWatcher = r;
          const s = this._captureFileWatcherSnapshot(t.path);
          t.fileWatcherSnapshot = s, (a !== s || void 0 !== e && e !== s) && this._registrations.get(t.canvasId) === t && this._requestBuild(t, {
            notifyClients: !0
          }), r.on("error", () => {
            t.fileWatcher === r && this._stopFileWatcher(t);
          });
        } catch {}
      }
      _captureFileWatcherSnapshot(t) {
        try {
          const e = C.statSync(t, {
            bigint: !0
          });
          return [e.dev, e.ino, e.size, e.mtimeNs].join(":");
        } catch {
          return "missing";
        }
      }
      _scheduleFileWatcherReattach(t) {
        void 0 !== t.fileWatcherReattachTimer && clearTimeout(t.fileWatcherReattachTimer), t.fileWatcherReattachTimer = setTimeout(() => {
          t.fileWatcherReattachTimer = void 0, this._registrations.get(t.canvasId) === t && this._startFileWatcher(t);
        }, 100);
      }
      _stopFileWatcher(t) {
        void 0 !== t.fileWatcherReattachTimer && (clearTimeout(t.fileWatcherReattachTimer), t.fileWatcherReattachTimer = void 0), t.fileWatcher && (t.fileWatcher.close(), t.fileWatcher = void 0);
      }
      _startDataFileWatcher(t) {
        this._stopDataFileWatcher(t);
        const e = kt(t.path);
        try {
          t.dataFileWatcher = C.watch(e, {
            persistent: !1
          }, e => {
            this._dataWriteTimers.has(t.canvasId) || this._reloadDataFile(t), "rename" === e && setTimeout(() => {
              this._registrations.get(t.canvasId) === t && this._startDataFileWatcher(t);
            }, 100);
          }), t.dataFileWatcher.on("error", () => {
            this._stopDataFileWatcher(t);
          });
        } catch {}
      }
      _stopDataFileWatcher(t) {
        t.dataFileWatcher && (t.dataFileWatcher.close(), t.dataFileWatcher = void 0);
      }
      async _reloadDataFile(t) {
        const e = await this._tryReadDataFile(t.path);
        if (void 0 === e) return;
        if (JSON.stringify(t.canvasData) === JSON.stringify(e)) return;
        const n = t.canvasData;
        t.canvasData = e;
        const a = new Set([...Object.keys(n), ...Object.keys(e)]);
        for (const r of a) JSON.stringify(n[r]) !== JSON.stringify(e[r]) && this._sendCanvasDataEvent(t, r, e[r]);
      }
      _notifyReload(t) {
        for (const e of t.eventClients) try {
          e.readyState === U.kb.OPEN && e.send('{"type":"reload"}');
        } catch {
          t.eventClients.delete(e);
        }
      }
      _closeEventClients(t) {
        for (const e of t.eventClients) try {
          e.close();
        } catch {}
        t.eventClients.clear();
      }
      async _requestBuild(t, e) {
        return t.pendingBuild = !0, t.notifyClientsOnBuild = t.notifyClientsOnBuild || e.notifyClients, t.buildPromise || (t.buildPromise = (async () => {
          for (; t.pendingBuild;) {
            const e = t.notifyClientsOnBuild;
            t.pendingBuild = !1, t.notifyClientsOnBuild = !1;
            const n = t.buildState?.status,
              a = Date.now();
            t.buildState = await this._buildCanvas(t);
            const r = Date.now() - a;
            this._logBuildOutcome(t.path, n, t.buildState, r), "source" === t.kind && this._writeStatusFile(t, Ft(t.buildState)), "compile-error" === t.buildState.status ? this._errorCallback?.({
              canvasId: t.canvasId,
              canvasPath: t.path,
              error: t.buildState.diagnosticsText ?? "Unknown compile error",
              errorKind: "compile-error"
            }) : "canvas-missing" === t.buildState.status ? this._errorCallback?.({
              canvasId: t.canvasId,
              canvasPath: t.path,
              error: "",
              errorKind: "canvas-missing"
            }) : "ready" === t.buildState.status && this._errorClearedCallback?.(t.canvasId, t.path), e && this._notifyReload(t);
          }
        })().finally(() => {
          t.buildPromise = void 0, t.pendingBuild && this._requestBuild(t, {
            notifyClients: !1
          });
        })), t.buildPromise;
      }
      async _ensureBuildState(t) {
        return t.buildState || t.buildPromise ? t.buildPromise && (await t.buildPromise) : await this._requestBuild(t, {
          notifyClients: !1
        }), t.buildState ?? Ot("Canvas build did not produce any output.");
      }
      _serve404(t, e) {
        const n = `<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>Canvas not found</title>\n<style>\n*{margin:0;padding:0;box-sizing:border-box}\nbody{font-family:${z};background:#1e1e1e;color:#ccc;display:flex;align-items:center;justify-content:center;min-height:100vh}\n.c{text-align:center;padding:40px}\nh1{font-size:18px;color:#888;margin-bottom:8px}\np{font-size:13px;color:#666}\ncode{background:#2a2a2a;padding:2px 6px;border-radius:4px;font-size:12px}\n</style></head><body><div class="c">\n<h1>Canvas not found</h1>\n<p>${e ? `<code>${e}</code> may have been deleted or expired.` : "Invalid canvas URL."}</p>\n</div></body></html>`;
        t.writeHead(404, {
          "Content-Type": "text/html; charset=utf-8"
        }), t.end(n);
      }
      _isValidOrigin(t) {
        if (!t) return !0;
        try {
          const e = new URL(t).hostname;
          return "localhost" === e || "127.0.0.1" === e;
        } catch {
          return !1;
        }
      }
      _rejectForbidden(t) {
        t.writeHead(403, {
          "Content-Type": "application/json"
        }), t.end('{"error":"forbidden"}');
      }
      _rejectReadOnly(t) {
        t.writeHead(403, {
          "Content-Type": "application/json"
        }), t.end('{"error":"canvas bundle is read only"}');
      }
      async _handleRequest(t, e) {
        const n = new URL(t.url ?? "/", "http://127.0.0.1"),
          a = n.pathname;
        if (!this._isValidOrigin(t.headers.origin)) return void this._rejectForbidden(e);
        if (n.searchParams.get("token") !== this._sessionToken) return void this._rejectForbidden(e);
        if (a === gt) return void this._serveRuntimeModule(e);
        const r = a.match(/^\/canvas\/([a-z0-9]+)\/runtime\.js$/);
        if (r) return void (await this._serveBundleRuntimeModule(e, r[1]));
        if (/^\/canvas\/([a-z0-9]+)\/(data|version)\.json$/.test(a)) return e.writeHead(404, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"not found"}');
        const s = a.match(/^\/canvas\/([a-z0-9]+)\/state$/);
        if (s) return "GET" === t.method ? void this._handleStateGet(e, s[1]) : "POST" === t.method ? void (await this._handleStatePost(e, s[1], t)) : (e.writeHead(405, {
          "Content-Type": "application/json"
        }), void e.end('{"error":"method not allowed"}'));
        const i = a.match(/^\/canvas\/([a-z0-9]+)\/report-error$/);
        if (i && "POST" === t.method) return void (await this._handleErrorReport(e, i[1], t));
        const o = a.match(/^\/canvas\/([a-z0-9]+)\/action$/);
        if (o && "POST" === t.method) return void (await this._handleAction(e, o[1], t));
        const c = a.match(/^\/canvas\/([a-z0-9]+)\/app\.js$/);
        if (c) return void (await this._serveCanvasApp(e, c[1]));
        const l = a.match(/^\/canvas\/([a-z0-9]+)\/?$/);
        if (!l) return void this._serve404(e);
        const u = l[1],
          d = this._registrations.get(u);
        if (!d) return void this._serve404(e, u);
        const h = ["default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "font-src 'self'", "img-src 'self' data: blob:", "connect-src 'self'"].join("; ");
        e.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy": h,
          "Cache-Control": "no-store"
        });
        const p = "bundle" === d.kind ? `/canvas/${u}/runtime.js` : gt;
        e.end(St(u, this._sessionToken, p));
      }
      _serveRuntimeModule(t) {
        if (!this._runtimeModule) return t.writeHead(503, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"server not started"}');
        t.writeHead(200, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "public, max-age=31536000, immutable"
        }), t.end(this._runtimeModule);
      }
      async _serveBundleRuntimeModule(t, e) {
        const n = this._registrations.get(e);
        if (!n || "bundle" !== n.kind) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        const a = await this._ensureBuildState(n);
        if ("ready" !== a.status || void 0 === a.runtimeModule) return t.writeHead(422, {
          "Content-Type": "application/json"
        }), void t.end(JSON.stringify({
          error: a.diagnosticsText ?? "Canvas bundle is not available."
        }));
        t.writeHead(200, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }), t.end(a.runtimeModule);
      }
      async _handleErrorReport(t, e, n) {
        const a = this._registrations.get(e);
        if (!a) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        let r;
        try {
          r = await this._readBody(n, yt);
        } catch (e) {
          if (e instanceof xt) return t.writeHead(413, {
            "Content-Type": "application/json"
          }), void t.end('{"error":"request body too large"}');
          throw e;
        }
        let s = "Unknown runtime error";
        try {
          const t = JSON.parse(r);
          null != t.message && (s = String(t.message));
        } catch {
          const t = r.trim();
          t && (s = t.slice(0, 500));
        }
        "source" === a.kind && this._writeStatusFile(a, {
          status: "runtime-error",
          error: s
        }), this._errorCallback?.({
          canvasId: e,
          canvasPath: a.path,
          error: s,
          errorKind: "runtime-error"
        }), ct.warn(this.logContext, "Canvas runtime error reported", {
          canvasId: e,
          path: a.path,
          errorSummary: s.split("\n")[0]?.slice(0, 200)
        }), t.writeHead(200, {
          "Content-Type": "application/json"
        }), t.end('{"ok":true}');
      }
      async _handleAction(t, e, n) {
        const a = this._registrations.get(e);
        if (!a) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        if ("bundle" === a.kind) return void this._rejectReadOnly(t);
        let r, s;
        try {
          r = await this._readBody(n, yt);
        } catch (e) {
          if (e instanceof xt) return t.writeHead(413, {
            "Content-Type": "application/json"
          }), void t.end('{"error":"request body too large"}');
          throw e;
        }
        try {
          s = JSON.parse(r);
        } catch {
          return t.writeHead(400, {
            "Content-Type": "application/json"
          }), void t.end('{"error":"invalid JSON body"}');
        }
        const i = V(s);
        if (!i) return t.writeHead(400, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"invalid action"}');
        if (this._actionCallback) try {
          this._actionCallback(e, i);
        } catch (t) {
          ct.warn(this.logContext, "Canvas action callback error", {
            canvasId: e,
            actionType: i.type,
            error: t instanceof Error ? t.message : String(t)
          });
        }
        t.writeHead(200, {
          "Content-Type": "application/json"
        }), t.end('{"ok":true}');
      }
      _handleStateGet(t, e) {
        const n = this._registrations.get(e);
        if (!n) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        t.writeHead(200, {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }), t.end(JSON.stringify(n.canvasData));
      }
      async _handleStatePost(t, e, n) {
        const a = this._registrations.get(e);
        if (!a) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        if ("bundle" === a.kind) return void this._rejectReadOnly(t);
        let r, s;
        try {
          r = await this._readBody(n, yt);
        } catch (e) {
          if (e instanceof xt) return t.writeHead(413, {
            "Content-Type": "application/json"
          }), void t.end('{"error":"request body too large"}');
          throw e;
        }
        try {
          s = JSON.parse(r);
        } catch {
          return t.writeHead(400, {
            "Content-Type": "application/json"
          }), void t.end('{"error":"invalid JSON body"}');
        }
        if ("string" != typeof s.key) return t.writeHead(400, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"key must be a string"}');
        const i = s.key,
          o = s.value;
        if (void 0 === o) delete a.canvasData[i];else {
          const e = a.canvasData[i];
          a.canvasData[i] = o;
          const n = JSON.stringify(a.canvasData);
          if (Buffer.byteLength(n, "utf-8") > 1048576) return a.canvasData[i] = e, void 0 === e && delete a.canvasData[i], t.writeHead(413, {
            "Content-Type": "application/json"
          }), void t.end('{"error":"canvas state size limit exceeded"}');
        }
        this._scheduleDataFileWrite(a.canvasId, a.path, a.canvasData), this._sendCanvasDataEvent(a, i, o), t.writeHead(200, {
          "Content-Type": "application/json"
        }), t.end('{"ok":true}');
      }
      async _serveCanvasApp(t, e) {
        const n = this._registrations.get(e);
        if (!n) return t.writeHead(404, {
          "Content-Type": "application/json"
        }), void t.end('{"error":"not found"}');
        const a = await this._ensureBuildState(n);
        t.writeHead(200, {
          "Content-Type": "text/javascript; charset=utf-8",
          "Cache-Control": "no-store"
        }), t.end(a.appModule);
      }
      _listen(t) {
        return new Promise((e, n) => {
          t.listen(0, "127.0.0.1", () => {
            const a = t.address();
            a && "object" == typeof a ? e(a.port) : n(new Error("Failed to bind canvas server"));
          }), t.on("error", n);
        });
      }
      async _buildCanvas(t) {
        switch (t.kind) {
          case "source":
            return this._buildCanvasSource(t.path);
          case "bundle":
            return this._buildCanvasBundle(t.path);
          default:
            return t.kind;
        }
      }
      async _buildCanvasSource(t) {
        try {
          const e = await C.promises.readFile(t, "utf-8"),
            n = await this._transformCanvasSource(e, t);
          if (!n.code) return Ot("Canvas build completed without producing output.");
          return {
            appModule: ot(n.code),
            status: "ready"
          };
        } catch (t) {
          if (Wt(t)) return {
            appModule: "export default function CanvasMissing() { return null; }\n",
            status: "canvas-missing"
          };
          return Ot(await $t(t));
        }
      }
      async _buildCanvasBundle(t) {
        try {
          const e = await async function (t, e) {
              const n = "number" == typeof C.constants.O_NOFOLLOW ? C.constants.O_NOFOLLOW : 0,
                a = await C.promises.open(t, C.constants.O_RDONLY | n),
                r = [];
              let s = 0;
              try {
                if (!(await a.stat()).isFile()) throw new Error("Canvas bundle must be a regular file.");
                for (;;) {
                  const t = Buffer.allocUnsafe(Math.min(65536, e + 1 - s)),
                    {
                      bytesRead: n
                    } = await a.read(t, 0, t.length, null);
                  if (0 === n) return Buffer.concat(r, s);
                  if (s += n, s > e) throw new Pt();
                  r.push(t.subarray(0, n));
                }
              } finally {
                await a.close();
              }
            }(t, wt),
            n = await function (t, e) {
              return new Promise((n, a) => {
                const r = P.createGunzip(),
                  s = [];
                let i = 0,
                  o = !1;
                r.on("data", t => {
                  if (!o) {
                    if (i += t.length, i > e) return o = !0, s.length = 0, void r.destroy(new Dt());
                    s.push(t);
                  }
                }), r.once("error", a), r.once("end", () => {
                  n(Buffer.concat(s, i));
                }), r.end(t);
              });
            }(e, bt),
            a = Tt(n.toString("utf-8"));
          return {
            appModule: a.userModule,
            runtimeModule: a.runtimeEsm,
            status: "ready"
          };
        } catch (t) {
          if (Wt(t)) return {
            appModule: "export default function CanvasMissing() { return null; }\n",
            status: "canvas-missing"
          };
          return Ot(await $t(t));
        }
      }
      async _transformCanvasSource(t, e) {
        const n = pt;
        try {
          return await this._runCanvasTransform(t, e);
        } catch (a) {
          const r = function (t) {
            const e = t instanceof Error ? t.message : String(t);
            if (dt.test(e)) return "nonretryable-startup";
            return e.includes("The service is no longer running") || "The service was stopped" === e || e.includes("write EPIPE") || e.includes("ECONNRESET") ? "retryable-disconnect" : void 0;
          }(a);
          if ("retryable-disconnect" !== r) throw a;
          const s = await async function (t) {
            if (t !== pt) return "restart-already-complete";
            if (ht) return await ht, "reused-inflight-restart";
            let e = !1;
            return ht = (async () => {
              if (t !== pt) return;
              const n = await ut();
              await n.stop(), pt += 1, e = !0;
            })().finally(() => {
              ht = void 0;
            }), await ht, e ? "performed-restart" : "restart-already-complete";
          }(n);
          "performed-restart" === s && ct.warn(this.logContext, "Canvas build service disconnected; restarting esbuild and retrying", {
            path: e,
            error: a instanceof Error ? a.message : String(a)
          });
          try {
            const n = await this._runCanvasTransform(t, e);
            return "performed-restart" === s && ct.info(this.logContext, "Canvas build recovered after restarting esbuild", {
              path: e
            }), n;
          } catch (t) {
            throw ct.warn(this.logContext, "Canvas build retry failed after recovery", {
              path: e,
              recoveryResult: s,
              error: t instanceof Error ? t.message : String(t)
            }), t;
          }
        }
      }
      async _runCanvasTransform(t, e) {
        return (await ut()).transform(t, {
          loader: jt(e),
          jsx: "transform",
          jsxFactory: "React.createElement",
          jsxFragment: "React.Fragment",
          format: "esm",
          target: "es2022",
          sourcefile: i.basename(e),
          logLevel: "silent"
        });
      }
      _logBuildOutcome(t, e, n, a) {
        "compile-error" !== n.status ? "canvas-missing" !== n.status ? "compile-error" !== e && "canvas-missing" !== e || ct.info(this.logContext, "Canvas build recovered", {
          path: t,
          buildDurationMs: a
        }) : ct.info(this.logContext, "Canvas source file missing", {
          path: t,
          buildDurationMs: a
        }) : ct.warn(this.logContext, "Canvas build failed", {
          path: t,
          diagnosticsSummary: Mt(n.diagnosticsText),
          buildDurationMs: a
        });
      }
      _writeStatusFile(t, e) {
        const n = Ct(t.path);
        try {
          const a = JSON.stringify(e);
          if (t.lastStatusJson === a && C.existsSync(n)) return;
          C.writeFileSync(n, a, "utf-8"), t.lastStatusJson = a;
        } catch {
          ct.warn(this.logContext, "Failed to write canvas status file", {
            path: n
          });
        }
      }
      _deleteStatusFile(t) {
        t.lastStatusJson = void 0;
        const e = Ct(t.path);
        try {
          C.unlinkSync(e);
        } catch {}
      }
      async _readDataFile(t) {
        return (await this._tryReadDataFile(t)) ?? {};
      }
      async _tryReadDataFile(t) {
        let e, n;
        try {
          e = await C.promises.readFile(kt(t), "utf-8");
        } catch {
          return {};
        }
        try {
          n = JSON.parse(e);
        } catch {
          return;
        }
        return n && "object" == typeof n && !Array.isArray(n) ? n : {};
      }
      _scheduleDataFileWrite(t, e, n) {
        const a = this._dataWriteTimers.get(t);
        void 0 !== a && clearTimeout(a);
        const r = JSON.stringify(n, null, 2);
        this._dataWriteTimers.set(t, setTimeout(() => {
          this._dataWriteTimers.delete(t);
          const n = kt(e);
          C.promises.writeFile(n, r, "utf-8").catch(() => {
            ct.warn(this.logContext, "Failed to write canvas data file", {
              path: n
            });
          });
        }, 300));
      }
      async _flushDataWriteForCanvas(t, e) {
        const n = this._dataWriteTimers.get(t);
        if (void 0 === n) return;
        clearTimeout(n), this._dataWriteTimers.delete(t);
        const a = kt(e.path);
        try {
          await C.promises.writeFile(a, JSON.stringify(e.canvasData, null, 2), "utf-8");
        } catch {
          ct.warn(this.logContext, "Failed to flush canvas data file", {
            path: a
          });
        }
      }
      async _flushPendingDataWrites() {
        const t = [];
        for (const [e, n] of this._dataWriteTimers) {
          clearTimeout(n);
          const a = this._registrations.get(e);
          if (!a || "source" !== a.kind) continue;
          const r = kt(a.path);
          t.push(C.promises.writeFile(r, JSON.stringify(a.canvasData, null, 2), "utf-8").catch(() => {
            ct.warn(this.logContext, "Failed to flush canvas data file", {
              path: r
            });
          }));
        }
        this._dataWriteTimers.clear(), await Promise.all(t);
      }
    }
    function jt(t) {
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
    function Ft(t) {
      switch (t.status) {
        case "compile-error":
          return {
            status: "compile-error",
            diagnostics: t.diagnosticsText ?? ""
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
          return t.status;
      }
    }
    function Ot(t) {
      return {
        appModule: Rt(t),
        status: "compile-error",
        diagnosticsText: t
      };
    }
    function Rt(t) {
      return `\nvar diagnostics = ${JSON.stringify(t)};\n\nexport default function CanvasCompileError() {\n  return React.createElement("div", {\n    style: {\n      minHeight: "100vh",\n      padding: "24px 32px",\n      boxSizing: "border-box",\n      background: ${JSON.stringify("#181818")},\n      color: ${JSON.stringify("#E4E4E4EB")},\n      fontFamily: ${JSON.stringify(z)},\n    },\n  },\n    React.createElement("h1", {\n      style: { margin: "0 0 12px 0", fontSize: "20px", fontWeight: "700" },\n    }, "Canvas Compile Error"),\n    React.createElement("p", {\n      style: {\n        margin: "0 0 16px 0",\n        color: ${JSON.stringify("#E4E4E48D")},\n        lineHeight: "1.5",\n      },\n    }, "Cursor could not compile this canvas. Fix the errors below and save again."),\n    React.createElement("pre", {\n      style: {\n        margin: "0",\n        padding: "16px",\n        whiteSpace: "pre-wrap",\n        wordBreak: "break-word",\n        overflowX: "auto",\n        borderRadius: "12px",\n        border: "1px solid #E4E4E426",\n        background: ${JSON.stringify("#1e1e1e")},\n        color: ${JSON.stringify("#f5c2c7")},\n        fontFamily: ${JSON.stringify('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace')},\n        fontSize: "13px",\n        lineHeight: "1.6",\n      },\n    }, diagnostics)\n  );\n}\n`;
    }
    function Wt(t) {
      return "object" == typeof t && null !== t && "ENOENT" === t.code;
    }
    async function $t(t) {
      if (function (t) {
        return "object" == typeof t && null !== t && "errors" in t && Array.isArray(t.errors);
      }(t)) {
        const e = await ut(),
          n = await e.formatMessages(t.errors, {
            color: !1,
            kind: "error",
            terminalWidth: 100
          });
        if (n.length > 0) return n.join("\n\n");
      }
      return t instanceof Error ? t.message : String(t);
    }
    function Mt(t) {
      const e = t?.trim();
      if (e) return e.split("\n")[0];
    }
    async function Nt(t) {
      const e = i.join(t, mt);
      try {
        return await C.promises.readFile(e, "utf-8");
      } catch {
        throw new Error(`Missing canvas runtime module "${mt}" in ${t}.`);
      }
    }
    var It = n(61933);
    const Jt = /(?:^|[\\/])\.cursor[\\/]projects[\\/][^\\/]+[\\/]canvases[\\/][^\\/]+\.canvas\.tsx$/i,
      Ht = /^[A-Za-z]:[\\/]/,
      At = /^[a-f0-9]{64}\.canvas\.tsx$/i,
      Lt = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    function zt(t) {
      return i.isAbsolute(t) || Ht.test(t);
    }
    function Bt(t) {
      return Jt.test(t);
    }
    function qt(t) {
      return At.test(t);
    }
    function Ut(t, e) {
      return "" !== t && !t.startsWith(`..${i.sep}`) && ".." !== t && !i.isAbsolute(t) && !t.includes(i.sep) && e(t);
    }
    function Gt({
      before: t,
      after: e
    }) {
      return t.dev !== e.dev || t.ino !== e.ino || t.size !== e.size || t.mtimeMs !== e.mtimeMs;
    }