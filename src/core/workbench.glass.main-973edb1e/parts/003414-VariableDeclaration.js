var WZE = z3t,
  GZE = class {
    constructor(t, e, n, i) {
      this._promise = t, this._disposable = e, this.method = n, this.sentAt = i, this.startedAt = void 0;
    }
    resolveOk(t) {
      this._promise.resolveOk(t), this._disposable.dispose();
    }
    resolveErr(t) {
      this._promise.resolveErr(t), this._disposable.dispose();
    }
  },
  wEb = class b_u {
    static alloc(e, n, i) {
      const r = new b_u(Ar.alloc(i + 1 + 4), 0);
      return r.writeUInt8(e), r.writeUInt32(n), r;
    }
    static read(e, n) {
      return new b_u(e, n);
    }
    get buffer() {
      return this._buff;
    }
    constructor(e, n) {
      this._buff = e, this._offset = n;
    }
    static sizeUInt8() {
      return 1;
    }
    writeUInt8(e) {
      this._buff.writeUInt8(e, this._offset), this._offset += 1;
    }
    readUInt8() {
      const e = this._buff.readUInt8(this._offset);
      return this._offset += 1, e;
    }
    writeUInt32(e) {
      this._buff.writeUInt32BE(e, this._offset), this._offset += 4;
    }
    readUInt32() {
      const e = this._buff.readUInt32BE(this._offset);
      return this._offset += 4, e;
    }
    static sizeShortString(e) {
      return 1 + e.byteLength;
    }
    writeShortString(e) {
      this._buff.writeUInt8(e.byteLength, this._offset), this._offset += 1, this._buff.set(e, this._offset), this._offset += e.byteLength;
    }
    readShortString() {
      const e = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const i = this._buff.slice(this._offset, this._offset + e).toString();
      return this._offset += e, i;
    }
    static sizeLongString(e) {
      return 4 + e.byteLength;
    }
    writeLongString(e) {
      this._buff.writeUInt32BE(e.byteLength, this._offset), this._offset += 4, this._buff.set(e, this._offset), this._offset += e.byteLength;
    }
    readLongString() {
      const e = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const i = this._buff.slice(this._offset, this._offset + e).toString();
      return this._offset += e, i;
    }
    writeBuffer(e) {
      this._buff.writeUInt32BE(e.byteLength, this._offset), this._offset += 4, this._buff.set(e, this._offset), this._offset += e.byteLength;
    }
    static sizeVSBuffer(e) {
      return 4 + e.byteLength;
    }
    writeVSBuffer(e) {
      this._buff.writeUInt32BE(e.byteLength, this._offset), this._offset += 4, this._buff.set(e, this._offset), this._offset += e.byteLength;
    }
    readVSBuffer() {
      const e = this._buff.readUInt32BE(this._offset);
      this._offset += 4;
      const n = this._buff.slice(this._offset, this._offset + e);
      return this._offset += e, n;
    }
    static sizeMixedArray(e) {
      let n = 0;
      n += 1;
      for (let i = 0, r = e.length; i < r; i++) {
        const s = e[i];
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
    writeMixedArray(e) {
      this._buff.writeUInt8(e.length, this._offset), this._offset += 1;
      for (let n = 0, i = e.length; n < i; n++) {
        const r = e[n];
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
    readMixedArray(e) {
      const n = this._buff.readUInt8(this._offset);
      this._offset += 1;
      const i = new Array(n);
      for (let r = 0; r < n; r++) switch (this.readUInt8()) {
        case 1:
          i[r] = e ? tbt(e, () => this.readLongString()) : this.readLongString();
          break;
        case 2:
          i[r] = this.readVSBuffer();
          break;
        case 5:
          {
            const o = this.readUInt32(),
              a = new Array(o);
            for (let l = 0; l < o; ++l) a[l] = this.readVSBuffer();
            i[r] = a;
            break;
          }
        case 3:
          {
            const o = this.readUInt32(),
              a = e ? tbt(e, () => this.readLongString()) : this.readLongString(),
              l = [];
            for (let c = 0; c < o; ++c) l.push(this.readVSBuffer());
            i[r] = new eIe(_Eb(a, l, null, e));
            break;
          }
        case 4:
          i[r] = void 0;
          break;
      }
      return i;
    }
  };
wEb.sizeUInt32 = 4;
var N7 = wEb,
  wfe = class {
    static _useMixedArgSerialization(t) {
      for (let e = 0, n = t.length; e < n; e++) if (t[e] instanceof Ar || t[e] instanceof eIe || typeof t[e] > "u" || this._isVSBufferArray(t[e])) return !0;
      return !1;
    }
    static _isVSBufferArray(t) {
      if (!Array.isArray(t) || t.length === 0 || !(t[0] instanceof Ar)) return !1;
      for (let e = 1, n = t.length; e < n; e++) if (!(t[e] instanceof Ar)) return !1;
      return !0;
    }
    static serializeRequestArguments(t, e) {
      if (this._useMixedArgSerialization(t)) {
        if (t.length > 255) throw new Error(`Cannot serialize ${t.length} RPC arguments: mixed-args frames carry the argument count as a uint8 (max 255)`);
        const n = [];
        for (let i = 0, r = t.length; i < r; i++) {
          const s = t[i];
          if (s instanceof Ar) n[i] = {
            type: 2,
            value: s
          };else if (this._isVSBufferArray(s)) n[i] = {
            type: 5,
            value: s
          };else if (typeof s > "u") n[i] = {
            type: 4
          };else if (s instanceof eIe) {
            const {
              jsonString: o,
              referencedBuffers: a
            } = vEb(s.value, e);
            n[i] = {
              type: 3,
              value: Ar.fromString(o),
              buffers: a
            };
          } else n[i] = {
            type: 1,
            value: Ar.fromString(bEb(s, e))
          };
        }
        return {
          type: 1,
          args: n
        };
      }
      return {
        type: 0,
        args: bEb(t, e)
      };
    }
    static serializeRequest(t, e, n, i, r) {
      switch (i.type) {
        case 0:
          return this._requestJSONArgs(t, e, n, i.args, r);
        case 1:
          return this._requestMixedArgs(t, e, n, i.args, r);
      }
    }
    static _requestJSONArgs(t, e, n, i, r) {
      const s = Ar.fromString(n);
      return Ar.withPooledString(i, o => {
        let a = 0;
        a += N7.sizeUInt8(), a += N7.sizeShortString(s), a += N7.sizeLongString(o);
        const l = N7.alloc(r ? 2 : 1, t, a);
        return l.writeUInt8(e), l.writeShortString(s), l.writeLongString(o), l.buffer;
      });
    }
    static deserializeRequestJSONArgs(t, e) {
      const n = t.readUInt8(),
        i = t.readShortString(),
        r = {
          source: "rpc",
          rpcMethod: `${Tpt(n)}.${i}`,
          rpcPhase: e
        },
        s = tbt(r, () => t.readLongString());
      return {
        rpcId: n,
        method: i,
        args: $Vi(s, null, r)
      };
    }
    static _requestMixedArgs(t, e, n, i, r) {
      const s = Ar.fromString(n);
      let o = 0;
      o += N7.sizeUInt8(), o += N7.sizeShortString(s), o += N7.sizeMixedArray(i);
      const a = N7.alloc(r ? 4 : 3, t, o);
      return a.writeUInt8(e), a.writeShortString(s), a.writeMixedArray(i), a.buffer;
    }
    static deserializeRequestMixedArgs(t, e) {
      const n = t.readUInt8(),
        i = t.readShortString(),
        r = {
          source: "rpc",
          rpcMethod: `${Tpt(n)}.${i}`,
          rpcPhase: e
        },
        s = t.readMixedArray(r),
        o = new Array(s.length);
      for (let a = 0, l = s.length; a < l; a++) {
        const c = s[a];
        typeof c == "string" ? o[a] = $Vi(c, null, r) : o[a] = c;
      }
      return {
        rpcId: n,
        method: i,
        args: o
      };
    }
    static serializeAcknowledged(t) {
      return N7.alloc(5, t, 0).buffer;
    }
    static serializeRequestStarted(t) {
      return N7.alloc(13, t, 0).buffer;
    }
    static serializeCancel(t) {
      return N7.alloc(6, t, 0).buffer;
    }
    static serializeReplyOK(t, e, n) {
      if (typeof e > "u") return this._serializeReplyOKEmpty(t);
      if (e instanceof Ar) return this._serializeReplyOKVSBuffer(t, e);
      if (e instanceof eIe) {
        const {
          jsonString: i,
          referencedBuffers: r
        } = vEb(e.value, n, !0);
        return this._serializeReplyOKJSONWithBuffers(t, i, r);
      } else return this._serializeReplyOKJSON(t, gWc(e, n));
    }
    static _serializeReplyOKEmpty(t) {
      return N7.alloc(7, t, 0).buffer;
    }
    static _serializeReplyOKVSBuffer(t, e) {
      let n = 0;
      n += N7.sizeVSBuffer(e);
      const i = N7.alloc(8, t, n);
      return i.writeVSBuffer(e), i.buffer;
    }
    static deserializeReplyOKVSBuffer(t) {
      return t.readVSBuffer();
    }
    static _serializeReplyOKJSON(t, e) {
      return Ar.withPooledString(e, n => {
        let i = 0;
        i += N7.sizeLongString(n);
        const r = N7.alloc(9, t, i);
        return r.writeLongString(n), r.buffer;
      });
    }
    static _serializeReplyOKJSONWithBuffers(t, e, n) {
      return Ar.withPooledString(e, i => {
        let r = 0;
        r += N7.sizeUInt32, r += N7.sizeLongString(i);
        for (const o of n) r += N7.sizeVSBuffer(o);
        const s = N7.alloc(10, t, r);
        s.writeUInt32(n.length), s.writeLongString(i);
        for (const o of n) s.writeBuffer(o);
        return s.buffer;
      });
    }
    static deserializeReplyOKJSON(t, e) {
      const n = e ? tbt(e, () => t.readLongString()) : t.readLongString();
      return $Vi(n, null, e);
    }
    static deserializeReplyOKJSONWithBuffers(t, e, n) {
      const i = t.readUInt32(),
        r = n ? tbt(n, () => t.readLongString()) : t.readLongString(),
        s = [];
      for (let o = 0; o < i; ++o) s.push(t.readVSBuffer());
      return new eIe(_Eb(r, s, e, n));
    }
    static serializeReplyErr(t, e) {
      const n = e ? gWc(Tbr(e), null) : void 0;
      return typeof n != "string" ? this._serializeReplyErrEmpty(t) : Ar.withPooledString(n, i => {
        let r = 0;
        r += N7.sizeLongString(i);
        const s = N7.alloc(11, t, r);
        return s.writeLongString(i), s.buffer;
      });
    }
    static deserializeReplyErrError(t, e) {
      const n = e ? tbt(e, () => t.readLongString()) : t.readLongString();
      return $Vi(n, null, e);
    }
    static _serializeReplyErrEmpty(t) {
      return N7.alloc(12, t, 0).buffer;
    }
  };
Rs(), rp(), bs();
var qZE = new aa("connected"),
  SWc = 5e3,
  zVi = 3;
function zZE(t) {
  return t instanceof Error ? {
    errorName: t.name
  } : t !== void 0 ? {
    errorType: typeof t
  } : {};
}
function VZE(t) {
  return t?.userInitiated === !0 || t?.waitForCompletion === !0;
}