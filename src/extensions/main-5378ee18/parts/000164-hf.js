class hf {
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
          for (const n of e) " " !== n && "\t" !== n && r++, pf.has(n) && t++;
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
                o = Math.min(this.SINGLE_LINE_LOOP_MAX_P_LIMIT, n),
                s = this.insideCodeFence ? this.config.singleLineLoopMinRepetitionsInCodeFence() : this.SINGLE_LINE_LOOP_MIN_REPETITIONS;
              let i = this.insideCodeFence ? this.config.singleLineLoopMinPTimesKInCodeFence() : this.SINGLE_LINE_LOOP_MIN_P_TIMES_K;
              this.isBinaryLikeLine(this.currentLine) && (i = Math.max(i, 256));
              for (let a = 1; a <= o; a++) {
                if (!(31 & a) && this.markTimedOutIfNeeded({
                  caller: t,
                  deadlineMs: r,
                  phase: "single_line",
                  startTime: e
                })) return !1;
                if (this.currentLine[n] === this.currentLine[n - a]) {
                  const r = ++this.periodMatchRunLengths[a],
                    n = Math.floor(r / a) + 1;
                  if (n >= s && a * n >= i) {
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
            o = Math.min(this.lineCount - 1, this.MAX_LINE_QUEUE_SIZE - 1);
          for (let s = 1; s <= o; s++) {
            if (!(7 & s) && this.markTimedOutIfNeeded({
              caller: e,
              deadlineMs: t,
              phase: "multi_line",
              startTime: r
            })) return null;
            const o = this.lineCount - 1 - s;
            if (n === this.getLineAt(o)) {
              const t = ++this.multiLinePeriodMatchRunLengths[s],
                n = Math.floor(t / s) + 1,
                o = s * n,
                i = this.insideCodeFence;
              let a = i ? this.config.multiLineLoopMinRepetitionsInCodeFence() : this.MULTI_LINE_LOOP_MIN_REPETITIONS,
                l = i ? this.config.multiLineLoopMinPTimesKInCodeFence() : this.config.multiLineLoopMinPTimesK(),
                c = i ? this.config.multiLineLoopMinTotalCharsInCodeFence() : this.config.multiLineLoopMinTotalChars();
              if (this.isBinaryLikeMultiLineRoot(s) && (a = Math.max(a, 16), l = Math.max(l, 16), c = Math.max(c, 384)), n >= a && o >= l) {
                const t = [];
                for (let e = this.lineCount - 1 - s + 1; e < this.lineCount; e++) t.push(this.getLineAt(e));
                if (t.reduce((e, t) => e + t.length, 0) * n < c) continue;
                return this.detectedMultiLinePattern = t, this.hooks?.onMultiLineCheck && this.hooks.onMultiLineCheck({
                  latencyMs: performance.now() - r,
                  result: "loop_detected",
                  caller: e
                }), t;
              }
            } else this.multiLinePeriodMatchRunLengths[s] = 0;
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
      const mf = (0, dt.h)("@anysphere/agent:loop-detection"),
        ff = ($m({
          name: "multi_message_loop_nudge"
        }), (0, et.Pu)("agent.assistant_message_looping", {
          description: "Count of agent message loops detected",
          labelNames: ["loop_kind", "isLoopReoccurrence", "caller"]
        })),
        gf = ((0, et.v5)("agent.assistant_message_looping.latency_ms", {
          description: "Latency of loop detection in milliseconds",
          labelNames: ["result", "caller"]
        }), (0, et.v5)("agent.single_message_looping.check_for_loop.latency_ms", {
          description: "Latency of single-message loop detector checks in milliseconds",
          labelNames: ["result", "caller", "channel"]
        })),
        yf = {
          response: {
            single_line: "single_message_single_line",
            multi_line: "single_message_multi_line"
          },
          reasoning: {
            single_line: "single_message_reasoning_single_line",
            multi_line: "single_message_reasoning_multi_line"
          }
        },
        vf = (0, yt.cF)(Symbol.for("anysphere.agent.suppressLoopEvidencePreview"), !1);
      function wf(e, t) {
        const r = (0, Ah.createHash)("sha256");
        r.update(`cursor-agent-loop-evidence-v1:${e}:`);
        for (const e of t) r.update(`${Buffer.byteLength(e, "utf8")}:`), r.update(e, "utf8");
        return r.digest("hex");
      }
      function bf(e, t) {
        if (void 0 !== e) try {
          e.onDetection(t);
        } catch {}
      }
      function _f(e, t) {
        try {
          e?.onMitigation?.(t);
        } catch {}
      }
      function Sf(e) {
        return void 0 !== e.singleMessageLoopDetection ? e.singleMessageLoopDetection : !0 === e.featureFlags?.nalLoopDetection ? {
          responseAction: "retry_once"
        } : void 0;
      }
      class xf extends Mh {
        constructor(e) {
          super("assistantMessage" === e.loopType ? `Agent loop detected: pattern of ${e.patternLength} messages repeating` : `Agent single-message loop detected: ${e.loopKind}`, Ih.FailedPrecondition, void 0, [new R.vj({
            error: R.yM.INTERNAL,
            details: new R.ej({
              title: "Agent Looping Detected",
              detail: "The model got stuck in a repeating response pattern, so this turn was stopped. Please try again with a different model or start a new conversation. If the problem persists, please contact support.",
              isRetryable: !1,
              additionalInfo: "singleMessage" === e.loopType ? If(e) : {}
            })
          })]), this.name = "AgentLoopError", this.loopType = e.loopType, "singleMessage" === e.loopType && (this.singleMessageLoopKind = e.loopKind, this.repetitions = e.repetitions, this.period = e.period, this.evidenceFingerprint = e.evidenceFingerprint);
        }
      }
      xf.telemetryName = "AgentLoopError";
      const kf = new Set(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line"]);
      const Tf = "agentLoopKind",
        Ef = "agentLoopRepetitions",
        Cf = "agentLoopPeriod";
      function If(e) {
        const t = {
          [Tf]: e.loopKind,
          [Ef]: String(e.repetitions)
        };
        return void 0 !== e.period && (t[Cf] = String(e.period)), t;
      }
      function Af(e) {
        let t = e.indexOf("<think>");
        for (; -1 !== t;) {
          const r = e.indexOf("</think>", t);
          if (-1 === r) break;
          t = (e = e.slice(0, t) + e.slice(r + 8)).indexOf("<think>", t);
        }
        return e;
      }
      class Pf extends hf {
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
      function Mf(e, t) {
        const r = e.getSingleLineLoopInfo(),
          n = e.getMultiLineLoopInfo(),
          o = r ?? n;
        return o ? {
          loopKind: yf[t][r ? "single_line" : "multi_line"],
          pattern: o.pattern,
          repetitions: o.repetitions,
          period: r?.period
        } : null;
      }
      function Rf(e) {
        const t = e.channel ?? "response";
        if (e.detector.loopDetected()) {
          const r = Mf(e.detector, t);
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
          o = performance.now() - r;
        if (!n && e.detector.timedOut()) return gf.histogram(e.ctx, o, {
          result: "timeout",
          caller: e.caller,
          channel: t
        }), mf.info(e.ctx, "NAL single-message loop detection timed out; failing open", {
          caller: e.caller,
          channel: t,
          newTextLength: e.newText.length
        }), {
          loopDetected: !1
        };
        if (!n) return gf.histogram(e.ctx, o, {
          result: "no_loop_detected",
          caller: e.caller,
          channel: t
        }), {
          loopDetected: !1
        };
        const s = Mf(e.detector, t);
        if (!s) return gf.histogram(e.ctx, o, {
          result: "no_loop_detected",
          caller: e.caller,
          channel: t
        }), {
          loopDetected: !1
        };
        gf.histogram(e.ctx, o, {
          result: "loop_detected",
          caller: e.caller,
          channel: t
        }), mf.warn(e.ctx, "NAL single-message looping detected", {
          loopKind: s.loopKind,
          repetitions: s.repetitions,
          period: s.period,
          ...(e.ctx.get(vf) ? {} : {
            patternPreview: `${s.pattern.slice(0, 200)}${s.pattern.length > 200 ? "..." : ""}`
          })
        }), ff.increment(e.ctx, 1, {
          loop_kind: s.loopKind,
          isLoopReoccurrence: "false",
          caller: e.caller
        });
        lf(e.ctx).trackLoopDetected(e.ctx, {
          loopKind: s.loopKind,
          isLoopReoccurrence: !1,
          period: s.period,
          repetitions: s.repetitions
        });
        const i = wf(s.loopKind, [s.pattern]);
        return bf(e.reporting, {
          loopKind: s.loopKind,
          repetitions: s.repetitions,
          period: s.period,
          isReoccurrence: !1,
          evidenceFingerprint: i,
          candidateMitigation: "response" === t || "single_message_reasoning_single_line" === s.loopKind ? "single_message_retry" : "none"
        }), {
          loopDetected: !0,
          ...s,
          evidenceFingerprint: i
        };
      }
      function Of(e) {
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
      function Df(e) {
        const t = e.content;
        if (wr(t)) return t.safeTransform(e => Af(e));
        if ("string" == typeof t) return br(Af(t), Vt.CODE, "extractedTextContent", e._privacyMode);
        if (Array.isArray(t)) {
          return br(Af(t.map(e => "text" === e.type ? e.text.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED) : "").filter(Boolean).join("\n")), Vt.CODE, "extractedTextContent", e._privacyMode);
        }
        return Sr("");
      }
      function Nf(e, t) {
        return xp(e, {
          ...t,
          textContentLengthFn: e => Df(e).length
        });
      }
      const Ff = (0, dt.h)("@anysphere/agent");
      function Lf(e, t) {
        const r = r => e.findLastIndex(e => "user" === e.role && (t?.includeSummaryMessages || !e.providerOptions?.cursor?.isSummary) && !r(e)),
          n = r(hp);
        return -1 !== n ? n : r(dp);
      }
      var Uf = r(64500);
      function Bf(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? qf(e.start, t) : void 0,
          end: void 0 !== e.end ? qf(e.end, t) : void 0
        };
      }
      function $f(e, t, r) {
        return new Uf.Q6({
          start: void 0 !== e.start ? jf(e.start, t, r) : void 0,
          end: void 0 !== e.end ? jf(e.end, t, r) : void 0
        });
      }
      function qf(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          column: e.column
        };
      }
      function jf(e, t, r) {
        return new Uf.yX({
          line: e.line,
          column: e.column
        });
      }
      function Jf(e, t) {
        return {
          _privacyMode: t,
          filePath: br(e.filePath, Vt.PATH, "file_path", t),
          sizeBytes: e.sizeBytes,
          lineCount: e.lineCount
        };
      }
      function zf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Uf.pV({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          sizeBytes: e.sizeBytes,
          lineCount: e.lineCount
        });
      }
      function Hf(e, t) {
        return {
          _privacyMode: t,
          requestId: e.requestId,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function Wf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Uf.UC({
          requestId: e.requestId,
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Gf(e, t) {
        return {
          _privacyMode: t,
          filePaths: e.filePaths.map(e => br(e, Vt.PATH, "file_paths", t)),
          startLine: e.startLine,
          endLine: e.endLine,
          commitHashes: e.commitHashes,
          outputMode: e.outputMode,
          maxCommits: e.maxCommits,
          includeLineRanges: e.includeLineRanges
        };
      }
      function Yf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new L.Fw({
          filePaths: e.filePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          startLine: e.startLine,
          endLine: e.endLine,
          commitHashes: e.commitHashes,
          outputMode: e.outputMode,
          maxCommits: e.maxCommits,
          includeLineRanges: e.includeLineRanges
        });
      }
      function Vf(e, t) {
        return {
          _privacyMode: t,
          result: Kf(e.result, t)
        };
      }
      function Kf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Qf(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: tg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Zf(e, t, r) {
        return new L.Zc({
          result: Xf(e.result, t, r)
        });
      }
      function Xf(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: eg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: rg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Qf(e, t) {
        return {
          _privacyMode: t,
          attributionText: br(e.attributionText, Vt.CODE, "attribution_text", t),
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0
        };
      }
      function eg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new L.v({
          attributionText: e.attributionText.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0
        });
      }
      function tg(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function rg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new L.qL({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ng(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Gf(e.args, t) : void 0,
          result: void 0 !== e.result ? Vf(e.result, t) : void 0
        };
      }
      function og(e, t, r) {
        return new L.ex({
          args: void 0 !== e.args ? Yf(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Zf(e.result, t, r) : void 0
        });
      }
      function sg(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ag(e.args, t) : void 0,
          result: void 0 !== e.result ? cg(e.result, t) : void 0
        };
      }
      function ig(e, t, r) {
        return new N.JU({
          args: void 0 !== e.args ? lg(e.args, t, r) : void 0,
          result: void 0 !== e.result ? dg(e.result, t, r) : void 0
        });
      }
      function ag(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId
        };
      }
      function lg(e, t, r) {
        return new N.W1({
          agentId: e.agentId
        });
      }
      function cg(e, t) {
        return {
          _privacyMode: t,
          result: ug(e.result, t)
        };
      }
      function ug(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hg(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: yg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dg(e, t, r) {
        return new N.y$({
          result: pg(e.result, t, r)
        });
      }
      function pg(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: vg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hg(e, t) {
        return {
          _privacyMode: t,
          appliedChanges: e.appliedChanges.map(e => fg(e, t))
        };
      }
      function mg(e, t, r) {
        return new N.ud({
          appliedChanges: e.appliedChanges.map(e => gg(e, t, r))
        });
      }
      function fg(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          changeType: e.changeType,
          beforeContent: void 0 !== e.beforeContent ? br(e.beforeContent, Vt.CODE, "before_content", t) : void 0,
          afterContent: void 0 !== e.afterContent ? br(e.afterContent, Vt.CODE, "after_content", t) : void 0,
          error: void 0 !== e.error ? br(e.error, Vt.CODE, "error", t) : void 0,
          messageForModel: void 0 !== e.messageForModel ? br(e.messageForModel, Vt.CODE, "message_for_model", t) : void 0
        };
      }
      function gg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new N.H4({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          changeType: e.changeType,
          beforeContent: e.beforeContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          afterContent: e.afterContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          messageForModel: e.messageForModel?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function yg(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t),
          appliedChanges: e.appliedChanges.map(e => fg(e, t))
        };
      }
      function vg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new N.rQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          appliedChanges: e.appliedChanges.map(e => gg(e, t, r))
        });
      }
      var wg = r(68892);
      function bg(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Sg(e.args, t) : void 0,
          result: void 0 !== e.result ? Tg(e.result, t) : void 0
        };
      }
      function _g(e, t, r) {
        return new wg.OU({
          args: void 0 !== e.args ? xg(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Cg(e.result, t, r) : void 0
        });
      }
      function Sg(e, t) {
        return {
          _privacyMode: t,
          title: br(e.title, Vt.CODE, "title", t),
          questions: e.questions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              prompt: br(e.prompt, Vt.CODE, "prompt", t),
              options: e.options.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  id: e.id,
                  label: br(e.label, Vt.CODE, "label", t)
                };
              }(e, t)),
              allowMultiple: e.allowMultiple
            };
          }(e, t)),
          runAsync: e.runAsync,
          asyncOriginalToolCallId: e.asyncOriginalToolCallId
        };
      }
      function xg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new wg.ju({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          questions: e.questions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new wg.WW({
              id: e.id,
              prompt: e.prompt.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              options: e.options.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  o = r?.enforcing;
                return new wg.pq({
                  id: e.id,
                  label: e.label.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: o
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
      function kg(e, t) {
        return {
          _privacyMode: t,
          interactionId: e.interactionId
        };
      }
      function Tg(e, t) {
        return {
          _privacyMode: t,
          result: Eg(e.result, t)
        };
      }
      function Eg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ag(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Rg(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Dg(e.value, t)
            };
          case "async":
            return {
              case: "async",
              value: kg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Cg(e, t, r) {
        return new wg.tz({
          result: Ig(e.result, t, r)
        });
      }
      function Ig(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Pg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Og(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Ng(e.value, t, r)
            };
          case "async":
            return {
              case: "async",
              value: (n = e.value, new wg.yt({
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
      function Ag(e, t) {
        return {
          _privacyMode: t,
          answers: e.answers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: br(e.freeformText, Vt.CODE, "freeform_text", t)
            };
          }(e, t))
        };
      }
      function Pg(e, t, r) {
        return new wg.dE({
          answers: e.answers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new wg.wh({
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: e.freeformText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function Mg(e, t) {
        return {
          answers: [],
          ...t,
          _privacyMode: e
        };
      }
      function Rg(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t)
        };
      }
      function Og(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new wg.Ww({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Dg(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function Ng(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new wg.ox({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var Fg = r(46326);
      function Lg(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          blockUntilMs: e.blockUntilMs,
          regex: void 0 !== e.regex ? br(e.regex, Vt.CODE, "regex", t) : void 0
        };
      }
      function Ug(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Fg.wj({
          taskId: e.taskId,
          blockUntilMs: e.blockUntilMs,
          regex: e.regex?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Bg(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: br(e.outputFilePath, Vt.PATH, "output_file_path", t),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: void 0 !== e.regexMatch ? br(e.regexMatch, Vt.CODE, "regex_match", t) : void 0,
          exitCode: e.exitCode,
          wakeReason: e.wakeReason
        };
      }