E(), dV(), TE(), slt(), Ef(), Su(), _a(), fW(), r6e(), ju(), aI(), qu(), Xn(), Kg(), za(), Ve(), Yi(), xo0(), ds(), Sn(), ta(), ur(), fs(), kt(), Xi(), er(), Zw(), g_(), wr(), Vhs(), cG(), Hl(), zRi(), jc(), DV(), Rs(), xw(), ao(), bs(), Clt(), qf(), Uvl(), sh(), If(), A2(), c1l(), S_(), Ja(), wu(), y2i(), n7(), xS(), Bh(), sVe(), KFf(), q1l(), lTe(), xRi(), nd0(), pPn(), id0(), sd0(), Fvl(), ud0(), D4e(), S$(), Cxi(), Bbe(), pd0(), MO(), gSl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), vSl = t => {
        throw TypeError(t);
      }, MF = (t, e) => (n, i) => e(n, i, t), _Sl = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && vSl("Object expected");
          var i, r;
          n && (i = e[gSl("asyncDispose")]), i === void 0 && (i = e[gSl("dispose")], n && (r = i)), typeof i != "function" && vSl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, bSl = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, k9f = sie("@anysphere/agent-compat-service"), w9f = "User aborted/interrupted manually.", C9f = class {
        constructor(t) {
          this.agentClientService = t;
        }
        executeTurn(t) {
          return this.agentClientService.run(t.ctx, t.conversationState, t.action, t.modelDetails, t.interactionListener, t.resourceAccessor, t.blobStore, t.conversationActionManager, t.checkpointHandler, t.mcpTools, t.runOptions);
        }
      }, T9f = class {
        constructor(t, e, n, i, r) {
          this.conversationId = t, this.priorConversationState = e, this.onCheckpoint = n, this.transcriptWriter = i, this.onTranscriptWritten = r, this.writeDelayer = new OI(1e3), this.hasWrittenOnce = !1, this.writeQueue = Promise.resolve(), this.handleCheckpoint = async (s, o) => {
            try {
              this.onCheckpoint && (await this.onCheckpoint(o)), this.priorConversationState = o, this.transcriptWriter && (this.latestWriteState = {
                ctx: s,
                checkpoint: o
              }, this.hasWrittenOnce || (this.hasWrittenOnce = !0, this.writeDelayer.trigger(() => this.flushWrite())));
            } catch (a) {
              throw console.error("[AgentCompatService] Error storing checkpoint:", a), a;
            }
          }, this.getLatestCheckpoint = () => this.priorConversationState, this.writtenRootPromptCount = e.rootPromptMessagesJson.length;
        }
        flushWrite(t) {
          return this.writeQueue = this.writeQueue.then(() => this.writeTranscript(t)), this.writeQueue;
        }
        async writeTranscript(t) {
          if (!this.transcriptWriter) return;
          const e = this.latestWriteState ?? (t?.isFinalWrite ? {
            ctx: Yp(),
            checkpoint: this.priorConversationState
          } : void 0);
          if (!e) return;
          const {
            ctx: n,
            checkpoint: i
          } = e;
          this.latestWriteState = void 0;
          try {
            const r = await this.transcriptWriter(n, i, {
              ...t,
              previousRootPromptCount: this.writtenRootPromptCount
            });
            typeof r == "number" && (this.writtenRootPromptCount = r), this.onTranscriptWritten?.(this.conversationId);
          } catch (r) {
            console.error("[AgentCompatService] Error writing transcript:", r);
          }
        }
        async flush() {
          this.writeDelayer.cancel(), await this.flushWrite({
            isFinalWrite: !0
          });
        }
      }, B2i = 15, ySl = 32