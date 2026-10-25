var ha = g(De => {
    "use strict";

    var jg = De && De.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      Fg = De && De.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Ug = De && De.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && jg(e, t, n);
        return Fg(e, t), e;
      };
    Object.defineProperty(De, "__esModule", {
      value: !0
    });
    De.multiInject = void 0;
    var qg = Ug(U()),
      Gg = wi(),
      Wg = (0, Gg.injectBase)(qg.MULTI_INJECT_TAG);
    De.multiInject = Wg;
  });
  var ga = g(ke => {
    "use strict";

    var Vg = ke && ke.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      $g = ke && ke.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      Hg = ke && ke.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Vg(e, t, n);
        return $g(e, t), e;
      };
    Object.defineProperty(ke, "__esModule", {
      value: !0
    });
    ke.targetName = void 0;
    var Kg = Hg(U()),
      Yg = ye(),
      zg = We();
    function Jg(t) {
      return function (e, n, r) {
        var i = new Yg.Metadata(Kg.NAME_TAG, t);
        (0, zg.tagParameter)(e, n, r, i);
      };
    }
    ke.targetName = Jg;
  });
  var Si = g(Jn => {
    "use strict";

    Object.defineProperty(Jn, "__esModule", {
      value: !0
    });
    Jn.propertyEventDecorator = void 0;
    var Xg = ye();
    function Qg(t, e) {
      return function () {
        return function (n, r) {
          var i = new Xg.Metadata(t, r);
          if (Reflect.hasOwnMetadata(t, n.constructor)) throw new Error(e);
          Reflect.defineMetadata(t, i, n.constructor);
        };
      };
    }
    Jn.propertyEventDecorator = Qg;
  });
  var ya = g(Be => {
    "use strict";

    var Zg = Be && Be.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      em = Be && Be.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      ma = Be && Be.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && Zg(e, t, n);
        return em(e, t), e;
      };
    Object.defineProperty(Be, "__esModule", {
      value: !0
    });
    Be.postConstruct = void 0;
    var tm = ma(Y()),
      nm = ma(U()),
      rm = Si(),
      im = (0, rm.propertyEventDecorator)(nm.POST_CONSTRUCT, tm.MULTIPLE_POST_CONSTRUCT_METHODS);
    Be.postConstruct = im;
  });
  var va = g(Le => {
    "use strict";

    var om = Le && Le.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      sm = Le && Le.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      _a = Le && Le.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && om(e, t, n);
        return sm(e, t), e;
      };
    Object.defineProperty(Le, "__esModule", {
      value: !0
    });
    Le.preDestroy = void 0;
    var am = _a(Y()),
      um = _a(U()),
      cm = Si(),
      lm = (0, cm.propertyEventDecorator)(um.PRE_DESTROY, am.MULTIPLE_PRE_DESTROY_METHODS);
    Le.preDestroy = lm;
  });
  var ba = g(Xn => {
    "use strict";

    Object.defineProperty(Xn, "__esModule", {
      value: !0
    });
    Xn.interfaces = void 0;
    var Ti;
    Ti || (Ti = {});
    Xn.interfaces = Ti;
  });
  var xi = g(v => {
    "use strict";

    var fm = v && v.__createBinding || (Object.create ? function (t, e, n, r) {
        r === void 0 && (r = n), Object.defineProperty(t, r, {
          enumerable: !0,
          get: function () {
            return e[n];
          }
        });
      } : function (t, e, n, r) {
        r === void 0 && (r = n), t[r] = e[n];
      }),
      dm = v && v.__setModuleDefault || (Object.create ? function (t, e) {
        Object.defineProperty(t, "default", {
          enumerable: !0,
          value: e
        });
      } : function (t, e) {
        t.default = e;
      }),
      pm = v && v.__importStar || function (t) {
        if (t && t.__esModule) return t;
        var e = {};
        if (t != null) for (var n in t) n !== "default" && Object.prototype.hasOwnProperty.call(t, n) && fm(e, t, n);
        return dm(e, t), e;
      };
    Object.defineProperty(v, "__esModule", {
      value: !0
    });
    v.multiBindToService = v.getServiceIdentifierAsString = v.typeConstraint = v.namedConstraint = v.taggedConstraint = v.traverseAncerstors = v.decorate = v.interfaces = v.id = v.MetadataReader = v.preDestroy = v.postConstruct = v.targetName = v.multiInject = v.unmanaged = v.optional = v.LazyServiceIdentifer = v.LazyServiceIdentifier = v.inject = v.named = v.tagged = v.injectable = v.createTaggedDecorator = v.ContainerModule = v.AsyncContainerModule = v.TargetTypeEnum = v.BindingTypeEnum = v.BindingScopeEnum = v.Container = v.METADATA_KEY = void 0;
    var hm = pm(U());
    v.METADATA_KEY = hm;
    var gm = Xs();
    Object.defineProperty(v, "Container", {
      enumerable: !0,
      get: function () {
        return gm.Container;
      }
    });
    var Ei = ce();
    Object.defineProperty(v, "BindingScopeEnum", {
      enumerable: !0,
      get: function () {
        return Ei.BindingScopeEnum;
      }
    });
    Object.defineProperty(v, "BindingTypeEnum", {
      enumerable: !0,
      get: function () {
        return Ei.BindingTypeEnum;
      }
    });
    Object.defineProperty(v, "TargetTypeEnum", {
      enumerable: !0,
      get: function () {
        return Ei.TargetTypeEnum;
      }
    });
    var wa = Zs();
    Object.defineProperty(v, "AsyncContainerModule", {
      enumerable: !0,
      get: function () {
        return wa.AsyncContainerModule;
      }
    });
    Object.defineProperty(v, "ContainerModule", {
      enumerable: !0,
      get: function () {
        return wa.ContainerModule;
      }
    });
    var mm = We();
    Object.defineProperty(v, "createTaggedDecorator", {
      enumerable: !0,
      get: function () {
        return mm.createTaggedDecorator;
      }
    });
    var ym = ua();
    Object.defineProperty(v, "injectable", {
      enumerable: !0,
      get: function () {
        return ym.injectable;
      }
    });
    var _m = ca();
    Object.defineProperty(v, "tagged", {
      enumerable: !0,
      get: function () {
        return _m.tagged;
      }
    });
    var vm = la();
    Object.defineProperty(v, "named", {
      enumerable: !0,
      get: function () {
        return vm.named;
      }
    });
    var bm = fa();
    Object.defineProperty(v, "inject", {
      enumerable: !0,
      get: function () {
        return bm.inject;
      }
    });
    var wm = Cn();
    Object.defineProperty(v, "LazyServiceIdentifier", {
      enumerable: !0,
      get: function () {
        return wm.LazyServiceIdentifier;
      }
    });
    var Sm = Cn();
    Object.defineProperty(v, "LazyServiceIdentifer", {
      enumerable: !0,
      get: function () {
        return Sm.LazyServiceIdentifier;
      }
    });
    var Tm = da();
    Object.defineProperty(v, "optional", {
      enumerable: !0,
      get: function () {
        return Tm.optional;
      }
    });
    var Em = pa();
    Object.defineProperty(v, "unmanaged", {
      enumerable: !0,
      get: function () {
        return Em.unmanaged;
      }
    });
    var xm = ha();
    Object.defineProperty(v, "multiInject", {
      enumerable: !0,
      get: function () {
        return xm.multiInject;
      }
    });
    var Am = ga();
    Object.defineProperty(v, "targetName", {
      enumerable: !0,
      get: function () {
        return Am.targetName;
      }
    });
    var Cm = ya();
    Object.defineProperty(v, "postConstruct", {
      enumerable: !0,
      get: function () {
        return Cm.postConstruct;
      }
    });
    var Im = va();
    Object.defineProperty(v, "preDestroy", {
      enumerable: !0,
      get: function () {
        return Im.preDestroy;
      }
    });
    var Om = Jr();
    Object.defineProperty(v, "MetadataReader", {
      enumerable: !0,
      get: function () {
        return Om.MetadataReader;
      }
    });
    var Nm = ze();
    Object.defineProperty(v, "id", {
      enumerable: !0,
      get: function () {
        return Nm.id;
      }
    });
    var Pm = ba();
    Object.defineProperty(v, "interfaces", {
      enumerable: !0,
      get: function () {
        return Pm.interfaces;
      }
    });
    var Rm = We();
    Object.defineProperty(v, "decorate", {
      enumerable: !0,
      get: function () {
        return Rm.decorate;
      }
    });
    var Qn = gi();
    Object.defineProperty(v, "traverseAncerstors", {
      enumerable: !0,
      get: function () {
        return Qn.traverseAncerstors;
      }
    });
    Object.defineProperty(v, "taggedConstraint", {
      enumerable: !0,
      get: function () {
        return Qn.taggedConstraint;
      }
    });
    Object.defineProperty(v, "namedConstraint", {
      enumerable: !0,
      get: function () {
        return Qn.namedConstraint;
      }
    });
    Object.defineProperty(v, "typeConstraint", {
      enumerable: !0,
      get: function () {
        return Qn.typeConstraint;
      }
    });
    var Mm = et();
    Object.defineProperty(v, "getServiceIdentifierAsString", {
      enumerable: !0,
      get: function () {
        return Mm.getServiceIdentifierAsString;
      }
    });
    var Dm = ui();
    Object.defineProperty(v, "multiBindToService", {
      enumerable: !0,
      get: function () {
        return Dm.multiBindToService;
      }
    });
  });
  var Da = g((uT, Ma) => {
    "use strict";

    var {
      Duplex: Hm
    } = I("stream");
    function Pa(t) {
      t.emit("close");
    }
    function Km() {
      !this.destroyed && this._writableState.finished && this.destroy();
    }
    function Ra(t) {
      this.removeListener("error", Ra), this.destroy(), this.listenerCount("error") === 0 && this.emit("error", t);
    }
    function Ym(t, e) {
      let n = !0,
        r = new Hm({
          ...e,
          autoDestroy: !1,
          emitClose: !1,
          objectMode: !1,
          writableObjectMode: !1
        });
      return t.on("message", function (o, s) {
        let u = !s && r._readableState.objectMode ? o.toString() : o;
        r.push(u) || t.pause();
      }), t.once("error", function (o) {
        r.destroyed || (n = !1, r.destroy(o));
      }), t.once("close", function () {
        r.destroyed || r.push(null);
      }), r._destroy = function (i, o) {
        if (t.readyState === t.CLOSED) {
          o(i), process.nextTick(Pa, r);
          return;
        }
        let s = !1;
        t.once("error", function (c) {
          s = !0, o(c);
        }), t.once("close", function () {
          s || o(i), process.nextTick(Pa, r);
        }), n && t.terminate();
      }, r._final = function (i) {
        if (t.readyState === t.CONNECTING) {
          t.once("open", function () {
            r._final(i);
          });
          return;
        }
        t._socket !== null && (t._socket._writableState.finished ? (i(), r._readableState.endEmitted && r.destroy()) : (t._socket.once("finish", function () {
          i();
        }), t.close()));
      }, r._read = function () {
        t.isPaused && t.resume();
      }, r._write = function (i, o, s) {
        if (t.readyState === t.CONNECTING) {
          t.once("open", function () {
            r._write(i, o, s);
          });
          return;
        }
        t.send(i, s);
      }, r.on("end", Km), r.on("error", Ra), r;
    }
    Ma.exports = Ym;
  });
  var Je = g((cT, ka) => {
    "use strict";

    ka.exports = {
      BINARY_TYPES: ["nodebuffer", "arraybuffer", "fragments"],
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
      kListener: Symbol("kListener"),
      kStatusCode: Symbol("status-code"),
      kWebSocket: Symbol("websocket"),
      NOOP: () => {}
    };
  });
  var Ht = g((lT, or) => {
    "use strict";

    var {
        EMPTY_BUFFER: zm
      } = Je(),
      Pi = Buffer[Symbol.species];
    function Jm(t, e) {
      if (t.length === 0) return zm;
      if (t.length === 1) return t[0];
      let n = Buffer.allocUnsafe(e),
        r = 0;
      for (let i = 0; i < t.length; i++) {
        let o = t[i];
        n.set(o, r), r += o.length;
      }
      return r < e ? new Pi(n.buffer, n.byteOffset, r) : n;
    }
    function Ba(t, e, n, r, i) {
      for (let o = 0; o < i; o++) n[r + o] = t[o] ^ e[o & 3];
    }
    function La(t, e) {
      for (let n = 0; n < t.length; n++) t[n] ^= e[n & 3];
    }
    function Xm(t) {
      return t.length === t.buffer.byteLength ? t.buffer : t.buffer.slice(t.byteOffset, t.byteOffset + t.length);
    }
    function Ri(t) {
      if (Ri.readOnly = !0, Buffer.isBuffer(t)) return t;
      let e;
      return t instanceof ArrayBuffer ? e = new Pi(t) : ArrayBuffer.isView(t) ? e = new Pi(t.buffer, t.byteOffset, t.byteLength) : (e = Buffer.from(t), Ri.readOnly = !1), e;
    }
    or.exports = {
      concat: Jm,
      mask: Ba,
      toArrayBuffer: Xm,
      toBuffer: Ri,
      unmask: La
    };
    if (!process.env.WS_NO_BUFFER_UTIL) try {
      let t = I("bufferutil");
      or.exports.mask = function (e, n, r, i, o) {
        o < 48 ? Ba(e, n, r, i, o) : t.mask(e, n, r, i, o);
      }, or.exports.unmask = function (e, n) {
        e.length < 32 ? La(e, n) : t.unmask(e, n);
      };
    } catch {}
  });
  var Ua = g((fT, Fa) => {
    "use strict";

    var ja = Symbol("kDone"),
      Mi = Symbol("kRun"),
      Di = class {
        constructor(e) {
          this[ja] = () => {
            this.pending--, this[Mi]();
          }, this.concurrency = e || 1 / 0, this.jobs = [], this.pending = 0;
        }
        add(e) {
          this.jobs.push(e), this[Mi]();
        }
        [Mi]() {
          if (this.pending !== this.concurrency && this.jobs.length) {
            let e = this.jobs.shift();
            this.pending++, e(this[ja]);
          }
        }
      };
    Fa.exports = Di;
  });
  var zt = g((dT, Va) => {
    "use strict";

    var Kt = I("zlib"),
      qa = Ht(),
      Qm = Ua(),
      {
        kStatusCode: Ga
      } = Je(),
      Zm = Buffer[Symbol.species],
      ey = Buffer.from([0, 0, 255, 255]),
      ur = Symbol("permessage-deflate"),
      Ve = Symbol("total-length"),
      Yt = Symbol("callback"),
      Xe = Symbol("buffers"),
      ar = Symbol("error"),
      sr,
      ki = class {
        constructor(e, n, r) {
          if (this._maxPayload = r | 0, this._options = e || {}, this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024, this._isServer = !!n, this._deflate = null, this._inflate = null, this.params = null, !sr) {
            let i = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
            sr = new Qm(i);
          }
        }
        static get extensionName() {
          return "permessage-deflate";
        }
        offer() {
          let e = {};
          return this._options.serverNoContextTakeover && (e.server_no_context_takeover = !0), this._options.clientNoContextTakeover && (e.client_no_context_takeover = !0), this._options.serverMaxWindowBits && (e.server_max_window_bits = this._options.serverMaxWindowBits), this._options.clientMaxWindowBits ? e.client_max_window_bits = this._options.clientMaxWindowBits : this._options.clientMaxWindowBits == null && (e.client_max_window_bits = !0), e;
        }
        accept(e) {
          return e = this.normalizeParams(e), this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e), this.params;
        }
        cleanup() {
          if (this._inflate && (this._inflate.close(), this._inflate = null), this._deflate) {
            let e = this._deflate[Yt];
            this._deflate.close(), this._deflate = null, e && e(new Error("The deflate stream was closed while data was being processed"));
          }
        }
        acceptAsServer(e) {
          let n = this._options,
            r = e.find(i => !(n.serverNoContextTakeover === !1 && i.server_no_context_takeover || i.server_max_window_bits && (n.serverMaxWindowBits === !1 || typeof n.serverMaxWindowBits == "number" && n.serverMaxWindowBits > i.server_max_window_bits) || typeof n.clientMaxWindowBits == "number" && !i.client_max_window_bits));
          if (!r) throw new Error("None of the extension offers can be accepted");
          return n.serverNoContextTakeover && (r.server_no_context_takeover = !0), n.clientNoContextTakeover && (r.client_no_context_takeover = !0), typeof n.serverMaxWindowBits == "number" && (r.server_max_window_bits = n.serverMaxWindowBits), typeof n.clientMaxWindowBits == "number" ? r.client_max_window_bits = n.clientMaxWindowBits : (r.client_max_window_bits === !0 || n.clientMaxWindowBits === !1) && delete r.client_max_window_bits, r;
        }
        acceptAsClient(e) {
          let n = e[0];
          if (this._options.clientNoContextTakeover === !1 && n.client_no_context_takeover) throw new Error('Unexpected parameter "client_no_context_takeover"');
          if (!n.client_max_window_bits) typeof this._options.clientMaxWindowBits == "number" && (n.client_max_window_bits = this._options.clientMaxWindowBits);else if (this._options.clientMaxWindowBits === !1 || typeof this._options.clientMaxWindowBits == "number" && n.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error('Unexpected or invalid parameter "client_max_window_bits"');
          return n;
        }
        normalizeParams(e) {
          return e.forEach(n => {
            Object.keys(n).forEach(r => {
              let i = n[r];
              if (i.length > 1) throw new Error(`Parameter "${r}" must have only a single value`);
              if (i = i[0], r === "client_max_window_bits") {
                if (i !== !0) {
                  let o = +i;
                  if (!Number.isInteger(o) || o < 8 || o > 15) throw new TypeError(`Invalid value for parameter "${r}": ${i}`);
                  i = o;
                } else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${r}": ${i}`);
              } else if (r === "server_max_window_bits") {
                let o = +i;
                if (!Number.isInteger(o) || o < 8 || o > 15) throw new TypeError(`Invalid value for parameter "${r}": ${i}`);
                i = o;
              } else if (r === "client_no_context_takeover" || r === "server_no_context_takeover") {
                if (i !== !0) throw new TypeError(`Invalid value for parameter "${r}": ${i}`);
              } else throw new Error(`Unknown parameter "${r}"`);
              n[r] = i;
            });
          }), e;
        }
        decompress(e, n, r) {
          sr.add(i => {
            this._decompress(e, n, (o, s) => {
              i(), r(o, s);
            });
          });
        }
        compress(e, n, r) {
          sr.add(i => {
            this._compress(e, n, (o, s) => {
              i(), r(o, s);
            });
          });
        }
        _decompress(e, n, r) {
          let i = this._isServer ? "client" : "server";
          if (!this._inflate) {
            let o = `${i}_max_window_bits`,
              s = typeof this.params[o] != "number" ? Kt.Z_DEFAULT_WINDOWBITS : this.params[o];
            this._inflate = Kt.createInflateRaw({
              ...this._options.zlibInflateOptions,
              windowBits: s
            }), this._inflate[ur] = this, this._inflate[Ve] = 0, this._inflate[Xe] = [], this._inflate.on("error", ny), this._inflate.on("data", Wa);
          }
          this._inflate[Yt] = r, this._inflate.write(e), n && this._inflate.write(ey), this._inflate.flush(() => {
            let o = this._inflate[ar];
            if (o) {
              this._inflate.close(), this._inflate = null, r(o);
              return;
            }
            let s = qa.concat(this._inflate[Xe], this._inflate[Ve]);
            this._inflate._readableState.endEmitted ? (this._inflate.close(), this._inflate = null) : (this._inflate[Ve] = 0, this._inflate[Xe] = [], n && this.params[`${i}_no_context_takeover`] && this._inflate.reset()), r(null, s);
          });
        }
        _compress(e, n, r) {
          let i = this._isServer ? "server" : "client";
          if (!this._deflate) {
            let o = `${i}_max_window_bits`,
              s = typeof this.params[o] != "number" ? Kt.Z_DEFAULT_WINDOWBITS : this.params[o];
            this._deflate = Kt.createDeflateRaw({
              ...this._options.zlibDeflateOptions,
              windowBits: s
            }), this._deflate[Ve] = 0, this._deflate[Xe] = [], this._deflate.on("data", ty);
          }
          this._deflate[Yt] = r, this._deflate.write(e), this._deflate.flush(Kt.Z_SYNC_FLUSH, () => {
            if (!this._deflate) return;
            let o = qa.concat(this._deflate[Xe], this._deflate[Ve]);
            n && (o = new Zm(o.buffer, o.byteOffset, o.length - 4)), this._deflate[Yt] = null, this._deflate[Ve] = 0, this._deflate[Xe] = [], n && this.params[`${i}_no_context_takeover`] && this._deflate.reset(), r(null, o);
          });
        }
      };
    Va.exports = ki;
    function ty(t) {
      this[Xe].push(t), this[Ve] += t.length;
    }
    function Wa(t) {
      if (this[Ve] += t.length, this[ur]._maxPayload < 1 || this[Ve] <= this[ur]._maxPayload) {
        this[Xe].push(t);
        return;
      }
      this[ar] = new RangeError("Max payload size exceeded"), this[ar].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH", this[ar][Ga] = 1009, this.removeListener("data", Wa), this.reset();
    }
    function ny(t) {
      this[ur]._inflate = null, t[Ga] = 1007, this[Yt](t);
    }
  });
  var Jt = g((pT, cr) => {
    "use strict";

    var {
        isUtf8: $a
      } = I("buffer"),
      ry = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];
    function iy(t) {
      return t >= 1e3 && t <= 1014 && t !== 1004 && t !== 1005 && t !== 1006 || t >= 3e3 && t <= 4999;
    }
    function Bi(t) {
      let e = t.length,
        n = 0;
      for (; n < e;) if (!(t[n] & 128)) n++;else if ((t[n] & 224) === 192) {
        if (n + 1 === e || (t[n + 1] & 192) !== 128 || (t[n] & 254) === 192) return !1;
        n += 2;
      } else if ((t[n] & 240) === 224) {
        if (n + 2 >= e || (t[n + 1] & 192) !== 128 || (t[n + 2] & 192) !== 128 || t[n] === 224 && (t[n + 1] & 224) === 128 || t[n] === 237 && (t[n + 1] & 224) === 160) return !1;
        n += 3;
      } else if ((t[n] & 248) === 240) {
        if (n + 3 >= e || (t[n + 1] & 192) !== 128 || (t[n + 2] & 192) !== 128 || (t[n + 3] & 192) !== 128 || t[n] === 240 && (t[n + 1] & 240) === 128 || t[n] === 244 && t[n + 1] > 143 || t[n] > 244) return !1;
        n += 4;
      } else return !1;
      return !0;
    }
    cr.exports = {
      isValidStatusCode: iy,
      isValidUTF8: Bi,
      tokenChars: ry
    };
    if ($a) cr.exports.isValidUTF8 = function (t) {
      return t.length < 24 ? Bi(t) : $a(t);
    };else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
      let t = I("utf-8-validate");
      cr.exports.isValidUTF8 = function (e) {
        return e.length < 32 ? Bi(e) : t(e);
      };
    } catch {}
  });