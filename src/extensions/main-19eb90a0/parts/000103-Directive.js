"use strict";

      function n(e, t) {
        let r = 0,
          n = e.length,
          s = !1;
        if (!t) {
          if (e.startsWith("data:")) return null;
          for (; r < e.length && e.charCodeAt(r) <= 32;) r += 1;
          for (; n > r + 1 && e.charCodeAt(n - 1) <= 32;) n -= 1;
          if (47 === e.charCodeAt(r) && 47 === e.charCodeAt(r + 1)) r += 2;else {
            const t = e.indexOf(":/", r);
            if (-1 !== t) {
              const n = t - r,
                s = e.charCodeAt(r),
                o = e.charCodeAt(r + 1),
                i = e.charCodeAt(r + 2),
                a = e.charCodeAt(r + 3),
                c = e.charCodeAt(r + 4);
              if (5 === n && 104 === s && 116 === o && 116 === i && 112 === a && 115 === c) ;else if (4 === n && 104 === s && 116 === o && 116 === i && 112 === a) ;else if (3 === n && 119 === s && 115 === o && 115 === i) ;else if (2 === n && 119 === s && 115 === o) ;else for (let n = r; n < t; n += 1) {
                const t = 32 | e.charCodeAt(n);
                if (!(t >= 97 && t <= 122 || t >= 48 && t <= 57 || 46 === t || 45 === t || 43 === t)) return null;
              }
              for (r = t + 2; 47 === e.charCodeAt(r);) r += 1;
            }
          }
          let t = -1,
            o = -1,
            i = -1;
          for (let a = r; a < n; a += 1) {
            const r = e.charCodeAt(a);
            if (35 === r || 47 === r || 63 === r) {
              n = a;
              break;
            }
            64 === r ? t = a : 93 === r ? o = a : 58 === r ? i = a : r >= 65 && r <= 90 && (s = !0);
          }
          if (-1 !== t && t > r && t < n && (r = t + 1), 91 === e.charCodeAt(r)) return -1 !== o ? e.slice(r + 1, o).toLowerCase() : null;
          -1 !== i && i > r && i < n && (n = i);
        }
        for (; n > r + 1 && 46 === e.charCodeAt(n - 1);) n -= 1;
        const o = 0 !== r || n !== e.length ? e.slice(r, n) : e;
        return s ? o.toLowerCase() : o;
      }
      function s(e) {
        return e >= 97 && e <= 122 || e >= 48 && e <= 57 || e > 127;
      }
      function o(e) {
        if (e.length > 255) return !1;
        if (0 === e.length) return !1;
        if (!s(e.charCodeAt(0)) && 46 !== e.charCodeAt(0) && 95 !== e.charCodeAt(0)) return !1;
        let t = -1,
          r = -1;
        const n = e.length;
        for (let o = 0; o < n; o += 1) {
          const n = e.charCodeAt(o);
          if (46 === n) {
            if (o - t > 64 || 46 === r || 45 === r || 95 === r) return !1;
            t = o;
          } else if (!s(n) && 45 !== n && 95 !== n) return !1;
          r = n;
        }
        return n - t - 1 <= 63 && 45 !== r;
      }
      r.d(t, {
        getDomain: () => m
      });
      const i = function ({
        allowIcannDomains: e = !0,
        allowPrivateDomains: t = !1,
        detectIp: r = !0,
        extractHostname: n = !0,
        mixedInputs: s = !0,
        validHosts: o = null,
        validateHostname: i = !0
      }) {
        return {
          allowIcannDomains: e,
          allowPrivateDomains: t,
          detectIp: r,
          extractHostname: n,
          mixedInputs: s,
          validHosts: o,
          validateHostname: i
        };
      }({});
      function a(e, t, r, s, a) {
        const c = function (e) {
          return void 0 === e ? i : function ({
            allowIcannDomains: e = !0,
            allowPrivateDomains: t = !1,
            detectIp: r = !0,
            extractHostname: n = !0,
            mixedInputs: s = !0,
            validHosts: o = null,
            validateHostname: i = !0
          }) {
            return {
              allowIcannDomains: e,
              allowPrivateDomains: t,
              detectIp: r,
              extractHostname: n,
              mixedInputs: s,
              validHosts: o,
              validateHostname: i
            };
          }(e);
        }(s);
        return "string" != typeof e ? a : (c.extractHostname ? c.mixedInputs ? a.hostname = n(e, o(e)) : a.hostname = n(e, !1) : a.hostname = e, 0 === t || null === a.hostname || c.detectIp && (a.isIp = function (e) {
          if (e.length < 3) return !1;
          let t = e.startsWith("[") ? 1 : 0,
            r = e.length;
          if ("]" === e[r - 1] && (r -= 1), r - t > 39) return !1;
          let n = !1;
          for (; t < r; t += 1) {
            const r = e.charCodeAt(t);
            if (58 === r) n = !0;else if (!(r >= 48 && r <= 57 || r >= 97 && r <= 102 || r >= 65 && r <= 90)) return !1;
          }
          return n;
        }(l = a.hostname) || function (e) {
          if (e.length < 7) return !1;
          if (e.length > 15) return !1;
          let t = 0;
          for (let r = 0; r < e.length; r += 1) {
            const n = e.charCodeAt(r);
            if (46 === n) t += 1;else if (n < 48 || n > 57) return !1;
          }
          return 3 === t && 46 !== e.charCodeAt(0) && 46 !== e.charCodeAt(e.length - 1);
        }(l), a.isIp) ? a : c.validateHostname && c.extractHostname && !o(a.hostname) ? (a.hostname = null, a) : (r(a.hostname, c, a), 2 === t || null === a.publicSuffix ? a : (a.domain = function (e, t, r) {
          if (null !== r.validHosts) {
            const e = r.validHosts;
            for (const r of e) if (function (e, t) {
              return !!e.endsWith(t) && (e.length === t.length || "." === e[e.length - t.length - 1]);
            }(t, r)) return r;
          }
          let n = 0;
          if (t.startsWith(".")) for (; n < t.length && "." === t[n];) n += 1;
          return e.length === t.length - n ? null : function (e, t) {
            const r = e.length - t.length - 2,
              n = e.lastIndexOf(".", r);
            return -1 === n ? e : e.slice(n + 1);
          }(t, e);
        }(a.publicSuffix, a.hostname, c), 3 === t || null === a.domain ? a : (a.subdomain = function (e, t) {
          return t.length === e.length ? "" : e.slice(0, -t.length - 1);
        }(a.hostname, a.domain), 4 === t || (a.domainWithoutSuffix = (u = a.domain, d = a.publicSuffix, u.slice(0, -d.length - 1))), a))));
        var l, u, d;
      }