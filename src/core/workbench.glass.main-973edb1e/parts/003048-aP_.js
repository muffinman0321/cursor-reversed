function aP_() {
  if (SP_) return $Mt;
  SP_ = 1, Object.defineProperty($Mt, "__esModule", {
    value: !0
  }), $Mt.getPointerEvent = t, $Mt.releaseCapture = l, $Mt.setCapture = a, $Mt.stopEvent = e;
  function t(c) {
    return c.changedTouches ? c.changedTouches[0] : c.touches ? c.touches[0] : c;
  }
  function e(c) {
    c.stopPropagation(), c.preventDefault();
  }
  var n = !1,
    i = null;
  document.captureElement = null;
  function r(c) {
    if (!n) {
      var u = new c.constructor(c.type, c);
      n = !0, document.captureElement ? document.captureElement.dispatchEvent(u) : i.dispatchEvent(u), n = !1, c.stopPropagation(), u.defaultPrevented && c.preventDefault(), c.type === "mouseup" && l();
    }
  }
  function s() {
    var c = document.getElementById("noVNC_mouse_capture_elem");
    c.style.cursor = window.getComputedStyle(document.captureElement).cursor;
  }
  var o = new MutationObserver(s);
  function a(c) {
    if (c.setCapture) c.setCapture(), document.captureElement = c;else {
      l();
      var u = document.getElementById("noVNC_mouse_capture_elem");
      u === null && (u = document.createElement("div"), u.id = "noVNC_mouse_capture_elem", u.style.position = "fixed", u.style.top = "0px", u.style.left = "0px", u.style.width = "100%", u.style.height = "100%", u.style.zIndex = 1e4, u.style.display = "none", document.body.appendChild(u), u.addEventListener("contextmenu", r), u.addEventListener("mousemove", r), u.addEventListener("mouseup", r)), document.captureElement = c, o.observe(c, {
        attributes: !0
      }), s(), u.style.display = "", window.addEventListener("mousemove", r), window.addEventListener("mouseup", r);
    }
  }
  function l() {
    if (document.releaseCapture) document.releaseCapture(), document.captureElement = null;else {
      if (!document.captureElement) return;
      i = document.captureElement, document.captureElement = null, o.disconnect();
      var c = document.getElementById("noVNC_mouse_capture_elem");
      c.style.display = "none", window.removeEventListener("mousemove", r), window.removeEventListener("mouseup", r);
    }
  }
  return $Mt;
}
function lP_() {
  return kP_ || (kP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    function e(a) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (l) {
        return typeof l;
      } : function (l) {
        return l && typeof Symbol == "function" && l.constructor === Symbol && l !== Symbol.prototype ? "symbol" : typeof l;
      }, e(a);
    }
    function n(a, l) {
      if (!(a instanceof l)) throw new TypeError("Cannot call a class as a function");
    }
    function i(a, l) {
      for (var c = 0; c < l.length; c++) {
        var u = l[c];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(a, s(u.key), u);
      }
    }
    function r(a, l, c) {
      return l && i(a.prototype, l), Object.defineProperty(a, "prototype", {
        writable: !1
      }), a;
    }
    function s(a) {
      var l = o(a, "string");
      return e(l) == "symbol" ? l : l + "";
    }
    function o(a, l) {
      if (e(a) != "object" || !a) return a;
      var c = a[Symbol.toPrimitive];
      if (c !== void 0) {
        var u = c.call(a, l);
        if (e(u) != "object") return u;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(a);
    }
    t.default = (function () {
      function a() {
        n(this, a), this._listeners = new Map();
      }
      return r(a, [{
        key: "addEventListener",
        value: function (l, c) {
          this._listeners.has(l) || this._listeners.set(l, new Set()), this._listeners.get(l).add(c);
        }
      }, {
        key: "removeEventListener",
        value: function (l, c) {
          this._listeners.has(l) && this._listeners.get(l).delete(c);
        }
      }, {
        key: "dispatchEvent",
        value: function (l) {
          var c = this;
          return this._listeners.has(l.type) ? (this._listeners.get(l.type).forEach(function (u) {
            return u.call(c, l);
          }), !l.defaultPrevented) : !0;
        }
      }]);
    })();
  })(eEc)), eEc;
}
function cP_() {
  return wP_ || (wP_ = 1, (function (t) {
    function e(s) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (o) {
        return typeof o;
      } : function (o) {
        return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
      }, e(s);
    }
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var n = r(jMt());
    function i(s) {
      if (typeof WeakMap != "function") return null;
      var o = new WeakMap(),
        a = new WeakMap();
      return (i = function (l) {
        return l ? a : o;
      })(s);
    }
    function r(s, o) {
      if (s && s.__esModule) return s;
      if (s === null || e(s) != "object" && typeof s != "function") return {
        default: s
      };
      var a = i(o);
      if (a && a.has(s)) return a.get(s);
      var l = {
          __proto__: null
        },
        c = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var u in s) if (u !== "default" && {}.hasOwnProperty.call(s, u)) {
        var d = c ? Object.getOwnPropertyDescriptor(s, u) : null;
        d && (d.get || d.set) ? Object.defineProperty(l, u, d) : l[u] = s[u];
      }
      return l.default = s, a && a.set(s, l), l;
    }
    t.default = {
      toBase64Table: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".split(""),
      base64Pad: "=",
      encode: function (s) {
        for (var o = "", a = s.length, l = a % 3, c = 0; c < a - 2; c += 3) o += this.toBase64Table[s[c] >> 2], o += this.toBase64Table[((s[c] & 3) << 4) + (s[c + 1] >> 4)], o += this.toBase64Table[((s[c + 1] & 15) << 2) + (s[c + 2] >> 6)], o += this.toBase64Table[s[c + 2] & 63];
        var u = a - l;
        return l === 2 ? (o += this.toBase64Table[s[u] >> 2], o += this.toBase64Table[((s[u] & 3) << 4) + (s[u + 1] >> 4)], o += this.toBase64Table[(s[u + 1] & 15) << 2], o += this.toBase64Table[64]) : l === 1 && (o += this.toBase64Table[s[u] >> 2], o += this.toBase64Table[(s[u] & 3) << 4], o += this.toBase64Table[64], o += this.toBase64Table[64]), o;
      },
      toBinaryTable: [-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 62, -1, -1, -1, 63, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, -1, -1, -1, 0, -1, -1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, -1, -1, -1, -1, -1, -1, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, -1, -1, -1, -1, -1],
      decode: function (s) {
        var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
          a = s.indexOf("=") - o;
        a < 0 && (a = s.length - o);
        for (var l = (a >> 2) * 3 + Math.floor(a % 4 / 1.5), c = new Array(l), u = 0, d = 0, h = 0, p = o; p < s.length; p++) {
          var f = this.toBinaryTable[s.charCodeAt(p) & 127],
            g = s.charAt(p) === this.base64Pad;
          if (f === -1) {
            n.Error("Illegal character code " + s.charCodeAt(p) + " at position " + p);
            continue;
          }
          d = d << 6 | f, u += 6, u >= 8 && (u -= 8, g || (c[h++] = d >> u & 255), d &= (1 << u) - 1);
        }
        if (u) {
          var _ = new Error("Corrupted base64 string");
          throw _.name = "Base64-Error", _;
        }
        return c;
      }
    };
  })(nEc)), nEc;
}
function yoT() {
  return CP_ || (CP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = o(jMt()),
      n = r(cP_()),
      i = sP_();
    function r(p) {
      return p && p.__esModule ? p : {
        default: p
      };
    }
    function s(p) {
      if (typeof WeakMap != "function") return null;
      var f = new WeakMap(),
        g = new WeakMap();
      return (s = function (_) {
        return _ ? g : f;
      })(p);
    }
    function o(p, f) {
      if (p && p.__esModule) return p;
      if (p === null || a(p) != "object" && typeof p != "function") return {
        default: p
      };
      var g = s(f);
      if (g && g.has(p)) return g.get(p);
      var _ = {
          __proto__: null
        },
        b = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var y in p) if (y !== "default" && {}.hasOwnProperty.call(p, y)) {
        var S = b ? Object.getOwnPropertyDescriptor(p, y) : null;
        S && (S.get || S.set) ? Object.defineProperty(_, y, S) : _[y] = p[y];
      }
      return _.default = p, g && g.set(p, _), _;
    }
    function a(p) {
      "@babel/helpers - typeof";

      return a = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (f) {
        return typeof f;
      } : function (f) {
        return f && typeof Symbol == "function" && f.constructor === Symbol && f !== Symbol.prototype ? "symbol" : typeof f;
      }, a(p);
    }
    function l(p, f) {
      if (!(p instanceof f)) throw new TypeError("Cannot call a class as a function");
    }
    function c(p, f) {
      for (var g = 0; g < f.length; g++) {
        var _ = f[g];
        _.enumerable = _.enumerable || !1, _.configurable = !0, "value" in _ && (_.writable = !0), Object.defineProperty(p, d(_.key), _);
      }
    }
    function u(p, f, g) {
      return f && c(p.prototype, f), Object.defineProperty(p, "prototype", {
        writable: !1
      }), p;
    }
    function d(p) {
      var f = h(p, "string");
      return a(f) == "symbol" ? f : f + "";
    }
    function h(p, f) {
      if (a(p) != "object" || !p) return p;
      var g = p[Symbol.toPrimitive];
      if (g !== void 0) {
        var _ = g.call(p, f);
        if (a(_) != "object") return _;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(p);
    }
    t.default = (function () {
      function p(f) {
        if (l(this, p), this._drawCtx = null, this._renderQ = [], this._flushPromise = null, this._fbWidth = 0, this._fbHeight = 0, this._prevDrawStyle = "", e.Debug(">> Display.constructor"), this._target = f, !this._target) throw new Error("Target must be set");
        if (typeof this._target == "string") throw new Error("target must be a DOM element");
        if (!this._target.getContext) throw new Error("no getContext method");
        this._targetCtx = this._target.getContext("2d"), this._viewportLoc = {
          x: 0,
          y: 0,
          w: this._target.width,
          h: this._target.height
        }, this._backbuffer = document.createElement("canvas"), this._drawCtx = this._backbuffer.getContext("2d"), this._damageBounds = {
          left: 0,
          top: 0,
          right: this._backbuffer.width,
          bottom: this._backbuffer.height
        }, e.Debug("User Agent: " + navigator.userAgent), e.Debug("<< Display.constructor"), this._scale = 1, this._clipViewport = !1;
      }
      return u(p, [{
        key: "scale",
        get: function () {
          return this._scale;
        },
        set: function (f) {
          this._rescale(f);
        }
      }, {
        key: "clipViewport",
        get: function () {
          return this._clipViewport;
        },
        set: function (f) {
          this._clipViewport = f;
          var g = this._viewportLoc;
          this.viewportChangeSize(g.w, g.h), this.viewportChangePos(0, 0);
        }
      }, {
        key: "width",
        get: function () {
          return this._fbWidth;
        }
      }, {
        key: "height",
        get: function () {
          return this._fbHeight;
        }
      }, {
        key: "viewportChangePos",
        value: function (f, g) {
          var _ = this._viewportLoc;
          f = Math.floor(f), g = Math.floor(g), this._clipViewport || (f = -_.w, g = -_.h);
          var b = _.x + _.w - 1,
            y = _.y + _.h - 1;
          f < 0 && _.x + f < 0 && (f = -_.x), b + f >= this._fbWidth && (f -= b + f - this._fbWidth + 1), _.y + g < 0 && (g = -_.y), y + g >= this._fbHeight && (g -= y + g - this._fbHeight + 1), !(f === 0 && g === 0) && (e.Debug("viewportChange deltaX: " + f + ", deltaY: " + g), _.x += f, _.y += g, this._damage(_.x, _.y, _.w, _.h), this.flip());
        }
      }, {
        key: "viewportChangeSize",
        value: function (f, g) {
          (!this._clipViewport || typeof f > "u" || typeof g > "u") && (e.Debug("Setting viewport to full display region"), f = this._fbWidth, g = this._fbHeight), f = Math.floor(f), g = Math.floor(g), f > this._fbWidth && (f = this._fbWidth), g > this._fbHeight && (g = this._fbHeight);
          var _ = this._viewportLoc;
          if (_.w !== f || _.h !== g) {
            _.w = f, _.h = g;
            var b = this._target;
            b.width = f, b.height = g, this.viewportChangePos(0, 0), this._damage(_.x, _.y, _.w, _.h), this.flip(), this._rescale(this._scale);
          }
        }
      }, {
        key: "absX",
        value: function (f) {
          return this._scale === 0 ? 0 : (0, i.toSigned32bit)(f / this._scale + this._viewportLoc.x);
        }
      }, {
        key: "absY",
        value: function (f) {
          return this._scale === 0 ? 0 : (0, i.toSigned32bit)(f / this._scale + this._viewportLoc.y);
        }
      }, {
        key: "resize",
        value: function (f, g) {
          this._prevDrawStyle = "", this._fbWidth = f, this._fbHeight = g;
          var _ = this._backbuffer;
          if (_.width !== f || _.height !== g) {
            var b = null;
            _.width > 0 && _.height > 0 && (b = this._drawCtx.getImageData(0, 0, _.width, _.height)), _.width !== f && (_.width = f), _.height !== g && (_.height = g), b && this._drawCtx.putImageData(b, 0, 0);
          }
          var y = this._viewportLoc;
          this.viewportChangeSize(y.w, y.h), this.viewportChangePos(0, 0);
        }
      }, {
        key: "getImageData",
        value: function () {
          return this._drawCtx.getImageData(0, 0, this.width, this.height);
        }
      }, {
        key: "toDataURL",
        value: function (f, g) {
          return this._backbuffer.toDataURL(f, g);
        }
      }, {
        key: "toBlob",
        value: function (f, g, _) {
          return this._backbuffer.toBlob(f, g, _);
        }
      }, {
        key: "_damage",
        value: function (f, g, _, b) {
          f < this._damageBounds.left && (this._damageBounds.left = f), g < this._damageBounds.top && (this._damageBounds.top = g), f + _ > this._damageBounds.right && (this._damageBounds.right = f + _), g + b > this._damageBounds.bottom && (this._damageBounds.bottom = g + b);
        }
      }, {
        key: "flip",
        value: function (f) {
          if (this._renderQ.length !== 0 && !f) this._renderQPush({
            type: "flip"
          });else {
            var g = this._damageBounds.left,
              _ = this._damageBounds.top,
              b = this._damageBounds.right - g,
              y = this._damageBounds.bottom - _,
              S = g - this._viewportLoc.x,
              k = _ - this._viewportLoc.y;
            S < 0 && (b += S, g -= S, S = 0), k < 0 && (y += k, _ -= k, k = 0), S + b > this._viewportLoc.w && (b = this._viewportLoc.w - S), k + y > this._viewportLoc.h && (y = this._viewportLoc.h - k), b > 0 && y > 0 && this._targetCtx.drawImage(this._backbuffer, g, _, b, y, S, k, b, y), this._damageBounds.left = this._damageBounds.top = 65535, this._damageBounds.right = this._damageBounds.bottom = 0;
          }
        }
      }, {
        key: "pending",
        value: function () {
          return this._renderQ.length > 0;
        }
      }, {
        key: "flush",
        value: function () {
          var f = this;
          return this._renderQ.length === 0 ? Promise.resolve() : (this._flushPromise === null && (this._flushPromise = new Promise(function (g) {
            f._flushResolve = g;
          })), this._flushPromise);
        }
      }, {
        key: "fillRect",
        value: function (f, g, _, b, y, S) {
          this._renderQ.length !== 0 && !S ? this._renderQPush({
            type: "fill",
            x: f,
            y: g,
            width: _,
            height: b,
            color: y
          }) : (this._setFillColor(y), this._drawCtx.fillRect(f, g, _, b), this._damage(f, g, _, b));
        }
      }, {
        key: "copyImage",
        value: function (f, g, _, b, y, S, k) {
          this._renderQ.length !== 0 && !k ? this._renderQPush({
            type: "copy",
            oldX: f,
            oldY: g,
            x: _,
            y: b,
            width: y,
            height: S
          }) : (this._drawCtx.mozImageSmoothingEnabled = !1, this._drawCtx.webkitImageSmoothingEnabled = !1, this._drawCtx.msImageSmoothingEnabled = !1, this._drawCtx.imageSmoothingEnabled = !1, this._drawCtx.drawImage(this._backbuffer, f, g, y, S, _, b, y, S), this._damage(_, b, y, S));
        }
      }, {
        key: "imageRect",
        value: function (f, g, _, b, y, S) {
          if (!(_ === 0 || b === 0)) {
            if (typeof ImageDecoder < "u") {
              var k = this,
                w = {
                  type: "frame",
                  frame: null,
                  done: !1,
                  x: f,
                  y: g,
                  width: _,
                  height: b
                },
                T = new ImageDecoder({
                  data: S,
                  type: y
                }),
                I = function () {
                  T.close(), w.done = !0, k._renderQ[0] === w && k._scanRenderQ();
                };
              T.decode().then(function (P) {
                w.frame = P.image, I();
              }, function (P) {
                e.Error("Failed to decode image rect: " + P), I();
              }), this._renderQPush(w);
              return;
            }
            var A = new Image();
            A.src = "data: " + y + ";base64," + n.default.encode(S), this._renderQPush({
              type: "img",
              img: A,
              x: f,
              y: g,
              width: _,
              height: b
            });
          }
        }
      }, {
        key: "blitImage",
        value: function (f, g, _, b, y, S, k) {
          if (this._renderQ.length !== 0 && !k) {
            var w = new Uint8Array(_ * b * 4);
            w.set(new Uint8Array(y.buffer, 0, w.length)), this._renderQPush({
              type: "blit",
              data: w,
              x: f,
              y: g,
              width: _,
              height: b
            });
          } else {
            var T = new Uint8ClampedArray(y.buffer, y.byteOffset + S, _ * b * 4),
              I = new ImageData(T, _, b);
            this._drawCtx.putImageData(I, f, g), this._damage(f, g, _, b);
          }
        }
      }, {
        key: "drawImage",
        value: function (f, g, _) {
          this._drawCtx.drawImage(f, g, _), this._damage(g, _, f.width, f.height);
        }
      }, {
        key: "autoscale",
        value: function (f, g) {
          var _;
          if (f === 0 || g === 0) _ = 0;else {
            var b = this._viewportLoc,
              y = f / g,
              S = b.w / b.h;
            S >= y ? _ = f / b.w : _ = g / b.h;
          }
          this._rescale(_);
        }
      }, {
        key: "_rescale",
        value: function (f) {
          this._scale = f;
          var g = this._viewportLoc,
            _ = f * g.w + "px",
            b = f * g.h + "px";
          (this._target.style.width !== _ || this._target.style.height !== b) && (this._target.style.width = _, this._target.style.height = b);
        }
      }, {
        key: "_setFillColor",
        value: function (f) {
          var g = "rgb(" + f[0] + "," + f[1] + "," + f[2] + ")";
          g !== this._prevDrawStyle && (this._drawCtx.fillStyle = g, this._prevDrawStyle = g);
        }
      }, {
        key: "_renderQPush",
        value: function (f) {
          this._renderQ.push(f), this._renderQ.length === 1 && this._scanRenderQ();
        }
      }, {
        key: "_resumeRenderQ",
        value: function () {
          this.removeEventListener("load", this._noVNCDisplay._resumeRenderQ), this._noVNCDisplay._scanRenderQ();
        }
      }, {
        key: "_scanRenderQ",
        value: function () {
          for (var f = !0; f && this._renderQ.length > 0;) {
            var g = this._renderQ[0];
            switch (g.type) {
              case "flip":
                this.flip(!0);
                break;
              case "copy":
                this.copyImage(g.oldX, g.oldY, g.x, g.y, g.width, g.height, !0);
                break;
              case "fill":
                this.fillRect(g.x, g.y, g.width, g.height, g.color, !0);
                break;
              case "blit":
                this.blitImage(g.x, g.y, g.width, g.height, g.data, 0, !0);
                break;
              case "img":
                if (g.img.complete) {
                  if (g.img.width !== g.width || g.img.height !== g.height) {
                    e.Error("Decoded image has incorrect dimensions. Got " + g.img.width + "x" + g.img.height + ". Expected " + g.width + "x" + g.height + ".");
                    return;
                  }
                  this.drawImage(g.img, g.x, g.y);
                } else g.img._noVNCDisplay = this, g.img.addEventListener("load", this._resumeRenderQ), f = !1;
                break;
              case "frame":
                if (!g.done) {
                  f = !1;
                  break;
                }
                g.frame && (g.frame.displayWidth !== g.width || g.frame.displayHeight !== g.height ? e.Error("Decoded image has incorrect dimensions. Got " + g.frame.displayWidth + "x" + g.frame.displayHeight + ". Expected " + g.width + "x" + g.height + ".") : (this._drawCtx.drawImage(g.frame, g.x, g.y), this._damage(g.x, g.y, g.width, g.height)), g.frame.close());
                break;
            }
            f && this._renderQ.shift();
          }
          this._renderQ.length === 0 && this._flushPromise !== null && (this._flushResolve(), this._flushPromise = null, this._flushResolve = null);
        }
      }]);
    })();
  })(tEc)), tEc;
}
function c8s() {
  if (TP_) return FEe;
  TP_ = 1, Object.defineProperty(FEe, "__esModule", {
    value: !0
  }), FEe.Buf8 = FEe.Buf32 = FEe.Buf16 = void 0, FEe.arraySet = e, FEe.flattenChunks = n, FEe.shrinkBuf = t;
  function t(i, r) {
    return i.length === r ? i : i.subarray ? i.subarray(0, r) : (i.length = r, i);
  }
  function e(i, r, s, o, a) {
    if (r.subarray && i.subarray) {
      i.set(r.subarray(s, s + o), a);
      return;
    }
    for (var l = 0; l < o; l++) i[a + l] = r[s + l];
  }
  function n(i) {
    var r, s, o, a, l, c;
    for (o = 0, r = 0, s = i.length; r < s; r++) o += i[r].length;
    for (c = new Uint8Array(o), a = 0, r = 0, s = i.length; r < s; r++) l = i[r], c.set(l, a), a += l.length;
    return c;
  }
  return FEe.Buf8 = Uint8Array, FEe.Buf16 = Uint16Array, FEe.Buf32 = Int32Array, FEe;
}
function uP_() {
  return EP_ || (EP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = e;
    function e(n, i, r, s) {
      for (var o = n & 65535 | 0, a = n >>> 16 & 65535 | 0, l = 0; r !== 0;) {
        l = r > 2e3 ? 2e3 : r, r -= l;
        do o = o + i[s++] | 0, a = a + o | 0; while (--l);
        o %= 65521, a %= 65521;
      }
      return o | a << 16 | 0;
    }
  })(rEc)), rEc;
}
function dP_() {
  return IP_ || (IP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = e;
    function e() {
      for (var n, i = [], r = 0; r < 256; r++) {
        n = r;
        for (var s = 0; s < 8; s++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
        i[r] = n;
      }
      return i;
    }
    e();
  })(sEc)), sEc;
}
function SoT() {
  return xP_ || (xP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = i;
    var e = 30,
      n = 12;
    function i(r, s) {
      var o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j;
      o = r.state, a = r.next_in, U = r.input, l = a + (r.avail_in - 5), c = r.next_out, j = r.output, u = c - (s - r.avail_out), d = c + (r.avail_out - 257), h = o.dmax, p = o.wsize, f = o.whave, g = o.wnext, _ = o.window, b = o.hold, y = o.bits, S = o.lencode, k = o.distcode, w = (1 << o.lenbits) - 1, T = (1 << o.distbits) - 1;
      e: do {
        y < 15 && (b += U[a++] << y, y += 8, b += U[a++] << y, y += 8), I = S[b & w];
        t: for (;;) {
          if (A = I >>> 24, b >>>= A, y -= A, A = I >>> 16 & 255, A === 0) j[c++] = I & 65535;else if (A & 16) {
            P = I & 65535, A &= 15, A && (y < A && (b += U[a++] << y, y += 8), P += b & (1 << A) - 1, b >>>= A, y -= A), y < 15 && (b += U[a++] << y, y += 8, b += U[a++] << y, y += 8), I = k[b & T];
            n: for (;;) {
              if (A = I >>> 24, b >>>= A, y -= A, A = I >>> 16 & 255, A & 16) {
                if (M = I & 65535, A &= 15, y < A && (b += U[a++] << y, y += 8, y < A && (b += U[a++] << y, y += 8)), M += b & (1 << A) - 1, M > h) {
                  r.msg = "invalid distance too far back", o.mode = e;
                  break e;
                }
                if (b >>>= A, y -= A, A = c - u, M > A) {
                  if (A = M - A, A > f && o.sane) {
                    r.msg = "invalid distance too far back", o.mode = e;
                    break e;
                  }
                  if (N = 0, O = _, g === 0) {
                    if (N += p - A, A < P) {
                      P -= A;
                      do j[c++] = _[N++]; while (--A);
                      N = c - M, O = j;
                    }
                  } else if (g < A) {
                    if (N += p + g - A, A -= g, A < P) {
                      P -= A;
                      do j[c++] = _[N++]; while (--A);
                      if (N = 0, g < P) {
                        A = g, P -= A;
                        do j[c++] = _[N++]; while (--A);
                        N = c - M, O = j;
                      }
                    }
                  } else if (N += g - A, A < P) {
                    P -= A;
                    do j[c++] = _[N++]; while (--A);
                    N = c - M, O = j;
                  }
                  for (; P > 2;) j[c++] = O[N++], j[c++] = O[N++], j[c++] = O[N++], P -= 3;
                  P && (j[c++] = O[N++], P > 1 && (j[c++] = O[N++]));
                } else {
                  N = c - M;
                  do j[c++] = j[N++], j[c++] = j[N++], j[c++] = j[N++], P -= 3; while (P > 2);
                  P && (j[c++] = j[N++], P > 1 && (j[c++] = j[N++]));
                }
              } else if ((A & 64) === 0) {
                I = k[(I & 65535) + (b & (1 << A) - 1)];
                continue n;
              } else {
                r.msg = "invalid distance code", o.mode = e;
                break e;
              }
              break;
            }
          } else if ((A & 64) === 0) {
            I = S[(I & 65535) + (b & (1 << A) - 1)];
            continue t;
          } else if (A & 32) {
            o.mode = n;
            break e;
          } else {
            r.msg = "invalid literal/length code", o.mode = e;
            break e;
          }
          break;
        }
      } while (a < l && c < d);
      P = y >> 3, a -= P, y -= P << 3, b &= (1 << y) - 1, r.next_in = a, r.next_out = c, r.avail_in = a < l ? 5 + (l - a) : 5 - (a - l), r.avail_out = c < d ? 257 + (d - c) : 257 - (c - d), o.hold = b, o.bits = y;
    }
  })(oEc)), oEc;
}
function koT() {
  return AP_ || (AP_ = 1, (function (t) {
    function e(_) {
      "@babel/helpers - typeof";

      return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (b) {
        return typeof b;
      } : function (b) {
        return b && typeof Symbol == "function" && b.constructor === Symbol && b !== Symbol.prototype ? "symbol" : typeof b;
      }, e(_);
    }
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = g;
    var n = r(c8s());
    function i(_) {
      if (typeof WeakMap != "function") return null;
      var b = new WeakMap(),
        y = new WeakMap();
      return (i = function (S) {
        return S ? y : b;
      })(_);
    }
    function r(_, b) {
      if (_ && _.__esModule) return _;
      if (_ === null || e(_) != "object" && typeof _ != "function") return {
        default: _
      };
      var y = i(b);
      if (y && y.has(_)) return y.get(_);
      var S = {
          __proto__: null
        },
        k = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var w in _) if (w !== "default" && {}.hasOwnProperty.call(_, w)) {
        var T = k ? Object.getOwnPropertyDescriptor(_, w) : null;
        T && (T.get || T.set) ? Object.defineProperty(S, w, T) : S[w] = _[w];
      }
      return S.default = _, y && y.set(_, S), S;
    }
    var s = 15,
      o = 852,
      a = 592,
      l = 0,
      c = 1,
      u = 2,
      d = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0],
      h = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78],
      p = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0],
      f = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
    function g(_, b, y, S, k, w, T, I) {
      var A = I.bits,
        P = 0,
        M = 0,
        N = 0,
        O = 0,
        U = 0,
        j = 0,
        $ = 0,
        H = 0,
        W = 0,
        z = 0,
        K,
        G,
        Y,
        Q,
        X,
        ee = null,
        te = 0,
        ie,
        re = new n.Buf16(s + 1),
        se = new n.Buf16(s + 1),
        oe = null,
        le = 0,
        ce,
        ae,
        de;
      for (P = 0; P <= s; P++) re[P] = 0;
      for (M = 0; M < S; M++) re[b[y + M]]++;
      for (U = A, O = s; O >= 1 && re[O] === 0; O--);
      if (U > O && (U = O), O === 0) return k[w++] = 1 << 24 | 64 << 16 | 0, k[w++] = 1 << 24 | 64 << 16 | 0, I.bits = 1, 0;
      for (N = 1; N < O && re[N] === 0; N++);
      for (U < N && (U = N), H = 1, P = 1; P <= s; P++) if (H <<= 1, H -= re[P], H < 0) return -1;
      if (H > 0 && (_ === l || O !== 1)) return -1;
      for (se[1] = 0, P = 1; P < s; P++) se[P + 1] = se[P] + re[P];
      for (M = 0; M < S; M++) b[y + M] !== 0 && (T[se[b[y + M]]++] = M);
      if (_ === l ? (ee = oe = T, ie = 19) : _ === c ? (ee = d, te -= 257, oe = h, le -= 257, ie = 256) : (ee = p, oe = f, ie = -1), z = 0, M = 0, P = N, X = w, j = U, $ = 0, Y = -1, W = 1 << U, Q = W - 1, _ === c && W > o || _ === u && W > a) return 1;
      for (;;) {
        ce = P - $, T[M] < ie ? (ae = 0, de = T[M]) : T[M] > ie ? (ae = oe[le + T[M]], de = ee[te + T[M]]) : (ae = 96, de = 0), K = 1 << P - $, G = 1 << j, N = G;
        do G -= K, k[X + (z >> $) + G] = ce << 24 | ae << 16 | de | 0; while (G !== 0);
        for (K = 1 << P - 1; z & K;) K >>= 1;
        if (K !== 0 ? (z &= K - 1, z += K) : z = 0, M++, --re[P] === 0) {
          if (P === O) break;
          P = b[y + T[M]];
        }
        if (P > U && (z & Q) !== Y) {
          for ($ === 0 && ($ = U), X += N, j = P - $, H = 1 << j; j + $ < O && (H -= re[j + $], !(H <= 0));) j++, H <<= 1;
          if (W += 1 << j, _ === c && W > o || _ === u && W > a) return 1;
          Y = z & Q, k[Y] = U << 24 | j << 16 | X - w | 0;
        }
      }
      return z !== 0 && (k[X + z] = P - $ << 24 | 64 << 16 | 0), I.bits = U, 0;
    }
  })(aEc)), aEc;
}