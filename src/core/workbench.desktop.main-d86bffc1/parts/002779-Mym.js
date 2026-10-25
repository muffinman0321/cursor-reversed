Mym = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  Dym = e => {
    throw TypeError(e);
  },
  nO = (e, t) => (n, i) => t(n, i, e),
  cnn = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && Dym("Object expected");
      var i, r;
      n && (i = t[Mym("asyncDispose")]), i === void 0 && (i = t[Mym("dispose")], n && (r = i)), typeof i != "function" && Dym("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  lnn = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  wUS = 8