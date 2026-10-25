function kl() {
        if (jc) return $c;
        jc = 1;
        const e = pl(),
          t = hl(),
          r = new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),
          n = new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
        const s = /^[-+]?[0-9]+e/;
        return $c = new t("tag:yaml.org,2002:float", {
          kind: "scalar",
          resolve: function (e) {
            return null !== e && !!r.test(e) && (!!isFinite(parseFloat(e, 10)) || n.test(e));
          },
          construct: function (e) {
            let t = e.toLowerCase();
            const r = "-" === t[0] ? -1 : 1;
            return "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), ".inf" === t ? 1 === r ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : ".nan" === t ? NaN : r * parseFloat(t, 10);
          },
          predicate: function (t) {
            return "[object Number]" === Object.prototype.toString.call(t) && (t % 1 != 0 || e.isNegativeZero(t));
          },
          represent: function (t, r) {
            if (isNaN(t)) switch (r) {
              case "lowercase":
                return ".nan";
              case "uppercase":
                return ".NAN";
              case "camelcase":
                return ".NaN";
            } else if (Number.POSITIVE_INFINITY === t) switch (r) {
              case "lowercase":
                return ".inf";
              case "uppercase":
                return ".INF";
              case "camelcase":
                return ".Inf";
            } else if (Number.NEGATIVE_INFINITY === t) switch (r) {
              case "lowercase":
                return "-.inf";
              case "uppercase":
                return "-.INF";
              case "camelcase":
                return "-.Inf";
            } else if (e.isNegativeZero(t)) return "-0.0";
            const n = t.toString(10);
            return s.test(n) ? n.replace("e", ".e") : n;
          },
          defaultStyle: "lowercase"
        });
      }
      function xl() {
        return zc ? Gc : (zc = 1, Gc = vl().extend({
          implicit: [_l(), bl(), Sl(), kl()]
        }));
      }
      function El() {
        return Hc ? Wc : (Hc = 1, Wc = xl());
      }
      function Il() {
        if (Vc) return Kc;
        Vc = 1;
        const e = hl(),
          t = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),
          r = new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
        return Kc = new e("tag:yaml.org,2002:timestamp", {
          kind: "scalar",
          resolve: function (e) {
            return null !== e && (null !== t.exec(e) || null !== r.exec(e));
          },
          construct: function (e) {
            let n = 0,
              s = null,
              o = t.exec(e);
            if (null === o && (o = r.exec(e)), null === o) throw new Error("Date resolve error");
            const i = +o[1],
              a = +o[2] - 1,
              c = +o[3];
            if (!o[4]) return new Date(Date.UTC(i, a, c));
            const l = +o[4],
              u = +o[5],
              d = +o[6];
            if (o[7]) {
              for (n = o[7].slice(0, 3); n.length < 3;) n += "0";
              n = +n;
            }
            if (o[9]) {
              s = 6e4 * (60 * +o[10] + +(o[11] || 0)), "-" === o[9] && (s = -s);
            }
            const p = new Date(Date.UTC(i, a, c, l, u, d, n));
            return s && p.setTime(p.getTime() - s), p;
          },
          instanceOf: Date,
          represent: function (e) {
            return e.toISOString();
          }
        });
      }
      function Tl() {
        if (Qc) return Yc;
        Qc = 1;
        const e = hl();
        return Yc = new e("tag:yaml.org,2002:merge", {
          kind: "scalar",
          resolve: function (e) {
            return "<<" === e || null === e;
          }
        });
      }
      function Cl() {
        if (Zc) return Xc;
        Zc = 1;
        const e = hl(),
          t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=\n\r";
        return Xc = new e("tag:yaml.org,2002:binary", {
          kind: "scalar",
          resolve: function (e) {
            if (null === e) return !1;
            let r = 0;
            const n = e.length,
              s = t;
            for (let t = 0; t < n; t++) {
              const n = s.indexOf(e.charAt(t));
              if (!(n > 64)) {
                if (n < 0) return !1;
                r += 6;
              }
            }
            return r % 8 == 0;
          },
          construct: function (e) {
            const r = e.replace(/[\r\n=]/g, ""),
              n = r.length,
              s = t;
            let o = 0;
            const i = [];
            for (let e = 0; e < n; e++) e % 4 == 0 && e && (i.push(o >> 16 & 255), i.push(o >> 8 & 255), i.push(255 & o)), o = o << 6 | s.indexOf(r.charAt(e));
            const a = n % 4 * 6;
            return 0 === a ? (i.push(o >> 16 & 255), i.push(o >> 8 & 255), i.push(255 & o)) : 18 === a ? (i.push(o >> 10 & 255), i.push(o >> 2 & 255)) : 12 === a && i.push(o >> 4 & 255), new Uint8Array(i);
          },
          predicate: function (e) {
            return "[object Uint8Array]" === Object.prototype.toString.call(e);
          },
          represent: function (e) {
            let r = "",
              n = 0;
            const s = e.length,
              o = t;
            for (let t = 0; t < s; t++) t % 3 == 0 && t && (r += o[n >> 18 & 63], r += o[n >> 12 & 63], r += o[n >> 6 & 63], r += o[63 & n]), n = (n << 8) + e[t];
            const i = s % 3;
            return 0 === i ? (r += o[n >> 18 & 63], r += o[n >> 12 & 63], r += o[n >> 6 & 63], r += o[63 & n]) : 2 === i ? (r += o[n >> 10 & 63], r += o[n >> 4 & 63], r += o[n << 2 & 63], r += o[64]) : 1 === i && (r += o[n >> 2 & 63], r += o[n << 4 & 63], r += o[64], r += o[64]), r;
          }
        });
      }
      function Pl() {
        if (tl) return el;
        tl = 1;
        const e = hl(),
          t = Object.prototype.hasOwnProperty,
          r = Object.prototype.toString;
        return el = new e("tag:yaml.org,2002:omap", {
          kind: "sequence",
          resolve: function (e) {
            if (null === e) return !0;
            const n = {},
              s = e;
            for (let e = 0, o = s.length; e < o; e += 1) {
              const o = s[e];
              let i,
                a = !1;
              if ("[object Object]" !== r.call(o)) return !1;
              for (i in o) if (t.call(o, i)) {
                if (a) return !1;
                a = !0;
              }
              if (!a) return !1;
              if (t.call(n, i)) return !1;
              Object.defineProperty(n, i, {
                value: !0
              });
            }
            return !0;
          },
          construct: function (e) {
            return null !== e ? e : [];
          }
        });
      }
      function Al() {
        if (nl) return rl;
        nl = 1;
        const e = hl(),
          t = Object.prototype.toString;
        return rl = new e("tag:yaml.org,2002:pairs", {
          kind: "sequence",
          resolve: function (e) {
            if (null === e) return !0;
            const r = e,
              n = new Array(r.length);
            for (let e = 0, s = r.length; e < s; e += 1) {
              const s = r[e];
              if ("[object Object]" !== t.call(s)) return !1;
              const o = Object.keys(s);
              if (1 !== o.length) return !1;
              n[e] = [o[0], s[o[0]]];
            }
            return !0;
          },
          construct: function (e) {
            if (null === e) return [];
            const t = e,
              r = new Array(t.length);
            for (let e = 0, n = t.length; e < n; e += 1) {
              const n = t[e],
                s = Object.keys(n);
              r[e] = [s[0], n[s[0]]];
            }
            return r;
          }
        });
      }
      function Rl() {
        if (ol) return sl;
        ol = 1;
        const e = hl(),
          t = Object.prototype.hasOwnProperty;
        return sl = new e("tag:yaml.org,2002:set", {
          kind: "mapping",
          resolve: function (e) {
            if (null === e) return !0;
            const r = e;
            for (const e in r) if (t.call(r, e) && null !== r[e]) return !1;
            return !0;
          },
          construct: function (e) {
            return null !== e ? e : {};
          }
        });
      }
      function Ml() {
        return al ? il : (al = 1, il = El().extend({
          implicit: [Il(), Tl()],
          explicit: [Cl(), Pl(), Al(), Rl()]
        }));
      }