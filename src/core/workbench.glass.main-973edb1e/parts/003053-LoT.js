function LoT() {
  return qP_ || (qP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = l8s();
    function n(c) {
      "@babel/helpers - typeof";

      return n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (u) {
        return typeof u;
      } : function (u) {
        return u && typeof Symbol == "function" && u.constructor === Symbol && u !== Symbol.prototype ? "symbol" : typeof u;
      }, n(c);
    }
    function i(c, u) {
      if (!(c instanceof u)) throw new TypeError("Cannot call a class as a function");
    }
    function r(c, u) {
      for (var d = 0; d < u.length; d++) {
        var h = u[d];
        h.enumerable = h.enumerable || !1, h.configurable = !0, "value" in h && (h.writable = !0), Object.defineProperty(c, o(h.key), h);
      }
    }
    function s(c, u, d) {
      return u && r(c.prototype, u), Object.defineProperty(c, "prototype", {
        writable: !1
      }), c;
    }
    function o(c) {
      var u = a(c, "string");
      return n(u) == "symbol" ? u : u + "";
    }
    function a(c, u) {
      if (n(c) != "object" || !c) return c;
      var d = c[Symbol.toPrimitive];
      if (d !== void 0) {
        var h = d.call(c, u);
        if (n(h) != "object") return h;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(c);
    }
    var l = !e.supportsCursorURIs || e.isTouchDevice;
    t.default = (function () {
      function c() {
        i(this, c), this._target = null, this._canvas = document.createElement("canvas"), l && (this._canvas.style.position = "fixed", this._canvas.style.zIndex = "65535", this._canvas.style.pointerEvents = "none", this._canvas.style.userSelect = "none", this._canvas.style.WebkitUserSelect = "none", this._canvas.style.visibility = "hidden"), this._position = {
          x: 0,
          y: 0
        }, this._hotSpot = {
          x: 0,
          y: 0
        }, this._eventHandlers = {
          mouseover: this._handleMouseOver.bind(this),
          mouseleave: this._handleMouseLeave.bind(this),
          mousemove: this._handleMouseMove.bind(this),
          mouseup: this._handleMouseUp.bind(this)
        };
      }
      return s(c, [{
        key: "attach",
        value: function (u) {
          if (this._target && this.detach(), this._target = u, l) {
            document.body.appendChild(this._canvas);
            var d = {
              capture: !0,
              passive: !0
            };
            this._target.addEventListener("mouseover", this._eventHandlers.mouseover, d), this._target.addEventListener("mouseleave", this._eventHandlers.mouseleave, d), this._target.addEventListener("mousemove", this._eventHandlers.mousemove, d), this._target.addEventListener("mouseup", this._eventHandlers.mouseup, d);
          }
          this.clear();
        }
      }, {
        key: "detach",
        value: function () {
          if (this._target) {
            if (l) {
              var u = {
                capture: !0,
                passive: !0
              };
              this._target.removeEventListener("mouseover", this._eventHandlers.mouseover, u), this._target.removeEventListener("mouseleave", this._eventHandlers.mouseleave, u), this._target.removeEventListener("mousemove", this._eventHandlers.mousemove, u), this._target.removeEventListener("mouseup", this._eventHandlers.mouseup, u), document.contains(this._canvas) && document.body.removeChild(this._canvas);
            }
            this._target = null;
          }
        }
      }, {
        key: "change",
        value: function (u, d, h, p, f) {
          if (p === 0 || f === 0) {
            this.clear();
            return;
          }
          this._position.x = this._position.x + this._hotSpot.x - d, this._position.y = this._position.y + this._hotSpot.y - h, this._hotSpot.x = d, this._hotSpot.y = h;
          var g = this._canvas.getContext("2d");
          this._canvas.width = p, this._canvas.height = f;
          var _ = new ImageData(new Uint8ClampedArray(u), p, f);
          if (g.clearRect(0, 0, p, f), g.putImageData(_, 0, 0), l) this._updatePosition();else {
            var b = this._canvas.toDataURL();
            this._target.style.cursor = "url(" + b + ")" + d + " " + h + ", default";
          }
        }
      }, {
        key: "clear",
        value: function () {
          this._target.style.cursor = "none", this._canvas.width = 0, this._canvas.height = 0, this._position.x = this._position.x + this._hotSpot.x, this._position.y = this._position.y + this._hotSpot.y, this._hotSpot.x = 0, this._hotSpot.y = 0;
        }
      }, {
        key: "move",
        value: function (u, d) {
          if (l) {
            window.visualViewport ? (this._position.x = u + window.visualViewport.offsetLeft, this._position.y = d + window.visualViewport.offsetTop) : (this._position.x = u, this._position.y = d), this._updatePosition();
            var h = document.elementFromPoint(u, d);
            this._updateVisibility(h);
          }
        }
      }, {
        key: "_handleMouseOver",
        value: function (u) {
          this._handleMouseMove(u);
        }
      }, {
        key: "_handleMouseLeave",
        value: function (u) {
          this._updateVisibility(u.relatedTarget);
        }
      }, {
        key: "_handleMouseMove",
        value: function (u) {
          this._updateVisibility(u.target), this._position.x = u.clientX - this._hotSpot.x, this._position.y = u.clientY - this._hotSpot.y, this._updatePosition();
        }
      }, {
        key: "_handleMouseUp",
        value: function (u) {
          var d = this,
            h = document.elementFromPoint(u.clientX, u.clientY);
          this._updateVisibility(h), this._captureIsActive() && window.setTimeout(function () {
            d._target && (h = document.elementFromPoint(u.clientX, u.clientY), d._updateVisibility(h));
          }, 0);
        }
      }, {
        key: "_showCursor",
        value: function () {
          this._canvas.style.visibility === "hidden" && (this._canvas.style.visibility = "");
        }
      }, {
        key: "_hideCursor",
        value: function () {
          this._canvas.style.visibility !== "hidden" && (this._canvas.style.visibility = "hidden");
        }
      }, {
        key: "_shouldShowCursor",
        value: function (u) {
          return u ? u === this._target ? !0 : !(!this._target.contains(u) || window.getComputedStyle(u).cursor !== "none") : !1;
        }
      }, {
        key: "_updateVisibility",
        value: function (u) {
          this._captureIsActive() && (u = document.captureElement), this._shouldShowCursor(u) ? this._showCursor() : this._hideCursor();
        }
      }, {
        key: "_updatePosition",
        value: function () {
          this._canvas.style.left = this._position.x + "px", this._canvas.style.top = this._position.y + "px";
        }
      }, {
        key: "_captureIsActive",
        value: function () {
          return document.captureElement && document.documentElement.contains(document.captureElement);
        }
      }]);
    })();
  })(_Ec)), _Ec;
}
function OoT() {
  return zP_ || (zP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0;
    var e = i(jMt());
    function n(k) {
      if (typeof WeakMap != "function") return null;
      var w = new WeakMap(),
        T = new WeakMap();
      return (n = function (I) {
        return I ? T : w;
      })(k);
    }
    function i(k, w) {
      if (k && k.__esModule) return k;
      if (k === null || r(k) != "object" && typeof k != "function") return {
        default: k
      };
      var T = n(w);
      if (T && T.has(k)) return T.get(k);
      var I = {
          __proto__: null
        },
        A = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var P in k) if (P !== "default" && {}.hasOwnProperty.call(k, P)) {
        var M = A ? Object.getOwnPropertyDescriptor(k, P) : null;
        M && (M.get || M.set) ? Object.defineProperty(I, P, M) : I[P] = k[P];
      }
      return I.default = k, T && T.set(k, I), I;
    }
    function r(k) {
      "@babel/helpers - typeof";

      return r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (w) {
        return typeof w;
      } : function (w) {
        return w && typeof Symbol == "function" && w.constructor === Symbol && w !== Symbol.prototype ? "symbol" : typeof w;
      }, r(k);
    }
    function s(k) {
      return c(k) || l(k) || a(k) || o();
    }
    function o() {
      throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }
    function a(k, w) {
      if (k) {
        if (typeof k == "string") return u(k, w);
        var T = {}.toString.call(k).slice(8, -1);
        return T === "Object" && k.constructor && (T = k.constructor.name), T === "Map" || T === "Set" ? Array.from(k) : T === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(T) ? u(k, w) : void 0;
      }
    }
    function l(k) {
      if (typeof Symbol < "u" && k[Symbol.iterator] != null || k["@@iterator"] != null) return Array.from(k);
    }
    function c(k) {
      if (Array.isArray(k)) return u(k);
    }
    function u(k, w) {
      (w == null || w > k.length) && (w = k.length);
      for (var T = 0, I = Array(w); T < w; T++) I[T] = k[T];
      return I;
    }
    function d(k, w) {
      if (!(k instanceof w)) throw new TypeError("Cannot call a class as a function");
    }
    function h(k, w) {
      for (var T = 0; T < w.length; T++) {
        var I = w[T];
        I.enumerable = I.enumerable || !1, I.configurable = !0, "value" in I && (I.writable = !0), Object.defineProperty(k, f(I.key), I);
      }
    }
    function p(k, w, T) {
      return w && h(k.prototype, w), Object.defineProperty(k, "prototype", {
        writable: !1
      }), k;
    }
    function f(k) {
      var w = g(k, "string");
      return r(w) == "symbol" ? w : w + "";
    }
    function g(k, w) {
      if (r(k) != "object" || !k) return k;
      var T = k[Symbol.toPrimitive];
      if (T !== void 0) {
        var I = T.call(k, w);
        if (r(I) != "object") return I;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(k);
    }
    var _ = 40 * 1024 * 1024,
      b = {
        CONNECTING: "connecting",
        OPEN: "open",
        CLOSING: "closing",
        CLOSED: "closed"
      },
      y = {
        CONNECTING: [WebSocket.CONNECTING, b.CONNECTING],
        OPEN: [WebSocket.OPEN, b.OPEN],
        CLOSING: [WebSocket.CLOSING, b.CLOSING],
        CLOSED: [WebSocket.CLOSED, b.CLOSED]
      },
      S = ["send", "close", "binaryType", "onerror", "onmessage", "onopen", "protocol", "readyState"];
    t.default = (function () {
      function k() {
        d(this, k), this._websocket = null, this._rQi = 0, this._rQlen = 0, this._rQbufferSize = 1024 * 1024 * 4, this._rQ = null, this._sQbufferSize = 1024 * 10, this._sQlen = 0, this._sQ = null, this._eventHandlers = {
          message: function () {},
          open: function () {},
          close: function () {},
          error: function () {}
        };
      }
      return p(k, [{
        key: "readyState",
        get: function () {
          var w;
          return this._websocket === null ? "unused" : (w = this._websocket.readyState, y.CONNECTING.includes(w) ? "connecting" : y.OPEN.includes(w) ? "open" : y.CLOSING.includes(w) ? "closing" : y.CLOSED.includes(w) ? "closed" : "unknown");
        }
      }, {
        key: "rQpeek8",
        value: function () {
          return this._rQ[this._rQi];
        }
      }, {
        key: "rQskipBytes",
        value: function (w) {
          this._rQi += w;
        }
      }, {
        key: "rQshift8",
        value: function () {
          return this._rQshift(1);
        }
      }, {
        key: "rQshift16",
        value: function () {
          return this._rQshift(2);
        }
      }, {
        key: "rQshift32",
        value: function () {
          return this._rQshift(4);
        }
      }, {
        key: "_rQshift",
        value: function (w) {
          for (var T = 0, I = w - 1; I >= 0; I--) T += this._rQ[this._rQi++] << I * 8;
          return T >>> 0;
        }
      }, {
        key: "rQshiftStr",
        value: function (w) {
          for (var T = "", I = 0; I < w; I += 4096) {
            var A = this.rQshiftBytes(Math.min(4096, w - I), !1);
            T += String.fromCharCode.apply(null, A);
          }
          return T;
        }
      }, {
        key: "rQshiftBytes",
        value: function (w) {
          var T = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
          return this._rQi += w, T ? this._rQ.slice(this._rQi - w, this._rQi) : this._rQ.subarray(this._rQi - w, this._rQi);
        }
      }, {
        key: "rQshiftTo",
        value: function (w, T) {
          w.set(new Uint8Array(this._rQ.buffer, this._rQi, T)), this._rQi += T;
        }
      }, {
        key: "rQpeekBytes",
        value: function (w) {
          var T = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
          return T ? this._rQ.slice(this._rQi, this._rQi + w) : this._rQ.subarray(this._rQi, this._rQi + w);
        }
      }, {
        key: "rQwait",
        value: function (w, T, I) {
          if (this._rQlen - this._rQi < T) {
            if (I) {
              if (this._rQi < I) throw new Error("rQwait cannot backup " + I + " bytes");
              this._rQi -= I;
            }
            return !0;
          }
          return !1;
        }
      }, {
        key: "sQpush8",
        value: function (w) {
          this._sQensureSpace(1), this._sQ[this._sQlen++] = w;
        }
      }, {
        key: "sQpush16",
        value: function (w) {
          this._sQensureSpace(2), this._sQ[this._sQlen++] = w >> 8 & 255, this._sQ[this._sQlen++] = w >> 0 & 255;
        }
      }, {
        key: "sQpush32",
        value: function (w) {
          this._sQensureSpace(4), this._sQ[this._sQlen++] = w >> 24 & 255, this._sQ[this._sQlen++] = w >> 16 & 255, this._sQ[this._sQlen++] = w >> 8 & 255, this._sQ[this._sQlen++] = w >> 0 & 255;
        }
      }, {
        key: "sQpushString",
        value: function (w) {
          var T = w.split("").map(function (I) {
            return I.charCodeAt(0);
          });
          this.sQpushBytes(new Uint8Array(T));
        }
      }, {
        key: "sQpushBytes",
        value: function (w) {
          for (var T = 0; T < w.length;) {
            this._sQensureSpace(1);
            var I = this._sQbufferSize - this._sQlen;
            I > w.length - T && (I = w.length - T), this._sQ.set(w.subarray(T, I), this._sQlen), this._sQlen += I, T += I;
          }
        }
      }, {
        key: "flush",
        value: function () {
          this._sQlen > 0 && this.readyState === "open" && (this._websocket.send(new Uint8Array(this._sQ.buffer, 0, this._sQlen)), this._sQlen = 0);
        }
      }, {
        key: "_sQensureSpace",
        value: function (w) {
          this._sQbufferSize - this._sQlen < w && this.flush();
        }
      }, {
        key: "off",
        value: function (w) {
          this._eventHandlers[w] = function () {};
        }
      }, {
        key: "on",
        value: function (w, T) {
          this._eventHandlers[w] = T;
        }
      }, {
        key: "_allocateBuffers",
        value: function () {
          this._rQ = new Uint8Array(this._rQbufferSize), this._sQ = new Uint8Array(this._sQbufferSize);
        }
      }, {
        key: "init",
        value: function () {
          this._allocateBuffers(), this._rQi = 0, this._websocket = null;
        }
      }, {
        key: "open",
        value: function (w, T) {
          this.attach(new WebSocket(w, T));
        }
      }, {
        key: "attach",
        value: function (w) {
          var T = this;
          this.init();
          for (var I = [].concat(s(Object.keys(w)), s(Object.getOwnPropertyNames(Object.getPrototypeOf(w)))), A = 0; A < S.length; A++) {
            var P = S[A];
            if (I.indexOf(P) < 0) throw new Error("Raw channel missing property: " + P);
          }
          this._websocket = w, this._websocket.binaryType = "arraybuffer", this._websocket.onmessage = this._recvMessage.bind(this), this._websocket.onopen = function () {
            e.Debug(">> WebSock.onopen"), T._websocket.protocol && e.Info("Server choose sub-protocol: " + T._websocket.protocol), T._eventHandlers.open(), e.Debug("<< WebSock.onopen");
          }, this._websocket.onclose = function (M) {
            e.Debug(">> WebSock.onclose"), T._eventHandlers.close(M), e.Debug("<< WebSock.onclose");
          }, this._websocket.onerror = function (M) {
            e.Debug(">> WebSock.onerror: " + M), T._eventHandlers.error(M), e.Debug("<< WebSock.onerror: " + M);
          };
        }
      }, {
        key: "close",
        value: function () {
          this._websocket && ((this.readyState === "connecting" || this.readyState === "open") && (e.Info("Closing WebSocket connection"), this._websocket.close()), this._websocket.onmessage = function () {});
        }
      }, {
        key: "_expandCompactRQ",
        value: function (w) {
          var T = (this._rQlen - this._rQi + w) * 8,
            I = this._rQbufferSize < T;
          if (I && (this._rQbufferSize = Math.max(this._rQbufferSize * 2, T)), this._rQbufferSize > _ && (this._rQbufferSize = _, this._rQbufferSize - (this._rQlen - this._rQi) < w)) throw new Error("Receive Queue buffer exceeded " + _ + " bytes, and the new message could not fit");
          if (I) {
            var A = this._rQ.buffer;
            this._rQ = new Uint8Array(this._rQbufferSize), this._rQ.set(new Uint8Array(A, this._rQi, this._rQlen - this._rQi));
          } else this._rQ.copyWithin(0, this._rQi, this._rQlen);
          this._rQlen = this._rQlen - this._rQi, this._rQi = 0;
        }
      }, {
        key: "_recvMessage",
        value: function (w) {
          this._rQlen == this._rQi && (this._rQlen = 0, this._rQi = 0);
          var T = new Uint8Array(w.data);
          T.length > this._rQbufferSize - this._rQlen && this._expandCompactRQ(T.length), this._rQ.set(T, this._rQlen), this._rQlen += T.length, this._rQlen - this._rQi > 0 ? this._eventHandlers.message() : e.Debug("Ignoring empty message");
        }
      }]);
    })();
  })(bEc)), bEc;
}
function FoT() {
  return VP_ || (VP_ = 1, (function (t) {
    Object.defineProperty(t, "__esModule", {
      value: !0
    }), t.default = void 0, t.default = {
      Again: 57349,
      AltLeft: 56,
      AltRight: 57400,
      ArrowDown: 57424,
      ArrowLeft: 57419,
      ArrowRight: 57421,
      ArrowUp: 57416,
      AudioVolumeDown: 57390,
      AudioVolumeMute: 57376,
      AudioVolumeUp: 57392,
      Backquote: 41,
      Backslash: 43,
      Backspace: 14,
      BracketLeft: 26,
      BracketRight: 27,
      BrowserBack: 57450,
      BrowserFavorites: 57446,
      BrowserForward: 57449,
      BrowserHome: 57394,
      BrowserRefresh: 57447,
      BrowserSearch: 57445,
      BrowserStop: 57448,
      CapsLock: 58,
      Comma: 51,
      ContextMenu: 57437,
      ControlLeft: 29,
      ControlRight: 57373,
      Convert: 121,
      Copy: 57464,
      Cut: 57404,
      Delete: 57427,
      Digit0: 11,
      Digit1: 2,
      Digit2: 3,
      Digit3: 4,
      Digit4: 5,
      Digit5: 6,
      Digit6: 7,
      Digit7: 8,
      Digit8: 9,
      Digit9: 10,
      Eject: 57469,
      End: 57423,
      Enter: 28,
      Equal: 13,
      Escape: 1,
      F1: 59,
      F10: 68,
      F11: 87,
      F12: 88,
      F13: 93,
      F14: 94,
      F15: 95,
      F16: 85,
      F17: 57347,
      F18: 57463,
      F19: 57348,
      F2: 60,
      F20: 90,
      F21: 116,
      F22: 57465,
      F23: 109,
      F24: 111,
      F3: 61,
      F4: 62,
      F5: 63,
      F6: 64,
      F7: 65,
      F8: 66,
      F9: 67,
      Find: 57409,
      Help: 57461,
      Hiragana: 119,
      Home: 57415,
      Insert: 57426,
      IntlBackslash: 86,
      IntlRo: 115,
      IntlYen: 125,
      KanaMode: 112,
      Katakana: 120,
      KeyA: 30,
      KeyB: 48,
      KeyC: 46,
      KeyD: 32,
      KeyE: 18,
      KeyF: 33,
      KeyG: 34,
      KeyH: 35,
      KeyI: 23,
      KeyJ: 36,
      KeyK: 37,
      KeyL: 38,
      KeyM: 50,
      KeyN: 49,
      KeyO: 24,
      KeyP: 25,
      KeyQ: 16,
      KeyR: 19,
      KeyS: 31,
      KeyT: 20,
      KeyU: 22,
      KeyV: 47,
      KeyW: 17,
      KeyX: 45,
      KeyY: 21,
      KeyZ: 44,
      Lang1: 114,
      Lang2: 113,
      Lang3: 120,
      Lang4: 119,
      Lang5: 118,
      LaunchApp1: 57451,
      LaunchApp2: 57377,
      LaunchMail: 57452,
      MediaPlayPause: 57378,
      MediaSelect: 57453,
      MediaStop: 57380,
      MediaTrackNext: 57369,
      MediaTrackPrevious: 57360,
      MetaLeft: 57435,
      MetaRight: 57436,
      Minus: 12,
      NonConvert: 123,
      NumLock: 69,
      Numpad0: 82,
      Numpad1: 79,
      Numpad2: 80,
      Numpad3: 81,
      Numpad4: 75,
      Numpad5: 76,
      Numpad6: 77,
      Numpad7: 71,
      Numpad8: 72,
      Numpad9: 73,
      NumpadAdd: 78,
      NumpadComma: 126,
      NumpadDecimal: 83,
      NumpadDivide: 57397,
      NumpadEnter: 57372,
      NumpadEqual: 89,
      NumpadMultiply: 55,
      NumpadParenLeft: 57462,
      NumpadParenRight: 57467,
      NumpadSubtract: 74,
      Open: 100,
      PageDown: 57425,
      PageUp: 57417,
      Paste: 101,
      Pause: 57414,
      Period: 52,
      Power: 57438,
      PrintScreen: 84,
      Props: 57350,
      Quote: 40,
      ScrollLock: 70,
      Semicolon: 39,
      ShiftLeft: 42,
      ShiftRight: 54,
      Slash: 53,
      Sleep: 57439,
      Space: 57,
      Suspend: 57381,
      Tab: 15,
      Undo: 57351,
      WakeUp: 57443
    };
  })(yEc)), yEc;
}
function BoT() {
  if (KP_) return Ynn;
  KP_ = 1, Object.defineProperty(Ynn, "__esModule", {
    value: !0
  }), Ynn.encodingName = e, Ynn.encodings = void 0;
  var t = Ynn.encodings = {
    encodingRaw: 0,
    encodingCopyRect: 1,
    encodingRRE: 2,
    encodingHextile: 5,
    encodingTight: 7,
    encodingZRLE: 16,
    encodingTightPNG: -260,
    encodingJPEG: 21,
    pseudoEncodingQualityLevel9: -23,
    pseudoEncodingQualityLevel0: -32,
    pseudoEncodingDesktopSize: -223,
    pseudoEncodingLastRect: -224,
    pseudoEncodingCursor: -239,
    pseudoEncodingQEMUExtendedKeyEvent: -258,
    pseudoEncodingQEMULedEvent: -261,
    pseudoEncodingDesktopName: -307,
    pseudoEncodingExtendedDesktopSize: -308,
    pseudoEncodingXvp: -309,
    pseudoEncodingFence: -312,
    pseudoEncodingContinuousUpdates: -313,
    pseudoEncodingCompressLevel9: -247,
    pseudoEncodingCompressLevel0: -256,
    pseudoEncodingVMwareCursor: 1464686180,
    pseudoEncodingExtendedClipboard: 3231835598
  };
  function e(n) {
    switch (n) {
      case t.encodingRaw:
        return "Raw";
      case t.encodingCopyRect:
        return "CopyRect";
      case t.encodingRRE:
        return "RRE";
      case t.encodingHextile:
        return "Hextile";
      case t.encodingTight:
        return "Tight";
      case t.encodingZRLE:
        return "ZRLE";
      case t.encodingTightPNG:
        return "TightPNG";
      case t.encodingJPEG:
        return "JPEG";
      default:
        return "[unknown encoding " + n + "]";
    }
  }
  return Ynn;
}