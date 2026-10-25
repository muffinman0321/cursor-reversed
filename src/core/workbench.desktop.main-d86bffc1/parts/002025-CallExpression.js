I(), YD(), iJs(), fGi(), uu(), $u(), Np(), ti(), zy(), Md(), Nu(), Su(), qm(), Il(), hm(), dEe(), gn(), ii(), aye(), we(), eo(), lo(), di(), Qt(), fv(), Xn(), em(), r6n(), S2(), QXe(), dir(), Mit(), hz(), vz(), VPo(), qPo(), If(), rl(), g_o(), qit(), p9(), FCt(), EKt(), cE(), pNe(), ea(), vB(), I1(), mye(), HZ(), Vw(), Ks(), tH(), wo(), qTo(), B6n(), O5_(), $5_(), W5_(), G5_(), t9_(), c9_(), PWh(), sYt(), XTo(), IBn(), Wnt(), Na(), sd(), Vn(), vEe(), GOo(), VOo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), qOo = e => {
        throw TypeError(e);
      }, zOo = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && qOo("Object expected");
          var i, r;
          n && (i = t[VOo("asyncDispose")]), i === void 0 && (i = t[VOo("dispose")], n && (r = i)), typeof i != "function" && qOo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, KOo = (e, t, n) => {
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
      }, XGh = 200, ZGh = 16, YOo = class {
        constructor(e) {
          this.onChunk = e, this.timer = new CI(), this.queue = [], this.currentChunks = [], this.currentChunkIndex = 0, this.isDisposed = !1;
        }
        enqueue(e) {
          this.isDisposed || (this.currentChunks.length > 0 && this.currentChunkIndex < this.currentChunks.length && this.flushCurrentChunks(), this.queue.push(e), (this.currentChunks.length === 0 || this.currentChunkIndex >= this.currentChunks.length) && this.startNextSummary());
        }
        flush() {
          for (this.timer.cancel(), this.flushCurrentChunks(); this.queue.length > 0;) {
            const e = this.queue.shift();
            this.onChunk(e);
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
          const e = this.queue.shift();
          if (this.currentChunks = h9_(e, ZGh), this.currentChunkIndex = 0, this.currentChunks.length === 0) {
            this.startNextSummary();
            return;
          }
          const t = XGh / Math.max(this.currentChunks.length, 1);
          this.timer.cancelAndSet(() => {
            if (!this.isDisposed) {
              if (this.currentChunkIndex < this.currentChunks.length && (this.onChunk(this.currentChunks[this.currentChunkIndex]), this.currentChunkIndex++, this.queue.length > 0 && this.currentChunkIndex < this.currentChunks.length)) {
                this.flushCurrentChunks(), this.startNextSummary();
                return;
              }
              this.currentChunkIndex >= this.currentChunks.length && this.startNextSummary();
            }
          }, t);
        }
        dispose() {
          this.isDisposed = !0, this.timer.dispose(), this.queue.length = 0, this.currentChunks = [], this.currentChunkIndex = 0;
        }
      }, QGh = /^> Auto routed to (.+?)\s*$/