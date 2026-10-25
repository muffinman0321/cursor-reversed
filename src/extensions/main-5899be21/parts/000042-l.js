function l(t, r, e, n) {
        let s = null,
          i = r;
        for (; void 0 !== i && (i[0] & n && (s = {
          index: e + 1,
          isIcann: 1 === i[0],
          isPrivate: 2 === i[0]
        }), -1 !== e);) {
          const r = i[1];
          i = Object.prototype.hasOwnProperty.call(r, t[e]) ? r[t[e]] : r["*"], e -= 1;
        }
        return s;
      }
      function m(t, r, e) {
        var n;
        if (function (t, r, e) {
          if (!r.allowPrivateDomains && t.length > 3) {
            const r = t.length - 1,
              n = t.charCodeAt(r),
              s = t.charCodeAt(r - 1),
              i = t.charCodeAt(r - 2),
              o = t.charCodeAt(r - 3);
            if (109 === n && 111 === s && 99 === i && 46 === o) return e.isIcann = !0, e.isPrivate = !1, e.publicSuffix = "com", !0;
            if (103 === n && 114 === s && 111 === i && 46 === o) return e.isIcann = !0, e.isPrivate = !1, e.publicSuffix = "org", !0;
            if (117 === n && 100 === s && 101 === i && 46 === o) return e.isIcann = !0, e.isPrivate = !1, e.publicSuffix = "edu", !0;
            if (118 === n && 111 === s && 103 === i && 46 === o) return e.isIcann = !0, e.isPrivate = !1, e.publicSuffix = "gov", !0;
            if (116 === n && 101 === s && 110 === i && 46 === o) return e.isIcann = !0, e.isPrivate = !1, e.publicSuffix = "net", !0;
            if (101 === n && 100 === s && 46 === i) return e.isIcann = !0, e.isPrivate = !1, e.publicSuffix = "de", !0;
          }
          return !1;
        }(t, r, e)) return;
        const s = t.split("."),
          i = (r.allowPrivateDomains ? 2 : 0) | (r.allowIcannDomains ? 1 : 0),
          o = l(s, u, s.length - 1, i);
        if (null !== o) return e.isIcann = o.isIcann, e.isPrivate = o.isPrivate, void (e.publicSuffix = s.slice(o.index + 1).join("."));
        const a = l(s, c, s.length - 1, i);
        if (null !== a) return e.isIcann = a.isIcann, e.isPrivate = a.isPrivate, void (e.publicSuffix = s.slice(a.index).join("."));
        e.isIcann = !1, e.isPrivate = !1, e.publicSuffix = null !== (n = s[s.length - 1]) && void 0 !== n ? n : null;
      }
      const d = {
        domain: null,
        domainWithoutSuffix: null,
        hostname: null,
        isIcann: null,
        isIp: null,
        isPrivate: null,
        publicSuffix: null,
        subdomain: null
      };
      function f(t, r = {}) {
        var e;
        return (e = d).domain = null, e.domainWithoutSuffix = null, e.hostname = null, e.isIcann = null, e.isIp = null, e.isPrivate = null, e.publicSuffix = null, e.subdomain = null, a(t, 3, m, r, d).domain;
      }