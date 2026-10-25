class XEe {
        constructor(e) {
          this.state = YEe.VALUE, this.mode = void 0, this.key = void 0, this.value = void 0, this.stack = [], (e = Object.assign(Object.assign({}, KEe), e)).paths && (this.paths = e.paths.map(e => {
            if (void 0 === e || "$*" === e) return;
            if (!e.startsWith("$")) throw new ZEe(`Invalid selector "${e}". Should start with "$".`);
            const t = e.split(".").slice(1);
            if (t.includes("")) throw new ZEe(`Invalid selector "${e}". ".." syntax not supported.`);
            return t;
          })), this.keepStack = e.keepStack || !1, this.separator = e.separator, e.emitPartialValues || (this.emitPartial = () => {});
        }
        shouldEmit() {
          return !this.paths || this.paths.some(e => {
            var t;
            if (void 0 === e) return !0;
            if (e.length !== this.stack.length) return !1;
            for (let t = 0; t < e.length - 1; t++) {
              const r = e[t],
                n = this.stack[t + 1].key;
              if ("*" !== r && r !== n) return !1;
            }
            const r = e[e.length - 1];
            return "*" === r || r === (null === (t = this.key) || void 0 === t ? void 0 : t.toString());
          });
        }
        push() {
          this.stack.push({
            key: this.key,
            value: this.value,
            mode: this.mode,
            emit: this.shouldEmit()
          });
        }
        pop() {
          const e = this.value;
          let t;
          ({
            key: this.key,
            value: this.value,
            mode: this.mode,
            emit: t
          } = this.stack.pop()), this.state = void 0 !== this.mode ? YEe.COMMA : YEe.VALUE, this.emit(e, t);
        }
        emit(e, t) {
          !this.keepStack && this.value && this.stack.every(e => !e.emit) && delete this.value[this.key], t && this.onValue({
            value: e,
            key: this.key,
            parent: this.value,
            stack: this.stack
          }), 0 === this.stack.length && (this.separator ? this.state = YEe.SEPARATOR : void 0 === this.separator && this.end());
        }
        emitPartial(e) {
          this.shouldEmit() && (this.state !== YEe.KEY ? this.onValue({
            value: e,
            key: this.key,
            parent: this.value,
            stack: this.stack,
            partial: !0
          }) : this.onValue({
            value: void 0,
            key: e,
            parent: this.value,
            stack: this.stack,
            partial: !0
          }));
        }
        get isEnded() {
          return this.state === YEe.ENDED;
        }
        write({
          token: e,
          value: t,
          partial: r
        }) {
          try {
            if (r) return void this.emitPartial(t);
            if (this.state === YEe.VALUE) {
              if (e === qEe.STRING || e === qEe.NUMBER || e === qEe.TRUE || e === qEe.FALSE || e === qEe.NULL) return this.mode === GEe.OBJECT ? (this.value[this.key] = t, this.state = YEe.COMMA) : this.mode === GEe.ARRAY && (this.value.push(t), this.state = YEe.COMMA), void this.emit(t, this.shouldEmit());
              if (e === qEe.LEFT_BRACE) {
                if (this.push(), this.mode === GEe.OBJECT) this.value = this.value[this.key] = {};else if (this.mode === GEe.ARRAY) {
                  const e = {};
                  this.value.push(e), this.value = e;
                } else this.value = {};
                return this.mode = GEe.OBJECT, this.state = YEe.KEY, this.key = void 0, void this.emitPartial();
              }
              if (e === qEe.LEFT_BRACKET) {
                if (this.push(), this.mode === GEe.OBJECT) this.value = this.value[this.key] = [];else if (this.mode === GEe.ARRAY) {
                  const e = [];
                  this.value.push(e), this.value = e;
                } else this.value = [];
                return this.mode = GEe.ARRAY, this.state = YEe.VALUE, this.key = 0, void this.emitPartial();
              }
              if (this.mode === GEe.ARRAY && e === qEe.RIGHT_BRACKET && 0 === this.value.length) return void this.pop();
            }
            if (this.state === YEe.KEY) {
              if (e === qEe.STRING) return this.key = t, this.state = YEe.COLON, void this.emitPartial();
              if (e === qEe.RIGHT_BRACE && 0 === Object.keys(this.value).length) return void this.pop();
            }
            if (this.state === YEe.COLON && e === qEe.COLON) return void (this.state = YEe.VALUE);
            if (this.state === YEe.COMMA) {
              if (e === qEe.COMMA) {
                if (this.mode === GEe.ARRAY) return this.state = YEe.VALUE, void (this.key += 1);
                if (this.mode === GEe.OBJECT) return void (this.state = YEe.KEY);
              }
              if (e === qEe.RIGHT_BRACE && this.mode === GEe.OBJECT || e === qEe.RIGHT_BRACKET && this.mode === GEe.ARRAY) return void this.pop();
            }
            if (this.state === YEe.SEPARATOR && e === qEe.SEPARATOR && t === this.separator) return void (this.state = YEe.VALUE);
            if (e === qEe.SEPARATOR && this.state !== YEe.SEPARATOR && Array.from(t).map(e => e.charCodeAt(0)).every(e => e === FEe.SPACE || e === FEe.NEWLINE || e === FEe.CARRIAGE_RETURN || e === FEe.TAB)) return;
            throw new ZEe(`Unexpected ${qEe[e]} (${JSON.stringify(t)}) in state ${VEe(this.state)}`);
          } catch (e) {
            this.error(e);
          }
        }
        error(e) {
          this.state !== YEe.ENDED && (this.state = YEe.ERROR), this.onError(e);
        }
        end() {
          this.state !== YEe.VALUE && this.state !== YEe.SEPARATOR || this.stack.length > 0 ? this.error(new Error(`Parser ended in mid-parsing (state: ${VEe(this.state)}). Either not all the data was received or the data was invalid.`)) : (this.state = YEe.ENDED, this.onEnd());
        }
        onValue(e) {
          throw new ZEe('Can\'t emit data before the "onValue" callback has been set up.');
        }
        onError(e) {
          throw e;
        }
        onEnd() {}
      }
      class QEe {
        constructor(e = {}) {
          this.tokenizer = new WEe(e), this.tokenParser = new XEe(e), this.tokenizer.onToken = this.tokenParser.write.bind(this.tokenParser), this.tokenizer.onEnd = () => {
            this.tokenParser.isEnded || this.tokenParser.end();
          }, this.tokenParser.onError = this.tokenizer.error.bind(this.tokenizer), this.tokenParser.onEnd = () => {
            this.tokenizer.isEnded || this.tokenizer.end();
          };
        }
        get isEnded() {
          return this.tokenizer.isEnded && this.tokenParser.isEnded;
        }
        write(e) {
          this.tokenizer.write(e);
        }
        end() {
          this.tokenizer.end();
        }
        set onToken(e) {
          this.tokenizer.onToken = t => {
            e(t), this.tokenParser.write(t);
          };
        }
        set onValue(e) {
          this.tokenParser.onValue = e;
        }
        set onError(e) {
          this.tokenizer.onError = e;
        }
        set onEnd(e) {
          this.tokenParser.onEnd = () => {
            this.tokenizer.isEnded || this.tokenizer.end(), e.call(this.tokenParser);
          };
        }
      }
      const eCe = $m({
        name: "enum_casing"
      });
      function tCe(e) {
        let t = 0,
          r = !1;
        const n = () => {
          e(), t = Date.now(), r = !1;
        };
        return {
          emit: () => {
            Date.now() - t >= 500 ? n() : r = !0;
          },
          emitNow: n,
          flush: () => {
            r && n();
          }
        };
      }
      const rCe = function (e) {
          return ys.vk(t => function (e, t) {
            if ("string" != typeof e || t.includes(e)) return e;
            const r = e.toLowerCase(),
              n = t.filter(e => e.toLowerCase() === r);
            return 1 === n.length ? Hm(eCe.applied(n[0])).value : e;
          }(t, e.options), e);
        }(ys.k5(["pending", "in_progress", "completed", "cancelled"])),
        nCe = ys.Ik({
          id: ys.Yj(),
          content: ys.Yj().optional(),
          status: rCe
        });
      function oCe(e) {
        switch (e) {
          case "pending":
            return Qe.Vj.PENDING;
          case "in_progress":
            return Qe.Vj.IN_PROGRESS;
          case "completed":
            return Qe.Vj.COMPLETED;
          case "cancelled":
            return Qe.Vj.CANCELLED;
          default:
            return Qe.Vj.UNSPECIFIED;
        }
      }
      function sCe(e) {
        switch (e) {
          case Qe.Vj.PENDING:
            return "pending";
          case Qe.Vj.IN_PROGRESS:
            return "in_progress";
          case Qe.Vj.COMPLETED:
            return "completed";
          case Qe.Vj.CANCELLED:
            return "cancelled";
          default:
            return "unspecified";
        }
      }
      function iCe(e) {
        const t = e.map((e, t) => ({
          todo: e,
          index: t
        })).filter(({
          todo: e
        }) => function (e) {
          return e.status === Qe.Vj.COMPLETED || e.status === Qe.Vj.CANCELLED;
        }(e));
        if (t.length <= 50) return e;
        const r = [...t].sort((e, t) => {
            const r = e.todo.updatedAt || e.todo.createdAt || BigInt(0),
              n = t.todo.updatedAt || t.todo.createdAt || BigInt(0);
            return r !== n ? r > n ? -1 : 1 : t.index - e.index;
          }),
          n = new Set(r.slice(50).map(({
            index: e
          }) => e));
        return e.filter((e, t) => !n.has(t));
      }
      function aCe(e, t) {
        return new Qe.kW({
          id: e.id,
          content: e.content || t?.content || "",
          status: oCe(e.status),
          createdAt: t?.createdAt || BigInt(Date.now()),
          updatedAt: BigInt(Date.now())
        });
      }
      function lCe(e) {
        return new X.Dm_({
          tool: {
            case: "updateTodosToolCall",
            value: e
          }
        });
      }
      var cCe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        uCe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const dCe = (0, dt.h)("@anysphere/agent");
      async function pCe(e, t) {
        try {
          const e = await (0, au.wj)(t(), 5e3);
          return void 0 !== e && e.length > 0 ? e : void 0;
        } catch (t) {
          return void dCe.warn(e, "[summarization] active subscriptions block unavailable; compacting without it", {
            error: t instanceof Error ? t.message : String(t)
          });
        }
      }
      function hCe(e) {
        let t = 0,
          r = 0,
          n = 0,
          o = 0,
          s = 0;
        for (const i of e) switch (i.role) {
          case "user":
            t++;
            break;
          case "system":
            r++;
            break;
          case "assistant":
            if (n++, Array.isArray(i.content)) for (const e of i.content) "tool-call" === e.type && s++;
            break;
          case "tool":
            o++;
            break;
          default:
            throw new Error(`Unknown message role: ${String(i)}`);
        }
        return {
          userMessages: t,
          systemMessages: r,
          assistantMessages: n,
          toolMessages: o,
          toolCalls: s
        };
      }
      const mCe = (0, et.v5)("agenticComposer.summarizationTime", {
          description: "Time taken for summarization in milliseconds",
          labelNames: ["strategy", "triggerReason", "model", "summarizerType"]
        }),
        fCe = (0, et.v5)("agenticComposer.summarizationGenerationTime", {
          description: "Time spent generating a summary in milliseconds",
          labelNames: ["strategy", "triggerReason", "model", "summarizerType", "outcome"]
        }),
        gCe = (0, et.Pu)("agenticComposer.summarization", {
          description: "Number of summarizations performed",
          labelNames: ["strategy", "triggerReason", "isToolCall", "model", "summarizerType", "clientversion", "clienttype"]
        }),
        yCe = (0, et.Pu)("agent.background_summarization.started", {
          description: "Background summarizations started",
          labelNames: ["model"]
        }),
        vCe = (0, et.Pu)("agent.background_summarization.discarded", {
          description: "Background summarizations discarded at end of turn",
          labelNames: ["reason", "model"]
        }),
        wCe = (0, et.Pu)("agent.background_summarization.persisted", {
          description: "Background summarizations persisted",
          labelNames: ["hadError", "errorKind", "model"]
        }),
        bCe = (0, et.v5)("agent.background_summarization.time_saved_ms", {
          description: "Milliseconds saved by running summarization in the background (generation duration minus persist wait)",
          labelNames: ["model"]
        }),
        _Ce = (0, et.v5)("agent.background_summarization.persisted_estimated_tokens", {
          description: "Estimated token count of all messages after background summarization is persisted (replacement + unsummarized)",
          labelNames: ["model"]
        }),
        SCe = (0, et.v5)("agent.background_summarization.persisted_additional_messages", {
          description: "Number of additional messages (arrived after background summarization started) that are appended when a background summarization is persisted, bucketed by message kind",
          labelNames: ["model", "kind"]
        });
      function xCe(e, t) {
        return !0 === e.enableTranscriptInSummary && e.agentType !== $X.BACKGROUND ? t.env?.agentTranscriptsFolder : void 0;
      }