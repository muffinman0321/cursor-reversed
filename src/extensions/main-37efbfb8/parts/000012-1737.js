1737(e, a, n) {
      "use strict";

      const t = n(4876),
        s = n(3226),
        o = {
          ftp: 21,
          file: null,
          gopher: 70,
          http: 80,
          https: 443,
          ws: 80,
          wss: 443
        },
        r = Symbol("failure");
      function i(e) {
        return t.ucs2.decode(e).length;
      }
      function m(e, a) {
        const n = e[a];
        return isNaN(n) ? void 0 : String.fromCodePoint(n);
      }
      function d(e) {
        return e >= 48 && e <= 57;
      }
      function l(e) {
        return e >= 65 && e <= 90 || e >= 97 && e <= 122;
      }
      function p(e) {
        return d(e) || e >= 65 && e <= 70 || e >= 97 && e <= 102;
      }
      function c(e) {
        return "." === e || "%2e" === e.toLowerCase();
      }
      function u(e) {
        return 2 === e.length && l(e.codePointAt(0)) && (":" === e[1] || "|" === e[1]);
      }
      function T(e) {
        return void 0 !== o[e];
      }
      function _(e) {
        return T(e.scheme);
      }
      function g(e) {
        let a = e.toString(16).toUpperCase();
        return 1 === a.length && (a = "0" + a), "%" + a;
      }
      function k(e) {
        return e <= 31 || e > 126;
      }
      const h = new Set([32, 34, 35, 60, 62, 63, 96, 123, 125]);
      function f(e) {
        return k(e) || h.has(e);
      }
      const v = new Set([47, 58, 59, 61, 64, 91, 92, 93, 94, 124]);
      function E(e) {
        return f(e) || v.has(e);
      }
      function y(e, a) {
        const n = String.fromCodePoint(e);
        return a(e) ? function (e) {
          const a = new Buffer(e);
          let n = "";
          for (let e = 0; e < a.length; ++e) n += g(a[e]);
          return n;
        }(n) : n;
      }
      function S(e) {
        let a = 10;
        if (e.length >= 2 && "0" === e.charAt(0) && "x" === e.charAt(1).toLowerCase() ? (e = e.substring(2), a = 16) : e.length >= 2 && "0" === e.charAt(0) && (e = e.substring(1), a = 8), "" === e) return 0;
        return (10 === a ? /[^0-9]/ : 16 === a ? /[^0-9A-Fa-f]/ : /[^0-7]/).test(e) ? r : parseInt(e, a);
      }
      function R(e, a) {
        if ("[" === e[0]) return "]" !== e[e.length - 1] ? r : function (e) {
          const a = [0, 0, 0, 0, 0, 0, 0, 0];
          let n = 0,
            s = null,
            o = 0;
          if (58 === (e = t.ucs2.decode(e))[o]) {
            if (58 !== e[o + 1]) return r;
            o += 2, ++n, s = n;
          }
          for (; o < e.length;) {
            if (8 === n) return r;
            if (58 === e[o]) {
              if (null !== s) return r;
              ++o, ++n, s = n;
              continue;
            }
            let t = 0,
              i = 0;
            for (; i < 4 && p(e[o]);) t = 16 * t + parseInt(m(e, o), 16), ++o, ++i;
            if (46 === e[o]) {
              if (0 === i) return r;
              if (o -= i, n > 6) return r;
              let t = 0;
              for (; void 0 !== e[o];) {
                let s = null;
                if (t > 0) {
                  if (!(46 === e[o] && t < 4)) return r;
                  ++o;
                }
                if (!d(e[o])) return r;
                for (; d(e[o]);) {
                  const a = parseInt(m(e, o));
                  if (null === s) s = a;else {
                    if (0 === s) return r;
                    s = 10 * s + a;
                  }
                  if (s > 255) return r;
                  ++o;
                }
                a[n] = 256 * a[n] + s, ++t, 2 !== t && 4 !== t || ++n;
              }
              if (4 !== t) return r;
              break;
            }
            if (58 === e[o]) {
              if (++o, void 0 === e[o]) return r;
            } else if (void 0 !== e[o]) return r;
            a[n] = t, ++n;
          }
          if (null !== s) {
            let e = n - s;
            for (n = 7; 0 !== n && e > 0;) {
              const t = a[s + e - 1];
              a[s + e - 1] = a[n], a[n] = t, --n, --e;
            }
          } else if (null === s && 8 !== n) return r;
          return a;
        }(e.substring(1, e.length - 1));
        if (!a) return function (e) {
          if (a = e, -1 !== a.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|\/|:|\?|@|\[|\\|\]/)) return r;
          var a;
          let n = "";
          const s = t.ucs2.decode(e);
          for (let e = 0; e < s.length; ++e) n += y(s[e], k);
          return n;
        }(e);
        const n = function (e) {
            const a = new Buffer(e),
              n = [];
            for (let e = 0; e < a.length; ++e) 37 !== a[e] ? n.push(a[e]) : 37 === a[e] && p(a[e + 1]) && p(a[e + 2]) ? (n.push(parseInt(a.slice(e + 1, e + 3).toString(), 16)), e += 2) : n.push(a[e]);
            return new Buffer(n).toString();
          }(e),
          o = s.toASCII(n, !1, s.PROCESSING_OPTIONS.NONTRANSITIONAL, !1);
        if (null === o) return r;
        if (-1 !== o.search(/\u0000|\u0009|\u000A|\u000D|\u0020|#|%|\/|:|\?|@|\[|\\|\]/)) return r;
        const i = function (e) {
          const a = e.split(".");
          if ("" === a[a.length - 1] && a.length > 1 && a.pop(), a.length > 4) return e;
          const n = [];
          for (const t of a) {
            if ("" === t) return e;
            const a = S(t);
            if (a === r) return e;
            n.push(a);
          }
          for (let e = 0; e < n.length - 1; ++e) if (n[e] > 255) return r;
          if (n[n.length - 1] >= Math.pow(256, 5 - n.length)) return r;
          let t = n.pop(),
            s = 0;
          for (const e of n) t += e * Math.pow(256, 3 - s), ++s;
          return t;
        }(o);
        return "number" == typeof i || i === r ? i : o;
      }
      function N(e) {
        return "number" == typeof e ? function (e) {
          let a = "",
            n = e;
          for (let e = 1; e <= 4; ++e) a = String(n % 256) + a, 4 !== e && (a = "." + a), n = Math.floor(n / 256);
          return a;
        }(e) : e instanceof Array ? "[" + function (e) {
          let a = "";
          const n = function (e) {
            let a = null,
              n = 1,
              t = null,
              s = 0;
            for (let o = 0; o < e.length; ++o) 0 !== e[o] ? (s > n && (a = t, n = s), t = null, s = 0) : (null === t && (t = o), ++s);
            return s > n && (a = t, n = s), {
              idx: a,
              len: n
            };
          }(e).idx;
          let t = !1;
          for (let s = 0; s <= 7; ++s) t && 0 === e[s] || (t && (t = !1), n !== s ? (a += e[s].toString(16), 7 !== s && (a += ":")) : (a += 0 === s ? "::" : ":", t = !0));
          return a;
        }(e) + "]" : e;
      }
      function C(e) {
        const a = e.path;
        var n;
        0 !== a.length && ("file" === e.scheme && 1 === a.length && (n = a[0], /^[A-Za-z]:$/.test(n)) || a.pop());
      }
      function I(e) {
        return "" !== e.username || "" !== e.password;
      }
      function b(e, a, n, s, o) {
        if (this.pointer = 0, this.input = e, this.base = a || null, this.encodingOverride = n || "utf-8", this.stateOverride = o, this.url = s, this.failure = !1, this.parseError = !1, !this.url) {
          this.url = {
            scheme: "",
            username: "",
            password: "",
            host: null,
            port: null,
            path: [],
            query: null,
            fragment: null,
            cannotBeABaseURL: !1
          };
          const e = function (e) {
            return e.replace(/^[\u0000-\u001F\u0020]+|[\u0000-\u001F\u0020]+$/g, "");
          }(this.input);
          e !== this.input && (this.parseError = !0), this.input = e;
        }
        const i = function (e) {
          return e.replace(/\u0009|\u000A|\u000D/g, "");
        }(this.input);
        for (i !== this.input && (this.parseError = !0), this.input = i, this.state = o || "scheme start", this.buffer = "", this.atFlag = !1, this.arrFlag = !1, this.passwordTokenSeenFlag = !1, this.input = t.ucs2.decode(this.input); this.pointer <= this.input.length; ++this.pointer) {
          const e = this.input[this.pointer],
            a = isNaN(e) ? void 0 : String.fromCodePoint(e),
            n = this["parse " + this.state](e, a);
          if (!n) break;
          if (n === r) {
            this.failure = !0;
            break;
          }
        }
      }
      b.prototype["parse scheme start"] = function (e, a) {
        if (l(e)) this.buffer += a.toLowerCase(), this.state = "scheme";else {
          if (this.stateOverride) return this.parseError = !0, r;
          this.state = "no scheme", --this.pointer;
        }
        return !0;
      }, b.prototype["parse scheme"] = function (e, a) {
        if (function (e) {
          return l(e) || d(e);
        }(e) || 43 === e || 45 === e || 46 === e) this.buffer += a.toLowerCase();else if (58 === e) {
          if (this.stateOverride) {
            if (_(this.url) && !T(this.buffer)) return !1;
            if (!_(this.url) && T(this.buffer)) return !1;
            if ((I(this.url) || null !== this.url.port) && "file" === this.buffer) return !1;
            if ("file" === this.url.scheme && ("" === this.url.host || null === this.url.host)) return !1;
          }
          if (this.url.scheme = this.buffer, this.buffer = "", this.stateOverride) return !1;
          "file" === this.url.scheme ? (47 === this.input[this.pointer + 1] && 47 === this.input[this.pointer + 2] || (this.parseError = !0), this.state = "file") : _(this.url) && null !== this.base && this.base.scheme === this.url.scheme ? this.state = "special relative or authority" : _(this.url) ? this.state = "special authority slashes" : 47 === this.input[this.pointer + 1] ? (this.state = "path or authority", ++this.pointer) : (this.url.cannotBeABaseURL = !0, this.url.path.push(""), this.state = "cannot-be-a-base-URL path");
        } else {
          if (this.stateOverride) return this.parseError = !0, r;
          this.buffer = "", this.state = "no scheme", this.pointer = -1;
        }
        return !0;
      }, b.prototype["parse no scheme"] = function (e) {
        return null === this.base || this.base.cannotBeABaseURL && 35 !== e ? r : (this.base.cannotBeABaseURL && 35 === e ? (this.url.scheme = this.base.scheme, this.url.path = this.base.path.slice(), this.url.query = this.base.query, this.url.fragment = "", this.url.cannotBeABaseURL = !0, this.state = "fragment") : "file" === this.base.scheme ? (this.state = "file", --this.pointer) : (this.state = "relative", --this.pointer), !0);
      }, b.prototype["parse special relative or authority"] = function (e) {
        return 47 === e && 47 === this.input[this.pointer + 1] ? (this.state = "special authority ignore slashes", ++this.pointer) : (this.parseError = !0, this.state = "relative", --this.pointer), !0;
      }, b.prototype["parse path or authority"] = function (e) {
        return 47 === e ? this.state = "authority" : (this.state = "path", --this.pointer), !0;
      }, b.prototype["parse relative"] = function (e) {
        return this.url.scheme = this.base.scheme, isNaN(e) ? (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.url.path = this.base.path.slice(), this.url.query = this.base.query) : 47 === e ? this.state = "relative slash" : 63 === e ? (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.url.path = this.base.path.slice(), this.url.query = "", this.state = "query") : 35 === e ? (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.url.path = this.base.path.slice(), this.url.query = this.base.query, this.url.fragment = "", this.state = "fragment") : _(this.url) && 92 === e ? (this.parseError = !0, this.state = "relative slash") : (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.url.path = this.base.path.slice(0, this.base.path.length - 1), this.state = "path", --this.pointer), !0;
      }, b.prototype["parse relative slash"] = function (e) {
        return !_(this.url) || 47 !== e && 92 !== e ? 47 === e ? this.state = "authority" : (this.url.username = this.base.username, this.url.password = this.base.password, this.url.host = this.base.host, this.url.port = this.base.port, this.state = "path", --this.pointer) : (92 === e && (this.parseError = !0), this.state = "special authority ignore slashes"), !0;
      }, b.prototype["parse special authority slashes"] = function (e) {
        return 47 === e && 47 === this.input[this.pointer + 1] ? (this.state = "special authority ignore slashes", ++this.pointer) : (this.parseError = !0, this.state = "special authority ignore slashes", --this.pointer), !0;
      }, b.prototype["parse special authority ignore slashes"] = function (e) {
        return 47 !== e && 92 !== e ? (this.state = "authority", --this.pointer) : this.parseError = !0, !0;
      }, b.prototype["parse authority"] = function (e, a) {
        if (64 === e) {
          this.parseError = !0, this.atFlag && (this.buffer = "%40" + this.buffer), this.atFlag = !0;
          const e = i(this.buffer);
          for (let a = 0; a < e; ++a) {
            const e = this.buffer.codePointAt(a);
            if (58 === e && !this.passwordTokenSeenFlag) {
              this.passwordTokenSeenFlag = !0;
              continue;
            }
            const n = y(e, E);
            this.passwordTokenSeenFlag ? this.url.password += n : this.url.username += n;
          }
          this.buffer = "";
        } else if (isNaN(e) || 47 === e || 63 === e || 35 === e || _(this.url) && 92 === e) {
          if (this.atFlag && "" === this.buffer) return this.parseError = !0, r;
          this.pointer -= i(this.buffer) + 1, this.buffer = "", this.state = "host";
        } else this.buffer += a;
        return !0;
      }, b.prototype["parse hostname"] = b.prototype["parse host"] = function (e, a) {
        if (this.stateOverride && "file" === this.url.scheme) --this.pointer, this.state = "file host";else if (58 !== e || this.arrFlag) {
          if (isNaN(e) || 47 === e || 63 === e || 35 === e || _(this.url) && 92 === e) {
            if (--this.pointer, _(this.url) && "" === this.buffer) return this.parseError = !0, r;
            if (this.stateOverride && "" === this.buffer && (I(this.url) || null !== this.url.port)) return this.parseError = !0, !1;
            const e = R(this.buffer, _(this.url));
            if (e === r) return r;
            if (this.url.host = e, this.buffer = "", this.state = "path start", this.stateOverride) return !1;
          } else 91 === e ? this.arrFlag = !0 : 93 === e && (this.arrFlag = !1), this.buffer += a;
        } else {
          if ("" === this.buffer) return this.parseError = !0, r;
          const e = R(this.buffer, _(this.url));
          if (e === r) return r;
          if (this.url.host = e, this.buffer = "", this.state = "port", "hostname" === this.stateOverride) return !1;
        }
        return !0;
      }, b.prototype["parse port"] = function (e, a) {
        if (d(e)) this.buffer += a;else {
          if (!(isNaN(e) || 47 === e || 63 === e || 35 === e || _(this.url) && 92 === e || this.stateOverride)) return this.parseError = !0, r;
          if ("" !== this.buffer) {
            const e = parseInt(this.buffer);
            if (e > Math.pow(2, 16) - 1) return this.parseError = !0, r;
            this.url.port = e === (n = this.url.scheme, o[n]) ? null : e, this.buffer = "";
          }
          if (this.stateOverride) return !1;
          this.state = "path start", --this.pointer;
        }
        var n;
        return !0;
      };
      const w = new Set([47, 92, 63, 35]);
      b.prototype["parse file"] = function (e) {
        var a, n;
        return this.url.scheme = "file", 47 === e || 92 === e ? (92 === e && (this.parseError = !0), this.state = "file slash") : null !== this.base && "file" === this.base.scheme ? isNaN(e) ? (this.url.host = this.base.host, this.url.path = this.base.path.slice(), this.url.query = this.base.query) : 63 === e ? (this.url.host = this.base.host, this.url.path = this.base.path.slice(), this.url.query = "", this.state = "query") : 35 === e ? (this.url.host = this.base.host, this.url.path = this.base.path.slice(), this.url.query = this.base.query, this.url.fragment = "", this.state = "fragment") : (this.input.length - this.pointer - 1 == 0 || (a = e, n = this.input[this.pointer + 1], !l(a) || 58 !== n && 124 !== n) || this.input.length - this.pointer - 1 >= 2 && !w.has(this.input[this.pointer + 2]) ? (this.url.host = this.base.host, this.url.path = this.base.path.slice(), C(this.url)) : this.parseError = !0, this.state = "path", --this.pointer) : (this.state = "path", --this.pointer), !0;
      }, b.prototype["parse file slash"] = function (e) {
        var a;
        return 47 === e || 92 === e ? (92 === e && (this.parseError = !0), this.state = "file host") : (null !== this.base && "file" === this.base.scheme && (2 === (a = this.base.path[0]).length && l(a.codePointAt(0)) && ":" === a[1] ? this.url.path.push(this.base.path[0]) : this.url.host = this.base.host), this.state = "path", --this.pointer), !0;
      }, b.prototype["parse file host"] = function (e, a) {
        if (isNaN(e) || 47 === e || 92 === e || 63 === e || 35 === e) {
          if (--this.pointer, !this.stateOverride && u(this.buffer)) this.parseError = !0, this.state = "path";else if ("" === this.buffer) {
            if (this.url.host = "", this.stateOverride) return !1;
            this.state = "path start";
          } else {
            let e = R(this.buffer, _(this.url));
            if (e === r) return r;
            if ("localhost" === e && (e = ""), this.url.host = e, this.stateOverride) return !1;
            this.buffer = "", this.state = "path start";
          }
        } else this.buffer += a;
        return !0;
      }, b.prototype["parse path start"] = function (e) {
        return _(this.url) ? (92 === e && (this.parseError = !0), this.state = "path", 47 !== e && 92 !== e && --this.pointer) : this.stateOverride || 63 !== e ? this.stateOverride || 35 !== e ? void 0 !== e && (this.state = "path", 47 !== e && --this.pointer) : (this.url.fragment = "", this.state = "fragment") : (this.url.query = "", this.state = "query"), !0;
      }, b.prototype["parse path"] = function (e) {
        if (isNaN(e) || 47 === e || _(this.url) && 92 === e || !this.stateOverride && (63 === e || 35 === e)) {
          if (_(this.url) && 92 === e && (this.parseError = !0), ".." === (a = (a = this.buffer).toLowerCase()) || "%2e." === a || ".%2e" === a || "%2e%2e" === a ? (C(this.url), 47 === e || _(this.url) && 92 === e || this.url.path.push("")) : !c(this.buffer) || 47 === e || _(this.url) && 92 === e ? c(this.buffer) || ("file" === this.url.scheme && 0 === this.url.path.length && u(this.buffer) && ("" !== this.url.host && null !== this.url.host && (this.parseError = !0, this.url.host = ""), this.buffer = this.buffer[0] + ":"), this.url.path.push(this.buffer)) : this.url.path.push(""), this.buffer = "", "file" === this.url.scheme && (void 0 === e || 63 === e || 35 === e)) for (; this.url.path.length > 1 && "" === this.url.path[0];) this.parseError = !0, this.url.path.shift();
          63 === e && (this.url.query = "", this.state = "query"), 35 === e && (this.url.fragment = "", this.state = "fragment");
        } else 37 !== e || p(this.input[this.pointer + 1]) && p(this.input[this.pointer + 2]) || (this.parseError = !0), this.buffer += y(e, f);
        var a;
        return !0;
      }, b.prototype["parse cannot-be-a-base-URL path"] = function (e) {
        return 63 === e ? (this.url.query = "", this.state = "query") : 35 === e ? (this.url.fragment = "", this.state = "fragment") : (isNaN(e) || 37 === e || (this.parseError = !0), 37 !== e || p(this.input[this.pointer + 1]) && p(this.input[this.pointer + 2]) || (this.parseError = !0), isNaN(e) || (this.url.path[0] = this.url.path[0] + y(e, k))), !0;
      }, b.prototype["parse query"] = function (e, a) {
        if (isNaN(e) || !this.stateOverride && 35 === e) {
          _(this.url) && "ws" !== this.url.scheme && "wss" !== this.url.scheme || (this.encodingOverride = "utf-8");
          const a = new Buffer(this.buffer);
          for (let e = 0; e < a.length; ++e) a[e] < 33 || a[e] > 126 || 34 === a[e] || 35 === a[e] || 60 === a[e] || 62 === a[e] ? this.url.query += g(a[e]) : this.url.query += String.fromCodePoint(a[e]);
          this.buffer = "", 35 === e && (this.url.fragment = "", this.state = "fragment");
        } else 37 !== e || p(this.input[this.pointer + 1]) && p(this.input[this.pointer + 2]) || (this.parseError = !0), this.buffer += a;
        return !0;
      }, b.prototype["parse fragment"] = function (e) {
        return isNaN(e) || (0 === e ? this.parseError = !0 : (37 !== e || p(this.input[this.pointer + 1]) && p(this.input[this.pointer + 2]) || (this.parseError = !0), this.url.fragment += y(e, k))), !0;
      }, e.exports.serializeURL = function (e, a) {
        let n = e.scheme + ":";
        if (null !== e.host ? (n += "//", "" === e.username && "" === e.password || (n += e.username, "" !== e.password && (n += ":" + e.password), n += "@"), n += N(e.host), null !== e.port && (n += ":" + e.port)) : null === e.host && "file" === e.scheme && (n += "//"), e.cannotBeABaseURL) n += e.path[0];else for (const a of e.path) n += "/" + a;
        return null !== e.query && (n += "?" + e.query), a || null === e.fragment || (n += "#" + e.fragment), n;
      }, e.exports.serializeURLOrigin = function (a) {
        switch (a.scheme) {
          case "blob":
            try {
              return e.exports.serializeURLOrigin(e.exports.parseURL(a.path[0]));
            } catch (e) {
              return "null";
            }
          case "ftp":
          case "gopher":
          case "http":
          case "https":
          case "ws":
          case "wss":
            return function (e) {
              let a = e.scheme + "://";
              return a += N(e.host), null !== e.port && (a += ":" + e.port), a;
            }({
              scheme: a.scheme,
              host: a.host,
              port: a.port
            });
          case "file":
            return "file://";
          default:
            return "null";
        }
      }, e.exports.basicURLParse = function (e, a) {
        void 0 === a && (a = {});
        const n = new b(e, a.baseURL, a.encodingOverride, a.url, a.stateOverride);
        return n.failure ? "failure" : n.url;
      }, e.exports.setTheUsername = function (e, a) {
        e.username = "";
        const n = t.ucs2.decode(a);
        for (let a = 0; a < n.length; ++a) e.username += y(n[a], E);
      }, e.exports.setThePassword = function (e, a) {
        e.password = "";
        const n = t.ucs2.decode(a);
        for (let a = 0; a < n.length; ++a) e.password += y(n[a], E);
      }, e.exports.serializeHost = N, e.exports.cannotHaveAUsernamePasswordPort = function (e) {
        return null === e.host || "" === e.host || e.cannotBeABaseURL || "file" === e.scheme;
      }, e.exports.serializeInteger = function (e) {
        return String(e);
      }, e.exports.parseURL = function (a, n) {
        return void 0 === n && (n = {}), e.exports.basicURLParse(a, {
          baseURL: n.baseURL,
          encodingOverride: n.encodingOverride
        });
      };
    },
    4945(e) {
      "use strict";

      e.exports.wrapperSymbol = Symbol("wrapper"), e.exports.implSymbol = Symbol("impl");
    },
    493(e, a, n) {
      const {
          isexe: t,
          sync: s
        } = n(9864),
        {
          join: o,
          delimiter: r,
          sep: i,
          posix: m
        } = n(6928),
        d = "win32" === process.platform,
        l = new RegExp(`[${m.sep}${i === m.sep ? "" : i}]`.replace(/(\\)/g, "\\$1")),
        p = new RegExp(`^\\.${l.source}`),
        c = e => Object.assign(new Error(`not found: ${e}`), {
          code: "ENOENT"
        }),
        u = (e, {
          path: a = process.env.PATH,
          pathExt: n = process.env.PATHEXT,
          delimiter: t = r
        }) => {
          const s = e.match(l) ? [""] : [...(d ? [process.cwd()] : []), ...(a || "").split(t)];
          if (d) {
            const a = n || [".EXE", ".CMD", ".BAT", ".COM"].join(t),
              o = a.split(t).flatMap(e => [e, e.toLowerCase()]);
            return e.includes(".") && "" !== o[0] && o.unshift(""), {
              pathEnv: s,
              pathExt: o,
              pathExtExe: a
            };
          }
          return {
            pathEnv: s,
            pathExt: [""]
          };
        },
        T = (e, a) => {
          const n = /^".*"$/.test(e) ? e.slice(1, -1) : e;
          return (!n && p.test(a) ? a.slice(0, 2) : "") + o(n, a);
        },
        _ = async (e, a = {}) => {
          const {
              pathEnv: n,
              pathExt: s,
              pathExtExe: o
            } = u(e, a),
            r = [];
          for (const i of n) {
            const n = T(i, e);
            for (const e of s) {
              const s = n + e;
              if (await t(s, {
                pathExt: o,
                ignoreErrors: !0
              })) {
                if (!a.all) return s;
                r.push(s);
              }
            }
          }
          if (a.all && r.length) return r;
          if (a.nothrow) return null;
          throw c(e);
        };
      e.exports = _, _.sync = (e, a = {}) => {
        const {
            pathEnv: n,
            pathExt: t,
            pathExtExe: o
          } = u(e, a),
          r = [];
        for (const i of n) {
          const n = T(i, e);
          for (const e of t) {
            const t = n + e;
            if (s(t, {
              pathExt: o,
              ignoreErrors: !0
            })) {
              if (!a.all) return t;
              r.push(t);
            }
          }
        }
        if (a.all && r.length) return r;
        if (a.nothrow) return null;
        throw c(e);
      };
    },
    7615(e) {
      e.exports = function e(a, n) {
        if (a && n) return e(a)(n);
        if ("function" != typeof a) throw new TypeError("need wrapper function");
        return Object.keys(a).forEach((function (e) {
          t[e] = a[e];
        })), t;
        function t() {
          for (var e = new Array(arguments.length), n = 0; n < e.length; n++) e[n] = arguments[n];
          var t = a.apply(this, e),
            s = e[e.length - 1];
          return "function" == typeof t && t !== s && Object.keys(s).forEach((function (e) {
            t[e] = s[e];
          })), t;
        }
      };
    },
    6982(e) {
      "use strict";

      e.exports = require("crypto");
    },
    9896(e) {
      "use strict";

      e.exports = require("fs");
    },
    1943(e) {
      "use strict";

      e.exports = require("fs/promises");
    },
    5919(e) {
      "use strict";

      e.exports = require("node:worker_threads");
    },
    6928(e) {
      "use strict";

      e.exports = require("path");
    },
    4876(e) {
      "use strict";

      e.exports = require("punycode");
    },
    4526(e, a, n) {
      "use strict";

      Object.defineProperty(a, "__esModule", {
        value: !0
      }), a.BinaryReader = a.BinaryWriter = a.WireType = void 0;
      const t = n(5629),
        s = n(3401),
        o = n(7727);
      var r;
      !function (e) {
        e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
      }(r || (a.WireType = r = {}));
      a.BinaryWriter = class {
        constructor(e) {
          this.stack = [], this.textEncoder = null != e ? e : new TextEncoder(), this.chunks = [], this.buf = [];
        }
        finish() {
          this.chunks.push(new Uint8Array(this.buf));
          let e = 0;
          for (let a = 0; a < this.chunks.length; a++) e += this.chunks[a].length;
          let a = new Uint8Array(e),
            n = 0;
          for (let e = 0; e < this.chunks.length; e++) a.set(this.chunks[e], n), n += this.chunks[e].length;
          return this.chunks = [], a;
        }
        fork() {
          return this.stack.push({
            chunks: this.chunks,
            buf: this.buf
          }), this.chunks = [], this.buf = [], this;
        }
        join() {
          let e = this.finish(),
            a = this.stack.pop();
          if (!a) throw new Error("invalid state, fork stack empty");
          return this.chunks = a.chunks, this.buf = a.buf, this.uint32(e.byteLength), this.raw(e);
        }
        tag(e, a) {
          return this.uint32((e << 3 | a) >>> 0);
        }
        raw(e) {
          return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
        }
        uint32(e) {
          for ((0, s.assertUInt32)(e); e > 127;) this.buf.push(127 & e | 128), e >>>= 7;
          return this.buf.push(e), this;
        }
        int32(e) {
          return (0, s.assertInt32)(e), (0, t.varint32write)(e, this.buf), this;
        }
        bool(e) {
          return this.buf.push(e ? 1 : 0), this;
        }
        bytes(e) {
          return this.uint32(e.byteLength), this.raw(e);
        }
        string(e) {
          let a = this.textEncoder.encode(e);
          return this.uint32(a.byteLength), this.raw(a);
        }
        float(e) {
          (0, s.assertFloat32)(e);
          let a = new Uint8Array(4);
          return new DataView(a.buffer).setFloat32(0, e, !0), this.raw(a);
        }
        double(e) {
          let a = new Uint8Array(8);
          return new DataView(a.buffer).setFloat64(0, e, !0), this.raw(a);
        }
        fixed32(e) {
          (0, s.assertUInt32)(e);
          let a = new Uint8Array(4);
          return new DataView(a.buffer).setUint32(0, e, !0), this.raw(a);
        }
        sfixed32(e) {
          (0, s.assertInt32)(e);
          let a = new Uint8Array(4);
          return new DataView(a.buffer).setInt32(0, e, !0), this.raw(a);
        }
        sint32(e) {
          return (0, s.assertInt32)(e), e = (e << 1 ^ e >> 31) >>> 0, (0, t.varint32write)(e, this.buf), this;
        }
        sfixed64(e) {
          let a = new Uint8Array(8),
            n = new DataView(a.buffer),
            t = o.protoInt64.enc(e);
          return n.setInt32(0, t.lo, !0), n.setInt32(4, t.hi, !0), this.raw(a);
        }
        fixed64(e) {
          let a = new Uint8Array(8),
            n = new DataView(a.buffer),
            t = o.protoInt64.uEnc(e);
          return n.setInt32(0, t.lo, !0), n.setInt32(4, t.hi, !0), this.raw(a);
        }
        int64(e) {
          let a = o.protoInt64.enc(e);
          return (0, t.varint64write)(a.lo, a.hi, this.buf), this;
        }
        sint64(e) {
          let a = o.protoInt64.enc(e),
            n = a.hi >> 31,
            s = a.lo << 1 ^ n,
            r = (a.hi << 1 | a.lo >>> 31) ^ n;
          return (0, t.varint64write)(s, r, this.buf), this;
        }
        uint64(e) {
          let a = o.protoInt64.uEnc(e);
          return (0, t.varint64write)(a.lo, a.hi, this.buf), this;
        }
      };
      a.BinaryReader = class {
        constructor(e, a) {
          this.varint64 = t.varint64read, this.uint32 = t.varint32read, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = null != a ? a : new TextDecoder();
        }
        tag() {
          let e = this.uint32(),
            a = e >>> 3,
            n = 7 & e;
          if (a <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + a + " wire type " + n);
          return [a, n];
        }
        skip(e, a) {
          let n = this.pos;
          switch (e) {
            case r.Varint:
              for (; 128 & this.buf[this.pos++];);
              break;
            case r.Bit64:
              this.pos += 4;
            case r.Bit32:
              this.pos += 4;
              break;
            case r.LengthDelimited:
              let n = this.uint32();
              this.pos += n;
              break;
            case r.StartGroup:
              for (;;) {
                const [e, n] = this.tag();
                if (n === r.EndGroup) {
                  if (void 0 !== a && e !== a) throw new Error("invalid end group tag");
                  break;
                }
                this.skip(n, e);
              }
              break;
            default:
              throw new Error("cant skip wire type " + e);
          }
          return this.assertBounds(), this.buf.subarray(n, this.pos);
        }
        assertBounds() {
          if (this.pos > this.len) throw new RangeError("premature EOF");
        }
        int32() {
          return 0 | this.uint32();
        }
        sint32() {
          let e = this.uint32();
          return e >>> 1 ^ -(1 & e);
        }
        int64() {
          return o.protoInt64.dec(...this.varint64());
        }
        uint64() {
          return o.protoInt64.uDec(...this.varint64());
        }
        sint64() {
          let [e, a] = this.varint64(),
            n = -(1 & e);
          return e = (e >>> 1 | (1 & a) << 31) ^ n, a = a >>> 1 ^ n, o.protoInt64.dec(e, a);
        }
        bool() {
          let [e, a] = this.varint64();
          return 0 !== e || 0 !== a;
        }
        fixed32() {
          return this.view.getUint32((this.pos += 4) - 4, !0);
        }
        sfixed32() {
          return this.view.getInt32((this.pos += 4) - 4, !0);
        }
        fixed64() {
          return o.protoInt64.uDec(this.sfixed32(), this.sfixed32());
        }
        sfixed64() {
          return o.protoInt64.dec(this.sfixed32(), this.sfixed32());
        }
        float() {
          return this.view.getFloat32((this.pos += 4) - 4, !0);
        }
        double() {
          return this.view.getFloat64((this.pos += 8) - 8, !0);
        }
        bytes() {
          let e = this.uint32(),
            a = this.pos;
          return this.pos += e, this.assertBounds(), this.buf.subarray(a, a + e);
        }
        string() {
          return this.textDecoder.decode(this.bytes());
        }
      };
    }