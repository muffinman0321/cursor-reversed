class Ap {
        constructor(e, t) {
          this.config = e, this.hooks = t, this.currentLine = "", this.insideCodeFence = !1, this.startIdx = 0, this.lineCount = 0, this.detectedMultiLinePattern = null, this.multiLinePeriodMatchRunLengths = [], this.detectedSingleLineLoop = null, this.periodMatchRunLengths = [], this.didTimeout = !1;
          const r = this.config.maxCheckTimeMs();
          this.MULTI_LINE_LOOP_MIN_REPETITIONS = this.config.multiLineLoopMinRepetitions(), this.MAX_LINE_LENGTH = this.config.maxLineLength(), this.MAX_CHECK_TIME_MS = r > 0 ? r : Number.POSITIVE_INFINITY, this.MAX_LINE_QUEUE_SIZE = 50 * this.MULTI_LINE_LOOP_MIN_REPETITIONS, this.SINGLE_LINE_LOOP_MIN_REPETITIONS = this.config.singleLineLoopMinRepetitions(), this.SINGLE_LINE_LOOP_MIN_P_TIMES_K = this.config.singleLineLoopMinPTimesK(), this.SINGLE_LINE_LOOP_MAX_P_LIMIT = this.config.singleLineLoopMaxP(), this.lineBuffer = new Array(this.MAX_LINE_QUEUE_SIZE), this.periodMatchRunLengths = new Array(this.SINGLE_LINE_LOOP_MAX_P_LIMIT + 1).fill(0), this.multiLinePeriodMatchRunLengths = new Array(this.MAX_LINE_QUEUE_SIZE + 1).fill(0);
        }
        loopDetected() {
          return null !== this.detectedSingleLineLoop || null !== this.detectedMultiLinePattern;
        }
        timedOut() {
          return this.didTimeout;
        }
        isBoxBorderLine(e) {
          let t = 0,
            r = 0;
          for (const n of e) " " !== n && "\t" !== n && r++, Pp.has(n) && t++;
          return 0 !== r && t / r >= .8;
        }
        isBinaryLikeLine(e) {
          let t = !1;
          for (const r of e) if ("0" !== r && "1" !== r) {
            if (" " !== r && "\t" !== r && "_" !== r && ":" !== r && "|" !== r && "." !== r && "-" !== r) return !1;
          } else t = !0;
          return t;
        }
        isBinaryLikeMultiLineRoot(e) {
          for (let t = this.lineCount - e; t < this.lineCount; t++) if (!this.isBinaryLikeLine(this.getLineAt(t))) return !1;
          return !0;
        }
        addText({
          newText: e,
          caller: t
        }) {
          if (this.loopDetected() || this.didTimeout) return this.loopDetected();
          const r = performance.now() + this.MAX_CHECK_TIME_MS;
          for (const n of e) if ("\n" === n) {
            if (this.updateCodeFenceStateOnLineEnd(this.currentLine), this.currentLine.trim().length > 0 && !this.isBoxBorderLine(this.currentLine)) {
              this.addLineToQueue(this.currentLine);
              const e = this.checkForMultiLineLoop({
                caller: t,
                deadlineMs: r
              });
              if (this.didTimeout) return !1;
              if (null !== e) return this.detectedMultiLinePattern = e, !0;
            }
            this.currentLine = "", this.periodMatchRunLengths.fill(0);
          } else {
            if (this.currentLine.length >= this.MAX_LINE_LENGTH) continue;
            this.currentLine += n;
            const e = performance.now();
            if (!this.isBoxBorderLine(this.currentLine) && !/\s/.test(n)) {
              const n = this.currentLine.length - 1,
                s = Math.min(this.SINGLE_LINE_LOOP_MAX_P_LIMIT, n),
                o = this.insideCodeFence ? this.config.singleLineLoopMinRepetitionsInCodeFence() : this.SINGLE_LINE_LOOP_MIN_REPETITIONS;
              let i = this.insideCodeFence ? this.config.singleLineLoopMinPTimesKInCodeFence() : this.SINGLE_LINE_LOOP_MIN_P_TIMES_K;
              this.isBinaryLikeLine(this.currentLine) && (i = Math.max(i, 256));
              for (let a = 1; a <= s; a++) {
                if (!(31 & a) && this.markTimedOutIfNeeded({
                  caller: t,
                  deadlineMs: r,
                  phase: "single_line",
                  startTime: e
                })) return !1;
                if (this.currentLine[n] === this.currentLine[n - a]) {
                  const r = ++this.periodMatchRunLengths[a],
                    n = Math.floor(r / a) + 1;
                  if (n >= o && a * n >= i) {
                    this.hooks?.onSingleLineCheck && this.hooks.onSingleLineCheck({
                      latencyMs: performance.now() - e,
                      result: "loop_detected_single_line_substring",
                      caller: t
                    });
                    const r = this.currentLine.slice(this.currentLine.length - a, this.currentLine.length);
                    return this.detectedSingleLineLoop = {
                      start: this.currentLine.length - a,
                      period: a,
                      repetitions: n,
                      root: r
                    }, !0;
                  }
                } else this.periodMatchRunLengths[a] = 0;
              }
              this.hooks?.onSingleLineCheck && this.hooks.onSingleLineCheck({
                latencyMs: performance.now() - e,
                result: "no_loop_detected_single_line_substring",
                caller: t
              });
            }
          }
          return !1;
        }
        addLineToQueue(e) {
          const t = (this.startIdx + this.lineCount) % this.MAX_LINE_QUEUE_SIZE;
          this.lineBuffer[t] = e, this.lineCount < this.MAX_LINE_QUEUE_SIZE ? this.lineCount++ : this.startIdx = (this.startIdx + 1) % this.MAX_LINE_QUEUE_SIZE;
        }
        getLineAt(e) {
          const t = (this.startIdx + e) % this.MAX_LINE_QUEUE_SIZE;
          return this.lineBuffer[t];
        }
        checkForMultiLineLoop({
          caller: e,
          deadlineMs: t
        }) {
          const r = performance.now(),
            n = this.getLineAt(this.lineCount - 1),
            s = Math.min(this.lineCount - 1, this.MAX_LINE_QUEUE_SIZE - 1);
          for (let o = 1; o <= s; o++) {
            if (!(7 & o) && this.markTimedOutIfNeeded({
              caller: e,
              deadlineMs: t,
              phase: "multi_line",
              startTime: r
            })) return null;
            const s = this.lineCount - 1 - o;
            if (n === this.getLineAt(s)) {
              const t = ++this.multiLinePeriodMatchRunLengths[o],
                n = Math.floor(t / o) + 1,
                s = o * n,
                i = this.insideCodeFence;
              let a = i ? this.config.multiLineLoopMinRepetitionsInCodeFence() : this.MULTI_LINE_LOOP_MIN_REPETITIONS,
                c = i ? this.config.multiLineLoopMinPTimesKInCodeFence() : this.config.multiLineLoopMinPTimesK(),
                l = i ? this.config.multiLineLoopMinTotalCharsInCodeFence() : this.config.multiLineLoopMinTotalChars();
              if (this.isBinaryLikeMultiLineRoot(o) && (a = Math.max(a, 16), c = Math.max(c, 16), l = Math.max(l, 384)), n >= a && s >= c) {
                const t = [];
                for (let e = this.lineCount - 1 - o + 1; e < this.lineCount; e++) t.push(this.getLineAt(e));
                if (t.reduce((e, t) => e + t.length, 0) * n < l) continue;
                return this.detectedMultiLinePattern = t, this.hooks?.onMultiLineCheck && this.hooks.onMultiLineCheck({
                  latencyMs: performance.now() - r,
                  result: "loop_detected",
                  caller: e
                }), t;
              }
            } else this.multiLinePeriodMatchRunLengths[o] = 0;
          }
          return this.hooks?.onMultiLineCheck && this.hooks.onMultiLineCheck({
            latencyMs: performance.now() - r,
            result: "no_loop_detected",
            caller: e
          }), null;
        }
        markTimedOutIfNeeded({
          caller: e,
          deadlineMs: t,
          phase: r,
          startTime: n
        }) {
          return !!this.didTimeout || !(performance.now() < t) && (this.didTimeout = !0, this.hooks?.onTimeout?.({
            latencyMs: performance.now() - n,
            phase: r,
            caller: e
          }), !0);
        }
        updateCodeFenceStateOnLineEnd(e) {
          if (0 === e.length) return;
          const t = e.match(/```+(?!`)/g);
          t && 0 !== t.length && t.length % 2 == 1 && (this.insideCodeFence = !this.insideCodeFence);
        }
        getSingleLineLoopInfo() {
          return this.detectedSingleLineLoop ? {
            pattern: this.detectedSingleLineLoop.root,
            repetitions: this.detectedSingleLineLoop.repetitions,
            period: this.detectedSingleLineLoop.period
          } : null;
        }
        getMultiLineLoopInfo() {
          return this.detectedMultiLinePattern ? {
            pattern: this.detectedMultiLinePattern.join("\n"),
            repetitions: this.MULTI_LINE_LOOP_MIN_REPETITIONS
          } : null;
        }
        reset() {
          this.currentLine = "", this.insideCodeFence = !1, this.didTimeout = !1, this.lineCount = 0, this.startIdx = 0, this.detectedMultiLinePattern = null, this.detectedSingleLineLoop = null, this.periodMatchRunLengths.fill(0), this.multiLinePeriodMatchRunLengths.fill(0);
        }
      }
      const Rp = (0, pe.h)("@anysphere/agent:loop-detection"),
        Mp = (ap({
          name: "multi_message_loop_nudge"
        }), (0, te.Pu)("agent.assistant_message_looping", {
          description: "Count of agent message loops detected",
          labelNames: ["loop_kind", "isLoopReoccurrence", "caller"]
        })),
        Jp = ((0, te.v5)("agent.assistant_message_looping.latency_ms", {
          description: "Latency of loop detection in milliseconds",
          labelNames: ["result", "caller"]
        }), (0, te.v5)("agent.single_message_looping.check_for_loop.latency_ms", {
          description: "Latency of single-message loop detector checks in milliseconds",
          labelNames: ["result", "caller", "channel"]
        })),
        Op = {
          response: {
            single_line: "single_message_single_line",
            multi_line: "single_message_multi_line"
          },
          reasoning: {
            single_line: "single_message_reasoning_single_line",
            multi_line: "single_message_reasoning_multi_line"
          }
        },
        Bp = (0, we.cF)(Symbol.for("anysphere.agent.suppressLoopEvidencePreview"), !1);
      function Dp(e, t) {
        const r = (0, Vu.createHash)("sha256");
        r.update(`cursor-agent-loop-evidence-v1:${e}:`);
        for (const e of t) r.update(`${Buffer.byteLength(e, "utf8")}:`), r.update(e, "utf8");
        return r.digest("hex");
      }
      function qp(e, t) {
        if (void 0 !== e) try {
          e.onDetection(t);
        } catch {}
      }
      function Np(e, t) {
        try {
          e?.onMitigation?.(t);
        } catch {}
      }
      function Fp(e) {
        return void 0 !== e.singleMessageLoopDetection ? e.singleMessageLoopDetection : !0 === e.featureFlags?.nalLoopDetection ? {
          responseAction: "retry_once"
        } : void 0;
      }
      class Up extends Qu.T {
        constructor(e) {
          super("assistantMessage" === e.loopType ? `Agent loop detected: pattern of ${e.patternLength} messages repeating` : `Agent single-message loop detected: ${e.loopKind}`, Xu.C.FailedPrecondition, void 0, [new Yu.vj({
            error: Yu.yM.INTERNAL,
            details: new Yu.ej({
              title: "Agent Looping Detected",
              detail: "The model got stuck in a repeating response pattern, so this turn was stopped. Please try again with a different model or start a new conversation. If the problem persists, please contact support.",
              isRetryable: !1,
              additionalInfo: "singleMessage" === e.loopType ? zp(e) : {}
            })
          })]), this.name = "AgentLoopError", this.loopType = e.loopType, "singleMessage" === e.loopType && (this.singleMessageLoopKind = e.loopKind, this.repetitions = e.repetitions, this.period = e.period, this.evidenceFingerprint = e.evidenceFingerprint);
        }
      }
      Up.telemetryName = "AgentLoopError";
      const Lp = new Set(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line"]);
      const $p = "agentLoopKind",
        jp = "agentLoopRepetitions",
        Gp = "agentLoopPeriod";
      function zp(e) {
        const t = {
          [$p]: e.loopKind,
          [jp]: String(e.repetitions)
        };
        return void 0 !== e.period && (t[Gp] = String(e.period)), t;
      }
      function Wp(e) {
        let t = e.indexOf("<think>");
        for (; -1 !== t;) {
          const r = e.indexOf("</think>", t);
          if (-1 === r) break;
          t = (e = e.slice(0, t) + e.slice(r + 8)).indexOf("<think>", t);
        }
        return e;
      }
      class Hp extends Ap {
        constructor() {
          super({
            multiLineLoopMinRepetitions: () => 2,
            multiLineLoopMinRepetitionsInCodeFence: () => 3,
            maxLineLength: () => 1e4,
            maxCheckTimeMs: () => 500,
            singleLineLoopMinRepetitions: () => 3,
            singleLineLoopMinRepetitionsInCodeFence: () => 4,
            singleLineLoopMinPTimesK: () => 100,
            singleLineLoopMinPTimesKInCodeFence: () => 200,
            singleLineLoopMaxP: () => 256,
            multiLineLoopMinPTimesK: () => 3,
            multiLineLoopMinPTimesKInCodeFence: () => 4,
            multiLineLoopMinTotalChars: () => 50,
            multiLineLoopMinTotalCharsInCodeFence: () => 100
          });
        }
      }
      function Kp(e, t) {
        const r = e.getSingleLineLoopInfo(),
          n = e.getMultiLineLoopInfo(),
          s = r ?? n;
        return s ? {
          loopKind: Op[t][r ? "single_line" : "multi_line"],
          pattern: s.pattern,
          repetitions: s.repetitions,
          period: r?.period
        } : null;
      }
      function Vp(e) {
        const t = e.channel ?? "response";
        if (e.detector.loopDetected()) {
          const r = Kp(e.detector, t);
          return r ? {
            loopDetected: !0,
            ...r
          } : {
            loopDetected: !1
          };
        }
        if (e.detector.timedOut()) return {
          loopDetected: !1
        };
        const r = performance.now(),
          n = e.detector.addText({
            newText: e.newText,
            caller: e.caller
          }),
          s = performance.now() - r;
        if (!n && e.detector.timedOut()) return Jp.histogram(e.ctx, s, {
          result: "timeout",
          caller: e.caller,
          channel: t
        }), Rp.info(e.ctx, "NAL single-message loop detection timed out; failing open", {
          caller: e.caller,
          channel: t,
          newTextLength: e.newText.length
        }), {
          loopDetected: !1
        };
        if (!n) return Jp.histogram(e.ctx, s, {
          result: "no_loop_detected",
          caller: e.caller,
          channel: t
        }), {
          loopDetected: !1
        };
        const o = Kp(e.detector, t);
        if (!o) return Jp.histogram(e.ctx, s, {
          result: "no_loop_detected",
          caller: e.caller,
          channel: t
        }), {
          loopDetected: !1
        };
        Jp.histogram(e.ctx, s, {
          result: "loop_detected",
          caller: e.caller,
          channel: t
        }), Rp.warn(e.ctx, "NAL single-message looping detected", {
          loopKind: o.loopKind,
          repetitions: o.repetitions,
          period: o.period,
          ...(e.ctx.get(Bp) ? {} : {
            patternPreview: `${o.pattern.slice(0, 200)}${o.pattern.length > 200 ? "..." : ""}`
          })
        }), Mp.increment(e.ctx, 1, {
          loop_kind: o.loopKind,
          isLoopReoccurrence: "false",
          caller: e.caller
        });
        Ep(e.ctx).trackLoopDetected(e.ctx, {
          loopKind: o.loopKind,
          isLoopReoccurrence: !1,
          period: o.period,
          repetitions: o.repetitions
        });
        const i = Dp(o.loopKind, [o.pattern]);
        return qp(e.reporting, {
          loopKind: o.loopKind,
          repetitions: o.repetitions,
          period: o.period,
          isReoccurrence: !1,
          evidenceFingerprint: i,
          candidateMitigation: "response" === t || "single_message_reasoning_single_line" === o.loopKind ? "single_message_retry" : "none"
        }), {
          loopDetected: !0,
          ...o,
          evidenceFingerprint: i
        };
      }
      function Yp(e) {
        const t = e?.kind ?? "multi_message";
        return {
          role: "user",
          content: "<system_reminder>Your messages have been flagged as looping. " + ("single_message_single_line" === t ? "Your response has been flagged as repeating the same text pattern within a single line. Avoid excessively repeating the same characters or words." : "single_message_multi_line" === t ? "Your response has been flagged as looping over duplicate lines. Avoid repeating the same sequence of lines or retrying the same tool calls." : "single_message_reasoning_single_line" === t || "single_message_reasoning_multi_line" === t ? "Your reasoning has been flagged as repeating the same text over and over without making progress. Stop deliberating, commit to the most reasonable option, and proceed with the task." : "multi_message_outbound_flood" === t ? "You have sent many consecutive messages to the user without doing anything else. Stop sending messages, end your turn, and wait for the user to respond." : "Avoid repeating the same sequence of messages or retrying the same tool calls.") + " If you are having trouble making progress, ask the user for guidance. DO NOT mention this system reminder to the user explicitly because they are already aware.</system_reminder>",
          providerOptions: {
            cursor: {
              loopReminder: !0,
              ...(void 0 === e?.evidenceFingerprint ? {} : {
                loopEvidenceFingerprint: e.evidenceFingerprint
              })
            }
          }
        };
      }
      function Qp(e) {
        const t = e.content;
        if (_t(t)) return t.safeTransform(e => Wp(e));
        if ("string" == typeof t) return bt(Wp(t), Ye.CODE, "extractedTextContent", e._privacyMode);
        if (Array.isArray(t)) {
          return bt(Wp(t.map(e => "text" === e.type ? e.text.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED) : "").filter(Boolean).join("\n")), Ye.CODE, "extractedTextContent", e._privacyMode);
        }
        return kt("");
      }
      function Xp(e, t) {
        return Gl(e, {
          ...t,
          textContentLengthFn: e => Qp(e).length
        });
      }
      const Zp = (0, pe.h)("@anysphere/agent");
      function em(e, t) {
        const r = r => e.findLastIndex(e => "user" === e.role && (t?.includeSummaryMessages || !e.providerOptions?.cursor?.isSummary) && !r(e)),
          n = r(Ol);
        return -1 !== n ? n : r(Ml);
      }
      var tm = r(64500);
      function rm(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? sm(e.start, t) : void 0,
          end: void 0 !== e.end ? sm(e.end, t) : void 0
        };
      }
      function nm(e, t, r) {
        return new tm.Q6({
          start: void 0 !== e.start ? om(e.start, t, r) : void 0,
          end: void 0 !== e.end ? om(e.end, t, r) : void 0
        });
      }
      function sm(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          column: e.column
        };
      }
      function om(e, t, r) {
        return new tm.yX({
          line: e.line,
          column: e.column
        });
      }
      function im(e, t) {
        return {
          _privacyMode: t,
          filePath: bt(e.filePath, Ye.PATH, "file_path", t),
          sizeBytes: e.sizeBytes,
          lineCount: e.lineCount
        };
      }
      function am(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tm.pV({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          sizeBytes: e.sizeBytes,
          lineCount: e.lineCount
        });
      }
      function cm(e, t) {
        return {
          _privacyMode: t,
          requestId: e.requestId,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function lm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tm.UC({
          requestId: e.requestId,
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var um = r(75178);
      function dm(e, t) {
        return {
          _privacyMode: t,
          filePaths: e.filePaths.map(e => bt(e, Ye.PATH, "file_paths", t)),
          startLine: e.startLine,
          endLine: e.endLine,
          commitHashes: e.commitHashes,
          outputMode: e.outputMode,
          maxCommits: e.maxCommits,
          includeLineRanges: e.includeLineRanges
        };
      }
      function pm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new um.Fw({
          filePaths: e.filePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          startLine: e.startLine,
          endLine: e.endLine,
          commitHashes: e.commitHashes,
          outputMode: e.outputMode,
          maxCommits: e.maxCommits,
          includeLineRanges: e.includeLineRanges
        });
      }
      function mm(e, t) {
        return {
          _privacyMode: t,
          result: hm(e.result, t)
        };
      }
      function hm(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ym(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: vm(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fm(e, t, r) {
        return new um.Zc({
          result: gm(e.result, t, r)
        });
      }
      function gm(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wm(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: _m(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ym(e, t) {
        return {
          _privacyMode: t,
          attributionText: bt(e.attributionText, Ye.CODE, "attribution_text", t),
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0
        };
      }
      function wm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new um.v({
          attributionText: e.attributionText.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0
        });
      }
      function vm(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function _m(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new um.qL({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function bm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? dm(e.args, t) : void 0,
          result: void 0 !== e.result ? mm(e.result, t) : void 0
        };
      }
      function Sm(e, t, r) {
        return new um.ex({
          args: void 0 !== e.args ? pm(e.args, t, r) : void 0,
          result: void 0 !== e.result ? fm(e.result, t, r) : void 0
        });
      }
      var km = r(85814);
      function xm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Im(e.args, t) : void 0,
          result: void 0 !== e.result ? Cm(e.result, t) : void 0
        };
      }
      function Em(e, t, r) {
        return new km.JU({
          args: void 0 !== e.args ? Tm(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Am(e.result, t, r) : void 0
        });
      }
      function Im(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId
        };
      }
      function Tm(e, t, r) {
        return new km.W1({
          agentId: e.agentId
        });
      }
      function Cm(e, t) {
        return {
          _privacyMode: t,
          result: Pm(e.result, t)
        };
      }
      function Pm(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Mm(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Dm(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Am(e, t, r) {
        return new km.y$({
          result: Rm(e.result, t, r)
        });
      }
      function Rm(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Jm(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: qm(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mm(e, t) {
        return {
          _privacyMode: t,
          appliedChanges: e.appliedChanges.map(e => Om(e, t))
        };
      }
      function Jm(e, t, r) {
        return new km.ud({
          appliedChanges: e.appliedChanges.map(e => Bm(e, t, r))
        });
      }
      function Om(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          changeType: e.changeType,
          beforeContent: void 0 !== e.beforeContent ? bt(e.beforeContent, Ye.CODE, "before_content", t) : void 0,
          afterContent: void 0 !== e.afterContent ? bt(e.afterContent, Ye.CODE, "after_content", t) : void 0,
          error: void 0 !== e.error ? bt(e.error, Ye.CODE, "error", t) : void 0,
          messageForModel: void 0 !== e.messageForModel ? bt(e.messageForModel, Ye.CODE, "message_for_model", t) : void 0
        };
      }
      function Bm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new km.H4({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          changeType: e.changeType,
          beforeContent: e.beforeContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          afterContent: e.afterContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageForModel: e.messageForModel?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Dm(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t),
          appliedChanges: e.appliedChanges.map(e => Om(e, t))
        };
      }
      function qm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new km.rQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          appliedChanges: e.appliedChanges.map(e => Bm(e, t, r))
        });
      }
      var Nm = r(68892);
      function Fm(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Lm(e.args, t) : void 0,
          result: void 0 !== e.result ? Gm(e.result, t) : void 0
        };
      }
      function Um(e, t, r) {
        return new Nm.OU({
          args: void 0 !== e.args ? $m(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Wm(e.result, t, r) : void 0
        });
      }
      function Lm(e, t) {
        return {
          _privacyMode: t,
          title: bt(e.title, Ye.CODE, "title", t),
          questions: e.questions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              prompt: bt(e.prompt, Ye.CODE, "prompt", t),
              options: e.options.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  id: e.id,
                  label: bt(e.label, Ye.CODE, "label", t)
                };
              }(e, t)),
              allowMultiple: e.allowMultiple
            };
          }(e, t)),
          runAsync: e.runAsync,
          asyncOriginalToolCallId: e.asyncOriginalToolCallId
        };
      }
      function $m(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nm.ju({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          questions: e.questions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Nm.WW({
              id: e.id,
              prompt: e.prompt.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              options: e.options.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new Nm.pq({
                  id: e.id,
                  label: e.label.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
                  })
                });
              }(e, t, r)),
              allowMultiple: e.allowMultiple
            });
          }(e, t, r)),
          runAsync: e.runAsync,
          asyncOriginalToolCallId: e.asyncOriginalToolCallId
        });
      }
      function jm(e, t) {
        return {
          _privacyMode: t,
          interactionId: e.interactionId
        };
      }
      function Gm(e, t) {
        return {
          _privacyMode: t,
          result: zm(e.result, t)
        };
      }
      function zm(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Km(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Qm(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Zm(e.value, t)
            };
          case "async":
            return {
              case: "async",
              value: jm(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wm(e, t, r) {
        return new Nm.tz({
          result: Hm(e.result, t, r)
        });
      }
      function Hm(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Vm(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Xm(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: eh(e.value, t, r)
            };
          case "async":
            return {
              case: "async",
              value: (n = e.value, new Nm.yt({
                interactionId: n.interactionId
              }))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function Km(e, t) {
        return {
          _privacyMode: t,
          answers: e.answers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: bt(e.freeformText, Ye.CODE, "freeform_text", t)
            };
          }(e, t))
        };
      }
      function Vm(e, t, r) {
        return new Nm.dE({
          answers: e.answers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Nm.wh({
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: e.freeformText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function Ym(e, t) {
        return {
          answers: [],
          ...t,
          _privacyMode: e
        };
      }
      function Qm(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t)
        };
      }
      function Xm(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nm.Ww({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Zm(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function eh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nm.ox({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var th = r(46326);
      function rh(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          blockUntilMs: e.blockUntilMs,
          regex: void 0 !== e.regex ? bt(e.regex, Ye.CODE, "regex", t) : void 0
        };
      }
      function nh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new th.wj({
          taskId: e.taskId,
          blockUntilMs: e.blockUntilMs,
          regex: e.regex?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function sh(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: bt(e.outputFilePath, Ye.PATH, "output_file_path", t),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: void 0 !== e.regexMatch ? bt(e.regexMatch, Ye.CODE, "regex_match", t) : void 0,
          exitCode: e.exitCode,
          wakeReason: e.wakeReason
        };
      }