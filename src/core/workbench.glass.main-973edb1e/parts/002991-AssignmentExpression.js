jk_ = class {
        #e = !1;
        constructor(t, e, n, i = !1) {
          this._pageIndex = t, this._pageInfo = e, this._transport = n, this._stats = i ? new w0c() : null, this._pdfBug = i, this.commonObjs = n.commonObjs, this.objs = new ewc(), this._intentStates = new Map(), this.destroyed = !1, this.recordedBBoxes = null;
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
          offsetX: n = 0,
          offsetY: i = 0,
          dontFlip: r = !1
        } = {}) {
          return new OBs({
            viewBox: this.view,
            userUnit: this.userUnit,
            scale: t,
            rotation: e,
            offsetX: n,
            offsetY: i,
            dontFlip: r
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
          return nE(this, "isPureXfa", !!this._transport._htmlForXfa);
        }
        async getXfa() {
          return this._transport._htmlForXfa?.children[this._pageIndex] || null;
        }
        render({
          canvasContext: t,
          canvas: e = t.canvas,
          viewport: n,
          intent: i = "display",
          annotationMode: r = mXe.ENABLE,
          transform: s = null,
          background: o = null,
          optionalContentConfigPromise: a = null,
          annotationCanvasMap: l = null,
          pageColors: c = null,
          printAnnotationStorage: u = null,
          isEditing: d = !1,
          recordOperations: h = !1,
          operationsFilter: p = null
        }) {
          this._stats?.time("Overall");
          const f = this._transport.getRenderingIntent(i, r, u, d),
            {
              renderingIntent: g,
              cacheKey: _
            } = f;
          this.#e = !1, a ||= this._transport.getOptionalContentConfig(g);
          let b = this._intentStates.get(_);
          b || (b = Object.create(null), this._intentStates.set(_, b)), b.streamReaderCancelTimeout && (clearTimeout(b.streamReaderCancelTimeout), b.streamReaderCancelTimeout = null);
          const y = !!(g & xji);
          b.displayReadyCapability || (b.displayReadyCapability = Promise.withResolvers(), b.operatorList = {
            fnArray: [],
            argsArray: [],
            lastChunk: !1,
            separateAnnots: null
          }, this._stats?.time("Page Request"), this._pumpOperatorList(f));
          const S = !!(this._pdfBug && globalThis.StepperManager?.enabled),
            k = !this.recordedBBoxes && (h || S),
            w = A => {
              if (b.renderTasks.delete(T), k) {
                const P = T.gfx?.dependencyTracker.take();
                P && (T.stepper && T.stepper.setOperatorBBoxes(P, T.gfx.dependencyTracker.takeDebugMetadata()), h && (this.recordedBBoxes = P));
              }
              y && (this.#e = !0), this.#t(), A ? (T.capability.reject(A), this._abortOperatorList({
                intentState: b,
                reason: A instanceof Error ? A : new Error(A)
              })) : T.capability.resolve(), this._stats && (this._stats.timeEnd("Rendering"), this._stats.timeEnd("Overall"), globalThis.Stats?.enabled && globalThis.Stats.add(this.pageNumber, this._stats));
            },
            T = new Wk_({
              callback: w,
              params: {
                canvas: e,
                canvasContext: t,
                dependencyTracker: k ? new sk_(e, b.operatorList.length, S) : null,
                viewport: n,
                transform: s,
                background: o
              },
              objs: this.objs,
              commonObjs: this.commonObjs,
              annotationCanvasMap: l,
              operatorList: b.operatorList,
              pageIndex: this._pageIndex,
              canvasFactory: this._transport.canvasFactory,
              filterFactory: this._transport.filterFactory,
              useRequestAnimationFrame: !y,
              pdfBug: this._pdfBug,
              pageColors: c,
              enableHWA: this._transport.enableHWA,
              operationsFilter: p
            });
          (b.renderTasks ||= new Set()).add(T);
          const I = T.task;
          return Promise.all([b.displayReadyCapability.promise, a]).then(([A, P]) => {
            if (this.destroyed) w();else {
              if (this._stats?.time("Rendering"), !(P.renderingIntent & g)) throw new Error("Must use the same `intent`-argument when calling the `PDFPageProxy.render` and `PDFDocumentProxy.getOptionalContentConfig` methods.");
              T.initializeGraphics({
                transparency: A,
                optionalContentConfig: P
              }), T.operatorListChanged();
            }
          }).catch(w), I;
        }
        getOperatorList({
          intent: t = "display",
          annotationMode: e = mXe.ENABLE,
          printAnnotationStorage: n = null,
          isEditing: i = !1
        } = {}) {
          const r = this._transport.getRenderingIntent(t, e, n, i, !0);
          let s,
            o = this._intentStates.get(r.cacheKey);
          return o || (o = Object.create(null), this._intentStates.set(r.cacheKey, o)), o.opListReadCapability || (s = Object.create(null), s.operatorListChanged = function () {
            o.operatorList.lastChunk && (o.opListReadCapability.resolve(o.operatorList), o.renderTasks.delete(s));
          }, o.opListReadCapability = Promise.withResolvers(), (o.renderTasks ||= new Set()).add(s), o.operatorList = {
            fnArray: [],
            argsArray: [],
            lastChunk: !1,
            separateAnnots: null
          }, this._stats?.time("Page Request"), this._pumpOperatorList(r)), o.opListReadCapability.promise;
        }
        streamTextContent({
          includeMarkedContent: t = !1,
          disableNormalization: e = !1
        } = {}) {
          return this._transport.messageHandler.sendWithStream("GetTextContent", {
            pageIndex: this._pageIndex,
            includeMarkedContent: t === !0,
            disableNormalization: e === !0
          }, {
            highWaterMark: 100,
            size: n => n.items.length
          });
        }
        getTextContent(t = {}) {
          if (this._transport._htmlForXfa) return this.getXfa().then(n => NBs.textContent(n));
          const e = this.streamTextContent(t);
          return new Promise(function (n, i) {
            const r = e.getReader(),
              s = {
                items: [],
                styles: Object.create(null),
                lang: null
              };
            (function o() {
              r.read().then(function ({
                value: a,
                done: l
              }) {
                l ? n(s) : (s.lang ??= a.lang, Object.assign(s.styles, a.styles), s.items.push(...a.items), o());
              }, i);
            })();
          });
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
          }), !e.opListReadCapability) for (const n of e.renderTasks) t.push(n.completed), n.cancel();
          return this.objs.clear(), this.#e = !1, Promise.all(t);
        }
        cleanup(t = !1) {
          this.#e = !0;
          const e = this.#t();
          return t && e && (this._stats &&= new w0c()), e;
        }
        #t() {
          if (!this.#e || this.destroyed) return !1;
          for (const {
            renderTasks: t,
            operatorList: e
          } of this._intentStates.values()) if (t.size > 0 || !e.lastChunk) return !1;
          return this._intentStates.clear(), this.objs.clear(), this.#e = !1, !0;
        }
        _startRenderPage(t, e) {
          const n = this._intentStates.get(e);
          n && (this._stats?.timeEnd("Page Request"), n.displayReadyCapability?.resolve(t));
        }
        _renderPageChunk(t, e) {
          for (let n = 0, i = t.length; n < i; n++) e.operatorList.fnArray.push(t.fnArray[n]), e.operatorList.argsArray.push(t.argsArray[n]);
          e.operatorList.lastChunk = t.lastChunk, e.operatorList.separateAnnots = t.separateAnnots;
          for (const n of e.renderTasks) n.operatorListChanged();
          t.lastChunk && this.#t();
        }
        _pumpOperatorList({
          renderingIntent: t,
          cacheKey: e,
          annotationStorageSerializable: n,
          modifiedIds: i
        }) {
          const {
              map: r,
              transfer: s
            } = n,
            o = this._transport.messageHandler.sendWithStream("GetOperatorList", {
              pageIndex: this._pageIndex,
              intent: t,
              cacheKey: e,
              annotationStorage: r,
              modifiedIds: i
            }, s).getReader(),
            a = this._intentStates.get(e);
          a.streamReader = o;
          const l = () => {
            o.read().then(({
              value: c,
              done: u
            }) => {
              u ? a.streamReader = null : this._transport.destroyed || (this._renderPageChunk(c, a), l());
            }, c => {
              if (a.streamReader = null, !this._transport.destroyed) {
                if (a.operatorList) {
                  a.operatorList.lastChunk = !0;
                  for (const u of a.renderTasks) u.operatorListChanged();
                  this.#t();
                }
                if (a.displayReadyCapability) a.displayReadyCapability.reject(c);else {
                  if (!a.opListReadCapability) throw c;
                  a.opListReadCapability.reject(c);
                }
              }
            });
          };
          l();
        }
        _abortOperatorList({
          intentState: t,
          reason: e,
          force: n = !1
        }) {
          if (t.streamReader) {
            if (t.streamReaderCancelTimeout && (clearTimeout(t.streamReaderCancelTimeout), t.streamReaderCancelTimeout = null), !n) {
              if (t.renderTasks.size > 0) return;
              if (e instanceof Mji) {
                let i = 100;
                e.extraDelay > 0 && e.extraDelay < 1e3 && (i += e.extraDelay), t.streamReaderCancelTimeout = setTimeout(() => {
                  t.streamReaderCancelTimeout = null, this._abortOperatorList({
                    intentState: t,
                    reason: e,
                    force: !0
                  });
                }, i);
                return;
              }
            }
            if (t.streamReader.cancel(new fXe(e.message)).catch(() => {}), t.streamReader = null, !this._transport.destroyed) {
              for (const [i, r] of this._intentStates) if (r === t) {
                this._intentStates.delete(i);
                break;
              }
              this.cleanup();
            }
          }
        }
        get stats() {
          return this._stats;
        }
      }, jji = class iSe {
        #e = Promise.withResolvers();
        #t = null;
        #i = null;
        #n = null;
        static #r = 0;
        static #s = !1;
        static #o = new WeakMap();
        static {
          jce && (this.#s = !0, knn.workerSrc ||= "./pdf.worker.mjs"), this._isSameOrigin = (e, n) => {
            const i = URL.parse(e);
            if (!i?.origin || i.origin === "null") return !1;
            const r = new URL(n, i);
            return i.origin === r.origin;
          }, this._createCDNWrapper = e => {
            const n = `await import("${e}");`;
            return URL.createObjectURL(new Blob([n], {
              type: "text/javascript"
            }));
          }, this.fromPort = e => {
            if ((function (i) {
              console.log("Deprecated API usage: " + i);
            })("`PDFWorker.fromPort` - please use `PDFWorker.create` instead."), !e?.port) throw new Error("PDFWorker.fromPort - invalid method signature.");
            return this.create(e);
          };
        }
        constructor({
          name: e = null,
          port: n = null,
          verbosity: i = xXC()
        } = {}) {
          if (this.name = e, this.destroyed = !1, this.verbosity = i, n) {
            if (iSe.#o.has(n)) throw new Error("Cannot use more than one PDFWorker per port.");
            iSe.#o.set(n, this), this.#c(n);
          } else this.#l();
        }
        get promise() {
          return this.#e.promise;
        }
        #a() {
          this.#e.resolve(), this.#t.send("configure", {
            verbosity: this.verbosity
          });
        }
        get port() {
          return this.#i;
        }
        get messageHandler() {
          return this.#t;
        }
        #c(e) {
          this.#i = e, this.#t = new x9n("main", "worker", e), this.#t.on("ready", () => {}), this.#a();
        }
        #l() {
          if (iSe.#s || iSe.#d) {
            this.#h();
            return;
          }
          let {
            workerSrc: e
          } = iSe;
          try {
            iSe._isSameOrigin(window.location, e) || (e = iSe._createCDNWrapper(new URL(e, window.location).href));
            const n = new Worker(e, {
                type: "module"
              }),
              i = new x9n("main", "worker", n),
              r = () => {
                s.abort(), i.destroy(), n.terminate(), this.destroyed ? this.#e.reject(new Error("Worker was destroyed")) : this.#h();
              },
              s = new AbortController();
            n.addEventListener("error", () => {
              this.#n || r();
            }, {
              signal: s.signal
            }), i.on("test", a => {
              s.abort(), !this.destroyed && a ? (this.#t = i, this.#i = n, this.#n = n, this.#a()) : r();
            }), i.on("ready", a => {
              if (s.abort(), this.destroyed) r();else try {
                o();
              } catch {
                this.#h();
              }
            });
            const o = () => {
              const a = new Uint8Array();
              i.send("test", a, [a.buffer]);
            };
            o();
            return;
          } catch {
            bBs("The worker has been disabled.");
          }
          this.#h();
        }
        #h() {
          iSe.#s || (SC("Setting up fake worker."), iSe.#s = !0), iSe._setupFakeWorkerGlobal.then(e => {
            if (this.destroyed) {
              this.#e.reject(new Error("Worker was destroyed"));
              return;
            }
            const n = new XS_();
            this.#i = n;
            const i = "fake" + iSe.#r++,
              r = new x9n(i + "_worker", i, n);
            e.setup(r, n), this.#t = new x9n(i, i + "_worker", n), this.#a();
          }).catch(e => {
            this.#e.reject(new Error(`Setting up fake worker failed: "${e.message}".`));
          });
        }
        destroy() {
          this.destroyed = !0, this.#n?.terminate(), this.#n = null, iSe.#o.delete(this.#i), this.#i = null, this.#t?.destroy(), this.#t = null;
        }
        static create(e) {
          const n = this.#o.get(e?.port);
          if (n) {
            if (n._pendingDestroy) throw new Error("PDFWorker.create - the worker is being destroyed.\nPlease remember to await `PDFDocumentLoadingTask.destroy()`-calls.");
            return n;
          }
          return new iSe(e);
        }
        static get workerSrc() {
          if (knn.workerSrc) return knn.workerSrc;
          throw new Error('No "GlobalWorkerOptions.workerSrc" specified.');
        }
        static get #d() {
          try {
            return globalThis.pdfjsWorker?.WorkerMessageHandler || null;
          } catch {
            return null;
          }
        }
        static get _setupFakeWorkerGlobal() {
          return nE(this, "_setupFakeWorkerGlobal", (async () => this.#d ? this.#d : (await import(this.workerSrc)).WorkerMessageHandler)());
        }
      }, $k_ = class {
        #e = new Map();
        #t = new Map();
        #i = new Map();
        #n = new Map();
        #r = null;
        constructor(t, e, n, i, r, s) {
          this.messageHandler = t, this.loadingTask = e, this.commonObjs = new ewc(), this.fontLoader = new KS_({
            ownerDocument: i.ownerDocument,
            styleElement: i.styleElement
          }), this.loadingParams = i.loadingParams, this._params = i, this.canvasFactory = r.canvasFactory, this.filterFactory = r.filterFactory, this.cMapReaderFactory = r.cMapReaderFactory, this.standardFontDataFactory = r.standardFontDataFactory, this.wasmFactory = r.wasmFactory, this.destroyed = !1, this.destroyCapability = null, this._networkStream = n, this._fullReader = null, this._lastProgress = null, this.downloadInfoCapability = Promise.withResolvers(), this.enableHWA = s, this.setupMessageHandler();
        }
        #s(t, e = null) {
          const n = this.#e.get(t);
          if (n) return n;
          const i = this.messageHandler.sendWithPromise(t, e);
          return this.#e.set(t, i), i;
        }
        get annotationStorage() {
          return nE(this, "annotationStorage", new UBs());
        }
        getRenderingIntent(t, e = mXe.ENABLE, n = null, i = !1, r = !1) {
          let s = xBs,
            o = BBs;
          switch (t) {
            case "any":
              s = CS_;
              break;
            case "display":
              break;
            case "print":
              s = xji;
              break;
            default:
              SC(`getRenderingIntent - invalid intent: ${t}`);
          }
          const a = s & xji && n instanceof A0c ? n : this.annotationStorage;
          switch (e) {
            case mXe.DISABLE:
              s += IS_;
              break;
            case mXe.ENABLE:
              break;
            case mXe.ENABLE_FORMS:
              s += TS_;
              break;
            case mXe.ENABLE_STORAGE:
              s += ES_, o = a.serializable;
              break;
            default:
              SC(`getRenderingIntent - invalid annotationMode: ${e}`);
          }
          i && (s += xS_), r && (s += AS_);
          const {
            ids: l,
            hash: c
          } = a.modifiedIds;
          return {
            renderingIntent: s,
            cacheKey: [s, o.hash, c].join("_"),
            annotationStorageSerializable: o,
            modifiedIds: l
          };
        }
        destroy() {
          if (this.destroyCapability) return this.destroyCapability.promise;
          this.destroyed = !0, this.destroyCapability = Promise.withResolvers(), this.#r?.reject(new Error("Worker was destroyed during onPassword callback"));
          const t = [];
          for (const n of this.#t.values()) t.push(n._destroy());
          this.#t.clear(), this.#i.clear(), this.#n.clear(), this.hasOwnProperty("annotationStorage") && this.annotationStorage.resetModified();
          const e = this.messageHandler.sendWithPromise("Terminate", null);
          return t.push(e), Promise.all(t).then(() => {
            this.commonObjs.clear(), this.fontLoader.clear(), this.#e.clear(), this.filterFactory.destroy(), Uji.cleanup(), this._networkStream?.cancelAllRequests(new fXe("Worker was terminated.")), this.messageHandler?.destroy(), this.messageHandler = null, this.destroyCapability.resolve();
          }, this.destroyCapability.reject), this.destroyCapability.promise;
        }
        setupMessageHandler() {
          const {
            messageHandler: t,
            loadingTask: e
          } = this;
          t.on("GetReader", (n, i) => {
            FR(this._networkStream, "GetReader - no `IPDFStream` instance available."), this._fullReader = this._networkStream.getFullReader(), this._fullReader.onProgress = r => {
              this._lastProgress = {
                loaded: r.loaded,
                total: r.total
              };
            }, i.onPull = () => {
              this._fullReader.read().then(function ({
                value: r,
                done: s
              }) {
                s ? i.close() : (FR(r instanceof ArrayBuffer, "GetReader - expected an ArrayBuffer."), i.enqueue(new Uint8Array(r), 1, [r]));
              }).catch(r => {
                i.error(r);
              });
            }, i.onCancel = r => {
              this._fullReader.cancel(r), i.ready.catch(s => {
                if (!this.destroyed) throw s;
              });
            };
          }), t.on("ReaderHeadersReady", async n => {
            await this._fullReader.headersReady;
            const {
              isStreamingSupported: i,
              isRangeSupported: r,
              contentLength: s
            } = this._fullReader;
            return (!i || !r) && (this._lastProgress && e.onProgress?.(this._lastProgress), this._fullReader.onProgress = o => {
              e.onProgress?.({
                loaded: o.loaded,
                total: o.total
              });
            }), {
              isStreamingSupported: i,
              isRangeSupported: r,
              contentLength: s
            };
          }), t.on("GetRangeReader", (n, i) => {
            FR(this._networkStream, "GetRangeReader - no `IPDFStream` instance available.");
            const r = this._networkStream.getRangeReader(n.begin, n.end);
            r ? (i.onPull = () => {
              r.read().then(function ({
                value: s,
                done: o
              }) {
                o ? i.close() : (FR(s instanceof ArrayBuffer, "GetRangeReader - expected an ArrayBuffer."), i.enqueue(new Uint8Array(s), 1, [s]));
              }).catch(s => {
                i.error(s);
              });
            }, i.onCancel = s => {
              r.cancel(s), i.ready.catch(o => {
                if (!this.destroyed) throw o;
              });
            }) : i.close();
          }), t.on("GetDoc", ({
            pdfInfo: n
          }) => {
            this._numPages = n.numPages, this._htmlForXfa = n.htmlForXfa, delete n.htmlForXfa, e._capability.resolve(new Uk_(n, this));
          }), t.on("DocException", n => {
            e._capability.reject(l1e(n));
          }), t.on("PasswordRequest", n => {
            this.#r = Promise.withResolvers();
            try {
              if (!e.onPassword) throw l1e(n);
              const i = r => {
                r instanceof Error ? this.#r.reject(r) : this.#r.resolve({
                  password: r
                });
              };
              e.onPassword(i, n.code);
            } catch (i) {
              this.#r.reject(i);
            }
            return this.#r.promise;
          }), t.on("DataLoaded", n => {
            e.onProgress?.({
              loaded: n.length,
              total: n.length
            }), this.downloadInfoCapability.resolve(n);
          }), t.on("StartRenderPage", n => {
            this.destroyed || this.#t.get(n.pageIndex)._startRenderPage(n.transparency, n.cacheKey);
          }), t.on("commonobj", ([n, i, r]) => {
            if (this.destroyed || this.commonObjs.has(n)) return null;
            switch (i) {
              case "Font":
                if ("error" in r) {
                  const c = r.error;
                  SC(`Error during font loading: ${c}`), this.commonObjs.resolve(n, c);
                  break;
                }
                const s = new yk_(r),
                  o = this._params.pdfBug && globalThis.FontInspector?.enabled ? (c, u) => globalThis.FontInspector.fontAdded(c, u) : null,
                  a = new YS_(s, o, r.extra, r.charProcOperatorList);
                this.fontLoader.bind(a).catch(() => t.sendWithPromise("FontFallback", {
                  id: n
                })).finally(() => {
                  !a.fontExtraProperties && a.data && a.clearData(), this.commonObjs.resolve(n, a);
                });
                break;
              case "CopyLocalImage":
                const {
                  imageRef: l
                } = r;
                FR(l, "The imageRef must be defined.");
                for (const c of this.#t.values()) for (const [, u] of c.objs) if (u?.ref === l) return u.dataLen ? (this.commonObjs.resolve(n, structuredClone(u)), u.dataLen) : null;
                break;
              case "FontPath":
              case "Image":
              case "Pattern":
                this.commonObjs.resolve(n, r);
                break;
              default:
                throw new Error(`Got unknown common object type ${i}`);
            }
            return null;
          }), t.on("obj", ([n, i, r, s]) => {
            if (this.destroyed) return;
            const o = this.#t.get(i);
            if (!o.objs.has(n)) if (o._intentStates.size !== 0) switch (r) {
              case "Image":
              case "Pattern":
                o.objs.resolve(n, s);
                break;
              default:
                throw new Error(`Got unknown object type ${r}`);
            } else s?.bitmap?.close();
          }), t.on("DocProgress", n => {
            this.destroyed || e.onProgress?.({
              loaded: n.loaded,
              total: n.total
            });
          }), t.on("FetchBinaryData", async n => {
            if (this.destroyed) throw new Error("Worker was destroyed.");
            const i = this[n.type];
            if (!i) throw new Error(`${n.type} not initialized, see the \`useWorkerFetch\` parameter.`);
            return i.fetch(n);
          });
        }
        getData() {
          return this.messageHandler.sendWithPromise("GetData", null);
        }
        saveDocument() {
          this.annotationStorage.size <= 0 && SC("saveDocument called while `annotationStorage` is empty, please use the getData-method instead.");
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
            n = this.#i.get(e);
          if (n) return n;
          const i = this.messageHandler.sendWithPromise("GetPage", {
            pageIndex: e
          }).then(r => {
            if (this.destroyed) throw new Error("Transport destroyed");
            r.refStr && this.#n.set(r.refStr, t);
            const s = new jk_(e, r, this, this._params.pdfBug);
            return this.#t.set(e, s), s;
          });
          return this.#i.set(e, i), i;
        }
        getPageIndex(t) {
          return jBs(t) ? this.messageHandler.sendWithPromise("GetPageIndex", {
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
          return this.#s("GetFieldObjects");
        }
        hasJSActions() {
          return this.#s("HasJSActions");
        }
        getCalculationOrderIds() {
          return this.messageHandler.sendWithPromise("GetCalculationOrderIds", null);
        }
        getDestinations() {
          return this.messageHandler.sendWithPromise("GetDestinations", null);
        }
        getDestination(t) {
          return typeof t != "string" ? Promise.reject(new Error("Invalid destination request.")) : this.messageHandler.sendWithPromise("GetDestination", {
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
          return this.#s("GetDocJSActions");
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
          return this.#s("GetOptionalContentConfig").then(e => new wk_(e, t));
        }
        getPermissions() {
          return this.messageHandler.sendWithPromise("GetPermissions", null);
        }
        getMetadata() {
          const t = "GetMetadata",
            e = this.#e.get(t);
          if (e) return e;
          const n = this.messageHandler.sendWithPromise(t, null).then(i => ({
            info: i[0],
            metadata: i[1] ? new Sk_(i[1]) : null,
            contentDispositionFilename: this._fullReader?.filename ?? null,
            contentLength: this._fullReader?.contentLength ?? null
          }));
          return this.#e.set(t, n), n;
        }
        getMarkInfo() {
          return this.messageHandler.sendWithPromise("GetMarkInfo", null);
        }
        async startCleanup(t = !1) {
          if (!this.destroyed) {
            await this.messageHandler.sendWithPromise("Cleanup", null);
            for (const e of this.#t.values()) if (!e.cleanup()) throw new Error(`startCleanup: Page ${e.pageNumber} is currently rendering.`);
            this.commonObjs.clear(), t || this.fontLoader.clear(), this.#e.clear(), this.filterFactory.destroy(!0), Uji.cleanup();
          }
        }
        cachedPageNumber(t) {
          if (!jBs(t)) return null;
          const e = t.gen === 0 ? `${t.num}R` : `${t.num}R${t.gen}`;
          return this.#n.get(e) ?? null;
        }
      }, Hk_ = class {
        #e = null;
        onContinue = null;
        onError = null;
        constructor(t) {
          this.#e = t;
        }
        get promise() {
          return this.#e.capability.promise;
        }
        cancel(t = 0) {
          this.#e.cancel(null, t);
        }
        get separateAnnots() {
          const {
            separateAnnots: t
          } = this.#e.operatorList;
          if (!t) return !1;
          const {
            annotationCanvasMap: e
          } = this.#e;
          return t.form || t.canvas && e?.size > 0;
        }
      }, Wk_ = class zir {
        #e = null;
        static #t = new WeakSet();
        constructor({
          callback: e,
          params: n,
          objs: i,
          commonObjs: r,
          annotationCanvasMap: s,
          operatorList: o,
          pageIndex: a,
          canvasFactory: l,
          filterFactory: c,
          useRequestAnimationFrame: u = !1,
          pdfBug: d = !1,
          pageColors: h = null,
          enableHWA: p = !1,
          operationsFilter: f = null
        }) {
          this.callback = e, this.params = n, this.objs = i, this.commonObjs = r, this.annotationCanvasMap = s, this.operatorListIdx = null, this.operatorList = o, this._pageIndex = a, this.canvasFactory = l, this.filterFactory = c, this._pdfBug = d, this.pageColors = h, this.running = !1, this.graphicsReadyCallback = null, this.graphicsReady = !1, this._useRequestAnimationFrame = u === !0 && typeof window < "u", this.cancelled = !1, this.capability = Promise.withResolvers(), this.task = new Hk_(this), this._cancelBound = this.cancel.bind(this), this._continueBound = this._continue.bind(this), this._scheduleNextBound = this._scheduleNext.bind(this), this._nextBound = this._next.bind(this), this._canvas = n.canvas, this._canvasContext = n.canvas ? null : n.canvasContext, this._enableHWA = p, this._dependencyTracker = n.dependencyTracker, this._operationsFilter = f;
        }
        get completed() {
          return this.capability.promise.catch(function () {});
        }
        initializeGraphics({
          transparency: e = !1,
          optionalContentConfig: n
        }) {
          if (this.cancelled) return;
          if (this._canvas) {
            if (zir.#t.has(this._canvas)) throw new Error("Cannot use the same canvas during multiple render() operations. Use different canvas or ensure previous operations were cancelled or completed.");
            zir.#t.add(this._canvas);
          }
          this._pdfBug && globalThis.StepperManager?.enabled && (this.stepper = globalThis.StepperManager.create(this._pageIndex), this.stepper.init(this.operatorList), this.stepper.nextBreakPoint = this.stepper.getNextBreakPoint());
          const {
              viewport: i,
              transform: r,
              background: s,
              dependencyTracker: o
            } = this.params,
            a = this._canvasContext || this._canvas.getContext("2d", {
              alpha: !1,
              willReadFrequently: !this._enableHWA
            });
          this.gfx = new Bji(a, this.commonObjs, this.objs, this.canvasFactory, this.filterFactory, {
            optionalContentConfig: n
          }, this.annotationCanvasMap, this.pageColors, o), this.gfx.beginDrawing({
            transform: r,
            viewport: i,
            transparency: e,
            background: s
          }), this.operatorListIdx = 0, this.graphicsReady = !0, this.graphicsReadyCallback?.();
        }
        cancel(e = null, n = 0) {
          this.running = !1, this.cancelled = !0, this.gfx?.endDrawing(), this.#e && (window.cancelAnimationFrame(this.#e), this.#e = null), zir.#t.delete(this._canvas), e ||= new Mji(`Rendering cancelled, page ${this._pageIndex + 1}`, n), this.callback(e), this.task.onError?.(e);
        }
        operatorListChanged() {
          this.graphicsReady ? (this.gfx.dependencyTracker?.growOperationsCount(this.operatorList.fnArray.length), this.stepper?.updateOperatorList(this.operatorList), this.running || this._continue()) : this.graphicsReadyCallback ||= this._continueBound;
        }
        _continue() {
          this.running = !0, this.cancelled || (this.task.onContinue ? this.task.onContinue(this._scheduleNextBound) : this._scheduleNext());
        }
        _scheduleNext() {
          this._useRequestAnimationFrame ? this.#e = window.requestAnimationFrame(() => {
            this.#e = null, this._nextBound().catch(this._cancelBound);
          }) : Promise.resolve().then(this._nextBound).catch(this._cancelBound);
        }
        async _next() {
          this.cancelled || (this.operatorListIdx = this.gfx.executeOperatorList(this.operatorList, this.operatorListIdx, this._continueBound, this.stepper, this._operationsFilter), this.operatorListIdx === this.operatorList.argsArray.length && (this.running = !1, this.operatorList.lastChunk && (this.gfx.endDrawing(), zir.#t.delete(this._canvas), this.callback())));
        }
      }, twc = "5.4.296", nwc = "f56dc8601"