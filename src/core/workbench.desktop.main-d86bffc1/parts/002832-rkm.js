rkm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  skm = e => {
    throw TypeError(e);
  },
  zm = (e, t) => (n, i) => t(n, i, e),
  okm = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && skm("Object expected");
      var i, r;
      n && (i = t[rkm("asyncDispose")]), i === void 0 && (i = t[rkm("dispose")], n && (r = i)), typeof i != "function" && skm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  akm = (e, t, n) => {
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
  vHS = ["Instead of hand-rolling a debounce, React 18 gives you `useDeferredValue`:", "", "```tsx", 'import { useDeferredValue } from "react";', "", "const deferredQuery = useDeferredValue(query);", "// fetch with deferredQuery instead of query", "```", "", "This keeps typing responsive without timers, and React coalesces the re-renders for you. If you also want to skip network chatter, pair it with request cancellation via `AbortController`."].join(`
`),
  _HS = e => {
    if (!e || !e.startsWith("{")) return !1;
    try {
      const t = JSON.parse(e);
      return t?.root?.type === "root" && Array.isArray(t.root.children) && t.root.children.length === 0;
    } catch {
      return !1;
    }
  }