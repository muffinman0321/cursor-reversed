var RB = y((bIe, kB) => {
  var {
      EventEmitter: yee
    } = require("events"),
    Wy = new Error("Stream was destroyed"),
    LE = new Error("Premature close"),
    gB = aB(),
    yB = dB(),
    It = (1 << 27) - 1,
    ec = 1,
    NE = 2,
    Ya = 4,
    Sf = 8,
    bB = It ^ ec,
    bee = It ^ NE,
    Tf = 16,
    Ef = 32,
    yl = 64,
    Ps = 128,
    Pf = 256,
    FE = 512,
    Qa = 1024,
    TE = 2048,
    BE = 4096,
    UE = 8192,
    Xn = 16384,
    hl = 32768,
    jy = 65536,
    vB = Pf | FE,
    vee = Tf | jy,
    Iee = yl | Tf,
    wee = BE | Ps,
    Aee = It ^ Tf,
    _ee = It ^ yl,
    See = It ^ (yl | jy),
    Eee = It ^ jy,
    Pee = It ^ Pf,
    Cee = It ^ (Ps | UE),
    xee = It ^ Qa,
    fB = It ^ vB,
    IB = It ^ hl,
    Dee = It ^ Ef,
    Cs = 1 << 17,
    Hl = 2 << 17,
    $f = 4 << 17,
    Za = 8 << 17,
    kf = 16 << 17,
    tc = 32 << 17,
    $E = 64 << 17,
    ml = 128 << 17,
    WE = 256 << 17,
    gl = 512 << 17,
    wB = It ^ (Cs | WE),
    AB = It ^ $f,
    Lee = It ^ gl,
    Tee = It ^ kf,
    $ee = It ^ Za,
    _B = It ^ ml,
    kee = It ^ Hl,
    Cf = Tf | Cs,
    SB = It ^ Cf,
    jE = Xn | tc,
    Ao = Ya | Sf | NE,
    Qr = Ao | ec,
    EB = Ao | jE,
    Ree = AB & _ee,
    VE = ml | hl,
    Mee = VE & SB,
    PB = Qr | Mee,
    Oee = Qr | Qa | Xn,
    hB = Qr | Xn | Ps,
    Nee = Qr | Qa | Ps,
    Fee = Qr | BE | Ps | UE,
    Bee = Qr | Tf | Qa | Xn | jy,
    Uee = Ao | Qa | Xn,
    Wee = Ef | Qr | hl | yl,
    jee = Qr | gl | tc,
    Vee = Za | kf,
    CB = Za | Cs,
    qee = Za | kf | Qr | Cs,
    mB = Qr | Cs | Za,
    Gee = $f | Cs,
    Kee = Cs | WE,
    Xee = Qr | gl | CB | tc,
    zee = kf | Ao | gl | tc,
    Jee = Hl | Qr | ml | $f,
    Oy = Symbol.asyncIterator || Symbol("asyncIterator"),
    Ny = class {
      constructor(e, {
        highWaterMark: t = 16384,
        map: n = null,
        mapWritable: i,
        byteLength: o,
        byteLengthWritable: s
      } = {}) {
        this.stream = e, this.queue = new yB(), this.highWaterMark = t, this.buffered = 0, this.error = null, this.pipeline = null, this.drains = null, this.byteLength = s || o || $B, this.map = i || n, this.afterWrite = Zee.bind(this), this.afterUpdateNextTick = rte.bind(this);
      }
      get ended() {
        return (this.stream._duplexState & tc) !== 0;
      }
      push(e) {
        return this.map !== null && (e = this.map(e)), this.buffered += this.byteLength(e), this.queue.push(e), this.buffered < this.highWaterMark ? (this.stream._duplexState |= Za, !0) : (this.stream._duplexState |= Vee, !1);
      }
      shift() {
        let e = this.queue.shift();
        return this.buffered -= this.byteLength(e), this.buffered === 0 && (this.stream._duplexState &= $ee), e;
      }
      end(e) {
        typeof e == "function" ? this.stream.once("finish", e) : e != null && this.push(e), this.stream._duplexState = (this.stream._duplexState | gl) & AB;
      }
      autoBatch(e, t) {
        let n = [],
          i = this.stream;
        for (n.push(e); (i._duplexState & mB) === CB;) n.push(i._writableState.shift());
        if (i._duplexState & Qr) return t(null);
        i._writev(n, t);
      }
      update() {
        let e = this.stream;
        e._duplexState |= Hl;
        do {
          for (; (e._duplexState & mB) === Za;) {
            let t = this.shift();
            e._duplexState |= Kee, e._write(t, this.afterWrite);
          }
          e._duplexState & Gee || this.updateNonPrimary();
        } while (this.continueUpdate() === !0);
        e._duplexState &= kee;
      }
      updateNonPrimary() {
        let e = this.stream;
        if ((e._duplexState & Xee) === gl) {
          e._duplexState = (e._duplexState | Cs) & Lee, e._final(Qee.bind(this));
          return;
        }
        if ((e._duplexState & Ao) === Ya) {
          e._duplexState & VE || (e._duplexState |= Cf, e._destroy(xB.bind(this)));
          return;
        }
        (e._duplexState & PB) === ec && (e._duplexState = (e._duplexState | Cf) & bB, e._open(DB.bind(this)));
      }
      continueUpdate() {
        return this.stream._duplexState & ml ? (this.stream._duplexState &= _B, !0) : !1;
      }
      updateCallback() {
        (this.stream._duplexState & Jee) === $f ? this.update() : this.updateNextTick();
      }
      updateNextTick() {
        this.stream._duplexState & ml || (this.stream._duplexState |= ml, this.stream._duplexState & Hl || gB(this.afterUpdateNextTick));
      }
    },
    kE = class {
      constructor(e, {
        highWaterMark: t = 16384,
        map: n = null,
        mapReadable: i,
        byteLength: o,
        byteLengthReadable: s
      } = {}) {
        this.stream = e, this.queue = new yB(), this.highWaterMark = t, this.buffered = 0, this.error = null, this.pipeline = null, this.byteLength = s || o || $B, this.map = i || n, this.pipeTo = null, this.afterRead = ete.bind(this), this.afterUpdateNextTick = tte.bind(this);
      }
      get ended() {
        return (this.stream._duplexState & Xn) !== 0;
      }
      pipe(e, t) {
        if (this.pipeTo !== null) throw new Error("Can only pipe to one destination");
        if (typeof t != "function" && (t = null), this.stream._duplexState |= FE, this.pipeTo = e, this.pipeline = new ME(this.stream, e, t), t && this.stream.on("error", HB), Lf(e)) e._writableState.pipeline = this.pipeline, t && e.on("error", HB), e.on("finish", this.pipeline.finished.bind(this.pipeline));else {
          let n = this.pipeline.done.bind(this.pipeline, e),
            i = this.pipeline.done.bind(this.pipeline, e, null);
          e.on("error", n), e.on("close", i), e.on("finish", this.pipeline.finished.bind(this.pipeline));
        }
        e.on("drain", Yee.bind(this)), this.stream.emit("piping", e), e.emit("pipe", this.stream);
      }
      push(e) {
        let t = this.stream;
        return e === null ? (this.highWaterMark = 0, t._duplexState = (t._duplexState | Qa) & See, !1) : (this.map !== null && (e = this.map(e)), this.buffered += this.byteLength(e), this.queue.push(e), t._duplexState = (t._duplexState | Ps) & Eee, this.buffered < this.highWaterMark);
      }
      shift() {
        let e = this.queue.shift();
        return this.buffered -= this.byteLength(e), this.buffered === 0 && (this.stream._duplexState &= Cee), e;
      }
      unshift(e) {
        let t = [this.map !== null ? this.map(e) : e];
        for (; this.buffered > 0;) t.push(this.shift());
        for (let n = 0; n < t.length - 1; n++) {
          let i = t[n];
          this.buffered += this.byteLength(i), this.queue.push(i);
        }
        this.push(t[t.length - 1]);
      }
      read() {
        let e = this.stream;
        if ((e._duplexState & hB) === Ps) {
          let t = this.shift();
          return this.pipeTo !== null && this.pipeTo.write(t) === !1 && (e._duplexState &= fB), e._duplexState & TE && e.emit("data", t), t;
        }
        return null;
      }
      drain() {
        let e = this.stream;
        for (; (e._duplexState & hB) === Ps && e._duplexState & vB;) {
          let t = this.shift();
          this.pipeTo !== null && this.pipeTo.write(t) === !1 && (e._duplexState &= fB), e._duplexState & TE && e.emit("data", t);
        }
      }
      update() {
        let e = this.stream;
        e._duplexState |= Ef;
        do {
          for (this.drain(); this.buffered < this.highWaterMark && !(e._duplexState & Bee);) e._duplexState |= vee, e._read(this.afterRead), this.drain();
          (e._duplexState & Fee) === wee && (e._duplexState |= UE, e.emit("readable")), e._duplexState & Iee || this.updateNonPrimary();
        } while (this.continueUpdate() === !0);
        e._duplexState &= Dee;
      }
      updateNonPrimary() {
        let e = this.stream;
        if ((e._duplexState & Nee) === Qa && (e._duplexState = (e._duplexState | Xn) & xee, e.emit("end"), (e._duplexState & EB) === jE && (e._duplexState |= Ya), this.pipeTo !== null && this.pipeTo.end()), (e._duplexState & Ao) === Ya) {
          e._duplexState & VE || (e._duplexState |= Cf, e._destroy(xB.bind(this)));
          return;
        }
        (e._duplexState & PB) === ec && (e._duplexState = (e._duplexState | Cf) & bB, e._open(DB.bind(this)));
      }
      continueUpdate() {
        return this.stream._duplexState & hl ? (this.stream._duplexState &= IB, !0) : !1;
      }
      updateCallback() {
        (this.stream._duplexState & Wee) === yl ? this.update() : this.updateNextTick();
      }
      updateNextTick() {
        this.stream._duplexState & hl || (this.stream._duplexState |= hl, this.stream._duplexState & Ef || gB(this.afterUpdateNextTick));
      }
    },
    RE = class {
      constructor(e) {
        this.data = null, this.afterTransform = ite.bind(e), this.afterFinal = null;
      }
    },
    ME = class {
      constructor(e, t, n) {
        this.from = e, this.to = t, this.afterPipe = n, this.error = null, this.pipeToFinished = !1;
      }
      finished() {
        this.pipeToFinished = !0;
      }
      done(e, t) {
        if (t && (this.error = t), e === this.to && (this.to = null, this.from !== null)) {
          (!(this.from._duplexState & Xn) || !this.pipeToFinished) && this.from.destroy(this.error || new Error("Writable stream closed prematurely"));
          return;
        }
        if (e === this.from && (this.from = null, this.to !== null)) {
          e._duplexState & Xn || this.to.destroy(this.error || new Error("Readable stream closed before ending"));
          return;
        }
        this.afterPipe !== null && this.afterPipe(this.error), this.to = this.from = this.afterPipe = null;
      }
    };
  function Yee() {
    this.stream._duplexState |= FE, this.updateCallback();
  }
  function Qee(r) {
    let e = this.stream;
    r && e.destroy(r), e._duplexState & Ao || (e._duplexState |= tc, e.emit("finish")), (e._duplexState & EB) === jE && (e._duplexState |= Ya), e._duplexState &= wB, e._duplexState & Hl ? this.updateNextTick() : this.update();
  }
  function xB(r) {
    let e = this.stream;
    !r && this.error !== Wy && (r = this.error), r && e.emit("error", r), e._duplexState |= Sf, e.emit("close");
    let t = e._readableState,
      n = e._writableState;
    if (t !== null && t.pipeline !== null && t.pipeline.done(e, r), n !== null) {
      for (; n.drains !== null && n.drains.length > 0;) n.drains.shift().resolve(!1);
      n.pipeline !== null && n.pipeline.done(e, r);
    }
  }
  function Zee(r) {
    let e = this.stream;
    r && e.destroy(r), e._duplexState &= wB, this.drains !== null && nte(this.drains), (e._duplexState & qee) === kf && (e._duplexState &= Tee, (e._duplexState & $E) === $E && e.emit("drain")), this.updateCallback();
  }
  function ete(r) {
    r && this.stream.destroy(r), this.stream._duplexState &= Aee, this.updateCallback();
  }
  function tte() {
    this.stream._duplexState & Ef || (this.stream._duplexState &= IB, this.update());
  }
  function rte() {
    this.stream._duplexState & Hl || (this.stream._duplexState &= _B, this.update());
  }
  function nte(r) {
    for (let e = 0; e < r.length; e++) --r[e].writes === 0 && (r.shift().resolve(!0), e--);
  }
  function DB(r) {
    let e = this.stream;
    r && e.destroy(r), e._duplexState & Ya || (e._duplexState & Oee || (e._duplexState |= yl), e._duplexState & jee || (e._duplexState |= $f), e.emit("open")), e._duplexState &= SB, e._writableState !== null && e._writableState.updateCallback(), e._readableState !== null && e._readableState.updateCallback();
  }
  function ite(r, e) {
    e != null && this.push(e), this._writableState.afterWrite(r);
  }
  function ote(r) {
    this._readableState !== null && (r === "data" && (this._duplexState |= TE | Pf, this._readableState.updateNextTick()), r === "readable" && (this._duplexState |= BE, this._readableState.updateNextTick())), this._writableState !== null && r === "drain" && (this._duplexState |= $E, this._writableState.updateNextTick());
  }
  var xf = class extends yee {
      constructor(e) {
        super(), this._duplexState = 0, this._readableState = null, this._writableState = null, e && (e.open && (this._open = e.open), e.destroy && (this._destroy = e.destroy), e.predestroy && (this._predestroy = e.predestroy), e.signal && e.signal.addEventListener("abort", pte.bind(this))), this.on("newListener", ote);
      }
      _open(e) {
        e(null);
      }
      _destroy(e) {
        e(null);
      }
      _predestroy() {}
      get readable() {
        return this._readableState !== null ? !0 : void 0;
      }
      get writable() {
        return this._writableState !== null ? !0 : void 0;
      }
      get destroyed() {
        return (this._duplexState & Sf) !== 0;
      }
      get destroying() {
        return (this._duplexState & Ao) !== 0;
      }
      destroy(e) {
        this._duplexState & Ao || (e || (e = Wy), this._duplexState = (this._duplexState | Ya) & Ree, this._readableState !== null && (this._readableState.highWaterMark = 0, this._readableState.error = e), this._writableState !== null && (this._writableState.highWaterMark = 0, this._writableState.error = e), this._duplexState |= NE, this._predestroy(), this._duplexState &= bee, this._readableState !== null && this._readableState.updateNextTick(), this._writableState !== null && this._writableState.updateNextTick());
      }
    },
    Fy = class r extends xf {
      constructor(e) {
        super(e), this._duplexState |= ec | tc, this._readableState = new kE(this, e), e && (e.read && (this._read = e.read), e.eagerOpen && this._readableState.updateNextTick());
      }
      _read(e) {
        e(null);
      }
      pipe(e, t) {
        return this._readableState.updateNextTick(), this._readableState.pipe(e, t), e;
      }
      read() {
        return this._readableState.updateNextTick(), this._readableState.read();
      }
      push(e) {
        return this._readableState.updateNextTick(), this._readableState.push(e);
      }
      unshift(e) {
        return this._readableState.updateNextTick(), this._readableState.unshift(e);
      }
      resume() {
        return this._duplexState |= Pf, this._readableState.updateNextTick(), this;
      }
      pause() {
        return this._duplexState &= Pee, this;
      }
      static _fromAsyncIterator(e, t) {
        let n,
          i = new r({
            ...t,
            read(s) {
              e.next().then(o).then(s.bind(null, null)).catch(s);
            },
            predestroy() {
              n = e.return();
            },
            destroy(s) {
              if (!n) return s(null);
              n.then(s.bind(null, null)).catch(s);
            }
          });
        return i;
        function o(s) {
          s.done ? i.push(null) : i.push(s.value);
        }
      }
      static from(e, t) {
        if (ute(e)) return e;
        if (e[Oy]) return this._fromAsyncIterator(e[Oy](), t);
        Array.isArray(e) || (e = e === void 0 ? [] : [e]);
        let n = 0;
        return new r({
          ...t,
          read(i) {
            this.push(n === e.length ? null : e[n++]), i(null);
          }
        });
      }
      static isBackpressured(e) {
        return (e._duplexState & Uee) !== 0 || e._readableState.buffered >= e._readableState.highWaterMark;
      }
      static isPaused(e) {
        return (e._duplexState & Pf) === 0;
      }
      [Oy]() {
        let e = this,
          t = null,
          n = null,
          i = null;
        return this.on("error", u => {
          t = u;
        }), this.on("readable", o), this.on("close", s), {
          [Oy]() {
            return this;
          },
          next() {
            return new Promise(function (u, l) {
              n = u, i = l;
              let p = e.read();
              p !== null ? a(p) : e._duplexState & Sf && a(null);
            });
          },
          return() {
            return c(null);
          },
          throw(u) {
            return c(u);
          }
        };
        function o() {
          n !== null && a(e.read());
        }
        function s() {
          n !== null && a(null);
        }
        function a(u) {
          i !== null && (t ? i(t) : u === null && !(e._duplexState & Xn) ? i(Wy) : n({
            value: u,
            done: u === null
          }), i = n = null);
        }
        function c(u) {
          return e.destroy(u), new Promise((l, p) => {
            if (e._duplexState & Sf) return l({
              value: void 0,
              done: !0
            });
            e.once("close", function () {
              u ? p(u) : l({
                value: void 0,
                done: !0
              });
            });
          });
        }
      }
    },
    By = class extends xf {
      constructor(e) {
        super(e), this._duplexState |= ec | Xn, this._writableState = new Ny(this, e), e && (e.writev && (this._writev = e.writev), e.write && (this._write = e.write), e.final && (this._final = e.final), e.eagerOpen && this._writableState.updateNextTick());
      }
      _writev(e, t) {
        t(null);
      }
      _write(e, t) {
        this._writableState.autoBatch(e, t);
      }
      _final(e) {
        e(null);
      }
      static isBackpressured(e) {
        return (e._duplexState & zee) !== 0;
      }
      static drained(e) {
        if (e.destroyed) return Promise.resolve(!1);
        let t = e._writableState,
          i = (dte(e) ? Math.min(1, t.queue.length) : t.queue.length) + (e._duplexState & WE ? 1 : 0);
        return i === 0 ? Promise.resolve(!0) : (t.drains === null && (t.drains = []), new Promise(o => {
          t.drains.push({
            writes: i,
            resolve: o
          });
        }));
      }
      write(e) {
        return this._writableState.updateNextTick(), this._writableState.push(e);
      }
      end(e) {
        return this._writableState.updateNextTick(), this._writableState.end(e), this;
      }
    },
    Df = class extends Fy {
      constructor(e) {
        super(e), this._duplexState = ec, this._writableState = new Ny(this, e), e && (e.writev && (this._writev = e.writev), e.write && (this._write = e.write), e.final && (this._final = e.final));
      }
      _writev(e, t) {
        t(null);
      }
      _write(e, t) {
        this._writableState.autoBatch(e, t);
      }
      _final(e) {
        e(null);
      }
      write(e) {
        return this._writableState.updateNextTick(), this._writableState.push(e);
      }
      end(e) {
        return this._writableState.updateNextTick(), this._writableState.end(e), this;
      }
    },
    Uy = class extends Df {
      constructor(e) {
        super(e), this._transformState = new RE(this), e && (e.transform && (this._transform = e.transform), e.flush && (this._flush = e.flush));
      }
      _write(e, t) {
        this._readableState.buffered >= this._readableState.highWaterMark ? this._transformState.data = e : this._transform(e, this._transformState.afterTransform);
      }
      _read(e) {
        if (this._transformState.data !== null) {
          let t = this._transformState.data;
          this._transformState.data = null, e(null), this._transform(t, this._transformState.afterTransform);
        } else e(null);
      }
      destroy(e) {
        super.destroy(e), this._transformState.data !== null && (this._transformState.data = null, this._transformState.afterTransform());
      }
      _transform(e, t) {
        t(null, e);
      }
      _flush(e) {
        e(null);
      }
      _final(e) {
        this._transformState.afterFinal = e, this._flush(ste.bind(this));
      }
    },
    OE = class extends Uy {};
  function ste(r, e) {
    let t = this._transformState.afterFinal;
    if (r) return t(r);
    e != null && this.push(e), this.push(null), t(null);
  }
  function ate(...r) {
    return new Promise((e, t) => LB(...r, n => {
      if (n) return t(n);
      e();
    }));
  }
  function LB(r, ...e) {
    let t = Array.isArray(r) ? [...r, ...e] : [r, ...e],
      n = t.length && typeof t[t.length - 1] == "function" ? t.pop() : null;
    if (t.length < 2) throw new Error("Pipeline requires at least 2 streams");
    let i = t[0],
      o = null,
      s = null;
    for (let u = 1; u < t.length; u++) o = t[u], Lf(i) ? i.pipe(o, c) : (a(i, !0, u > 1, c), i.pipe(o)), i = o;
    if (n) {
      let u = !1,
        l = Lf(o) || !!(o._writableState && o._writableState.autoDestroy);
      o.on("error", p => {
        s === null && (s = p);
      }), o.on("finish", () => {
        u = !0, l || n(s);
      }), l && o.on("close", () => n(s || (u ? null : LE)));
    }
    return o;
    function a(u, l, p, d) {
      u.on("error", d), u.on("close", f);
      function f() {
        if (l && u._readableState && !u._readableState.ended || p && u._writableState && !u._writableState.ended) return d(LE);
      }
    }
    function c(u) {
      if (!(!u || s)) {
        s = u;
        for (let l of t) l.destroy(u);
      }
    }
  }
  function TB(r) {
    return !!r._readableState || !!r._writableState;
  }
  function Lf(r) {
    return typeof r._duplexState == "number" && TB(r);
  }
  function cte(r) {
    let e = r._readableState && r._readableState.error || r._writableState && r._writableState.error;
    return e === Wy ? null : e;
  }
  function ute(r) {
    return Lf(r) && r.readable;
  }
  function lte(r) {
    return typeof r == "object" && r !== null && typeof r.byteLength == "number";
  }
  function $B(r) {
    return lte(r) ? r.byteLength : 1024;
  }
  function HB() {}
  function pte() {
    this.destroy(new Error("Stream aborted."));
  }
  function dte(r) {
    return r._writev !== By.prototype._writev && r._writev !== Df.prototype._writev;
  }
  kB.exports = {
    pipeline: LB,
    pipelinePromise: ate,
    isStream: TB,
    isStreamx: Lf,
    getStreamError: cte,
    Stream: xf,
    Writable: By,
    Readable: Fy,
    Duplex: Df,
    Transform: Uy,
    PassThrough: OE
  };
});
var OB = y((vIe, MB) => {
  MB.exports = function (e) {
    if (typeof e != "string" || e === "") return !1;
    for (var t; t = /(\\).|([@?!+*]\(.*\))/g.exec(e);) {
      if (t[2]) return !0;
      e = e.slice(t.index + t[0].length);
    }
    return !1;
  };
});
var qE = y((IIe, FB) => {
  var fte = OB(),
    NB = {
      "{": "}",
      "(": ")",
      "[": "]"
    },
    hte = function (r) {
      if (r[0] === "!") return !0;
      for (var e = 0, t = -2, n = -2, i = -2, o = -2, s = -2; e < r.length;) {
        if (r[e] === "*" || r[e + 1] === "?" && /[\].+)]/.test(r[e]) || n !== -1 && r[e] === "[" && r[e + 1] !== "]" && (n < e && (n = r.indexOf("]", e)), n > e && (s === -1 || s > n || (s = r.indexOf("\\", e), s === -1 || s > n))) || i !== -1 && r[e] === "{" && r[e + 1] !== "}" && (i = r.indexOf("}", e), i > e && (s = r.indexOf("\\", e), s === -1 || s > i)) || o !== -1 && r[e] === "(" && r[e + 1] === "?" && /[:!=]/.test(r[e + 2]) && r[e + 3] !== ")" && (o = r.indexOf(")", e), o > e && (s = r.indexOf("\\", e), s === -1 || s > o)) || t !== -1 && r[e] === "(" && r[e + 1] !== "|" && (t < e && (t = r.indexOf("|", e)), t !== -1 && r[t + 1] !== ")" && (o = r.indexOf(")", t), o > t && (s = r.indexOf("\\", t), s === -1 || s > o)))) return !0;
        if (r[e] === "\\") {
          var a = r[e + 1];
          e += 2;
          var c = NB[a];
          if (c) {
            var u = r.indexOf(c, e);
            u !== -1 && (e = u + 1);
          }
          if (r[e] === "!") return !0;
        } else e++;
      }
      return !1;
    },
    mte = function (r) {
      if (r[0] === "!") return !0;
      for (var e = 0; e < r.length;) {
        if (/[*?{}()[\]]/.test(r[e])) return !0;
        if (r[e] === "\\") {
          var t = r[e + 1];
          e += 2;
          var n = NB[t];
          if (n) {
            var i = r.indexOf(n, e);
            i !== -1 && (e = i + 1);
          }
          if (r[e] === "!") return !0;
        } else e++;
      }
      return !1;
    };
  FB.exports = function (e, t) {
    if (typeof e != "string" || e === "") return !1;
    if (fte(e)) return !0;
    var n = hte;
    return t && t.strict === !1 && (n = mte), n(e);
  };
});
var UB = y((wIe, BB) => {
  "use strict";

  var Hte = qE(),
    gte = require("path").posix.dirname,
    yte = require("os").platform() === "win32",
    Vy = "/",
    bte = /\\/g,
    vte = /\\([!*?|[\](){}])/g;
  BB.exports = function (e, t) {
    var n = Object.assign({
      flipBackslashes: !0
    }, t);
    n.flipBackslashes && yte && e.indexOf(Vy) < 0 && (e = e.replace(bte, Vy)), Ite(e) && (e += Vy), e += "a";
    do e = gte(e); while (wte(e));
    return e.replace(vte, "$1");
  };
  function Ite(r) {
    var e = r.slice(-1),
      t;
    switch (e) {
      case "}":
        t = "{";
        break;
      case "]":
        t = "[";
        break;
      default:
        return !1;
    }
    var n = r.indexOf(t);
    return n < 0 ? !1 : r.slice(n + 1, -1).includes(Vy);
  }
  function wte(r) {
    return /\([^()]+$/.test(r) || r[0] === "{" || r[0] === "[" || /[^\\][{[]/.test(r) ? !0 : Hte(r);
  }
});
var qy = y((AIe, WB) => {
  "use strict";

  WB.exports = function (r) {
    if (typeof r != "string") throw new TypeError("expected a string");
    var e = {
      negated: !1,
      pattern: r,
      original: r
    };
    return r.charAt(0) === "!" && r.charAt(1) !== "(" && (e.negated = !0, e.pattern = r.slice(1)), e;
  };
});
var KB = y((_Ie, GB) => {
  "use strict";

  var Gy = require("path"),
    Ate = qy();
  GB.exports = function (r, e) {
    var t = e || {},
      n = VB(t.cwd ? t.cwd : process.cwd());
    n = Gy.resolve(n), n = GE(n), n = jB(n);
    var i = t.root;
    i && (i = VB(i), i = GE(i), (process.platform === "win32" || !Gy.isAbsolute(i)) && (i = GE(Gy.resolve(i))), i = jB(i));
    var o = r.slice(-1),
      s = Ate(r);
    return r = s.pattern, r.slice(0, 2) === "./" && (r = r.slice(2)), r.length === 1 && r === "." && (r = ""), i && r.charAt(0) === "/" ? r = qB(i, r) : (!Gy.isAbsolute(r) || r.slice(0, 1) === "\\") && (r = qB(n, r)), o === "/" && r.slice(-1) !== "/" && (r += "/"), s.negated ? "!" + r : r;
  };
  function jB(r) {
    return r.replace(/([({[\]})*?!])/g, "\\$1");
  }
  function VB(r) {
    return r.replace(/\\([({[\]})*?!])/g, "$1");
  }
  function GE(r) {
    return r.replace(/\\/g, "/");
  }
  function qB(r, e) {
    if (r.charAt(r.length - 1) === "/" && (r = r.slice(0, -1)), e.charAt(0) === "/" && (e = e.slice(1)), !e) return r;
    for (; e.slice(0, 3) === "../";) r = r.slice(0, r.lastIndexOf("/")), e = e.slice(3);
    return r + "/" + e;
  }
});
var JB = y((SIe, zB) => {
  "use strict";

  var _te = require("fs"),
    KE = require("path"),
    Ste = require("events"),
    Ete = JF(),
    Pte = nB(),
    Cte = RB().Readable,
    xte = qE(),
    Dte = UB(),
    XB = xE(),
    Lte = qy(),
    Tte = KB(),
    $te = "File not found with singular glob: ",
    kte = " (if this was purposeful, use `allowEmpty` option)";
  function Rte(r) {
    return xte(r);
  }
  function Mte() {
    var r = {
        withFileTypes: !0
      },
      e = new Ste(),
      t = Ete(i, 1);
    t.drain = function () {
      e.emit("end");
    }, t.error(n);
    function n(o) {
      o && e.emit("error", o);
    }
    e.pause = function () {
      t.pause();
    }, e.resume = function () {
      t.resume();
    }, e.end = function () {
      t.kill();
    }, e.walk = function (o) {
      t.push(o);
    };
    function i(o, s) {
      _te.readdir(o, r, a);
      function a(u, l) {
        if (u) return s(u);
        l.forEach(c), s();
      }
      function c(u) {
        var l = KE.join(o, u.name);
        e.emit("path", l, u), u.isDirectory() && t.push(l);
      }
    }
    return e;
  }
  function Ote(r) {
    var e = !1;
    r.forEach(t);
    function t(n, i) {
      if (typeof n != "string") throw new Error("Invalid glob at index " + i);
      var o = Lte(n);
      o.negated === !1 && (e = !0);
    }
    if (e === !1) throw new Error("Missing positive glob");
  }
  function Nte(r) {
    if (typeof r.cwd != "string") throw new Error("The `cwd` option must be a string");
    if (typeof r.dot != "boolean") throw new Error("The `dot` option must be a boolean");
    if (typeof r.cwdbase != "boolean") throw new Error("The `cwdbase` option must be a boolean");
    if (typeof r.uniqueBy != "string" && typeof r.uniqueBy != "function") throw new Error("The `uniqueBy` option must be a string or function");
    if (typeof r.allowEmpty != "boolean") throw new Error("The `allowEmpty` option must be a boolean");
    if (r.base && typeof r.base != "string") throw new Error("The `base` option must be a string if specified");
    if (!Array.isArray(r.ignore)) throw new Error("The `ignore` option must be a string or array");
  }
  function Fte(r) {
    var e = new Set();
    if (typeof r == "string") return n;
    return i;
    function t(o) {
      return e.has(o) ? !1 : (e.add(o), !0);
    }
    function n(o) {
      return t(o[r]);
    }
    function i(o) {
      return t(r(o));
    }
  }
  function Bte(r, e) {
    Array.isArray(r) || (r = [r]), Ote(r);
    var t = Object.assign({}, {
      cwd: process.cwd(),
      dot: !1,
      cwdbase: !1,
      uniqueBy: "path",
      allowEmpty: !1,
      ignore: []
    }, e);
    t.ignore = typeof t.ignore == "string" ? [t.ignore] : t.ignore, Nte(t), t.cwd = XB(KE.resolve(t.cwd), !0);
    var n = t.base;
    t.cwdbase && (n = t.cwd);
    var i = Mte(),
      o = new Cte({
        highWaterMark: t.highWaterMark,
        read: l,
        predestroy: p
      }),
      s = r.map(d);
    t.ignore = t.ignore.map(d);
    var a = s.map(Rte),
      c = Pte(s, null, t),
      u = Fte(t.uniqueBy);
    i.on("path", f), i.once("end", h), i.once("error", H), i.walk(t.cwd);
    function l(b) {
      i.resume(), b();
    }
    function p() {
      i.end();
    }
    function d(b) {
      return Tte(b, t);
    }
    function f(b, A) {
      var L = c(b, !0);
      if (L === -1 && A.isDirectory() && (L = c(b + KE.sep, !0)), L !== -1) {
        a[L] = !0;
        var F = n || Dte(s[L]),
          X = {
            cwd: t.cwd,
            base: F,
            path: XB(b, !0)
          },
          B = u(X);
        if (B) {
          var V = o.push(X);
          V || i.pause();
        }
      }
    }
    function h() {
      var b = !1;
      a.forEach(function (A, L) {
        if (t.allowEmpty !== !0 && !A) {
          b = !0;
          var F = new Error($te + s[L] + kte);
          return o.destroy(F);
        }
      }), b === !1 && o.push(null);
    }
    function H(b) {
      o.destroy(b);
    }
    return o;
  }
  zB.exports = Bte;
});
var QB = y((PIe, YB) => {
  "use strict";

  YB.exports = function () {
    return /^[\\\/]{2,}[^\\\/]+[\\\/]+[^\\\/]+/;
  };
});
var e3 = y((CIe, ZB) => {
  "use strict";

  var Ute = QB()();
  ZB.exports = function (r) {
    if (typeof r != "string") throw new TypeError("expected a string");
    return Ute.test(r);
  };
});
var r3 = y((xIe, t3) => {
  "use strict";

  var Wte = e3();
  t3.exports = function (e) {
    if (typeof e != "string") throw new TypeError("expected filepath to be a string");
    return !Wte(e) && !/^([a-z]:)?[\\\/]/i.test(e);
  };
});
var n3 = y((XE, zE) => {
  (function (r) {
    XE && typeof XE == "object" && typeof zE < "u" ? zE.exports = r() : typeof define == "function" && define.amd ? define([], r) : typeof window < "u" ? window.isWindows = r() : typeof global < "u" ? global.isWindows = r() : typeof self < "u" ? self.isWindows = r() : this.isWindows = r();
  })(function () {
    "use strict";

    return function () {
      return process && (process.platform === "win32" || /^(msys|cygwin)$/.test(process.env.OSTYPE));
    };
  });
});
var o3 = y((DIe, i3) => {
  "use strict";

  var jte = r3(),
    Vte = n3();
  i3.exports = Rf;
  function Rf(r) {
    if (typeof r != "string") throw new TypeError("isAbsolute expects a string.");
    return Vte() ? Rf.win32(r) : Rf.posix(r);
  }
  Rf.posix = function (e) {
    return e.charAt(0) === "/";
  };
  Rf.win32 = function (e) {
    return /[a-z]/i.test(e.charAt(0)) && e.charAt(1) === ":" && e.charAt(2) === "\\" || e.slice(0, 2) === "\\\\" ? !0 : !jte(e);
  };
});
var d3 = y((LIe, p3) => {
  "use strict";

  var s3 = require("path"),
    qte = qy(),
    a3 = o3();
  p3.exports = function (r, e) {
    var t = e || {},
      n = u3(t.cwd ? t.cwd : process.cwd());
    n = s3.resolve(n), n = JE(n), n = c3(n);
    var i = t.root;
    i && (i = u3(i), i = JE(i), (process.platform === "win32" || !a3(i)) && (i = JE(s3.resolve(i))), i = c3(i)), r.slice(0, 2) === "./" && (r = r.slice(2)), r.length === 1 && r === "." && (r = "");
    var o = r.slice(-1),
      s = qte(r);
    return r = s.pattern, i && r.charAt(0) === "/" ? r = l3(i, r) : (!a3(r) || r.slice(0, 1) === "\\") && (r = l3(n, r)), o === "/" && r.slice(-1) !== "/" && (r += "/"), s.negated ? "!" + r : r;
  };
  function c3(r) {
    return r.replace(/([({[\]})*?!])/g, "\\$1");
  }
  function u3(r) {
    return r.replace(/\\([({[\]})*?!])/g, "$1");
  }
  function JE(r) {
    return r.replace(/\\/g, "/");
  }
  function l3(r, e) {
    return r.charAt(r.length - 1) === "/" && (r = r.slice(0, -1)), e.charAt(0) === "/" && (e = e.slice(1)), e ? r + "/" + e : r;
  }
});
var V3,
  j3 = Cc(() => {
    V3 = "./w32appcontainertokens-XTRA77NA.node";
  });
var G3 = y((nSe, q3) => {
  j3();
  try {
    q3.exports = require(V3);
  } catch {}
});
var X3 = y(sb => {
  "use strict";

  Object.defineProperty(sb, "__esModule", {
    value: !0
  });
  sb.getAppContainerProcessTokens = void 0;
  var rre = require("path"),
    K3,
    nre = () => {
      if (process.platform === "win32") return K3 ??= G3(), K3;
    },
    ire = r => nre()?.getAppContainerProcessTokens().map(e => (0, rre.join)(e, r));
  sb.getAppContainerProcessTokens = ire;
});
var pU = y((t0e, dre) => {
  dre.exports = {
    name: "dotenv",
    version: "16.4.1",
    description: "Loads environment variables from .env file",
    main: "lib/main.js",
    types: "lib/main.d.ts",
    exports: {
      ".": {
        types: "./lib/main.d.ts",
        require: "./lib/main.js",
        default: "./lib/main.js"
      },
      "./config": "./config.js",
      "./config.js": "./config.js",
      "./lib/env-options": "./lib/env-options.js",
      "./lib/env-options.js": "./lib/env-options.js",
      "./lib/cli-options": "./lib/cli-options.js",
      "./lib/cli-options.js": "./lib/cli-options.js",
      "./package.json": "./package.json"
    },
    scripts: {
      "dts-check": "tsc --project tests/types/tsconfig.json",
      lint: "standard",
      "lint-readme": "standard-markdown",
      pretest: "npm run lint && npm run dts-check",
      test: "tap tests/*.js --100 -Rspec",
      prerelease: "npm test",
      release: "standard-version"
    },
    repository: {
      type: "git",
      url: "git://github.com/motdotla/dotenv.git"
    },
    funding: "https://github.com/motdotla/dotenv?sponsor=1",
    keywords: ["dotenv", "env", ".env", "environment", "variables", "config", "settings"],
    readmeFilename: "README.md",
    license: "BSD-2-Clause",
    devDependencies: {
      "@definitelytyped/dtslint": "^0.0.133",
      "@types/node": "^18.11.3",
      decache: "^4.6.1",
      sinon: "^14.0.1",
      standard: "^17.0.0",
      "standard-markdown": "^7.1.0",
      "standard-version": "^9.5.0",
      tap: "^16.3.0",
      tar: "^6.1.11",
      typescript: "^4.8.4"
    },
    engines: {
      node: ">=12"
    },
    browser: {
      fs: !1
    }
  };
});