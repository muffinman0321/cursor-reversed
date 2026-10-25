class ks {
      #Tn = !1;
      constructor(t, e, i, s = !1) {
        this._pageIndex = t, this._pageInfo = e, this._transport = i, this._stats = s ? new kt() : null, this._pdfBug = s, this.commonObjs = i.commonObjs, this.objs = new _s(), this._intentStates = new Map(), this.destroyed = !1, this.recordedBBoxes = null;
      }
      get pageNumber() {
        return this._pageIndex + 1;
      }
      get rotate() {
        return this._pageInfo.rotate;
      }
      get ref() {
        return this._pageInfo.ref;
      }
      get userUnit() {
        return this._pageInfo.userUnit;
      }
      get view() {
        return this._pageInfo.view;
      }
      getViewport({
        scale: t,
        rotation: e = this.rotate,
        offsetX: i = 0,
        offsetY: s = 0,
        dontFlip: n = !1
      } = {}) {
        return new _t({
          viewBox: this.view,
          userUnit: this.userUnit,
          scale: t,
          rotation: e,
          offsetX: i,
          offsetY: s,
          dontFlip: n
        });
      }
      getAnnotations({
        intent: t = "display"
      } = {}) {
        const {
          renderingIntent: e
        } = this._transport.getRenderingIntent(t);
        return this._transport.getAnnotations(this._pageIndex, e);
      }
      getJSActions() {
        return this._transport.getPageJSActions(this._pageIndex);
      }
      get filterFactory() {
        return this._transport.filterFactory;
      }
      get isPureXfa() {
        return J(this, "isPureXfa", !!this._transport._htmlForXfa);
      }
      async getXfa() {
        return this._transport._htmlForXfa?.children[this._pageIndex] || null;
      }
      render({
        canvasContext: t,
        canvas: e = t.canvas,
        viewport: i,
        intent: s = "display",
        annotationMode: n = v.ENABLE,
        transform: r = null,
        background: a = null,
        optionalContentConfigPromise: o = null,
        annotationCanvasMap: l = null,
        pageColors: h = null,
        printAnnotationStorage: c = null,
        isEditing: d = !1,
        recordOperations: p = !1,
        operationsFilter: g = null
      }) {
        this._stats?.time("Overall");
        const m = this._transport.getRenderingIntent(s, n, c, d),
          {
            renderingIntent: f,
            cacheKey: b
          } = m;
        this.#Tn = !1, o ||= this._transport.getOptionalContentConfig(f);
        let y = this._intentStates.get(b);
        y || (y = Object.create(null), this._intentStates.set(b, y)), y.streamReaderCancelTimeout && (clearTimeout(y.streamReaderCancelTimeout), y.streamReaderCancelTimeout = null);
        const w = !!(f & u);
        y.displayReadyCapability || (y.displayReadyCapability = Promise.withResolvers(), y.operatorList = {
          fnArray: [],
          argsArray: [],
          lastChunk: !1,
          separateAnnots: null
        }, this._stats?.time("Page Request"), this._pumpOperatorList(m));
        const x = Boolean(this._pdfBug && globalThis.StepperManager?.enabled),
          A = !this.recordedBBoxes && (p || x),
          _ = t => {
            if (y.renderTasks.delete(S), A) {
              const t = S.gfx?.dependencyTracker.take();
              t && (S.stepper && S.stepper.setOperatorBBoxes(t, S.gfx.dependencyTracker.takeDebugMetadata()), p && (this.recordedBBoxes = t));
            }
            w && (this.#Tn = !0), this.#Mn(), t ? (S.capability.reject(t), this._abortOperatorList({
              intentState: y,
              reason: t instanceof Error ? t : new Error(t)
            })) : S.capability.resolve(), this._stats && (this._stats.timeEnd("Rendering"), this._stats.timeEnd("Overall"), globalThis.Stats?.enabled && globalThis.Stats.add(this.pageNumber, this._stats));
          },
          S = new Rs({
            callback: _,
            params: {
              canvas: e,
              canvasContext: t,
              dependencyTracker: A ? new ai(e, y.operatorList.length, x) : null,
              viewport: i,
              transform: r,
              background: a
            },
            objs: this.objs,
            commonObjs: this.commonObjs,
            annotationCanvasMap: l,
            operatorList: y.operatorList,
            pageIndex: this._pageIndex,
            canvasFactory: this._transport.canvasFactory,
            filterFactory: this._transport.filterFactory,
            useRequestAnimationFrame: !w,
            pdfBug: this._pdfBug,
            pageColors: h,
            enableHWA: this._transport.enableHWA,
            operationsFilter: g
          });
        (y.renderTasks ||= new Set()).add(S);
        const E = S.task;
        return Promise.all([y.displayReadyCapability.promise, o]).then(([t, e]) => {
          if (this.destroyed) _();else {
            if (this._stats?.time("Rendering"), !(e.renderingIntent & f)) throw new Error("Must use the same `intent`-argument when calling the `PDFPageProxy.render` and `PDFDocumentProxy.getOptionalContentConfig` methods.");
            S.initializeGraphics({
              transparency: t,
              optionalContentConfig: e
            }), S.operatorListChanged();
          }
        }).catch(_), E;
      }
      getOperatorList({
        intent: t = "display",
        annotationMode: e = v.ENABLE,
        printAnnotationStorage: i = null,
        isEditing: s = !1
      } = {}) {
        const n = this._transport.getRenderingIntent(t, e, i, s, !0);
        let r,
          a = this._intentStates.get(n.cacheKey);
        return a || (a = Object.create(null), this._intentStates.set(n.cacheKey, a)), a.opListReadCapability || (r = Object.create(null), r.operatorListChanged = function () {
          a.operatorList.lastChunk && (a.opListReadCapability.resolve(a.operatorList), a.renderTasks.delete(r));
        }, a.opListReadCapability = Promise.withResolvers(), (a.renderTasks ||= new Set()).add(r), a.operatorList = {
          fnArray: [],
          argsArray: [],
          lastChunk: !1,
          separateAnnots: null
        }, this._stats?.time("Page Request"), this._pumpOperatorList(n)), a.opListReadCapability.promise;
      }
      streamTextContent({
        includeMarkedContent: t = !1,
        disableNormalization: e = !1
      } = {}) {
        return this._transport.messageHandler.sendWithStream("GetTextContent", {
          pageIndex: this._pageIndex,
          includeMarkedContent: !0 === t,
          disableNormalization: !0 === e
        }, {
          highWaterMark: 100,
          size: t => t.items.length
        });
      }
      getTextContent(t = {}) {
        if (this._transport._htmlForXfa) return this.getXfa().then(t => vt.textContent(t));
        const e = this.streamTextContent(t);
        return new Promise((function (t, i) {
          const s = e.getReader(),
            n = {
              items: [],
              styles: Object.create(null),
              lang: null
            };
          !function e() {
            s.read().then((function ({
              value: i,
              done: s
            }) {
              s ? t(n) : (n.lang ??= i.lang, Object.assign(n.styles, i.styles), n.items.push(...i.items), e());
            }), i);
          }();
        }));
      }
      getStructTree() {
        return this._transport.getStructTree(this._pageIndex);
      }
      _destroy() {
        this.destroyed = !0;
        const t = [];
        for (const e of this._intentStates.values()) if (this._abortOperatorList({
          intentState: e,
          reason: new Error("Page was destroyed."),
          force: !0
        }), !e.opListReadCapability) for (const i of e.renderTasks) t.push(i.completed), i.cancel();
        return this.objs.clear(), this.#Tn = !1, Promise.all(t);
      }
      cleanup(t = !1) {
        this.#Tn = !0;
        const e = this.#Mn();
        return t && e && (this._stats &&= new kt()), e;
      }
      #Mn() {
        if (!this.#Tn || this.destroyed) return !1;
        for (const {
          renderTasks: t,
          operatorList: e
        } of this._intentStates.values()) if (t.size > 0 || !e.lastChunk) return !1;
        return this._intentStates.clear(), this.objs.clear(), this.#Tn = !1, !0;
      }
      _startRenderPage(t, e) {
        const i = this._intentStates.get(e);
        i && (this._stats?.timeEnd("Page Request"), i.displayReadyCapability?.resolve(t));
      }
      _renderPageChunk(t, e) {
        for (let i = 0, s = t.length; i < s; i++) e.operatorList.fnArray.push(t.fnArray[i]), e.operatorList.argsArray.push(t.argsArray[i]);
        e.operatorList.lastChunk = t.lastChunk, e.operatorList.separateAnnots = t.separateAnnots;
        for (const t of e.renderTasks) t.operatorListChanged();
        t.lastChunk && this.#Mn();
      }
      _pumpOperatorList({
        renderingIntent: t,
        cacheKey: e,
        annotationStorageSerializable: i,
        modifiedIds: s
      }) {
        const {
            map: n,
            transfer: r
          } = i,
          a = this._transport.messageHandler.sendWithStream("GetOperatorList", {
            pageIndex: this._pageIndex,
            intent: t,
            cacheKey: e,
            annotationStorage: n,
            modifiedIds: s
          }, r).getReader(),
          o = this._intentStates.get(e);
        o.streamReader = a;
        const l = () => {
          a.read().then(({
            value: t,
            done: e
          }) => {
            e ? o.streamReader = null : this._transport.destroyed || (this._renderPageChunk(t, o), l());
          }, t => {
            if (o.streamReader = null, !this._transport.destroyed) {
              if (o.operatorList) {
                o.operatorList.lastChunk = !0;
                for (const t of o.renderTasks) t.operatorListChanged();
                this.#Mn();
              }
              if (o.displayReadyCapability) o.displayReadyCapability.reject(t);else {
                if (!o.opListReadCapability) throw t;
                o.opListReadCapability.reject(t);
              }
            }
          });
        };
        l();
      }
      _abortOperatorList({
        intentState: t,
        reason: e,
        force: i = !1
      }) {
        if (t.streamReader) {
          if (t.streamReaderCancelTimeout && (clearTimeout(t.streamReaderCancelTimeout), t.streamReaderCancelTimeout = null), !i) {
            if (t.renderTasks.size > 0) return;
            if (e instanceof St) {
              let i = 100;
              return e.extraDelay > 0 && e.extraDelay < 1e3 && (i += e.extraDelay), void (t.streamReaderCancelTimeout = setTimeout(() => {
                t.streamReaderCancelTimeout = null, this._abortOperatorList({
                  intentState: t,
                  reason: e,
                  force: !0
                });
              }, i));
            }
          }
          if (t.streamReader.cancel(new rt(e.message)).catch(() => {}), t.streamReader = null, !this._transport.destroyed) {
            for (const [e, i] of this._intentStates) if (i === t) {
              this._intentStates.delete(e);
              break;
            }
            this.cleanup();
          }
        }
      }
      get stats() {
        return this._stats;
      }
    }
    class Ds {
      #Xs = Promise.withResolvers();
      #kn = null;
      #Rs = null;
      #Dn = null;
      static #Pn = 0;
      static #In = !1;
      static #Rn = new WeakMap();
      static {
        o && (this.#In = !0, Yi.workerSrc ||= "./pdf.worker.mjs"), this._isSameOrigin = (t, e) => {
          const i = URL.parse(t);
          if (!i?.origin || "null" === i.origin) return !1;
          const s = new URL(e, i);
          return i.origin === s.origin;
        }, this._createCDNWrapper = t => {
          const e = `await import("${t}");`;
          return URL.createObjectURL(new Blob([e], {
            type: "text/javascript"
          }));
        }, this.fromPort = t => {
          var e;
          if (e = "`PDFWorker.fromPort` - please use `PDFWorker.create` instead.", console.log("Deprecated API usage: " + e), !t?.port) throw new Error("PDFWorker.fromPort - invalid method signature.");
          return this.create(t);
        };
      }
      constructor({
        name: t = null,
        port: e = null,
        verbosity: i = G()
      } = {}) {
        if (this.name = t, this.destroyed = !1, this.verbosity = i, e) {
          if (Ds.#Rn.has(e)) throw new Error("Cannot use more than one PDFWorker per port.");
          Ds.#Rn.set(e, this), this.#Ln(e);
        } else this.#Bn();
      }
      get promise() {
        return this.#Xs.promise;
      }
      #Fn() {
        this.#Xs.resolve(), this.#kn.send("configure", {
          verbosity: this.verbosity
        });
      }
      get port() {
        return this.#Rs;
      }
      get messageHandler() {
        return this.#kn;
      }
      #Ln(t) {
        this.#Rs = t, this.#kn = new Fe("main", "worker", t), this.#kn.on("ready", () => {}), this.#Fn();
      }
      #Bn() {
        if (Ds.#In || Ds.#On) return void this.#Nn();
        let {
          workerSrc: t
        } = Ds;
        try {
          Ds._isSameOrigin(window.location, t) || (t = Ds._createCDNWrapper(new URL(t, window.location).href));
          const e = new Worker(t, {
              type: "module"
            }),
            i = new Fe("main", "worker", e),
            s = () => {
              n.abort(), i.destroy(), e.terminate(), this.destroyed ? this.#Xs.reject(new Error("Worker was destroyed")) : this.#Nn();
            },
            n = new AbortController();
          e.addEventListener("error", () => {
            this.#Dn || s();
          }, {
            signal: n.signal
          }), i.on("test", t => {
            n.abort(), !this.destroyed && t ? (this.#kn = i, this.#Rs = e, this.#Dn = e, this.#Fn()) : s();
          }), i.on("ready", t => {
            if (n.abort(), this.destroyed) s();else try {
              r();
            } catch {
              this.#Nn();
            }
          });
          const r = () => {
            const t = new Uint8Array();
            i.send("test", t, [t.buffer]);
          };
          return void r();
        } catch {
          W("The worker has been disabled.");
        }
        this.#Nn();
      }
      #Nn() {
        Ds.#In || (q("Setting up fake worker."), Ds.#In = !0), Ds._setupFakeWorkerGlobal.then(t => {
          if (this.destroyed) return void this.#Xs.reject(new Error("Worker was destroyed"));
          const e = new _e();
          this.#Rs = e;
          const i = "fake" + Ds.#Pn++,
            s = new Fe(i + "_worker", i, e);
          t.setup(s, e), this.#kn = new Fe(i, i + "_worker", e), this.#Fn();
        }).catch(t => {
          this.#Xs.reject(new Error(`Setting up fake worker failed: "${t.message}".`));
        });
      }
      destroy() {
        this.destroyed = !0, this.#Dn?.terminate(), this.#Dn = null, Ds.#Rn.delete(this.#Rs), this.#Rs = null, this.#kn?.destroy(), this.#kn = null;
      }
      static create(t) {
        const e = this.#Rn.get(t?.port);
        if (e) {
          if (e._pendingDestroy) throw new Error("PDFWorker.create - the worker is being destroyed.\nPlease remember to await `PDFDocumentLoadingTask.destroy()`-calls.");
          return e;
        }
        return new Ds(t);
      }
      static get workerSrc() {
        if (Yi.workerSrc) return Yi.workerSrc;
        throw new Error('No "GlobalWorkerOptions.workerSrc" specified.');
      }
      static get #On() {
        try {
          return globalThis.pdfjsWorker?.WorkerMessageHandler || null;
        } catch {
          return null;
        }
      }
      static get _setupFakeWorkerGlobal() {
        return J(this, "_setupFakeWorkerGlobal", (async () => {
          if (this.#On) return this.#On;
          return (await import(this.workerSrc)).WorkerMessageHandler;
        })());
      }
    }
    class Ps {
      #Un = new Map();
      #zn = new Map();
      #Hn = new Map();
      #jn = new Map();
      #$n = null;
      constructor(t, e, i, s, n, r) {
        this.messageHandler = t, this.loadingTask = e, this.commonObjs = new _s(), this.fontLoader = new ve({
          ownerDocument: s.ownerDocument,
          styleElement: s.styleElement
        }), this.loadingParams = s.loadingParams, this._params = s, this.canvasFactory = n.canvasFactory, this.filterFactory = n.filterFactory, this.cMapReaderFactory = n.cMapReaderFactory, this.standardFontDataFactory = n.standardFontDataFactory, this.wasmFactory = n.wasmFactory, this.destroyed = !1, this.destroyCapability = null, this._networkStream = i, this._fullReader = null, this._lastProgress = null, this.downloadInfoCapability = Promise.withResolvers(), this.enableHWA = r, this.setupMessageHandler();
      }
      #Vn(t, e = null) {
        const i = this.#Un.get(t);
        if (i) return i;
        const s = this.messageHandler.sendWithPromise(t, e);
        return this.#Un.set(t, s), s;
      }
      get annotationStorage() {
        return J(this, "annotationStorage", new fe());
      }
      getRenderingIntent(t, e = v.ENABLE, i = null, s = !1, n = !1) {
        let r = d,
          a = me;
        switch (t) {
          case "any":
            r = c;
            break;
          case "display":
            break;
          case "print":
            r = u;
            break;
          default:
            q(`getRenderingIntent - invalid intent: ${t}`);
        }
        const o = r & u && i instanceof be ? i : this.annotationStorage;
        switch (e) {
          case v.DISABLE:
            r += m;
            break;
          case v.ENABLE:
            break;
          case v.ENABLE_FORMS:
            r += p;
            break;
          case v.ENABLE_STORAGE:
            r += g, a = o.serializable;
            break;
          default:
            q(`getRenderingIntent - invalid annotationMode: ${e}`);
        }
        s && (r += f), n && (r += b);
        const {
          ids: l,
          hash: h
        } = o.modifiedIds;
        return {
          renderingIntent: r,
          cacheKey: [r, a.hash, h].join("_"),
          annotationStorageSerializable: a,
          modifiedIds: l
        };
      }
      destroy() {
        if (this.destroyCapability) return this.destroyCapability.promise;
        this.destroyed = !0, this.destroyCapability = Promise.withResolvers(), this.#$n?.reject(new Error("Worker was destroyed during onPassword callback"));
        const t = [];
        for (const e of this.#zn.values()) t.push(e._destroy());
        this.#zn.clear(), this.#Hn.clear(), this.#jn.clear(), this.hasOwnProperty("annotationStorage") && this.annotationStorage.resetModified();
        const e = this.messageHandler.sendWithPromise("Terminate", null);
        return t.push(e), Promise.all(t).then(() => {
          this.commonObjs.clear(), this.fontLoader.clear(), this.#Un.clear(), this.filterFactory.destroy(), Ss.cleanup(), this._networkStream?.cancelAllRequests(new rt("Worker was terminated.")), this.messageHandler?.destroy(), this.messageHandler = null, this.destroyCapability.resolve();
        }, this.destroyCapability.reject), this.destroyCapability.promise;
      }
      setupMessageHandler() {
        const {
          messageHandler: t,
          loadingTask: e
        } = this;
        t.on("GetReader", (t, e) => {
          Y(this._networkStream, "GetReader - no `IPDFStream` instance available."), this._fullReader = this._networkStream.getFullReader(), this._fullReader.onProgress = t => {
            this._lastProgress = {
              loaded: t.loaded,
              total: t.total
            };
          }, e.onPull = () => {
            this._fullReader.read().then((function ({
              value: t,
              done: i
            }) {
              i ? e.close() : (Y(t instanceof ArrayBuffer, "GetReader - expected an ArrayBuffer."), e.enqueue(new Uint8Array(t), 1, [t]));
            })).catch(t => {
              e.error(t);
            });
          }, e.onCancel = t => {
            this._fullReader.cancel(t), e.ready.catch(t => {
              if (!this.destroyed) throw t;
            });
          };
        }), t.on("ReaderHeadersReady", async t => {
          await this._fullReader.headersReady;
          const {
            isStreamingSupported: i,
            isRangeSupported: s,
            contentLength: n
          } = this._fullReader;
          return i && s || (this._lastProgress && e.onProgress?.(this._lastProgress), this._fullReader.onProgress = t => {
            e.onProgress?.({
              loaded: t.loaded,
              total: t.total
            });
          }), {
            isStreamingSupported: i,
            isRangeSupported: s,
            contentLength: n
          };
        }), t.on("GetRangeReader", (t, e) => {
          Y(this._networkStream, "GetRangeReader - no `IPDFStream` instance available.");
          const i = this._networkStream.getRangeReader(t.begin, t.end);
          i ? (e.onPull = () => {
            i.read().then((function ({
              value: t,
              done: i
            }) {
              i ? e.close() : (Y(t instanceof ArrayBuffer, "GetRangeReader - expected an ArrayBuffer."), e.enqueue(new Uint8Array(t), 1, [t]));
            })).catch(t => {
              e.error(t);
            });
          }, e.onCancel = t => {
            i.cancel(t), e.ready.catch(t => {
              if (!this.destroyed) throw t;
            });
          }) : e.close();
        }), t.on("GetDoc", ({
          pdfInfo: t
        }) => {
          this._numPages = t.numPages, this._htmlForXfa = t.htmlForXfa, delete t.htmlForXfa, e._capability.resolve(new Ms(t, this));
        }), t.on("DocException", t => {
          e._capability.reject(Be(t));
        }), t.on("PasswordRequest", t => {
          this.#$n = Promise.withResolvers();
          try {
            if (!e.onPassword) throw Be(t);
            const i = t => {
              t instanceof Error ? this.#$n.reject(t) : this.#$n.resolve({
                password: t
              });
            };
            e.onPassword(i, t.code);
          } catch (t) {
            this.#$n.reject(t);
          }
          return this.#$n.promise;
        }), t.on("DataLoaded", t => {
          e.onProgress?.({
            loaded: t.length,
            total: t.length
          }), this.downloadInfoCapability.resolve(t);
        }), t.on("StartRenderPage", t => {
          if (this.destroyed) return;
          this.#zn.get(t.pageIndex)._startRenderPage(t.transparency, t.cacheKey);
        }), t.on("commonobj", ([e, i, s]) => {
          if (this.destroyed) return null;
          if (this.commonObjs.has(e)) return null;
          switch (i) {
            case "Font":
              if ("error" in s) {
                const t = s.error;
                q(`Error during font loading: ${t}`), this.commonObjs.resolve(e, t);
                break;
              }
              const n = new Xi(s),
                r = this._params.pdfBug && globalThis.FontInspector?.enabled ? (t, e) => globalThis.FontInspector.fontAdded(t, e) : null,
                a = new ye(n, r, s.extra, s.charProcOperatorList);
              this.fontLoader.bind(a).catch(() => t.sendWithPromise("FontFallback", {
                id: e
              })).finally(() => {
                !a.fontExtraProperties && a.data && a.clearData(), this.commonObjs.resolve(e, a);
              });
              break;
            case "CopyLocalImage":
              const {
                imageRef: o
              } = s;
              Y(o, "The imageRef must be defined.");
              for (const t of this.#zn.values()) for (const [, i] of t.objs) if (i?.ref === o) return i.dataLen ? (this.commonObjs.resolve(e, structuredClone(i)), i.dataLen) : null;
              break;
            case "FontPath":
            case "Image":
            case "Pattern":
              this.commonObjs.resolve(e, s);
              break;
            default:
              throw new Error(`Got unknown common object type ${i}`);
          }
          return null;
        }), t.on("obj", ([t, e, i, s]) => {
          if (this.destroyed) return;
          const n = this.#zn.get(e);
          if (!n.objs.has(t)) if (0 !== n._intentStates.size) switch (i) {
            case "Image":
            case "Pattern":
              n.objs.resolve(t, s);
              break;
            default:
              throw new Error(`Got unknown object type ${i}`);
          } else s?.bitmap?.close();
        }), t.on("DocProgress", t => {
          this.destroyed || e.onProgress?.({
            loaded: t.loaded,
            total: t.total
          });
        }), t.on("FetchBinaryData", async t => {
          if (this.destroyed) throw new Error("Worker was destroyed.");
          const e = this[t.type];
          if (!e) throw new Error(`${t.type} not initialized, see the \`useWorkerFetch\` parameter.`);
          return e.fetch(t);
        });
      }
      getData() {
        return this.messageHandler.sendWithPromise("GetData", null);
      }
      saveDocument() {
        this.annotationStorage.size <= 0 && q("saveDocument called while `annotationStorage` is empty, please use the getData-method instead.");
        const {
          map: t,
          transfer: e
        } = this.annotationStorage.serializable;
        return this.messageHandler.sendWithPromise("SaveDocument", {
          isPureXfa: !!this._htmlForXfa,
          numPages: this._numPages,
          annotationStorage: t,
          filename: this._fullReader?.filename ?? null
        }, e).finally(() => {
          this.annotationStorage.resetModified();
        });
      }
      getPage(t) {
        if (!Number.isInteger(t) || t <= 0 || t > this._numPages) return Promise.reject(new Error("Invalid page request."));
        const e = t - 1,
          i = this.#Hn.get(e);
        if (i) return i;
        const s = this.messageHandler.sendWithPromise("GetPage", {
          pageIndex: e
        }).then(i => {
          if (this.destroyed) throw new Error("Transport destroyed");
          i.refStr && this.#jn.set(i.refStr, t);
          const s = new ks(e, i, this, this._params.pdfBug);
          return this.#zn.set(e, s), s;
        });
        return this.#Hn.set(e, s), s;
      }
      getPageIndex(t) {
        return xe(t) ? this.messageHandler.sendWithPromise("GetPageIndex", {
          num: t.num,
          gen: t.gen
        }) : Promise.reject(new Error("Invalid pageIndex request."));
      }
      getAnnotations(t, e) {
        return this.messageHandler.sendWithPromise("GetAnnotations", {
          pageIndex: t,
          intent: e
        });
      }
      getFieldObjects() {
        return this.#Vn("GetFieldObjects");
      }
      hasJSActions() {
        return this.#Vn("HasJSActions");
      }
      getCalculationOrderIds() {
        return this.messageHandler.sendWithPromise("GetCalculationOrderIds", null);
      }
      getDestinations() {
        return this.messageHandler.sendWithPromise("GetDestinations", null);
      }
      getDestination(t) {
        return "string" != typeof t ? Promise.reject(new Error("Invalid destination request.")) : this.messageHandler.sendWithPromise("GetDestination", {
          id: t
        });
      }
      getPageLabels() {
        return this.messageHandler.sendWithPromise("GetPageLabels", null);
      }
      getPageLayout() {
        return this.messageHandler.sendWithPromise("GetPageLayout", null);
      }
      getPageMode() {
        return this.messageHandler.sendWithPromise("GetPageMode", null);
      }
      getViewerPreferences() {
        return this.messageHandler.sendWithPromise("GetViewerPreferences", null);
      }
      getOpenAction() {
        return this.messageHandler.sendWithPromise("GetOpenAction", null);
      }
      getAttachments() {
        return this.messageHandler.sendWithPromise("GetAttachments", null);
      }
      getAnnotationsByType(t, e) {
        return this.messageHandler.sendWithPromise("GetAnnotationsByType", {
          types: t,
          pageIndexesToSkip: e
        });
      }
      getDocJSActions() {
        return this.#Vn("GetDocJSActions");
      }
      getPageJSActions(t) {
        return this.messageHandler.sendWithPromise("GetPageJSActions", {
          pageIndex: t
        });
      }
      getStructTree(t) {
        return this.messageHandler.sendWithPromise("GetStructTree", {
          pageIndex: t
        });
      }
      getOutline() {
        return this.messageHandler.sendWithPromise("GetOutline", null);
      }
      getOptionalContentConfig(t) {
        return this.#Vn("GetOptionalContentConfig").then(e => new Zi(e, t));
      }
      getPermissions() {
        return this.messageHandler.sendWithPromise("GetPermissions", null);
      }
      getMetadata() {
        const t = "GetMetadata",
          e = this.#Un.get(t);
        if (e) return e;
        const i = this.messageHandler.sendWithPromise(t, null).then(t => ({
          info: t[0],
          metadata: t[1] ? new Ki(t[1]) : null,
          contentDispositionFilename: this._fullReader?.filename ?? null,
          contentLength: this._fullReader?.contentLength ?? null
        }));
        return this.#Un.set(t, i), i;
      }
      getMarkInfo() {
        return this.messageHandler.sendWithPromise("GetMarkInfo", null);
      }
      async startCleanup(t = !1) {
        if (!this.destroyed) {
          await this.messageHandler.sendWithPromise("Cleanup", null);
          for (const t of this.#zn.values()) {
            if (!t.cleanup()) throw new Error(`startCleanup: Page ${t.pageNumber} is currently rendering.`);
          }
          this.commonObjs.clear(), t || this.fontLoader.clear(), this.#Un.clear(), this.filterFactory.destroy(!0), Ss.cleanup();
        }
      }
      cachedPageNumber(t) {
        if (!xe(t)) return null;
        const e = 0 === t.gen ? `${t.num}R` : `${t.num}R${t.gen}`;
        return this.#jn.get(e) ?? null;
      }
    }
    class Is {
      #Gn = null;
      onContinue = null;
      onError = null;
      constructor(t) {
        this.#Gn = t;
      }
      get promise() {
        return this.#Gn.capability.promise;
      }
      cancel(t = 0) {
        this.#Gn.cancel(null, t);
      }
      get separateAnnots() {
        const {
          separateAnnots: t
        } = this.#Gn.operatorList;
        if (!t) return !1;
        const {
          annotationCanvasMap: e
        } = this.#Gn;
        return t.form || t.canvas && e?.size > 0;
      }
    }
    class Rs {
      #Wn = null;
      static #qn = new WeakSet();
      constructor({
        callback: t,
        params: e,
        objs: i,
        commonObjs: s,
        annotationCanvasMap: n,
        operatorList: r,
        pageIndex: a,
        canvasFactory: o,
        filterFactory: l,
        useRequestAnimationFrame: h = !1,
        pdfBug: c = !1,
        pageColors: d = null,
        enableHWA: u = !1,
        operationsFilter: p = null
      }) {
        this.callback = t, this.params = e, this.objs = i, this.commonObjs = s, this.annotationCanvasMap = n, this.operatorListIdx = null, this.operatorList = r, this._pageIndex = a, this.canvasFactory = o, this.filterFactory = l, this._pdfBug = c, this.pageColors = d, this.running = !1, this.graphicsReadyCallback = null, this.graphicsReady = !1, this._useRequestAnimationFrame = !0 === h && "undefined" != typeof window, this.cancelled = !1, this.capability = Promise.withResolvers(), this.task = new Is(this), this._cancelBound = this.cancel.bind(this), this._continueBound = this._continue.bind(this), this._scheduleNextBound = this._scheduleNext.bind(this), this._nextBound = this._next.bind(this), this._canvas = e.canvas, this._canvasContext = e.canvas ? null : e.canvasContext, this._enableHWA = u, this._dependencyTracker = e.dependencyTracker, this._operationsFilter = p;
      }
      get completed() {
        return this.capability.promise.catch((function () {}));
      }
      initializeGraphics({
        transparency: t = !1,
        optionalContentConfig: e
      }) {
        if (this.cancelled) return;
        if (this._canvas) {
          if (Rs.#qn.has(this._canvas)) throw new Error("Cannot use the same canvas during multiple render() operations. Use different canvas or ensure previous operations were cancelled or completed.");
          Rs.#qn.add(this._canvas);
        }
        this._pdfBug && globalThis.StepperManager?.enabled && (this.stepper = globalThis.StepperManager.create(this._pageIndex), this.stepper.init(this.operatorList), this.stepper.nextBreakPoint = this.stepper.getNextBreakPoint());
        const {
            viewport: i,
            transform: s,
            background: n,
            dependencyTracker: r
          } = this.params,
          a = this._canvasContext || this._canvas.getContext("2d", {
            alpha: !1,
            willReadFrequently: !this._enableHWA
          });
        this.gfx = new Gi(a, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
          optionalContentConfig: e
        }, this.annotationCanvasMap, this.pageColors, r), this.gfx.beginDrawing({
          transform: s,
          viewport: i,
          transparency: t,
          background: n
        }), this.operatorListIdx = 0, this.graphicsReady = !0, this.graphicsReadyCallback?.();
      }
      cancel(t = null, e = 0) {
        this.running = !1, this.cancelled = !0, this.gfx?.endDrawing(), this.#Wn && (window.cancelAnimationFrame(this.#Wn), this.#Wn = null), Rs.#qn.delete(this._canvas), t ||= new St(`Rendering cancelled, page ${this._pageIndex + 1}`, e), this.callback(t), this.task.onError?.(t);
      }
      operatorListChanged() {
        this.graphicsReady ? (this.gfx.dependencyTracker?.growOperationsCount(this.operatorList.fnArray.length), this.stepper?.updateOperatorList(this.operatorList), this.running || this._continue()) : this.graphicsReadyCallback ||= this._continueBound;
      }
      _continue() {
        this.running = !0, this.cancelled || (this.task.onContinue ? this.task.onContinue(this._scheduleNextBound) : this._scheduleNext());
      }
      _scheduleNext() {
        this._useRequestAnimationFrame ? this.#Wn = window.requestAnimationFrame(() => {
          this.#Wn = null, this._nextBound().catch(this._cancelBound);
        }) : Promise.resolve().then(this._nextBound).catch(this._cancelBound);
      }
      async _next() {
        this.cancelled || (this.operatorListIdx = this.gfx.executeOperatorList(this.operatorList, this.operatorListIdx, this._continueBound, this.stepper, this._operationsFilter), this.operatorListIdx === this.operatorList.argsArray.length && (this.running = !1, this.operatorList.lastChunk && (this.gfx.endDrawing(), Rs.#qn.delete(this._canvas), this.callback())));
      }
    }
    const Ls = "5.4.296",
      Bs = "f56dc8601";