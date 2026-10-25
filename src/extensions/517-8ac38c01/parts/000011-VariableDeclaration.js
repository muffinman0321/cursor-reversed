const {
        SmithyRpcV2CborProtocol: n,
        loadSmithyRpcV2CborErrorCode: s
      } = r(2682),
      {
        TypeRegistry: i,
        NormalizedSchema: o,
        deref: a
      } = r(93353),
      {
        decorateServiceException: c,
        getValueFromTextNode: l
      } = r(42997),
      {
        collectBody: u,
        determineTimestampFormat: d,
        RpcProtocol: h,
        HttpBindingProtocol: f,
        HttpInterceptingShapeSerializer: p,
        HttpInterceptingShapeDeserializer: g,
        FromStringShapeDeserializer: m,
        extendedEncodeURIComponent: y
      } = r(73931),
      {
        NumericValue: w,
        toUtf8: S,
        fromBase64: b,
        LazyJsonString: v,
        parseEpochTimestamp: E,
        parseRfc7231DateTime: x,
        parseRfc3339DateTimeWithOffset: N,
        generateIdempotencyToken: T,
        toBase64: _,
        dateToUtcString: A,
        expectUnion: C
      } = r(96851),
      {
        parseXML: I,
        XmlNode: R,
        XmlText: k
      } = r(43409);
    class O {
      queryCompat;
      errorRegistry;
      constructor(e = !1) {
        this.queryCompat = e;
      }
      resolveRestContentType(e, t) {
        const r = t.getMemberSchemas(),
          n = Object.values(r).find(e => !!e.getMergedTraits().httpPayload);
        if (n) {
          const t = n.getMergedTraits().mediaType;
          return t || (n.isStringSchema() ? "text/plain" : n.isBlobSchema() ? "application/octet-stream" : e);
        }
        if (!t.isUnitSchema()) {
          if (Object.values(r).find(e => {
            const {
              httpQuery: t,
              httpQueryParams: r,
              httpHeader: n,
              httpLabel: s,
              httpPrefixHeaders: i
            } = e.getMergedTraits();
            return !t && !r && !n && !s && void 0 === i;
          })) return e;
        }
      }
      async getErrorSchemaOrThrowBaseException(e, t, r, n, s, i) {
        let o = e;
        e.includes("#") && ([, o] = e.split("#"));
        const a = {
          $metadata: s,
          $fault: r.statusCode < 500 ? "client" : "server"
        };
        if (!this.errorRegistry) throw new Error("@aws-sdk/core/protocols - error handler not initialized.");
        try {
          return {
            errorSchema: i?.(this.errorRegistry, o) ?? this.errorRegistry.getSchema(e),
            errorMetadata: a
          };
        } catch (e) {
          n.message = n.message ?? n.Message ?? "UnknownError";
          const t = this.errorRegistry,
            r = t.getBaseException();
          if (r) {
            const e = t.getErrorCtor(r) ?? Error;
            throw this.decorateServiceException(Object.assign(new e({
              name: o
            }), a), n);
          }
          const s = n,
            i = s?.message ?? s?.Message ?? s?.Error?.Message ?? s?.Error?.message;
          throw this.decorateServiceException(Object.assign(new Error(i), {
            name: o
          }, a), n);
        }
      }
      compose(e, t, r) {
        let n = r;
        t.includes("#") && ([n] = t.split("#"));
        const s = i.for(n),
          o = i.for("smithy.ts.sdk.synthetic." + r);
        e.copyFrom(s), e.copyFrom(o), this.errorRegistry = e;
      }
      decorateServiceException(e, t = {}) {
        if (this.queryCompat) {
          const r = e.Message ?? t.Message,
            n = c(e, t);
          r && (n.message = r);
          const s = n.Error ?? {};
          s.Type = n.Error?.Type, s.Code = n.Error?.Code, s.Message = n.Error?.message ?? n.Error?.Message ?? r, n.Error = s;
          const i = n.$metadata.requestId;
          return i && (n.RequestId = i), n;
        }
        return c(e, t);
      }
      setQueryCompatError(e, t) {
        const r = t.headers?.["x-amzn-query-error"];
        if (void 0 !== e && null != r) {
          const [t, n] = r.split(";"),
            s = Object.keys(e),
            i = {
              Code: t,
              Type: n
            };
          e.Code = t, e.Type = n;
          for (let t = 0; t < s.length; t++) {
            const r = s[t];
            i["message" === r ? "Message" : r] = e[r];
          }
          delete i.__type, e.Error = i;
        }
      }
      queryCompatOutput(e, t) {
        e.Error && (t.Error = e.Error), e.Type && (t.Type = e.Type), e.Code && (t.Code = e.Code);
      }
      findQueryCompatibleError(e, t) {
        try {
          return e.getSchema(t);
        } catch (r) {
          return e.find(e => o.of(e).getMergedTraits().awsQueryError?.[0] === t);
        }
      }
    }
    class D {
      serdeContext;
      setSerdeContext(e) {
        this.serdeContext = e;
      }
    }
    class M {
      from;
      to;
      keys;
      constructor(e, t) {
        this.from = e, this.to = t;
        const r = Object.keys(this.from),
          n = new Set(r);
        n.delete("__type"), this.keys = n;
      }
      mark(e) {
        this.keys.delete(e);
      }
      hasUnknown() {
        return 1 === this.keys.size && 0 === Object.keys(this.to).length;
      }
      writeUnknown() {
        if (this.hasUnknown()) {
          const e = this.keys.values().next().value,
            t = this.from[e];
          this.to.$unknown = [e, t];
        }
      }
    }
    let $;
    function P() {
      if (void 0 === $) try {
        if ("function" != typeof Buffer) $ = !1;else {
          const e = JSON.parse(Buffer.from([123, 125]));
          $ = null !== e && "object" == typeof e;
        }
      } catch {
        $ = !1;
      }
      return $;
    }
    function j(e, t, r) {
      if (r?.source) {
        const e = r.source;
        if ("number" == typeof t) {
          return t <= Number.MAX_SAFE_INTEGER && t >= Number.MIN_SAFE_INTEGER ? function (e, t) {
            if (e === String(t)) return !0;
            if (Object.is(t, -0)) return !0;
            if (/[eE]/.test(e)) return L(e) === L(String(t));
            const r = e.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, ""),
              n = String(t);
            if (r === n) return !0;
            if (/[eE]/.test(n)) return r === L(n);
            return !1;
          }(e, t) ? t : new w(e, "bigDecimal") : function (e) {
            const t = e.indexOf(".");
            if (-1 === t) return !1;
            const r = e.search(/[eE]/);
            if (-1 === r) return !0;
            const n = r - t - 1;
            return parseInt(e.slice(r + 1), 10) < n;
          }(e) ? new w(e, "bigDecimal") : /[eE]/.test(e) ? function (e) {
            const t = e.search(/[eE]/),
              r = parseInt(e.slice(t + 1), 10),
              n = e.startsWith("-"),
              s = e.slice(n ? 1 : 0, t),
              i = s.indexOf(".");
            let o, a;
            if (-1 === i) o = s, a = r;else {
              o = s.slice(0, i) + s.slice(i + 1);
              a = r - (s.length - i - 1);
            }
            o = o.replace(/0+$/, "") || "0";
            const c = BigInt(o) * 10n ** BigInt(a + (s.replace(".", "").length - o.length));
            return n ? -c : c;
          }(e) : BigInt(e);
        }
      }
      return t;
    }
    function L(e) {
      const t = e.startsWith("-"),
        r = t ? e.slice(1) : e,
        n = r.search(/[eE]/);
      let s;
      if (-1 === n) s = r;else {
        const e = parseInt(r.slice(n + 1), 10),
          t = r.slice(0, n),
          i = t.indexOf(".");
        let o, a;
        -1 === i ? (o = t, a = t.length) : (o = t.slice(0, i) + t.slice(i + 1), a = i), o = o.replace(/0+$/, "") || "0";
        const c = a + e;
        s = "0" === o ? "0" : c <= 0 ? "0." + "0".repeat(-c) + o : c >= o.length ? o + "0".repeat(c - o.length) : o.slice(0, c) + "." + o.slice(c);
      }
      return s.includes(".") && (s = s.replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "")), (t ? "-" : "") + s;
    }
    const U = Symbol.for("@aws-sdk/reviver");
    function B(e) {
      const t = o.of(e),
        r = t.getSchema();
      if (Array.isArray(r) && t.isStructSchema()) {
        if (U in r) return r[U];
        const e = F(t, new Set());
        return r[U] = e, e;
      }
      return F(t, new Set());
    }
    function F(e, t) {
      const r = e.getSchema();
      if (t.has(r)) return !1;
      if (t.add(r), e.isBigIntegerSchema() || e.isBigDecimalSchema()) return !0;
      if (e.isStructSchema()) {
        for (const [, r] of e.structIterator()) if (F(r, t)) return !0;
      } else if (e.isListSchema() || e.isMapSchema()) {
        if (F(e.getValueSchema(), t)) return !0;
      } else if (e.isDocumentSchema()) return !0;
      return !1;
    }
    const V = (e, t) => u(e, t).then(e => (t?.utf8Encoder ?? S)(e));
    async function z(e, t, r) {
      let n;
      if (P() && "function" == typeof e?.[Symbol.asyncIterator]) {
        const r = await u(e, t);
        "function" == typeof Buffer && (n = Buffer.isBuffer(r) ? r : Buffer.from(r.buffer, r.byteOffset, r.byteLength));
      }
      if (n || (n = await V(e, t)), 0 === n.length) return {};
      const s = r && B(r) ? j : void 0;
      try {
        return JSON.parse(n, s);
      } catch (e) {
        throw "SyntaxError" === e?.name && Object.defineProperty(e, "$responseBodyText", {
          value: "string" == typeof n ? n : n.toString("utf8")
        }), e;
      }
    }
    const q = (e, t) => Object.keys(e).find(e => e.toLowerCase() === t.toLowerCase()),
      H = e => {
        let t = e;
        return "number" == typeof t && (t = t.toString()), t.indexOf(",") >= 0 && (t = t.split(",")[0]), t.indexOf(":") >= 0 && (t = t.split(":")[0]), t.indexOf("#") >= 0 && (t = t.split("#")[1]), t;
      },
      W = (e, t) => X(e, t, ["header", "code", "type"]),
      G = (e, t, r = !1) => X(e, t, r ? ["code", "header", "type"] : ["type", "code", "header"]),
      X = ({
        headers: e
      }, t, r) => {
        for (; r.length > 0;) {
          switch (r.shift()) {
            case "header":
              const r = q(e ?? {}, "x-amzn-errortype");
              if (void 0 !== r) return H(e[r]);
              break;
            case "code":
              const n = q(t ?? {}, "code");
              if (n && void 0 !== t[n]) return H(t[n]);
              break;
            case "type":
              if (void 0 !== t?.__type) return H(t.__type);
          }
        }
      };
    function K(e) {
      Object.defineProperty(e, "__proto__", {
        value: void 0,
        writable: !0,
        enumerable: !0,
        configurable: !0
      });
    }
    class Q extends D {
      settings;
      constructor(e) {
        super(), this.settings = e;
      }
      async read(e, t) {
        const r = B(e) ? j : void 0;
        let n;
        if ("string" == typeof t) {
          if (0 === t.length) return {};
          n = JSON.parse(t, r);
        } else if (t instanceof Uint8Array && P()) {
          if (0 === t.byteLength) return {};
          const e = Buffer.isBuffer(t) ? t : Buffer.from(t.buffer, t.byteOffset, t.byteLength);
          n = JSON.parse(e, r);
        } else n = await z(t, this.serdeContext, e);
        return this._read(e, n);
      }
      readObject(e, t) {
        return this._read(e, t);
      }
      _read(e, t) {
        const r = null !== t && "object" == typeof t,
          n = o.of(e);
        if (r) {
          if (n.isStructSchema()) return this._readStruct(n, t);
          if (Array.isArray(t) && n.isListSchema()) {
            const e = n.getValueSchema();
            if (this.needsTransform(e)) for (let r = 0; r < t.length; ++r) t[r] = this._read(e, t[r]);
            return t;
          }
          if (n.isMapSchema()) {
            const e = n.getValueSchema(),
              r = t;
            if (this.needsTransform(e)) for (const t in r) "__proto__" === t && K(r), r[t] = this._read(e, r[t]);
            return r;
          }
        }
        if (n.isBlobSchema() && "string" == typeof t) return b(t);
        const s = n.getMergedTraits().mediaType;
        if (n.isStringSchema() && "string" == typeof t && s) {
          return "application/json" === s || s.endsWith("+json") ? v.from(t) : t;
        }
        if (n.isTimestampSchema() && null != t) {
          switch (d(n, this.settings)) {
            case 5:
              return N(t);
            case 6:
              return x(t);
            case 7:
              return E(t);
            default:
              return console.warn("Missing timestamp format, parsing value with Date constructor:", t), new Date(t);
          }
        }
        if (n.isBigIntegerSchema() && ("number" == typeof t || "string" == typeof t)) return BigInt(t);
        if (n.isBigDecimalSchema() && null != t) {
          if (t instanceof w) return t;
          const e = t;
          return "bigDecimal" === e.type && "string" in e ? new w(e.string, e.type) : new w(String(t), "bigDecimal");
        }
        if (n.isNumericSchema() && "string" == typeof t) {
          switch (t) {
            case "Infinity":
              return 1 / 0;
            case "-Infinity":
              return -1 / 0;
            case "NaN":
              return NaN;
          }
          return t;
        }
        if (n.isDocumentSchema() && r) if (Array.isArray(t)) for (let e = 0; e < t.length; ++e) {
          const r = t[e];
          r instanceof w || (t[e] = this._read(n, r));
        } else {
          const e = t;
          for (const t in e) {
            "__proto__" === t && K(e);
            const r = e[t];
            r instanceof w || (e[t] = this._read(n, r));
          }
        }
        return t;
      }
      _readStruct(e, t) {
        const r = e.isUnionSchema(),
          n = {};
        let s;
        const i = "string" == typeof t.__type,
          {
            jsonName: o
          } = this.settings;
        let a;
        o && i && (s = {}), r && (a = new M(t, n));
        for (const [c, l] of e.structIterator()) {
          let e = c;
          o && (e = l.getMergedTraits().jsonName ?? e, i && (s[e] = c)), r && a.mark(e), null != t[e] && (n[c] = this._read(l, t[e]));
        }
        if (r) a.writeUnknown();else if (i) for (const e in t) {
          const r = t[e],
            i = o ? s[e] ?? e : e;
          i in n || (n[i] = r);
        }
        return n;
      }
      needsTransform(e) {
        return !!(e.isBlobSchema() || e.isTimestampSchema() || e.isBigIntegerSchema() || e.isBigDecimalSchema()) || !!(e.isDocumentSchema() || e.isStructSchema() || e.isListSchema() || e.isMapSchema()) || !(!e.isStringSchema() || !e.getMergedTraits().mediaType);
      }
    }
    class J extends Uint8Array {
      string = null;
      static allocUnsafe(e) {
        if ("function" == typeof Buffer) {
          const t = Buffer.allocUnsafe(e);
          return new J(t.buffer, t.byteOffset, t.byteLength);
        }
        return new J(e);
      }
      toString() {
        return this.s();
      }
      valueOf() {
        return this.s();
      }
      includes(e, t) {
        return "string" == typeof e ? this.s().includes(e, t) : Uint8Array.prototype.includes.call(this, e, t);
      }
      indexOf(e, t) {
        return "string" == typeof e ? this.s().indexOf(e, t) : Uint8Array.prototype.indexOf.call(this, e, t);
      }
      lastIndexOf(e, t) {
        if ("string" == typeof e) return this.s().lastIndexOf(e, t);
        const r = Uint8Array.prototype.lastIndexOf;
        return void 0 !== t ? r.call(this, e, t) : r.call(this, e);
      }
      startsWith(e, t) {
        return this.s().startsWith(e, t);
      }
      endsWith(e, t) {
        return this.s().endsWith(e, t);
      }
      match(e) {
        return this.s().match(e);
      }
      replace(e, t) {
        return this.s().replace(e, t);
      }
      search(e) {
        return this.s().search(e);
      }
      split(e, t) {
        return this.s().split(e, t);
      }
      substring(e, t) {
        return this.s().substring(e, t);
      }
      trim() {
        return this.s().trim();
      }
      trimStart() {
        return this.s().trimStart();
      }
      trimEnd() {
        return this.s().trimEnd();
      }
      charAt(e) {
        return this.s().charAt(e);
      }
      charCodeAt(e) {
        return this.s().charCodeAt(e);
      }
      padStart(e, t) {
        return this.s().padStart(e, t);
      }
      padEnd(e, t) {
        return this.s().padEnd(e, t);
      }
      repeat(e) {
        return this.s().repeat(e);
      }
      toUpperCase() {
        return this.s().toUpperCase();
      }
      toLowerCase() {
        return this.s().toLowerCase();
      }
      s() {
        if (null == this.string) {
          const e = Date.now();
          e > Z + 6e4 && (console.warn("@aws-sdk/core/protocols - WARN - JsonCodec2: you have called a string method on a Uint8Array request body. It has been automatically converted to string. In a future version this will throw an error."), Z = e), this.string = S(this);
        }
        return this.string;
      }
    }
    var Z = 0;
    const Y = new TextEncoder(),
      ee = 34,
      te = new Uint8Array([116, 114, 117, 101]),
      re = new Uint8Array([102, 97, 108, 115, 101]),
      ne = new Uint8Array([110, 117, 108, 108]),
      se = new Array(128).fill(null);
    se[8] = "b", se[9] = "t", se[10] = "n", se[12] = "f", se[13] = "r", se[34] = '"', se[92] = "\\";
    for (let e = 0; e < 32; e++) null === se[e] && (se[e] = "u00" + e.toString(16).padStart(2, "0"));
    function ie(e) {
      return J.allocUnsafe(e);
    }
    class oe extends D {
      settings;
      json;
      i = 0;
      rootSchema;
      rawValue;
      passthrough = !1;
      constructor(e) {
        super(), this.settings = e, this.json = ie(2048);
      }
      write(e, t) {
        this.i = 0, this.rawValue = t, this.rootSchema = o.of(e), this.passthrough = this.rootSchema.isBlobSchema() || this.rootSchema.isStringSchema(), this.passthrough || this.writeValue(this.rootSchema, t, void 0);
      }
      writeDiscriminatedDocument(e, t) {
        this.i = 0, this.rootSchema = o.of(e);
        const r = this.rootSchema;
        if (r.isStructSchema() && null != t && "object" == typeof t) {
          this.writeValue(r, t, void 0);
          const e = `"__type":"${r.getName(!0) ?? "Unknown"}",`,
            n = e.length;
          this.ensure(n), this.json.copyWithin(1 + n, 1, this.i), Y.encodeInto(e, this.json.subarray(1)), this.i += n;
        } else this.writeValue(r, t, void 0);
      }
      flush() {
        this.rootSchema = void 0;
        const e = this.i;
        this.i = 0;
        const t = this.rawValue;
        if (this.rawValue = void 0, 0 === e) return t;
        const r = this.json.subarray(0, e);
        return this.json = ie(2048), r;
      }
      ensure(e) {
        const {
          i: t,
          json: r
        } = this;
        if (t + e > r.length) {
          let n = 2 * r.length;
          for (; n < t + e;) n *= 2;
          const s = ie(n);
          s.set(this.json), this.json = s;
        }
      }
      writeAscii(e) {
        const t = e.length;
        this.ensure(t);
        let {
          i: r,
          json: n
        } = this;
        for (let s = 0; s < t; ++s) n[r] = e.charCodeAt(s), r += 1;
        this.i = r;
      }
      writeAsciiQuoted(e) {
        const t = e.length;
        this.ensure(t + 4);
        let {
          json: r,
          i: n
        } = this;
        r[n++] = ee;
        for (let s = 0; s < t; ++s) r[n++] = e.charCodeAt(s);
        r[n++] = ee, this.i = n;
      }
      writeJsonString(e) {
        this.ensure(3 * e.length + 2), this.json[this.i++] = ee;
        const t = e.length;
        for (let r = 0; r < t; ++r) {
          const n = e.charCodeAt(r);
          if (n > 34 && n < 92) this.json[this.i++] = n;else if (n < 128) {
            const e = se[n];
            if (null !== e) {
              this.ensure(e.length + 1), this.json[this.i++] = 92;
              for (let t = 0; t < e.length; t++) this.json[this.i++] = e.charCodeAt(t);
            } else this.json[this.i++] = n;
          } else if (n >= 55296 && n <= 56319) {
            const s = r + 1 < t ? e.charCodeAt(r + 1) : 0;
            if (s >= 56320 && s <= 57343) {
              this.ensure(4);
              const {
                written: t
              } = Y.encodeInto(e.substring(r, r + 2), this.json.subarray(this.i));
              this.i += t, ++r;
            } else this.ensure(6), this.writeUnicodeEscape(n);
          } else if (n >= 56320 && n <= 57343) this.ensure(6), this.writeUnicodeEscape(n);else {
            let {
              i: e,
              json: t
            } = this;
            n < 2048 ? (t[e++] = 192 | n >> 6, t[e++] = 128 | 63 & n) : (t[e++] = 224 | n >> 12, t[e++] = 128 | n >> 6 & 63, t[e++] = 128 | 63 & n), this.i = e;
          }
        }
        this.json[this.i++] = ee;
      }
      writeUnicodeEscape(e) {
        let {
          json: t,
          i: r
        } = this;
        t[r++] = 92, t[r++] = 117;
        const n = e.toString(16).padStart(4, "0");
        for (let e = 0; e < 4; ++e) t[r++] = n.charCodeAt(e);
        this.i = r;
      }
      static B64 = (() => {
        const e = new Uint8Array(64);
        for (let t = 0; t < 64; ++t) e[t] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charCodeAt(t);
        return e;
      })();
      writeBase64(e) {
        const t = 4 * Math.ceil(e.length / 3);
        this.ensure(t + 2);
        const r = this.json,
          n = oe.B64;
        let s = this.i;
        r[s++] = ee;
        const i = e.length,
          o = i % 3,
          a = i - o;
        for (let t = 0; t < a; t += 3) {
          const i = e[t],
            o = e[t + 1],
            a = e[t + 2];
          r[s++] = n[i >> 2], r[s++] = n[(3 & i) << 4 | o >> 4], r[s++] = n[(15 & o) << 2 | a >> 6], r[s++] = n[63 & a];
        }
        if (2 === o) {
          const t = e[a],
            i = e[a + 1];
          r[s++] = n[t >> 2], r[s++] = n[(3 & t) << 4 | i >> 4], r[s++] = n[(15 & i) << 2], r[s++] = 61;
        } else if (1 === o) {
          const t = e[a];
          r[s++] = n[t >> 2], r[s++] = n[(3 & t) << 4], r[s++] = 61, r[s++] = 61;
        }
        r[s++] = ee, this.i = s;
      }
      writeValue(e, t, r) {
        if (null == t) {
          if (r?.isStructSchema()) {
            if (void 0 === t) {
              if (o.of(e).isIdempotencyToken()) return void this.writeAsciiQuoted(T());
            }
            return;
          }
          return this.ensure(4), this.json.set(ne, this.i), void (this.i += 4);
        }
        const n = o.of(e),
          s = "object" == typeof t;
        if (n.isStringSchema()) {
          const e = n.getMergedTraits().mediaType;
          if (e) {
            if ("application/json" === e || e.endsWith("+json")) return void this.writeJsonString(v.from(t).toString());
          }
        }
        if (s) {
          if (n.isStructSchema()) return void this.writeStruct(n, t);
          if (Array.isArray(t) && (n.isListSchema() || n.isDocumentSchema())) return void this.writeList(n, t, n.isDocumentSchema());
          if (n.isMapSchema()) return void this.writeMap(n, t, !1);
          if (t instanceof Uint8Array && (n.isBlobSchema() || n.isDocumentSchema())) return void this.writeBase64(t);
          if (t instanceof Date && (n.isTimestampSchema() || n.isDocumentSchema())) return void this.writeTimestamp(n, t);
          if (t instanceof w) return void this.writeAscii(t.string);
          if (n.isDocumentSchema()) return void (Array.isArray(t) ? this.writeList(n, t, !0) : this.writeMap(n, t, !0));
          const e = JSON.stringify(t);
          this.writeAscii(e);
        } else if ("string" != typeof t) {
          if ("number" != typeof t) {
            if ("boolean" == typeof t) {
              this.ensure(5);
              let {
                i: e,
                json: r
              } = this;
              return t ? (r.set(te, e), e += 4) : (r.set(re, e), e += 5), void (this.i = e);
            }
            "bigint" != typeof t ? this.writeAscii(String(t)) : this.writeAscii(t.toString());
          } else {
            if (Math.abs(t) === 1 / 0 || Number.isNaN(t)) return void this.writeAsciiQuoted(String(t));
            const e = String(t);
            this.writeAscii(e);
          }
        } else {
          if (n.isBlobSchema()) {
            const e = (this.serdeContext?.base64Encoder ?? _)(t);
            return void this.writeAsciiQuoted(e);
          }
          this.writeJsonString(t);
        }
      }
      writeStruct(e, t) {
        this.ensure(2), this.json[this.i++] = 123;
        let r = !1;
        const n = "string" == typeof t.__type;
        let s;
        n && (s = new Set());
        for (const [n, i] of e.structIterator()) {
          const o = t[n];
          if (null == o && !i.isIdempotencyToken()) continue;
          r && (this.ensure(1), this.json[this.i++] = 44), r = !0;
          const a = this.settings.jsonName ? i.getMergedTraits().jsonName ?? n : n;
          s && (s.add(n), s.add(a)), this.writeAsciiQuoted(a), this.json[this.i++] = 58, this.writeValue(i, o, e);
        }
        if (!r && e.isUnionSchema()) {
          const {
            $unknown: r
          } = t;
          if (Array.isArray(r)) {
            const [t, n] = r;
            this.writeAsciiQuoted(t), this.ensure(1), this.json[this.i++] = 58, this.writeValue(15, n, e);
          }
        } else if (n) for (const e in t) {
          if (s.has(e)) continue;
          s.add(e);
          const n = t[e];
          r && (this.ensure(1), this.json[this.i++] = 44), r = !0, this.writeAsciiQuoted(e), this.ensure(1), this.json[this.i++] = 58, this.writeValue(15, n, void 0);
        }
        this.ensure(1), this.json[this.i++] = 125;
      }
      writeList(e, t, r) {
        const n = !!e.getMergedTraits().sparse,
          s = e.getValueSchema();
        if (!r && (s.isStringSchema() || s.isNumericSchema() || s.isBooleanSchema())) {
          let e,
            r = !1;
          for (let e = 0; e < t.length; ++e) {
            const s = t[e];
            if (Number.isNaN(s) || s === 1 / 0 || s === -1 / 0 || null == s && !n) {
              r = !0;
              break;
            }
          }
          if (r) {
            const r = [];
            for (let e = 0; e < t.length; ++e) {
              const s = t[e];
              (null != s || n) && (Number.isNaN(s) || s === 1 / 0 || s === -1 / 0 ? r.push(String(s)) : r.push(s));
            }
            e = JSON.stringify(r);
          } else e = JSON.stringify(t);
          return this.ensure(3 * e.length), void (this.i += Y.encodeInto(e, this.json.subarray(this.i)).written);
        }
        this.ensure(2), this.json[this.i++] = 91;
        let i = !1;
        for (let e = 0; e < t.length; ++e) {
          const o = t[e];
          (r ? void 0 !== o : null != o || n) && (i && (this.ensure(1), this.json[this.i++] = 44), this.writeValue(s, o, void 0), i = !0);
        }
        this.ensure(1), this.json[this.i++] = 93;
      }
      writeMap(e, t, r) {
        const n = !!e.getMergedTraits().sparse,
          s = e.getValueSchema();
        if (!r && (s.isStringSchema() || s.isNumericSchema() || s.isBooleanSchema())) {
          let e;
          for (const r in t) {
            const s = t[r];
            Number.isNaN(s) || s === 1 / 0 || s === -1 / 0 ? ((e ??= {})[r] = s, t[r] = String(s)) : null !== s || n || ((e ??= {})[r] = null, t[r] = void 0);
          }
          const r = JSON.stringify(t);
          return e && Object.assign(t, e), this.ensure(3 * r.length), void (this.i += Y.encodeInto(r, this.json.subarray(this.i)).written);
        }
        this.ensure(2), this.json[this.i++] = 123;
        let i = !0;
        for (const e in t) {
          const o = t[e];
          (r ? void 0 !== o : null != o || n) && (i || (this.ensure(1), this.json[this.i++] = 44), i = !1, this.writeJsonString(e), this.ensure(1), this.json[this.i++] = 58, this.writeValue(s, o, void 0));
        }
        this.ensure(1), this.json[this.i++] = 125;
      }
      writeTimestamp(e, t) {
        switch (d(e, this.settings)) {
          case 5:
            {
              const e = t.toISOString().replace(".000Z", "Z");
              return void this.writeAsciiQuoted(e);
            }
          case 6:
            return void this.writeAsciiQuoted(A(t));
          case 7:
            {
              const e = String(t.getTime() / 1e3);
              return void this.writeAscii(e);
            }
          default:
            {
              const e = String(t.getTime() / 1e3);
              return void this.writeAscii(e);
            }
        }
      }
    }
    class ae extends D {
      settings;
      constructor(e) {
        super(), this.settings = e;
      }
      createSerializer() {
        const e = new oe(this.settings);
        return e.setSerdeContext(this.serdeContext), e;
      }
      createDeserializer() {
        const e = new Q(this.settings);
        return e.setSerdeContext(this.serdeContext), e;
      }
    }
    class ce extends h {
      serializer;
      deserializer;
      serviceTarget;
      codec;
      mixin;
      awsQueryCompatible;
      constructor({
        defaultNamespace: e,
        errorTypeRegistries: t,
        serviceTarget: r,
        awsQueryCompatible: n,
        jsonCodec: s
      }) {
        super({
          defaultNamespace: e,
          errorTypeRegistries: t
        }), this.serviceTarget = r, this.codec = s ?? new ae({
          timestampFormat: {
            useTrait: !0,
            default: 7
          },
          jsonName: !1
        }), this.serializer = this.codec.createSerializer(), this.deserializer = this.codec.createDeserializer(), this.awsQueryCompatible = !!n, this.mixin = new O(this.awsQueryCompatible);
      }
      async serializeRequest(e, t, r) {
        const n = await super.serializeRequest(e, t, r);
        return n.path.endsWith("/") || (n.path += "/"), n.headers["content-type"] = `application/x-amz-json-${this.getJsonRpcVersion()}`, n.headers["x-amz-target"] = `${this.serviceTarget}.${e.name}`, this.awsQueryCompatible && (n.headers["x-amzn-query-mode"] = "true"), "unit" !== a(e.input) && n.body || (n.body = "{}"), n;
      }
      getPayloadCodec() {
        return this.codec;
      }
      async handleError(e, t, r, n, s) {
        const {
          awsQueryCompatible: i
        } = this;
        i && this.mixin.setQueryCompatError(n, r);
        const a = G(r, n, i) ?? "Unknown";
        this.mixin.compose(this.compositeErrorRegistry, a, this.options.defaultNamespace);
        const {
            errorSchema: c,
            errorMetadata: l
          } = await this.mixin.getErrorSchemaOrThrowBaseException(a, this.options.defaultNamespace, r, n, s, i ? this.mixin.findQueryCompatibleError : void 0),
          u = o.of(c),
          d = n.message ?? n.Message ?? "UnknownError",
          h = new (this.compositeErrorRegistry.getErrorCtor(c) ?? Error)({}),
          f = {},
          p = this.codec.createDeserializer();
        for (const [e, t] of u.structIterator()) null != n[e] && (f[e] = p.readObject(t, n[e]));
        throw i && this.mixin.queryCompatOutput(n, f), this.mixin.decorateServiceException(Object.assign(h, l, {
          $fault: u.getMergedTraits().error,
          message: d
        }, f), n);
      }
    }
    class le extends D {
      settings;
      constructor(e) {
        super(), this.settings = e;
      }
      async read(e, t) {
        const r = B(e) ? j : void 0;
        return this._read(e, "string" == typeof t ? JSON.parse(t, r) : await z(t, this.serdeContext, e));
      }
      readObject(e, t) {
        return this._read(e, t);
      }
      _read(e, t) {
        const r = null !== t && "object" == typeof t,
          n = o.of(e);
        if (r) {
          if (n.isStructSchema()) {
            const e = t,
              r = n.isUnionSchema(),
              s = {};
            let i;
            const {
              jsonName: o
            } = this.settings;
            let a;
            o && (i = {}), r && (a = new M(e, s));
            for (const [t, c] of n.structIterator()) {
              let n = t;
              o && (n = c.getMergedTraits().jsonName ?? n, i[n] = t), r && a.mark(n), null != e[n] && (s[t] = this._read(c, e[n]));
            }
            if (r) a.writeUnknown();else if ("string" == typeof e.__type) for (const t in e) {
              const r = e[t],
                n = o ? i[t] ?? t : t;
              n in s || (s[n] = r);
            }
            return s;
          }
          if (Array.isArray(t) && n.isListSchema()) {
            const e = n.getValueSchema(),
              r = [];
            for (const n of t) r.push(this._read(e, n));
            return r;
          }
          if (n.isMapSchema()) {
            const e = n.getValueSchema(),
              r = {};
            for (const n in t) "__proto__" === n && K(r), r[n] = this._read(e, t[n]);
            return r;
          }
        }
        if (n.isBlobSchema() && "string" == typeof t) return b(t);
        const s = n.getMergedTraits().mediaType;
        if (n.isStringSchema() && "string" == typeof t && s) {
          return "application/json" === s || s.endsWith("+json") ? v.from(t) : t;
        }
        if (n.isTimestampSchema() && null != t) {
          switch (d(n, this.settings)) {
            case 5:
              return N(t);
            case 6:
              return x(t);
            case 7:
              return E(t);
            default:
              return console.warn("Missing timestamp format, parsing value with Date constructor:", t), new Date(t);
          }
        }
        if (n.isBigIntegerSchema() && ("number" == typeof t || "string" == typeof t)) return BigInt(t);
        if (n.isBigDecimalSchema() && null != t) {
          if (t instanceof w) return t;
          const e = t;
          return "bigDecimal" === e.type && "string" in e ? new w(e.string, e.type) : new w(String(t), "bigDecimal");
        }
        if (n.isNumericSchema() && "string" == typeof t) {
          switch (t) {
            case "Infinity":
              return 1 / 0;
            case "-Infinity":
              return -1 / 0;
            case "NaN":
              return NaN;
          }
          return t;
        }
        if (n.isDocumentSchema()) {
          if (r) {
            const e = Array.isArray(t) ? [] : {};
            for (const r in t) {
              "__proto__" === r && K(e);
              const s = t[r];
              e[r] = s instanceof w ? s : this._read(n, s);
            }
            return e;
          }
          return structuredClone(t);
        }
        return t;
      }
    }
    const ue = String.fromCharCode(925);
    class de {
      values = new Map();
      counter = 0;
      stage = 0;
      createReplacer() {
        if (1 === this.stage) throw new Error("@aws-sdk/core/protocols - JsonReplacer already created.");
        if (2 === this.stage) throw new Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
        return this.stage = 1, (e, t) => {
          if (t instanceof w) {
            const e = ue + "nv" + this.counter++ + "_" + t.string;
            return this.values.set(`"${e}"`, t.string), e;
          }
          if ("bigint" == typeof t) {
            const e = t.toString(),
              r = ue + "b" + this.counter++ + "_" + e;
            return this.values.set(`"${r}"`, e), r;
          }
          return t;
        };
      }
      replaceInJson(e) {
        if (0 === this.stage) throw new Error("@aws-sdk/core/protocols - JsonReplacer not created yet.");
        if (2 === this.stage) throw new Error("@aws-sdk/core/protocols - JsonReplacer exhausted.");
        if (this.stage = 2, 0 === this.counter) return e;
        for (const [t, r] of this.values) e = e.replace(t, r);
        return e;
      }
    }