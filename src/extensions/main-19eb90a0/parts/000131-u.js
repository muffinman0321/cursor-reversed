function u(e, t, r, n) {
        let s = null,
          o = t;
        for (; void 0 !== o && (o[0] & n && (s = {
          index: r + 1,
          isIcann: 1 === o[0],
          isPrivate: 2 === o[0]
        }), -1 !== r);) {
          const t = o[1];
          o = Object.prototype.hasOwnProperty.call(t, e[r]) ? t[e[r]] : t["*"], r -= 1;
        }
        return s;
      }
      function d(e, t, r) {
        var n;
        if (function (e, t, r) {
          if (!t.allowPrivateDomains && e.length > 3) {
            const t = e.length - 1,
              n = e.charCodeAt(t),
              s = e.charCodeAt(t - 1),
              o = e.charCodeAt(t - 2),
              i = e.charCodeAt(t - 3);
            if (109 === n && 111 === s && 99 === o && 46 === i) return r.isIcann = !0, r.isPrivate = !1, r.publicSuffix = "com", !0;
            if (103 === n && 114 === s && 111 === o && 46 === i) return r.isIcann = !0, r.isPrivate = !1, r.publicSuffix = "org", !0;
            if (117 === n && 100 === s && 101 === o && 46 === i) return r.isIcann = !0, r.isPrivate = !1, r.publicSuffix = "edu", !0;
            if (118 === n && 111 === s && 103 === o && 46 === i) return r.isIcann = !0, r.isPrivate = !1, r.publicSuffix = "gov", !0;
            if (116 === n && 101 === s && 110 === o && 46 === i) return r.isIcann = !0, r.isPrivate = !1, r.publicSuffix = "net", !0;
            if (101 === n && 100 === s && 46 === o) return r.isIcann = !0, r.isPrivate = !1, r.publicSuffix = "de", !0;
          }
          return !1;
        }(e, t, r)) return;
        const s = e.split("."),
          o = (t.allowPrivateDomains ? 2 : 0) | (t.allowIcannDomains ? 1 : 0),
          i = u(s, c, s.length - 1, o);
        if (null !== i) return r.isIcann = i.isIcann, r.isPrivate = i.isPrivate, void (r.publicSuffix = s.slice(i.index + 1).join("."));
        const a = u(s, l, s.length - 1, o);
        if (null !== a) return r.isIcann = a.isIcann, r.isPrivate = a.isPrivate, void (r.publicSuffix = s.slice(a.index).join("."));
        r.isIcann = !1, r.isPrivate = !1, r.publicSuffix = null !== (n = s[s.length - 1]) && void 0 !== n ? n : null;
      }
      const p = {
        domain: null,
        domainWithoutSuffix: null,
        hostname: null,
        isIcann: null,
        isIp: null,
        isPrivate: null,
        publicSuffix: null,
        subdomain: null
      };
      function m(e, t = {}) {
        var r;
        return (r = p).domain = null, r.domainWithoutSuffix = null, r.hostname = null, r.isIcann = null, r.isIp = null, r.isPrivate = null, r.publicSuffix = null, r.subdomain = null, a(e, 3, d, t, p).domain;
      }