"use strict";

      function n(t, r) {
        let e = 0,
          n = t.length,
          s = !1;
        if (!r) {
          if (t.startsWith("data:")) return null;
          for (; e < t.length && t.charCodeAt(e) <= 32;) e += 1;
          for (; n > e + 1 && t.charCodeAt(n - 1) <= 32;) n -= 1;
          if (47 === t.charCodeAt(e) && 47 === t.charCodeAt(e + 1)) e += 2;else {
            const r = t.indexOf(":/", e);
            if (-1 !== r) {
              const n = r - e,
                s = t.charCodeAt(e),
                i = t.charCodeAt(e + 1),
                o = t.charCodeAt(e + 2),
                a = t.charCodeAt(e + 3),
                u = t.charCodeAt(e + 4);
              if (5 === n && 104 === s && 116 === i && 116 === o && 112 === a && 115 === u) ;else if (4 === n && 104 === s && 116 === i && 116 === o && 112 === a) ;else if (3 === n && 119 === s && 115 === i && 115 === o) ;else if (2 === n && 119 === s && 115 === i) ;else for (let n = e; n < r; n += 1) {
                const r = 32 | t.charCodeAt(n);
                if (!(r >= 97 && r <= 122 || r >= 48 && r <= 57 || 46 === r || 45 === r || 43 === r)) return null;
              }
              for (e = r + 2; 47 === t.charCodeAt(e);) e += 1;
            }
          }
          let r = -1,
            i = -1,
            o = -1;
          for (let a = e; a < n; a += 1) {
            const e = t.charCodeAt(a);
            if (35 === e || 47 === e || 63 === e) {
              n = a;
              break;
            }
            64 === e ? r = a : 93 === e ? i = a : 58 === e ? o = a : e >= 65 && e <= 90 && (s = !0);
          }
          if (-1 !== r && r > e && r < n && (e = r + 1), 91 === t.charCodeAt(e)) return -1 !== i ? t.slice(e + 1, i).toLowerCase() : null;
          -1 !== o && o > e && o < n && (n = o);
        }
        for (; n > e + 1 && 46 === t.charCodeAt(n - 1);) n -= 1;
        const i = 0 !== e || n !== t.length ? t.slice(e, n) : t;
        return s ? i.toLowerCase() : i;
      }
      function s(t) {
        return t >= 97 && t <= 122 || t >= 48 && t <= 57 || t > 127;
      }
      function i(t) {
        if (t.length > 255) return !1;
        if (0 === t.length) return !1;
        if (!s(t.charCodeAt(0)) && 46 !== t.charCodeAt(0) && 95 !== t.charCodeAt(0)) return !1;
        let r = -1,
          e = -1;
        const n = t.length;
        for (let i = 0; i < n; i += 1) {
          const n = t.charCodeAt(i);
          if (46 === n) {
            if (i - r > 64 || 46 === e || 45 === e || 95 === e) return !1;
            r = i;
          } else if (!s(n) && 45 !== n && 95 !== n) return !1;
          e = n;
        }
        return n - r - 1 <= 63 && 45 !== e;
      }
      e.d(r, {
        getDomain: () => f
      });
      const o = function ({
        allowIcannDomains: t = !0,
        allowPrivateDomains: r = !1,
        detectIp: e = !0,
        extractHostname: n = !0,
        mixedInputs: s = !0,
        validHosts: i = null,
        validateHostname: o = !0
      }) {
        return {
          allowIcannDomains: t,
          allowPrivateDomains: r,
          detectIp: e,
          extractHostname: n,
          mixedInputs: s,
          validHosts: i,
          validateHostname: o
        };
      }({});
      function a(t, r, e, s, a) {
        const u = function (t) {
          return void 0 === t ? o : function ({
            allowIcannDomains: t = !0,
            allowPrivateDomains: r = !1,
            detectIp: e = !0,
            extractHostname: n = !0,
            mixedInputs: s = !0,
            validHosts: i = null,
            validateHostname: o = !0
          }) {
            return {
              allowIcannDomains: t,
              allowPrivateDomains: r,
              detectIp: e,
              extractHostname: n,
              mixedInputs: s,
              validHosts: i,
              validateHostname: o
            };
          }(t);
        }(s);
        return "string" != typeof t ? a : (u.extractHostname ? u.mixedInputs ? a.hostname = n(t, i(t)) : a.hostname = n(t, !1) : a.hostname = t, 0 === r || null === a.hostname || u.detectIp && (a.isIp = function (t) {
          if (t.length < 3) return !1;
          let r = t.startsWith("[") ? 1 : 0,
            e = t.length;
          if ("]" === t[e - 1] && (e -= 1), e - r > 39) return !1;
          let n = !1;
          for (; r < e; r += 1) {
            const e = t.charCodeAt(r);
            if (58 === e) n = !0;else if (!(e >= 48 && e <= 57 || e >= 97 && e <= 102 || e >= 65 && e <= 90)) return !1;
          }
          return n;
        }(c = a.hostname) || function (t) {
          if (t.length < 7) return !1;
          if (t.length > 15) return !1;
          let r = 0;
          for (let e = 0; e < t.length; e += 1) {
            const n = t.charCodeAt(e);
            if (46 === n) r += 1;else if (n < 48 || n > 57) return !1;
          }
          return 3 === r && 46 !== t.charCodeAt(0) && 46 !== t.charCodeAt(t.length - 1);
        }(c), a.isIp) ? a : u.validateHostname && u.extractHostname && !i(a.hostname) ? (a.hostname = null, a) : (e(a.hostname, u, a), 2 === r || null === a.publicSuffix ? a : (a.domain = function (t, r, e) {
          if (null !== e.validHosts) {
            const t = e.validHosts;
            for (const e of t) if (function (t, r) {
              return !!t.endsWith(r) && (t.length === r.length || "." === t[t.length - r.length - 1]);
            }(r, e)) return e;
          }
          let n = 0;
          if (r.startsWith(".")) for (; n < r.length && "." === r[n];) n += 1;
          return t.length === r.length - n ? null : function (t, r) {
            const e = t.length - r.length - 2,
              n = t.lastIndexOf(".", e);
            return -1 === n ? t : t.slice(n + 1);
          }(r, t);
        }(a.publicSuffix, a.hostname, u), 3 === r || null === a.domain ? a : (a.subdomain = function (t, r) {
          return r.length === t.length ? "" : t.slice(0, -r.length - 1);
        }(a.hostname, a.domain), 4 === r || (a.domainWithoutSuffix = (l = a.domain, m = a.publicSuffix, l.slice(0, -m.length - 1))), a))));
        var c, l, m;
      }