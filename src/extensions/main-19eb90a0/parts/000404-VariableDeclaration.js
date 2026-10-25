var Ge = r(73024),
        ze = r(16928),
        He = r(42613),
        We = r(20181),
        Ke = r(43106),
        Ve = r.t(Ke, 2),
        Ye = r(56970),
        Ze = Object.defineProperty,
        Qe = "object" == typeof process && process ? process : {
          stdout: null,
          stderr: null
        },
        Xe = e => !!e && "object" == typeof e && (e instanceof Dt || e instanceof Oe || et(e) || tt(e)),
        et = e => !!e && "object" == typeof e && e instanceof Le.EventEmitter && "function" == typeof e.pipe && e.pipe !== Oe.Writable.prototype.pipe,
        tt = e => !!e && "object" == typeof e && e instanceof Le.EventEmitter && "function" == typeof e.write && "function" == typeof e.end,
        rt = Symbol("EOF"),
        nt = Symbol("maybeEmitEnd"),
        st = Symbol("emittedEnd"),
        ot = Symbol("emittingEnd"),
        it = Symbol("emittedError"),
        at = Symbol("closed"),
        ct = Symbol("read"),
        lt = Symbol("flush"),
        ut = Symbol("flushChunk"),
        dt = Symbol("encoding"),
        pt = Symbol("decoder"),
        mt = Symbol("flowing"),
        ht = Symbol("paused"),
        ft = Symbol("resume"),
        gt = Symbol("buffer"),
        yt = Symbol("pipes"),
        wt = Symbol("bufferLength"),
        vt = Symbol("bufferPush"),
        _t = Symbol("bufferShift"),
        bt = Symbol("objectMode"),
        St = Symbol("destroyed"),
        kt = Symbol("error"),
        It = Symbol("emitData"),
        xt = Symbol("emitEnd"),
        Et = Symbol("emitEnd2"),
        Ct = Symbol("async"),
        Tt = Symbol("abort"),
        Pt = Symbol("aborted"),
        At = Symbol("signal"),
        Jt = Symbol("dataListeners"),
        Rt = Symbol("discarded"),
        Bt = e => Promise.resolve().then(e),
        Mt = e => e(),
        qt = class {
          src;
          dest;
          opts;
          ondrain;
          constructor(e, t, r) {
            this.src = e, this.dest = t, this.opts = r, this.ondrain = () => e[ft](), this.dest.on("drain", this.ondrain);
          }
          unpipe() {
            this.dest.removeListener("drain", this.ondrain);
          }
          proxyErrors(e) {}
          end() {
            this.unpipe(), this.opts.end && this.dest.end();
          }
        },
        Ot = class extends qt {
          unpipe() {
            this.src.removeListener("error", this.proxyErrors), super.unpipe();
          }
          constructor(e, t, r) {
            super(e, t, r), this.proxyErrors = e => this.dest.emit("error", e), e.on("error", this.proxyErrors);
          }
        },
        Dt = class extends Le.EventEmitter {
          [mt] = !1;
          [ht] = !1;
          [yt] = [];
          [gt] = [];
          [bt];
          [dt];
          [Ct];
          [pt];
          [rt] = !1;
          [st] = !1;
          [ot] = !1;
          [at] = !1;
          [it] = null;
          [wt] = 0;
          [St] = !1;
          [At];
          [Pt] = !1;
          [Jt] = 0;
          [Rt] = !1;
          writable = !0;
          readable = !0;
          constructor(...e) {
            let t = e[0] || {};
            if (super(), t.objectMode && "string" == typeof t.encoding) throw new TypeError("Encoding and objectMode may not be used together");
            t.objectMode ? (this[bt] = !0, this[dt] = null) : (e => !e.objectMode && !!e.encoding && "buffer" !== e.encoding)(t) ? (this[dt] = t.encoding, this[bt] = !1) : (this[bt] = !1, this[dt] = null), this[Ct] = !!t.async, this[pt] = this[dt] ? new je.StringDecoder(this[dt]) : null, t && !0 === t.debugExposeBuffer && Object.defineProperty(this, "buffer", {
              get: () => this[gt]
            }), t && !0 === t.debugExposePipes && Object.defineProperty(this, "pipes", {
              get: () => this[yt]
            });
            let {
              signal: r
            } = t;
            r && (this[At] = r, r.aborted ? this[Tt]() : r.addEventListener("abort", () => this[Tt]()));
          }
          get bufferLength() {
            return this[wt];
          }
          get encoding() {
            return this[dt];
          }
          set encoding(e) {
            throw new Error("Encoding must be set at instantiation time");
          }
          setEncoding(e) {
            throw new Error("Encoding must be set at instantiation time");
          }
          get objectMode() {
            return this[bt];
          }
          set objectMode(e) {
            throw new Error("objectMode must be set at instantiation time");
          }
          get async() {
            return this[Ct];
          }
          set async(e) {
            this[Ct] = this[Ct] || !!e;
          }
          [Tt]() {
            this[Pt] = !0, this.emit("abort", this[At]?.reason), this.destroy(this[At]?.reason);
          }
          get aborted() {
            return this[Pt];
          }
          set aborted(e) {}
          write(e, t, r) {
            if (this[Pt]) return !1;
            if (this[rt]) throw new Error("write after end");
            if (this[St]) return this.emit("error", Object.assign(new Error("Cannot call write after a stream was destroyed"), {
              code: "ERR_STREAM_DESTROYED"
            })), !0;
            "function" == typeof t && (r = t, t = "utf8"), t || (t = "utf8");
            let n = this[Ct] ? Bt : Mt;
            if (!this[bt] && !Buffer.isBuffer(e)) if (s = e, !Buffer.isBuffer(s) && ArrayBuffer.isView(s)) e = Buffer.from(e.buffer, e.byteOffset, e.byteLength);else if ((e => e instanceof ArrayBuffer || !!e && "object" == typeof e && e.constructor && "ArrayBuffer" === e.constructor.name && e.byteLength >= 0)(e)) e = Buffer.from(e);else if ("string" != typeof e) throw new Error("Non-contiguous data written to non-objectMode stream");
            var s;
            return this[bt] ? (this[mt] && 0 !== this[wt] && this[lt](!0), this[mt] ? this.emit("data", e) : this[vt](e), 0 !== this[wt] && this.emit("readable"), r && n(r), this[mt]) : e.length ? ("string" == typeof e && !(t === this[dt] && !this[pt]?.lastNeed) && (e = Buffer.from(e, t)), Buffer.isBuffer(e) && this[dt] && (e = this[pt].write(e)), this[mt] && 0 !== this[wt] && this[lt](!0), this[mt] ? this.emit("data", e) : this[vt](e), 0 !== this[wt] && this.emit("readable"), r && n(r), this[mt]) : (0 !== this[wt] && this.emit("readable"), r && n(r), this[mt]);
          }
          read(e) {
            if (this[St]) return null;
            if (this[Rt] = !1, 0 === this[wt] || 0 === e || e && e > this[wt]) return this[nt](), null;
            this[bt] && (e = null), this[gt].length > 1 && !this[bt] && (this[gt] = [this[dt] ? this[gt].join("") : Buffer.concat(this[gt], this[wt])]);
            let t = this[ct](e || null, this[gt][0]);
            return this[nt](), t;
          }
          [ct](e, t) {
            if (this[bt]) this[_t]();else {
              let r = t;
              e === r.length || null === e ? this[_t]() : "string" == typeof r ? (this[gt][0] = r.slice(e), t = r.slice(0, e), this[wt] -= e) : (this[gt][0] = r.subarray(e), t = r.subarray(0, e), this[wt] -= e);
            }
            return this.emit("data", t), !this[gt].length && !this[rt] && this.emit("drain"), t;
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, e = void 0), "function" == typeof t && (r = t, t = "utf8"), void 0 !== e && this.write(e, t), r && this.once("end", r), this[rt] = !0, this.writable = !1, (this[mt] || !this[ht]) && this[nt](), this;
          }
          [ft]() {
            this[St] || (!this[Jt] && !this[yt].length && (this[Rt] = !0), this[ht] = !1, this[mt] = !0, this.emit("resume"), this[gt].length ? this[lt]() : this[rt] ? this[nt]() : this.emit("drain"));
          }
          resume() {
            return this[ft]();
          }
          pause() {
            this[mt] = !1, this[ht] = !0, this[Rt] = !1;
          }
          get destroyed() {
            return this[St];
          }
          get flowing() {
            return this[mt];
          }
          get paused() {
            return this[ht];
          }
          [vt](e) {
            this[bt] ? this[wt] += 1 : this[wt] += e.length, this[gt].push(e);
          }
          [_t]() {
            return this[bt] ? this[wt] -= 1 : this[wt] -= this[gt][0].length, this[gt].shift();
          }
          [lt](e = !1) {
            do {} while (this[ut](this[_t]()) && this[gt].length);
            !e && !this[gt].length && !this[rt] && this.emit("drain");
          }
          [ut](e) {
            return this.emit("data", e), this[mt];
          }
          pipe(e, t) {
            if (this[St]) return e;
            this[Rt] = !1;
            let r = this[st];
            return t = t || {}, e === Qe.stdout || e === Qe.stderr ? t.end = !1 : t.end = !1 !== t.end, t.proxyErrors = !!t.proxyErrors, r ? t.end && e.end() : (this[yt].push(t.proxyErrors ? new Ot(this, e, t) : new qt(this, e, t)), this[Ct] ? Bt(() => this[ft]()) : this[ft]()), e;
          }
          unpipe(e) {
            let t = this[yt].find(t => t.dest === e);
            t && (1 === this[yt].length ? (this[mt] && 0 === this[Jt] && (this[mt] = !1), this[yt] = []) : this[yt].splice(this[yt].indexOf(t), 1), t.unpipe());
          }
          addListener(e, t) {
            return this.on(e, t);
          }
          on(e, t) {
            let r = super.on(e, t);
            if ("data" === e) this[Rt] = !1, this[Jt]++, !this[yt].length && !this[mt] && this[ft]();else if ("readable" === e && 0 !== this[wt]) super.emit("readable");else if ("end" !== (n = e) && "finish" !== n && "prefinish" !== n || !this[st]) {
              if ("error" === e && this[it]) {
                let e = t;
                this[Ct] ? Bt(() => e.call(this, this[it])) : e.call(this, this[it]);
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
            return "data" === e && (this[Jt] = this.listeners("data").length, 0 === this[Jt] && !this[Rt] && !this[yt].length && (this[mt] = !1)), r;
          }
          removeAllListeners(e) {
            let t = super.removeAllListeners(e);
            return ("data" === e || void 0 === e) && (this[Jt] = 0, !this[Rt] && !this[yt].length && (this[mt] = !1)), t;
          }
          get emittedEnd() {
            return this[st];
          }
          [nt]() {
            !this[ot] && !this[st] && !this[St] && 0 === this[gt].length && this[rt] && (this[ot] = !0, this.emit("end"), this.emit("prefinish"), this.emit("finish"), this[at] && this.emit("close"), this[ot] = !1);
          }
          emit(e, ...t) {
            let r = t[0];
            if ("error" !== e && "close" !== e && e !== St && this[St]) return !1;
            if ("data" === e) return !(!this[bt] && !r) && (this[Ct] ? (Bt(() => this[It](r)), !0) : this[It](r));
            if ("end" === e) return this[xt]();
            if ("close" === e) {
              if (this[at] = !0, !this[st] && !this[St]) return !1;
              let e = super.emit("close");
              return this.removeAllListeners("close"), e;
            }
            if ("error" === e) {
              this[it] = r, super.emit(kt, r);
              let e = !(this[At] && !this.listeners("error").length) && super.emit("error", r);
              return this[nt](), e;
            }
            if ("resume" === e) {
              let e = super.emit("resume");
              return this[nt](), e;
            }
            if ("finish" === e || "prefinish" === e) {
              let t = super.emit(e);
              return this.removeAllListeners(e), t;
            }
            let n = super.emit(e, ...t);
            return this[nt](), n;
          }
          [It](e) {
            for (let t of this[yt]) !1 === t.dest.write(e) && this.pause();
            let t = !this[Rt] && super.emit("data", e);
            return this[nt](), t;
          }
          [xt]() {
            return !this[st] && (this[st] = !0, this.readable = !1, this[Ct] ? (Bt(() => this[Et]()), !0) : this[Et]());
          }
          [Et]() {
            if (this[pt]) {
              let e = this[pt].end();
              if (e) {
                for (let t of this[yt]) t.dest.write(e);
                this[Rt] || super.emit("data", e);
              }
            }
            for (let e of this[yt]) e.end();
            let e = super.emit("end");
            return this.removeAllListeners("end"), e;
          }
          async collect() {
            let e = Object.assign([], {
              dataLength: 0
            });
            this[bt] || (e.dataLength = 0);
            let t = this.promise();
            return this.on("data", t => {
              e.push(t), this[bt] || (e.dataLength += t.length);
            }), await t, e;
          }
          async concat() {
            if (this[bt]) throw new Error("cannot concat in objectMode");
            let e = await this.collect();
            return this[dt] ? e.join("") : Buffer.concat(e, e.dataLength);
          }
          async promise() {
            return new Promise((e, t) => {
              this.on(St, () => t(new Error("stream destroyed"))), this.on("error", e => t(e)), this.on("end", () => e());
            });
          }
          [Symbol.asyncIterator]() {
            this[Rt] = !1;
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
                if (this[rt]) return t();
                let n,
                  s,
                  o = e => {
                    this.off("data", i), this.off("end", a), this.off(St, c), t(), s(e);
                  },
                  i = e => {
                    this.off("error", o), this.off("end", a), this.off(St, c), this.pause(), n({
                      value: e,
                      done: !!this[rt]
                    });
                  },
                  a = () => {
                    this.off("error", o), this.off("data", i), this.off(St, c), t(), n({
                      done: !0,
                      value: void 0
                    });
                  },
                  c = () => o(new Error("stream destroyed"));
                return new Promise((e, t) => {
                  s = t, n = e, this.once(St, c), this.once("error", o), this.once("end", a), this.once("data", i);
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
            this[Rt] = !1;
            let e = !1,
              t = () => (this.pause(), this.off(kt, t), this.off(St, t), this.off("end", t), e = !0, {
                done: !0,
                value: void 0
              });
            return this.once("end", t), this.once(kt, t), this.once(St, t), {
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
            if (this[St]) return e ? this.emit("error", e) : this.emit(St), this;
            this[St] = !0, this[Rt] = !0, this[gt].length = 0, this[wt] = 0;
            return "function" == typeof this.close && !this[at] && this.close(), e ? this.emit("error", e) : this.emit(St), this;
          }
          static get isStream() {
            return Xe;
          }
        },
        Nt = $e.writev,
        Ut = Symbol("_autoClose"),
        Ft = Symbol("_close"),
        $t = Symbol("_ended"),
        Lt = Symbol("_fd"),
        jt = Symbol("_finished"),
        Gt = Symbol("_flags"),
        zt = Symbol("_flush"),
        Ht = Symbol("_handleChunk"),
        Wt = Symbol("_makeBuf"),
        Kt = Symbol("_mode"),
        Vt = Symbol("_needDrain"),
        Yt = Symbol("_onerror"),
        Zt = Symbol("_onopen"),
        Qt = Symbol("_onread"),
        Xt = Symbol("_onwrite"),
        er = Symbol("_open"),
        tr = Symbol("_path"),
        rr = Symbol("_pos"),
        nr = Symbol("_queue"),
        sr = Symbol("_read"),
        or = Symbol("_readSize"),
        ir = Symbol("_reading"),
        ar = Symbol("_remain"),
        cr = Symbol("_size"),
        lr = Symbol("_write"),
        ur = Symbol("_writing"),
        dr = Symbol("_defaultFlag"),
        pr = Symbol("_errored"),
        mr = class extends Dt {
          [pr] = !1;
          [Lt];
          [tr];
          [or];
          [ir] = !1;
          [cr];
          [ar];
          [Ut];
          constructor(e, t) {
            if (super(t = t || {}), this.readable = !0, this.writable = !1, "string" != typeof e) throw new TypeError("path must be a string");
            this[pr] = !1, this[Lt] = "number" == typeof t.fd ? t.fd : void 0, this[tr] = e, this[or] = t.readSize || 16777216, this[ir] = !1, this[cr] = "number" == typeof t.size ? t.size : 1 / 0, this[ar] = this[cr], this[Ut] = "boolean" != typeof t.autoClose || t.autoClose, "number" == typeof this[Lt] ? this[sr]() : this[er]();
          }
          get fd() {
            return this[Lt];
          }
          get path() {
            return this[tr];
          }
          write() {
            throw new TypeError("this is a readable stream");
          }
          end() {
            throw new TypeError("this is a readable stream");
          }
          [er]() {
            $e.open(this[tr], "r", (e, t) => this[Zt](e, t));
          }
          [Zt](e, t) {
            e ? this[Yt](e) : (this[Lt] = t, this.emit("open", t), this[sr]());
          }
          [Wt]() {
            return Buffer.allocUnsafe(Math.min(this[or], this[ar]));
          }
          [sr]() {
            if (!this[ir]) {
              this[ir] = !0;
              let e = this[Wt]();
              if (0 === e.length) return process.nextTick(() => this[Qt](null, 0, e));
              $e.read(this[Lt], e, 0, e.length, null, (e, t, r) => this[Qt](e, t, r));
            }
          }
          [Qt](e, t, r) {
            this[ir] = !1, e ? this[Yt](e) : this[Ht](t, r) && this[sr]();
          }
          [Ft]() {
            if (this[Ut] && "number" == typeof this[Lt]) {
              let e = this[Lt];
              this[Lt] = void 0, $e.close(e, e => e ? this.emit("error", e) : this.emit("close"));
            }
          }
          [Yt](e) {
            this[ir] = !0, this[Ft](), this.emit("error", e);
          }
          [Ht](e, t) {
            let r = !1;
            return this[ar] -= e, e > 0 && (r = super.write(e < t.length ? t.subarray(0, e) : t)), (0 === e || this[ar] <= 0) && (r = !1, this[Ft](), super.end()), r;
          }
          emit(e, ...t) {
            switch (e) {
              case "prefinish":
              case "finish":
                return !1;
              case "drain":
                return "number" == typeof this[Lt] && this[sr](), !1;
              case "error":
                return !this[pr] && (this[pr] = !0, super.emit(e, ...t));
              default:
                return super.emit(e, ...t);
            }
          }
        },
        hr = class extends mr {
          [er]() {
            let e = !0;
            try {
              this[Zt](null, $e.openSync(this[tr], "r")), e = !1;
            } finally {
              e && this[Ft]();
            }
          }
          [sr]() {
            let e = !0;
            try {
              if (!this[ir]) {
                for (this[ir] = !0;;) {
                  let e = this[Wt](),
                    t = 0 === e.length ? 0 : $e.readSync(this[Lt], e, 0, e.length, null);
                  if (!this[Ht](t, e)) break;
                }
                this[ir] = !1;
              }
              e = !1;
            } finally {
              e && this[Ft]();
            }
          }
          [Ft]() {
            if (this[Ut] && "number" == typeof this[Lt]) {
              let e = this[Lt];
              this[Lt] = void 0, $e.closeSync(e), this.emit("close");
            }
          }
        },
        fr = class extends Fe {
          readable = !1;
          writable = !0;
          [pr] = !1;
          [ur] = !1;
          [$t] = !1;
          [nr] = [];
          [Vt] = !1;
          [tr];
          [Kt];
          [Ut];
          [Lt];
          [dr];
          [Gt];
          [jt] = !1;
          [rr];
          constructor(e, t) {
            super(t = t || {}), this[tr] = e, this[Lt] = "number" == typeof t.fd ? t.fd : void 0, this[Kt] = void 0 === t.mode ? 438 : t.mode, this[rr] = "number" == typeof t.start ? t.start : void 0, this[Ut] = "boolean" != typeof t.autoClose || t.autoClose;
            let r = void 0 !== this[rr] ? "r+" : "w";
            this[dr] = void 0 === t.flags, this[Gt] = void 0 === t.flags ? r : t.flags, void 0 === this[Lt] && this[er]();
          }
          emit(e, ...t) {
            if ("error" === e) {
              if (this[pr]) return !1;
              this[pr] = !0;
            }
            return super.emit(e, ...t);
          }
          get fd() {
            return this[Lt];
          }
          get path() {
            return this[tr];
          }
          [Yt](e) {
            this[Ft](), this[ur] = !0, this.emit("error", e);
          }
          [er]() {
            $e.open(this[tr], this[Gt], this[Kt], (e, t) => this[Zt](e, t));
          }
          [Zt](e, t) {
            this[dr] && "r+" === this[Gt] && e && "ENOENT" === e.code ? (this[Gt] = "w", this[er]()) : e ? this[Yt](e) : (this[Lt] = t, this.emit("open", t), this[ur] || this[zt]());
          }
          end(e, t) {
            return e && this.write(e, t), this[$t] = !0, !this[ur] && !this[nr].length && "number" == typeof this[Lt] && this[Xt](null, 0), this;
          }
          write(e, t) {
            return "string" == typeof e && (e = Buffer.from(e, t)), this[$t] ? (this.emit("error", new Error("write() after end()")), !1) : void 0 === this[Lt] || this[ur] || this[nr].length ? (this[nr].push(e), this[Vt] = !0, !1) : (this[ur] = !0, this[lr](e), !0);
          }
          [lr](e) {
            $e.write(this[Lt], e, 0, e.length, this[rr], (e, t) => this[Xt](e, t));
          }
          [Xt](e, t) {
            e ? this[Yt](e) : (void 0 !== this[rr] && "number" == typeof t && (this[rr] += t), this[nr].length ? this[zt]() : (this[ur] = !1, this[$t] && !this[jt] ? (this[jt] = !0, this[Ft](), this.emit("finish")) : this[Vt] && (this[Vt] = !1, this.emit("drain"))));
          }
          [zt]() {
            if (0 === this[nr].length) this[$t] && this[Xt](null, 0);else if (1 === this[nr].length) this[lr](this[nr].pop());else {
              let e = this[nr];
              this[nr] = [], Nt(this[Lt], e, this[rr], (e, t) => this[Xt](e, t));
            }
          }
          [Ft]() {
            if (this[Ut] && "number" == typeof this[Lt]) {
              let e = this[Lt];
              this[Lt] = void 0, $e.close(e, e => e ? this.emit("error", e) : this.emit("close"));
            }
          }
        },
        gr = class extends fr {
          [er]() {
            let e;
            if (this[dr] && "r+" === this[Gt]) try {
              e = $e.openSync(this[tr], this[Gt], this[Kt]);
            } catch (e) {
              if ("ENOENT" === e?.code) return this[Gt] = "w", this[er]();
              throw e;
            } else e = $e.openSync(this[tr], this[Gt], this[Kt]);
            this[Zt](null, e);
          }
          [Ft]() {
            if (this[Ut] && "number" == typeof this[Lt]) {
              let e = this[Lt];
              this[Lt] = void 0, $e.closeSync(e), this.emit("close");
            }
          }
          [lr](e) {
            let t = !0;
            try {
              this[Xt](null, $e.writeSync(this[Lt], e, 0, e.length, this[rr])), t = !1;
            } finally {
              if (t) try {
                this[Ft]();
              } catch {}
            }
          }
        },
        yr = new Map([["C", "cwd"], ["f", "file"], ["z", "gzip"], ["P", "preservePaths"], ["U", "unlink"], ["strip-components", "strip"], ["stripComponents", "strip"], ["keep-newer", "newer"], ["keepNewer", "newer"], ["keep-newer-files", "newer"], ["keepNewerFiles", "newer"], ["k", "keep"], ["keep-existing", "keep"], ["keepExisting", "keep"], ["m", "noMtime"], ["no-mtime", "noMtime"], ["p", "preserveOwner"], ["L", "follow"], ["h", "follow"], ["onentry", "onReadEntry"]]),
        wr = e => yr.get(e) || e,
        vr = (e = {}) => {
          if (!e) return {};
          let t = {};
          for (let [r, n] of Object.entries(e)) {
            t[wr(r)] = n;
          }
          return void 0 === t.chmod && !1 === t.noChmod && (t.chmod = !0), delete t.noChmod, t;
        },
        _r = (e, t, r, n, s) => Object.assign((o = [], i, a) => {
          Array.isArray(o) && (i = o, o = {}), "function" == typeof i && (a = i, i = void 0), i = i ? Array.from(i) : [];
          let c = vr(o);
          if (s?.(c, i), (e => !!e.sync && !!e.file)(c)) {
            if ("function" == typeof a) throw new TypeError("callback not supported for sync tar functions");
            return e(c, i);
          }
          if ((e => !e.sync && !!e.file)(c)) {
            let e = t(c, i);
            return a ? e.then(() => a(), a) : e;
          }
          if ((e => !!e.sync && !e.file)(c)) {
            if ("function" == typeof a) throw new TypeError("callback not supported for sync tar functions");
            return r(c, i);
          }
          if ((e => !e.sync && !e.file)(c)) {
            if ("function" == typeof a) throw new TypeError("callback only supported with file option");
            return n(c, i);
          }
          throw new Error("impossible options??");
        }, {
          syncFile: e,
          asyncFile: t,
          syncNoFile: r,
          asyncNoFile: n,
          validate: s
        }),
        br = Ke.constants || {
          ZLIB_VERNUM: 4736
        },
        Sr = Object.freeze(Object.assign(Object.create(null), {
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
        }, br)),
        kr = We.Buffer.concat,
        Ir = Object.getOwnPropertyDescriptor(We.Buffer, "concat"),
        xr = e => e,
        Er = !0 === Ir?.writable || void 0 !== Ir?.set ? e => {
          We.Buffer.concat = e ? xr : kr;
        } : e => {},
        Cr = Symbol("_superWrite"),
        Tr = class extends Error {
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
        Pr = Symbol("flushFlag"),
        Ar = class extends Dt {
          #A = !1;
          #J = !1;
          #R;
          #B;
          #M;
          #q;
          #O;
          get sawError() {
            return this.#A;
          }
          get handle() {
            return this.#q;
          }
          get flushFlag() {
            return this.#R;
          }
          constructor(e, t) {
            if (!e || "object" != typeof e) throw new TypeError("invalid options for ZlibBase constructor");
            if (super(e), this.#R = e.flush ?? 0, this.#B = e.finishFlush ?? 0, this.#M = e.fullFlushFlag ?? 0, "function" != typeof Ve[t]) throw new TypeError("Compression method not supported: " + t);
            try {
              this.#q = new Ve[t](e);
            } catch (e) {
              throw new Tr(e, this.constructor);
            }
            this.#O = e => {
              this.#A || (this.#A = !0, this.close(), this.emit("error", e));
            }, this.#q?.on("error", e => this.#O(new Tr(e))), this.once("end", () => this.close);
          }
          close() {
            this.#q && (this.#q.close(), this.#q = void 0, this.emit("close"));
          }
          reset() {
            if (!this.#A) return He(this.#q, "zlib binding closed"), this.#q.reset?.();
          }
          flush(e) {
            this.ended || ("number" != typeof e && (e = this.#M), this.write(Object.assign(We.Buffer.alloc(0), {
              [Pr]: e
            })));
          }
          end(e, t, r) {
            return "function" == typeof e && (r = e, t = void 0, e = void 0), "function" == typeof t && (r = t, t = void 0), e && (t ? this.write(e, t) : this.write(e)), this.flush(this.#B), this.#J = !0, super.end(r);
          }
          get ended() {
            return this.#J;
          }
          [Cr](e) {
            return super.write(e);
          }
          write(e, t, r) {
            if ("function" == typeof t && (r = t, t = "utf8"), "string" == typeof e && (e = We.Buffer.from(e, t)), this.#A) return;
            He(this.#q, "zlib binding closed");
            let n = this.#q._handle,
              s = n.close;
            n.close = () => {};
            let o,
              i,
              a = this.#q.close;
            this.#q.close = () => {}, Er(!0);
            try {
              let t = "number" == typeof e[Pr] ? e[Pr] : this.#R;
              o = this.#q._processChunk(e, t), Er(!1);
            } catch (e) {
              Er(!1), this.#O(new Tr(e, this.write));
            } finally {
              this.#q && (this.#q._handle = n, n.close = s, this.#q.close = a, this.#q.removeAllListeners("error"));
            }
            if (this.#q && this.#q.on("error", e => this.#O(new Tr(e, this.write))), o) if (Array.isArray(o) && o.length > 0) {
              let e = o[0];
              i = this[Cr](We.Buffer.from(e));
              for (let e = 1; e < o.length; e++) i = this[Cr](o[e]);
            } else i = this[Cr](We.Buffer.from(o));
            return r && r(), i;
          }
        },
        Jr = class extends Ar {
          #A;
          #J;
          constructor(e, t) {
            (e = e || {}).flush = e.flush || Sr.Z_NO_FLUSH, e.finishFlush = e.finishFlush || Sr.Z_FINISH, e.fullFlushFlag = Sr.Z_FULL_FLUSH, super(e, t), this.#A = e.level, this.#J = e.strategy;
          }
          params(e, t) {
            if (!this.sawError) {
              if (!this.handle) throw new Error("cannot switch params when binding is closed");
              if (!this.handle.params) throw new Error("not supported in this implementation");
              if (this.#A !== e || this.#J !== t) {
                this.flush(Sr.Z_SYNC_FLUSH), He(this.handle, "zlib binding closed");
                let r = this.handle.flush;
                this.handle.flush = (e, t) => {
                  "function" == typeof e && (t = e, e = this.flushFlag), this.flush(e), t?.();
                };
                try {
                  this.handle.params(e, t);
                } finally {
                  this.handle.flush = r;
                }
                this.handle && (this.#A = e, this.#J = t);
              }
            }
          }
        },
        Rr = class extends Jr {
          #A;
          constructor(e) {
            super(e, "Gzip"), this.#A = e && !!e.portable;
          }
          [Cr](e) {
            return this.#A ? (this.#A = !1, e[9] = 255, super[Cr](e)) : super[Cr](e);
          }
        },
        Br = class extends Jr {
          constructor(e) {
            super(e, "Unzip");
          }
        },
        Mr = class extends Ar {
          constructor(e, t) {
            (e = e || {}).flush = e.flush || Sr.BROTLI_OPERATION_PROCESS, e.finishFlush = e.finishFlush || Sr.BROTLI_OPERATION_FINISH, e.fullFlushFlag = Sr.BROTLI_OPERATION_FLUSH, super(e, t);
          }
        },
        qr = class extends Mr {
          constructor(e) {
            super(e, "BrotliCompress");
          }
        },
        Or = class extends Mr {
          constructor(e) {
            super(e, "BrotliDecompress");
          }
        },
        Dr = class extends Ar {
          constructor(e, t) {
            (e = e || {}).flush = e.flush || Sr.ZSTD_e_continue, e.finishFlush = e.finishFlush || Sr.ZSTD_e_end, e.fullFlushFlag = Sr.ZSTD_e_flush, super(e, t);
          }
        },
        Nr = class extends Dr {
          constructor(e) {
            super(e, "ZstdCompress");
          }
        },
        Ur = class extends Dr {
          constructor(e) {
            super(e, "ZstdDecompress");
          }
        },
        Fr = (e, t) => {
          t[0] = 128;
          for (var r = t.length; r > 1; r--) t[r - 1] = 255 & e, e = Math.floor(e / 256);
        },
        $r = (e, t) => {
          t[0] = 255;
          var r = !1;
          e *= -1;
          for (var n = t.length; n > 1; n--) {
            var s = 255 & e;
            e = Math.floor(e / 256), r ? t[n - 1] = Gr(s) : 0 === s ? t[n - 1] = 0 : (r = !0, t[n - 1] = zr(s));
          }
        },
        Lr = e => {
          for (var t = e.length, r = 0, n = !1, s = t - 1; s > -1; s--) {
            var o,
              i = Number(e[s]);
            n ? o = Gr(i) : 0 === i ? o = i : (n = !0, o = zr(i)), 0 !== o && (r -= o * Math.pow(256, t - s - 1));
          }
          return r;
        },
        jr = e => {
          for (var t = e.length, r = 0, n = t - 1; n > -1; n--) {
            var s = Number(e[n]);
            0 !== s && (r += s * Math.pow(256, t - n - 1));
          }
          return r;
        },
        Gr = e => 255 & (255 ^ e),
        zr = e => 1 + (255 ^ e) & 255;