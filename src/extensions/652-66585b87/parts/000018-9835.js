9835: t => {
          t.exports = function (t) {
            try {
              var e = new Set(),
                i = {
                  size: 0,
                  has: function () {
                    return !0;
                  },
                  keys: function () {
                    return Object.defineProperty({}, "next", {
                      get: function () {
                        return e.clear(), e.add(4), function () {
                          return {
                            done: !0
                          };
                        };
                      }
                    });
                  }
                },
                s = e[t](i);
              return 1 === s.size && 4 === s.values().next().value;
            } catch (t) {
              return !1;
            }
          };
        },
        9928: (t, e, i) => {
          var s = i(6198),
            n = i(1291),
            r = RangeError;
          t.exports = function (t, e, i, a) {
            var o = s(t),
              l = n(i),
              h = l < 0 ? o + l : l;
            if (h >= o || h < 0) throw new r("Incorrect index");
            for (var c = new e(o), d = 0; d < o; d++) c[d] = d === h ? a : t[d];
            return c;
          };
        }