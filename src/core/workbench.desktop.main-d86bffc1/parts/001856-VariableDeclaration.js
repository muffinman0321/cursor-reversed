var U5h,
  ZPo,
  QPo,
  $5h,
  IL_ = W({
    "shellToolCallHandler.js"() {
      "use strict";

      I(), ti(), uu(), qm(), we(), Ls(), l4c(), rg(), Sn(), Ks(), U5h = 50, ZPo = 1e3, QPo = 512 * 1024, $5h = class {
        constructor(e) {
          this.context = e, this.bufferedOutputByCallId = new Map(), this.bubbleIdByCallId = new Map(), this.backgroundTerminalListenersByCallId = new fo(), this._isDisposed = !1, this.disableTerminalOutputUiStreaming = this.readDisableTerminalOutputUiStreaming(), q5e(this);
        }
        dispose() {
          if (!this._isDisposed) {
            this._isDisposed = !0, DCe(this);
            for (const e of this.bufferedOutputByCallId.values()) e.flushTimeout !== null && (clearTimeout(e.flushTimeout), e.flushTimeout = null);
            this.bufferedOutputByCallId.clear(), this.bubbleIdByCallId.clear(), this.backgroundTerminalListenersByCallId.dispose();
          }
        }
        getScrollbackLimit() {
          try {
            return this.context.instantiationService.invokeFunction(t => t.get(qt)).getValue("terminal.integrated.scrollback") || ZPo;
          } catch {
            return ZPo;
          }
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        async getBubbleForCall(e, t) {
          const n = this.bubbleIdByCallId.get(t);
          if (n !== void 0) {
            const r = e.getBubbleData(n);
            if (r?.toolCallId === t) return {
              bubbleId: n,
              bubbleData: r
            };
            this.bubbleIdByCallId.delete(t);
          }
          const i = await e.getHydratedBubbleByToolCallId(t);
          return i !== void 0 && this.bubbleIdByCallId.set(t, i.bubbleId), i;
        }
        async handlePartialToolCall(e, t) {
          await this.upsertShellToolCallBubble(e, t, "loading");
        }
        async handleToolCallDelta(e, t, n) {
          const i = this.getToolFormer(),
            r = await this.getBubbleForCall(i, n);
          if (!r) return;
          const {
            bubbleId: s,
            bubbleData: o
          } = r;
          let a = "",
            c = "";
          t.delta.case === "stdout" ? a = t.delta.value.content : t.delta.case === "stderr" && (c = t.delta.value.content);
          const l = this.getRunningAdditionalData(o.additionalData);
          l && i.setBubbleData(s, {
            additionalData: l
          }), !(this.disableTerminalOutputUiStreaming && (a || c)) && this.bufferOutputDelta(n, a + c);
        }
        getOrCreateBufferedOutput(e, t = "") {
          let n = this.bufferedOutputByCallId.get(e);
          return n || (n = {
            output: t,
            pendingOutput: "",
            flushTimeout: null
          }, this.bufferedOutputByCallId.set(e, n)), n;
        }
        seedBufferedOutput(e, t) {
          const n = this.getOrCreateBufferedOutput(e);
          n.output = B5h(t, this.getScrollbackLimit()), n.pendingOutput = "", n.flushTimeout !== null && (clearTimeout(n.flushTimeout), n.flushTimeout = null);
        }
        bufferOutputDelta(e, t) {
          if (t === "") return;
          const n = this.getOrCreateBufferedOutput(e);
          n.pendingOutput += t, n.flushTimeout === null && (n.flushTimeout = setTimeout(() => {
            this.flushBufferedOutput(e);
          }, U5h));
        }
        async flushBufferedOutput(e) {
          if (this._isDisposed) return;
          const t = this.bufferedOutputByCallId.get(e);
          t && (t.flushTimeout !== null && (clearTimeout(t.flushTimeout), t.flushTimeout = null), t.pendingOutput !== "" && (t.output += t.pendingOutput, t.pendingOutput = "", t.output = B5h(t.output, this.getScrollbackLimit()), await this.updateToolResult(e, t.output)));
        }
        cleanupBufferedOutput(e) {
          const t = this.bufferedOutputByCallId.get(e);
          t && (t.flushTimeout !== null && clearTimeout(t.flushTimeout), this.bufferedOutputByCallId.delete(e)), this.bubbleIdByCallId.delete(e);
        }
        disposeBackgroundTerminalStreaming(e) {
          this.backgroundTerminalListenersByCallId.deleteAndDispose(e);
        }
        setBackgroundTerminalListeners(e, t) {
          const n = T_(...t);
          if (this._isDisposed) {
            n.dispose();
            return;
          }
          this.backgroundTerminalListenersByCallId.set(e, n);
        }
        mergeOverlappingOutput(e, t) {
          if (!e) return t;
          if (!t || e.includes(t)) return e;
          if (t.includes(e)) return t;
          const n = Math.min(e.length, t.length);
          for (let i = n; i > 0; i--) if (e.slice(-i) === t.slice(0, i)) return e + t.slice(i);
          return e + t;
        }
        getBackgroundStreamingSeed(e) {
          const t = e.stripFirstEchoedCommand ? this.stripLeadingEchoedCommand(e.terminalReplay, e.command) : e.terminalReplay,
            n = t.length > 0;
          return {
            seededOutput: this.mergeOverlappingOutput(e.initialOutput, t),
            shouldStripFirstLiveChunk: e.stripFirstEchoedCommand && !n
          };
        }
        startBackgroundTerminalStreaming(e) {
          if (this.disableTerminalOutputUiStreaming) return e.initialOutput;
          const t = this.context.composerDataHandle.data.composerId,
            n = this.context.instantiationService.invokeFunction(s => s.get(Af)),
            i = s => {
              if (!s) return e.initialOutput;
              const {
                seededOutput: o,
                shouldStripFirstLiveChunk: a
              } = this.getBackgroundStreamingSeed({
                initialOutput: e.initialOutput,
                terminalReplay: s.initialDataEvents?.join("") ?? "",
                command: e.command,
                stripFirstEchoedCommand: e.stripFirstEchoedCommand
              });
              this.seedBufferedOutput(e.callId, o);
              let c = a;
              const l = s.onData(h => {
                  if (!h) return;
                  let p = h;
                  c && (c = !1, p = this.stripLeadingEchoedCommand(h, e.command)), p && this.bufferOutputDelta(e.callId, p);
                }),
                u = s.onExit(() => {
                  this.flushBufferedOutput(e.callId), this.cleanupBufferedOutput(e.callId), this.disposeBackgroundTerminalStreaming(e.callId);
                });
              return this.setBackgroundTerminalListeners(e.callId, [l, u]), o;
            },
            r = n.findTerminalByMetadata(t, s => s?.backgroundShellId === e.backgroundShellId);
          if (!r) {
            const s = n.onDidChangeInstances(() => {
              const o = n.findTerminalByMetadata(t, c => c?.backgroundShellId === e.backgroundShellId);
              if (!o) return;
              s.dispose();
              const a = i(o);
              a !== e.initialOutput && this.updateToolResult(e.callId, a);
            });
            return this.setBackgroundTerminalListeners(e.callId, [s]), e.initialOutput;
          }
          return i(r);
        }
        readDisableTerminalOutputUiStreaming() {
          try {
            return this.context.instantiationService.invokeFunction(t => t.get(zr)).checkFeatureGate("disable_terminal_output_ui_streaming", {
              disableExposureLog: !1
            });
          } catch {
            return !1;
          }
        }
        getRenderedBubbleOutput(e) {
          return e?.output || e?.outputRaw || "";
        }
        stripLeadingEchoedCommand(e, t) {
          if (!e || !t) return e;
          const n = F4g(tue(e)).replace(/\r\n/g, `
`),
            [i = ""] = n.split(`
`),
            r = i.trim(),
            s = t.trim();
          if (!(r === s || r === `$ ${s}` || r.endsWith(`$ ${s}`))) return e;
          const a = e.indexOf(`
`);
          return a === -1 ? "" : e.slice(a + 1);
        }
        combineShellOutput(e) {
          if (e.interleavedOutput) return e.interleavedOutput;
          const t = e.stdout || "",
            n = e.stderr || "";
          return n ? t ? `${t}
${n}` : n : t;
        }
        async updateToolResult(e, t) {
          const n = this.getToolFormer(),
            r = (await this.getBubbleForCall(n, e))?.bubbleData.result;
          n.handleToolResult(new PR({
            tool: ct.RUN_TERMINAL_COMMAND_V2,
            toolCallId: e,
            result: {
              case: "runTerminalCommandV2Result",
              value: new Iq({
                output: t,
                exitCode: r?.exitCode ?? 0,
                rejected: r?.rejected ?? !1,
                backgroundShellId: r?.backgroundShellId
              })
            }
          }), e, !1);
        }
        isTerminalDoneStatus(e) {
          return e === "success" || e === "error" || e === "cancelled" || e === "rejected" || e === "skipped";
        }
        getLoadingAdditionalData(e) {
          const t = e?.status;
          if (!(t === "pending" || t === "running" || this.isTerminalDoneStatus(t))) return {
            status: "loading",
            startedAtMs: void 0
          };
        }
        getRunningAdditionalData(e) {
          const t = e?.status;
          if (!(t === "running" && e?.startedAtMs !== void 0 || this.isTerminalDoneStatus(t))) return {
            status: "running",
            startedAtMs: e?.startedAtMs ?? Date.now()
          };
        }
        async upsertShellToolCallBubble(e, t, n) {
          const i = e.tool.value,
            r = this.getToolFormer(),
            s = i.args,
            o = s?.isBackground ?? !1,
            a = s?.command ?? "",
            c = s !== void 0 ? new V1e({
              command: s.command,
              cwd: s.workingDirectory,
              isBackground: o,
              requireUserApproval: !1,
              options: s.timeout ? new PDn({
                timeout: s.timeout
              }) : void 0,
              parsingResult: s.parsingResult,
              requestedSandboxPolicy: s.requestedSandboxPolicy,
              commandDescription: s?.description ?? i?.description,
              classifierResult: s.classifierResult
            }) : void 0,
            l = await this.getBubbleForCall(r, t);
          bh(() => {
            let u = l?.bubbleId,
              h = l?.bubbleData;
            if (h !== void 0 && h.tool !== ct.RUN_TERMINAL_COMMAND_V2) return;
            u === void 0 && (u = r.getOrCreateBubbleId({
              toolCallId: t,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.RUN_TERMINAL_COMMAND_V2,
              name: "run_terminal_command_v2",
              params: c !== void 0 ? {
                case: "runTerminalCommandV2Params",
                value: c
              } : void 0,
              rawArgs: "",
              toolCall: e
            }), this.bubbleIdByCallId.set(t, u), h = r.getBubbleData(u));
            const p = h?.additionalData,
              g = n === "running" ? this.getRunningAdditionalData(p) : this.getLoadingAdditionalData(p);
            r.setBubbleData(u, {
              params: c,
              ...(g ? {
                additionalData: g
              } : {})
            });
          });
        }
        async handleToolCallStarted(e, t) {
          await this.upsertShellToolCallBubble(e, t, "running");
        }
        async handleToolCallCompleted(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer();
          let r = await this.getBubbleForCall(i, t);
          if (!r && (await this.handleToolCallStarted(e, t), r = await this.getBubbleForCall(i, t), !r)) return;
          const {
            bubbleId: s,
            bubbleData: o
          } = r;
          await this.flushBufferedOutput(t);
          const a = i.getBubbleData(s) ?? o,
            c = this.getRenderedBubbleOutput(a.result);
          this.cleanupBufferedOutput(t);
          const l = n.args,
            u = n.result?.result?.case === "spawnError" || n.result?.result?.case === "timeout" || n.result?.result?.case === "rejected" || n.result?.result?.case === "permissionDenied" || n.result?.result?.case === "success" || n.result?.result?.case === "failure" ? n.result.result.value.command : void 0,
            h = (l?.command || u || "").trim();
          let p;
          if (n.result?.result?.case === "success" || n.result?.result?.case === "failure") {
            const g = n.result.result.value;
            g.stdout && g.stdout === g.interleavedOutput && (g.stdout = g.interleavedOutput);
            const f = this.combineShellOutput({
                stdout: g.stdout,
                stderr: g.stderr,
                interleavedOutput: g.interleavedOutput
              }) || c,
              v = n.result.result.case === "success" && g.exitCode === 0;
            p = g.exitCode;
            const b = n.result.result.case === "success" ? n.result.result.value.shellId : void 0,
              y = b !== void 0 && b !== 0 ? b : void 0;
            let w = f;
            y !== void 0 && (this.disposeBackgroundTerminalStreaming(t), w = this.startBackgroundTerminalStreaming({
              callId: t,
              backgroundShellId: y,
              initialOutput: f,
              command: h,
              stripFirstEchoedCommand: !0
            }));
            const E = new Iq({
              output: w,
              exitCode: g.exitCode,
              rejected: !1,
              backgroundShellId: y,
              poppedOutIntoBackground: y !== void 0,
              isRunningInBackground: y !== void 0,
              notInterrupted: !0
            });
            bh(() => {
              o.additionalData?.status !== "cancelled" && i.setBubbleData(s, {
                additionalData: {
                  status: v ? "success" : "error"
                }
              }), i.handleToolResult(new PR({
                tool: ct.RUN_TERMINAL_COMMAND_V2,
                toolCallId: t,
                result: {
                  case: "runTerminalCommandV2Result",
                  value: E
                }
              }), t, !0);
            });
          } else if (n.result?.result?.case === "spawnError") {
            const g = n.result.result.value,
              f = "The shell command returned no exit status, so its result is unknown \u2014 do not assume it ran or succeeded. If this repeats, the execution environment may need to be restarted.",
              v = (g.command || h).trim(),
              b = g.error || "Failed to spawn command",
              y = v.length > 0 ? `${b}: ${v}` : b,
              w = g.error.startsWith(f) ? g.error : y;
            bh(() => {
              const E = a.params,
                x = E instanceof V1e ? E.clone() : new V1e({
                  command: v,
                  cwd: g.workingDirectory || l?.workingDirectory || "",
                  requireUserApproval: !1
                });
              v.length > 0 && (x.command = v), g.workingDirectory && (x.cwd = g.workingDirectory), i.setBubbleData(s, {
                params: x,
                additionalData: {
                  status: "error"
                }
              }), i.handleToolResult(new PR({
                tool: ct.RUN_TERMINAL_COMMAND_V2,
                toolCallId: t,
                error: {
                  clientVisibleErrorMessage: y,
                  modelVisibleErrorMessage: w,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: g.error
                }
              }), t, !0);
            });
          } else if (n.result?.result?.case === "timeout") {
            const g = n.result.result.value,
              f = g.timeoutMs,
              v = (g.command || h).trim(),
              b = typeof f == "number" && f > 0 ? EL_(f) : void 0,
              y = b ? `Timed out after ${b}` : "Command execution timed out",
              w = v.length > 0 ? `${y}: ${v}` : y,
              E = w;
            bh(() => {
              const x = a.params,
                A = x instanceof V1e ? x.clone() : new V1e({
                  command: v,
                  cwd: g.workingDirectory || l?.workingDirectory || "",
                  requireUserApproval: !1
                });
              v.length > 0 && (A.command = v), g.workingDirectory && (A.cwd = g.workingDirectory), i.setBubbleData(s, {
                params: A,
                additionalData: {
                  status: "error"
                }
              }), i.handleToolResult(new PR({
                tool: ct.RUN_TERMINAL_COMMAND_V2,
                toolCallId: t,
                error: {
                  clientVisibleErrorMessage: w,
                  modelVisibleErrorMessage: E,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: w
                }
              }), t, !0);
            });
          } else if (n.result?.result?.case === "rejected") {
            const g = n.result.result.value;
            bh(() => {
              i.setBubbleData(s, {
                additionalData: {
                  status: "rejected"
                }
              }), i.handleToolResult(new PR({
                tool: ct.RUN_TERMINAL_COMMAND_V2,
                toolCallId: t,
                result: {
                  case: "runTerminalCommandV2Result",
                  value: new Iq({
                    output: `Rejected: ${g.reason}`,
                    exitCode: 1,
                    rejected: !0
                  })
                }
              }), t, !0);
            });
          } else if (n.result?.result?.case === "permissionDenied") {
            const f = n.result.result.value.error || "Permission denied",
              v = `Permission denied: ${f}`;
            bh(() => {
              i.setBubbleData(s, {
                additionalData: {
                  status: "error"
                }
              }), i.handleToolResult(new PR({
                tool: ct.RUN_TERMINAL_COMMAND_V2,
                toolCallId: t,
                error: {
                  clientVisibleErrorMessage: v,
                  modelVisibleErrorMessage: v,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: f
                }
              }), t, !0);
            });
          }
        }
      };
    }
  }),
  xL_ = W({
    "index.js"() {
      "use strict";

      I(), IL_();
    }
  }),
  H5h,
  W5h,
  AL_ = W({
    "editToolCallHandler.js"() {
      "use strict";

      I(), E1(), uu(), qm(), di(), rl(), cae(), Ty(), Vn(), k1h(), we(), Jt(), ro(), H5h = 250, W5h = class {
        constructor(e) {
          this.context = e, this.bufferedStreamingContentByCallId = new Map(), this.dirtyStreamingContentCallIds = new Set(), this.streamingContentFlushFrame = new on(), this.streamingContentMaxDelayTimeout = null, this._isDisposed = !1, q5e(this);
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, DCe(this), this.streamingContentFlushFrame.dispose(), this.clearBufferedStreamingContentMaxDelayTimeout(), this.dirtyStreamingContentCallIds.clear(), this.bufferedStreamingContentByCallId.clear());
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        async handlePartialToolCall(e, t) {
          await this.handleToolCallStarted(e, t);
        }
        async handleToolCallDelta(e, t, n) {
          if (this._isDisposed) return;
          const i = t.streamContentDelta;
          if (!i) return;
          const r = this.getToolFormer();
          let s = r.getBubbleIdByToolCallId(n);
          if (!s) {
            const o = !!this.context.composerDataHandle.data.createdFromBackgroundAgent?.bcId;
            s = r.getOrCreateBubbleId({
              toolCallId: n,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: ct.EDIT_FILE_V2,
              name: "edit_file_v2",
              params: {
                case: "editFileV2Params",
                value: new ute({
                  relativeWorkspacePath: void 0,
                  noCodeblock: !0,
                  streamingContent: i,
                  cloudAgentEdit: o
                })
              }
            });
            return;
          }
          this.bufferStreamingContentDelta(n, i);
        }
        getOrCreateBufferedStreamingContent(e) {
          let t = this.bufferedStreamingContentByCallId.get(e);
          return t || (t = {
            pendingContent: ""
          }, this.bufferedStreamingContentByCallId.set(e, t)), t;
        }
        bufferStreamingContentDelta(e, t) {
          const n = this.getOrCreateBufferedStreamingContent(e);
          n.pendingContent += t, this.dirtyStreamingContentCallIds.add(e), this.scheduleBufferedStreamingContentFlush();
        }
        scheduleBufferedStreamingContentFlush() {
          this.streamingContentFlushFrame.value || (this.streamingContentFlushFrame.value = E_(rn, () => {
            this.streamingContentFlushFrame.clear(), this.clearBufferedStreamingContentMaxDelayTimeout(), this.flushDirtyBufferedStreamingContent();
          })), this.streamingContentMaxDelayTimeout === null && (this.streamingContentMaxDelayTimeout = setTimeout(() => {
            this.clearBufferedStreamingContentFlushFrame(), this.streamingContentMaxDelayTimeout = null, this.flushDirtyBufferedStreamingContent();
          }, H5h));
        }
        flushDirtyBufferedStreamingContent() {
          if (this._isDisposed) return;
          const e = [...this.dirtyStreamingContentCallIds];
          this.dirtyStreamingContentCallIds.clear();
          for (const t of e) this.flushBufferedStreamingContent(t);
        }
        clearBufferedStreamingContentFlushFrame() {
          this.streamingContentFlushFrame.clear();
        }
        clearBufferedStreamingContentMaxDelayTimeout() {
          this.streamingContentMaxDelayTimeout !== null && (clearTimeout(this.streamingContentMaxDelayTimeout), this.streamingContentMaxDelayTimeout = null);
        }
        flushBufferedStreamingContent(e) {
          if (this._isDisposed) return;
          this.dirtyStreamingContentCallIds.delete(e);
          const t = this.bufferedStreamingContentByCallId.get(e);
          if (!t || t.pendingContent === "") return;
          const n = t.pendingContent;
          t.pendingContent = "";
          const i = this.getToolFormer(),
            r = i.getBubbleIdByToolCallId(e);
          if (!r) {
            t.pendingContent = n + t.pendingContent;
            return;
          }
          const s = i.getBubbleData(r);
          if (!s) {
            t.pendingContent = n + t.pendingContent;
            return;
          }
          if (s.status !== "loading") {
            this.cleanupBufferedStreamingContent(e);
            return;
          }
          const o = s?.params?.streamingContent ?? "";
          i.setBubbleData(r, {
            params: new ute({
              ...s?.params,
              streamingContent: o + n
            })
          });
        }
        cleanupBufferedStreamingContent(e) {
          this.dirtyStreamingContentCallIds.delete(e), this.bufferedStreamingContentByCallId.delete(e);
        }
        async handleToolCallStarted(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer(),
            r = i.getBubbleIdByToolCallId(t),
            s = n.args?.path;
          if (r) {
            if (s) {
              const a = i.getBubbleData(r);
              i.setBubbleData(r, {
                params: new ute({
                  ...a?.params,
                  relativeWorkspacePath: s
                })
              });
            }
            return;
          }
          if (!s) return;
          const o = !!this.context.composerDataHandle.data.createdFromBackgroundAgent?.bcId;
          i.getOrCreateBubbleId({
            toolCallId: t,
            toolIndex: 0,
            modelCallId: "",
            toolCallType: ct.EDIT_FILE_V2,
            name: "edit_file_v2",
            params: {
              case: "editFileV2Params",
              value: new ute({
                relativeWorkspacePath: s,
                noCodeblock: !0,
                streamingContent: n.args?.streamContent,
                cloudAgentEdit: o
              })
            },
            toolCall: e
          });
        }
        async handleToolCallCompleted(e, t) {
          const n = e.tool.value,
            i = this.context.instantiationService.invokeFunction(g => g.get(ei)),
            r = this.getToolFormer(),
            s = this.context.instantiationService.invokeFunction(g => g.get(Qs));
          let o = r.getBubbleIdByToolCallId(t);
          if (!o && (await this.handleToolCallStarted(e, t), o = r.getBubbleIdByToolCallId(t), !o)) {
            this.cleanupBufferedStreamingContent(t);
            return;
          }
          this.flushBufferedStreamingContent(t);
          const a = eTt(n.args?.path || "", i, this.context.composerDataHandle.data);
          let c, l;
          const u = n.result?.result?.case;
          if (u === "success") {
            const g = n.result.result.value,
              f = r.getBubbleData(o),
              {
                beforeContent: v,
                afterContent: b,
                precomputedDiff: y,
                usedDiffFallback: w
              } = VTo({
                beforeFullFileContent: g.beforeFullFileContent,
                afterFullFileContent: g.afterFullFileContent,
                diffString: g.diffString,
                streamingDiffString: f?.params?.streamingContent ?? n.args?.streamContent
              }),
              x = g.beforeFullFileContent === void 0 && b !== void 0 || !w || y?.lines.every(B => B.type === "added") === !0,
              A = b !== void 0 && g.beforeFullFileContent === void 0 && x,
              M = v ?? (A ? "" : void 0);
            c = v, l = b;
            const D = a?.toString(),
              L = this.context.instantiationService.invokeFunction(B => B.get(_n));
            let O;
            if (M !== void 0) {
              const B = t7e.serialize(M);
              O = `composer.content.${av(await Poe(B))}`, (await L.cursorDiskKVGet(O)) === void 0 && (await L.cursorDiskKVSet(O, M));
            }
            let F;
            if (b !== void 0) {
              const B = t7e.serialize(b);
              F = `composer.content.${av(await Poe(B))}`, (await L.cursorDiskKVGet(F)) === void 0 && (await L.cursorDiskKVSet(F, b));
            }
            A && a && D && s.updateComposerDataSetStore(this.context.composerDataHandle, B => B("newlyCreatedFiles", G => [...G.filter(j => j.uri.toString() !== D), {
              uri: a
            }])), r.setBubbleData(o, {
              status: "completed",
              params: new ute({
                ...f?.params,
                streamingContent: void 0
              }),
              result: new QPe({
                beforeContentId: O,
                afterContentId: F
              }),
              ...(w && y ? {
                additionalData: {
                  ...f?.additionalData,
                  precomputedDiff: y
                }
              } : {})
            });
            const H = n.args?.path;
            H && this.context.onEditToolCallCompleted && this.context.onEditToolCallCompleted({
              relativePath: H
            });
          } else {
            let g,
              f = "error";
            switch (u) {
              case "fileNotFound":
                g = `File not found: ${n.result.result.value.path}`;
                break;
              case "readPermissionDenied":
                g = `Read permission denied: ${n.result.result.value.path}`;
                break;
              case "writePermissionDenied":
                g = `Write permission denied: ${n.result.result.value.path}`;
                break;
              case "rejected":
                g = `Edit rejected: ${n.result.result.value.reason}`, f = "cancelled";
                break;
              case "error":
                g = n.result.result.value.error || "Unknown error";
                break;
            }
            if (g) {
              const v = r.getBubbleData(o);
              r.setBubbleData(o, {
                status: f,
                params: new ute({
                  ...v?.params,
                  streamingContent: void 0
                }),
                additionalData: v?.additionalData,
                error: new loe({
                  clientVisibleErrorMessage: g,
                  modelVisibleErrorMessage: g
                })
              });
            }
          }
          this.cleanupBufferedStreamingContent(t);
          const h = this.context.instantiationService.invokeFunction(g => g.get(Hh)),
            p = s.getLastHumanBubbleId(this.context.composerDataHandle) ?? "";
          h.handleAiEditToolCallFinished({
            composerId: this.context.composerDataHandle.data.composerId,
            humanBubbleId: p,
            uri: a,
            beforeContent: c,
            afterContent: l
          });
        }
      };
    }
  }),
  RL_ = W({
    "index.js"() {
      "use strict";

      I(), AL_();
    }
  }),
  G5h,
  ML_ = W({
    "todoToolCallHandler.js"() {
      "use strict";

      I(), uu(), qm(), ZG(), G5h = class {
        constructor(e) {
          this.context = e;
        }
        getToolFormer() {
          const t = this.context.composerDataHandle.data.capabilities.find(n => n.type === fs.TOOL_FORMER);
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        convertTodoStatus(e) {
          switch (e) {
            case 1:
              return "pending";
            case 2:
              return "in_progress";
            case 3:
              return "completed";
            case 4:
              return "cancelled";
            default:
              return "pending";
          }
        }
        async handlePartialToolCall(e, t) {
          await this.handleToolCallStarted(e, t);
        }
        async handleToolCallDelta(e, t, n) {}
        async handleToolCallStarted(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer(),
            r = n.args?.todos || [],
            s = n.args?.merge ?? !0,
            o = this.context.composerDataHandle.data.todos || [],
            a = r.map(u => {
              const h = o.find(p => p.id === u.id);
              return new Dx({
                id: u.id,
                content: u.content || h?.content || "",
                status: this.convertTodoStatus(u.status),
                dependencies: u.dependencies
              });
            }),
            c = new Akt({
              todos: a,
              merge: s
            });
          let l = i.getBubbleIdByToolCallId(t);
          if (l || (l = i.getOrCreateBubbleId({
            toolCallId: t,
            toolIndex: 0,
            modelCallId: "",
            toolCallType: ct.TODO_WRITE,
            name: "todo_write",
            params: {
              case: "todoWriteParams",
              value: c
            },
            toolCall: e
          })), a.length > 0) {
            const h = i.getBubbleData(l)?.result?.finalTodos || [],
              p = s ? [...h, ...a] : a;
            i.handleToolResult(new PR({
              tool: ct.TODO_WRITE,
              toolCallId: t,
              result: {
                case: "todoWriteResult",
                value: new QUe({
                  success: !0,
                  finalTodos: p,
                  readyTaskIds: [],
                  needsInProgressTodos: !1,
                  wasMerge: s
                })
              }
            }), t, !1);
          }
        }
        async handleToolCallCompleted(e, t) {
          const n = e.tool.value,
            i = this.getToolFormer(),
            r = this.context.instantiationService.invokeFunction(o => o.get(gz));
          if (i.getBubbleIdByToolCallId(t)) {
            if (n.result?.result?.case === "success") {
              const o = n.result.result.value,
                a = n.args?.merge ?? !0,
                c = this.context.composerDataHandle.data.todos || [],
                l = o.todos?.map(f => {
                  const v = c.find(b => b.id === f.id);
                  return new Dx({
                    id: f.id,
                    content: f.content || v?.content || "",
                    status: this.convertTodoStatus(f.status),
                    dependencies: f.dependencies
                  });
                }) || [],
                u = a ? (() => {
                  const f = new Map(c.map(v => [v.id, v]));
                  for (const v of l) f.set(v.id, v);
                  return Array.from(f.values());
                })() : l,
                h = this.context.composerDataHandle.data.composerId,
                p = new Map();
              for (const f of l) p.set(f.id, f.status);
              await r.syncTodoUpdatesToFile(h, p);
              const g = new QUe({
                success: !0,
                finalTodos: u,
                readyTaskIds: [],
                needsInProgressTodos: !1,
                wasMerge: a
              });
              i.handleToolResult(new PR({
                tool: ct.TODO_WRITE,
                toolCallId: t,
                result: {
                  case: "todoWriteResult",
                  value: g
                }
              }), t, !0), this.context.onTodoToolCallCompleted?.();
            } else if (n.result?.result?.case === "error") {
              const o = n.result.result.value;
              i.handleToolResult(new PR({
                tool: ct.TODO_WRITE,
                toolCallId: t,
                error: {
                  clientVisibleErrorMessage: "Todo update failed",
                  modelVisibleErrorMessage: `Todo update failed: ${o.error}`,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: o.error
                }
              }), t, !0);
            }
          }
        }
      };
    }
  }),
  DL_ = W({
    "index.js"() {
      "use strict";

      I(), ML_();
    }
  });
function JPo({
  parentComposerId: e,
  toolCallId: t,
  step: n
}) {
  return `${e}:${t}:${n}`;
}
function j5h(e, t) {
  return e.getObject(Crr, 0, []).includes(JPo(t));
}
function V5h(e, t) {
  const n = e.getObject(Crr, 0, []);
  e.store(Crr, [...n, JPo(t)].slice(-z5h), 0, 1);
}
function PL_(e) {
  if (!(e.kind !== "subagent" || e.reason === "task_progress" || !e.toolCallId)) return {
    parentComposerId: e.composerId,
    toolCallId: e.toolCallId,
    childComposerId: e.subagentId ?? e.taskId,
    status: e.status === "success" ? "completed" : e.status,
    summary: e.status === "success" ? e.detail : void 0,
    errorMessage: e.status === "error" ? e.detail : void 0
  };
}
function q5h(e) {
  let t;
  return {
    run: async n => {
      t ??= e.createInstance(Err), await t.run(n);
    }
  };
}