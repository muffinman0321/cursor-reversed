E(), TP(), Ijo(), fTr(), Lu(), Mu(), Ef(), _i(), D1(), Su(), ju(), qu(), og(), zo(), ym(), Ype(), Xn(), bi(), eMe(), Ve(), ta(), kc(), wr(), Sn(), g_(), Xi(), jm(), $Ai(), ID(), FHe(), eds(), jEt(), C$(), PJ(), vhs(), bhs(), Vg(), Hl(), pJ(), $4e(), t7(), bzt(), I2n(), gL(), v4e(), Ss(), NA(), Jy(), cMe(), ble(), qf(), bs(), CF(), Rs(), mul(), xRi(), jh0(), Gh0(), zh0(), Vh0(), sp0(), hp0(), cBf(), cPn(), _ul(), YEi(), pG(), Ja(), wu(), er(), oS(), ekl(), nkl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), ikl = t => {
        throw TypeError(t);
      }, rkl = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && ikl("Object expected");
          var i, r;
          n && (i = e[nkl("asyncDispose")]), i === void 0 && (i = e[nkl("dispose")], n && (r = i)), typeof i != "function" && ikl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, skl = (t, e, n) => {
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
      }, C7f = 200, T7f = 16, okl = class {
        constructor(t) {
          this.onChunk = t, this.timer = new JE(), this.queue = [], this.currentChunks = [], this.currentChunkIndex = 0, this.isDisposed = !1;
        }
        enqueue(t) {
          this.isDisposed || (this.currentChunks.length > 0 && this.currentChunkIndex < this.currentChunks.length && this.flushCurrentChunks(), this.queue.push(t), (this.currentChunks.length === 0 || this.currentChunkIndex >= this.currentChunks.length) && this.startNextSummary());
        }
        flush() {
          for (this.timer.cancel(), this.flushCurrentChunks(); this.queue.length > 0;) {
            const t = this.queue.shift();
            this.onChunk(t);
          }
        }
        flushCurrentChunks() {
          this.currentChunkIndex < this.currentChunks.length && this.onChunk(this.currentChunks.slice(this.currentChunkIndex).join("")), this.currentChunks = [], this.currentChunkIndex = 0;
        }
        startNextSummary() {
          if (this.queue.length === 0) {
            this.timer.cancel(), this.currentChunks = [], this.currentChunkIndex = 0;
            return;
          }
          const t = this.queue.shift();
          if (this.currentChunks = gp0(t, T7f), this.currentChunkIndex = 0, this.currentChunks.length === 0) {
            this.startNextSummary();
            return;
          }
          const e = C7f / Math.max(this.currentChunks.length, 1);
          this.timer.cancelAndSet(() => {
            if (!this.isDisposed) {
              if (this.currentChunkIndex < this.currentChunks.length && (this.onChunk(this.currentChunks[this.currentChunkIndex]), this.currentChunkIndex++, this.queue.length > 0 && this.currentChunkIndex < this.currentChunks.length)) {
                this.flushCurrentChunks(), this.startNextSummary();
                return;
              }
              this.currentChunkIndex >= this.currentChunks.length && this.startNextSummary();
            }
          }, e);
        }
        dispose() {
          this.isDisposed = !0, this.timer.dispose(), this.queue.length = 0, this.currentChunks = [], this.currentChunkIndex = 0;
        }
      }, E7f = /^> Auto routed to (.+?)\s*$/