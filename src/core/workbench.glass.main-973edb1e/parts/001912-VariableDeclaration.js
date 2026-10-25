var m3f,
  obl,
  abl,
  f3f,
  Gs0 = L({
    "shellToolCallHandler.js"() {
      "use strict";

      E(), _i(), Lu(), og(), Ve(), Da(), amd(), xv(), ur(), bs(), m3f = 50, obl = 1e3, abl = 512 * 1024, f3f = class {
        constructor(t) {
          this.context = t, this.bufferedOutputByCallId = new Map(), this.bubbleIdByCallId = new Map(), this.backgroundTerminalListenersByCallId = new ua(), this._isDisposed = !1, this.disableTerminalOutputUiStreaming = this.readDisableTerminalOutputUiStreaming(), qet(this);
        }
        dispose() {
          if (!this._isDisposed) {
            this._isDisposed = !0, LOe(this);
            for (const t of this.bufferedOutputByCallId.values()) t.flushTimeout !== null && (clearTimeout(t.flushTimeout), t.flushTimeout = null);
            this.bufferedOutputByCallId.clear(), this.bubbleIdByCallId.clear(), this.backgroundTerminalListenersByCallId.dispose();
          }
        }
        getScrollbackLimit() {
          try {
            return this.context.instantiationService.invokeFunction(e => e.get(fi)).getValue("terminal.integrated.scrollback") || obl;
          } catch {
            return obl;
          }
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        async getBubbleForCall(t, e) {
          const n = this.bubbleIdByCallId.get(e);
          if (n !== void 0) {
            const r = t.getBubbleData(n);
            if (r?.toolCallId === e) return {
              bubbleId: n,
              bubbleData: r
            };
            this.bubbleIdByCallId.delete(e);
          }
          const i = await t.getHydratedBubbleByToolCallId(e);
          return i !== void 0 && this.bubbleIdByCallId.set(e, i.bubbleId), i;
        }
        async handlePartialToolCall(t, e) {
          await this.upsertShellToolCallBubble(t, e, "loading");
        }
        async handleToolCallDelta(t, e, n) {
          const i = this.getToolFormer(),
            r = await this.getBubbleForCall(i, n);
          if (!r) return;
          const {
            bubbleId: s,
            bubbleData: o
          } = r;
          let a = "",
            l = "";
          e.delta.case === "stdout" ? a = e.delta.value.content : e.delta.case === "stderr" && (l = e.delta.value.content);
          const c = this.getRunningAdditionalData(o.additionalData);
          c && i.setBubbleData(s, {
            additionalData: c
          }), !(this.disableTerminalOutputUiStreaming && (a || l)) && this.bufferOutputDelta(n, a + l);
        }
        getOrCreateBufferedOutput(t, e = "") {
          let n = this.bufferedOutputByCallId.get(t);
          return n || (n = {
            output: e,
            pendingOutput: "",
            flushTimeout: null
          }, this.bufferedOutputByCallId.set(t, n)), n;
        }
        seedBufferedOutput(t, e) {
          const n = this.getOrCreateBufferedOutput(t);
          n.output = p3f(e, this.getScrollbackLimit()), n.pendingOutput = "", n.flushTimeout !== null && (clearTimeout(n.flushTimeout), n.flushTimeout = null);
        }
        bufferOutputDelta(t, e) {
          if (e === "") return;
          const n = this.getOrCreateBufferedOutput(t);
          n.pendingOutput += e, n.flushTimeout === null && (n.flushTimeout = setTimeout(() => {
            this.flushBufferedOutput(t);
          }, m3f));
        }
        async flushBufferedOutput(t) {
          if (this._isDisposed) return;
          const e = this.bufferedOutputByCallId.get(t);
          e && (e.flushTimeout !== null && (clearTimeout(e.flushTimeout), e.flushTimeout = null), e.pendingOutput !== "" && (e.output += e.pendingOutput, e.pendingOutput = "", e.output = p3f(e.output, this.getScrollbackLimit()), await this.updateToolResult(t, e.output)));
        }
        cleanupBufferedOutput(t) {
          const e = this.bufferedOutputByCallId.get(t);
          e && (e.flushTimeout !== null && clearTimeout(e.flushTimeout), this.bufferedOutputByCallId.delete(t)), this.bubbleIdByCallId.delete(t);
        }
        disposeBackgroundTerminalStreaming(t) {
          this.backgroundTerminalListenersByCallId.deleteAndDispose(t);
        }
        setBackgroundTerminalListeners(t, e) {
          const n = bS(...e);
          if (this._isDisposed) {
            n.dispose();
            return;
          }
          this.backgroundTerminalListenersByCallId.set(t, n);
        }
        mergeOverlappingOutput(t, e) {
          if (!t) return e;
          if (!e || t.includes(e)) return t;
          if (e.includes(t)) return e;
          const n = Math.min(t.length, e.length);
          for (let i = n; i > 0; i--) if (t.slice(-i) === e.slice(0, i)) return t + e.slice(i);
          return t + e;
        }
        getBackgroundStreamingSeed(t) {
          const e = t.stripFirstEchoedCommand ? this.stripLeadingEchoedCommand(t.terminalReplay, t.command) : t.terminalReplay,
            n = e.length > 0;
          return {
            seededOutput: this.mergeOverlappingOutput(t.initialOutput, e),
            shouldStripFirstLiveChunk: t.stripFirstEchoedCommand && !n
          };
        }
        startBackgroundTerminalStreaming(t) {
          if (this.disableTerminalOutputUiStreaming) return t.initialOutput;
          const e = this.context.composerDataHandle.data.composerId,
            n = this.context.instantiationService.invokeFunction(s => s.get(uy)),
            i = s => {
              if (!s) return t.initialOutput;
              const {
                seededOutput: o,
                shouldStripFirstLiveChunk: a
              } = this.getBackgroundStreamingSeed({
                initialOutput: t.initialOutput,
                terminalReplay: s.initialDataEvents?.join("") ?? "",
                command: t.command,
                stripFirstEchoedCommand: t.stripFirstEchoedCommand
              });
              this.seedBufferedOutput(t.callId, o);
              let l = a;
              const c = s.onData(d => {
                  if (!d) return;
                  let h = d;
                  l && (l = !1, h = this.stripLeadingEchoedCommand(d, t.command)), h && this.bufferOutputDelta(t.callId, h);
                }),
                u = s.onExit(() => {
                  this.flushBufferedOutput(t.callId), this.cleanupBufferedOutput(t.callId), this.disposeBackgroundTerminalStreaming(t.callId);
                });
              return this.setBackgroundTerminalListeners(t.callId, [c, u]), o;
            },
            r = n.findTerminalByMetadata(e, s => s?.backgroundShellId === t.backgroundShellId);
          if (!r) {
            const s = n.onDidChangeInstances(() => {
              const o = n.findTerminalByMetadata(e, l => l?.backgroundShellId === t.backgroundShellId);
              if (!o) return;
              s.dispose();
              const a = i(o);
              a !== t.initialOutput && this.updateToolResult(t.callId, a);
            });
            return this.setBackgroundTerminalListeners(t.callId, [s]), t.initialOutput;
          }
          return i(r);
        }
        readDisableTerminalOutputUiStreaming() {
          try {
            return this.context.instantiationService.invokeFunction(e => e.get(Pr)).checkFeatureGate("disable_terminal_output_ui_streaming", {
              disableExposureLog: !1
            });
          } catch {
            return !1;
          }
        }
        getRenderedBubbleOutput(t) {
          return t?.output || t?.outputRaw || "";
        }
        stripLeadingEchoedCommand(t, e) {
          if (!t || !e) return t;
          const n = dXy(kei(t)).replace(/\r\n/g, `
`),
            [i = ""] = n.split(`
`),
            r = i.trim(),
            s = e.trim();
          if (!(r === s || r === `$ ${s}` || r.endsWith(`$ ${s}`))) return t;
          const a = t.indexOf(`
`);
          return a === -1 ? "" : t.slice(a + 1);
        }
        combineShellOutput(t) {
          if (t.interleavedOutput) return t.interleavedOutput;
          const e = t.stdout || "",
            n = t.stderr || "";
          return n ? e ? `${e}
${n}` : n : e;
        }
        async updateToolResult(t, e) {
          const n = this.getToolFormer(),
            r = (await this.getBubbleForCall(n, t))?.bubbleData.result;
          n.handleToolResult(new O3({
            tool: St.RUN_TERMINAL_COMMAND_V2,
            toolCallId: t,
            result: {
              case: "runTerminalCommandV2Result",
              value: new Nte({
                output: e,
                exitCode: r?.exitCode ?? 0,
                rejected: r?.rejected ?? !1,
                backgroundShellId: r?.backgroundShellId
              })
            }
          }), t, !1);
        }
        isTerminalDoneStatus(t) {
          return t === "success" || t === "error" || t === "cancelled" || t === "rejected" || t === "skipped";
        }
        getLoadingAdditionalData(t) {
          const e = t?.status;
          if (!(e === "pending" || e === "running" || this.isTerminalDoneStatus(e))) return {
            status: "loading",
            startedAtMs: void 0
          };
        }
        getRunningAdditionalData(t) {
          const e = t?.status;
          if (!(e === "running" && t?.startedAtMs !== void 0 || this.isTerminalDoneStatus(e))) return {
            status: "running",
            startedAtMs: t?.startedAtMs ?? Date.now()
          };
        }
        async upsertShellToolCallBubble(t, e, n) {
          const i = t.tool.value,
            r = this.getToolFormer(),
            s = i.args,
            o = s?.isBackground ?? !1,
            a = s?.command ?? "",
            l = s !== void 0 ? new s6e({
              command: s.command,
              cwd: s.workingDirectory,
              isBackground: o,
              requireUserApproval: !1,
              options: s.timeout ? new Ari({
                timeout: s.timeout
              }) : void 0,
              parsingResult: s.parsingResult,
              requestedSandboxPolicy: s.requestedSandboxPolicy,
              commandDescription: s?.description ?? i?.description,
              classifierResult: s.classifierResult
            }) : void 0,
            c = await this.getBubbleForCall(r, e);
          Am(() => {
            let u = c?.bubbleId,
              d = c?.bubbleData;
            if (d !== void 0 && d.tool !== St.RUN_TERMINAL_COMMAND_V2) return;
            u === void 0 && (u = r.getOrCreateBubbleId({
              toolCallId: e,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: St.RUN_TERMINAL_COMMAND_V2,
              name: "run_terminal_command_v2",
              params: l !== void 0 ? {
                case: "runTerminalCommandV2Params",
                value: l
              } : void 0,
              rawArgs: "",
              toolCall: t
            }), this.bubbleIdByCallId.set(e, u), d = r.getBubbleData(u));
            const h = d?.additionalData,
              p = n === "running" ? this.getRunningAdditionalData(h) : this.getLoadingAdditionalData(h);
            r.setBubbleData(u, {
              params: l,
              ...(p ? {
                additionalData: p
              } : {})
            });
          });
        }
        async handleToolCallStarted(t, e) {
          await this.upsertShellToolCallBubble(t, e, "running");
        }
        async handleToolCallCompleted(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer();
          let r = await this.getBubbleForCall(i, e);
          if (!r && (await this.handleToolCallStarted(t, e), r = await this.getBubbleForCall(i, e), !r)) return;
          const {
            bubbleId: s,
            bubbleData: o
          } = r;
          await this.flushBufferedOutput(e);
          const a = i.getBubbleData(s) ?? o,
            l = this.getRenderedBubbleOutput(a.result);
          this.cleanupBufferedOutput(e);
          const c = n.args,
            u = n.result?.result?.case === "spawnError" || n.result?.result?.case === "timeout" || n.result?.result?.case === "rejected" || n.result?.result?.case === "permissionDenied" || n.result?.result?.case === "success" || n.result?.result?.case === "failure" ? n.result.result.value.command : void 0,
            d = (c?.command || u || "").trim();
          let h;
          if (n.result?.result?.case === "success" || n.result?.result?.case === "failure") {
            const p = n.result.result.value;
            p.stdout && p.stdout === p.interleavedOutput && (p.stdout = p.interleavedOutput);
            const f = this.combineShellOutput({
                stdout: p.stdout,
                stderr: p.stderr,
                interleavedOutput: p.interleavedOutput
              }) || l,
              g = n.result.result.case === "success" && p.exitCode === 0;
            h = p.exitCode;
            const _ = n.result.result.case === "success" ? n.result.result.value.shellId : void 0,
              b = _ !== void 0 && _ !== 0 ? _ : void 0;
            let y = f;
            b !== void 0 && (this.disposeBackgroundTerminalStreaming(e), y = this.startBackgroundTerminalStreaming({
              callId: e,
              backgroundShellId: b,
              initialOutput: f,
              command: d,
              stripFirstEchoedCommand: !0
            }));
            const S = new Nte({
              output: y,
              exitCode: p.exitCode,
              rejected: !1,
              backgroundShellId: b,
              poppedOutIntoBackground: b !== void 0,
              isRunningInBackground: b !== void 0,
              notInterrupted: !0
            });
            Am(() => {
              o.additionalData?.status !== "cancelled" && i.setBubbleData(s, {
                additionalData: {
                  status: g ? "success" : "error"
                }
              }), i.handleToolResult(new O3({
                tool: St.RUN_TERMINAL_COMMAND_V2,
                toolCallId: e,
                result: {
                  case: "runTerminalCommandV2Result",
                  value: S
                }
              }), e, !0);
            });
          } else if (n.result?.result?.case === "spawnError") {
            const p = n.result.result.value,
              f = "The shell command returned no exit status, so its result is unknown \u2014 do not assume it ran or succeeded. If this repeats, the execution environment may need to be restarted.",
              g = (p.command || d).trim(),
              _ = p.error || "Failed to spawn command",
              b = g.length > 0 ? `${_}: ${g}` : _,
              y = p.error.startsWith(f) ? p.error : b;
            Am(() => {
              const S = a.params,
                k = S instanceof s6e ? S.clone() : new s6e({
                  command: g,
                  cwd: p.workingDirectory || c?.workingDirectory || "",
                  requireUserApproval: !1
                });
              g.length > 0 && (k.command = g), p.workingDirectory && (k.cwd = p.workingDirectory), i.setBubbleData(s, {
                params: k,
                additionalData: {
                  status: "error"
                }
              }), i.handleToolResult(new O3({
                tool: St.RUN_TERMINAL_COMMAND_V2,
                toolCallId: e,
                error: {
                  clientVisibleErrorMessage: b,
                  modelVisibleErrorMessage: y,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: p.error
                }
              }), e, !0);
            });
          } else if (n.result?.result?.case === "timeout") {
            const p = n.result.result.value,
              f = p.timeoutMs,
              g = (p.command || d).trim(),
              _ = typeof f == "number" && f > 0 ? Ws0(f) : void 0,
              b = _ ? `Timed out after ${_}` : "Command execution timed out",
              y = g.length > 0 ? `${b}: ${g}` : b,
              S = y;
            Am(() => {
              const k = a.params,
                w = k instanceof s6e ? k.clone() : new s6e({
                  command: g,
                  cwd: p.workingDirectory || c?.workingDirectory || "",
                  requireUserApproval: !1
                });
              g.length > 0 && (w.command = g), p.workingDirectory && (w.cwd = p.workingDirectory), i.setBubbleData(s, {
                params: w,
                additionalData: {
                  status: "error"
                }
              }), i.handleToolResult(new O3({
                tool: St.RUN_TERMINAL_COMMAND_V2,
                toolCallId: e,
                error: {
                  clientVisibleErrorMessage: y,
                  modelVisibleErrorMessage: S,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: y
                }
              }), e, !0);
            });
          } else if (n.result?.result?.case === "rejected") {
            const p = n.result.result.value;
            Am(() => {
              i.setBubbleData(s, {
                additionalData: {
                  status: "rejected"
                }
              }), i.handleToolResult(new O3({
                tool: St.RUN_TERMINAL_COMMAND_V2,
                toolCallId: e,
                result: {
                  case: "runTerminalCommandV2Result",
                  value: new Nte({
                    output: `Rejected: ${p.reason}`,
                    exitCode: 1,
                    rejected: !0
                  })
                }
              }), e, !0);
            });
          } else if (n.result?.result?.case === "permissionDenied") {
            const f = n.result.result.value.error || "Permission denied",
              g = `Permission denied: ${f}`;
            Am(() => {
              i.setBubbleData(s, {
                additionalData: {
                  status: "error"
                }
              }), i.handleToolResult(new O3({
                tool: St.RUN_TERMINAL_COMMAND_V2,
                toolCallId: e,
                error: {
                  clientVisibleErrorMessage: g,
                  modelVisibleErrorMessage: g,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: f
                }
              }), e, !0);
            });
          }
        }
      };
    }
  }),
  qs0 = L({
    "index.js"() {
      "use strict";

      E(), Gs0();
    }
  }),
  g3f,
  v3f,
  zs0 = L({
    "editToolCallHandler.js"() {
      "use strict";

      E(), TE(), Lu(), og(), wr(), Hl(), JCe(), g1(), er(), kyf(), Ve(), qn(), Ns(), g3f = 250, v3f = class {
        constructor(t) {
          this.context = t, this.bufferedStreamingContentByCallId = new Map(), this.dirtyStreamingContentCallIds = new Set(), this.streamingContentFlushFrame = new ei(), this.streamingContentMaxDelayTimeout = null, this._isDisposed = !1, qet(this);
        }
        dispose() {
          this._isDisposed || (this._isDisposed = !0, LOe(this), this.streamingContentFlushFrame.dispose(), this.clearBufferedStreamingContentMaxDelayTimeout(), this.dirtyStreamingContentCallIds.clear(), this.bufferedStreamingContentByCallId.clear());
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        async handlePartialToolCall(t, e) {
          await this.handleToolCallStarted(t, e);
        }
        async handleToolCallDelta(t, e, n) {
          if (this._isDisposed) return;
          const i = e.streamContentDelta;
          if (!i) return;
          const r = this.getToolFormer();
          let s = r.getBubbleIdByToolCallId(n);
          if (!s) {
            const o = !!this.context.composerDataHandle.data.createdFromBackgroundAgent?.bcId;
            s = r.getOrCreateBubbleId({
              toolCallId: n,
              toolIndex: 0,
              modelCallId: "",
              toolCallType: St.EDIT_FILE_V2,
              name: "edit_file_v2",
              params: {
                case: "editFileV2Params",
                value: new zde({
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
        getOrCreateBufferedStreamingContent(t) {
          let e = this.bufferedStreamingContentByCallId.get(t);
          return e || (e = {
            pendingContent: ""
          }, this.bufferedStreamingContentByCallId.set(t, e)), e;
        }
        bufferStreamingContentDelta(t, e) {
          const n = this.getOrCreateBufferedStreamingContent(t);
          n.pendingContent += e, this.dirtyStreamingContentCallIds.add(t), this.scheduleBufferedStreamingContentFlush();
        }
        scheduleBufferedStreamingContentFlush() {
          this.streamingContentFlushFrame.value || (this.streamingContentFlushFrame.value = sT(Ut, () => {
            this.streamingContentFlushFrame.clear(), this.clearBufferedStreamingContentMaxDelayTimeout(), this.flushDirtyBufferedStreamingContent();
          })), this.streamingContentMaxDelayTimeout === null && (this.streamingContentMaxDelayTimeout = setTimeout(() => {
            this.clearBufferedStreamingContentFlushFrame(), this.streamingContentMaxDelayTimeout = null, this.flushDirtyBufferedStreamingContent();
          }, g3f));
        }
        flushDirtyBufferedStreamingContent() {
          if (this._isDisposed) return;
          const t = [...this.dirtyStreamingContentCallIds];
          this.dirtyStreamingContentCallIds.clear();
          for (const e of t) this.flushBufferedStreamingContent(e);
        }
        clearBufferedStreamingContentFlushFrame() {
          this.streamingContentFlushFrame.clear();
        }
        clearBufferedStreamingContentMaxDelayTimeout() {
          this.streamingContentMaxDelayTimeout !== null && (clearTimeout(this.streamingContentMaxDelayTimeout), this.streamingContentMaxDelayTimeout = null);
        }
        flushBufferedStreamingContent(t) {
          if (this._isDisposed) return;
          this.dirtyStreamingContentCallIds.delete(t);
          const e = this.bufferedStreamingContentByCallId.get(t);
          if (!e || e.pendingContent === "") return;
          const n = e.pendingContent;
          e.pendingContent = "";
          const i = this.getToolFormer(),
            r = i.getBubbleIdByToolCallId(t);
          if (!r) {
            e.pendingContent = n + e.pendingContent;
            return;
          }
          const s = i.getBubbleData(r);
          if (!s) {
            e.pendingContent = n + e.pendingContent;
            return;
          }
          if (s.status !== "loading") {
            this.cleanupBufferedStreamingContent(t);
            return;
          }
          const o = s?.params?.streamingContent ?? "";
          i.setBubbleData(r, {
            params: new zde({
              ...s?.params,
              streamingContent: o + n
            })
          });
        }
        cleanupBufferedStreamingContent(t) {
          this.dirtyStreamingContentCallIds.delete(t), this.bufferedStreamingContentByCallId.delete(t);
        }
        async handleToolCallStarted(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer(),
            r = i.getBubbleIdByToolCallId(e),
            s = n.args?.path;
          if (r) {
            if (s) {
              const a = i.getBubbleData(r);
              i.setBubbleData(r, {
                params: new zde({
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
            toolCallId: e,
            toolIndex: 0,
            modelCallId: "",
            toolCallType: St.EDIT_FILE_V2,
            name: "edit_file_v2",
            params: {
              case: "editFileV2Params",
              value: new zde({
                relativeWorkspacePath: s,
                noCodeblock: !0,
                streamingContent: n.args?.streamContent,
                cloudAgentEdit: o
              })
            },
            toolCall: t
          });
        }
        async handleToolCallCompleted(t, e) {
          const n = t.tool.value,
            i = this.context.instantiationService.invokeFunction(p => p.get(kr)),
            r = this.getToolFormer(),
            s = this.context.instantiationService.invokeFunction(p => p.get(no));
          let o = r.getBubbleIdByToolCallId(e);
          if (!o && (await this.handleToolCallStarted(t, e), o = r.getBubbleIdByToolCallId(e), !o)) {
            this.cleanupBufferedStreamingContent(e);
            return;
          }
          this.flushBufferedStreamingContent(e);
          const a = r2n(n.args?.path || "", i, this.context.composerDataHandle.data);
          let l, c;
          const u = n.result?.result?.case;
          if (u === "success") {
            const p = n.result.result.value,
              f = r.getBubbleData(o),
              {
                beforeContent: g,
                afterContent: _,
                precomputedDiff: b,
                usedDiffFallback: y
              } = pul({
                beforeFullFileContent: p.beforeFullFileContent,
                afterFullFileContent: p.afterFullFileContent,
                diffString: p.diffString,
                streamingDiffString: f?.params?.streamingContent ?? n.args?.streamContent
              }),
              k = p.beforeFullFileContent === void 0 && _ !== void 0 || !y || b?.lines.every(O => O.type === "added") === !0,
              w = _ !== void 0 && p.beforeFullFileContent === void 0 && k,
              T = g ?? (w ? "" : void 0);
            l = g, c = _;
            const I = a?.toString(),
              A = this.context.instantiationService.invokeFunction(O => O.get(yi));
            let P;
            if (T !== void 0) {
              const O = eat.serialize(T);
              P = `composer.content.${av(await Spe(O))}`, (await A.cursorDiskKVGet(P)) === void 0 && (await A.cursorDiskKVSet(P, T));
            }
            let M;
            if (_ !== void 0) {
              const O = eat.serialize(_);
              M = `composer.content.${av(await Spe(O))}`, (await A.cursorDiskKVGet(M)) === void 0 && (await A.cursorDiskKVSet(M, _));
            }
            w && a && I && s.updateComposerDataSetStore(this.context.composerDataHandle, O => O("newlyCreatedFiles", U => [...U.filter(j => j.uri.toString() !== I), {
              uri: a
            }])), r.setBubbleData(o, {
              status: "completed",
              params: new zde({
                ...f?.params,
                streamingContent: void 0
              }),
              result: new U$e({
                beforeContentId: P,
                afterContentId: M
              }),
              ...(y && b ? {
                additionalData: {
                  ...f?.additionalData,
                  precomputedDiff: b
                }
              } : {})
            });
            const N = n.args?.path;
            N && this.context.onEditToolCallCompleted && this.context.onEditToolCallCompleted({
              relativePath: N
            });
          } else {
            let p,
              f = "error";
            switch (u) {
              case "fileNotFound":
                p = `File not found: ${n.result.result.value.path}`;
                break;
              case "readPermissionDenied":
                p = `Read permission denied: ${n.result.result.value.path}`;
                break;
              case "writePermissionDenied":
                p = `Write permission denied: ${n.result.result.value.path}`;
                break;
              case "rejected":
                p = `Edit rejected: ${n.result.result.value.reason}`, f = "cancelled";
                break;
              case "error":
                p = n.result.result.value.error || "Unknown error";
                break;
            }
            if (p) {
              const g = r.getBubbleData(o);
              r.setBubbleData(o, {
                status: f,
                params: new zde({
                  ...g?.params,
                  streamingContent: void 0
                }),
                additionalData: g?.additionalData,
                error: new yve({
                  clientVisibleErrorMessage: p,
                  modelVisibleErrorMessage: p
                })
              });
            }
          }
          this.cleanupBufferedStreamingContent(e);
          const d = this.context.instantiationService.invokeFunction(p => p.get(ep)),
            h = s.getLastHumanBubbleId(this.context.composerDataHandle) ?? "";
          d.handleAiEditToolCallFinished({
            composerId: this.context.composerDataHandle.data.composerId,
            humanBubbleId: h,
            uri: a,
            beforeContent: l,
            afterContent: c
          });
        }
      };
    }
  }),
  Vs0 = L({
    "index.js"() {
      "use strict";

      E(), zs0();
    }
  }),
  _3f,
  Ks0 = L({
    "todoToolCallHandler.js"() {
      "use strict";

      E(), Lu(), og(), AF(), _3f = class {
        constructor(t) {
          this.context = t;
        }
        getToolFormer() {
          const e = this.context.composerDataHandle.data.capabilities.find(n => n.type === lo.TOOL_FORMER);
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        convertTodoStatus(t) {
          switch (t) {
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
        async handlePartialToolCall(t, e) {
          await this.handleToolCallStarted(t, e);
        }
        async handleToolCallDelta(t, e, n) {}
        async handleToolCallStarted(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer(),
            r = n.args?.todos || [],
            s = n.args?.merge ?? !0,
            o = this.context.composerDataHandle.data.todos || [],
            a = r.map(u => {
              const d = o.find(h => h.id === u.id);
              return new lM({
                id: u.id,
                content: u.content || d?.content || "",
                status: this.convertTodoStatus(u.status),
                dependencies: u.dependencies
              });
            }),
            l = new kBt({
              todos: a,
              merge: s
            });
          let c = i.getBubbleIdByToolCallId(e);
          if (c || (c = i.getOrCreateBubbleId({
            toolCallId: e,
            toolIndex: 0,
            modelCallId: "",
            toolCallType: St.TODO_WRITE,
            name: "todo_write",
            params: {
              case: "todoWriteParams",
              value: l
            },
            toolCall: t
          })), a.length > 0) {
            const d = i.getBubbleData(c)?.result?.finalTodos || [],
              h = s ? [...d, ...a] : a;
            i.handleToolResult(new O3({
              tool: St.TODO_WRITE,
              toolCallId: e,
              result: {
                case: "todoWriteResult",
                value: new Ptt({
                  success: !0,
                  finalTodos: h,
                  readyTaskIds: [],
                  needsInProgressTodos: !1,
                  wasMerge: s
                })
              }
            }), e, !1);
          }
        }
        async handleToolCallCompleted(t, e) {
          const n = t.tool.value,
            i = this.getToolFormer(),
            r = this.context.instantiationService.invokeFunction(o => o.get(z4));
          if (i.getBubbleIdByToolCallId(e)) {
            if (n.result?.result?.case === "success") {
              const o = n.result.result.value,
                a = n.args?.merge ?? !0,
                l = this.context.composerDataHandle.data.todos || [],
                c = o.todos?.map(f => {
                  const g = l.find(_ => _.id === f.id);
                  return new lM({
                    id: f.id,
                    content: f.content || g?.content || "",
                    status: this.convertTodoStatus(f.status),
                    dependencies: f.dependencies
                  });
                }) || [],
                u = a ? (() => {
                  const f = new Map(l.map(g => [g.id, g]));
                  for (const g of c) f.set(g.id, g);
                  return Array.from(f.values());
                })() : c,
                d = this.context.composerDataHandle.data.composerId,
                h = new Map();
              for (const f of c) h.set(f.id, f.status);
              await r.syncTodoUpdatesToFile(d, h);
              const p = new Ptt({
                success: !0,
                finalTodos: u,
                readyTaskIds: [],
                needsInProgressTodos: !1,
                wasMerge: a
              });
              i.handleToolResult(new O3({
                tool: St.TODO_WRITE,
                toolCallId: e,
                result: {
                  case: "todoWriteResult",
                  value: p
                }
              }), e, !0), this.context.onTodoToolCallCompleted?.();
            } else if (n.result?.result?.case === "error") {
              const o = n.result.result.value;
              i.handleToolResult(new O3({
                tool: St.TODO_WRITE,
                toolCallId: e,
                error: {
                  clientVisibleErrorMessage: "Todo update failed",
                  modelVisibleErrorMessage: `Todo update failed: ${o.error}`,
                  actualErrorMessageOnlySendFromClientToServerNeverTheOtherWayAroundBecauseThatMayBeASecurityRisk: o.error
                }
              }), e, !0);
            }
          }
        }
      };
    }
  }),
  Ys0 = L({
    "index.js"() {
      "use strict";

      E(), Ks0();
    }
  });
function lbl({
  parentComposerId: t,
  toolCallId: e,
  step: n
}) {
  return `${t}:${e}:${n}`;
}
function b3f(t, e) {
  return t.getObject(Ehs, 0, []).includes(lbl(e));
}
function y3f(t, e) {
  const n = t.getObject(Ehs, 0, []);
  t.store(Ehs, [...n, lbl(e)].slice(-k3f), 0, 1);
}
function Xs0(t) {
  if (!(t.kind !== "subagent" || t.reason === "task_progress" || !t.toolCallId)) return {
    parentComposerId: t.composerId,
    toolCallId: t.toolCallId,
    childComposerId: t.subagentId ?? t.taskId,
    status: t.status === "success" ? "completed" : t.status,
    summary: t.status === "success" ? t.detail : void 0,
    errorMessage: t.status === "error" ? t.detail : void 0
  };
}
function S3f(t) {
  let e;
  return {
    run: async n => {
      e ??= t.createInstance(xhs), await e.run(n);
    }
  };
}