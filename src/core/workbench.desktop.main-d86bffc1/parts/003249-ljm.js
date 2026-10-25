ljm = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.productService = e, this.workspaceContextService = t, this.metricsService = n, this.notificationService = i, this.dialogService = r, this.cursorAuthenticationService = s, this.experimentService = o, this.shouldExit = !1, this.sessionId = zn(), this.globalIndexCounter = 0, this.changeIndexCounter = 0, this.eventIndexCounter = 0, this.telemetryModelIdCounter = 0, this.canWeTrackTelem = !1, this.nukeTimestamp = void 0, this.changeHistoryByRelativePath = {}, this.sessionEvents = [], this.monotonicallyIncreasingChangeCounter = 0, this.runningPayloadSizeInBytes = 0, this.lastPerformanceNowTimestamp = 0, this.telemProvider = void 0, this.appendRecords = [], this.totalAppendDurationInWindow = 0, this.oldestValidIndex = 0, this.didSeeFirstAppend = !1, this.isDisposed = !1, this.isFlushing = !1, this.modelsTooBig = new Set();
    }
    getSessionId() {
      return this.sessionId;
    }
    getChangeHistoryByRelativePath(e, t) {
      const n = this.changeHistoryByRelativePath[e];
      if (n === void 0) return;
      const i = n[t];
      if (i !== void 0) return i;
    }
    registerCppTelemProvider(e) {
      return this.telemProvider = e, en(() => {
        this.telemProvider === e && (this.telemProvider = void 0);
      });
    }
    dispose() {
      super.dispose(), this.isDisposed = !0, this.sessionEvents = [], this.changeHistoryByRelativePath = {};
    }
    get flushing() {
      return this.isFlushing;
    }
    debugLog(e, ...t) {}
    expireOldAppendRecords() {
      const e = performance.now();
      for (; this.oldestValidIndex < this.appendRecords.length;) {
        const t = this.appendRecords[this.oldestValidIndex];
        if (e - t.timestamp < ajm) break;
        this.totalAppendDurationInWindow -= t.duration, this.oldestValidIndex++;
      }
      this.oldestValidIndex > 100 && (this.appendRecords = this.appendRecords.slice(this.oldestValidIndex), this.oldestValidIndex = 0);
    }
    checkAndNukeIfAppendTooSlow() {
      if (this.expireOldAppendRecords(), this.appendRecords.length === this.oldestValidIndex) return !1;
      const e = this.appendRecords[this.appendRecords.length - 1];
      if (e && e.duration > Now) return this.nukeAndExit("append-exceeded-max-ms"), !0;
      const t = this.experimentService.checkFeatureGate("cpp_telem_chunking", {
          disableExposureLog: !1
        }),
        n = ajm * Oow;
      if (t) {
        if (this.totalAppendDurationInWindow > n && (this.metricsService.increment({
          stat: "cppclient.telem.skippedNukeWithChunking"
        }), this.debugLog(`[Chunking] Skipped nuke: totalAppendTime=${this.totalAppendDurationInWindow.toFixed(1)}ms exceeds default threshold (${n}ms) but below chunking threshold (${cjm}ms)`)), this.totalAppendDurationInWindow > cjm) return this.nukeAndExit("total-append-time-exceeded"), !0;
      } else if (this.totalAppendDurationInWindow > n) return this.nukeAndExit("total-append-time-exceeded"), !0;
      return !1;
    }
    trackAppend(e, t) {
      this.appendRecords.push({
        duration: e,
        timestamp: performance.now()
      }), this.totalAppendDurationInWindow += e, this.expireOldAppendRecords(), this.metricsService.distribution({
        stat: "cppclient.telem.totalAppendTimeInWindow",
        value: this.totalAppendDurationInWindow,
        tags: {
          chunked: t ? "true" : "false"
        }
      });
    }
    async appendCppTelemWithRetry(e, t, n = 3) {
      if (this.experimentService.checkFeatureGate("cpp_telem_chunking", {
        disableExposureLog: !1
      })) {
        const r = e.changes?.length ?? 0,
          s = e.sessionEvents?.length ?? 0,
          o = e.startingModelValue?.length ?? 0,
          a = o + r * 150 + s * 500,
          c = Cow(a, t);
        let l, u, h;
        if (c) {
          const p = performance.now(),
            g = new I2n(e).toBinary(),
            f = Ai.wrap(g);
          l = performance.now() - p, u = f.byteLength, h = 1, this.debugLog(`[Chunking] Fast path: ${r} changes, ${s} events, startingModel=${o} chars, payload=${u} bytes, serialize=${l.toFixed(1)}ms`);
          const v = {
            requestId: ijm(e),
            chunkIndex: 0,
            isLast: !0
          };
          for (let b = 0; b <= n; b++) try {
            await this.telemProvider?.appendCppTelemChunk(f, v);
            break;
          } catch (y) {
            if (b < n) this.debugLog(`Fast path append failed on attempt ${b + 1}, retrying...`), await new Promise(w => setTimeout(w, Math.pow(4, b) * 1e3));else throw this.debugLog(`Fast path append failed after ${n + 1} attempts`), y;
          }
        } else {
          const p = performance.now(),
            g = ijm(e);
          this.debugLog(`[Chunking] Starting interleaved serialize+send: ${r} changes, ${s} events, startingModel=${o} chars`), h = 0, u = 0, l = 0;
          const f = Aow(e, {
            yieldCheckBytes: tjm
          });
          let v = performance.now(),
            b = f.next(),
            y = performance.now() - v;
          for (; !b.done;) {
            const E = b.value;
            v = performance.now();
            const x = f.next(),
              A = performance.now() - v,
              M = x.done === !0;
            l += y, u += E.byteLength;
            const D = Ai.wrap(E),
              L = {
                requestId: g,
                chunkIndex: h,
                isLast: M
              };
            this.debugLog(`[Chunking] Chunk ${h + 1}${M ? " (last)" : ""}: ${D.byteLength} bytes, serialize=${y.toFixed(1)}ms`), this.metricsService.distribution({
              stat: "cppclient.telem.chunkSerializeDuration",
              value: y
            });
            for (let O = 0; O <= n; O++) try {
              const F = performance.now();
              await this.telemProvider?.appendCppTelemChunk(D, L);
              const H = performance.now() - F;
              H > 100 && this.debugLog(`appendCppTelemChunk RPC took ${H.toFixed(0)}ms for chunk ${h + 1}`);
              break;
            } catch (F) {
              if (O < n) this.debugLog(`Chunk ${h + 1} append failed on attempt ${O + 1}, retrying...`), await new Promise(H => setTimeout(H, Math.pow(4, O) * 1e3));else throw this.debugLog(`Chunk ${h + 1} append failed after ${n + 1} attempts`), F;
            }
            h++, b = x, y = A;
          }
          const w = performance.now() - p;
          this.debugLog(`[Chunking] All ${h} chunk(s) sent in ${w.toFixed(1)}ms total (serialize=${l.toFixed(1)}ms, payload=${u} bytes)`);
        }
        this.metricsService.distribution({
          stat: "cppclient.telem.chunkCount",
          value: h
        }), this.metricsService.distribution({
          stat: "cppclient.telem.appendDuration",
          value: l,
          tags: {
            chunked: "true",
            fastPath: c ? "true" : "false"
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.payloadSizeBytes",
          value: u,
          tags: {
            chunked: "true",
            fastPath: c ? "true" : "false"
          }
        }), this.didSeeFirstAppend && this.trackAppend(l, !0), this.didSeeFirstAppend = !0;
      } else {
        const r = performance.now(),
          s = new I2n(e).toBinary(),
          o = Ai.wrap(s),
          a = performance.now() - r,
          c = e.changes?.length ?? 0,
          l = e.sessionEvents?.length ?? 0,
          u = e.startingModelValue?.length ?? 0;
        this.debugLog(`Appending telemetry (non-chunked): ${c} changes, ${l} events, startingModel=${u} bytes, payload=${o.byteLength} bytes, serialize=${a.toFixed(1)}ms`), this.metricsService.distribution({
          stat: "cppclient.telem.appendDuration",
          value: a
        }), this.metricsService.distribution({
          stat: "cppclient.telem.payloadSizeBytes",
          value: o.byteLength
        }), this.didSeeFirstAppend && this.trackAppend(a, !1), this.didSeeFirstAppend = !0;
        for (let h = 0; h <= n; h++) try {
          const p = performance.now();
          await this.telemProvider?.appendCppTelem(o);
          const g = performance.now() - p;
          g > 100 && this.debugLog(`appendCppTelem RPC took ${g.toFixed(0)}ms`);
          return;
        } catch (p) {
          if (h < n) this.debugLog(`Append failed on attempt ${h + 1}, retrying...`), await new Promise(g => setTimeout(g, Math.pow(4, h) * 1e3));else throw this.debugLog(`Append failed after ${n + 1} attempts`), p;
        }
      }
    }
    async redact(e) {
      if (!(e.length > Vti)) return await this.telemProvider?.redact(e);
    }
    async flush(e) {
      if (this.isFlushing) {
        this.metricsService.increment({
          stat: "cppclient.telem.alreadyFlushing"
        });
        return;
      }
      if (this.isDisposed) return;
      const t = performance.now();
      this.lastPerformanceNowTimestamp = e;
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
              startingModelVersion: c,
              changes: l,
              modelUuid: u,
              modelChangesMayBeOutOfOrder: h,
              uri: p
            } = o;
            if (!(l.length === 0 && this.sessionEvents.length === 0 && a === void 0)) try {
              i++;
              for (const v of l) v.performanceNowFlushTime = e, v.flushIndex = i;
              o.changes = [], o.startingModelValue = void 0;
              const g = this.sessionEvents;
              for (const v of g) v.performanceNowFlushTime = e, v.flushIndex = i;
              this.sessionEvents = [], this.runningPayloadSizeInBytes = 0, o.shouldBeCleanedUpAfterNextSend && this.clearModel({
                modelId: r,
                relativePath: s
              }), this.debugLog("Cpp Telem ID", this.getSessionId());
              let f = 0;
              for (; this.telemProvider === void 0 && (await new Promise(v => setTimeout(v, 1e3)), f++, !(f > 60)););
              if (this.debugLog("Appending cpp to exthost..."), await this.appendCppTelemWithRetry({
                sessionId: this.getSessionId(),
                modelUuid: u,
                startingModelValue: a,
                startingModelVersion: c,
                relativePath: s,
                timeOrigin: performance.timeOrigin,
                modelChangesMayBeOutOfOrder: h,
                clientVersion: this.productService.version,
                clientCommit: this.productService.commit,
                privacyModeStatus: this.getPrivacyModeStatus(),
                changes: l,
                sessionEvents: g,
                uri: p,
                events: []
              }, n), this.checkAndNukeIfAppendTooSlow()) return;
            } catch (g) {
              this.debugLog("Error appending cpp to exthost", g);
            }
          }
        }
        if (this.sessionEvents.length > 0) {
          i++;
          const r = this.sessionEvents;
          for (const s of r) s.performanceNowFlushTime = e, s.flushIndex = i;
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
        const i = performance.now() - t;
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
      const e = this.cursorAuthenticationService.privacyMode();
      return e === !0 ? x2n.PRIVACY_ENABLED : e === !1 ? x2n.EXPLICIT_NO_PRIVACY : x2n.UNSPECIFIED;
    }
    clearModelContents({
      modelId: e,
      relativePath: t
    }) {
      const n = this.getChangeHistoryByRelativePath(e, t);
      n !== void 0 && (n.startingModelValue = void 0);
    }
    clearModel({
      modelId: e,
      relativePath: t
    }) {
      const n = this.changeHistoryByRelativePath[e];
      n !== void 0 && (delete n[t], Object.keys(n).length === 0 && delete this.changeHistoryByRelativePath[e]);
    }
    totalChangesOrSessionEventsEarlyExitIfTooBig(e) {
      let t = 0;
      for (const n in this.changeHistoryByRelativePath) for (const i in this.changeHistoryByRelativePath[n]) {
        const r = this.getChangeHistoryByRelativePath(n, i);
        if (r !== void 0 && (t += r.changes.length, t > e)) return t;
      }
      return t += this.sessionEvents.length, t;
    }
    processFinalModelHash({
      hash: e,
      relativePath: t,
      modelId: n,
      modelVersion: i,
      performanceNowTimestamp: r,
      modelIsAttachedToEditor: s
    }) {
      const o = this.getChangeHistoryByRelativePath(n, t);
      o !== void 0 && (this.globalIndexCounter++, this.changeIndexCounter++, o.changes.push({
        text: "",
        range: {
          startColumn: 1,
          startLineNumber: 1,
          endColumn: 1,
          endLineNumber: 1
        },
        finalModelHash: e,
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
      modelId: e,
      relativePath: t,
      model: n,
      onlyIfSmallEnough: i
    }) {
      let r = (() => {
        const s = this.changeHistoryByRelativePath[e];
        if (s !== void 0) return s;
        {
          const o = {};
          return this.changeHistoryByRelativePath[e] = o, o;
        }
      })();
      if (r[t] === void 0) {
        const s = ujm(n);
        if (i && s) {
          this.modelsTooBig.add(e);
          return;
        }
        r[t] = {
          startingModelValue: s || djm(n) ? void 0 : n.getValue(),
          startingModelVersion: n.getVersionId(),
          changes: [],
          modelUuid: zn(),
          shouldBeCleanedUpAfterNextSend: !1,
          totalChangeEventsCounterMonotonicallyIncreasing: 0,
          modelChangesMayBeOutOfOrder: !1,
          consistencyCounter: void 0,
          uri: n.uri.toString()
        };
      }
    }
    ensureModelExists({
      modelId: e,
      relativePath: t,
      model: n
    }) {
      return this.ensureModelExistsHelper({
        modelId: e,
        relativePath: t,
        model: n,
        onlyIfSmallEnough: !1
      });
    }
    ensureModelExistsUnlessTooBig({
      modelId: e,
      relativePath: t,
      model: n
    }) {
      return this.ensureModelExistsHelper({
        modelId: e,
        relativePath: t,
        model: n,
        onlyIfSmallEnough: !0
      });
    }
    createPointInTimeModel({
      performanceNow: e,
      relativePath: t,
      text: n,
      uri: i
    }) {
      if (n.length > Vti) return;
      this.changeIndexCounter++, this.globalIndexCounter++, this.telemetryModelIdCounter++;
      const r = `$telemetry${this.telemetryModelIdCounter}`,
        s = zn();
      return this.changeHistoryByRelativePath[r] = {
        [t]: {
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
            finalModelHash: CKo(n, 0),
            modelIsAttachedToEditor: !1,
            modelVersionImmediatelyAfterThisChange: 1,
            performanceNowTimestamp: e,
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
        relativePath: t
      };
    }
    notifyOnDevModelStoppedTracking(e, t) {}
    nukeAndExit(e) {
      const t = this.experimentService.checkFeatureGate("cpp_telem_chunking", {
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
            from: e,
            chunking: t
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedSessionEvents",
          value: this.sessionEvents.length,
          tags: {
            from: e,
            chunking: t
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedPayloadBytes",
          value: this.runningPayloadSizeInBytes,
          tags: {
            from: e,
            chunking: t
          }
        }), this.metricsService.distribution({
          stat: "cppclient.telem.nuke.droppedModels",
          value: i,
          tags: {
            from: e,
            chunking: t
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
          from: e,
          chunking: t,
          clientVersion: this.productService.version
        }
      });
    }
    async processModelChange({
      changeEvent: e,
      model: t,
      modelIsAttachedToEditor: n,
      modelVersionAtMetadataRetrievalTime: i,
      relativePath: r,
      modelIsAttachedToTheActiveEditor: s,
      modelId: o,
      consistencyCounter: a,
      cursorSelections: c,
      performanceNowTimestamp: l
    }) {
      if (e.changes.length === 0) return "ok";
      const u = this.totalChangesOrSessionEventsEarlyExitIfTooBig(uDr);
      if (u > uDr) return this.nukeAndExit("processModelChange-toomanychangessincelastflush"), "updatedSettings";
      if (e.changes.some(f => f.text.length > Dow)) return "stopTrackingModelForLargeChange";
      this.ensureModelExistsUnlessTooBig({
        modelId: o,
        model: t,
        relativePath: r
      });
      const h = this.getChangeHistoryByRelativePath(o, r);
      if (h === void 0) return "stopTrackingModelForLargeModel";
      h.consistencyCounter === void 0 || h.consistencyCounter + 1 !== a && (h.modelChangesMayBeOutOfOrder = !0), h.consistencyCounter = a;
      const p = [...e.changes].sort((f, v) => f.range.startLineNumber === v.range.startLineNumber ? v.range.startColumn - f.range.startColumn : v.range.startLineNumber - f.range.startLineNumber);
      for (const f of p) {
        this.globalIndexCounter++, this.changeIndexCounter++;
        const v = {
          text: f.text,
          performanceNowTimestamp: l,
          range: f.range,
          modelIsAttachedToEditor: n,
          modelVersionAtMetadataRetrievalTime: i,
          modelIsAttachedToTheActiveEditor: s,
          cursorSelections: c,
          globalIndexV2: this.globalIndexCounter,
          changeIndex: this.changeIndexCounter
        };
        h.changes.push(v), this.runningPayloadSizeInBytes += JSON.stringify(v).length;
      }
      h.totalChangeEventsCounterMonotonicallyIncreasing++, this.monotonicallyIncreasingChangeCounter++;
      const g = h.changes.at(h.changes.length - 1);
      return g !== void 0 && (g.isRedoing = e.isRedoing, g.isUndoing = e.isUndoing, g.modelVersionImmediatelyAfterThisChange = e.versionId, h.totalChangeEventsCounterMonotonicallyIncreasing % 500 === 0 && (g.finalModelHash = CKo(t.getValue(), 0))), (this.monotonicallyIncreasingChangeCounter % 200 === 0 || u + e.changes.length > sjm || this.lastPerformanceNowTimestamp + ojm < l || this.runningPayloadSizeInBytes > rjm) && (await this.flush(l)), "ok";
    }
    async processCppTelemEvent(e, t, n) {
      try {
        const i = this.totalChangesOrSessionEventsEarlyExitIfTooBig(uDr);
        if (i > uDr) return this.nukeAndExit("processCppTelemEvent-toomanychangessincelastflush"), "updatedSettings";
        let r;
        switch (e.case) {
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
              const s = e.model.id;
              if (!Q5a.includes(e.model.uri.scheme)) return "ok";
              const o = this.workspaceContextService.asRelativePath(e.model.uri);
              this.ensureModelExists({
                model: e.model,
                modelId: s,
                relativePath: o
              });
              const a = this.getChangeHistoryByRelativePath(s, o);
              if (a === void 0) return "ok";
              const c = {
                modelUuid: a.modelUuid,
                modelVersion: e.modelVersion,
                relativePath: o,
                modelId: s
              };
              switch (e.case) {
                case "beforeAiEdit":
                  {
                    r = {
                      case: "beforeAiEditEvent",
                      value: {
                        model: {
                          case: "pointInTimeModel",
                          value: c
                        },
                        toolCallId: e.toolCallId,
                        requestId: e.requestId,
                        toolName: e.toolName
                      }
                    };
                    break;
                  }
                case "acceptCpp":
                  {
                    r = {
                      case: "acceptEvent",
                      value: {
                        cppSuggestion: e.currentlyShownCppSuggestion,
                        pointInTimeModel: c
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
                        cppSuggestion: e.currentlyShownCppSuggestion,
                        pointInTimeModel: c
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
                        cppSuggestion: e.currentlyShownCppSuggestion,
                        edit: {
                          text: e.edit.text ?? "",
                          range: e.edit.range
                        },
                        pointInTimeModel: c
                      }
                    };
                    break;
                  }
                case "suggestCpp":
                  {
                    r = {
                      case: "suggestEvent",
                      value: {
                        cppSuggestion: e.currentlyShownCppSuggestion,
                        pointInTimeModel: c,
                        recoverableCppData: e.recoverableData
                      }
                    };
                    break;
                  }
                case "finishedCppGeneration":
                  {
                    r = {
                      case: "finishedCppGenerationEvent",
                      value: {
                        pointInTimeModel: c,
                        recoverableCppData: e.recoverableData
                      }
                    };
                    break;
                  }
                case "cppTrigger":
                  {
                    let l;
                    switch (e.source) {
                      case TC.Unknown:
                        l = gbe.UNSPECIFIED;
                        break;
                      case TC.LineChange:
                        l = gbe.LINE_CHANGE;
                        break;
                      case TC.Typing:
                        l = gbe.TYPING;
                        break;
                      case TC.OptionHold:
                        l = gbe.OPTION_HOLD;
                        break;
                      case TC.LinterErrors:
                        l = gbe.LINTER_ERRORS;
                        break;
                      case TC.ParameterHints:
                        l = gbe.PARAMETER_HINTS;
                        break;
                      case TC.CursorPrediction:
                        l = gbe.CURSOR_PREDICTION;
                        break;
                      case TC.ManualTrigger:
                        l = gbe.MANUAL_TRIGGER;
                        break;
                      case TC.EditorChange:
                        l = gbe.EDITOR_CHANGE;
                        break;
                      case TC.LspSuggestions:
                        l = gbe.LSP_SUGGESTIONS;
                        break;
                    }
                    r = {
                      case: "cppTriggerEvent",
                      value: {
                        generationUuid: e.generationUUID,
                        modelVersion: e.modelVersion,
                        cursorPosition: e.cursorPosition,
                        pointInTimeModel: c,
                        source: l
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
                          lineNumberOneIndexed: e.position.lineNumber,
                          columnOneIndexed: e.position.column
                        },
                        pointInTimeModel: c
                      }
                    };
                    break;
                  }
                case "editorChanged":
                  {
                    r = {
                      case: "editorChangedEvent",
                      value: {
                        pointInTimeModel: c,
                        cursorPosition: e.position ? {
                          lineNumberOneIndexed: e.position.lineNumber,
                          columnOneIndexed: e.position.column
                        } : void 0,
                        visibleRanges: e.visibleRanges,
                        editorId: e.editorId
                      }
                    };
                    break;
                  }
                case "manualTrigger":
                  {
                    r = {
                      case: "manualTriggerEvent",
                      value: {
                        lineNumberOneIndexed: e.lineNumberOneIndexed,
                        columnNumberOneIndexed: e.columnNumberOneIndexed,
                        pointInTimeModel: c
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
                        errors: e.errors,
                        pointInTimeModel: c
                      }
                    };
                    break;
                  }
                case "quickActionsChange":
                  {
                    r = {
                      case: "quickActionEvent",
                      value: {
                        actions: e.actions,
                        added: [],
                        removed: [],
                        pointInTimeModel: c
                      }
                    };
                    break;
                  }
                case "quickActionFired":
                  {
                    "command" in e ? r = {
                      case: "quickActionFireEvent",
                      value: {
                        pointInTimeModel: c,
                        actionIdentifier: {
                          case: "quickActionCommand",
                          value: e.command
                        }
                      }
                    } : r = {
                      case: "quickActionFireEvent",
                      value: {
                        pointInTimeModel: c,
                        actionIdentifier: {
                          case: "quickActionEvent",
                          value: e.action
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
                        pointInTimeModel: c,
                        ...e.event
                      }
                    };
                    break;
                  }
                case "scrollEvent":
                  {
                    r = {
                      case: "scrollEvent",
                      value: {
                        pointInTimeModel: c,
                        visibleRanges: e.visibleRanges,
                        editorId: e.editorId
                      }
                    };
                    break;
                  }
                case "acceptCursorPredictionEvent":
                case "rejectCursorPredictionEvent":
                case "suggestCursorPredictionEvent":
                  {
                    r = {
                      case: e.case,
                      value: {
                        pointInTimeModel: c,
                        cursorPrediction: {
                          requestId: e.prediction.requestId,
                          predictionId: e.prediction.monotonicallyIncreasingPredictionId,
                          lineNumber: e.prediction.lineNumber,
                          source: e.prediction.source,
                          bindingId: e.prediction.bindingId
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
                        requestId: e.requestId,
                        eventType: e.eventType,
                        pointInTimeModel: c
                      }
                    };
                    break;
                  }
                case "lspSuggestionEvent":
                  {
                    r = {
                      case: "lspSuggestionEvent",
                      value: {
                        requestId: e.requestId,
                        suggestions: e.suggestions,
                        editorId: e.editorId,
                        pointInTimeModel: c
                      }
                    };
                    break;
                  }
                default:
                  {
                    const l = e;
                    throw new Error(`Unhandled case: ${l}`);
                  }
              }
              break;
            }
          case "tabClose":
            {
              const s = this.workspaceContextService.asRelativePath(e.model.uri),
                o = e.model.id;
              r = {
                case: "tabCloseEvent",
                value: {
                  pointInTimeModel: {
                    modelUuid: this.getChangeHistoryByRelativePath(o, s)?.modelUuid,
                    modelVersion: e.modelVersion,
                    relativePath: s,
                    modelId: o
                  }
                }
              };
              break;
            }
          case "modelOpened":
            {
              const s = this.workspaceContextService.asRelativePath(e.model.uri),
                o = e.model.id;
              r = {
                case: "modelOpenedEvent",
                value: {
                  maybeDefinedPointInTimeModel: {
                    modelUuid: this.getChangeHistoryByRelativePath(o, s)?.modelUuid,
                    modelVersion: e.modelVersion,
                    relativePath: s,
                    modelId: o
                  }
                }
              };
              break;
            }
          case "modelAdded":
            {
              const s = this.workspaceContextService.asRelativePath(e.model.uri),
                o = e.model.id;
              r = {
                case: "modelAddedEvent",
                value: {
                  pointInTimeModel: {
                    modelUuid: this.getChangeHistoryByRelativePath(o, s)?.modelUuid,
                    modelVersion: e.modelVersion,
                    relativePath: s,
                    modelId: o
                  },
                  fullUri: e.model.uri.toString(),
                  uriScheme: e.model.uri.scheme,
                  modelId: e.model.id,
                  isTooLargeForSyncing: e.model.isTooLargeForSyncing(),
                  isTooLargeForTokenization: e.model.isTooLargeForTokenization(),
                  isTooLargeForHeapOperation: e.model.isTooLargeForHeapOperation()
                }
              };
              break;
            }
          case "stoppedTrackingModelWhenModelTooLarge":
            {
              const s = e.model.id,
                o = this.workspaceContextService.asRelativePath(e.model.uri),
                a = this.getChangeHistoryByRelativePath(s, o);
              let c;
              a !== void 0 ? c = a.modelUuid : c = zn(), this.clearModelContents({
                modelId: s,
                relativePath: o
              }), r = {
                case: "stoppedTrackingModelEvent",
                value: {
                  modelUuid: c,
                  relativePath: o,
                  reason: Fji.FILE_TOO_BIG
                }
              };
              break;
            }
          case "stoppedTrackingModelWhenChangeTooLarge":
            {
              const s = e.model.id,
                o = this.workspaceContextService.asRelativePath(e.model.uri),
                a = this.getChangeHistoryByRelativePath(s, o);
              let c;
              a !== void 0 ? c = a.modelUuid : c = zn(), this.clearModel({
                modelId: s,
                relativePath: o
              }), r = {
                case: "stoppedTrackingModelEvent",
                value: {
                  modelUuid: c,
                  relativePath: o,
                  reason: Fji.CHANGE_TOO_BIG
                }
              };
              break;
            }
          case "clipboardChange":
            {
              r = {
                case: "copyEvent",
                value: {
                  clipboardContents: e.text
                }
              };
              break;
            }
          case "chatEvent":
            {
              r = {
                case: "chatEvent",
                value: e.event
              };
              break;
            }
          case "aiEvent":
            {
              r = {
                case: "aiEvent",
                value: {
                  requestId: e.requestId,
                  requestType: e.startOrEnd,
                  source: e.source
                }
              };
              break;
            }
          case "cmdKEndEvent":
            {
              r = {
                case: "cmdKEvent",
                value: {
                  requestId: e.requestId,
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
                  editorId: e.editorId
                }
              };
              break;
            }
          case "bugBotEvent":
            {
              r = {
                case: "bugBotEvent",
                value: e.event
              };
              break;
            }
          case "toolCallEvent":
            {
              r = {
                case: "toolCallEvent",
                value: {
                  toolCallId: e.toolCallId,
                  requestId: e.requestId,
                  toolName: e.toolName
                }
              };
              break;
            }
          case "searchEvent":
            {
              r = {
                case: "searchEvent",
                value: {
                  query: e.query,
                  resultCount: e.resultCount,
                  fileCount: e.fileCount,
                  isRegex: e.isRegex,
                  isCaseSensitive: e.isCaseSensitive,
                  isWholeWord: e.isWholeWord,
                  filesToInclude: e.filesToInclude,
                  filesToExclude: e.filesToExclude,
                  durationMs: e.durationMs,
                  results: e.results.map(s => ({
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
                    value: e.relativePath
                  },
                  toolCallId: e.toolCallId,
                  requestId: e.requestId,
                  toolName: e.toolName
                }
              };
              break;
            }
          case "anythingQuickAccessSelectionEvent":
            {
              const s = await Promise.all(e.items.map(async o => {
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
                let c;
                try {
                  c = o.textModelPromise !== void 0 ? await Fow(o.textModelPromise, 100) : void 0;
                } catch {
                  return a;
                }
                if (c === void 0) return a;
                const l = c.object.textEditorModel;
                this.ensureModelExists({
                  model: l,
                  modelId: l.id,
                  relativePath: this.workspaceContextService.asRelativePath(l.uri)
                });
                const u = this.workspaceContextService.asRelativePath(l.uri),
                  h = this.getChangeHistoryByRelativePath(l.id, u);
                if (h === void 0) return a;
                const p = {
                  modelUuid: h.modelUuid,
                  modelVersion: l.getVersionId(),
                  relativePath: u,
                  modelId: l.id
                };
                return {
                  item: {
                    case: "resource",
                    value: {
                      uri: o.resource.toString(),
                      range: o.range,
                      pointInTimeModel: p
                    }
                  }
                };
              }));
              r = {
                case: "anythingQuickAccessSelectionEvent",
                value: {
                  query: e.query,
                  items: s,
                  selectedIndices: e.selectedIndices
                }
              };
              break;
            }
          case "ntpEvent":
            {
              r = {
                case: "ntpEvent",
                value: e.event
              };
              break;
            }
          case "repoEvent":
            {
              r = {
                case: "repoEvent",
                value: e.event
              };
              break;
            }
          case "terminalEvent":
            {
              r = {
                case: "terminalEvent",
                value: {
                  uri: e.uri,
                  event: e.event
                }
              };
              break;
            }
          case "worktreeEvent":
            {
              r = {
                case: "worktreeEvent",
                value: e.event
              };
              break;
            }
          case "reviewChangesOpenedEvent":
            {
              r = {
                case: "reviewChangesOpenedEvent",
                value: e.event
              };
              break;
            }
          case "browserEvent":
            {
              r = {
                case: "browserEvent",
                value: {
                  viewId: e.viewId,
                  event: e.event
                }
              };
              break;
            }
          default:
            {
              const s = e;
              throw new Error(`Unhandled case: ${s}`);
            }
        }
        if (r) {
          this.globalIndexCounter++, this.eventIndexCounter++;
          const s = {
              event: r,
              performanceNowTimestamp: t,
              performanceTimeOrigin: performance.timeOrigin,
              globalIndexV2: this.globalIndexCounter,
              eventIndex: this.eventIndexCounter
            },
            o = JSON.stringify(s).length;
          if (o > Mow) return this.metricsService.increment({
            stat: "cppclient.telem.droppedPayload"
          }), "ok";
          this.sessionEvents.push(s), this.monotonicallyIncreasingChangeCounter++, this.runningPayloadSizeInBytes += o;
        }
        return (this.monotonicallyIncreasingChangeCounter % 200 === 0 || i + 1 > sjm || this.lastPerformanceNowTimestamp + ojm < t || this.runningPayloadSizeInBytes > rjm) && (await this.flush(t)), "ok";
      } finally {
        n.dispose();
      }
    }
  }