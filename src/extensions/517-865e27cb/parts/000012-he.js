class he extends D {
      settings;
      buffer;
      useReplacer = !1;
      rootSchema;
      constructor(e) {
        super(), this.settings = e;
      }
      write(e, t) {
        this.rootSchema = o.of(e), this.buffer = this._write(this.rootSchema, t);
      }
      flush() {
        const {
          rootSchema: e,
          useReplacer: t
        } = this;
        if (this.rootSchema = void 0, this.useReplacer = !1, e?.isStructSchema() || e?.isDocumentSchema()) {
          if (!t) return JSON.stringify(this.buffer);
          const e = new de();
          return e.replaceInJson(JSON.stringify(this.buffer, e.createReplacer(), 0));
        }
        return this.buffer;
      }
      writeDiscriminatedDocument(e, t) {
        this.write(e, t), "object" == typeof this.buffer && (this.buffer.__type = o.of(e).getName(!0));
      }
      _write(e, t, r) {
        const n = null !== t && "object" == typeof t,
          s = o.of(e);
        if (n) {
          if (s.isStructSchema()) {
            const e = t,
              r = {},
              {
                jsonName: n
              } = this.settings;
            let i;
            n && (i = {});
            let o = 0;
            for (const [t, a] of s.structIterator()) {
              const c = this._write(a, e[t], s);
              if (void 0 !== c) {
                let e = t;
                n && (e = a.getMergedTraits().jsonName ?? t, i[t] = e), r[e] = c, o++;
              }
            }
            if (s.isUnionSchema() && 0 === o) {
              const {
                $unknown: t
              } = e;
              if (Array.isArray(t)) {
                const [e, n] = t;
                "__proto__" === e && K(r), r[e] = this._write(15, n);
              }
            } else if ("string" == typeof e.__type) for (const t in e) {
              const s = e[t],
                o = n ? i[t] ?? t : t;
              o in r || (r[o] = this._write(15, s));
            }
            return r;
          }
          if (Array.isArray(t) && s.isListSchema()) {
            const e = s.getValueSchema(),
              r = [],
              n = !!s.getMergedTraits().sparse;
            for (const s of t) (n || null != s) && r.push(this._write(e, s));
            return r;
          }
          if (s.isMapSchema()) {
            const e = s.getValueSchema(),
              r = {},
              n = !!s.getMergedTraits().sparse;
            for (const s in t) {
              const i = t[s];
              (n || null != i) && ("__proto__" === s && K(r), r[s] = this._write(e, i));
            }
            return r;
          }
          if (t instanceof Uint8Array && s.isBlobSchema()) return s === this.rootSchema ? t : (this.serdeContext?.base64Encoder ?? _)(t);
          if (t instanceof Date && (s.isTimestampSchema() || s.isDocumentSchema())) {
            switch (d(s, this.settings)) {
              case 5:
                return t.toISOString().replace(".000Z", "Z");
              case 6:
                return A(t);
              case 7:
                return t.getTime() / 1e3;
              default:
                return console.warn("Missing timestamp format, using epoch seconds", t), t.getTime() / 1e3;
            }
          }
          t instanceof w && (this.useReplacer = !0);
        }
        if (null !== t || !r?.isStructSchema()) {
          if (s.isStringSchema()) {
            if (void 0 === t && s.isIdempotencyToken()) return T();
            const e = s.getMergedTraits().mediaType;
            if (null != t && e) {
              if ("application/json" === e || e.endsWith("+json")) return v.from(t);
            }
            return t;
          }
          if ("number" == typeof t) return Math.abs(t) === 1 / 0 || isNaN(t) ? String(t) : t;
          if ("string" == typeof t && s.isBlobSchema()) return s === this.rootSchema ? t : (this.serdeContext?.base64Encoder ?? _)(t);
          if ("bigint" == typeof t && (this.useReplacer = !0), s.isDocumentSchema()) {
            if (n) {
              if (t instanceof Uint8Array) return (this.serdeContext?.base64Encoder ?? _)(t);
              const e = Array.isArray(t) ? [] : {};
              for (const r in t) {
                const n = t[r];
                "__proto__" === r && K(e), n instanceof w ? (this.useReplacer = !0, e[r] = n) : e[r] = this._write(s, n);
              }
              return e;
            }
            return structuredClone(t);
          }
          return t;
        }
      }
    }
    class fe extends D {
      settings;
      stringDeserializer;
      constructor(e) {
        super(), this.settings = e, this.stringDeserializer = new m(e);
      }
      setSerdeContext(e) {
        this.serdeContext = e, this.stringDeserializer.setSerdeContext(e);
      }
      read(e, t, r) {
        const n = o.of(e),
          s = n.getMemberSchemas();
        if (n.isStructSchema() && n.isMemberSchema() && !!Object.values(s).find(e => !!e.getMemberTraits().eventPayload)) {
          const e = {},
            r = Object.keys(s)[0];
          return s[r].isBlobSchema() ? e[r] = t : e[r] = this.read(s[r], t), e;
        }
        const i = (this.serdeContext?.utf8Encoder ?? S)(t),
          a = this.parseXml(i);
        return this.readSchema(e, r ? a[r] : a);
      }
      readSchema(e, t) {
        const r = o.of(e);
        if (r.isUnitSchema()) return;
        const n = r.getMergedTraits();
        if (r.isListSchema() && !Array.isArray(t)) return this.readSchema(r, [t]);
        if (null == t) return t;
        if ("object" == typeof t) {
          const e = !!n.xmlFlattened;
          if (r.isListSchema()) {
            const n = r.getValueSchema(),
              s = [],
              i = n.getMergedTraits().xmlName ?? "member",
              o = e ? t : (t[0] ?? t)[i];
            if (null == o) return s;
            const a = Array.isArray(o) ? o : [o];
            for (const e of a) s.push(this.readSchema(n, e));
            return s;
          }
          const s = {};
          if (r.isMapSchema()) {
            const n = r.getKeySchema(),
              i = r.getValueSchema();
            let o;
            o = e ? Array.isArray(t) ? t : [t] : Array.isArray(t.entry) ? t.entry : [t.entry];
            const a = n.getMergedTraits().xmlName ?? "key",
              c = i.getMergedTraits().xmlName ?? "value";
            for (const e of o) {
              const t = e[a],
                r = e[c];
              "__proto__" === t && K(s), s[t] = this.readSchema(i, r);
            }
            return s;
          }
          if (r.isStructSchema()) {
            const e = r.isUnionSchema();
            let n;
            e && (n = new M(t, s));
            for (const [i, o] of r.structIterator()) {
              const r = o.getMergedTraits(),
                a = r.httpPayload ? r.xmlName ?? o.getName() : o.getMemberTraits().xmlName ?? i;
              e && n.mark(a), null != t[a] && (s[i] = this.readSchema(o, t[a]));
            }
            return e && n.writeUnknown(), s;
          }
          if (r.isDocumentSchema()) return t;
          throw new Error(`@aws-sdk/core/protocols - xml deserializer unhandled schema type for ${r.getName(!0)}`);
        }
        return r.isListSchema() ? [] : r.isMapSchema() || r.isStructSchema() ? {} : this.stringDeserializer.read(r, t);
      }
      parseXml(e) {
        if (e.length) {
          let t;
          try {
            t = I(e);
          } catch (t) {
            throw t && "object" == typeof t && Object.defineProperty(t, "$responseBodyText", {
              value: e
            }), t;
          }
          const r = "#text",
            n = Object.keys(t)[0],
            s = t[n];
          return s[r] && (s[n] = s[r], delete s[r]), l(s);
        }
        return {};
      }
    }
    class pe extends D {
      settings;
      buffer;
      constructor(e) {
        super(), this.settings = e;
      }
      write(e, t, r = "") {
        void 0 === this.buffer && (this.buffer = "");
        const n = o.of(e);
        if (r && !r.endsWith(".") && (r += "."), n.isBlobSchema()) ("string" == typeof t || t instanceof Uint8Array) && (this.writeKey(r), this.writeValue((this.serdeContext?.base64Encoder ?? _)(t)));else if (n.isBooleanSchema() || n.isNumericSchema() || n.isStringSchema()) null != t ? (this.writeKey(r), this.writeValue(String(t))) : n.isIdempotencyToken() && (this.writeKey(r), this.writeValue(T()));else if (n.isBigIntegerSchema()) null != t && (this.writeKey(r), this.writeValue(String(t)));else if (n.isBigDecimalSchema()) null != t && (this.writeKey(r), this.writeValue(t instanceof w ? t.string : String(t)));else if (n.isTimestampSchema()) {
          if (t instanceof Date) {
            this.writeKey(r);
            switch (d(n, this.settings)) {
              case 5:
                this.writeValue(t.toISOString().replace(".000Z", "Z"));
                break;
              case 6:
                this.writeValue(A(t));
                break;
              case 7:
                this.writeValue(String(t.getTime() / 1e3));
            }
          }
        } else if (n.isDocumentSchema()) Array.isArray(t) ? this.write(79, t, r) : t instanceof Date ? this.write(4, t, r) : t instanceof Uint8Array ? this.write(21, t, r) : t && "object" == typeof t ? this.write(143, t, r) : (this.writeKey(r), this.writeValue(String(t)));else if (n.isListSchema()) {
          if (Array.isArray(t)) if (0 === t.length) this.settings.serializeEmptyLists && (this.writeKey(r), this.writeValue(""));else {
            const e = n.getValueSchema(),
              s = this.settings.flattenLists || n.getMergedTraits().xmlFlattened;
            let i = 1;
            for (const n of t) {
              if (null == n) continue;
              const t = e.getMergedTraits(),
                o = this.getKey("member", t.xmlName, t.ec2QueryName),
                a = s ? `${r}${i}` : `${r}${o}.${i}`;
              this.write(e, n, a), ++i;
            }
          }
        } else if (n.isMapSchema()) {
          if (t && "object" == typeof t) {
            const e = n.getKeySchema(),
              s = n.getValueSchema(),
              i = n.getMergedTraits().xmlFlattened;
            let o = 1;
            for (const n in t) {
              const a = t[n];
              if (null == a) continue;
              const c = e.getMergedTraits(),
                l = this.getKey("key", c.xmlName, c.ec2QueryName),
                u = i ? `${r}${o}.${l}` : `${r}entry.${o}.${l}`,
                d = s.getMergedTraits(),
                h = this.getKey("value", d.xmlName, d.ec2QueryName),
                f = i ? `${r}${o}.${h}` : `${r}entry.${o}.${h}`;
              this.write(e, n, u), this.write(s, a, f), ++o;
            }
          }
        } else if (n.isStructSchema()) {
          if (t && "object" == typeof t) {
            let e = !1;
            for (const [s, i] of n.structIterator()) {
              if (null == t[s] && !i.isIdempotencyToken()) continue;
              const n = i.getMergedTraits(),
                o = `${r}${this.getKey(s, n.xmlName, n.ec2QueryName, "struct")}`;
              this.write(i, t[s], o), e = !0;
            }
            if (!e && n.isUnionSchema()) {
              const {
                $unknown: e
              } = t;
              if (Array.isArray(e)) {
                const [t, n] = e,
                  s = `${r}${t}`;
                this.write(15, n, s);
              }
            }
          }
        } else if (!n.isUnitSchema()) throw new Error(`@aws-sdk/core/protocols - QuerySerializer unrecognized schema type ${n.getName(!0)}`);
      }
      flush() {
        if (void 0 === this.buffer) throw new Error("@aws-sdk/core/protocols - QuerySerializer cannot flush with nothing written to buffer.");
        const e = this.buffer;
        return delete this.buffer, e;
      }
      getKey(e, t, r, n) {
        const {
          ec2: s,
          capitalizeKeys: i
        } = this.settings;
        if (s && r) return r;
        const o = t ?? e;
        return i && "struct" === n ? o[0].toUpperCase() + o.slice(1) : o;
      }
      writeKey(e) {
        e.endsWith(".") && (e = e.slice(0, e.length - 1)), this.buffer += `&${y(e)}=`;
      }
      writeValue(e) {
        this.buffer += y(e);
      }
    }
    class ge extends h {
      options;
      serializer;
      deserializer;
      mixin = new O();
      constructor(e) {
        super({
          defaultNamespace: e.defaultNamespace,
          errorTypeRegistries: e.errorTypeRegistries
        }), this.options = e;
        const t = {
          timestampFormat: {
            useTrait: !0,
            default: 5
          },
          httpBindings: !1,
          xmlNamespace: e.xmlNamespace,
          serviceNamespace: e.defaultNamespace,
          serializeEmptyLists: !0
        };
        this.serializer = new pe(t), this.deserializer = new fe(t);
      }
      getShapeId() {
        return "aws.protocols#awsQuery";
      }
      setSerdeContext(e) {
        this.serializer.setSerdeContext(e), this.deserializer.setSerdeContext(e);
      }
      getPayloadCodec() {
        throw new Error("AWSQuery protocol has no payload codec.");
      }
      async serializeRequest(e, t, r) {
        const n = await super.serializeRequest(e, t, r);
        n.path.endsWith("/") || (n.path += "/"), n.headers["content-type"] = "application/x-www-form-urlencoded", "unit" !== a(e.input) && n.body || (n.body = "");
        const s = e.name.split("#")[1] ?? e.name;
        return n.body = `Action=${s}&Version=${this.options.version}` + n.body, n.body.endsWith("&") && (n.body = n.body.slice(-1)), n;
      }
      async deserializeResponse(e, t, r) {
        const n = this.deserializer,
          s = o.of(e.output),
          i = {};
        if (r.statusCode >= 300) {
          const s = await u(r.body, t);
          s.byteLength > 0 && Object.assign(i, await n.read(15, s)), await this.handleError(e, t, r, i, this.deserializeMetadata(r));
        }
        for (const e in r.headers) {
          const t = r.headers[e];
          delete r.headers[e], r.headers[e.toLowerCase()] = t;
        }
        const a = e.name.split("#")[1] ?? e.name,
          c = s.isStructSchema() && this.useNestedResult() ? a + "Result" : void 0,
          l = await u(r.body, t);
        return l.byteLength > 0 && Object.assign(i, await n.read(s, l, c)), i.$metadata = this.deserializeMetadata(r), i;
      }
      useNestedResult() {
        return !0;
      }
      async handleError(e, t, r, n, s) {
        const i = this.loadQueryErrorCode(r, n) ?? "Unknown";
        this.mixin.compose(this.compositeErrorRegistry, i, this.options.defaultNamespace);
        const a = this.loadQueryError(n) ?? {},
          c = this.loadQueryErrorMessage(n);
        a.message = c, a.Error = {
          Type: a.Type,
          Code: a.Code,
          Message: c
        };
        const {
            errorSchema: l,
            errorMetadata: u
          } = await this.mixin.getErrorSchemaOrThrowBaseException(i, this.options.defaultNamespace, r, a, s, this.mixin.findQueryCompatibleError),
          d = o.of(l),
          h = new (this.compositeErrorRegistry.getErrorCtor(l) ?? Error)({}),
          f = {
            Type: a.Error.Type,
            Code: a.Error.Code,
            Error: a.Error
          };
        for (const [e, t] of d.structIterator()) {
          const r = t.getMergedTraits().xmlName ?? e,
            s = a[r] ?? n[r];
          f[e] = this.deserializer.readSchema(t, s);
        }
        throw this.mixin.decorateServiceException(Object.assign(h, u, {
          $fault: d.getMergedTraits().error,
          message: c
        }, f), n);
      }
      loadQueryErrorCode(e, t) {
        const r = (t.Errors?.[0]?.Error ?? t.Errors?.Error ?? t.Error)?.Code;
        return void 0 !== r ? r : 404 == e.statusCode ? "NotFound" : void 0;
      }
      loadQueryError(e) {
        return e.Errors?.[0]?.Error ?? e.Errors?.Error ?? e.Error;
      }
      loadQueryErrorMessage(e) {
        const t = this.loadQueryError(e);
        return t?.message ?? t?.Message ?? e.message ?? e.Message ?? "Unknown";
      }
      getDefaultContentType() {
        return "application/x-www-form-urlencoded";
      }
    }
    const me = (e, t) => V(e, t).then(e => {
        if (e.length) {
          let t;
          try {
            t = I(e);
          } catch (t) {
            throw t && "object" == typeof t && Object.defineProperty(t, "$responseBodyText", {
              value: e
            }), t;
          }
          const r = "#text",
            n = Object.keys(t)[0],
            s = t[n];
          return s[r] && (s[n] = s[r], delete s[r]), l(s);
        }
        return {};
      }),
      ye = (e, t) => void 0 !== t?.Error?.Code ? t.Error.Code : void 0 !== t?.Code ? t.Code : 404 == e.statusCode ? "NotFound" : void 0;
    class we extends D {
      settings;
      stringBuffer;
      byteBuffer;
      buffer;
      constructor(e) {
        super(), this.settings = e;
      }
      write(e, t) {
        const r = o.of(e);
        if (r.isStringSchema() && "string" == typeof t) this.stringBuffer = t;else if (r.isBlobSchema()) this.byteBuffer = "byteLength" in t ? t : (this.serdeContext?.base64Decoder ?? b)(t);else {
          this.buffer = this.writeStruct(r, t, void 0);
          const e = r.getMergedTraits();
          e.httpPayload && !e.xmlName && this.buffer.withName(r.getName());
        }
      }
      flush() {
        if (void 0 !== this.byteBuffer) {
          const e = this.byteBuffer;
          return delete this.byteBuffer, e;
        }
        if (void 0 !== this.stringBuffer) {
          const e = this.stringBuffer;
          return delete this.stringBuffer, e;
        }
        const e = this.buffer;
        return this.settings.xmlNamespace && (e?.attributes?.xmlns || e.addAttribute("xmlns", this.settings.xmlNamespace)), delete this.buffer, e.toString();
      }
      writeStruct(e, t, r) {
        const n = e.getMergedTraits(),
          s = e.isMemberSchema() && !n.httpPayload ? e.getMemberTraits().xmlName ?? e.getMemberName() : n.xmlName ?? e.getName();
        if (!s || !e.isStructSchema()) throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write struct with empty name or non-struct, schema=${e.getName(!0)}.`);
        const i = R.of(s),
          [o, a] = this.getXmlnsAttribute(e, r);
        for (const [r, n] of e.structIterator()) {
          const e = t[r];
          if (null != e || n.isIdempotencyToken()) {
            if (n.getMergedTraits().xmlAttribute) {
              i.addAttribute(n.getMergedTraits().xmlName ?? r, this.writeSimple(n, e));
              continue;
            }
            if (n.isListSchema()) this.writeList(n, e, i, a);else if (n.isMapSchema()) this.writeMap(n, e, i, a);else if (n.isStructSchema()) i.addChildNode(this.writeStruct(n, e, a));else {
              const t = R.of(n.getMergedTraits().xmlName ?? n.getMemberName());
              this.writeSimpleInto(n, e, t, a), i.addChildNode(t);
            }
          }
        }
        const {
          $unknown: c
        } = t;
        if (c && e.isUnionSchema() && Array.isArray(c) && 1 === Object.keys(t).length) {
          const [e, r] = c,
            n = R.of(e);
          if ("string" != typeof r) {
            if (!(t instanceof R || t instanceof k)) throw new Error("@aws-sdk - $unknown union member in XML requires value of type string, @aws-sdk/xml-builder::XmlNode or XmlText.");
            i.addChildNode(t);
          }
          this.writeSimpleInto(0, r, n, a), i.addChildNode(n);
        }
        return a && i.addAttribute(o, a), i;
      }
      writeList(e, t, r, n) {
        if (!e.isMemberSchema()) throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member list: ${e.getName(!0)}`);
        const s = e.getMergedTraits(),
          i = e.getValueSchema(),
          o = i.getMergedTraits(),
          a = !!o.sparse,
          c = !!s.xmlFlattened,
          [l, u] = this.getXmlnsAttribute(e, n),
          d = (t, r) => {
            if (i.isListSchema()) this.writeList(i, Array.isArray(r) ? r : [r], t, u);else if (i.isMapSchema()) this.writeMap(i, r, t, u);else if (i.isStructSchema()) {
              const n = this.writeStruct(i, r, u);
              t.addChildNode(n.withName(c ? s.xmlName ?? e.getMemberName() : o.xmlName ?? "member"));
            } else {
              const n = R.of(c ? s.xmlName ?? e.getMemberName() : o.xmlName ?? "member");
              this.writeSimpleInto(i, r, n, u), t.addChildNode(n);
            }
          };
        if (c) for (const e of t) (a || null != e) && d(r, e);else {
          const n = R.of(s.xmlName ?? e.getMemberName());
          u && n.addAttribute(l, u);
          for (const e of t) (a || null != e) && d(n, e);
          r.addChildNode(n);
        }
      }
      writeMap(e, t, r, n, s = !1) {
        if (!e.isMemberSchema()) throw new Error(`@aws-sdk/core/protocols - xml serializer, cannot write non-member map: ${e.getName(!0)}`);
        const i = e.getMergedTraits(),
          o = e.getKeySchema(),
          a = o.getMergedTraits().xmlName ?? "key",
          c = e.getValueSchema(),
          l = c.getMergedTraits(),
          u = l.xmlName ?? "value",
          d = !!l.sparse,
          h = !!i.xmlFlattened,
          [f, p] = this.getXmlnsAttribute(e, n),
          g = (e, t, r) => {
            const n = R.of(a, t),
              [s, i] = this.getXmlnsAttribute(o, p);
            i && n.addAttribute(s, i), e.addChildNode(n);
            let l = R.of(u);
            c.isListSchema() ? this.writeList(c, r, l, p) : c.isMapSchema() ? this.writeMap(c, r, l, p, !0) : c.isStructSchema() ? l = this.writeStruct(c, r, p) : this.writeSimpleInto(c, r, l, p), e.addChildNode(l);
          };
        if (h) for (const n in t) {
          const s = t[n];
          if (d || null != s) {
            const t = R.of(i.xmlName ?? e.getMemberName());
            g(t, n, s), r.addChildNode(t);
          }
        } else {
          let n;
          s || (n = R.of(i.xmlName ?? e.getMemberName()), p && n.addAttribute(f, p), r.addChildNode(n));
          for (const e in t) {
            const i = t[e];
            if (d || null != i) {
              const t = R.of("entry");
              g(t, e, i), (s ? r : n).addChildNode(t);
            }
          }
        }
      }
      writeSimple(e, t) {
        if (null === t) throw new Error("@aws-sdk/core/protocols - (XML serializer) cannot write null value.");
        const r = o.of(e);
        let n = null;
        if (t && "object" == typeof t) if (r.isBlobSchema()) n = (this.serdeContext?.base64Encoder ?? _)(t);else {
          if (!(r.isTimestampSchema() && t instanceof Date)) {
            if (r.isBigDecimalSchema() && t) return t instanceof w ? t.string : String(t);
            throw r.isMapSchema() || r.isListSchema() ? new Error("@aws-sdk/core/protocols - xml serializer, cannot call _write() on List/Map schema, call writeList or writeMap() instead.") : new Error(`@aws-sdk/core/protocols - xml serializer, unhandled schema type for object value and schema: ${r.getName(!0)}`);
          }
          switch (d(r, this.settings)) {
            case 5:
              n = t.toISOString().replace(".000Z", "Z");
              break;
            case 6:
              n = A(t);
              break;
            case 7:
              n = String(t.getTime() / 1e3);
              break;
            default:
              console.warn("Missing timestamp format, using http date", t), n = A(t);
          }
        }
        if ((r.isBooleanSchema() || r.isNumericSchema() || r.isBigIntegerSchema() || r.isBigDecimalSchema()) && (n = String(t)), r.isStringSchema() && (n = void 0 === t && r.isIdempotencyToken() ? T() : String(t)), null === n) throw new Error(`Unhandled schema-value pair ${r.getName(!0)}=${t}`);
        return n;
      }
      writeSimpleInto(e, t, r, n) {
        const s = this.writeSimple(e, t),
          i = o.of(e),
          a = new k(s),
          [c, l] = this.getXmlnsAttribute(i, n);
        l && r.addAttribute(c, l), r.addChildNode(a);
      }
      getXmlnsAttribute(e, t) {
        const r = e.getMergedTraits(),
          [n, s] = r.xmlNamespace ?? [];
        return s && s !== t ? [n ? `xmlns:${n}` : "xmlns", s] : [void 0, void 0];
      }
    }
    class Se extends D {
      settings;
      constructor(e) {
        super(), this.settings = e;
      }
      createSerializer() {
        const e = new we(this.settings);
        return e.setSerdeContext(this.serdeContext), e;
      }
      createDeserializer() {
        const e = new fe(this.settings);
        return e.setSerdeContext(this.serdeContext), e;
      }
    }
    t.AwsQueryProtocol = ge, t.AwsRestJsonProtocol = class extends f {
      serializer;
      deserializer;
      codec;
      mixin = new O();
      constructor({
        defaultNamespace: e,
        errorTypeRegistries: t,
        jsonCodec: r
      }) {
        super({
          defaultNamespace: e,
          errorTypeRegistries: t
        });
        const n = {
          timestampFormat: {
            useTrait: !0,
            default: 7
          },
          httpBindings: !0,
          jsonName: !0
        };
        this.codec = r ?? new ae(n), this.serializer = new p(this.codec.createSerializer(), n), this.deserializer = new g(this.codec.createDeserializer(), n);
      }
      getShapeId() {
        return "aws.protocols#restJson1";
      }
      getPayloadCodec() {
        return this.codec;
      }
      setSerdeContext(e) {
        this.codec.setSerdeContext(e), super.setSerdeContext(e);
      }
      async serializeRequest(e, t, r) {
        const n = await super.serializeRequest(e, t, r),
          s = o.of(e.input);
        if (!n.headers["content-type"]) {
          const e = this.mixin.resolveRestContentType(this.getDefaultContentType(), s);
          e && (n.headers["content-type"] = e);
        }
        return null == n.body && n.headers["content-type"] === this.getDefaultContentType() && (n.body = "{}"), n;
      }
      async deserializeResponse(e, t, r) {
        const n = await super.deserializeResponse(e, t, r),
          s = o.of(e.output);
        for (const [e, t] of s.structIterator()) t.getMemberTraits().httpPayload && !(e in n) && (n[e] = null);
        return n;
      }
      async handleError(e, t, r, n, s) {
        const i = W(r, n) ?? "Unknown";
        this.mixin.compose(this.compositeErrorRegistry, i, this.options.defaultNamespace);
        const {
            errorSchema: a,
            errorMetadata: c
          } = await this.mixin.getErrorSchemaOrThrowBaseException(i, this.options.defaultNamespace, r, n, s),
          l = o.of(a),
          u = n.message ?? n.Message ?? "UnknownError",
          d = new (this.compositeErrorRegistry.getErrorCtor(a) ?? Error)({});
        await this.deserializeHttpMessage(a, t, r, n);
        const h = {},
          f = this.codec.createDeserializer();
        for (const [e, t] of l.structIterator()) {
          const r = t.getMergedTraits().jsonName ?? e;
          h[e] = f.readObject(t, n[r]);
        }
        throw this.mixin.decorateServiceException(Object.assign(d, c, {
          $fault: l.getMergedTraits().error,
          message: u
        }, h), n);
      }
      getDefaultContentType() {
        return "application/json";
      }
    };