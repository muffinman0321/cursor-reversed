var Cte = Object.defineProperty,
        Ite = "object" == typeof process && process ? process : {
          stdout: null,
          stderr: null
        },
        Ate = e => !!e && "object" == typeof e && (e instanceof hre || e instanceof bu || Pte(e) || Mte(e)),
        Pte = e => !!e && "object" == typeof e && e instanceof wte.EventEmitter && "function" == typeof e.pipe && e.pipe !== bu.Writable.prototype.pipe,
        Mte = e => !!e && "object" == typeof e && e instanceof wte.EventEmitter && "function" == typeof e.write && "function" == typeof e.end,
        Rte = Symbol("EOF"),
        Ote = Symbol("maybeEmitEnd"),
        Dte = Symbol("emittedEnd"),
        Nte = Symbol("emittingEnd"),
        Fte = Symbol("emittedError"),
        Lte = Symbol("closed"),
        Ute = Symbol("read"),
        Bte = Symbol("flush"),
        $te = Symbol("flushChunk"),
        qte = Symbol("encoding"),
        jte = Symbol("decoder"),
        Jte = Symbol("flowing"),
        zte = Symbol("paused"),
        Hte = Symbol("resume"),
        Wte = Symbol("buffer"),
        Gte = Symbol("pipes"),
        Yte = Symbol("bufferLength"),
        Vte = Symbol("bufferPush"),
        Kte = Symbol("bufferShift"),
        Zte = Symbol("objectMode"),
        Xte = Symbol("destroyed"),
        Qte = Symbol("error"),
        ere = Symbol("emitData"),
        tre = Symbol("emitEnd"),
        rre = Symbol("emitEnd2"),
        nre = Symbol("async"),
        ore = Symbol("abort"),
        sre = Symbol("aborted"),
        ire = Symbol("signal"),
        are = Symbol("dataListeners"),
        lre = Symbol("discarded"),
        cre = e => Promise.resolve().then(e),
        ure = e => e(),
        dre = class {
          src;
          dest;
          opts;
          ondrain;
          constructor(e, t, r) {
            this.src = e, this.dest = t, this.opts = r, this.ondrain = () => e[Hte](), this.dest.on("drain", this.ondrain);
          }
          unpipe() {
            this.dest.removeListener("drain", this.ondrain);
          }
          proxyErrors(e) {}
          end() {
            this.unpipe(), this.opts.end && this.dest.end();
          }
        },
        pre = class extends dre {
          unpipe() {
            this.src.removeListener("error", this.proxyErrors), super.unpipe();
          }
          constructor(e, t, r) {
            super(e, t, r), this.proxyErrors = e => this.dest.emit("error", e), e.on("error", this.proxyErrors);
          }
        },
        hre = class extends wte.EventEmitter {
          [Jte] = !1;
          [zte] = !1;
          [Gte] = [];
          [Wte] = [];
          [Zte];
          [qte];
          [nre];
          [jte];
          [Rte] = !1;
          [Dte] = !1;
          [Nte] = !1;
          [Lte] = !1;
          [Fte] = null;
          [Yte] = 0;
          [Xte] = !1;
          [ire];
          [sre] = !1;
          [are] = 0;
          [lre] = !1;
          writable = !0;
          readable = !0;
          constructor(...e) {
            let t = e[0] || {};
            if (super(), t.objectMode && "string" == typeof t.encoding) throw new TypeError("Encoding and objectMode may not be used together");
            t.objectMode ? (this[Zte] = !0, this[qte] = null) : (e => !e.objectMode && !!e.encoding && "buffer" !== e.encoding)(t) ? (this[qte] = t.encoding, this[Zte] = !1) : (this[Zte] = !1, this[qte] = null), this[nre] = !!t.async, this[jte] = this[qte] ? new bte.StringDecoder(this[qte]) : null, t && !0 === t.debugExposeBuffer && Object.defineProperty(this, "buffer", {
              get: () => this[Wte]
            }), t && !0 === t.debugExposePipes && Object.defineProperty(this, "pipes", {
              get: () => this[Gte]
            });
            let {
              signal: r
            } = t;
            r && (this[ire] = r, r.aborted ? this[ore]() : r.addEventListener("abort", () => this[ore]()));
          }
          get bufferLength() {
            return this[Yte];
          }
          get encoding() {
            return this[qte];
          }
          set encoding(e) {
            throw new Error("Encoding must be set at instantiation time");
          }
          setEncoding(e) {
            throw new Error("Encoding must be set at instantiation time");
          }
          get objectMode() {
            return this[Zte];
          }
          set objectMode(e) {
            throw new Error("objectMode must be set at instantiation time");
          }
          get async() {
            return this[nre];
          }
          set async(e) {
            this[nre] = this[nre] || !!e;
          }
          [ore]() {
            this[sre] = !0, this.emit("abort", this[ire]?.reason), this.destroy(this[ire]?.reason);
          }
          get aborted() {
            return this[sre];
          }
          set aborted(e) {}
          write(e, t, r) {
            if (this[sre]) return !1;
            if (this[Rte]) throw new Error("write after end");
            if (this[Xte]) return this.emit("error", Object.assign(new Error("Cannot call write after a stream was destroyed"), {
              code: "ERR_STREAM_DESTROYED"
            })), !0;
            "function" == typeof t && (r = t, t = "utf8"), t || (t = "utf8");
            let n = this[nre] ? cre : ure;
            if (!this[Zte] && !Buffer.isBuffer(e)) if (o = e, !Buffer.isBuffer(o) && ArrayBuffer.isView(o)) e = Buffer.from(e.buffer, e.byteOffset, e.byteLength);else if ((e => e instanceof ArrayBuffer || !!e && "object" == typeof e && e.constructor && "ArrayBuffer" === e.constructor.name && e.byteLength >= 0)(e)) e = Buffer.from(e);else if ("string" != typeof e) throw new Error("Non-contiguous data written to non-objectMode stream");
            var o;
            return this[Zte] ? (this[Jte] && 0 !== this[Yte] && this[Bte](!0), this[Jte] ? this.emit("data", e) : this[Vte](e), 0 !== this[Yte] && this.emit("readable"), r && n(r), this[Jte]) : e.length ? ("string" == typeof e && !(t === this[qte] && !this[jte]?.lastNeed) && (e = Buffer.from(e, t)), Buffer.isBuffer(e) && this[qte] && (e = this[jte].write(e)), this[Jte] && 0 !== this[Yte] && this[Bte](!0), this[Jte] ? this.emit("data", e) : this[Vte](e), 0 !== this[Yte] && this.emit("readable"), r && n(r), this[Jte]) : (0 !== this[Yte] && this.emit("readable"), r && n(r), this[Jte]);
          }
          read(e) {
            if (this[Xte]) return null;
            if (this[lre] = !1, 0 === this[Yte] || 0 === e || e && e > this[Yte]) return this[Ote](), null;
            this[Zte] && (e = null), this[Wte].length > 1 && !this[Zte] && (this[Wte] = [this[qte] ? this[Wte].join("") : Buffer.concat(this[Wte], this[Yte])]);
            let t = this[Ute](e || null, this[Wte][0]);
            return this[Ote](), t;
          }
          [Ute](e, t) {
            if (this[Zte]) this[Kte]();else {
              let r = t;
              e === r.length || null === e ? this[Kte]() : "string" == typeof r ? (this[Wte][0] = r.slice(e), t = r.slice(0, e), this[Yte] -= e) : (this[Wte][0] = r.subarray(e), t = r.subarray(0, e), this[Yte] -= e);
            }
            return this.emit("data", t), !this[Wte].length && !this[Rte] && this.emit("drain"), t;
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, e = void 0), "function" == typeof t && (r = t, t = "utf8"), void 0 !== e && this.write(e, t), r && this.once("end", r), this[Rte] = !0, this.writable = !1, (this[Jte] || !this[zte]) && this[Ote](), this;
          }
          [Hte]() {
            this[Xte] || (!this[are] && !this[Gte].length && (this[lre] = !0), this[zte] = !1, this[Jte] = !0, this.emit("resume"), this[Wte].length ? this[Bte]() : this[Rte] ? this[Ote]() : this.emit("drain"));
          }
          resume() {
            return this[Hte]();
          }
          pause() {
            this[Jte] = !1, this[zte] = !0, this[lre] = !1;
          }
          get destroyed() {
            return this[Xte];
          }
          get flowing() {
            return this[Jte];
          }
          get paused() {
            return this[zte];
          }
          [Vte](e) {
            this[Zte] ? this[Yte] += 1 : this[Yte] += e.length, this[Wte].push(e);
          }
          [Kte]() {
            return this[Zte] ? this[Yte] -= 1 : this[Yte] -= this[Wte][0].length, this[Wte].shift();
          }
          [Bte](e = !1) {
            do {} while (this[$te](this[Kte]()) && this[Wte].length);
            !e && !this[Wte].length && !this[Rte] && this.emit("drain");
          }
          [$te](e) {
            return this.emit("data", e), this[Jte];
          }
          pipe(e, t) {
            if (this[Xte]) return e;
            this[lre] = !1;
            let r = this[Dte];
            return t = t || {}, e === Ite.stdout || e === Ite.stderr ? t.end = !1 : t.end = !1 !== t.end, t.proxyErrors = !!t.proxyErrors, r ? t.end && e.end() : (this[Gte].push(t.proxyErrors ? new pre(this, e, t) : new dre(this, e, t)), this[nre] ? cre(() => this[Hte]()) : this[Hte]()), e;
          }
          unpipe(e) {
            let t = this[Gte].find(t => t.dest === e);
            t && (1 === this[Gte].length ? (this[Jte] && 0 === this[are] && (this[Jte] = !1), this[Gte] = []) : this[Gte].splice(this[Gte].indexOf(t), 1), t.unpipe());
          }
          addListener(e, t) {
            return this.on(e, t);
          }
          on(e, t) {
            let r = super.on(e, t);
            if ("data" === e) this[lre] = !1, this[are]++, !this[Gte].length && !this[Jte] && this[Hte]();else if ("readable" === e && 0 !== this[Yte]) super.emit("readable");else if ("end" !== (n = e) && "finish" !== n && "prefinish" !== n || !this[Dte]) {
              if ("error" === e && this[Fte]) {
                let e = t;
                this[nre] ? cre(() => e.call(this, this[Fte])) : e.call(this, this[Fte]);
              }
            } else super.emit(e), this.removeAllListeners(e);
            var n;
            return r;
          }
          removeListener(e, t) {
            return this.off(e, t);
          }
          off(e, t) {
            let r = super.off(e, t);
            return "data" === e && (this[are] = this.listeners("data").length, 0 === this[are] && !this[lre] && !this[Gte].length && (this[Jte] = !1)), r;
          }
          removeAllListeners(e) {
            let t = super.removeAllListeners(e);
            return ("data" === e || void 0 === e) && (this[are] = 0, !this[lre] && !this[Gte].length && (this[Jte] = !1)), t;
          }
          get emittedEnd() {
            return this[Dte];
          }
          [Ote]() {
            !this[Nte] && !this[Dte] && !this[Xte] && 0 === this[Wte].length && this[Rte] && (this[Nte] = !0, this.emit("end"), this.emit("prefinish"), this.emit("finish"), this[Lte] && this.emit("close"), this[Nte] = !1);
          }
          emit(e, ...t) {
            let r = t[0];
            if ("error" !== e && "close" !== e && e !== Xte && this[Xte]) return !1;
            if ("data" === e) return !(!this[Zte] && !r) && (this[nre] ? (cre(() => this[ere](r)), !0) : this[ere](r));
            if ("end" === e) return this[tre]();
            if ("close" === e) {
              if (this[Lte] = !0, !this[Dte] && !this[Xte]) return !1;
              let e = super.emit("close");
              return this.removeAllListeners("close"), e;
            }
            if ("error" === e) {
              this[Fte] = r, super.emit(Qte, r);
              let e = !(this[ire] && !this.listeners("error").length) && super.emit("error", r);
              return this[Ote](), e;
            }
            if ("resume" === e) {
              let e = super.emit("resume");
              return this[Ote](), e;
            }
            if ("finish" === e || "prefinish" === e) {
              let t = super.emit(e);
              return this.removeAllListeners(e), t;
            }
            let n = super.emit(e, ...t);
            return this[Ote](), n;
          }
          [ere](e) {
            for (let t of this[Gte]) !1 === t.dest.write(e) && this.pause();
            let t = !this[lre] && super.emit("data", e);
            return this[Ote](), t;
          }
          [tre]() {
            return !this[Dte] && (this[Dte] = !0, this.readable = !1, this[nre] ? (cre(() => this[rre]()), !0) : this[rre]());
          }
          [rre]() {
            if (this[jte]) {
              let e = this[jte].end();
              if (e) {
                for (let t of this[Gte]) t.dest.write(e);
                this[lre] || super.emit("data", e);
              }
            }
            for (let e of this[Gte]) e.end();
            let e = super.emit("end");
            return this.removeAllListeners("end"), e;
          }
          async collect() {
            let e = Object.assign([], {
              dataLength: 0
            });
            this[Zte] || (e.dataLength = 0);
            let t = this.promise();
            return this.on("data", t => {
              e.push(t), this[Zte] || (e.dataLength += t.length);
            }), await t, e;
          }
          async concat() {
            if (this[Zte]) throw new Error("cannot concat in objectMode");
            let e = await this.collect();
            return this[qte] ? e.join("") : Buffer.concat(e, e.dataLength);
          }
          async promise() {
            return new Promise((e, t) => {
              this.on(Xte, () => t(new Error("stream destroyed"))), this.on("error", e => t(e)), this.on("end", () => e());
            });
          }
          [Symbol.asyncIterator]() {
            this[lre] = !1;
            let e = !1,
              t = async () => (this.pause(), e = !0, {
                value: void 0,
                done: !0
              });
            return {
              next: () => {
                if (e) return t();
                let r = this.read();
                if (null !== r) return Promise.resolve({
                  done: !1,
                  value: r
                });
                if (this[Rte]) return t();
                let n,
                  o,
                  s = e => {
                    this.off("data", i), this.off("end", a), this.off(Xte, l), t(), o(e);
                  },
                  i = e => {
                    this.off("error", s), this.off("end", a), this.off(Xte, l), this.pause(), n({
                      value: e,
                      done: !!this[Rte]
                    });
                  },
                  a = () => {
                    this.off("error", s), this.off("data", i), this.off(Xte, l), t(), n({
                      done: !0,
                      value: void 0
                    });
                  },
                  l = () => s(new Error("stream destroyed"));
                return new Promise((e, t) => {
                  o = t, n = e, this.once(Xte, l), this.once("error", s), this.once("end", a), this.once("data", i);
                });
              },
              throw: t,
              return: t,
              [Symbol.asyncIterator]() {
                return this;
              },
              [Symbol.asyncDispose]: async () => {}
            };
          }
          [Symbol.iterator]() {
            this[lre] = !1;
            let e = !1,
              t = () => (this.pause(), this.off(Qte, t), this.off(Xte, t), this.off("end", t), e = !0, {
                done: !0,
                value: void 0
              });
            return this.once("end", t), this.once(Qte, t), this.once(Xte, t), {
              next: () => {
                if (e) return t();
                let r = this.read();
                return null === r ? t() : {
                  done: !1,
                  value: r
                };
              },
              throw: t,
              return: t,
              [Symbol.iterator]() {
                return this;
              },
              [Symbol.dispose]: () => {}
            };
          }
          destroy(e) {
            if (this[Xte]) return e ? this.emit("error", e) : this.emit(Xte), this;
            this[Xte] = !0, this[lre] = !0, this[Wte].length = 0, this[Yte] = 0;
            return "function" == typeof this.close && !this[Lte] && this.close(), e ? this.emit("error", e) : this.emit(Xte), this;
          }
          static get isStream() {
            return Ate;
          }
        },
        mre = vte.writev,
        fre = Symbol("_autoClose"),
        gre = Symbol("_close"),
        yre = Symbol("_ended"),
        vre = Symbol("_fd"),
        wre = Symbol("_finished"),
        bre = Symbol("_flags"),
        _re = Symbol("_flush"),
        Sre = Symbol("_handleChunk"),
        xre = Symbol("_makeBuf"),
        kre = Symbol("_mode"),
        Tre = Symbol("_needDrain"),
        Ere = Symbol("_onerror"),
        Cre = Symbol("_onopen"),
        Ire = Symbol("_onread"),
        Are = Symbol("_onwrite"),
        Pre = Symbol("_open"),
        Mre = Symbol("_path"),
        Rre = Symbol("_pos"),
        Ore = Symbol("_queue"),
        Dre = Symbol("_read"),
        Nre = Symbol("_readSize"),
        Fre = Symbol("_reading"),
        Lre = Symbol("_remain"),
        Ure = Symbol("_size"),
        Bre = Symbol("_write"),
        $re = Symbol("_writing"),
        qre = Symbol("_defaultFlag"),
        jre = Symbol("_errored"),
        Jre = class extends hre {
          [jre] = !1;
          [vre];
          [Mre];
          [Nre];
          [Fre] = !1;
          [Ure];
          [Lre];
          [fre];
          constructor(e, t) {
            if (super(t = t || {}), this.readable = !0, this.writable = !1, "string" != typeof e) throw new TypeError("path must be a string");
            this[jre] = !1, this[vre] = "number" == typeof t.fd ? t.fd : void 0, this[Mre] = e, this[Nre] = t.readSize || 16777216, this[Fre] = !1, this[Ure] = "number" == typeof t.size ? t.size : 1 / 0, this[Lre] = this[Ure], this[fre] = "boolean" != typeof t.autoClose || t.autoClose, "number" == typeof this[vre] ? this[Dre]() : this[Pre]();
          }
          get fd() {
            return this[vre];
          }
          get path() {
            return this[Mre];
          }
          write() {
            throw new TypeError("this is a readable stream");
          }
          end() {
            throw new TypeError("this is a readable stream");
          }
          [Pre]() {
            vte.open(this[Mre], "r", (e, t) => this[Cre](e, t));
          }
          [Cre](e, t) {
            e ? this[Ere](e) : (this[vre] = t, this.emit("open", t), this[Dre]());
          }
          [xre]() {
            return Buffer.allocUnsafe(Math.min(this[Nre], this[Lre]));
          }
          [Dre]() {
            if (!this[Fre]) {
              this[Fre] = !0;
              let e = this[xre]();
              if (0 === e.length) return process.nextTick(() => this[Ire](null, 0, e));
              vte.read(this[vre], e, 0, e.length, null, (e, t, r) => this[Ire](e, t, r));
            }
          }
          [Ire](e, t, r) {
            this[Fre] = !1, e ? this[Ere](e) : this[Sre](t, r) && this[Dre]();
          }
          [gre]() {
            if (this[fre] && "number" == typeof this[vre]) {
              let e = this[vre];
              this[vre] = void 0, vte.close(e, e => e ? this.emit("error", e) : this.emit("close"));
            }
          }
          [Ere](e) {
            this[Fre] = !0, this[gre](), this.emit("error", e);
          }
          [Sre](e, t) {
            let r = !1;
            return this[Lre] -= e, e > 0 && (r = super.write(e < t.length ? t.subarray(0, e) : t)), (0 === e || this[Lre] <= 0) && (r = !1, this[gre](), super.end()), r;
          }
          emit(e, ...t) {
            switch (e) {
              case "prefinish":
              case "finish":
                return !1;
              case "drain":
                return "number" == typeof this[vre] && this[Dre](), !1;
              case "error":
                return !this[jre] && (this[jre] = !0, super.emit(e, ...t));
              default:
                return super.emit(e, ...t);
            }
          }
        },
        zre = class extends Jre {
          [Pre]() {
            let e = !0;
            try {
              this[Cre](null, vte.openSync(this[Mre], "r")), e = !1;
            } finally {
              e && this[gre]();
            }
          }
          [Dre]() {
            let e = !0;
            try {
              if (!this[Fre]) {
                for (this[Fre] = !0;;) {
                  let e = this[xre](),
                    t = 0 === e.length ? 0 : vte.readSync(this[vre], e, 0, e.length, null);
                  if (!this[Sre](t, e)) break;
                }
                this[Fre] = !1;
              }
              e = !1;
            } finally {
              e && this[gre]();
            }
          }
          [gre]() {
            if (this[fre] && "number" == typeof this[vre]) {
              let e = this[vre];
              this[vre] = void 0, vte.closeSync(e), this.emit("close");
            }
          }
        },
        Hre = class extends yte {
          readable = !1;
          writable = !0;
          [jre] = !1;
          [$re] = !1;
          [yre] = !1;
          [Ore] = [];
          [Tre] = !1;
          [Mre];
          [kre];
          [fre];
          [vre];
          [qre];
          [bre];
          [wre] = !1;
          [Rre];
          constructor(e, t) {
            super(t = t || {}), this[Mre] = e, this[vre] = "number" == typeof t.fd ? t.fd : void 0, this[kre] = void 0 === t.mode ? 438 : t.mode, this[Rre] = "number" == typeof t.start ? t.start : void 0, this[fre] = "boolean" != typeof t.autoClose || t.autoClose;
            let r = void 0 !== this[Rre] ? "r+" : "w";
            this[qre] = void 0 === t.flags, this[bre] = void 0 === t.flags ? r : t.flags, void 0 === this[vre] && this[Pre]();
          }
          emit(e, ...t) {
            if ("error" === e) {
              if (this[jre]) return !1;
              this[jre] = !0;
            }
            return super.emit(e, ...t);
          }
          get fd() {
            return this[vre];
          }
          get path() {
            return this[Mre];
          }
          [Ere](e) {
            this[gre](), this[$re] = !0, this.emit("error", e);
          }
          [Pre]() {
            vte.open(this[Mre], this[bre], this[kre], (e, t) => this[Cre](e, t));
          }
          [Cre](e, t) {
            this[qre] && "r+" === this[bre] && e && "ENOENT" === e.code ? (this[bre] = "w", this[Pre]()) : e ? this[Ere](e) : (this[vre] = t, this.emit("open", t), this[$re] || this[_re]());
          }
          end(e, t) {
            return e && this.write(e, t), this[yre] = !0, !this[$re] && !this[Ore].length && "number" == typeof this[vre] && this[Are](null, 0), this;
          }
          write(e, t) {
            return "string" == typeof e && (e = Buffer.from(e, t)), this[yre] ? (this.emit("error", new Error("write() after end()")), !1) : void 0 === this[vre] || this[$re] || this[Ore].length ? (this[Ore].push(e), this[Tre] = !0, !1) : (this[$re] = !0, this[Bre](e), !0);
          }
          [Bre](e) {
            vte.write(this[vre], e, 0, e.length, this[Rre], (e, t) => this[Are](e, t));
          }
          [Are](e, t) {
            e ? this[Ere](e) : (void 0 !== this[Rre] && "number" == typeof t && (this[Rre] += t), this[Ore].length ? this[_re]() : (this[$re] = !1, this[yre] && !this[wre] ? (this[wre] = !0, this[gre](), this.emit("finish")) : this[Tre] && (this[Tre] = !1, this.emit("drain"))));
          }
          [_re]() {
            if (0 === this[Ore].length) this[yre] && this[Are](null, 0);else if (1 === this[Ore].length) this[Bre](this[Ore].pop());else {
              let e = this[Ore];
              this[Ore] = [], mre(this[vre], e, this[Rre], (e, t) => this[Are](e, t));
            }
          }
          [gre]() {
            if (this[fre] && "number" == typeof this[vre]) {
              let e = this[vre];
              this[vre] = void 0, vte.close(e, e => e ? this.emit("error", e) : this.emit("close"));
            }
          }
        },
        Wre = class extends Hre {
          [Pre]() {
            let e;
            if (this[qre] && "r+" === this[bre]) try {
              e = vte.openSync(this[Mre], this[bre], this[kre]);
            } catch (e) {
              if ("ENOENT" === e?.code) return this[bre] = "w", this[Pre]();
              throw e;
            } else e = vte.openSync(this[Mre], this[bre], this[kre]);
            this[Cre](null, e);
          }
          [gre]() {
            if (this[fre] && "number" == typeof this[vre]) {
              let e = this[vre];
              this[vre] = void 0, vte.closeSync(e), this.emit("close");
            }
          }
          [Bre](e) {
            let t = !0;
            try {
              this[Are](null, vte.writeSync(this[vre], e, 0, e.length, this[Rre])), t = !1;
            } finally {
              if (t) try {
                this[gre]();
              } catch {}
            }
          }
        },
        Gre = new Map([["C", "cwd"], ["f", "file"], ["z", "gzip"], ["P", "preservePaths"], ["U", "unlink"], ["strip-components", "strip"], ["stripComponents", "strip"], ["keep-newer", "newer"], ["keepNewer", "newer"], ["keep-newer-files", "newer"], ["keepNewerFiles", "newer"], ["k", "keep"], ["keep-existing", "keep"], ["keepExisting", "keep"], ["m", "noMtime"], ["no-mtime", "noMtime"], ["p", "preserveOwner"], ["L", "follow"], ["h", "follow"], ["onentry", "onReadEntry"]]),
        Yre = e => Gre.get(e) || e,
        Vre = (e = {}) => {
          if (!e) return {};
          let t = {};
          for (let [r, n] of Object.entries(e)) {
            t[Yre(r)] = n;
          }
          return void 0 === t.chmod && !1 === t.noChmod && (t.chmod = !0), delete t.noChmod, t;
        },
        Kre = (e, t, r, n, o) => Object.assign((s = [], i, a) => {
          Array.isArray(s) && (i = s, s = {}), "function" == typeof i && (a = i, i = void 0), i = i ? Array.from(i) : [];
          let l = Vre(s);
          if (o?.(l, i), (e => !!e.sync && !!e.file)(l)) {
            if ("function" == typeof a) throw new TypeError("callback not supported for sync tar functions");
            return e(l, i);
          }
          if ((e => !e.sync && !!e.file)(l)) {
            let e = t(l, i);
            return a ? e.then(() => a(), a) : e;
          }
          if ((e => !!e.sync && !e.file)(l)) {
            if ("function" == typeof a) throw new TypeError("callback not supported for sync tar functions");
            return r(l, i);
          }
          if ((e => !e.sync && !e.file)(l)) {
            if ("function" == typeof a) throw new TypeError("callback only supported with file option");
            return n(l, i);
          }
          throw new Error("impossible options??");
        }, {
          syncFile: e,
          asyncFile: t,
          syncNoFile: r,
          asyncNoFile: n,
          validate: o
        }),
        Zre = kte.constants || {
          ZLIB_VERNUM: 4736
        },
        Xre = Object.freeze(Object.assign(Object.create(null), {
          Z_NO_FLUSH: 0,
          Z_PARTIAL_FLUSH: 1,
          Z_SYNC_FLUSH: 2,
          Z_FULL_FLUSH: 3,
          Z_FINISH: 4,
          Z_BLOCK: 5,
          Z_OK: 0,
          Z_STREAM_END: 1,
          Z_NEED_DICT: 2,
          Z_ERRNO: -1,
          Z_STREAM_ERROR: -2,
          Z_DATA_ERROR: -3,
          Z_MEM_ERROR: -4,
          Z_BUF_ERROR: -5,
          Z_VERSION_ERROR: -6,
          Z_NO_COMPRESSION: 0,
          Z_BEST_SPEED: 1,
          Z_BEST_COMPRESSION: 9,
          Z_DEFAULT_COMPRESSION: -1,
          Z_FILTERED: 1,
          Z_HUFFMAN_ONLY: 2,
          Z_RLE: 3,
          Z_FIXED: 4,
          Z_DEFAULT_STRATEGY: 0,
          DEFLATE: 1,
          INFLATE: 2,
          GZIP: 3,
          GUNZIP: 4,
          DEFLATERAW: 5,
          INFLATERAW: 6,
          UNZIP: 7,
          BROTLI_DECODE: 8,
          BROTLI_ENCODE: 9,
          Z_MIN_WINDOWBITS: 8,
          Z_MAX_WINDOWBITS: 15,
          Z_DEFAULT_WINDOWBITS: 15,
          Z_MIN_CHUNK: 64,
          Z_MAX_CHUNK: 1 / 0,
          Z_DEFAULT_CHUNK: 16384,
          Z_MIN_MEMLEVEL: 1,
          Z_MAX_MEMLEVEL: 9,
          Z_DEFAULT_MEMLEVEL: 8,
          Z_MIN_LEVEL: -1,
          Z_MAX_LEVEL: 9,
          Z_DEFAULT_LEVEL: -1,
          BROTLI_OPERATION_PROCESS: 0,
          BROTLI_OPERATION_FLUSH: 1,
          BROTLI_OPERATION_FINISH: 2,
          BROTLI_OPERATION_EMIT_METADATA: 3,
          BROTLI_MODE_GENERIC: 0,
          BROTLI_MODE_TEXT: 1,
          BROTLI_MODE_FONT: 2,
          BROTLI_DEFAULT_MODE: 0,
          BROTLI_MIN_QUALITY: 0,
          BROTLI_MAX_QUALITY: 11,
          BROTLI_DEFAULT_QUALITY: 11,
          BROTLI_MIN_WINDOW_BITS: 10,
          BROTLI_MAX_WINDOW_BITS: 24,
          BROTLI_LARGE_MAX_WINDOW_BITS: 30,
          BROTLI_DEFAULT_WINDOW: 22,
          BROTLI_MIN_INPUT_BLOCK_BITS: 16,
          BROTLI_MAX_INPUT_BLOCK_BITS: 24,
          BROTLI_PARAM_MODE: 0,
          BROTLI_PARAM_QUALITY: 1,
          BROTLI_PARAM_LGWIN: 2,
          BROTLI_PARAM_LGBLOCK: 3,
          BROTLI_PARAM_DISABLE_LITERAL_CONTEXT_MODELING: 4,
          BROTLI_PARAM_SIZE_HINT: 5,
          BROTLI_PARAM_LARGE_WINDOW: 6,
          BROTLI_PARAM_NPOSTFIX: 7,
          BROTLI_PARAM_NDIRECT: 8,
          BROTLI_DECODER_RESULT_ERROR: 0,
          BROTLI_DECODER_RESULT_SUCCESS: 1,
          BROTLI_DECODER_RESULT_NEEDS_MORE_INPUT: 2,
          BROTLI_DECODER_RESULT_NEEDS_MORE_OUTPUT: 3,
          BROTLI_DECODER_PARAM_DISABLE_RING_BUFFER_REALLOCATION: 0,
          BROTLI_DECODER_PARAM_LARGE_WINDOW: 1,
          BROTLI_DECODER_NO_ERROR: 0,
          BROTLI_DECODER_SUCCESS: 1,
          BROTLI_DECODER_NEEDS_MORE_INPUT: 2,
          BROTLI_DECODER_NEEDS_MORE_OUTPUT: 3,
          BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_NIBBLE: -1,
          BROTLI_DECODER_ERROR_FORMAT_RESERVED: -2,
          BROTLI_DECODER_ERROR_FORMAT_EXUBERANT_META_NIBBLE: -3,
          BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_ALPHABET: -4,
          BROTLI_DECODER_ERROR_FORMAT_SIMPLE_HUFFMAN_SAME: -5,
          BROTLI_DECODER_ERROR_FORMAT_CL_SPACE: -6,
          BROTLI_DECODER_ERROR_FORMAT_HUFFMAN_SPACE: -7,
          BROTLI_DECODER_ERROR_FORMAT_CONTEXT_MAP_REPEAT: -8,
          BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_1: -9,
          BROTLI_DECODER_ERROR_FORMAT_BLOCK_LENGTH_2: -10,
          BROTLI_DECODER_ERROR_FORMAT_TRANSFORM: -11,
          BROTLI_DECODER_ERROR_FORMAT_DICTIONARY: -12,
          BROTLI_DECODER_ERROR_FORMAT_WINDOW_BITS: -13,
          BROTLI_DECODER_ERROR_FORMAT_PADDING_1: -14,
          BROTLI_DECODER_ERROR_FORMAT_PADDING_2: -15,
          BROTLI_DECODER_ERROR_FORMAT_DISTANCE: -16,
          BROTLI_DECODER_ERROR_DICTIONARY_NOT_SET: -19,
          BROTLI_DECODER_ERROR_INVALID_ARGUMENTS: -20,
          BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MODES: -21,
          BROTLI_DECODER_ERROR_ALLOC_TREE_GROUPS: -22,
          BROTLI_DECODER_ERROR_ALLOC_CONTEXT_MAP: -25,
          BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_1: -26,
          BROTLI_DECODER_ERROR_ALLOC_RING_BUFFER_2: -27,
          BROTLI_DECODER_ERROR_ALLOC_BLOCK_TYPE_TREES: -30,
          BROTLI_DECODER_ERROR_UNREACHABLE: -31
        }, Zre)),
        Qre = xte.Buffer.concat,
        ene = Object.getOwnPropertyDescriptor(xte.Buffer, "concat"),
        tne = e => e,
        rne = !0 === ene?.writable || void 0 !== ene?.set ? e => {
          xte.Buffer.concat = e ? tne : Qre;
        } : e => {},
        nne = Symbol("_superWrite"),
        one = class extends Error {
          code;
          errno;
          constructor(e, t) {
            super("zlib: " + e.message, {
              cause: e
            }), this.code = e.code, this.errno = e.errno, this.code || (this.code = "ZLIB_ERROR"), this.message = "zlib: " + e.message, Error.captureStackTrace(this, t ?? this.constructor);
          }
          get name() {
            return "ZlibError";
          }
        },
        sne = Symbol("flushFlag"),
        ine = class extends hre {
          #R = !1;
          #O = !1;
          #D;
          #N;
          #F;
          #L;
          #U;
          get sawError() {
            return this.#R;
          }
          get handle() {
            return this.#L;
          }
          get flushFlag() {
            return this.#D;
          }
          constructor(e, t) {
            if (!e || "object" != typeof e) throw new TypeError("invalid options for ZlibBase constructor");
            if (super(e), this.#D = e.flush ?? 0, this.#N = e.finishFlush ?? 0, this.#F = e.fullFlushFlag ?? 0, "function" != typeof Tte[t]) throw new TypeError("Compression method not supported: " + t);
            try {
              this.#L = new Tte[t](e);
            } catch (e) {
              throw new one(e, this.constructor);
            }
            this.#U = e => {
              this.#R || (this.#R = !0, this.close(), this.emit("error", e));
            }, this.#L?.on("error", e => this.#U(new one(e))), this.once("end", () => this.close);
          }
          close() {
            this.#L && (this.#L.close(), this.#L = void 0, this.emit("close"));
          }
          reset() {
            if (!this.#R) return Ste(this.#L, "zlib binding closed"), this.#L.reset?.();
          }
          flush(e) {
            this.ended || ("number" != typeof e && (e = this.#F), this.write(Object.assign(xte.Buffer.alloc(0), {
              [sne]: e
            })));
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, t = void 0, e = void 0), "function" == typeof t && (r = t, t = void 0), e && (t ? this.write(e, t) : this.write(e)), this.flush(this.#N), this.#O = !0, super.end(r);
          }
          get ended() {
            return this.#O;
          }
          [nne](e) {
            return super.write(e);
          }
          write(e, t, r) {
            if ("function" == typeof t && (r = t, t = "utf8"), "string" == typeof e && (e = xte.Buffer.from(e, t)), this.#R) return;
            Ste(this.#L, "zlib binding closed");
            let n = this.#L._handle,
              o = n.close;
            n.close = () => {};
            let s,
              i,
              a = this.#L.close;
            this.#L.close = () => {}, rne(!0);
            try {
              let t = "number" == typeof e[sne] ? e[sne] : this.#D;
              s = this.#L._processChunk(e, t), rne(!1);
            } catch (e) {
              rne(!1), this.#U(new one(e, this.write));
            } finally {
              this.#L && (this.#L._handle = n, n.close = o, this.#L.close = a, this.#L.removeAllListeners("error"));
            }
            if (this.#L && this.#L.on("error", e => this.#U(new one(e, this.write))), s) if (Array.isArray(s) && s.length > 0) {
              let e = s[0];
              i = this[nne](xte.Buffer.from(e));
              for (let e = 1; e < s.length; e++) i = this[nne](s[e]);
            } else i = this[nne](xte.Buffer.from(s));
            return r && r(), i;
          }
        },
        ane = class extends ine {
          #R;
          #O;
          constructor(e, t) {
            (e = e || {}).flush = e.flush || Xre.Z_NO_FLUSH, e.finishFlush = e.finishFlush || Xre.Z_FINISH, e.fullFlushFlag = Xre.Z_FULL_FLUSH, super(e, t), this.#R = e.level, this.#O = e.strategy;
          }
          params(e, t) {
            if (!this.sawError) {
              if (!this.handle) throw new Error("cannot switch params when binding is closed");
              if (!this.handle.params) throw new Error("not supported in this implementation");
              if (this.#R !== e || this.#O !== t) {
                this.flush(Xre.Z_SYNC_FLUSH), Ste(this.handle, "zlib binding closed");
                let r = this.handle.flush;
                this.handle.flush = (e, t) => {
                  "function" == typeof e && (t = e, e = this.flushFlag), this.flush(e), t?.();
                };
                try {
                  this.handle.params(e, t);
                } finally {
                  this.handle.flush = r;
                }
                this.handle && (this.#R = e, this.#O = t);
              }
            }
          }
        },
        lne = class extends ane {
          #R;
          constructor(e) {
            super(e, "Gzip"), this.#R = e && !!e.portable;
          }
          [nne](e) {
            return this.#R ? (this.#R = !1, e[9] = 255, super[nne](e)) : super[nne](e);
          }
        },
        cne = class extends ane {
          constructor(e) {
            super(e, "Unzip");
          }
        },
        une = class extends ine {
          constructor(e, t) {
            (e = e || {}).flush = e.flush || Xre.BROTLI_OPERATION_PROCESS, e.finishFlush = e.finishFlush || Xre.BROTLI_OPERATION_FINISH, e.fullFlushFlag = Xre.BROTLI_OPERATION_FLUSH, super(e, t);
          }
        },
        dne = class extends une {
          constructor(e) {
            super(e, "BrotliCompress");
          }
        },
        pne = class extends une {
          constructor(e) {
            super(e, "BrotliDecompress");
          }
        },
        hne = class extends ine {
          constructor(e, t) {
            (e = e || {}).flush = e.flush || Xre.ZSTD_e_continue, e.finishFlush = e.finishFlush || Xre.ZSTD_e_end, e.fullFlushFlag = Xre.ZSTD_e_flush, super(e, t);
          }
        },
        mne = class extends hne {
          constructor(e) {
            super(e, "ZstdCompress");
          }
        },
        fne = class extends hne {
          constructor(e) {
            super(e, "ZstdDecompress");
          }
        },
        gne = (e, t) => {
          t[0] = 128;
          for (var r = t.length; r > 1; r--) t[r - 1] = 255 & e, e = Math.floor(e / 256);
        },
        yne = (e, t) => {
          t[0] = 255;
          var r = !1;
          e *= -1;
          for (var n = t.length; n > 1; n--) {
            var o = 255 & e;
            e = Math.floor(e / 256), r ? t[n - 1] = bne(o) : 0 === o ? t[n - 1] = 0 : (r = !0, t[n - 1] = _ne(o));
          }
        },
        vne = e => {
          for (var t = e.length, r = 0, n = !1, o = t - 1; o > -1; o--) {
            var s,
              i = Number(e[o]);
            n ? s = bne(i) : 0 === i ? s = i : (n = !0, s = _ne(i)), 0 !== s && (r -= s * Math.pow(256, t - o - 1));
          }
          return r;
        },
        wne = e => {
          for (var t = e.length, r = 0, n = t - 1; n > -1; n--) {
            var o = Number(e[n]);
            0 !== o && (r += o * Math.pow(256, t - n - 1));
          }
          return r;
        },
        bne = e => 255 & (255 ^ e),
        _ne = e => 1 + (255 ^ e) & 255;