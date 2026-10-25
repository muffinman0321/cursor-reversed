E(), uie(), Ef(), Su(), Dte(), ju(), Lu(), og(), qu(), za(), Xn(), mp(), Ve(), Da(), Sn(), bi(), ta(), fs(), Un(), kt(), jm(), wr(), C$(), FB(), xV(), Vg(), Hl(), iS(), t7(), I2n(), G_l(), v4e(), jc(), rp(), A3f(), Rs(), bs(), ao(), qf(), Gs(), ul(), I$(), sh(), pRn(), Gl(), A2(), mLf(), MO(), xRi(), ZPf(), IRi(), D4e(), N2n(), bLf(), oo0(), x9f(), zhs(), Sd0(), ds(), N2n(), zSl = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t), VSl = t => {
        throw TypeError(t);
      }, Ybe = (t, e) => (n, i) => e(n, i, t), MBf = (t, e, n) => {
        if (e != null) {
          typeof e != "object" && typeof e != "function" && VSl("Object expected");
          var i, r;
          n && (i = e[zSl("asyncDispose")]), i === void 0 && (i = e[zSl("dispose")], n && (r = i)), typeof i != "function" && VSl("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), t.push([n, i, e]);
        } else n && t.push([n]);
        return e;
      }, DBf = (t, e, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, l, c) {
            return c = Error(l), c.name = "SuppressedError", c.error = o, c.suppressed = a, c;
          },
          r = o => e = n ? new i(o, e, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = t.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, l => (r(l), s()));
            } catch (l) {
              r(l);
            }
            if (n) throw e;
          };
        return s();
      }, NBf = 8, LBf = "bugbot", OBf = "security-review", Ile = class extends Error {
        constructor(t, e) {
          super(t), this.composerId = e, this.name = "SubagentCreationError";
        }
      }