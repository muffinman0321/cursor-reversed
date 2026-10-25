(function () {
        function s(o, a, c) {
          function l(p, g) {
            if (!a[p]) {
              if (!o[p]) {
                var f = typeof R2i == "function" && R2i;
                if (!g && f) return f(p, !0);
                if (u) return u(p, !0);
                var v = new Error("Cannot find module '" + p + "'");
                throw v.code = "MODULE_NOT_FOUND", v;
              }
              var b = a[p] = {
                exports: {}
              };
              o[p][0].call(b.exports, function (y) {
                var w = o[p][1][y];
                return l(w || y);
              }, b, b.exports, s, o, a, c);
            }
            return a[p].exports;
          }
          for (var u = typeof R2i == "function" && R2i, h = 0; h < c.length; h++) l(c[h]);
          return l;
        }
        return s;
      })()