var kfe = n.t(_fe, 2);
  const ufe = require("node:assert"),
    gfe = require("node:crypto"),
    Efe = require("node:fs/promises");
  var vfe = Object.defineProperty,
    yfe = "object" == typeof process && process ? process : {
      stdout: null,
      stderr: null
    },
    Sfe = e => !!e && "object" == typeof e && (e instanceof rOe || e instanceof lfe || Rfe(e) || Ife(e)),
    Rfe = e => !!e && "object" == typeof e && e instanceof mfe.EventEmitter && "function" == typeof e.pipe && e.pipe !== lfe.Writable.prototype.pipe,
    Ife = e => !!e && "object" == typeof e && e instanceof mfe.EventEmitter && "function" == typeof e.write && "function" == typeof e.end,
    Nfe = Symbol("EOF"),
    ffe = Symbol("maybeEmitEnd"),
    Ofe = Symbol("emittedEnd"),
    hfe = Symbol("emittingEnd"),
    Afe = Symbol("emittedError"),
    Mfe = Symbol("closed"),
    Cfe = Symbol("read"),
    bfe = Symbol("flush"),
    Ufe = Symbol("flushChunk"),
    Pfe = Symbol("encoding"),
    Dfe = Symbol("decoder"),
    Lfe = Symbol("flowing"),
    Gfe = Symbol("paused"),
    wfe = Symbol("resume"),
    Ffe = Symbol("buffer"),
    Bfe = Symbol("pipes"),
    qfe = Symbol("bufferLength"),
    xfe = Symbol("bufferPush"),
    Vfe = Symbol("bufferShift"),
    Kfe = Symbol("objectMode"),
    Yfe = Symbol("destroyed"),
    jfe = Symbol("error"),
    Wfe = Symbol("emitData"),
    Hfe = Symbol("emitEnd"),
    Jfe = Symbol("emitEnd2"),
    zfe = Symbol("async"),
    Xfe = Symbol("abort"),
    $fe = Symbol("aborted"),
    Qfe = Symbol("signal"),
    Zfe = Symbol("dataListeners"),
    eOe = Symbol("discarded"),
    aOe = e => Promise.resolve().then(e),
    nOe = e => e(),
    sOe = class {
      src;
      dest;
      opts;
      ondrain;
      constructor(e, a, n) {
        this.src = e, this.dest = a, this.opts = n, this.ondrain = () => e[wfe](), this.dest.on("drain", this.ondrain);
      }
      unpipe() {
        this.dest.removeListener("drain", this.ondrain);
      }
      proxyErrors(e) {}
      end() {
        this.unpipe(), this.opts.end && this.dest.end();
      }
    },
    oOe = class extends sOe {
      unpipe() {
        this.src.removeListener("error", this.proxyErrors), super.unpipe();
      }
      constructor(e, a, n) {
        super(e, a, n), this.proxyErrors = e => this.dest.emit("error", e), e.on("error", this.proxyErrors);
      }
    },
    rOe = class extends mfe.EventEmitter {
      [Lfe] = !1;
      [Gfe] = !1;
      [Bfe] = [];
      [Ffe] = [];
      [Kfe];
      [Pfe];
      [zfe];
      [Dfe];
      [Nfe] = !1;
      [Ofe] = !1;
      [hfe] = !1;
      [Mfe] = !1;
      [Afe] = null;
      [qfe] = 0;
      [Yfe] = !1;
      [Qfe];
      [$fe] = !1;
      [Zfe] = 0;
      [eOe] = !1;
      writable = !0;
      readable = !0;
      constructor(...e) {
        let a = e[0] || {};
        if (super(), a.objectMode && "string" == typeof a.encoding) throw new TypeError("Encoding and objectMode may not be used together");
        a.objectMode ? (this[Kfe] = !0, this[Pfe] = null) : (e => !e.objectMode && !!e.encoding && "buffer" !== e.encoding)(a) ? (this[Pfe] = a.encoding, this[Kfe] = !1) : (this[Kfe] = !1, this[Pfe] = null), this[zfe] = !!a.async, this[Dfe] = this[Pfe] ? new dfe.StringDecoder(this[Pfe]) : null, a && !0 === a.debugExposeBuffer && Object.defineProperty(this, "buffer", {
          get: () => this[Ffe]
        }), a && !0 === a.debugExposePipes && Object.defineProperty(this, "pipes", {
          get: () => this[Bfe]
        });
        let {
          signal: n
        } = a;
        n && (this[Qfe] = n, n.aborted ? this[Xfe]() : n.addEventListener("abort", () => this[Xfe]()));
      }
      get bufferLength() {
        return this[qfe];
      }
      get encoding() {
        return this[Pfe];
      }
      set encoding(e) {
        throw new Error("Encoding must be set at instantiation time");
      }
      setEncoding(e) {
        throw new Error("Encoding must be set at instantiation time");
      }
      get objectMode() {
        return this[Kfe];
      }
      set objectMode(e) {
        throw new Error("objectMode must be set at instantiation time");
      }
      get async() {
        return this[zfe];
      }
      set async(e) {
        this[zfe] = this[zfe] || !!e;
      }
      [Xfe]() {
        this[$fe] = !0, this.emit("abort", this[Qfe]?.reason), this.destroy(this[Qfe]?.reason);
      }
      get aborted() {
        return this[$fe];
      }
      set aborted(e) {}
      write(e, a, n) {
        if (this[$fe]) return !1;
        if (this[Nfe]) throw new Error("write after end");
        if (this[Yfe]) return this.emit("error", Object.assign(new Error("Cannot call write after a stream was destroyed"), {
          code: "ERR_STREAM_DESTROYED"
        })), !0;
        "function" == typeof a && (n = a, a = "utf8"), a || (a = "utf8");
        let s = this[zfe] ? aOe : nOe;
        if (!this[Kfe] && !Buffer.isBuffer(e)) if (o = e, !Buffer.isBuffer(o) && ArrayBuffer.isView(o)) e = Buffer.from(e.buffer, e.byteOffset, e.byteLength);else if ((e => e instanceof ArrayBuffer || !!e && "object" == typeof e && e.constructor && "ArrayBuffer" === e.constructor.name && e.byteLength >= 0)(e)) e = Buffer.from(e);else if ("string" != typeof e) throw new Error("Non-contiguous data written to non-objectMode stream");
        var o;
        return this[Kfe] ? (this[Lfe] && 0 !== this[qfe] && this[bfe](!0), this[Lfe] ? this.emit("data", e) : this[xfe](e), 0 !== this[qfe] && this.emit("readable"), n && s(n), this[Lfe]) : e.length ? ("string" == typeof e && !(a === this[Pfe] && !this[Dfe]?.lastNeed) && (e = Buffer.from(e, a)), Buffer.isBuffer(e) && this[Pfe] && (e = this[Dfe].write(e)), this[Lfe] && 0 !== this[qfe] && this[bfe](!0), this[Lfe] ? this.emit("data", e) : this[xfe](e), 0 !== this[qfe] && this.emit("readable"), n && s(n), this[Lfe]) : (0 !== this[qfe] && this.emit("readable"), n && s(n), this[Lfe]);
      }
      read(e) {
        if (this[Yfe]) return null;
        if (this[eOe] = !1, 0 === this[qfe] || 0 === e || e && e > this[qfe]) return this[ffe](), null;
        this[Kfe] && (e = null), this[Ffe].length > 1 && !this[Kfe] && (this[Ffe] = [this[Pfe] ? this[Ffe].join("") : Buffer.concat(this[Ffe], this[qfe])]);
        let a = this[Cfe](e || null, this[Ffe][0]);
        return this[ffe](), a;
      }
      [Cfe](e, a) {
        if (this[Kfe]) this[Vfe]();else {
          let n = a;
          e === n.length || null === e ? this[Vfe]() : "string" == typeof n ? (this[Ffe][0] = n.slice(e), a = n.slice(0, e), this[qfe] -= e) : (this[Ffe][0] = n.subarray(e), a = n.subarray(0, e), this[qfe] -= e);
        }
        return this.emit("data", a), !this[Ffe].length && !this[Nfe] && this.emit("drain"), a;
      }
      end(e, a, n) {
        return "function" == typeof e && (n = e, e = void 0), "function" == typeof a && (n = a, a = "utf8"), void 0 !== e && this.write(e, a), n && this.once("end", n), this[Nfe] = !0, this.writable = !1, (this[Lfe] || !this[Gfe]) && this[ffe](), this;
      }
      [wfe]() {
        this[Yfe] || (!this[Zfe] && !this[Bfe].length && (this[eOe] = !0), this[Gfe] = !1, this[Lfe] = !0, this.emit("resume"), this[Ffe].length ? this[bfe]() : this[Nfe] ? this[ffe]() : this.emit("drain"));
      }
      resume() {
        return this[wfe]();
      }
      pause() {
        this[Lfe] = !1, this[Gfe] = !0, this[eOe] = !1;
      }
      get destroyed() {
        return this[Yfe];
      }
      get flowing() {
        return this[Lfe];
      }
      get paused() {
        return this[Gfe];
      }
      [xfe](e) {
        this[Kfe] ? this[qfe] += 1 : this[qfe] += e.length, this[Ffe].push(e);
      }
      [Vfe]() {
        return this[Kfe] ? this[qfe] -= 1 : this[qfe] -= this[Ffe][0].length, this[Ffe].shift();
      }
      [bfe](e = !1) {
        do {} while (this[Ufe](this[Vfe]()) && this[Ffe].length);
        !e && !this[Ffe].length && !this[Nfe] && this.emit("drain");
      }
      [Ufe](e) {
        return this.emit("data", e), this[Lfe];
      }
      pipe(e, a) {
        if (this[Yfe]) return e;
        this[eOe] = !1;
        let n = this[Ofe];
        return a = a || {}, e === yfe.stdout || e === yfe.stderr ? a.end = !1 : a.end = !1 !== a.end, a.proxyErrors = !!a.proxyErrors, n ? a.end && e.end() : (this[Bfe].push(a.proxyErrors ? new oOe(this, e, a) : new sOe(this, e, a)), this[zfe] ? aOe(() => this[wfe]()) : this[wfe]()), e;
      }
      unpipe(e) {
        let a = this[Bfe].find(a => a.dest === e);
        a && (1 === this[Bfe].length ? (this[Lfe] && 0 === this[Zfe] && (this[Lfe] = !1), this[Bfe] = []) : this[Bfe].splice(this[Bfe].indexOf(a), 1), a.unpipe());
      }
      addListener(e, a) {
        return this.on(e, a);
      }
      on(e, a) {
        let n = super.on(e, a);
        if ("data" === e) this[eOe] = !1, this[Zfe]++, !this[Bfe].length && !this[Lfe] && this[wfe]();else if ("readable" === e && 0 !== this[qfe]) super.emit("readable");else if ("end" !== (s = e) && "finish" !== s && "prefinish" !== s || !this[Ofe]) {
          if ("error" === e && this[Afe]) {
            let e = a;
            this[zfe] ? aOe(() => e.call(this, this[Afe])) : e.call(this, this[Afe]);
          }
        } else super.emit(e), this.removeAllListeners(e);
        var s;
        return n;
      }
      removeListener(e, a) {
        return this.off(e, a);
      }
      off(e, a) {
        let n = super.off(e, a);
        return "data" === e && (this[Zfe] = this.listeners("data").length, 0 === this[Zfe] && !this[eOe] && !this[Bfe].length && (this[Lfe] = !1)), n;
      }
      removeAllListeners(e) {
        let a = super.removeAllListeners(e);
        return ("data" === e || void 0 === e) && (this[Zfe] = 0, !this[eOe] && !this[Bfe].length && (this[Lfe] = !1)), a;
      }
      get emittedEnd() {
        return this[Ofe];
      }
      [ffe]() {
        !this[hfe] && !this[Ofe] && !this[Yfe] && 0 === this[Ffe].length && this[Nfe] && (this[hfe] = !0, this.emit("end"), this.emit("prefinish"), this.emit("finish"), this[Mfe] && this.emit("close"), this[hfe] = !1);
      }
      emit(e, ...a) {
        let n = a[0];
        if ("error" !== e && "close" !== e && e !== Yfe && this[Yfe]) return !1;
        if ("data" === e) return !(!this[Kfe] && !n) && (this[zfe] ? (aOe(() => this[Wfe](n)), !0) : this[Wfe](n));
        if ("end" === e) return this[Hfe]();
        if ("close" === e) {
          if (this[Mfe] = !0, !this[Ofe] && !this[Yfe]) return !1;
          let e = super.emit("close");
          return this.removeAllListeners("close"), e;
        }
        if ("error" === e) {
          this[Afe] = n, super.emit(jfe, n);
          let e = !(this[Qfe] && !this.listeners("error").length) && super.emit("error", n);
          return this[ffe](), e;
        }
        if ("resume" === e) {
          let e = super.emit("resume");
          return this[ffe](), e;
        }
        if ("finish" === e || "prefinish" === e) {
          let a = super.emit(e);
          return this.removeAllListeners(e), a;
        }
        let s = super.emit(e, ...a);
        return this[ffe](), s;
      }
      [Wfe](e) {
        for (let a of this[Bfe]) !1 === a.dest.write(e) && this.pause();
        let a = !this[eOe] && super.emit("data", e);
        return this[ffe](), a;
      }
      [Hfe]() {
        return !this[Ofe] && (this[Ofe] = !0, this.readable = !1, this[zfe] ? (aOe(() => this[Jfe]()), !0) : this[Jfe]());
      }
      [Jfe]() {
        if (this[Dfe]) {
          let e = this[Dfe].end();
          if (e) {
            for (let a of this[Bfe]) a.dest.write(e);
            this[eOe] || super.emit("data", e);
          }
        }
        for (let e of this[Bfe]) e.end();
        let e = super.emit("end");
        return this.removeAllListeners("end"), e;
      }
      async collect() {
        let e = Object.assign([], {
          dataLength: 0
        });
        this[Kfe] || (e.dataLength = 0);
        let a = this.promise();
        return this.on("data", a => {
          e.push(a), this[Kfe] || (e.dataLength += a.length);
        }), await a, e;
      }
      async concat() {
        if (this[Kfe]) throw new Error("cannot concat in objectMode");
        let e = await this.collect();
        return this[Pfe] ? e.join("") : Buffer.concat(e, e.dataLength);
      }
      async promise() {
        return new Promise((e, a) => {
          this.on(Yfe, () => a(new Error("stream destroyed"))), this.on("error", e => a(e)), this.on("end", () => e());
        });
      }
      [Symbol.asyncIterator]() {
        this[eOe] = !1;
        let e = !1,
          a = async () => (this.pause(), e = !0, {
            value: void 0,
            done: !0
          });
        return {
          next: () => {
            if (e) return a();
            let n = this.read();
            if (null !== n) return Promise.resolve({
              done: !1,
              value: n
            });
            if (this[Nfe]) return a();
            let s,
              o,
              r = e => {
                this.off("data", t), this.off("end", i), this.off(Yfe, m), a(), o(e);
              },
              t = e => {
                this.off("error", r), this.off("end", i), this.off(Yfe, m), this.pause(), s({
                  value: e,
                  done: !!this[Nfe]
                });
              },
              i = () => {
                this.off("error", r), this.off("data", t), this.off(Yfe, m), a(), s({
                  done: !0,
                  value: void 0
                });
              },
              m = () => r(new Error("stream destroyed"));
            return new Promise((e, a) => {
              o = a, s = e, this.once(Yfe, m), this.once("error", r), this.once("end", i), this.once("data", t);
            });
          },
          throw: a,
          return: a,
          [Symbol.asyncIterator]() {
            return this;
          },
          [Symbol.asyncDispose]: async () => {}
        };
      }
      [Symbol.iterator]() {
        this[eOe] = !1;
        let e = !1,
          a = () => (this.pause(), this.off(jfe, a), this.off(Yfe, a), this.off("end", a), e = !0, {
            done: !0,
            value: void 0
          });
        return this.once("end", a), this.once(jfe, a), this.once(Yfe, a), {
          next: () => {
            if (e) return a();
            let n = this.read();
            return null === n ? a() : {
              done: !1,
              value: n
            };
          },
          throw: a,
          return: a,
          [Symbol.iterator]() {
            return this;
          },
          [Symbol.dispose]: () => {}
        };
      }
      destroy(e) {
        if (this[Yfe]) return e ? this.emit("error", e) : this.emit(Yfe), this;
        this[Yfe] = !0, this[eOe] = !0, this[Ffe].length = 0, this[qfe] = 0;
        return "function" == typeof this.close && !this[Mfe] && this.close(), e ? this.emit("error", e) : this.emit(Yfe), this;
      }
      static get isStream() {
        return Sfe;
      }
    },
    tOe = ife.writev,
    iOe = Symbol("_autoClose"),
    mOe = Symbol("_close"),
    lOe = Symbol("_ended"),
    dOe = Symbol("_fd"),
    cOe = Symbol("_finished"),
    TOe = Symbol("_flags"),
    pOe = Symbol("_flush"),
    _Oe = Symbol("_handleChunk"),
    kOe = Symbol("_makeBuf"),
    uOe = Symbol("_mode"),
    gOe = Symbol("_needDrain"),
    EOe = Symbol("_onerror"),
    vOe = Symbol("_onopen"),
    yOe = Symbol("_onread"),
    SOe = Symbol("_onwrite"),
    ROe = Symbol("_open"),
    IOe = Symbol("_path"),
    NOe = Symbol("_pos"),
    fOe = Symbol("_queue"),
    OOe = Symbol("_read"),
    hOe = Symbol("_readSize"),
    AOe = Symbol("_reading"),
    MOe = Symbol("_remain"),
    COe = Symbol("_size"),
    bOe = Symbol("_write"),
    UOe = Symbol("_writing"),
    POe = Symbol("_defaultFlag"),
    DOe = Symbol("_errored"),
    LOe = class extends rOe {
      [DOe] = !1;
      [dOe];
      [IOe];
      [hOe];
      [AOe] = !1;
      [COe];
      [MOe];
      [iOe];
      constructor(e, a) {
        if (super(a = a || {}), this.readable = !0, this.writable = !1, "string" != typeof e) throw new TypeError("path must be a string");
        this[DOe] = !1, this[dOe] = "number" == typeof a.fd ? a.fd : void 0, this[IOe] = e, this[hOe] = a.readSize || 16777216, this[AOe] = !1, this[COe] = "number" == typeof a.size ? a.size : 1 / 0, this[MOe] = this[COe], this[iOe] = "boolean" != typeof a.autoClose || a.autoClose, "number" == typeof this[dOe] ? this[OOe]() : this[ROe]();
      }
      get fd() {
        return this[dOe];
      }
      get path() {
        return this[IOe];
      }
      write() {
        throw new TypeError("this is a readable stream");
      }
      end() {
        throw new TypeError("this is a readable stream");
      }
      [ROe]() {
        ife.open(this[IOe], "r", (e, a) => this[vOe](e, a));
      }
      [vOe](e, a) {
        e ? this[EOe](e) : (this[dOe] = a, this.emit("open", a), this[OOe]());
      }
      [kOe]() {
        return Buffer.allocUnsafe(Math.min(this[hOe], this[MOe]));
      }
      [OOe]() {
        if (!this[AOe]) {
          this[AOe] = !0;
          let e = this[kOe]();
          if (0 === e.length) return process.nextTick(() => this[yOe](null, 0, e));
          ife.read(this[dOe], e, 0, e.length, null, (e, a, n) => this[yOe](e, a, n));
        }
      }
      [yOe](e, a, n) {
        this[AOe] = !1, e ? this[EOe](e) : this[_Oe](a, n) && this[OOe]();
      }
      [mOe]() {
        if (this[iOe] && "number" == typeof this[dOe]) {
          let e = this[dOe];
          this[dOe] = void 0, ife.close(e, e => e ? this.emit("error", e) : this.emit("close"));
        }
      }
      [EOe](e) {
        this[AOe] = !0, this[mOe](), this.emit("error", e);
      }
      [_Oe](e, a) {
        let n = !1;
        return this[MOe] -= e, e > 0 && (n = super.write(e < a.length ? a.subarray(0, e) : a)), (0 === e || this[MOe] <= 0) && (n = !1, this[mOe](), super.end()), n;
      }
      emit(e, ...a) {
        switch (e) {
          case "prefinish":
          case "finish":
            return !1;
          case "drain":
            return "number" == typeof this[dOe] && this[OOe](), !1;
          case "error":
            return !this[DOe] && (this[DOe] = !0, super.emit(e, ...a));
          default:
            return super.emit(e, ...a);
        }
      }
    },
    GOe = class extends LOe {
      [ROe]() {
        let e = !0;
        try {
          this[vOe](null, ife.openSync(this[IOe], "r")), e = !1;
        } finally {
          e && this[mOe]();
        }
      }
      [OOe]() {
        let e = !0;
        try {
          if (!this[AOe]) {
            for (this[AOe] = !0;;) {
              let e = this[kOe](),
                a = 0 === e.length ? 0 : ife.readSync(this[dOe], e, 0, e.length, null);
              if (!this[_Oe](a, e)) break;
            }
            this[AOe] = !1;
          }
          e = !1;
        } finally {
          e && this[mOe]();
        }
      }
      [mOe]() {
        if (this[iOe] && "number" == typeof this[dOe]) {
          let e = this[dOe];
          this[dOe] = void 0, ife.closeSync(e), this.emit("close");
        }
      }
    },
    wOe = class extends tfe {
      readable = !1;
      writable = !0;
      [DOe] = !1;
      [UOe] = !1;
      [lOe] = !1;
      [fOe] = [];
      [gOe] = !1;
      [IOe];
      [uOe];
      [iOe];
      [dOe];
      [POe];
      [TOe];
      [cOe] = !1;
      [NOe];
      constructor(e, a) {
        super(a = a || {}), this[IOe] = e, this[dOe] = "number" == typeof a.fd ? a.fd : void 0, this[uOe] = void 0 === a.mode ? 438 : a.mode, this[NOe] = "number" == typeof a.start ? a.start : void 0, this[iOe] = "boolean" != typeof a.autoClose || a.autoClose;
        let n = void 0 !== this[NOe] ? "r+" : "w";
        this[POe] = void 0 === a.flags, this[TOe] = void 0 === a.flags ? n : a.flags, void 0 === this[dOe] && this[ROe]();
      }
      emit(e, ...a) {
        if ("error" === e) {
          if (this[DOe]) return !1;
          this[DOe] = !0;
        }
        return super.emit(e, ...a);
      }
      get fd() {
        return this[dOe];
      }
      get path() {
        return this[IOe];
      }
      [EOe](e) {
        this[mOe](), this[UOe] = !0, this.emit("error", e);
      }
      [ROe]() {
        ife.open(this[IOe], this[TOe], this[uOe], (e, a) => this[vOe](e, a));
      }
      [vOe](e, a) {
        this[POe] && "r+" === this[TOe] && e && "ENOENT" === e.code ? (this[TOe] = "w", this[ROe]()) : e ? this[EOe](e) : (this[dOe] = a, this.emit("open", a), this[UOe] || this[pOe]());
      }
      end(e, a) {
        return e && this.write(e, a), this[lOe] = !0, !this[UOe] && !this[fOe].length && "number" == typeof this[dOe] && this[SOe](null, 0), this;
      }
      write(e, a) {
        return "string" == typeof e && (e = Buffer.from(e, a)), this[lOe] ? (this.emit("error", new Error("write() after end()")), !1) : void 0 === this[dOe] || this[UOe] || this[fOe].length ? (this[fOe].push(e), this[gOe] = !0, !1) : (this[UOe] = !0, this[bOe](e), !0);
      }
      [bOe](e) {
        ife.write(this[dOe], e, 0, e.length, this[NOe], (e, a) => this[SOe](e, a));
      }
      [SOe](e, a) {
        e ? this[EOe](e) : (void 0 !== this[NOe] && "number" == typeof a && (this[NOe] += a), this[fOe].length ? this[pOe]() : (this[UOe] = !1, this[lOe] && !this[cOe] ? (this[cOe] = !0, this[mOe](), this.emit("finish")) : this[gOe] && (this[gOe] = !1, this.emit("drain"))));
      }
      [pOe]() {
        if (0 === this[fOe].length) this[lOe] && this[SOe](null, 0);else if (1 === this[fOe].length) this[bOe](this[fOe].pop());else {
          let e = this[fOe];
          this[fOe] = [], tOe(this[dOe], e, this[NOe], (e, a) => this[SOe](e, a));
        }
      }
      [mOe]() {
        if (this[iOe] && "number" == typeof this[dOe]) {
          let e = this[dOe];
          this[dOe] = void 0, ife.close(e, e => e ? this.emit("error", e) : this.emit("close"));
        }
      }
    },
    FOe = class extends wOe {
      [ROe]() {
        let e;
        if (this[POe] && "r+" === this[TOe]) try {
          e = ife.openSync(this[IOe], this[TOe], this[uOe]);
        } catch (e) {
          if ("ENOENT" === e?.code) return this[TOe] = "w", this[ROe]();
          throw e;
        } else e = ife.openSync(this[IOe], this[TOe], this[uOe]);
        this[vOe](null, e);
      }
      [mOe]() {
        if (this[iOe] && "number" == typeof this[dOe]) {
          let e = this[dOe];
          this[dOe] = void 0, ife.closeSync(e), this.emit("close");
        }
      }
      [bOe](e) {
        let a = !0;
        try {
          this[SOe](null, ife.writeSync(this[dOe], e, 0, e.length, this[NOe])), a = !1;
        } finally {
          if (a) try {
            this[mOe]();
          } catch {}
        }
      }
    },
    BOe = new Map([["C", "cwd"], ["f", "file"], ["z", "gzip"], ["P", "preservePaths"], ["U", "unlink"], ["strip-components", "strip"], ["stripComponents", "strip"], ["keep-newer", "newer"], ["keepNewer", "newer"], ["keep-newer-files", "newer"], ["keepNewerFiles", "newer"], ["k", "keep"], ["keep-existing", "keep"], ["keepExisting", "keep"], ["m", "noMtime"], ["no-mtime", "noMtime"], ["p", "preserveOwner"], ["L", "follow"], ["h", "follow"], ["onentry", "onReadEntry"]]),
    qOe = e => BOe.get(e) || e,
    xOe = (e = {}) => {
      if (!e) return {};
      let a = {};
      for (let [n, s] of Object.entries(e)) {
        a[qOe(n)] = s;
      }
      return void 0 === a.chmod && !1 === a.noChmod && (a.chmod = !0), delete a.noChmod, a;
    },
    VOe = (e, a, n, s, o) => Object.assign((r = [], t, i) => {
      Array.isArray(r) && (t = r, r = {}), "function" == typeof t && (i = t, t = void 0), t = t ? Array.from(t) : [];
      let m = xOe(r);
      if (o?.(m, t), (e => !!e.sync && !!e.file)(m)) {
        if ("function" == typeof i) throw new TypeError("callback not supported for sync tar functions");
        return e(m, t);
      }
      if ((e => !e.sync && !!e.file)(m)) {
        let e = a(m, t);
        return i ? e.then(() => i(), i) : e;
      }
      if ((e => !!e.sync && !e.file)(m)) {
        if ("function" == typeof i) throw new TypeError("callback not supported for sync tar functions");
        return n(m, t);
      }
      if ((e => !e.sync && !e.file)(m)) {
        if ("function" == typeof i) throw new TypeError("callback only supported with file option");
        return s(m, t);
      }
      throw new Error("impossible options??");
    }, {
      syncFile: e,
      asyncFile: a,
      syncNoFile: n,
      asyncNoFile: s,
      validate: o
    }),
    KOe = _fe.constants || {
      ZLIB_VERNUM: 4736
    },
    YOe = Object.freeze(Object.assign(Object.create(null), {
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
    }, KOe)),
    jOe = pfe.Buffer.concat,
    WOe = Object.getOwnPropertyDescriptor(pfe.Buffer, "concat"),
    HOe = e => e,
    JOe = !0 === WOe?.writable || void 0 !== WOe?.set ? e => {
      pfe.Buffer.concat = e ? HOe : jOe;
    } : e => {},
    zOe = Symbol("_superWrite"),
    XOe = class extends Error {
      code;
      errno;
      constructor(e, a) {
        super("zlib: " + e.message, {
          cause: e
        }), this.code = e.code, this.errno = e.errno, this.code || (this.code = "ZLIB_ERROR"), this.message = "zlib: " + e.message, Error.captureStackTrace(this, a ?? this.constructor);
      }
      get name() {
        return "ZlibError";
      }
    },
    $Oe = Symbol("flushFlag"),
    QOe = class extends rOe {
      #e = !1;
      #a = !1;
      #n;
      #s;
      #o;
      #r;
      #t;
      get sawError() {
        return this.#e;
      }
      get handle() {
        return this.#r;
      }
      get flushFlag() {
        return this.#n;
      }
      constructor(e, a) {
        if (!e || "object" != typeof e) throw new TypeError("invalid options for ZlibBase constructor");
        if (super(e), this.#n = e.flush ?? 0, this.#s = e.finishFlush ?? 0, this.#o = e.fullFlushFlag ?? 0, "function" != typeof kfe[a]) throw new TypeError("Compression method not supported: " + a);
        try {
          this.#r = new kfe[a](e);
        } catch (e) {
          throw new XOe(e, this.constructor);
        }
        this.#t = e => {
          this.#e || (this.#e = !0, this.close(), this.emit("error", e));
        }, this.#r?.on("error", e => this.#t(new XOe(e))), this.once("end", () => this.close);
      }
      close() {
        this.#r && (this.#r.close(), this.#r = void 0, this.emit("close"));
      }
      reset() {
        if (!this.#e) return Tfe(this.#r, "zlib binding closed"), this.#r.reset?.();
      }
      flush(e) {
        this.ended || ("number" != typeof e && (e = this.#o), this.write(Object.assign(pfe.Buffer.alloc(0), {
          [$Oe]: e
        })));
      }
      end(e, a, n) {
        return "function" == typeof e && (n = e, a = void 0, e = void 0), "function" == typeof a && (n = a, a = void 0), e && (a ? this.write(e, a) : this.write(e)), this.flush(this.#s), this.#a = !0, super.end(n);
      }
      get ended() {
        return this.#a;
      }
      [zOe](e) {
        return super.write(e);
      }
      write(e, a, n) {
        if ("function" == typeof a && (n = a, a = "utf8"), "string" == typeof e && (e = pfe.Buffer.from(e, a)), this.#e) return;
        Tfe(this.#r, "zlib binding closed");
        let s = this.#r._handle,
          o = s.close;
        s.close = () => {};
        let r,
          t,
          i = this.#r.close;
        this.#r.close = () => {}, JOe(!0);
        try {
          let a = "number" == typeof e[$Oe] ? e[$Oe] : this.#n;
          r = this.#r._processChunk(e, a), JOe(!1);
        } catch (e) {
          JOe(!1), this.#t(new XOe(e, this.write));
        } finally {
          this.#r && (this.#r._handle = s, s.close = o, this.#r.close = i, this.#r.removeAllListeners("error"));
        }
        if (this.#r && this.#r.on("error", e => this.#t(new XOe(e, this.write))), r) if (Array.isArray(r) && r.length > 0) {
          let e = r[0];
          t = this[zOe](pfe.Buffer.from(e));
          for (let e = 1; e < r.length; e++) t = this[zOe](r[e]);
        } else t = this[zOe](pfe.Buffer.from(r));
        return n && n(), t;
      }
    },
    ZOe = class extends QOe {
      #e;
      #a;
      constructor(e, a) {
        (e = e || {}).flush = e.flush || YOe.Z_NO_FLUSH, e.finishFlush = e.finishFlush || YOe.Z_FINISH, e.fullFlushFlag = YOe.Z_FULL_FLUSH, super(e, a), this.#e = e.level, this.#a = e.strategy;
      }
      params(e, a) {
        if (!this.sawError) {
          if (!this.handle) throw new Error("cannot switch params when binding is closed");
          if (!this.handle.params) throw new Error("not supported in this implementation");
          if (this.#e !== e || this.#a !== a) {
            this.flush(YOe.Z_SYNC_FLUSH), Tfe(this.handle, "zlib binding closed");
            let n = this.handle.flush;
            this.handle.flush = (e, a) => {
              "function" == typeof e && (a = e, e = this.flushFlag), this.flush(e), a?.();
            };
            try {
              this.handle.params(e, a);
            } finally {
              this.handle.flush = n;
            }
            this.handle && (this.#e = e, this.#a = a);
          }
        }
      }
    },
    ehe = class extends ZOe {
      #e;
      constructor(e) {
        super(e, "Gzip"), this.#e = e && !!e.portable;
      }
      [zOe](e) {
        return this.#e ? (this.#e = !1, e[9] = 255, super[zOe](e)) : super[zOe](e);
      }
    },
    ahe = class extends ZOe {
      constructor(e) {
        super(e, "Unzip");
      }
    },
    nhe = class extends QOe {
      constructor(e, a) {
        (e = e || {}).flush = e.flush || YOe.BROTLI_OPERATION_PROCESS, e.finishFlush = e.finishFlush || YOe.BROTLI_OPERATION_FINISH, e.fullFlushFlag = YOe.BROTLI_OPERATION_FLUSH, super(e, a);
      }
    },
    she = class extends nhe {
      constructor(e) {
        super(e, "BrotliCompress");
      }
    },
    ohe = class extends nhe {
      constructor(e) {
        super(e, "BrotliDecompress");
      }
    },
    rhe = class extends QOe {
      constructor(e, a) {
        (e = e || {}).flush = e.flush || YOe.ZSTD_e_continue, e.finishFlush = e.finishFlush || YOe.ZSTD_e_end, e.fullFlushFlag = YOe.ZSTD_e_flush, super(e, a);
      }
    },
    the = class extends rhe {
      constructor(e) {
        super(e, "ZstdCompress");
      }
    },
    ihe = class extends rhe {
      constructor(e) {
        super(e, "ZstdDecompress");
      }
    },
    mhe = (e, a) => {
      a[0] = 128;
      for (var n = a.length; n > 1; n--) a[n - 1] = 255 & e, e = Math.floor(e / 256);
    },
    lhe = (e, a) => {
      a[0] = 255;
      var n = !1;
      e *= -1;
      for (var s = a.length; s > 1; s--) {
        var o = 255 & e;
        e = Math.floor(e / 256), n ? a[s - 1] = The(o) : 0 === o ? a[s - 1] = 0 : (n = !0, a[s - 1] = phe(o));
      }
    },
    dhe = e => {
      for (var a = e.length, n = 0, s = !1, o = a - 1; o > -1; o--) {
        var r,
          t = Number(e[o]);
        s ? r = The(t) : 0 === t ? r = t : (s = !0, r = phe(t)), 0 !== r && (n -= r * Math.pow(256, a - o - 1));
      }
      return n;
    },
    che = e => {
      for (var a = e.length, n = 0, s = a - 1; s > -1; s--) {
        var o = Number(e[s]);
        0 !== o && (n += o * Math.pow(256, a - s - 1));
      }
      return n;
    },
    The = e => 255 & (255 ^ e),
    phe = e => 1 + (255 ^ e) & 255;
  ((e, a) => {
    for (var n in a) vfe(e, n, {
      get: a[n],
      enumerable: !0
    });
  })({}, {
    code: () => Ehe,
    isCode: () => _he,
    isName: () => khe,
    name: () => ghe,
    normalFsTypes: () => uhe
  });