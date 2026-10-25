class Loe {
        constructor(e) {
          this.state = qoe.VALUE, this.mode = void 0, this.key = void 0, this.value = void 0, this.stack = [], (e = Object.assign(Object.assign({}, Foe), e)).paths && (this.paths = e.paths.map(e => {
            if (void 0 === e || "$*" === e) return;
            if (!e.startsWith("$")) throw new Uoe(`Invalid selector "${e}". Should start with "$".`);
            const t = e.split(".").slice(1);
            if (t.includes("")) throw new Uoe(`Invalid selector "${e}". ".." syntax not supported.`);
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
          } = this.stack.pop()), this.state = void 0 !== this.mode ? qoe.COMMA : qoe.VALUE, this.emit(e, t);
        }
        emit(e, t) {
          !this.keepStack && this.value && this.stack.every(e => !e.emit) && delete this.value[this.key], t && this.onValue({
            value: e,
            key: this.key,
            parent: this.value,
            stack: this.stack
          }), 0 === this.stack.length && (this.separator ? this.state = qoe.SEPARATOR : void 0 === this.separator && this.end());
        }
        emitPartial(e) {
          this.shouldEmit() && (this.state !== qoe.KEY ? this.onValue({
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
          return this.state === qoe.ENDED;
        }
        write({
          token: e,
          value: t,
          partial: r
        }) {
          try {
            if (r) return void this.emitPartial(t);
            if (this.state === qoe.VALUE) {
              if (e === Aoe.STRING || e === Aoe.NUMBER || e === Aoe.TRUE || e === Aoe.FALSE || e === Aoe.NULL) return this.mode === Doe.OBJECT ? (this.value[this.key] = t, this.state = qoe.COMMA) : this.mode === Doe.ARRAY && (this.value.push(t), this.state = qoe.COMMA), void this.emit(t, this.shouldEmit());
              if (e === Aoe.LEFT_BRACE) {
                if (this.push(), this.mode === Doe.OBJECT) this.value = this.value[this.key] = {};else if (this.mode === Doe.ARRAY) {
                  const e = {};
                  this.value.push(e), this.value = e;
                } else this.value = {};
                return this.mode = Doe.OBJECT, this.state = qoe.KEY, this.key = void 0, void this.emitPartial();
              }
              if (e === Aoe.LEFT_BRACKET) {
                if (this.push(), this.mode === Doe.OBJECT) this.value = this.value[this.key] = [];else if (this.mode === Doe.ARRAY) {
                  const e = [];
                  this.value.push(e), this.value = e;
                } else this.value = [];
                return this.mode = Doe.ARRAY, this.state = qoe.VALUE, this.key = 0, void this.emitPartial();
              }
              if (this.mode === Doe.ARRAY && e === Aoe.RIGHT_BRACKET && 0 === this.value.length) return void this.pop();
            }
            if (this.state === qoe.KEY) {
              if (e === Aoe.STRING) return this.key = t, this.state = qoe.COLON, void this.emitPartial();
              if (e === Aoe.RIGHT_BRACE && 0 === Object.keys(this.value).length) return void this.pop();
            }
            if (this.state === qoe.COLON && e === Aoe.COLON) return void (this.state = qoe.VALUE);
            if (this.state === qoe.COMMA) {
              if (e === Aoe.COMMA) {
                if (this.mode === Doe.ARRAY) return this.state = qoe.VALUE, void (this.key += 1);
                if (this.mode === Doe.OBJECT) return void (this.state = qoe.KEY);
              }
              if (e === Aoe.RIGHT_BRACE && this.mode === Doe.OBJECT || e === Aoe.RIGHT_BRACKET && this.mode === Doe.ARRAY) return void this.pop();
            }
            if (this.state === qoe.SEPARATOR && e === Aoe.SEPARATOR && t === this.separator) return void (this.state = qoe.VALUE);
            if (e === Aoe.SEPARATOR && this.state !== qoe.SEPARATOR && Array.from(t).map(e => e.charCodeAt(0)).every(e => e === Eoe.SPACE || e === Eoe.NEWLINE || e === Eoe.CARRIAGE_RETURN || e === Eoe.TAB)) return;
            throw new Uoe(`Unexpected ${Aoe[e]} (${JSON.stringify(t)}) in state ${Noe(this.state)}`);
          } catch (e) {
            this.error(e);
          }
        }
        error(e) {
          this.state !== qoe.ENDED && (this.state = qoe.ERROR), this.onError(e);
        }
        end() {
          this.state !== qoe.VALUE && this.state !== qoe.SEPARATOR || this.stack.length > 0 ? this.error(new Error(`Parser ended in mid-parsing (state: ${Noe(this.state)}). Either not all the data was received or the data was invalid.`)) : (this.state = qoe.ENDED, this.onEnd());
        }
        onValue(e) {
          throw new Uoe('Can\'t emit data before the "onValue" callback has been set up.');
        }
        onError(e) {
          throw e;
        }
        onEnd() {}
      }
      class $oe {
        constructor(e = {}) {
          this.tokenizer = new Boe(e), this.tokenParser = new Loe(e), this.tokenizer.onToken = this.tokenParser.write.bind(this.tokenParser), this.tokenizer.onEnd = () => {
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
      const joe = ap({
        name: "enum_casing"
      });
      function Goe(e) {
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
      const zoe = (Woe = ys.k5(["pending", "in_progress", "completed", "cancelled"]), ys.vk(e => function (e, t) {
        if ("string" != typeof e || t.includes(e)) return e;
        const r = e.toLowerCase(),
          n = t.filter(e => e.toLowerCase() === r);
        return 1 === n.length ? pp(joe.applied(n[0])).value : e;
      }(e, Woe.options), Woe));
      var Woe;
      const Hoe = ys.Ik({
        id: ys.Yj(),
        content: ys.Yj().optional(),
        status: zoe
      });
      function Koe(e) {
        switch (e) {
          case "pending":
            return ee.Vj.PENDING;
          case "in_progress":
            return ee.Vj.IN_PROGRESS;
          case "completed":
            return ee.Vj.COMPLETED;
          case "cancelled":
            return ee.Vj.CANCELLED;
          default:
            return ee.Vj.UNSPECIFIED;
        }
      }
      function Voe(e) {
        switch (e) {
          case ee.Vj.PENDING:
            return "pending";
          case ee.Vj.IN_PROGRESS:
            return "in_progress";
          case ee.Vj.COMPLETED:
            return "completed";
          case ee.Vj.CANCELLED:
            return "cancelled";
          default:
            return "unspecified";
        }
      }
      function Yoe(e) {
        const t = e.map((e, t) => ({
          todo: e,
          index: t
        })).filter(({
          todo: e
        }) => function (e) {
          return e.status === ee.Vj.COMPLETED || e.status === ee.Vj.CANCELLED;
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
      function Qoe(e, t) {
        return new ee.kW({
          id: e.id,
          content: e.content || t?.content || "",
          status: Koe(e.status),
          createdAt: t?.createdAt || BigInt(Date.now()),
          updatedAt: BigInt(Date.now())
        });
      }
      function Xoe(e) {
        return new L.Dm_({
          tool: {
            case: "updateTodosToolCall",
            value: e
          }
        });
      }
      var Zoe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        eie = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const tie = (0, pe.h)("@anysphere/agent");
      async function rie(e, t) {
        try {
          const e = await (0, Ec.wj)(t(), 5e3);
          return void 0 !== e && e.length > 0 ? e : void 0;
        } catch (t) {
          return void tie.warn(e, "[summarization] active subscriptions block unavailable; compacting without it", {
            error: t instanceof Error ? t.message : String(t)
          });
        }
      }
      function nie(e) {
        let t = 0,
          r = 0,
          n = 0,
          s = 0,
          o = 0;
        for (const i of e) switch (i.role) {
          case "user":
            t++;
            break;
          case "system":
            r++;
            break;
          case "assistant":
            if (n++, Array.isArray(i.content)) for (const e of i.content) "tool-call" === e.type && o++;
            break;
          case "tool":
            s++;
            break;
          default:
            throw new Error(`Unknown message role: ${String(i)}`);
        }
        return {
          userMessages: t,
          systemMessages: r,
          assistantMessages: n,
          toolMessages: s,
          toolCalls: o
        };
      }
      const sie = (0, te.v5)("agenticComposer.summarizationTime", {
          description: "Time taken for summarization in milliseconds",
          labelNames: ["strategy", "triggerReason", "model", "summarizerType"]
        }),
        oie = (0, te.v5)("agenticComposer.summarizationGenerationTime", {
          description: "Time spent generating a summary in milliseconds",
          labelNames: ["strategy", "triggerReason", "model", "summarizerType", "outcome"]
        }),
        iie = (0, te.Pu)("agenticComposer.summarization", {
          description: "Number of summarizations performed",
          labelNames: ["strategy", "triggerReason", "isToolCall", "model", "summarizerType", "clientversion", "clienttype"]
        }),
        aie = (0, te.Pu)("agent.background_summarization.started", {
          description: "Background summarizations started",
          labelNames: ["model"]
        }),
        cie = (0, te.Pu)("agent.background_summarization.discarded", {
          description: "Background summarizations discarded at end of turn",
          labelNames: ["reason", "model"]
        }),
        lie = (0, te.Pu)("agent.background_summarization.persisted", {
          description: "Background summarizations persisted",
          labelNames: ["hadError", "errorKind", "model"]
        }),
        uie = (0, te.v5)("agent.background_summarization.time_saved_ms", {
          description: "Milliseconds saved by running summarization in the background (generation duration minus persist wait)",
          labelNames: ["model"]
        }),
        die = (0, te.v5)("agent.background_summarization.persisted_estimated_tokens", {
          description: "Estimated token count of all messages after background summarization is persisted (replacement + unsummarized)",
          labelNames: ["model"]
        }),
        pie = (0, te.v5)("agent.background_summarization.persisted_additional_messages", {
          description: "Number of additional messages (arrived after background summarization started) that are appended when a background summarization is persisted, bucketed by message kind",
          labelNames: ["model", "kind"]
        });
      function mie(e, t) {
        return !0 === e.enableTranscriptInSummary && e.agentType !== TV.BACKGROUND ? t.env?.agentTranscriptsFolder : void 0;
      }