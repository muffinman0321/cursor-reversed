class le {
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
          for (const n of e) " " !== n && "\t" !== n && r++, ce.has(n) && t++;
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
      const ue = (0, u.h)("@anysphere/agent:loop-detection"),
        de = U({
          name: "multi_message_loop_nudge"
        }),
        pe = (0, p.Pu)("agent.assistant_message_looping", {
          description: "Count of agent message loops detected",
          labelNames: ["loop_kind", "isLoopReoccurrence", "caller"]
        }),
        me = (0, p.v5)("agent.assistant_message_looping.latency_ms", {
          description: "Latency of loop detection in milliseconds",
          labelNames: ["result", "caller"]
        }),
        he = (0, p.v5)("agent.single_message_looping.check_for_loop.latency_ms", {
          description: "Latency of single-message loop detector checks in milliseconds",
          labelNames: ["result", "caller", "channel"]
        }),
        fe = {
          response: {
            single_line: "single_message_single_line",
            multi_line: "single_message_multi_line"
          },
          reasoning: {
            single_line: "single_message_reasoning_single_line",
            multi_line: "single_message_reasoning_multi_line"
          }
        },
        ge = (0, k.cF)(Symbol.for("anysphere.agent.suppressLoopEvidencePreview"), !1);
      function ye(e, t) {
        const r = (0, J.createHash)("sha256");
        r.update(`cursor-agent-loop-evidence-v1:${e}:`);
        for (const e of t) r.update(`${Buffer.byteLength(e, "utf8")}:`), r.update(e, "utf8");
        return r.digest("hex");
      }
      function we(e, t) {
        if (void 0 !== e) try {
          e.onDetection(t);
        } catch {}
      }
      function ve(e, t) {
        try {
          e?.onMitigation?.(t);
        } catch {}
      }
      function _e(e) {
        return void 0 !== e.singleMessageLoopDetection ? e.singleMessageLoopDetection : !0 === e.featureFlags?.nalLoopDetection ? {
          responseAction: "retry_once"
        } : void 0;
      }
      class be extends B.T {
        constructor(e) {
          super("assistantMessage" === e.loopType ? `Agent loop detected: pattern of ${e.patternLength} messages repeating` : `Agent single-message loop detected: ${e.loopKind}`, M.C.FailedPrecondition, void 0, [new R.vj({
            error: R.yM.INTERNAL,
            details: new R.ej({
              title: "Agent Looping Detected",
              detail: "The model got stuck in a repeating response pattern, so this turn was stopped. Please try again with a different model or start a new conversation. If the problem persists, please contact support.",
              isRetryable: !1,
              additionalInfo: "singleMessage" === e.loopType ? Ee(e) : {}
            })
          })]), this.name = "AgentLoopError", this.loopType = e.loopType, "singleMessage" === e.loopType && (this.singleMessageLoopKind = e.loopKind, this.repetitions = e.repetitions, this.period = e.period, this.evidenceFingerprint = e.evidenceFingerprint);
        }
      }
      be.telemetryName = "AgentLoopError";
      const Se = new Set(["single_message_single_line", "single_message_multi_line", "single_message_reasoning_single_line", "single_message_reasoning_multi_line"]);
      const ke = "agentLoopKind",
        Ie = "agentLoopRepetitions",
        xe = "agentLoopPeriod";
      function Ee(e) {
        const t = {
          [ke]: e.loopKind,
          [Ie]: String(e.repetitions)
        };
        return void 0 !== e.period && (t[xe] = String(e.period)), t;
      }
      function Ce(e) {
        if (e instanceof be) return e;
        if (e.code === M.C.FailedPrecondition) for (const t of e.findDetails(R.vj)) {
          const e = t.details?.additionalInfo ?? {},
            r = e[ke],
            n = Number(e[Ie]);
          if (void 0 === r || !Se.has(r) || !Number.isFinite(n)) continue;
          const s = e[xe];
          return new be({
            loopType: "singleMessage",
            loopKind: r,
            repetitions: n,
            period: void 0 === s ? void 0 : Number(s)
          });
        }
      }
      function Te(e) {
        let t = e.indexOf("<think>");
        for (; -1 !== t;) {
          const r = e.indexOf("</think>", t);
          if (-1 === r) break;
          t = (e = e.slice(0, t) + e.slice(r + 8)).indexOf("<think>", t);
        }
        return e;
      }
      const Pe = 4096;
      function Ae(e) {
        if ("string" == typeof e) return e.slice(0, Pe);
        if (Array.isArray(e)) {
          let t = "",
            r = "";
          for (const n of e) {
            if ("string" == typeof n) t += n;else if ("object" == typeof n && null !== n) {
              const e = n;
              if ("text" === e.type && "string" == typeof e.text) t += e.text;else if ("image" === e.type) {
                const t = "string" == typeof e.data ? e.data : "string" == typeof e.image ? e.image : "";
                r += `<image:${t.length}:${t.slice(0, 256)}>`;
              } else "string" == typeof e.type && (t += `<${e.type}>`);
            }
            if (t.length >= Pe && r.length >= Pe) break;
          }
          return t.slice(0, Pe) + r.slice(0, Pe);
        }
        if (null == e) return "";
        if ("object" == typeof e) try {
          return JSON.stringify(e).slice(0, Pe);
        } catch (e) {
          return "";
        }
        return String(e).slice(0, Pe);
      }
      function Je(e, t = {}) {
        const r = [],
          n = new Map();
        for (const s of e) {
          if ("system" === s.role) continue;
          if ("tool" === s.role) {
            const e = r[r.length - 1];
            if (void 0 !== e && "assistant" === e.role && Array.isArray(s.content)) {
              const r = s.providerOptions?.cursor?.highLevelToolCallResult,
                o = "object" != typeof r || null === r || Array.isArray(r) ? void 0 : r.output;
              for (const r of s.content) if ("object" == typeof r && null !== r && "tool-result" === r.type) {
                void 0 !== t.isWaitToolResult && (e.toolResultWaited = !1 !== e.toolResultWaited && t.isWaitToolResult(n.get(r.toolCallId) ?? {
                  toolName: r.toolName,
                  args: void 0
                }, o));
                const s = r,
                  i = Array.isArray(s.experimental_content) ? s.experimental_content : s.result;
                e.toolResultTexts ??= [], e.toolResultTexts.push(Ae(i));
              }
              const i = s.providerOptions?.cursor?.transientKind;
              "string" == typeof i && (e.transientRetryKinds ??= [], e.transientRetryKinds.push(i));
            }
            continue;
          }
          if ("user" !== s.role && "assistant" !== s.role) continue;
          let e = "";
          const o = [];
          if ("string" == typeof s.content) e = s.content;else if (Array.isArray(s.content)) for (const t of s.content) if ("string" == typeof t) e += t;else if ("object" == typeof t && null !== t && "type" in t) if ("text" === t.type && "text" in t) e += t.text;else if ("tool-call" === t.type) {
            const e = t,
              r = {
                toolName: e.toolName,
                args: e.args
              };
            o.push(r), n.set(e.toolCallId, r);
          }
          const i = Te(e).trim();
          r.push({
            role: s.role,
            text: i,
            toolCalls: o.length > 0 ? o : void 0
          });
        }
        return r;
      }
      function Re(e, t = {}) {
        const {
            ignoreToolArgs: r = !1,
            onlyToolArgs: n = !1,
            normalizeText: s
          } = t,
          o = void 0 === s ? e.text : s(e.text);
        let i = "";
        return e.toolCalls && e.toolCalls.length > 0 && (i = e.toolCalls.map(e => `${e.toolName}:${null !== e.args && void 0 !== e.args ? JSON.stringify(e.args) : ""}`).sort().join("|"), i && (i = `<<<TOOLS>>>${i}`)), n ? i : r ? o : `${o}${i}`;
      }
      function Be(e, t, r) {
        if (e.length < t) return null;
        const n = e.length - 1;
        if (e[n].length < r) return null;
        const s = new Array(n + 1).fill(0);
        for (let t = 1; t <= n; t++) for (let r = 1; r <= t; r++) s[r] = e[t] === e[t - r] ? s[r] + 1 : 0;
        for (let e = 1; e <= n; e++) {
          const r = s[e];
          if (Math.floor(r / e) >= t) return {
            patternLength: e,
            patternStartIdx: n - e + 1 - r
          };
        }
        return null;
      }
      function Me(e) {
        const {
            keys: t,
            messages: r,
            repetitionTolerantTools: n,
            normalize: s
          } = e,
          {
            patternStartIdx: o,
            patternLength: i
          } = e.pattern,
          a = r.slice(o, o + i),
          c = void 0 !== n && a.length > 0 && a.every(e => void 0 !== e.toolCalls && e.toolCalls.length > 0 && e.toolCalls.every(e => n.isTolerantToolCall(e.toolName, e.args))),
          l = n?.isWaitToolCall,
          u = e => !0 === e.toolResultWaited || void 0 !== l && (e.toolCalls ?? []).some(e => l(e.toolName, e.args)),
          d = function (e, {
            patternStartIdx: t,
            patternLength: r
          }) {
            const n = e.slice(t, t + r),
              s = [];
            for (let o = t; o + r <= e.length; o += r) {
              for (let t = 0; t < r; t++) if (e[o + t] !== n[t]) return s;
              s.push(o);
            }
            return s;
          }(t, e.pattern),
          p = void 0 !== n && d.length > 0 && d.every(e => r.slice(e, e + i).some(u)),
          m = function (e) {
            const {
              messages: t,
              occurrenceStarts: r,
              patternLength: n,
              normalize: s
            } = e;
            return r.map(e => {
              const r = [];
              for (let o = 0; o < n; o++) {
                for (const n of t[e + o].toolResultTexts ?? []) r.push(void 0 === s ? n : s(n));
                r.push("");
              }
              return r.join("\0");
            });
          }({
            messages: r,
            occurrenceStarts: d,
            patternLength: i,
            normalize: s
          });
        let h = 0;
        for (let e = 1; e < m.length; e++) m[e] === m[e - 1] && h++;
        const f = Math.max(0, m.length - 1),
          g = h < f;
        return {
          isTolerantPattern: c || p,
          resultsChanged: g,
          everyOccurrenceChanged: f > 0 && 0 === h,
          noProgress: f > 0 && !g && !p
        };
      }
      class qe extends le {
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
      function Oe(e, t) {
        const r = e.getSingleLineLoopInfo(),
          n = e.getMultiLineLoopInfo(),
          s = r ?? n;
        return s ? {
          loopKind: fe[t][r ? "single_line" : "multi_line"],
          pattern: s.pattern,
          repetitions: s.repetitions,
          period: r?.period
        } : null;
      }
      function De(e) {
        const t = e.channel ?? "response";
        if (e.detector.loopDetected()) {
          const r = Oe(e.detector, t);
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
        if (!n && e.detector.timedOut()) return he.histogram(e.ctx, s, {
          result: "timeout",
          caller: e.caller,
          channel: t
        }), ue.info(e.ctx, "NAL single-message loop detection timed out; failing open", {
          caller: e.caller,
          channel: t,
          newTextLength: e.newText.length
        }), {
          loopDetected: !1
        };
        if (!n) return he.histogram(e.ctx, s, {
          result: "no_loop_detected",
          caller: e.caller,
          channel: t
        }), {
          loopDetected: !1
        };
        const o = Oe(e.detector, t);
        if (!o) return he.histogram(e.ctx, s, {
          result: "no_loop_detected",
          caller: e.caller,
          channel: t
        }), {
          loopDetected: !1
        };
        he.histogram(e.ctx, s, {
          result: "loop_detected",
          caller: e.caller,
          channel: t
        }), ue.warn(e.ctx, "NAL single-message looping detected", {
          loopKind: o.loopKind,
          repetitions: o.repetitions,
          period: o.period,
          ...(e.ctx.get(ge) ? {} : {
            patternPreview: `${o.pattern.slice(0, 200)}${o.pattern.length > 200 ? "..." : ""}`
          })
        }), pe.increment(e.ctx, 1, {
          loop_kind: o.loopKind,
          isLoopReoccurrence: "false",
          caller: e.caller
        });
        se(e.ctx).trackLoopDetected(e.ctx, {
          loopKind: o.loopKind,
          isLoopReoccurrence: !1,
          period: o.period,
          repetitions: o.repetitions
        });
        const i = ye(o.loopKind, [o.pattern]);
        return we(e.reporting, {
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
      function Ne(e) {
        for (let t = e.length - 1; t >= 0; t--) if ("user" === e[t].role) return t;
        return -1;
      }
      function Ue(e) {
        return {
          role: "assistant",
          text: Te(e.currentMessageText).trim(),
          toolCalls: e.currentMessageToolCalls,
          toolResultTexts: e.currentMessageToolResultTexts,
          transientRetryKinds: e.currentMessageTransientRetryKinds,
          toolResultWaited: e.currentMessageToolResultWaited
        };
      }
      function Fe(e, t) {
        const {
            currentMessages: r,
            isToolCall: n,
            minRepetitions: s = 3,
            minMessageLength: o = 50,
            shouldIgnoreToolArgs: i = !1,
            shouldOnlyCheckToolArgs: a = !1,
            isExemptToolResult: c,
            skippedRetryBudget: l,
            changedResultsMinRepetitions: u,
            progressMinRepetitions: d,
            normalizeToolResultForComparison: p,
            normalizeMessageTextForComparison: m,
            repetitionTolerantTools: h
          } = e,
          f = performance.now();
        if (!n) return {
          loopDetected: !1
        };
        const g = Je(r, {
            isWaitToolResult: h?.isWaitToolResult
          }),
          y = Ne(g);
        if (-1 === y) return {
          loopDetected: !1
        };
        function w(e, t) {
          if (a) return !0;
          return e.length >= o || t && !i;
        }
        function v() {
          let e = 0;
          return t => !!function (e) {
            return (e.transientRetryKinds?.length ?? 0) > 0 || void 0 !== c && !0 === e.toolResultTexts?.some(c);
          }(t) && !(void 0 !== l && e >= l) && (e++, !0);
        }
        const _ = v(),
          b = {
            ignoreToolArgs: i,
            onlyToolArgs: a,
            normalizeText: m
          },
          S = [],
          k = [];
        for (let e = y + 1; e < g.length; e++) {
          const t = g[e];
          if ("assistant" === t.role) {
            const e = (t.toolCalls?.length ?? 0) > 0;
            w(t.text, e) && !_(t) && (S.push(Re(t, b)), k.push(t));
          }
        }
        const I = Ue(e),
          x = (I.toolCalls?.length ?? 0) > 0;
        if (!w(I.text, x) || _(I)) return {
          loopDetected: !1
        };
        if (S.push(Re(I, b)), k.push(I), S.length < s) return {
          loopDetected: !1
        };
        let E = Be(S, s, o);
        if (!E) return {
          loopDetected: !1
        };
        const C = e => Me({
            keys: S,
            messages: k,
            pattern: e,
            repetitionTolerantTools: h,
            normalize: p
          }),
          T = C(E);
        let P = T.noProgress;
        {
          let e = s;
          if (T.isTolerantPattern && T.resultsChanged) return {
            loopDetected: !1
          };
          if (T.isTolerantPattern && void 0 !== h && (e = Math.max(e, h.minRepetitions)), T.everyOccurrenceChanged && void 0 !== d ? e = Math.max(e, d) : T.resultsChanged && void 0 !== u && (e = Math.max(e, u)), e > s) {
            if (E = Be(S, e, o), !E) return {
              loopDetected: !1
            };
            P = C(E).noProgress;
          }
        }
        let A = !1;
        if (y > 0) {
          const e = [],
            t = v();
          for (let r = 0; r < y; r++) {
            const n = g[r];
            if ("assistant" === n.role) {
              const r = (n.toolCalls?.length ?? 0) > 0;
              w(n.text, r) && !t(n) && e.push(Re(n, b));
            }
          }
          A = function (e, t, r) {
            if (e.length < t) return !1;
            const n = e.length - 1,
              s = new Array(n + 1).fill(0);
            for (let o = 1; o < e.length; o++) {
              const i = e[o];
              for (let a = 1; a <= Math.min(o, n); a++) if (i === e[o - a]) {
                const e = ++s[a],
                  n = Math.floor(e / a);
                if (i.length >= r && n >= t) return !0;
              } else s[a] = 0;
            }
            return !1;
          }(e, s, o);
        }
        const J = S.slice(E.patternStartIdx, E.patternStartIdx + E.patternLength),
          R = a ? "multi_message_only_toolcall_args" : i ? "multi_message_ignoring_toolcall_args" : "multi_message";
        if (e.ctx) {
          ue.warn(e.ctx, "NAL assistant message looping detected", {
            loopKind: R,
            isLoopReoccurrence: A,
            patternLength: E.patternLength,
            repetitions: s,
            ...(e.ctx.get(ge) ? {} : {
              firstPatternKeyPreview: J[0]?.slice(0, 200) ?? ""
            })
          }), pe.increment(e.ctx, 1, {
            loop_kind: R,
            isLoopReoccurrence: A ? "true" : "false",
            caller: "cli"
          }), me.histogram(e.ctx, performance.now() - f, {
            result: "loop_detected",
            caller: "cli"
          });
          se(e.ctx).trackLoopDetected(e.ctx, {
            loopKind: "multi_message_only_toolcall_args" === R ? "multi_message_only_toolcall_args" : "multi_message",
            isLoopReoccurrence: A,
            period: E.patternLength,
            repetitions: s
          });
        }
        const B = ye(R, function (e) {
          let t = e;
          for (let r = 1; r < e.length; r++) {
            const n = [...e.slice(r), ...e.slice(0, r)],
              s = n.findIndex((e, r) => e !== t[r]);
            -1 !== s && n[s] < t[s] && (t = n);
          }
          return t;
        }(J));
        return void 0 !== t && we(t.sink, {
          loopKind: R,
          repetitions: s,
          period: E.patternLength,
          isReoccurrence: A,
          evidenceFingerprint: B,
          candidateMitigation: t.candidateMitigation,
          noProgress: P
        }), {
          loopDetected: !0,
          loopKind: R,
          patternLength: E.patternLength,
          patternKeys: J,
          isReoccurrence: A,
          evidenceFingerprint: B
        };
      }
      function $e(e) {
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
      function Le(e) {
        const {
            currentMessages: t,
            shouldInjectReminder: r,
            appendMessage: n,
            minRepetitions: s,
            minMessageLength: o
          } = e,
          i = t => {
            if (!r) return;
            n($e({
              evidenceFingerprint: t.evidenceFingerprint,
              kind: "multi_message_outbound_flood" === t.loopKind ? "multi_message_outbound_flood" : "multi_message"
            }));
            const s = void 0 !== t.evidenceFingerprint && !0 === e.appliedNudgeFingerprints?.has(t.evidenceFingerprint);
            void 0 !== e.ctx && j(e.ctx, de.applied(void 0, {
              log: {
                loop_kind: t.loopKind ?? "multi_message",
                looped_again: s
              }
            })), void 0 !== t.evidenceFingerprint && (e.appliedNudgeFingerprints?.add(t.evidenceFingerprint), ve(e.reporting, {
              loopKind: t.loopKind ?? "multi_message",
              evidenceFingerprint: t.evidenceFingerprint,
              mitigation: "multi_message_nudge",
              stage: s ? "looped_again" : "applied"
            }));
          };
        let a = -1;
        for (let e = t.length - 1; e >= 0; e--) if ("assistant" === t[e].role) {
          a = e;
          break;
        }
        if (-1 === a) return {
          loopDetected: !1
        };
        const c = Je(t.slice(a), {
          isWaitToolResult: e.repetitionTolerantTools?.isWaitToolResult
        });
        if (0 === c.length) return {
          loopDetected: !1
        };
        const l = c[0],
          u = {
            ctx: e.ctx,
            currentMessages: t.slice(0, a),
            currentMessageText: l.text,
            currentMessageToolCalls: l.toolCalls,
            currentMessageToolResultTexts: l.toolResultTexts,
            currentMessageTransientRetryKinds: l.transientRetryKinds,
            currentMessageToolResultWaited: l.toolResultWaited,
            isToolCall: (l.toolCalls?.length ?? 0) > 0,
            minRepetitions: s,
            minMessageLength: o,
            isExemptToolResult: e.isExemptToolResult,
            skippedRetryBudget: e.skippedRetryBudget,
            changedResultsMinRepetitions: e.changedResultsMinRepetitions,
            progressMinRepetitions: e.progressMinRepetitions,
            normalizeToolResultForComparison: e.normalizeToolResultForComparison,
            normalizeMessageTextForComparison: e.normalizeMessageTextForComparison,
            outboundMessageFlood: e.outboundMessageFlood,
            repetitionTolerantTools: e.repetitionTolerantTools
          },
          d = void 0 === e.reporting ? void 0 : {
            sink: e.reporting,
            candidateMitigation: "multi_message_nudge"
          },
          p = Fe(u, d);
        if (p.loopDetected) return i(p), p;
        const m = Fe({
          ...u,
          shouldOnlyCheckToolArgs: !0
        }, void 0 === e.reporting ? void 0 : {
          sink: e.reporting,
          candidateMitigation: "none"
        });
        if (m.loopDetected) return m;
        const h = function (e, t) {
          const {
            outboundMessageFlood: r,
            isExemptToolResult: n,
            isToolCall: s
          } = e;
          if (void 0 === r || !s) return {
            loopDetected: !1
          };
          const {
            isOutboundMessageToolCall: o,
            minConsecutive: i
          } = r;
          if (!(i >= 1)) return {
            loopDetected: !1
          };
          const a = performance.now(),
            c = Je(e.currentMessages),
            l = Ne(c);
          if (-1 === l) return {
            loopDetected: !1
          };
          const u = [...c.slice(l + 1), Ue(e)];
          let d = 0;
          const p = new Set();
          for (const e of u) {
            if ("assistant" !== e.role) continue;
            const t = e.toolCalls ?? [];
            if (0 !== t.length && (void 0 === n || !0 !== e.toolResultTexts?.some(n))) if (t.every(e => o(e.toolName, e.args))) {
              d++;
              for (const e of t) p.add(e.toolName);
            } else d = 0, p.clear();
          }
          if (d < i) return {
            loopDetected: !1
          };
          const m = "multi_message_outbound_flood",
            h = [...p].sort();
          e.ctx && (ue.warn(e.ctx, "NAL outbound message flood detected", {
            loopKind: m,
            consecutiveMessages: d,
            toolNames: h
          }), pe.increment(e.ctx, 1, {
            loop_kind: m,
            isLoopReoccurrence: "false",
            caller: "cli"
          }), me.histogram(e.ctx, performance.now() - a, {
            result: "loop_detected",
            caller: "cli"
          }), se(e.ctx).trackLoopDetected(e.ctx, {
            loopKind: "multi_message",
            isLoopReoccurrence: !1,
            period: 1,
            repetitions: d
          }));
          const f = ye(m, h);
          return void 0 !== t && we(t.sink, {
            loopKind: m,
            repetitions: d,
            period: 1,
            isReoccurrence: !1,
            evidenceFingerprint: f,
            candidateMitigation: t.candidateMitigation
          }), {
            loopDetected: !0,
            loopKind: m,
            patternLength: 1,
            patternKeys: h,
            isReoccurrence: !1,
            evidenceFingerprint: f
          };
        }(u, d);
        return h.loopDetected ? (i(h), h) : {
          loopDetected: !1
        };
      }
      function je(e) {
        const t = e.content;
        if ((0, g.C4)(t)) return t.safeTransform(e => Te(e));
        if ("string" == typeof t) return (0, g.cZ)(Te(t), g.po.CODE, "extractedTextContent", e._privacyMode);
        if (Array.isArray(t)) {
          const r = t.map(e => "text" === e.type ? e.text.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED) : "").filter(Boolean).join("\n");
          return (0, g.cZ)(Te(r), g.po.CODE, "extractedTextContent", e._privacyMode);
        }
        return (0, g.nr)("");
      }