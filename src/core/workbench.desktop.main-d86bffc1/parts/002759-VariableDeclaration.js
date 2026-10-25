var z9S = Qat,
  K9S = class {
    constructor(e, t, n, i) {
      this._promise = e, this._disposable = t, this.method = n, this.sentAt = i, this.startedAt = void 0;
    }
    resolveOk(e) {
      this._promise.resolveOk(e), this._disposable.dispose();
    }
    resolveErr(e) {
      this._promise.resolveErr(e), this._disposable.dispose();
    }
  },
  dbm = class D8a {
    static alloc(t, n, i) {
      const r = new D8a(Ai.alloc(i + 1 + 4), 0);
      return r.writeUInt8(t), r.writeUInt32(n), r;
    }
    static read(t, n) {
      return new D8a(t, n);
    }
    get buffer() {
      return this._buff;
    }
    constructor(t, n) {
      this._buff = t, this._offset = n;
    }
    static sizeUInt8() {
      return 1;
    }
    writeUInt8(t) {
      this._buff.writeUInt8(t, this._offset), this._offset += 1;
    }
    readUInt8() {
      const t = this._buff.readUInt8(this._offset);
      return this._offset += 1, t;
    }
    writeUInt32(t) {
      this._buff.writeUInt32BE(t, this._offset), this._offset += 4;
    }
    readUInt32() {
      const t = this._buff.readUInt32BE(this._offset);
      return this._offset += 4, t;
    }
    static sizeShortString(t) {
      return 1 + t.byteLength;
    }
    writeShortString(t) {
      this._buff.writeUInt8(t.byteLength, this._offset), this._offset += 1, this._buff.set(t, this._offset), this._offset += t.byteLength;
    }
    readShortString() {
      const t = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const i = this._buff.slice(this._offset, this._offset + t).toString();
      return this._offset += t, i;
    }
    static sizeLongString(t) {
      return 4 + t.byteLength;
    }
    writeLongString(t) {
      this._buff.writeUInt32BE(t.byteLength, this._offset), this._offset += 4, this._buff.set(t, this._offset), this._offset += t.byteLength;
    }
    readLongString() {
      const t = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const i = this._buff.slice(this._offset, this._offset + t).toString();
      return this._offset += t, i;
    }
    writeBuffer(t) {
      this._buff.writeUInt32BE(t.byteLength, this._offset), this._offset += 4, this._buff.set(t, this._offset), this._offset += t.byteLength;
    }
    static sizeVSBuffer(t) {
      return 4 + t.byteLength;
    }
    writeVSBuffer(t) {
      this._buff.writeUInt32BE(t.byteLength, this._offset), this._offset += 4, this._buff.set(t, this._offset), this._offset += t.byteLength;
    }
    readVSBuffer() {
      const t = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const n = this._buff.slice(this._offset, this._offset + t);
      return this._offset += t, n;
    }
    static sizeMixedArray(t) {
      let n = 0;
      n += 1;
      for (let i = 0, r = t.length; i < r; i++) {
        const s = t[i];
        switch (n += 1, s.type) {
          case 1:
            n += this.sizeLongString(s.value);
            break;
          case 2:
            n += this.sizeVSBuffer(s.value);
            break;
          case 5:
            n += this.sizeUInt32;
            for (let o = 0; o < s.value.length; ++o) n += this.sizeVSBuffer(s.value[o]);
            break;
          case 3:
            n += this.sizeUInt32, n += this.sizeLongString(s.value);
            for (let o = 0; o < s.buffers.length; ++o) n += this.sizeVSBuffer(s.buffers[o]);
            break;
          case 4:
            break;
        }
      }
      return n;
    }
    writeMixedArray(t) {
      this._buff.writeUInt8(t.length, this._offset), this._offset += 1;
      for (let n = 0, i = t.length; n < i; n++) {
        const r = t[n];
        switch (r.type) {
          case 1:
            this.writeUInt8(1), this.writeLongString(r.value);
            break;
          case 2:
            this.writeUInt8(2), this.writeVSBuffer(r.value);
            break;
          case 5:
            this.writeUInt8(5), this.writeUInt32(r.value.length);
            for (let s = 0; s < r.value.length; ++s) this.writeVSBuffer(r.value[s]);
            break;
          case 3:
            this.writeUInt8(3), this.writeUInt32(r.buffers.length), this.writeLongString(r.value);
            for (let s = 0; s < r.buffers.length; ++s) this.writeBuffer(r.buffers[s]);
            break;
          case 4:
            this.writeUInt8(4);
            break;
        }
      }
    }
    readMixedArray(t) {
      const n = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const i = new Array(n);
      for (let r = 0; r < n; r++) switch (this.readUInt8()) {
        case 1:
          i[r] = t ? KKe(t, () => this.readLongString()) : this.readLongString();
          break;
        case 2:
          i[r] = this.readVSBuffer();
          break;
        case 5:
          {
            const o = this.readUInt32(),
              a = new Array(o);
            for (let c = 0; c < o; ++c) a[c] = this.readVSBuffer();
            i[r] = a;
            break;
          }
        case 3:
          {
            const o = this.readUInt32(),
              a = t ? KKe(t, () => this.readLongString()) : this.readLongString(),
              c = [];
            for (let l = 0; l < o; ++l) c.push(this.readVSBuffer());
            i[r] = new xne(obm(a, c, null, t));
            break;
          }
        case 4:
          i[r] = void 0;
          break;
      }
      return i;
    }
  };
dbm.sizeUInt32 = 4;
var JF = dbm,
  Qne = class {
    static _useMixedArgSerialization(e) {
      for (let t = 0, n = e.length; t < n; t++) if (e[t] instanceof Ai || e[t] instanceof xne || typeof e[t] > "u" || this._isVSBufferArray(e[t])) return !0;
      return !1;
    }
    static _isVSBufferArray(e) {
      if (!Array.isArray(e) || e.length === 0 || !(e[0] instanceof Ai)) return !1;
      for (let t = 1, n = e.length; t < n; t++) if (!(e[t] instanceof Ai)) return !1;
      return !0;
    }
    static serializeRequestArguments(e, t) {
      if (this._useMixedArgSerialization(e)) {
        if (e.length > 255) throw new Error(`Cannot serialize ${e.length} RPC arguments: mixed-args frames carry the argument count as a uint8 (max 255)`);
        const n = [];
        for (let i = 0, r = e.length; i < r; i++) {
          const s = e[i];
          if (s instanceof Ai) n[i] = {
            type: 2,
            value: s
          };else if (this._isVSBufferArray(s)) n[i] = {
            type: 5,
            value: s
          };else if (typeof s > "u") n[i] = {
            type: 4
          };else if (s instanceof xne) {
            const {
              jsonString: o,
              referencedBuffers: a
            } = sbm(s.value, t);
            n[i] = {
              type: 3,
              value: Ai.fromString(o),
              buffers: a
            };
          } else n[i] = {
            type: 1,
            value: Ai.fromString(abm(s, t))
          };
        }
        return {
          type: 1,
          args: n
        };
      }
      return {
        type: 0,
        args: abm(e, t)
      };
    }
    static serializeRequest(e, t, n, i, r) {
      switch (i.type) {
        case 0:
          return this._requestJSONArgs(e, t, n, i.args, r);
        case 1:
          return this._requestMixedArgs(e, t, n, i.args, r);
      }
    }
    static _requestJSONArgs(e, t, n, i, r) {
      const s = Ai.fromString(n);
      return Ai.withPooledString(i, o => {
        let a = 0;
        a += JF.sizeUInt8(), a += JF.sizeShortString(s), a += JF.sizeLongString(o);
        const c = JF.alloc(r ? 2 : 1, e, a);
        return c.writeUInt8(t), c.writeShortString(s), c.writeLongString(o), c.buffer;
      });
    }
    static deserializeRequestJSONArgs(e, t) {
      const n = e.readUInt8(),
        i = e.readShortString(),
        r = {
          source: "rpc",
          rpcMethod: `${rWe(n)}.${i}`,
          rpcPhase: t
        },
        s = KKe(r, () => e.readLongString());
      return {
        rpcId: n,
        method: i,
        args: vzn(s, null, r)
      };
    }
    static _requestMixedArgs(e, t, n, i, r) {
      const s = Ai.fromString(n);
      let o = 0;
      o += JF.sizeUInt8(), o += JF.sizeShortString(s), o += JF.sizeMixedArray(i);
      const a = JF.alloc(r ? 4 : 3, e, o);
      return a.writeUInt8(t), a.writeShortString(s), a.writeMixedArray(i), a.buffer;
    }
    static deserializeRequestMixedArgs(e, t) {
      const n = e.readUInt8(),
        i = e.readShortString(),
        r = {
          source: "rpc",
          rpcMethod: `${rWe(n)}.${i}`,
          rpcPhase: t
        },
        s = e.readMixedArray(r),
        o = new Array(s.length);
      for (let a = 0, c = s.length; a < c; a++) {
        const l = s[a];
        typeof l == "string" ? o[a] = vzn(l, null, r) : o[a] = l;
      }
      return {
        rpcId: n,
        method: i,
        args: o
      };
    }
    static serializeAcknowledged(e) {
      return JF.alloc(5, e, 0).buffer;
    }
    static serializeRequestStarted(e) {
      return JF.alloc(13, e, 0).buffer;
    }
    static serializeCancel(e) {
      return JF.alloc(6, e, 0).buffer;
    }
    static serializeReplyOK(e, t, n) {
      if (typeof t > "u") return this._serializeReplyOKEmpty(e);
      if (t instanceof Ai) return this._serializeReplyOKVSBuffer(e, t);
      if (t instanceof xne) {
        const {
          jsonString: i,
          referencedBuffers: r
        } = sbm(t.value, n, !0);
        return this._serializeReplyOKJSONWithBuffers(e, i, r);
      } else return this._serializeReplyOKJSON(e, Xga(t, n));
    }
    static _serializeReplyOKEmpty(e) {
      return JF.alloc(7, e, 0).buffer;
    }
    static _serializeReplyOKVSBuffer(e, t) {
      let n = 0;
      n += JF.sizeVSBuffer(t);
      const i = JF.alloc(8, e, n);
      return i.writeVSBuffer(t), i.buffer;
    }
    static deserializeReplyOKVSBuffer(e) {
      return e.readVSBuffer();
    }
    static _serializeReplyOKJSON(e, t) {
      return Ai.withPooledString(t, n => {
        let i = 0;
        i += JF.sizeLongString(n);
        const r = JF.alloc(9, e, i);
        return r.writeLongString(n), r.buffer;
      });
    }
    static _serializeReplyOKJSONWithBuffers(e, t, n) {
      return Ai.withPooledString(t, i => {
        let r = 0;
        r += JF.sizeUInt32, r += JF.sizeLongString(i);
        for (const o of n) r += JF.sizeVSBuffer(o);
        const s = JF.alloc(10, e, r);
        s.writeUInt32(n.length), s.writeLongString(i);
        for (const o of n) s.writeBuffer(o);
        return s.buffer;
      });
    }
    static deserializeReplyOKJSON(e, t) {
      const n = t ? KKe(t, () => e.readLongString()) : e.readLongString();
      return vzn(n, null, t);
    }
    static deserializeReplyOKJSONWithBuffers(e, t, n) {
      const i = e.readUInt32(),
        r = n ? KKe(n, () => e.readLongString()) : e.readLongString(),
        s = [];
      for (let o = 0; o < i; ++o) s.push(e.readVSBuffer());
      return new xne(obm(r, s, t, n));
    }
    static serializeReplyErr(e, t) {
      const n = t ? Xga($bi(t), null) : void 0;
      return typeof n != "string" ? this._serializeReplyErrEmpty(e) : Ai.withPooledString(n, i => {
        let r = 0;
        r += JF.sizeLongString(i);
        const s = JF.alloc(11, e, r);
        return s.writeLongString(i), s.buffer;
      });
    }
    static deserializeReplyErrError(e, t) {
      const n = t ? KKe(t, () => e.readLongString()) : e.readLongString();
      return vzn(n, null, t);
    }
    static _serializeReplyErrEmpty(e) {
      return JF.alloc(12, e, 0).buffer;
    }
  };
wo(), Tp(), Ks();
var Y9S = new zd("connected"),
  tfa = 5e3,
  kzn = 3;
function X9S(e) {
  return e instanceof Error ? {
    errorName: e.name
  } : e !== void 0 ? {
    errorType: typeof e
  } : {};
}
function Z9S(e) {
  return e?.userInitiated === !0 || e?.waitForCompletion === !0;
}