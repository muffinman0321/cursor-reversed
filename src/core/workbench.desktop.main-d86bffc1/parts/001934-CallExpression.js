I(), iH(), E1(), B1t(), Np(), Md(), Sc(), PG(), j1e(), Nu(), $I(), Su(), gn(), Ov(), Fo(), we(), hi(), dN_(), wi(), Qt(), eo(), Sn(), Wi(), nt(), Xn(), Vn(), Lk(), fv(), di(), qrr(), y8(), rl(), J6n(), eh(), qZ(), wo(), NC(), jr(), Ks(), trt(), Vw(), NDo(), Tu(), Mp(), UR(), o2o(), Kw(), Na(), sd(), fO_(), RTt(), JNe(), d0(), srt(), y$h(), L2o(), bye(), B6n(), Z3_(), lYt(), Q3_(), eB_(), PDo(), sB_(), pEe(), dH(), Her(), bNe(), cB_(), kZ(), aOo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), cOo = e => {
        throw TypeError(e);
      }, ON = (e, t) => (n, i) => t(n, i, e), lOo = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && cOo("Object expected");
          var i, r;
          n && (i = t[aOo("asyncDispose")]), i === void 0 && (i = t[aOo("dispose")], n && (r = i)), typeof i != "function" && cOo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, uOo = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, qHh = $q("@anysphere/agent-compat-service"), zHh = "User aborted/interrupted manually.", KHh = class {
        constructor(e) {
          this.agentClientService = e;
        }
        executeTurn(e) {
          return this.agentClientService.run(e.ctx, e.conversationState, e.action, e.modelDetails, e.interactionListener, e.resourceAccessor, e.blobStore, e.conversationActionManager, e.checkpointHandler, e.mcpTools, e.runOptions);
        }
      }, YHh = class {
        constructor(e, t, n, i, r) {
          this.conversationId = e, this.priorConversationState = t, this.onCheckpoint = n, this.transcriptWriter = i, this.onTranscriptWritten = r, this.writeDelayer = new bg(1e3), this.hasWrittenOnce = !1, this.writeQueue = Promise.resolve(), this.handleCheckpoint = async (s, o) => {
            try {
              this.onCheckpoint && (await this.onCheckpoint(o)), this.priorConversationState = o, this.transcriptWriter && (this.latestWriteState = {
                ctx: s,
                checkpoint: o
              }, this.hasWrittenOnce || (this.hasWrittenOnce = !0, this.writeDelayer.trigger(() => this.flushWrite())));
            } catch (a) {
              throw console.error("[AgentCompatService] Error storing checkpoint:", a), a;
            }
          }, this.getLatestCheckpoint = () => this.priorConversationState, this.writtenRootPromptCount = t.rootPromptMessagesJson.length;
        }
        flushWrite(e) {
          return this.writeQueue = this.writeQueue.then(() => this.writeTranscript(e)), this.writeQueue;
        }
        async writeTranscript(e) {
          if (!this.transcriptWriter) return;
          const t = this.latestWriteState ?? (e?.isFinalWrite ? {
            ctx: Vh(),
            checkpoint: this.priorConversationState
          } : void 0);
          if (!t) return;
          const {
            ctx: n,
            checkpoint: i
          } = t;
          this.latestWriteState = void 0;
          try {
            const r = await this.transcriptWriter(n, i, {
              ...e,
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
      }, B4n = 15, dOo = 32