6810(e, t, n) {
      "use strict";

      const r = t;
      r.bignum = n(9799), r.define = n(2225).define, r.base = n(5475), r.constants = n(9255), r.decoders = n(4575), r.encoders = n(1595);
    },
    2225(e, t, n) {
      "use strict";

      const r = n(1595),
        o = n(4575),
        i = n(1505);
      function s(e, t) {
        this.name = e, this.body = t, this.decoders = {}, this.encoders = {};
      }
      t.define = function (e, t) {
        return new s(e, t);
      }, s.prototype._createNamed = function (e) {
        const t = this.name;
        function n(e) {
          this._initNamed(e, t);
        }
        return i(n, e), n.prototype._initNamed = function (t, n) {
          e.call(this, t, n);
        }, new n(this);
      }, s.prototype._getDecoder = function (e) {
        return e = e || "der", this.decoders.hasOwnProperty(e) || (this.decoders[e] = this._createNamed(o[e])), this.decoders[e];
      }, s.prototype.decode = function (e, t, n) {
        return this._getDecoder(t).decode(e, n);
      }, s.prototype._getEncoder = function (e) {
        return e = e || "der", this.encoders.hasOwnProperty(e) || (this.encoders[e] = this._createNamed(r[e])), this.encoders[e];
      }, s.prototype.encode = function (e, t, n) {
        return this._getEncoder(t).encode(e, n);
      };
    },
    2589(e, t, n) {
      "use strict";

      const r = n(1505),
        o = n(3774).a,
        i = n(129).Buffer;
      function s(e, t) {
        o.call(this, t), i.isBuffer(e) ? (this.base = e, this.offset = 0, this.length = e.length) : this.error("Input not Buffer");
      }
      function a(e, t) {
        if (Array.isArray(e)) this.length = 0, this.value = e.map((function (e) {
          return a.isEncoderBuffer(e) || (e = new a(e, t)), this.length += e.length, e;
        }), this);else if ("number" == typeof e) {
          if (!(0 <= e && e <= 255)) return t.error("non-byte EncoderBuffer value");
          this.value = e, this.length = 1;
        } else if ("string" == typeof e) this.value = e, this.length = i.byteLength(e);else {
          if (!i.isBuffer(e)) return t.error("Unsupported type: " + typeof e);
          this.value = e, this.length = e.length;
        }
      }
      r(s, o), t.t = s, s.isDecoderBuffer = function (e) {
        if (e instanceof s) return !0;
        return "object" == typeof e && i.isBuffer(e.base) && "DecoderBuffer" === e.constructor.name && "number" == typeof e.offset && "number" == typeof e.length && "function" == typeof e.save && "function" == typeof e.restore && "function" == typeof e.isEmpty && "function" == typeof e.readUInt8 && "function" == typeof e.skip && "function" == typeof e.raw;
      }, s.prototype.save = function () {
        return {
          offset: this.offset,
          reporter: o.prototype.save.call(this)
        };
      }, s.prototype.restore = function (e) {
        const t = new s(this.base);
        return t.offset = e.offset, t.length = this.offset, this.offset = e.offset, o.prototype.restore.call(this, e.reporter), t;
      }, s.prototype.isEmpty = function () {
        return this.offset === this.length;
      }, s.prototype.readUInt8 = function (e) {
        return this.offset + 1 <= this.length ? this.base.readUInt8(this.offset++, !0) : this.error(e || "DecoderBuffer overrun");
      }, s.prototype.skip = function (e, t) {
        if (!(this.offset + e <= this.length)) return this.error(t || "DecoderBuffer overrun");
        const n = new s(this.base);
        return n._reporterState = this._reporterState, n.offset = this.offset, n.length = this.offset + e, this.offset += e, n;
      }, s.prototype.raw = function (e) {
        return this.base.slice(e ? e.offset : this.offset, this.length);
      }, t.d = a, a.isEncoderBuffer = function (e) {
        if (e instanceof a) return !0;
        return "object" == typeof e && "EncoderBuffer" === e.constructor.name && "number" == typeof e.length && "function" == typeof e.join;
      }, a.prototype.join = function (e, t) {
        return e || (e = i.alloc(this.length)), t || (t = 0), 0 === this.length || (Array.isArray(this.value) ? this.value.forEach((function (n) {
          n.join(e, t), t += n.length;
        })) : ("number" == typeof this.value ? e[t] = this.value : "string" == typeof this.value ? e.write(this.value, t) : i.isBuffer(this.value) && this.value.copy(e, t), t += this.length)), e;
      };
    },
    5475(e, t, n) {
      "use strict";

      const r = t;
      r.Reporter = n(3774).a, r.DecoderBuffer = n(2589).t, r.EncoderBuffer = n(2589).d, r.Node = n(8259);
    },
    8259(e, t, n) {
      "use strict";

      const r = n(3774).a,
        o = n(2589).d,
        i = n(2589).t,
        s = n(1027),
        a = ["seq", "seqof", "set", "setof", "objid", "bool", "gentime", "utctime", "null_", "enum", "int", "objDesc", "bitstr", "bmpstr", "charstr", "genstr", "graphstr", "ia5str", "iso646str", "numstr", "octstr", "printstr", "t61str", "unistr", "utf8str", "videostr"],
        u = ["key", "obj", "use", "optional", "explicit", "implicit", "def", "choice", "any", "contains"].concat(a);
      function l(e, t, n) {
        const r = {};
        this._baseState = r, r.name = n, r.enc = e, r.parent = t || null, r.children = null, r.tag = null, r.args = null, r.reverseArgs = null, r.choice = null, r.optional = !1, r.any = !1, r.obj = !1, r.use = null, r.useDecoder = null, r.key = null, r.default = null, r.explicit = null, r.implicit = null, r.contains = null, r.parent || (r.children = [], this._wrap());
      }
      e.exports = l;
      const c = ["enc", "parent", "children", "tag", "args", "reverseArgs", "choice", "optional", "any", "obj", "use", "alteredUse", "key", "default", "explicit", "implicit", "contains"];
      l.prototype.clone = function () {
        const e = this._baseState,
          t = {};
        c.forEach((function (n) {
          t[n] = e[n];
        }));
        const n = new this.constructor(t.parent);
        return n._baseState = t, n;
      }, l.prototype._wrap = function () {
        const e = this._baseState;
        u.forEach((function (t) {
          this[t] = function () {
            const n = new this.constructor(this);
            return e.children.push(n), n[t].apply(n, arguments);
          };
        }), this);
      }, l.prototype._init = function (e) {
        const t = this._baseState;
        s(null === t.parent), e.call(this), t.children = t.children.filter((function (e) {
          return e._baseState.parent === this;
        }), this), s.equal(t.children.length, 1, "Root node can have only one child");
      }, l.prototype._useArgs = function (e) {
        const t = this._baseState,
          n = e.filter((function (e) {
            return e instanceof this.constructor;
          }), this);
        e = e.filter((function (e) {
          return !(e instanceof this.constructor);
        }), this), 0 !== n.length && (s(null === t.children), t.children = n, n.forEach((function (e) {
          e._baseState.parent = this;
        }), this)), 0 !== e.length && (s(null === t.args), t.args = e, t.reverseArgs = e.map((function (e) {
          if ("object" != typeof e || e.constructor !== Object) return e;
          const t = {};
          return Object.keys(e).forEach((function (n) {
            n == (0 | n) && (n |= 0);
            const r = e[n];
            t[r] = n;
          })), t;
        })));
      }, ["_peekTag", "_decodeTag", "_use", "_decodeStr", "_decodeObjid", "_decodeTime", "_decodeNull", "_decodeInt", "_decodeBool", "_decodeList", "_encodeComposite", "_encodeStr", "_encodeObjid", "_encodeTime", "_encodeNull", "_encodeInt", "_encodeBool"].forEach((function (e) {
        l.prototype[e] = function () {
          const t = this._baseState;
          throw new Error(e + " not implemented for encoding: " + t.enc);
        };
      })), a.forEach((function (e) {
        l.prototype[e] = function () {
          const t = this._baseState,
            n = Array.prototype.slice.call(arguments);
          return s(null === t.tag), t.tag = e, this._useArgs(n), this;
        };
      })), l.prototype.use = function (e) {
        s(e);
        const t = this._baseState;
        return s(null === t.use), t.use = e, this;
      }, l.prototype.optional = function () {
        return this._baseState.optional = !0, this;
      }, l.prototype.def = function (e) {
        const t = this._baseState;
        return s(null === t.default), t.default = e, t.optional = !0, this;
      }, l.prototype.explicit = function (e) {
        const t = this._baseState;
        return s(null === t.explicit && null === t.implicit), t.explicit = e, this;
      }, l.prototype.implicit = function (e) {
        const t = this._baseState;
        return s(null === t.explicit && null === t.implicit), t.implicit = e, this;
      }, l.prototype.obj = function () {
        const e = this._baseState,
          t = Array.prototype.slice.call(arguments);
        return e.obj = !0, 0 !== t.length && this._useArgs(t), this;
      }, l.prototype.key = function (e) {
        const t = this._baseState;
        return s(null === t.key), t.key = e, this;
      }, l.prototype.any = function () {
        return this._baseState.any = !0, this;
      }, l.prototype.choice = function (e) {
        const t = this._baseState;
        return s(null === t.choice), t.choice = e, this._useArgs(Object.keys(e).map((function (t) {
          return e[t];
        }))), this;
      }, l.prototype.contains = function (e) {
        const t = this._baseState;
        return s(null === t.use), t.contains = e, this;
      }, l.prototype._decode = function (e, t) {
        const n = this._baseState;
        if (null === n.parent) return e.wrapResult(n.children[0]._decode(e, t));
        let r,
          o = n.default,
          s = !0,
          a = null;
        if (null !== n.key && (a = e.enterKey(n.key)), n.optional) {
          let r = null;
          if (null !== n.explicit ? r = n.explicit : null !== n.implicit ? r = n.implicit : null !== n.tag && (r = n.tag), null !== r || n.any) {
            if (s = this._peekTag(e, r, n.any), e.isError(s)) return s;
          } else {
            const r = e.save();
            try {
              null === n.choice ? this._decodeGeneric(n.tag, e, t) : this._decodeChoice(e, t), s = !0;
            } catch (e) {
              s = !1;
            }
            e.restore(r);
          }
        }
        if (n.obj && s && (r = e.enterObject()), s) {
          if (null !== n.explicit) {
            const t = this._decodeTag(e, n.explicit);
            if (e.isError(t)) return t;
            e = t;
          }
          const r = e.offset;
          if (null === n.use && null === n.choice) {
            let t;
            n.any && (t = e.save());
            const r = this._decodeTag(e, null !== n.implicit ? n.implicit : n.tag, n.any);
            if (e.isError(r)) return r;
            n.any ? o = e.raw(t) : e = r;
          }
          if (t && t.track && null !== n.tag && t.track(e.path(), r, e.length, "tagged"), t && t.track && null !== n.tag && t.track(e.path(), e.offset, e.length, "content"), n.any || (o = null === n.choice ? this._decodeGeneric(n.tag, e, t) : this._decodeChoice(e, t)), e.isError(o)) return o;
          if (n.any || null !== n.choice || null === n.children || n.children.forEach((function (n) {
            n._decode(e, t);
          })), n.contains && ("octstr" === n.tag || "bitstr" === n.tag)) {
            const r = new i(o);
            o = this._getUse(n.contains, e._reporterState.obj)._decode(r, t);
          }
        }
        return n.obj && s && (o = e.leaveObject(r)), null === n.key || null === o && !0 !== s ? null !== a && e.exitKey(a) : e.leaveKey(a, n.key, o), o;
      }, l.prototype._decodeGeneric = function (e, t, n) {
        const r = this._baseState;
        return "seq" === e || "set" === e ? null : "seqof" === e || "setof" === e ? this._decodeList(t, e, r.args[0], n) : /str$/.test(e) ? this._decodeStr(t, e, n) : "objid" === e && r.args ? this._decodeObjid(t, r.args[0], r.args[1], n) : "objid" === e ? this._decodeObjid(t, null, null, n) : "gentime" === e || "utctime" === e ? this._decodeTime(t, e, n) : "null_" === e ? this._decodeNull(t, n) : "bool" === e ? this._decodeBool(t, n) : "objDesc" === e ? this._decodeStr(t, e, n) : "int" === e || "enum" === e ? this._decodeInt(t, r.args && r.args[0], n) : null !== r.use ? this._getUse(r.use, t._reporterState.obj)._decode(t, n) : t.error("unknown tag: " + e);
      }, l.prototype._getUse = function (e, t) {
        const n = this._baseState;
        return n.useDecoder = this._use(e, t), s(null === n.useDecoder._baseState.parent), n.useDecoder = n.useDecoder._baseState.children[0], n.implicit !== n.useDecoder._baseState.implicit && (n.useDecoder = n.useDecoder.clone(), n.useDecoder._baseState.implicit = n.implicit), n.useDecoder;
      }, l.prototype._decodeChoice = function (e, t) {
        const n = this._baseState;
        let r = null,
          o = !1;
        return Object.keys(n.choice).some((function (i) {
          const s = e.save(),
            a = n.choice[i];
          try {
            const n = a._decode(e, t);
            if (e.isError(n)) return !1;
            r = {
              type: i,
              value: n
            }, o = !0;
          } catch (t) {
            return e.restore(s), !1;
          }
          return !0;
        }), this), o ? r : e.error("Choice not matched");
      }, l.prototype._createEncoderBuffer = function (e) {
        return new o(e, this.reporter);
      }, l.prototype._encode = function (e, t, n) {
        const r = this._baseState;
        if (null !== r.default && r.default === e) return;
        const o = this._encodeValue(e, t, n);
        return void 0 === o || this._skipDefault(o, t, n) ? void 0 : o;
      }, l.prototype._encodeValue = function (e, t, n) {
        const o = this._baseState;
        if (null === o.parent) return o.children[0]._encode(e, t || new r());
        let i = null;
        if (this.reporter = t, o.optional && void 0 === e) {
          if (null === o.default) return;
          e = o.default;
        }
        let s = null,
          a = !1;
        if (o.any) i = this._createEncoderBuffer(e);else if (o.choice) i = this._encodeChoice(e, t);else if (o.contains) s = this._getUse(o.contains, n)._encode(e, t), a = !0;else if (o.children) s = o.children.map((function (n) {
          if ("null_" === n._baseState.tag) return n._encode(null, t, e);
          if (null === n._baseState.key) return t.error("Child should have a key");
          const r = t.enterKey(n._baseState.key);
          if ("object" != typeof e) return t.error("Child expected, but input is not object");
          const o = n._encode(e[n._baseState.key], t, e);
          return t.leaveKey(r), o;
        }), this).filter((function (e) {
          return e;
        })), s = this._createEncoderBuffer(s);else if ("seqof" === o.tag || "setof" === o.tag) {
          if (!o.args || 1 !== o.args.length) return t.error("Too many args for : " + o.tag);
          if (!Array.isArray(e)) return t.error("seqof/setof, but data is not Array");
          const n = this.clone();
          n._baseState.implicit = null, s = this._createEncoderBuffer(e.map((function (n) {
            const r = this._baseState;
            return this._getUse(r.args[0], e)._encode(n, t);
          }), n));
        } else null !== o.use ? i = this._getUse(o.use, n)._encode(e, t) : (s = this._encodePrimitive(o.tag, e), a = !0);
        if (!o.any && null === o.choice) {
          const e = null !== o.implicit ? o.implicit : o.tag,
            n = null === o.implicit ? "universal" : "context";
          null === e ? null === o.use && t.error("Tag could be omitted only for .use()") : null === o.use && (i = this._encodeComposite(e, a, n, s));
        }
        return null !== o.explicit && (i = this._encodeComposite(o.explicit, !1, "context", i)), i;
      }, l.prototype._encodeChoice = function (e, t) {
        const n = this._baseState,
          r = n.choice[e.type];
        return r || s(!1, e.type + " not found in " + JSON.stringify(Object.keys(n.choice))), r._encode(e.value, t);
      }, l.prototype._encodePrimitive = function (e, t) {
        const n = this._baseState;
        if (/str$/.test(e)) return this._encodeStr(t, e);
        if ("objid" === e && n.args) return this._encodeObjid(t, n.reverseArgs[0], n.args[1]);
        if ("objid" === e) return this._encodeObjid(t, null, null);
        if ("gentime" === e || "utctime" === e) return this._encodeTime(t, e);
        if ("null_" === e) return this._encodeNull();
        if ("int" === e || "enum" === e) return this._encodeInt(t, n.args && n.reverseArgs[0]);
        if ("bool" === e) return this._encodeBool(t);
        if ("objDesc" === e) return this._encodeStr(t, e);
        throw new Error("Unsupported tag: " + e);
      }, l.prototype._isNumstr = function (e) {
        return /^[0-9 ]*$/.test(e);
      }, l.prototype._isPrintstr = function (e) {
        return /^[A-Za-z0-9 '()+,-./:=?]*$/.test(e);
      };
    },
    3774(e, t, n) {
      "use strict";

      const r = n(1505);
      function o(e) {
        this._reporterState = {
          obj: null,
          path: [],
          options: e || {},
          errors: []
        };
      }
      function i(e, t) {
        this.path = e, this.rethrow(t);
      }
      t.a = o, o.prototype.isError = function (e) {
        return e instanceof i;
      }, o.prototype.save = function () {
        const e = this._reporterState;
        return {
          obj: e.obj,
          pathLen: e.path.length
        };
      }, o.prototype.restore = function (e) {
        const t = this._reporterState;
        t.obj = e.obj, t.path = t.path.slice(0, e.pathLen);
      }, o.prototype.enterKey = function (e) {
        return this._reporterState.path.push(e);
      }, o.prototype.exitKey = function (e) {
        const t = this._reporterState;
        t.path = t.path.slice(0, e - 1);
      }, o.prototype.leaveKey = function (e, t, n) {
        const r = this._reporterState;
        this.exitKey(e), null !== r.obj && (r.obj[t] = n);
      }, o.prototype.path = function () {
        return this._reporterState.path.join("/");
      }, o.prototype.enterObject = function () {
        const e = this._reporterState,
          t = e.obj;
        return e.obj = {}, t;
      }, o.prototype.leaveObject = function (e) {
        const t = this._reporterState,
          n = t.obj;
        return t.obj = e, n;
      }, o.prototype.error = function (e) {
        let t;
        const n = this._reporterState,
          r = e instanceof i;
        if (t = r ? e : new i(n.path.map((function (e) {
          return "[" + JSON.stringify(e) + "]";
        })).join(""), e.message || e, e.stack), !n.options.partial) throw t;
        return r || n.errors.push(t), t;
      }, o.prototype.wrapResult = function (e) {
        const t = this._reporterState;
        return t.options.partial ? {
          result: this.isError(e) ? null : e,
          errors: t.errors
        } : e;
      }, r(i, Error), i.prototype.rethrow = function (e) {
        if (this.message = e + " at: " + (this.path || "(shallow)"), Error.captureStackTrace && Error.captureStackTrace(this, i), !this.stack) try {
          throw new Error(this.message);
        } catch (e) {
          this.stack = e.stack;
        }
        return this;
      };
    },
    5716(e, t) {
      "use strict";

      function n(e) {
        const t = {};
        return Object.keys(e).forEach((function (n) {
          (0 | n) == n && (n |= 0);
          const r = e[n];
          t[r] = n;
        })), t;
      }
      t.tagClass = {
        0: "universal",
        1: "application",
        2: "context",
        3: "private"
      }, t.tagClassByName = n(t.tagClass), t.tag = {
        0: "end",
        1: "bool",
        2: "int",
        3: "bitstr",
        4: "octstr",
        5: "null_",
        6: "objid",
        7: "objDesc",
        8: "external",
        9: "real",
        10: "enum",
        11: "embed",
        12: "utf8str",
        13: "relativeOid",
        16: "seq",
        17: "set",
        18: "numstr",
        19: "printstr",
        20: "t61str",
        21: "videostr",
        22: "ia5str",
        23: "utctime",
        24: "gentime",
        25: "graphstr",
        26: "iso646str",
        27: "genstr",
        28: "unistr",
        29: "charstr",
        30: "bmpstr"
      }, t.tagByName = n(t.tag);
    },
    9255(e, t, n) {
      "use strict";

      const r = t;
      r._reverse = function (e) {
        const t = {};
        return Object.keys(e).forEach((function (n) {
          (0 | n) == n && (n |= 0);
          const r = e[n];
          t[r] = n;
        })), t;
      }, r.der = n(5716);
    },
    1260(e, t, n) {
      "use strict";

      const r = n(1505),
        o = n(9799),
        i = n(2589).t,
        s = n(8259),
        a = n(5716);
      function u(e) {
        this.enc = "der", this.name = e.name, this.entity = e, this.tree = new l(), this.tree._init(e.body);
      }
      function l(e) {
        s.call(this, "der", e);
      }
      function c(e, t) {
        let n = e.readUInt8(t);
        if (e.isError(n)) return n;
        const r = a.tagClass[n >> 6],
          o = !(32 & n);
        if (31 & ~n) n &= 31;else {
          let r = n;
          for (n = 0; !(128 & ~r);) {
            if (r = e.readUInt8(t), e.isError(r)) return r;
            n <<= 7, n |= 127 & r;
          }
        }
        return {
          cls: r,
          primitive: o,
          tag: n,
          tagStr: a.tag[n]
        };
      }
      function p(e, t, n) {
        let r = e.readUInt8(n);
        if (e.isError(r)) return r;
        if (!t && 128 === r) return null;
        if (!(128 & r)) return r;
        const o = 127 & r;
        if (o > 4) return e.error("length octect is too long");
        r = 0;
        for (let t = 0; t < o; t++) {
          r <<= 8;
          const t = e.readUInt8(n);
          if (e.isError(t)) return t;
          r |= t;
        }
        return r;
      }
      e.exports = u, u.prototype.decode = function (e, t) {
        return i.isDecoderBuffer(e) || (e = new i(e, t)), this.tree._decode(e, t);
      }, r(l, s), l.prototype._peekTag = function (e, t, n) {
        if (e.isEmpty()) return !1;
        const r = e.save(),
          o = c(e, 'Failed to peek tag: "' + t + '"');
        return e.isError(o) ? o : (e.restore(r), o.tag === t || o.tagStr === t || o.tagStr + "of" === t || n);
      }, l.prototype._decodeTag = function (e, t, n) {
        const r = c(e, 'Failed to decode tag of "' + t + '"');
        if (e.isError(r)) return r;
        let o = p(e, r.primitive, 'Failed to get length of "' + t + '"');
        if (e.isError(o)) return o;
        if (!n && r.tag !== t && r.tagStr !== t && r.tagStr + "of" !== t) return e.error('Failed to match tag: "' + t + '"');
        if (r.primitive || null !== o) return e.skip(o, 'Failed to match body of: "' + t + '"');
        const i = e.save(),
          s = this._skipUntilEnd(e, 'Failed to skip indefinite length body: "' + this.tag + '"');
        return e.isError(s) ? s : (o = e.offset - i.offset, e.restore(i), e.skip(o, 'Failed to match body of: "' + t + '"'));
      }, l.prototype._skipUntilEnd = function (e, t) {
        for (;;) {
          const n = c(e, t);
          if (e.isError(n)) return n;
          const r = p(e, n.primitive, t);
          if (e.isError(r)) return r;
          let o;
          if (o = n.primitive || null !== r ? e.skip(r) : this._skipUntilEnd(e, t), e.isError(o)) return o;
          if ("end" === n.tagStr) break;
        }
      }, l.prototype._decodeList = function (e, t, n, r) {
        const o = [];
        for (; !e.isEmpty();) {
          const t = this._peekTag(e, "end");
          if (e.isError(t)) return t;
          const i = n.decode(e, "der", r);
          if (e.isError(i) && t) break;
          o.push(i);
        }
        return o;
      }, l.prototype._decodeStr = function (e, t) {
        if ("bitstr" === t) {
          const t = e.readUInt8();
          return e.isError(t) ? t : {
            unused: t,
            data: e.raw()
          };
        }
        if ("bmpstr" === t) {
          const t = e.raw();
          if (t.length % 2 == 1) return e.error("Decoding of string type: bmpstr length mismatch");
          let n = "";
          for (let e = 0; e < t.length / 2; e++) n += String.fromCharCode(t.readUInt16BE(2 * e));
          return n;
        }
        if ("numstr" === t) {
          const t = e.raw().toString("ascii");
          return this._isNumstr(t) ? t : e.error("Decoding of string type: numstr unsupported characters");
        }
        if ("octstr" === t) return e.raw();
        if ("objDesc" === t) return e.raw();
        if ("printstr" === t) {
          const t = e.raw().toString("ascii");
          return this._isPrintstr(t) ? t : e.error("Decoding of string type: printstr unsupported characters");
        }
        return /str$/.test(t) ? e.raw().toString() : e.error("Decoding of string type: " + t + " unsupported");
      }, l.prototype._decodeObjid = function (e, t, n) {
        let r;
        const o = [];
        let i = 0,
          s = 0;
        for (; !e.isEmpty();) s = e.readUInt8(), i <<= 7, i |= 127 & s, 128 & s || (o.push(i), i = 0);
        128 & s && o.push(i);
        const a = o[0] / 40 | 0,
          u = o[0] % 40;
        if (r = n ? o : [a, u].concat(o.slice(1)), t) {
          let e = t[r.join(" ")];
          void 0 === e && (e = t[r.join(".")]), void 0 !== e && (r = e);
        }
        return r;
      }, l.prototype._decodeTime = function (e, t) {
        const n = e.raw().toString();
        let r, o, i, s, a, u;
        if ("gentime" === t) r = 0 | n.slice(0, 4), o = 0 | n.slice(4, 6), i = 0 | n.slice(6, 8), s = 0 | n.slice(8, 10), a = 0 | n.slice(10, 12), u = 0 | n.slice(12, 14);else {
          if ("utctime" !== t) return e.error("Decoding " + t + " time is not supported yet");
          r = 0 | n.slice(0, 2), o = 0 | n.slice(2, 4), i = 0 | n.slice(4, 6), s = 0 | n.slice(6, 8), a = 0 | n.slice(8, 10), u = 0 | n.slice(10, 12), r = r < 70 ? 2e3 + r : 1900 + r;
        }
        return Date.UTC(r, o - 1, i, s, a, u, 0);
      }, l.prototype._decodeNull = function () {
        return null;
      }, l.prototype._decodeBool = function (e) {
        const t = e.readUInt8();
        return e.isError(t) ? t : 0 !== t;
      }, l.prototype._decodeInt = function (e, t) {
        const n = e.raw();
        let r = new o(n);
        return t && (r = t[r.toString(10)] || r), r;
      }, l.prototype._use = function (e, t) {
        return "function" == typeof e && (e = e(t)), e._getDecoder("der").tree;
      };
    },
    4575(e, t, n) {
      "use strict";

      const r = t;
      r.der = n(1260), r.pem = n(8701);
    },
    8701(e, t, n) {
      "use strict";

      const r = n(1505),
        o = n(129).Buffer,
        i = n(1260);
      function s(e) {
        i.call(this, e), this.enc = "pem";
      }
      r(s, i), e.exports = s, s.prototype.decode = function (e, t) {
        const n = e.toString().split(/[\r\n]+/g),
          r = t.label.toUpperCase(),
          s = /^-----(BEGIN|END) ([^-]+)-----$/;
        let a = -1,
          u = -1;
        for (let e = 0; e < n.length; e++) {
          const t = n[e].match(s);
          if (null !== t && t[2] === r) {
            if (-1 !== a) {
              if ("END" !== t[1]) break;
              u = e;
              break;
            }
            if ("BEGIN" !== t[1]) break;
            a = e;
          }
        }
        if (-1 === a || -1 === u) throw new Error("PEM section not found for: " + r);
        const l = n.slice(a + 1, u).join("");
        l.replace(/[^a-z0-9+/=]+/gi, "");
        const c = o.from(l, "base64");
        return i.prototype.decode.call(this, c, t);
      };
    },
    9328(e, t, n) {
      "use strict";

      const r = n(1505),
        o = n(129).Buffer,
        i = n(8259),
        s = n(5716);
      function a(e) {
        this.enc = "der", this.name = e.name, this.entity = e, this.tree = new u(), this.tree._init(e.body);
      }
      function u(e) {
        i.call(this, "der", e);
      }
      function l(e) {
        return e < 10 ? "0" + e : e;
      }
      e.exports = a, a.prototype.encode = function (e, t) {
        return this.tree._encode(e, t).join();
      }, r(u, i), u.prototype._encodeComposite = function (e, t, n, r) {
        const i = function (e, t, n, r) {
          let o;
          "seqof" === e ? e = "seq" : "setof" === e && (e = "set");
          if (s.tagByName.hasOwnProperty(e)) o = s.tagByName[e];else {
            if ("number" != typeof e || (0 | e) !== e) return r.error("Unknown tag: " + e);
            o = e;
          }
          if (o >= 31) return r.error("Multi-octet tag encoding unsupported");
          t || (o |= 32);
          return o |= s.tagClassByName[n || "universal"] << 6, o;
        }(e, t, n, this.reporter);
        if (r.length < 128) {
          const e = o.alloc(2);
          return e[0] = i, e[1] = r.length, this._createEncoderBuffer([e, r]);
        }
        let a = 1;
        for (let e = r.length; e >= 256; e >>= 8) a++;
        const u = o.alloc(2 + a);
        u[0] = i, u[1] = 128 | a;
        for (let e = 1 + a, t = r.length; t > 0; e--, t >>= 8) u[e] = 255 & t;
        return this._createEncoderBuffer([u, r]);
      }, u.prototype._encodeStr = function (e, t) {
        if ("bitstr" === t) return this._createEncoderBuffer([0 | e.unused, e.data]);
        if ("bmpstr" === t) {
          const t = o.alloc(2 * e.length);
          for (let n = 0; n < e.length; n++) t.writeUInt16BE(e.charCodeAt(n), 2 * n);
          return this._createEncoderBuffer(t);
        }
        return "numstr" === t ? this._isNumstr(e) ? this._createEncoderBuffer(e) : this.reporter.error("Encoding of string type: numstr supports only digits and space") : "printstr" === t ? this._isPrintstr(e) ? this._createEncoderBuffer(e) : this.reporter.error("Encoding of string type: printstr supports only latin upper and lower case letters, digits, space, apostrophe, left and rigth parenthesis, plus sign, comma, hyphen, dot, slash, colon, equal sign, question mark") : /str$/.test(t) || "objDesc" === t ? this._createEncoderBuffer(e) : this.reporter.error("Encoding of string type: " + t + " unsupported");
      }, u.prototype._encodeObjid = function (e, t, n) {
        if ("string" == typeof e) {
          if (!t) return this.reporter.error("string objid given, but no values map found");
          if (!t.hasOwnProperty(e)) return this.reporter.error("objid not found in values map");
          e = t[e].split(/[\s.]+/g);
          for (let t = 0; t < e.length; t++) e[t] |= 0;
        } else if (Array.isArray(e)) {
          e = e.slice();
          for (let t = 0; t < e.length; t++) e[t] |= 0;
        }
        if (!Array.isArray(e)) return this.reporter.error("objid() should be either array or string, got: " + JSON.stringify(e));
        if (!n) {
          if (e[1] >= 40) return this.reporter.error("Second objid identifier OOB");
          e.splice(0, 2, 40 * e[0] + e[1]);
        }
        let r = 0;
        for (let t = 0; t < e.length; t++) {
          let n = e[t];
          for (r++; n >= 128; n >>= 7) r++;
        }
        const i = o.alloc(r);
        let s = i.length - 1;
        for (let t = e.length - 1; t >= 0; t--) {
          let n = e[t];
          for (i[s--] = 127 & n; (n >>= 7) > 0;) i[s--] = 128 | 127 & n;
        }
        return this._createEncoderBuffer(i);
      }, u.prototype._encodeTime = function (e, t) {
        let n;
        const r = new Date(e);
        return "gentime" === t ? n = [l(r.getUTCFullYear()), l(r.getUTCMonth() + 1), l(r.getUTCDate()), l(r.getUTCHours()), l(r.getUTCMinutes()), l(r.getUTCSeconds()), "Z"].join("") : "utctime" === t ? n = [l(r.getUTCFullYear() % 100), l(r.getUTCMonth() + 1), l(r.getUTCDate()), l(r.getUTCHours()), l(r.getUTCMinutes()), l(r.getUTCSeconds()), "Z"].join("") : this.reporter.error("Encoding " + t + " time is not supported yet"), this._encodeStr(n, "octstr");
      }, u.prototype._encodeNull = function () {
        return this._createEncoderBuffer("");
      }, u.prototype._encodeInt = function (e, t) {
        if ("string" == typeof e) {
          if (!t) return this.reporter.error("String int or enum given, but no values map");
          if (!t.hasOwnProperty(e)) return this.reporter.error("Values map doesn't contain: " + JSON.stringify(e));
          e = t[e];
        }
        if ("number" != typeof e && !o.isBuffer(e)) {
          const t = e.toArray();
          !e.sign && 128 & t[0] && t.unshift(0), e = o.from(t);
        }
        if (o.isBuffer(e)) {
          let t = e.length;
          0 === e.length && t++;
          const n = o.alloc(t);
          return e.copy(n), 0 === e.length && (n[0] = 0), this._createEncoderBuffer(n);
        }
        if (e < 128) return this._createEncoderBuffer(e);
        if (e < 256) return this._createEncoderBuffer([0, e]);
        let n = 1;
        for (let t = e; t >= 256; t >>= 8) n++;
        const r = new Array(n);
        for (let t = r.length - 1; t >= 0; t--) r[t] = 255 & e, e >>= 8;
        return 128 & r[0] && r.unshift(0), this._createEncoderBuffer(o.from(r));
      }, u.prototype._encodeBool = function (e) {
        return this._createEncoderBuffer(e ? 255 : 0);
      }, u.prototype._use = function (e, t) {
        return "function" == typeof e && (e = e(t)), e._getEncoder("der").tree;
      }, u.prototype._skipDefault = function (e, t, n) {
        const r = this._baseState;
        let o;
        if (null === r.default) return !1;
        const i = e.join();
        if (void 0 === r.defaultBuffer && (r.defaultBuffer = this._encodeValue(r.default, t, n).join()), i.length !== r.defaultBuffer.length) return !1;
        for (o = 0; o < i.length; o++) if (i[o] !== r.defaultBuffer[o]) return !1;
        return !0;
      };
    },
    1595(e, t, n) {
      "use strict";

      const r = t;
      r.der = n(9328), r.pem = n(3265);
    },
    3265(e, t, n) {
      "use strict";

      const r = n(1505),
        o = n(9328);
      function i(e) {
        o.call(this, e), this.enc = "pem";
      }
      r(i, o), e.exports = i, i.prototype.encode = function (e, t) {
        const n = o.prototype.encode.call(this, e).toString("base64"),
          r = ["-----BEGIN " + t.label + "-----"];
        for (let e = 0; e < n.length; e += 64) r.push(n.slice(e, e + 64));
        return r.push("-----END " + t.label + "-----"), r.join("\n");
      };
    }