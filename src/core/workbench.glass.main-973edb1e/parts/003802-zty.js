zty = class extends at {
    constructor(t, e, n, i, r, s, o) {
      super(), this.productService = t, this.workspaceContextService = e, this.metricsService = n, this.notificationService = i, this.dialogService = r, this.cursorAuthenticationService = s, this.experimentService = o, this.shouldExit = !1, this.sessionId = xi(), this.globalIndexCounter = 0, this.changeIndexCounter = 0, this.eventIndexCounter = 0, this.telemetryModelIdCounter = 0, this.canWeTrackTelem = !1, this.nukeTimestamp = void 0, this.changeHistoryByRelativePath = {}, this.sessionEvents = [], this.monotonicallyIncreasingChangeCounter = 0, this.runningPayloadSizeInBytes = 0, this.lastPerformanceNowTimestamp = 0, this.telemProvider = void 0, this.appendRecords = [], this.totalAppendDurationInWindow = 0, this.oldestValidIndex = 0, this.didSeeFirstAppend = !1, this.isDisposed = !1, this.isFlushing = !1, this.modelsTooBig = new Set();
    }
    getSessionId() {
      return this.sessionId;
    }
    getChangeHistoryByRelativePath(t, e) {
      const n = this.changeHistoryByRelativePath[t];
      if (n === void 0) return;
      const i = n[e];
      if (i !== void 0) return i;
    }
    registerCppTelemProvider(t) {
      return this.telemProvider = t, On(() => {
        this.telemProvider === t && (this.telemProvider = void 0);
      });
    }
    dispose() {
      super.dispose(), this.isDisposed = !0, this.sessionEvents = [], this.changeHistoryByRelativePath = {};
    }
    get flushing() {
      return this.isFlushing;
    }
    debugLog(t, ...e) {}
    expireOldAppendRecords() {
      const t = performance.now();
      for (; this.oldestValidIndex < this.appendRecords.length;) {
        const e = this.appendRecords[this.oldestValidIndex];
        if (t - e.timestamp < Gty) break;
        this.totalAppendDurationInWindow -= e.duration, this.oldestValidIndex++;
      }
      this.oldestValidIndex > 100 && (this.appendRecords = this.appendRecords.slice(this.oldestValidIndex), this.oldestValidIndex = 0);
    }
    checkAndNukeIfAppendTooSlow() {
      if (this.expireOldAppendRecords(), this.appendRecords.length === this.oldestValidIndex) return !1;
      const t = this.appendRecords[this.appendRecords.length - 1];
      if (t && t.duration > s5x) return this.nukeAndExit("append-exceeded-max-ms"), !0;
      const e = this.experimentService.checkFeatureGate("cpp_telem_chunking", {
          disableExposureLog: !1
        }),
        n = Gty * o5x;
      if (e) {
        if (this.totalAppendDurationInWindow > n && (this.metricsService.increment({
          stat: "cppclient.telem.skippedNukeWithChunking"
        }), this.debugLog(`[Chunking] Skipped nuke: totalAppendTime=${this.totalAppendDurationInWindow.toFixed(1)}ms exceeds default threshold (${n}ms) but below chunking threshold (${qty}ms)`)), this.totalAppendDurationInWindow > qty) return this.nukeAndExit("total-append-time-exceeded"), !0;
      } else if (this.totalAppendDurationInWindow > n) return this.nukeAndExit("total-append-time-exceeded"), !0;
      return !1;
    }
    trackAppend(t, e) {
      this.appendRecords.push({
        duration: t,
        timestamp: performance.now()
      }), this.totalAppendDurationInWindow += t, this.expireOldAppendRecords(), this.metricsService.distribution({
        stat: "cppclient.telem.totalAppendTimeInWindow",
        value: this.totalAppendDurationInWindow,
        tags: {
          chunked: e ? "true" : "false"
        }
      });
    }
    async appendCppTelemWithRetry(t, e, n = 3) {
      if (this.experimentService.checkFeatureGate("cpp_telem_chunking", {
        disableExposureLog: !1
      })) {
        const r = t.changes?.length ?? 0,
          s = t.sessionEvents?.length ?? 0,
          o = t.startingModelValue?.length ?? 0,
          a = o + r * 150 + s * 500,
          l = K6x(a, e);
        let c, u, d;
        if (l) {
          const h = performance.now(),
            p = new Soi(t).toBinary(),
            f = Ar.wrap(p);
          c = performance.now() - h, u = f.byteLength, d = 1, this.debugLog(`[Chunking] Fast path: ${r} changes, ${s} events, startingModel=${o} chars, payload=${u} bytes, serialize=${c.toFixed(1)}ms`);
          const g = {
            requestId: jty(t),
            chunkIndex: 0,
            isLast: !0
          };
          for (let _ = 0; _ <= n; _++) try {
            await this.telemProvider?.appendCppTelemChunk(f, g);
            break;
          } catch (b) {
            if (_ < n) this.debugLog(`Fast path append failed on attempt ${_ + 1}, retrying...`), await new Promise(y => setTimeout(y, Math.pow(4, _) * 1e3));else throw this.debugLog(`Fast path append failed after ${n + 1} attempts`), b;
          }
        } else {
          const h = performance.now(),
            p = jty(t);
          this.debugLog(`[Chunking] Starting interleaved serialize+send: ${r} changes, ${s} events, startingModel=${o} chars`), d = 0, u = 0, c = 0;
          const f = J6x(t, {
            yieldCheckBytes: Bty
          });
          let g = performance.now(),
            _ = f.next(),
            b = performance.now() - g;
          for (; !_.done;) {
            const S = _.value;
            g = performance.now();
            const k = f.next(),
              w = performance.now() - g,
              T = k.done === !0;
            c += b, u += S.byteLength;
            const I = Ar.wrap(S),
              A = {
                requestId: p,
                chunkIndex: d,
                isLast: T
              };
            this.debugLog(`[Chunking] Chunk ${d + 1}${T ? " (last)" : ""}: ${I.byteLength} bytes, serialize=${b.toFixed(1)}ms`), this.metricsService.distribution({
              stat: "cppclient.telem.chunkSerializeDuration",
              value: b
            });
            for (let P = 0; P <= n; P++) try {
              const M = performance.now();
              await this.telemProvider?.appendCppTelemChunk(I, A);
              const N = performance.now() - M;
              N > 100 && this.debugLog(`appendCppTelemChunk RPC took ${N.toFixed(0)}ms for chunk ${d + 1}`);
              break;
            } catch (M) {
              if (P < n) this.debugLog(`Chunk ${d + 1} append failed on attempt ${P + 1}, retrying...`), await new Promise(N => setTimeout(N, Math.pow(4, P) * 1e3));else throw this.debugLog(`Chunk ${d + 1} append failed after ${n + 1} attempts`), M;
            }
            d++, _ = k, b = w;
          }
          const y = performance.now() - h;
          this.debugLog(`[Chunking] All ${d} chunk(s) sent in ${y.toFixed(1)}ms total (serialize=${c.toFixed(1)}ms, payload=${u} bytes)`);
        }
        this.metricsService.distribution({
          stat: "cppclient.telem.chunkCount",
          value: d
        }), this.metricsService.distribution({
          stat: "cppclient.telem.appendDuration",
          value: c,
          tags: {
            chunked: "true",
            fastPath: l ? "true" : "false"
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.payloadSizeBytes",
          value: u,
          tags: {
            chunked: "true",
            fastPath: l ? "true" : "false"
          }
        }), this.didSeeFirstAppend && this.trackAppend(c, !0), this.didSeeFirstAppend = !0;
      } else {
        const r = performance.now(),
          s = new Soi(t).toBinary(),
          o = Ar.wrap(s),
          a = performance.now() - r,
          l = t.changes?.length ?? 0,
          c = t.sessionEvents?.length ?? 0,
          u = t.startingModelValue?.length ?? 0;
        this.debugLog(`Appending telemetry (non-chunked): ${l} changes, ${c} events, startingModel=${u} bytes, payload=${o.byteLength} bytes, serialize=${a.toFixed(1)}ms`), this.metricsService.distribution({
          stat: "cppclient.telem.appendDuration",
          value: a
        }), this.metricsService.distribution({
          stat: "cppclient.telem.payloadSizeBytes",
          value: o.byteLength
        }), this.didSeeFirstAppend && this.trackAppend(a, !1), this.didSeeFirstAppend = !0;
        for (let d = 0; d <= n; d++) try {
          const h = performance.now();
          await this.telemProvider?.appendCppTelem(o);
          const p = performance.now() - h;
          p > 100 && this.debugLog(`appendCppTelem RPC took ${p.toFixed(0)}ms`);
          return;
        } catch (h) {
          if (d < n) this.debugLog(`Append failed on attempt ${d + 1}, retrying...`), await new Promise(p => setTimeout(p, Math.pow(4, d) * 1e3));else throw this.debugLog(`Append failed after ${n + 1} attempts`), h;
        }
      }
    }
    async redact(t) {
      if (!(t.length > yer)) return await this.telemProvider?.redact(t);
    }
    async flush(t) {
      if (this.isFlushing) {
        this.metricsService.increment({
          stat: "cppclient.telem.alreadyFlushing"
        });
        return;
      }
      if (this.isDisposed) return;
      const e = performance.now();
      this.lastPerformanceNowTimestamp = t;
      const n = this.runningPayloadSizeInBytes;
      try {
        this.isFlushing = !0;
        let i = 0;
        for (const r in this.changeHistoryByRelativePath) {
          if (this.isDisposed) return;
          for (const s in this.changeHistoryByRelativePath[r]) {
            if (this.isDisposed) return;
            const o = this.getChangeHistoryByRelativePath(r, s);
            if (o === void 0) continue;
            const {
              startingModelValue: a,
              startingModelVersion: l,
              changes: c,
              modelUuid: u,
              modelChangesMayBeOutOfOrder: d,
              uri: h
            } = o;
            if (!(c.length === 0 && this.sessionEvents.length === 0 && a === void 0)) try {
              i++;
              for (const g of c) g.performanceNowFlushTime = t, g.flushIndex = i;
              o.changes = [], o.startingModelValue = void 0;
              const p = this.sessionEvents;
              for (const g of p) g.performanceNowFlushTime = t, g.flushIndex = i;
              this.sessionEvents = [], this.runningPayloadSizeInBytes = 0, o.shouldBeCleanedUpAfterNextSend && this.clearModel({
                modelId: r,
                relativePath: s
              }), this.debugLog("Cpp Telem ID", this.getSessionId());
              let f = 0;
              for (; this.telemProvider === void 0 && (await new Promise(g => setTimeout(g, 1e3)), f++, !(f > 60)););
              if (this.debugLog("Appending cpp to exthost..."), await this.appendCppTelemWithRetry({
                sessionId: this.getSessionId(),
                modelUuid: u,
                startingModelValue: a,
                startingModelVersion: l,
                relativePath: s,
                timeOrigin: performance.timeOrigin,
                modelChangesMayBeOutOfOrder: d,
                clientVersion: this.productService.version,
                clientCommit: this.productService.commit,
                privacyModeStatus: this.getPrivacyModeStatus(),
                changes: c,
                sessionEvents: p,
                uri: h,
                events: []
              }, n), this.checkAndNukeIfAppendTooSlow()) return;
            } catch (p) {
              this.debugLog("Error appending cpp to exthost", p);
            }
          }
        }
        if (this.sessionEvents.length > 0) {
          i++;
          const r = this.sessionEvents;
          for (const s of r) s.performanceNowFlushTime = t, s.flushIndex = i;
          if (this.sessionEvents = [], this.runningPayloadSizeInBytes = 0, await this.appendCppTelemWithRetry({
            sessionId: this.getSessionId(),
            modelUuid: "",
            startingModelValue: void 0,
            startingModelVersion: void 0,
            relativePath: "",
            timeOrigin: performance.timeOrigin,
            modelChangesMayBeOutOfOrder: !1,
            clientVersion: this.productService.version,
            clientCommit: this.productService.commit,
            privacyModeStatus: this.getPrivacyModeStatus(),
            changes: [],
            sessionEvents: r,
            uri: "",
            events: []
          }, n), this.checkAndNukeIfAppendTooSlow()) return;
        }
      } finally {
        this.isFlushing = !1;
        const i = performance.now() - e;
        this.metricsService.distribution({
          stat: "cppclient.telem.flushDuration",
          value: i
        }), this.metricsService.increment({
          stat: "cppclient.telem.flushCount",
          tags: {
            clientVersion: this.productService.version
          }
        });
      }
    }
    getPrivacyModeStatus() {
      const t = this.cursorAuthenticationService.privacyMode();
      return t === !0 ? koi.PRIVACY_ENABLED : t === !1 ? koi.EXPLICIT_NO_PRIVACY : koi.UNSPECIFIED;
    }
    clearModelContents({
      modelId: t,
      relativePath: e
    }) {
      const n = this.getChangeHistoryByRelativePath(t, e);
      n !== void 0 && (n.startingModelValue = void 0);
    }
    clearModel({
      modelId: t,
      relativePath: e
    }) {
      const n = this.changeHistoryByRelativePath[t];
      n !== void 0 && (delete n[e], Object.keys(n).length === 0 && delete this.changeHistoryByRelativePath[t]);
    }
    totalChangesOrSessionEventsEarlyExitIfTooBig(t) {
      let e = 0;
      for (const n in this.changeHistoryByRelativePath) for (const i in this.changeHistoryByRelativePath[n]) {
        const r = this.getChangeHistoryByRelativePath(n, i);
        if (r !== void 0 && (e += r.changes.length, e > t)) return e;
      }
      return e += this.sessionEvents.length, e;
    }
    processFinalModelHash({
      hash: t,
      relativePath: e,
      modelId: n,
      modelVersion: i,
      performanceNowTimestamp: r,
      modelIsAttachedToEditor: s
    }) {
      const o = this.getChangeHistoryByRelativePath(n, e);
      o !== void 0 && (this.globalIndexCounter++, this.changeIndexCounter++, o.changes.push({
        text: "",
        range: {
          startColumn: 1,
          startLineNumber: 1,
          endColumn: 1,
          endLineNumber: 1
        },
        finalModelHash: t,
        modelIsAttachedToEditor: s,
        modelVersionImmediatelyAfterThisChange: i,
        performanceNowTimestamp: r,
        modelIsAttachedToTheActiveEditor: !1,
        modelVersionAtMetadataRetrievalTime: i,
        cursorSelections: [],
        globalIndexV2: this.globalIndexCounter,
        changeIndex: this.changeIndexCounter
      }), o.shouldBeCleanedUpAfterNextSend = !0);
    }
    ensureModelExistsHelper({
      modelId: t,
      relativePath: e,
      model: n,
      onlyIfSmallEnough: i
    }) {
      let r = (() => {
        const s = this.changeHistoryByRelativePath[t];
        if (s !== void 0) return s;
        {
          const o = {};
          return this.changeHistoryByRelativePath[t] = o, o;
        }
      })();
      if (r[e] === void 0) {
        const s = Vty(n);
        if (i && s) {
          this.modelsTooBig.add(t);
          return;
        }
        r[e] = {
          startingModelValue: s || Kty(n) ? void 0 : n.getValue(),
          startingModelVersion: n.getVersionId(),
          changes: [],
          modelUuid: xi(),
          shouldBeCleanedUpAfterNextSend: !1,
          totalChangeEventsCounterMonotonicallyIncreasing: 0,
          modelChangesMayBeOutOfOrder: !1,
          consistencyCounter: void 0,
          uri: n.uri.toString()
        };
      }
    }
    ensureModelExists({
      modelId: t,
      relativePath: e,
      model: n
    }) {
      return this.ensureModelExistsHelper({
        modelId: t,
        relativePath: e,
        model: n,
        onlyIfSmallEnough: !1
      });
    }
    ensureModelExistsUnlessTooBig({
      modelId: t,
      relativePath: e,
      model: n
    }) {
      return this.ensureModelExistsHelper({
        modelId: t,
        relativePath: e,
        model: n,
        onlyIfSmallEnough: !0
      });
    }
    createPointInTimeModel({
      performanceNow: t,
      relativePath: e,
      text: n,
      uri: i
    }) {
      if (n.length > yer) return;
      this.changeIndexCounter++, this.globalIndexCounter++, this.telemetryModelIdCounter++;
      const r = `$telemetry${this.telemetryModelIdCounter}`,
        s = xi();
      return this.changeHistoryByRelativePath[r] = {
        [e]: {
          startingModelValue: n,
          startingModelVersion: 1,
          changes: [{
            text: "",
            range: {
              startColumn: 1,
              startLineNumber: 1,
              endColumn: 1,
              endLineNumber: 1
            },
            finalModelHash: k9c(n, 0),
            modelIsAttachedToEditor: !1,
            modelVersionImmediatelyAfterThisChange: 1,
            performanceNowTimestamp: t,
            modelIsAttachedToTheActiveEditor: !1,
            modelVersionAtMetadataRetrievalTime: 1,
            cursorSelections: [],
            globalIndexV2: this.globalIndexCounter,
            changeIndex: this.changeIndexCounter
          }],
          modelUuid: s,
          shouldBeCleanedUpAfterNextSend: !0,
          totalChangeEventsCounterMonotonicallyIncreasing: 0,
          consistencyCounter: void 0,
          modelChangesMayBeOutOfOrder: !1,
          uri: i
        }
      }, {
        modelId: r,
        modelUuid: s,
        modelVersion: 1,
        relativePath: e
      };
    }
    notifyOnDevModelStoppedTracking(t, e) {}
    nukeAndExit(t) {
      const e = this.experimentService.checkFeatureGate("cpp_telem_chunking", {
        disableExposureLog: !1
      }) ? "true" : "false";
      try {
        let n = 0,
          i = 0;
        for (const r in this.changeHistoryByRelativePath) for (const s in this.changeHistoryByRelativePath[r]) {
          const o = this.getChangeHistoryByRelativePath(r, s);
          o && o.changes.length > 0 && (n += o.changes.length, i++);
        }
        this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedChanges",
          value: n,
          tags: {
            from: t,
            chunking: e
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedSessionEvents",
          value: this.sessionEvents.length,
          tags: {
            from: t,
            chunking: e
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedPayloadBytes",
          value: this.runningPayloadSizeInBytes,
          tags: {
            from: t,
            chunking: e
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedModels",
          value: i,
          tags: {
            from: t,
            chunking: e
          }
        }), this.nukeTimestamp = performance.now();
      } catch (n) {
        this.debugLog("Error emitting nuke metrics", n);
      }
      this.shouldExit = !0, this.canWeTrackTelem = !1;
      for (const n in this.changeHistoryByRelativePath) delete this.changeHistoryByRelativePath[n];
      this.sessionEvents = [], this.appendRecords = [], this.totalAppendDurationInWindow = 0, this.oldestValidIndex = 0, this.metricsService.increment({
        stat: "cppclient.telem.somethingBadFlushedEverythingForever",
        tags: {
          from: t,
          chunking: e,
          clientVersion: this.productService.version
        }
      });
    }
    async processModelChange({
      changeEvent: t,
      model: e,
      modelIsAttachedToEditor: n,
      modelVersionAtMetadataRetrievalTime: i,
      relativePath: r,
      modelIsAttachedToTheActiveEditor: s,
      modelId: o,
      consistencyCounter: a,
      cursorSelections: l,
      performanceNowTimestamp: c
    }) {
      if (t.changes.length === 0) return "ok";
      const u = this.totalChangesOrSessionEventsEarlyExitIfTooBig(kio);
      if (u > kio) return this.nukeAndExit("processModelChange-toomanychangessincelastflush"), "updatedSettings";
      if (t.changes.some(f => f.text.length > n5x)) return "stopTrackingModelForLargeChange";
      this.ensureModelExistsUnlessTooBig({
        modelId: o,
        model: e,
        relativePath: r
      });
      const d = this.getChangeHistoryByRelativePath(o, r);
      if (d === void 0) return "stopTrackingModelForLargeModel";
      d.consistencyCounter === void 0 || d.consistencyCounter + 1 !== a && (d.modelChangesMayBeOutOfOrder = !0), d.consistencyCounter = a;
      const h = [...t.changes].sort((f, g) => f.range.startLineNumber === g.range.startLineNumber ? g.range.startColumn - f.range.startColumn : g.range.startLineNumber - f.range.startLineNumber);
      for (const f of h) {
        this.globalIndexCounter++, this.changeIndexCounter++;
        const g = {
          text: f.text,
          performanceNowTimestamp: c,
          range: f.range,
          modelIsAttachedToEditor: n,
          modelVersionAtMetadataRetrievalTime: i,
          modelIsAttachedToTheActiveEditor: s,
          cursorSelections: l,
          globalIndexV2: this.globalIndexCounter,
          changeIndex: this.changeIndexCounter
        };
        d.changes.push(g), this.runningPayloadSizeInBytes += JSON.stringify(g).length;
      }
      d.totalChangeEventsCounterMonotonicallyIncreasing++, this.monotonicallyIncreasingChangeCounter++;
      const p = d.changes.at(d.changes.length - 1);
      return p !== void 0 && (p.isRedoing = t.isRedoing, p.isUndoing = t.isUndoing, p.modelVersionImmediatelyAfterThisChange = t.versionId, d.totalChangeEventsCounterMonotonicallyIncreasing % 500 === 0 && (p.finalModelHash = k9c(e.getValue(), 0))), (this.monotonicallyIncreasingChangeCounter % 200 === 0 || u + t.changes.length > Hty || this.lastPerformanceNowTimestamp + Wty < c || this.runningPayloadSizeInBytes > $ty) && (await this.flush(c)), "ok";
    }
    async processCppTelemEvent(t, e, n) {
      try {
        const i = this.totalChangesOrSessionEventsEarlyExitIfTooBig(kio);
        if (i > kio) return this.nukeAndExit("processCppTelemEvent-toomanychangessincelastflush"), "updatedSettings";
        let r;
        switch (t.case) {
          case "beforeAiEdit":
          case "acceptCpp":
          case "rejectCpp":
          case "acceptCppPartial":
          case "suggestCpp":
          case "cppTrigger":
          case "finishedCppGeneration":
          case "debouncedCursorPosition":
          case "editorChanged":
          case "linterError":
          case "quickActionsChange":
          case "quickActionFired":
          case "cmdKEvent":
          case "scrollEvent":
          case "rejectCursorPredictionEvent":
          case "acceptCursorPredictionEvent":
          case "suggestCursorPredictionEvent":
          case "bugBotLinterEvent":
          case "lspSuggestionEvent":
          case "manualTrigger":
            {
              const s = t.model.id;
              if (!idu.includes(t.model.uri.scheme)) return "ok";
              const o = this.workspaceContextService.asRelativePath(t.model.uri);
              this.ensureModelExists({
                model: t.model,
                modelId: s,
                relativePath: o
              });
              const a = this.getChangeHistoryByRelativePath(s, o);
              if (a === void 0) return "ok";
              const l = {
                modelUuid: a.modelUuid,
                modelVersion: t.modelVersion,
                relativePath: o,
                modelId: s
              };
              switch (t.case) {
                case "beforeAiEdit":
                  {
                    r = {
                      case: "beforeAiEditEvent",
                      value: {
                        model: {
                          case: "pointInTimeModel",
                          value: l
                        },
                        toolCallId: t.toolCallId,
                        requestId: t.requestId,
                        toolName: t.toolName
                      }
                    };
                    break;
                  }
                case "acceptCpp":
                  {
                    r = {
                      case: "acceptEvent",
                      value: {
                        cppSuggestion: t.currentlyShownCppSuggestion,
                        pointInTimeModel: l
                      }
                    }, this.metricsService.increment({
                      stat: "cppclient.telem.accepted"
                    });
                    break;
                  }
                case "rejectCpp":
                  {
                    r = {
                      case: "rejectEvent",
                      value: {
                        cppSuggestion: t.currentlyShownCppSuggestion,
                        pointInTimeModel: l
                      }
                    }, this.metricsService.increment({
                      stat: "cppclient.telem.rejected"
                    });
                    break;
                  }
                case "acceptCppPartial":
                  {
                    r = {
                      case: "partialAcceptEvent",
                      value: {
                        cppSuggestion: t.currentlyShownCppSuggestion,
                        edit: {
                          text: t.edit.text ?? "",
                          range: t.edit.range
                        },
                        pointInTimeModel: l
                      }
                    };
                    break;
                  }
                case "suggestCpp":
                  {
                    r = {
                      case: "suggestEvent",
                      value: {
                        cppSuggestion: t.currentlyShownCppSuggestion,
                        pointInTimeModel: l,
                        recoverableCppData: t.recoverableData
                      }
                    };
                    break;
                  }
                case "finishedCppGeneration":
                  {
                    r = {
                      case: "finishedCppGenerationEvent",
                      value: {
                        pointInTimeModel: l,
                        recoverableCppData: t.recoverableData
                      }
                    };
                    break;
                  }
                case "cppTrigger":
                  {
                    let c;
                    switch (t.source) {
                      case YI.Unknown:
                        c = $Ae.UNSPECIFIED;
                        break;
                      case YI.LineChange:
                        c = $Ae.LINE_CHANGE;
                        break;
                      case YI.Typing:
                        c = $Ae.TYPING;
                        break;
                      case YI.OptionHold:
                        c = $Ae.OPTION_HOLD;
                        break;
                      case YI.LinterErrors:
                        c = $Ae.LINTER_ERRORS;
                        break;
                      case YI.ParameterHints:
                        c = $Ae.PARAMETER_HINTS;
                        break;
                      case YI.CursorPrediction:
                        c = $Ae.CURSOR_PREDICTION;
                        break;
                      case YI.ManualTrigger:
                        c = $Ae.MANUAL_TRIGGER;
                        break;
                      case YI.EditorChange:
                        c = $Ae.EDITOR_CHANGE;
                        break;
                      case YI.LspSuggestions:
                        c = $Ae.LSP_SUGGESTIONS;
                        break;
                    }
                    r = {
                      case: "cppTriggerEvent",
                      value: {
                        generationUuid: t.generationUUID,
                        modelVersion: t.modelVersion,
                        cursorPosition: t.cursorPosition,
                        pointInTimeModel: l,
                        source: c
                      }
                    };
                    break;
                  }
                case "debouncedCursorPosition":
                  {
                    r = {
                      case: "debouncedCursorMovementEvent",
                      value: {
                        cursorPosition: {
                          lineNumberOneIndexed: t.position.lineNumber,
                          columnOneIndexed: t.position.column
                        },
                        pointInTimeModel: l
                      }
                    };
                    break;
                  }
                case "editorChanged":
                  {
                    r = {
                      case: "editorChangedEvent",
                      value: {
                        pointInTimeModel: l,
                        cursorPosition: t.position ? {
                          lineNumberOneIndexed: t.position.lineNumber,
                          columnOneIndexed: t.position.column
                        } : void 0,
                        visibleRanges: t.visibleRanges,
                        editorId: t.editorId
                      }
                    };
                    break;
                  }
                case "manualTrigger":
                  {
                    r = {
                      case: "manualTriggerEvent",
                      value: {
                        lineNumberOneIndexed: t.lineNumberOneIndexed,
                        columnNumberOneIndexed: t.columnNumberOneIndexed,
                        pointInTimeModel: l
                      }
                    }, this.metricsService.increment({
                      stat: "cppclient.telem.manualTriggered"
                    });
                    break;
                  }
                case "linterError":
                  {
                    r = {
                      case: "linterErrorEvent",
                      value: {
                        addedErrors: [],
                        removedErrors: [],
                        errors: t.errors,
                        pointInTimeModel: l
                      }
                    };
                    break;
                  }
                case "quickActionsChange":
                  {
                    r = {
                      case: "quickActionEvent",
                      value: {
                        actions: t.actions,
                        added: [],
                        removed: [],
                        pointInTimeModel: l
                      }
                    };
                    break;
                  }
                case "quickActionFired":
                  {
                    "command" in t ? r = {
                      case: "quickActionFireEvent",
                      value: {
                        pointInTimeModel: l,
                        actionIdentifier: {
                          case: "quickActionCommand",
                          value: t.command
                        }
                      }
                    } : r = {
                      case: "quickActionFireEvent",
                      value: {
                        pointInTimeModel: l,
                        actionIdentifier: {
                          case: "quickActionEvent",
                          value: t.action
                        }
                      }
                    };
                    break;
                  }
                case "cmdKEvent":
                  {
                    r = {
                      case: "cmdKEvent",
                      value: {
                        pointInTimeModel: l,
                        ...t.event
                      }
                    };
                    break;
                  }
                case "scrollEvent":
                  {
                    r = {
                      case: "scrollEvent",
                      value: {
                        pointInTimeModel: l,
                        visibleRanges: t.visibleRanges,
                        editorId: t.editorId
                      }
                    };
                    break;
                  }
                case "acceptCursorPredictionEvent":
                case "rejectCursorPredictionEvent":
                case "suggestCursorPredictionEvent":
                  {
                    r = {
                      case: t.case,
                      value: {
                        pointInTimeModel: l,
                        cursorPrediction: {
                          requestId: t.prediction.requestId,
                          predictionId: t.prediction.monotonicallyIncreasingPredictionId,
                          lineNumber: t.prediction.lineNumber,
                          source: t.prediction.source,
                          bindingId: t.prediction.bindingId
                        }
                      }
                    };
                    break;
                  }
                case "bugBotLinterEvent":
                  {
                    r = {
                      case: "bugBotLinterEvent",
                      value: {
                        requestId: t.requestId,
                        eventType: t.eventType,
                        pointInTimeModel: l
                      }
                    };
                    break;
                  }
                case "lspSuggestionEvent":
                  {
                    r = {
                      case: "lspSuggestionEvent",
                      value: {
                        requestId: t.requestId,
                        suggestions: t.suggestions,
                        editorId: t.editorId,
                        pointInTimeModel: l
                      }
                    };
                    break;
                  }
                default:
                  {
                    const c = t;
                    throw new Error(`Unhandled case: ${c}`);
                  }
              }
              break;
            }
          case "tabClose":
            {
              const s = this.workspaceContextService.asRelativePath(t.model.uri),
                o = t.model.id;
              r = {
                case: "tabCloseEvent",
                value: {
                  pointInTimeModel: {
                    modelUuid: this.getChangeHistoryByRelativePath(o, s)?.modelUuid,
                    modelVersion: t.modelVersion,
                    relativePath: s,
                    modelId: o
                  }
                }
              };
              break;
            }
          case "modelOpened":
            {
              const s = this.workspaceContextService.asRelativePath(t.model.uri),
                o = t.model.id;
              r = {
                case: "modelOpenedEvent",
                value: {
                  maybeDefinedPointInTimeModel: {
                    modelUuid: this.getChangeHistoryByRelativePath(o, s)?.modelUuid,
                    modelVersion: t.modelVersion,
                    relativePath: s,
                    modelId: o
                  }
                }
              };
              break;
            }
          case "modelAdded":
            {
              const s = this.workspaceContextService.asRelativePath(t.model.uri),
                o = t.model.id;
              r = {
                case: "modelAddedEvent",
                value: {
                  pointInTimeModel: {
                    modelUuid: this.getChangeHistoryByRelativePath(o, s)?.modelUuid,
                    modelVersion: t.modelVersion,
                    relativePath: s,
                    modelId: o
                  },
                  fullUri: t.model.uri.toString(),
                  uriScheme: t.model.uri.scheme,
                  modelId: t.model.id,
                  isTooLargeForSyncing: t.model.isTooLargeForSyncing(),
                  isTooLargeForTokenization: t.model.isTooLargeForTokenization(),
                  isTooLargeForHeapOperation: t.model.isTooLargeForHeapOperation()
                }
              };
              break;
            }
          case "stoppedTrackingModelWhenModelTooLarge":
            {
              const s = t.model.id,
                o = this.workspaceContextService.asRelativePath(t.model.uri),
                a = this.getChangeHistoryByRelativePath(s, o);
              let l;
              a !== void 0 ? l = a.modelUuid : l = xi(), this.clearModelContents({
                modelId: s,
                relativePath: o
              }), r = {
                case: "stoppedTrackingModelEvent",
                value: {
                  modelUuid: l,
                  relativePath: o,
                  reason: DEr.FILE_TOO_BIG
                }
              };
              break;
            }
          case "stoppedTrackingModelWhenChangeTooLarge":
            {
              const s = t.model.id,
                o = this.workspaceContextService.asRelativePath(t.model.uri),
                a = this.getChangeHistoryByRelativePath(s, o);
              let l;
              a !== void 0 ? l = a.modelUuid : l = xi(), this.clearModel({
                modelId: s,
                relativePath: o
              }), r = {
                case: "stoppedTrackingModelEvent",
                value: {
                  modelUuid: l,
                  relativePath: o,
                  reason: DEr.CHANGE_TOO_BIG
                }
              };
              break;
            }
          case "clipboardChange":
            {
              r = {
                case: "copyEvent",
                value: {
                  clipboardContents: t.text
                }
              };
              break;
            }
          case "chatEvent":
            {
              r = {
                case: "chatEvent",
                value: t.event
              };
              break;
            }
          case "aiEvent":
            {
              r = {
                case: "aiEvent",
                value: {
                  requestId: t.requestId,
                  requestType: t.startOrEnd,
                  source: t.source
                }
              };
              break;
            }
          case "cmdKEndEvent":
            {
              r = {
                case: "cmdKEvent",
                value: {
                  requestId: t.requestId,
                  eventType: {
                    case: "endOfGeneration",
                    value: {}
                  }
                }
              };
              break;
            }
          case "editorClose":
            {
              r = {
                case: "editorCloseEvent",
                value: {
                  editorId: t.editorId
                }
              };
              break;
            }
          case "bugBotEvent":
            {
              r = {
                case: "bugBotEvent",
                value: t.event
              };
              break;
            }
          case "toolCallEvent":
            {
              r = {
                case: "toolCallEvent",
                value: {
                  toolCallId: t.toolCallId,
                  requestId: t.requestId,
                  toolName: t.toolName
                }
              };
              break;
            }
          case "searchEvent":
            {
              r = {
                case: "searchEvent",
                value: {
                  query: t.query,
                  resultCount: t.resultCount,
                  fileCount: t.fileCount,
                  isRegex: t.isRegex,
                  isCaseSensitive: t.isCaseSensitive,
                  isWholeWord: t.isWholeWord,
                  filesToInclude: t.filesToInclude,
                  filesToExclude: t.filesToExclude,
                  durationMs: t.durationMs,
                  results: t.results.map(s => ({
                    filePath: s.filePath,
                    matchCount: s.matchCount,
                    matches: s.matches.map(o => ({
                      lineNumber: o.lineNumber,
                      column: o.column,
                      matchText: o.matchText
                    }))
                  }))
                }
              };
              break;
            }
          case "beforeAiEditNoModel":
            {
              r = {
                case: "beforeAiEditEvent",
                value: {
                  model: {
                    case: "relativeWorkspacePath",
                    value: t.relativePath
                  },
                  toolCallId: t.toolCallId,
                  requestId: t.requestId,
                  toolName: t.toolName
                }
              };
              break;
            }
          case "anythingQuickAccessSelectionEvent":
            {
              const s = await Promise.all(t.items.map(async o => {
                if (o.type === "separator") return {
                  item: {
                    case: "separator",
                    value: o.separatorLabel
                  }
                };
                if (o.type === "section") return {
                  item: {
                    case: "section",
                    value: o.sectionHeader
                  }
                };
                const a = {
                  item: {
                    case: "resource",
                    value: {
                      uri: o.resource.toString(),
                      range: o.range
                    }
                  }
                };
                let l;
                try {
                  l = o.textModelPromise !== void 0 ? await a5x(o.textModelPromise, 100) : void 0;
                } catch {
                  return a;
                }
                if (l === void 0) return a;
                const c = l.object.textEditorModel;
                this.ensureModelExists({
                  model: c,
                  modelId: c.id,
                  relativePath: this.workspaceContextService.asRelativePath(c.uri)
                });
                const u = this.workspaceContextService.asRelativePath(c.uri),
                  d = this.getChangeHistoryByRelativePath(c.id, u);
                if (d === void 0) return a;
                const h = {
                  modelUuid: d.modelUuid,
                  modelVersion: c.getVersionId(),
                  relativePath: u,
                  modelId: c.id
                };
                return {
                  item: {
                    case: "resource",
                    value: {
                      uri: o.resource.toString(),
                      range: o.range,
                      pointInTimeModel: h
                    }
                  }
                };
              }));
              r = {
                case: "anythingQuickAccessSelectionEvent",
                value: {
                  query: t.query,
                  items: s,
                  selectedIndices: t.selectedIndices
                }
              };
              break;
            }
          case "ntpEvent":
            {
              r = {
                case: "ntpEvent",
                value: t.event
              };
              break;
            }
          case "repoEvent":
            {
              r = {
                case: "repoEvent",
                value: t.event
              };
              break;
            }
          case "terminalEvent":
            {
              r = {
                case: "terminalEvent",
                value: {
                  uri: t.uri,
                  event: t.event
                }
              };
              break;
            }
          case "worktreeEvent":
            {
              r = {
                case: "worktreeEvent",
                value: t.event
              };
              break;
            }
          case "reviewChangesOpenedEvent":
            {
              r = {
                case: "reviewChangesOpenedEvent",
                value: t.event
              };
              break;
            }
          case "browserEvent":
            {
              r = {
                case: "browserEvent",
                value: {
                  viewId: t.viewId,
                  event: t.event
                }
              };
              break;
            }
          default:
            {
              const s = t;
              throw new Error(`Unhandled case: ${s}`);
            }
        }
        if (r) {
          this.globalIndexCounter++, this.eventIndexCounter++;
          const s = {
              event: r,
              performanceNowTimestamp: e,
              performanceTimeOrigin: performance.timeOrigin,
              globalIndexV2: this.globalIndexCounter,
              eventIndex: this.eventIndexCounter
            },
            o = JSON.stringify(s).length;
          if (o > t5x) return this.metricsService.increment({
            stat: "cppclient.telem.droppedPayload"
          }), "ok";
          this.sessionEvents.push(s), this.monotonicallyIncreasingChangeCounter++, this.runningPayloadSizeInBytes += o;
        }
        return (this.monotonicallyIncreasingChangeCounter % 200 === 0 || i + 1 > Hty || this.lastPerformanceNowTimestamp + Wty < e || this.runningPayloadSizeInBytes > $ty) && (await this.flush(e)), "ok";
      } finally {
        n.dispose();
      }
    }
  }