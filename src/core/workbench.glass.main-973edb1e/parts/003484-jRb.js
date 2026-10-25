jRb = (t, e) => (e = Symbol[t]) ? e : Symbol.for("Symbol." + t),
  $Rb = t => {
    throw TypeError(t);
  },
  uv = (t, e) => (n, i) => e(n, i, t),
  HRb = (t, e, n) => {
    if (e != null) {
      typeof e != "object" && typeof e != "function" && $Rb("Object expected");
      var i, r;
      n && (i = e[jRb("asyncDispose")]), i === void 0 && (i = e[jRb("dispose")], n && (r = i)), typeof i != "function" && $Rb("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), t.push([n, i, e]);
    } else n && t.push([n]);
    return e;
  },
  WRb = (t, e, n) => {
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
  },
  joI = ["Instead of hand-rolling a debounce, React 18 gives you `useDeferredValue`:", "", "```tsx", 'import { useDeferredValue } from "react";', "", "const deferredQuery = useDeferredValue(query);", "// fetch with deferredQuery instead of query", "```", "", "This keeps typing responsive without timers, and React coalesces the re-renders for you. If you also want to skip network chatter, pair it with request cancellation via `AbortController`."].join(`
`),
  $oI = t => {
    if (!t || !t.startsWith("{")) return !1;
    try {
      const e = JSON.parse(t);
      return e?.root?.type === "root" && Array.isArray(e.root.children) && e.root.children.length === 0;
    } catch {
      return !1;
    }
  }