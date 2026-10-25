const Rgr = "<|SECRET_TEXT_OMITTED|>",
      Cgr = [{
        pattern: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/gi,
        replacer: () => Rgr
      }, {
        pattern: /-----BEGIN PGP PRIVATE KEY BLOCK-----[\s\S]*?-----END PGP PRIVATE KEY BLOCK-----/gi,
        replacer: () => Rgr
      }, {
        pattern: /\bsk-[a-zA-Z0-9]{20,}/gi,
        replacer: () => Rgr
      }, {
        pattern: /\b(?:sk|pk)_(?:live|test)_[a-zA-Z0-9]{24,}/gi,
        replacer: () => Rgr
      }, {
        pattern: /\bgh[ps]_[a-zA-Z0-9]{36,}/gi,
        replacer: () => Rgr
      }, {
        pattern: /\b(?:api[_-]?key|apikey|access[_-]?token|secret[_-]?key|private[_-]?key|auth[_-]?token)[\s:=]+["']?[a-zA-Z0-9_\-]{20,}["']?/gi,
        replacer: () => Rgr
      }, {
        pattern: /\b(?:AKIA|A3T|AGPA|AIDA|AROA|AIPA|ANPA|ANVA|ASIA)[A-Z0-9]{16,}/g,
        replacer: () => Rgr
      }, {
        pattern: /\b(?:aws_secret_access_key|aws_session_token)[\s:=]+["']?[a-zA-Z0-9/+=]{40,}["']?/gi,
        replacer: () => Rgr
      }, {
        pattern: /\b(?:token|bearer|authorization)[\s:=]+["']?[a-zA-Z0-9_\-+=/.]{40,}["']?/gi,
        replacer: () => Rgr
      }, {
        pattern: /\beyJ[a-zA-Z0-9_\-]+\.eyJ[a-zA-Z0-9_\-]+\.[a-zA-Z0-9_\-]+/g,
        replacer: () => Rgr
      }, {
        pattern: /\b([A-Z0-9_]*(?:API|AUTH|SECRET|PASSWORD|PASSWD|PWD|KEY|TOKEN|CREDENTIAL|ACCESS|DATABASE|DB|REDIS|POSTGRES|MYSQL)[A-Z0-9_]*)=(["']?)([^\s"'\n]+)\2/gi,
        replacer: (t, r, e) => `${r}=${e}${Rgr}${e}`
      }, {
        pattern: /\b([a-zA-Z][a-zA-Z0-9+.-]*):\/\/([^:@\s]+):([^@\s]+)@/gi,
        replacer: (t, r, e) => `${r}://${e}:${Rgr}@`
      }, {
        pattern: /\b((?:password|passwd|pwd|secret)[\s]*[:=][\s]*["'])([^"'\n]{3,})(["'])/gi,
        replacer: (t, r, e, n) => `${r}${Rgr}${n}`
      }, {
        pattern: /\b((?:password|pwd)=)([^;,&\s]+)/gi,
        replacer: (t, r) => `${r}${Rgr}`
      }, {
        pattern: /\b((?:secret|key|token)[\s:=]+["']?)([0-9a-fA-F]{32,})(["']?)/gi,
        replacer: (t, r, e, n) => `${r}${Rgr}${n}`
      }],
      Ugr = class t {
        constructor(r, e, n) {
          this.fileSyncer = e, this.aiConnectTransport = n, this.streams = [], this.succeeded = [], this.cppEvents = [], this.telemChunkReassembler = new Egr(), this.avgTimes = {
            streamTime: [],
            totalTime: [],
            clientTime: [],
            ttftTime: [],
            discrepencies: []
          }, this.providerRegistration = o.workspace.registerControlProvider(t.id, this), Sgr.info("CURSOR LOG: Finished creating provider!");
        }
        getRegistrationSource() {
          return t.id;
        }
        dispose() {
          this.providerRegistration.dispose();
        }
        async getFullDiff(t, r) {}
        async getDataframeSummary(t) {}
        async tokenizeBPE(t, r) {}
        async appendCppTelem(t, r) {
          if (!("enabled" === o.cursor.getPrivateInferenceEnablement() && xgr("tab"))) for (let e = 0; e < 4; e++) {
            if (!0 === r) {
              let t = 0;
              for (; !0 !== o.cursor.getPrivacyMode() && t < 6;) await new Promise(t => setTimeout(t, 5e3)), t++;
            }
            if (!0 === o.cursor.getPrivacyMode()) return;
            try {
              const r = this.aiConnectTransport.getAiServerClient();
              if (void 0 === r) return;
              this.aiConnectTransport.isDebug() && Jgr.info("Getting CPP Edit history status. Attempt: ", e);
              const n = new AbortController(),
                s = setTimeout(() => n.abort(), 1e4),
                i = await r.cppEditHistoryStatus(new Xsr(), {
                  signal: n.signal
                });
              if (clearTimeout(s), !0 !== i.on) return;
              {
                this.aiConnectTransport.isDebug() && Jgr.info("Sending CPP Append request");
                const e = new AbortController(),
                  n = setTimeout(() => e.abort(), 1e5),
                  s = await r.cppAppend(new Wsr({
                    changes: t
                  }), {
                    signal: e.signal
                  });
                if (clearTimeout(n), this.aiConnectTransport.isDebug() && Jgr.info("CPP Append request success", s), !0 === s.success) return;
              }
            } catch (t) {
              this.aiConnectTransport.isDebug() && Jgr.error("Edit history append failed, Retrying...", t), await new Promise(t => setTimeout(t, 1e3 * Math.pow(4, e)));
            }
          }
        }
        async appendCppTelemChunk(t, r, e) {
          if (r.isLast && 0 === r.chunkIndex) return this.aiConnectTransport.isDebug() && console.log(`[TelemChunk] Single chunk (fast path): ${t.byteLength} bytes, sending directly to backend`), void (await this.appendCppTelem(t, e));
          let n;
          try {
            n = this.telemChunkReassembler.addChunk(t, r);
          } catch (t) {
            return console.warn(`[TelemChunk] Reassembly failed for ${r.requestId.slice(0, 30)}..., dropping request:`, t), void F_r?.increment({
              stat: "cppclient.chunkReassemblyFailed"
            });
          }
          void 0 !== n ? (this.aiConnectTransport.isDebug() && console.log(`[TelemChunk] All ${r.chunkIndex + 1} chunk(s) received for ${r.requestId.slice(0, 30)}..., reassembled size: ${n.byteLength} bytes, sending to backend`), await this.appendCppTelem(n, e)) : this.aiConnectTransport.isDebug() && console.log(`[TelemChunk] Received chunk ${r.chunkIndex + 1}${r.isLast ? " (last)" : ""} for ${r.requestId.slice(0, 30)}..., size: ${t.byteLength} bytes`);
        }
        async redact(t) {
          let r = t;
          for (const t of Cgr) r = r.replace(t.pattern, t.replacer);
          return r;
        }
        abortCpp(t) {
          this.streams.find(r => r.generationUUID === t)?.abortController.abort(), this.streams = this.streams.filter(r => r.generationUUID !== t), this.streams = this.streams.filter(t => performance.now() - t.startTime < 8e3);
        }
        async streamCpp(t, r) {
          if ("enabled" === o.cursor.getPrivateInferenceEnablement() && xgr("tab")) return;
          const e = performance.timeOrigin + performance.now(),
            n = new AbortController();
          let s = !1;
          n.signal.addEventListener("abort", () => {
            s = !0;
          }), this.streams.push({
            generationUUID: r.generateUuid,
            abortController: n,
            startTime: performance.now(),
            modelInfo: void 0,
            buffer: []
          });
          const i = this.aiConnectTransport.getAiServerClient();
          if (void 0 !== i) {
            try {
              const o = performance.timeOrigin + performance.now(),
                u = !0 !== r.retryWithoutFilesync && void 0 !== t.currentFile && this.fileSyncer.shouldRelyOnFileSyncForFile(t.currentFile?.relativeWorkspacePath, t.currentFile?.fileVersion),
                c = u ? this.fileSyncer.getRecentFilesyncUpdates({
                  relativeWorkspacePath: t.currentFile?.relativeWorkspacePath,
                  requestedModelVersion: t.currentFile?.fileVersion
                }) : void 0,
                l = u ? "" : t.currentFile?.contents,
                m = await i.streamCpp(new fnr({
                  ...t,
                  currentFile: new Rer({
                    ...t.currentFile,
                    contents: l,
                    relyOnFilesync: u
                  }),
                  contextItems: [],
                  filesyncUpdates: await c,
                  isDebug: this.aiConnectTransport.isDebug(),
                  giveDebugOutput: this.aiConnectTransport.isDebug(),
                  supportsCpt: !0,
                  supportsCrlfCpt: !0
                }), {
                  signal: n.signal,
                  headers: {
                    ...(a = r.generateUuid, {
                      "X-Request-ID": a,
                      "X-Amzn-Trace-Id": `Root=${a}`
                    }),
                    ...this.fileSyncer.getFileSyncEncryptionHeader()
                  }
                });
              let d = !0,
                f = 0,
                p = {};
              (async () => {
                try {
                  let n = !1;
                  for await (const t of m) {
                    const e = this.streams.find(t => t.generationUUID === r.generateUuid);
                    if (void 0 === e) {
                      Sgr.info("CURSOR LOG: Aborting streaming cpp with id", r.generateUuid), s = !0;
                      break;
                    }
                    !0 === d && (f = performance.timeOrigin + performance.now(), d = !1);
                    let i = !0;
                    if (t.modelInfo && (e.modelInfo = t.modelInfo, i = !1), t.rangeToReplace && (e.buffer.push({
                      case: "rangeToReplace",
                      rangeToReplaceOneIndexed: {
                        ...t.rangeToReplace,
                        shouldRemoveLeadingEol: t.shouldRemoveLeadingEol
                      },
                      bindingId: t.bindingId
                    }), i = !1), i && void 0 !== t.text && t.text.length > 0 && e.buffer.push(t.text), t.cursorPredictionTarget && e.buffer.push({
                      case: "cursorPredictionTarget",
                      cursorPredictionTarget: t.cursorPredictionTarget,
                      bindingId: t.bindingId
                    }), t.doneEdit && e.buffer.push({
                      case: "doneEdit",
                      doneEdit: t.doneEdit
                    }), t.beginEdit && e.buffer.push({
                      case: "beginEdit",
                      beginEdit: t.beginEdit
                    }), !0 === t.doneStream) {
                      Sgr.info("CURSOR LOG: Done streaming cpp with id", r.generateUuid), n = !0;
                      break;
                    }
                  }
                  const i = performance.timeOrigin + performance.now();
                  if (Sgr.info("CPP RT LOG: Time taken for streaming cpp", i - e, "with request", r.generateUuid), F_r?.distribution({
                    stat: "cppclient.streamingtime",
                    value: i - e,
                    tags: {
                      isAborted: s ? "true" : "false"
                    }
                  }), F_r?.distribution({
                    stat: "cppclient.actualTtftFromStart",
                    value: f - r.startOfCpp,
                    tags: {
                      isAborted: s ? "true" : "false"
                    }
                  }), F_r?.distribution({
                    stat: "cppclient.timeTillServerRequest",
                    value: o - r.startOfCpp,
                    tags: {
                      isAborted: s ? "true" : "false"
                    }
                  }), F_r?.distribution({
                    stat: "cppclient.requestToTtft",
                    value: f - o,
                    tags: {
                      isAborted: s ? "true" : "false"
                    }
                  }), n) {
                    for await (const t of m) if (void 0 !== t.debugModelOutput && (Sgr.info("CPP Request Log with id", r.generateUuid), Sgr.info("=======>Model output", "\n" + t.debugModelOutput), !p.modelInput && t.debugModelInput && (p.modelInput = t.debugModelInput), !p.modelOutput && t.debugModelOutput && (p.modelOutput = t.debugModelOutput)), void 0 !== t.debugStreamTime && (Sgr.info("=======>Debug stream time", t.debugStreamTime), this.avgTimes.streamTime.push(parseFloat(t.debugStreamTime ?? "0")), !p.debugStreamTime && t.debugStreamTime && (p.debugStreamTime = t.debugStreamTime)), void 0 !== t.debugTotalTime && (Sgr.info("=======>Debug total time", t.debugTotalTime), this.avgTimes.totalTime.push(parseFloat(t.debugTotalTime ?? "0")), !p.debugTotalTime && t.debugTotalTime && (p.debugTotalTime = t.debugTotalTime)), void 0 !== t.debugTtftTime && (Sgr.info("=======>Debug ttft time", t.debugTtftTime), this.avgTimes.ttftTime.push(parseFloat(t.debugTtftTime ?? "0")), !p.debugTtftTime && t.debugTtftTime && (p.debugTtftTime = t.debugTtftTime)), void 0 !== t.debugServerTiming) {
                      let r, e;
                      t.debugServerTiming.split(",").forEach(t => {
                        const [n, s] = t.split(";"),
                          [i, o] = s.split("="),
                          a = parseFloat(o);
                        "model.ttft" === n ? r = a : "model.server_time_to_first_token" === n ? e = a : "dur" === i ? Sgr.info("=======>Debug server timing", n, a) : Sgr.info("=======>Debug server number", n, a);
                      }), void 0 !== e && Sgr.info("=======>Debug fireworks ttft", e), void 0 !== r && Sgr.info("=======>Debug model ttft", r), void 0 !== r && void 0 !== e && (Sgr.info("=======>Debug client vs fireworks ttft discrepency", r - e), this.avgTimes.discrepencies.push(r - e)), !p.debugServerTiming && t.debugServerTiming && (p.debugServerTiming = t.debugServerTiming);
                    }
                  } else Sgr.info("=======>No stream again", r.generateUuid);
                  if (this.avgTimes.clientTime.push(i - e), this.avgTimes.streamTime.length > 20 && (this.avgTimes.streamTime = this.avgTimes.streamTime.slice(-20)), this.avgTimes.totalTime.length > 20 && (this.avgTimes.totalTime = this.avgTimes.totalTime.slice(-20)), this.avgTimes.clientTime.length > 20 && (this.avgTimes.clientTime = this.avgTimes.clientTime.slice(-20)), this.avgTimes.ttftTime.length > 20 && (this.avgTimes.ttftTime = this.avgTimes.ttftTime.slice(-20)), !s) {
                    this.avgTimes.discrepencies.length > 0 && Sgr.info("Average of latest 20 discrepencies", this.avgTimes.discrepencies.reduce((t, r) => t + r, 0) / this.avgTimes.discrepencies.length), Sgr.info("Average of latest 20 ttft time", this.avgTimes.ttftTime.reduce((t, r) => t + r, 0) / this.avgTimes.ttftTime.length), Sgr.info("Average of latest 20 stream time", this.avgTimes.streamTime.reduce((t, r) => t + r, 0) / this.avgTimes.streamTime.length), Sgr.info("Average of latest 20 total time", this.avgTimes.totalTime.reduce((t, r) => t + r, 0) / this.avgTimes.totalTime.length), Sgr.info("Average of latest 20 client time", this.avgTimes.clientTime.reduce((t, r) => t + r, 0) / this.avgTimes.clientTime.length), Sgr.info("Average of latest 20 discrepencies", this.avgTimes.discrepencies.reduce((t, r) => t + r, 0) / this.avgTimes.discrepencies.length), Sgr.info("CPP RT LOG: All stats", {
                      streamingtime: i - e,
                      actualTtftFromStart: f - r.startOfCpp,
                      timeTillServerRequest: o - r.startOfCpp,
                      requestToTtft: f - o,
                      totalTime: i - r.startOfCpp
                    }), this.succeeded.push(r.generateUuid), this.succeeded = this.succeeded.slice(-20);
                    try {
                      const n = {
                        requestId: r.generateUuid,
                        relativeWorkspacePath: t.currentFile?.relativeWorkspacePath ?? "",
                        timestamp: e,
                        modelName: t.modelName ?? "unspecified",
                        metrics: {
                          timeToFirstToken: f - r.startOfCpp,
                          serverTimeToFirstToken: p.debugTtftTime ? parseFloat(p.debugTtftTime) : 0,
                          streamingTime: i - e,
                          totalTime: i - r.startOfCpp,
                          requestToTtft: f - o
                        },
                        debugInfo: {
                          modelInput: p.modelInput,
                          modelOutput: p.modelOutput,
                          serverTimings: p.debugServerTiming ? Ogr(p.debugServerTiming) : void 0,
                          streamTime: p.debugStreamTime,
                          totalTime: p.debugTotalTime,
                          ttftTime: p.debugTtftTime
                        }
                      };
                      this.cppEvents.unshift(n), this.cppEvents.length > 20 && (this.cppEvents = this.cppEvents.slice(0, 20));
                    } catch (t) {
                      Sgr.info("CURSOR LOG: Error in adding cpp report event", t);
                    }
                  }
                } catch (e) {
                  if (e instanceof V.T) {
                    if (Sgr.info("CURSOR LOG: Error in streaming cpp (connect error)", e.message), e.findDetails(Mer).some(t => t.error === $er.FILE_NOT_FOUND) && !0 !== r.retryWithoutFilesync) return this.fileSyncer.resetSequentialSuccessfulSync(t.currentFile?.relativeWorkspacePath ?? ""), await this.streamCpp(t, {
                      ...r,
                      retryWithoutFilesync: !0
                    });
                  } else Sgr.info("CURSOR LOG: Error in streaming cpp (not connect error)", e);
                }
              })();
            } catch (t) {
              null != t.message && t.message.includes("ENHANCE_YOUR_CALM") && (Sgr.info("CURSOR LOG: Refreshing cpp client", r.generateUuid), this.aiConnectTransport.refresh()), Sgr.info("CURSOR LOG: Error in streaming cpp (setup call)", t.message);
            }
            var a;
            Sgr.info("CURSOR LOG: requestId", r.generateUuid, " ");
          }
        }
        cancelCpp(t) {
          this.abortCpp(t);
        }
        flushCpp(t) {
          const r = this.streams.find(r => r.generationUUID === t);
          if (void 0 === r) return this.succeeded.includes(t) ? {
            type: "success",
            buffer: ["m4CoTMbqtR9vV1zd"],
            modelInfo: void 0
          } : {
            type: "failure",
            reason: "stream not found"
          };
          if (performance.now() - (r?.startTime ?? 0) > 1e4) return this.streams = this.streams.filter(r => r.generationUUID !== t), {
            type: "failure",
            reason: "stream took too long"
          };
          const e = r.buffer;
          return r.buffer = [], this.succeeded.includes(t) && (this.streams = this.streams.filter(r => r.generationUUID !== t)), {
            type: "success",
            buffer: e,
            modelInfo: r?.modelInfo ?? void 0
          };
        }
        async getCppReport() {
          return {
            events: [...this.cppEvents].sort((t, r) => r.timestamp - t.timestamp)
          };
        }
      };
    Ugr.id = "cursor-retrieval";
    let Agr = Ugr;
    function Ogr(t) {
      const r = {};
      return t.split(",").forEach(t => {
        const [e, n] = t.split(";"),
          [s, i] = n.split("=");
        "dur" === s && (r[e.trim()] = parseFloat(i));
      }), r;
    }
    const Ngr = 256e3;
    class Mgr {
      constructor(t) {
        this.controlProvider = t, this.disposables = [], this.sessionEvents = [], this.runningPayloadSizeInBytes = 0, this.lastPerformanceNowTimestamp = 0, this.isFlushing = !1, this.disposables.push(o.cursor.registerExtHostEventLogger(this));
      }
      dispose() {
        this.flush(this.performanceNowTimestamp().performanceNow);
        for (const t of this.disposables) t.dispose();
      }
      async forceFlush() {
        this.isFlushing ? await new Promise(t => setTimeout(t, 3e3)) : await this.flush(this.performanceNowTimestamp().performanceNow);
      }
      isDebug() {
        const t = o.cursor.getCursorCreds()?.backendUrl;
        return (t?.includes("lclhst.build") || t?.includes("localhost")) ?? !1;
      }
      async recordExtHostEvent(t) {
        if (this.isDebug() && Jgr.info(`recordExtHostEvent: ${t.case}`), !0 !== o.cursor.getPrivacyMode()) try {
          if ("unknown" !== t.case) {
            t.case;
            throw new Error(`Unknown event case: ${t.case}`);
          }
        } catch (t) {}
      }
      performanceNowTimestamp() {
        const t = performance.timeOrigin - o.cursor.rendererPerformanceTimeOrigin;
        return {
          performanceNow: performance.now() + t,
          performanceTimeOrigin: o.cursor.rendererPerformanceTimeOrigin
        };
      }
      async appendCppTelemWithRetry(t, r = 2) {
        for (let e = 0; e <= r; e++) try {
          return await this.controlProvider.appendCppTelem(new Qsr(t).toBinary(), o.cursor.getPrivacyMode());
        } catch (t) {
          if (!(e < r)) throw this.isDebug() && Jgr.info(`Append threw error after ${r + 1} attempts`, t), t;
          this.isDebug() && Jgr.info(`Append threw error on attempt ${e + 1}, retrying...`, t), await new Promise(t => setTimeout(t, 1e3 * Math.pow(4, e)));
        }
      }
      async flush(t) {
        if (!this.isFlushing) {
          this.lastPerformanceNowTimestamp = t;
          try {
            if (this.isFlushing = !0, this.isDebug() && Jgr.info(`Preparing to flush ${this.sessionEvents.length} session events`), 0 === this.sessionEvents.length) return;
            const r = o.cursor.getCppSessionId();
            if (void 0 === r) return;
            this.isDebug() && Jgr.info(`Flushing ${this.sessionEvents.length} session events`);
            try {
              const e = this.sessionEvents;
              for (const r of e) r.performanceNowFlushTime = t;
              this.sessionEvents = [], this.runningPayloadSizeInBytes = 0;
              const n = {
                sessionId: r,
                timeOrigin: o.cursor.rendererPerformanceTimeOrigin,
                clientVersion: o.cursorVersion,
                clientCommit: o.cursor.productCommit,
                privacyModeStatus: this.getPrivacyModeStatus(),
                sessionEvents: e,
                modelUuid: "",
                modelChangesMayBeOutOfOrder: !1,
                relativePath: "",
                startingModelValue: void 0,
                startingModelVersion: void 0,
                changes: [],
                events: [],
                uri: ""
              };
              await this.appendCppTelemWithRetry(n);
            } catch (t) {}
          } finally {
            this.isFlushing = !1;
          }
        }
      }
      getPrivacyModeStatus() {
        const t = o.cursor.getPrivacyMode();
        return !0 === t ? Ysr.PRIVACY_ENABLED : !1 === t ? Ysr.EXPLICIT_NO_PRIVACY : Ysr.UNSPECIFIED;
      }
      shouldEarlyExit() {
        return this.sessionEvents.length > 5e3 || this.runningPayloadSizeInBytes > 128e4;
      }
      async recordEvent(t) {
        if (!0 === o.cursor.getPrivacyMode()) return void (this.isDebug() && Jgr.info("Not recording event because privacy mode is enabled"));
        if (!0 !== o.cursor.getCppTelemEnabled()) return void (this.isDebug() && Jgr.info("Not recording event because telemetry is not enabled"));
        if (this.shouldEarlyExit()) return void (this.isDebug() && Jgr.info("Not recording event because we are early exiting"));
        const r = this.performanceNowTimestamp(),
          e = {
            event: t,
            performanceNowTimestamp: r.performanceNow,
            performanceTimeOrigin: r.performanceTimeOrigin
          },
          n = new Vsr(e).toBinary().byteLength;
        n > 1e6 || (this.sessionEvents.push(new Vsr(e)), this.runningPayloadSizeInBytes += n, (this.sessionEvents.length > 1e3 || this.lastPerformanceNowTimestamp + 6e5 < r.performanceNow || this.runningPayloadSizeInBytes > Ngr) && this.flush(r.performanceNow));
      }
    }
    class $gr {
      constructor(t) {
        this.context = t, this._isEnabledFromServer = !1, this.credChangeCallbacks = [], this.credChangeTimeout = null, this.disposables = [], this.refresh(), this.disposables.push(o.cursor.onDidChangeCursorAuthToken(t => {
          this.refresh();
        }), o.cursor.onDidChangeCursorCreds(t => {
          this.refresh();
        })), this.refreshInterval = setInterval(() => this.refresh(), 3e4), Bgr.initialize(t);
      }
      dispose() {
        clearInterval(this.refreshInterval), this.credChangeTimeout && (clearTimeout(this.credChangeTimeout), this.credChangeTimeout = null);
        for (const t of this.disposables) t.dispose();
        this.disposables.length = 0;
      }
      getAccessToken() {
        const t = this.getGeoCppBackendUrl();
        return Bgr.getInstance().maybeGetSpoofedCppAccessToken(this._accessToken, t);
      }
      getGeoCppBackendUrl() {
        return this._geocppBackendUrl;
      }
      isFileSyncEnabled() {
        const t = "enabled" === o.cursor.getPrivateInferenceEnablement() && xgr("tab");
        return !gor && !t && this._isEnabledFromServer && (this._isFileSyncEnabled ?? !1) && (o.cursor.cppEnabled() ?? !0) && (r = o.cursor.cppConfig(), e = void 0 !== this._accessToken, n = function (t) {
          switch (t) {
            case "ultra":
            case "pro":
            case "pro_plus":
            case "enterprise":
            case "free_trial":
            case "pro_student":
            case "express":
            case "premium":
            case "plus":
            case "super":
            case "unified_ultra":
              return !0;
            default:
              return !1;
          }
        }(o.cursor.membershipType() ?? ior.FREE), void 0 !== r && !1 !== r.isOn && !(!1 === e || !1 === n && !r.shouldLetUserEnableCppEvenIfNotPro));
        var r, e, n;
      }
      isDevelopment() {
        return this._isDevelopment ?? !1;
      }
      refresh() {
        const t = this._accessToken,
          r = this._geocppBackendUrl;
        this._accessToken = o.cursor.getCursorAuthToken(), this._geocppBackendUrl = o.cursor.getCursorCreds()?.geoCppBackendUrl, this._isDevelopment = this.context.isDevelopment, this._isFileSyncEnabled = o.cursor.isFileSyncClientEnabled() || !this.isDevelopment(), this._accessToken === t && this._geocppBackendUrl === r || (this.credChangeTimeout && clearTimeout(this.credChangeTimeout), this.credChangeTimeout = setTimeout(() => {
          this.notifyCredChange(), this.credChangeTimeout = null;
        }, 1e3));
      }
      addCredChangeCallback(t) {
        this.credChangeCallbacks.push(t);
      }
      notifyCredChange() {
        for (const t of this.credChangeCallbacks) t();
      }
      set isEnabledFromServer(t) {
        this._isEnabledFromServer = t;
      }
      get fsConfig() {
        return this._fsConfig;
      }
      set fsConfig(t) {
        this._fsConfig = t;
      }
    }
    class Dgr extends Error {
      constructor(t) {
        super(t), this.name = "RateLimitError";
      }
    }
    class Fgr {
      constructor({
        rate: t = 10,
        capacity: r = 50,
        refillInterval: e = 1e3,
        maxFailures: n = 10,
        breakerResetTime: s = 3e5
      }) {
        this.rate = t, this.tokens = r, this.refillInterval = e, this.maxFailures = n, this.breakerResetTime = s, this.tokens = r, this.capacity = r, this.lastRefillTime = Date.now(), this.circuitBreakers = new Map();
      }
      updateConfig(t) {
        void 0 !== t && (this.rate = t.rateLimiterRps ?? this.rate, this.capacity = t.rateLimiterBurstCapacity ?? this.capacity, this.refillInterval = t.rateLimiterBreakerResetTimeMs ?? this.refillInterval, this.maxFailures = t.syncRetryMaxAttempts ?? this.maxFailures, this.breakerResetTime = t.rateLimiterBreakerResetTimeMs ?? this.breakerResetTime);
      }
      refillTokens() {
        const t = Date.now(),
          r = (t - this.lastRefillTime) / this.refillInterval * this.rate;
        this.tokens = Math.min(this.capacity, this.tokens + r), this.lastRefillTime = t;
      }
      checkCircuitBreaker(t) {
        const r = this.circuitBreakers.get(t);
        if (!r) return !1;
        return Date.now() - r.lastFailureTime > this.breakerResetTime ? (this.circuitBreakers.delete(t), !1) : r.failureCount >= this.maxFailures;
      }
      incrementFailure(t) {
        const r = this.circuitBreakers.get(t) || {
          failureCount: 0,
          lastFailureTime: 0
        };
        r.failureCount++, r.lastFailureTime = Date.now(), this.circuitBreakers.set(t, r);
      }
      executeForPath(t, r) {
        if (t = t ?? "", this.checkCircuitBreaker(t)) throw new Dgr(`Circuit breaker open for ${t} because it is rate limiting too often or is failing too often.`);
        if (this.refillTokens(), this.tokens < 1) throw this.incrementFailure(t), new Dgr("Rate limit exceeded");
        this.tokens -= 1;
        try {
          return r();
        } catch (r) {
          throw this.incrementFailure(t), r;
        }
      }
    }
    const Lgr = "x-fs-client-key";
    class Ggr {
      constructor(t, r) {
        this.config = t, this.aiConnectTransport = r, this.myUUID = (0, Rr.randomUUID)(), this.clientKey = Rr.randomBytes(32), this.config.addCredChangeCallback(() => this.initialize()), this.rateLimiter = new Fgr({
          rate: this.config.fsConfig?.rateLimiterRps ?? 10,
          capacity: this.config.fsConfig?.rateLimiterBurstCapacity ?? 100,
          breakerResetTime: this.config.fsConfig?.rateLimiterBreakerResetTimeMs ?? 3e5
        });
      }
      updateConfig(t) {
        this.rateLimiter.updateConfig(t);
      }
      async initialize() {
        try {
          await this.fsConfigUpdate();
        } catch (t) {
          throw d6t.error("Failed to initialize FileSyncClient", t), t;
        }
      }
      throwIfFSDisabled() {
        if (!this.config.isFileSyncEnabled()) throw new Error("File sync is disabled");
      }
      getFileSyncEncryptionHeader() {
        return {
          [Lgr]: this.clientKey.toString("hex")
        };
      }
      async syncFile(t) {
        const r = performance.now();
        try {
          this.throwIfFSDisabled();
          const e = this.aiConnectTransport.getFilesyncClient();
          return await this.rateLimiter.executeForPath(t.relativeWorkspacePath, async () => {
            const n = await e.fSSyncFile({
                uuid: this.myUUID,
                ...t
              }, {
                headers: this.getFileSyncEncryptionHeader()
              }),
              s = performance.now();
            return d6t.info(`Synced file ${t.relativeWorkspacePath} modelVersion=${t.modelVersion} in ${s - r}ms`), n;
          });
        } catch (r) {
          throw r instanceof Dgr && d6t.warn(`Rate limit exceeded for file sync: ${t.relativeWorkspacePath}`), r;
        }
      }
      async isEnabledForUserFromServer() {
        try {
          const t = this.aiConnectTransport.getFilesyncClient(),
            r = await t.fSIsEnabledForUser({
              uuid: this.myUUID
            });
          return r.enabled ? d6t.info("[ENABLED STATUS] Filesync enabled from server.") : d6t.info("[ENABLED STATUS] Filesync is NOT enabled from server."), r.enabled;
        } catch (t) {
          return d6t.error("Failed to check if file sync is enabled for user", JSON.stringify(t)), !1;
        }
      }
      async uploadFile(t) {
        const r = performance.now();
        try {
          this.throwIfFSDisabled();
          const e = this.aiConnectTransport.getFilesyncClient();
          return await this.rateLimiter.executeForPath(t.relativeWorkspacePath, async () => {
            const n = await e.fSUploadFile({
                uuid: this.myUUID,
                ...t
              }, {
                headers: this.getFileSyncEncryptionHeader()
              }),
              s = performance.now();
            return d6t.info(`Uploaded file ${t.relativeWorkspacePath} modelVersion=${t.modelVersion} in ${s - r}ms`), n;
          });
        } catch (r) {
          throw r instanceof Dgr && d6t.warn(`Rate limit exceeded for file sync: ${t.relativeWorkspacePath}`), r;
        }
      }
      async fsConfig() {
        const t = performance.now();
        try {
          this.throwIfFSDisabled();
          const r = this.aiConnectTransport.getFilesyncClient(),
            e = await r.fSConfig({}),
            n = performance.now() - t;
          return d6t.info(`Fetched fsConfig in ${n}ms`), d6t.info("FSConfig response:", JSON.stringify(e)), e;
        } catch (t) {
          throw d6t.error("Failed to fetch fsConfig", t), t;
        }
      }
      async fsConfigUpdate() {
        const t = await this.isEnabledForUserFromServer();
        this.config.isEnabledFromServer = t;
        try {
          const t = await this.fsConfig();
          this.config.fsConfig = t;
        } catch (t) {
          d6t.error("Failed to fetch fsConfig", t), this.config.fsConfig = void 0;
        }
      }
    }
    var zgr = e(1607);
    const Kgr = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date,
      jgr = new Set(),
      Vgr = "object" == typeof process && process ? process : {},
      Hgr = (t, r, e, n) => {
        "function" == typeof Vgr.emitWarning ? Vgr.emitWarning(t, r, e, n) : console.error(`[${e}] ${r}: ${t}`);
      };
    let Wgr = globalThis.AbortController,
      Qgr = globalThis.AbortSignal;
    if (void 0 === Wgr) {
      Qgr = class {
        onabort;
        _onabort = [];
        reason;
        aborted = !1;
        addEventListener(t, r) {
          this._onabort.push(r);
        }
      }, Wgr = class {
        constructor() {
          r();
        }
        signal = new Qgr();
        abort(t) {
          if (!this.signal.aborted) {
            this.signal.reason = t, this.signal.aborted = !0;
            for (const r of this.signal._onabort) r(t);
            this.signal.onabort?.(t);
          }
        }
      };
      let t = "1" !== Vgr.env?.LRU_CACHE_IGNORE_AC_WARNING;
      const r = () => {
        t && (t = !1, Hgr("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", r));
      };
    }
    Symbol("type");
    const Ygr = t => t && t === Math.floor(t) && t > 0 && isFinite(t),
      Xgr = t => Ygr(t) ? t <= Math.pow(2, 8) ? Uint8Array : t <= Math.pow(2, 16) ? Uint16Array : t <= Math.pow(2, 32) ? Uint32Array : t <= Number.MAX_SAFE_INTEGER ? Zgr : null : null;
    class Zgr extends Array {
      constructor(t) {
        super(t), this.fill(0);
      }
    }
    class t_r {
      heap;
      length;
      static #t = !1;
      static create(t) {
        const r = Xgr(t);
        if (!r) return [];
        t_r.#t = !0;
        const e = new t_r(t, r);
        return t_r.#t = !1, e;
      }
      constructor(t, r) {
        if (!t_r.#t) throw new TypeError("instantiate Stack using Stack.create(n)");
        this.heap = new r(t), this.length = 0;
      }
      push(t) {
        this.heap[this.length++] = t;
      }
      pop() {
        return this.heap[--this.length];
      }
    }