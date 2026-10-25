"use strict";

    function e(e, n) {
      return {
        symbol: e,
        defaultValue: n
      };
    }
    function n(e) {
      const n = new AbortController();
      if (e.aborted) return n.abort(e.reason), n;
      const a = () => n.abort(e.reason);
      return e.addEventListener("abort", a, {
        once: !0
      }), {
        signal: n.signal,
        abort(t) {
          e.removeEventListener("abort", a), n.abort(t);
        }
      };
    }
    a.r(t), a.d(t, {
      OutputChannelLoggerBackend: () => rH,
      activate: () => iH,
      deactivate: () => cH,
      withTimestamps: () => oH
    });
    class s {
      constructor(e, n, a, t) {
        this.parent = e, this.values = a || new Map(), this.name = t, this.signal = n || (e ? e.signal : new AbortController().signal);
      }
      get canceled() {
        return this.signal.aborted;
      }
      get reason() {
        return this.signal.reason;
      }
      get(e) {
        return this.values.has(e.symbol) ? this.values.get(e.symbol) : this.parent ? this.parent.get(e) : e.defaultValue;
      }
      with(e, n) {
        const a = new Map(this.values);
        return a.set(e.symbol, n), new s(this, void 0, a);
      }
      withCancel() {
        const e = n(this.signal);
        return [new s(this, e.signal), n => e.abort(n)];
      }
      withTimeout(e) {
        const a = n(this.signal),
          t = new s(this, a.signal),
          o = setTimeout(() => {
            a.abort(new Error("context deadline exceeded"));
          }, e);
        return a.signal.addEventListener("abort", () => {
          clearTimeout(o);
        }, {
          once: !0
        }), t;
      }
      withDeadline(e) {
        const a = e.getTime() - Date.now();
        if (a <= 0) {
          const e = n(this.signal);
          return e.abort(new Error("context deadline exceeded")), new s(this, e.signal);
        }
        return this.withTimeout(a);
      }
      withTimeoutAndCancel(e) {
        const [n, a] = this.withCancel();
        return [n.withTimeout(e), a];
      }
      withName(e) {
        return new s(this, void 0, void 0, e);
      }
      withDetached() {
        return new s(this, new AbortController().signal);
      }
      getParent() {
        return this.parent;
      }
      getPath() {
        const e = [];
        let n = this;
        for (; n;) n.name && e.unshift(n.name), n = n.getParent();
        return e;
      }
    }
    function o(e) {
      return "object" == typeof e && null !== e && "getPath" in e && "function" == typeof e.getPath;
    }
    function r(e) {
      return "object" == typeof e && null !== e && ("message" in e || "stack" in e || "name" in e || "cause" in e);
    }
    function i(e, n, a, t, s, o) {
      const c = function (e, n, a, t) {
        if (!n.inlineSerializer) return e;
        try {
          const s = n.inlineSerializer(e, {
            path: a,
            depth: t
          });
          return void 0 === s ? e : s;
        } catch {
          return e;
        }
      }(e, n, o, t);
      if (function (e) {
        return "object" == typeof e && null !== e && "summary" === e.kind && "string" == typeof e.summary;
      }(c)) return a.dim(`<${c.summary}>`);
      if (null === (e = c)) return a.gray("null");
      if (void 0 === e) return a.gray("undefined");
      if ("string" == typeof e) {
        const t = function (e, n) {
          return e.length <= n ? e : `${e.slice(0, n)}...`;
        }(e, n.maxStringLength);
        return a.green(JSON.stringify(t));
      }
      if ("number" == typeof e) return a.yellow(String(e));
      if ("boolean" == typeof e) return a.magenta(String(e));
      if ("bigint" == typeof e) return a.yellow(`${e}n`);
      if ("symbol" == typeof e) return a.cyan(e.toString());
      if ("function" == typeof e) {
        const n = e.name ? ` ${e.name}` : "";
        return a.dim(`[Function${n}]`);
      }
      if (e instanceof Date) {
        const n = Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
        return a.green(n);
      }
      if (e instanceof RegExp) return a.cyan(e.toString());
      if (r(e)) return m(e, n, a, t, s, o);
      if (Array.isArray(e)) return l(e, n, a, t, s, o);
      if ("undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer) return a.dim(`ArrayBuffer(${e.byteLength})`);
      if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
        const n = e,
          t = n.constructor?.name ?? "TypedArray";
        return a.dim(`${t}(${n.byteLength})`);
      }
      return e instanceof Map ? function (e, n, a, t, s, o) {
        if (t >= n.maxDepth) return a.dim(`Map(${e.size})`);
        if (s.has(e)) return a.dim("[Circular]");
        s.add(e);
        const r = Array.from(e.entries()),
          m = Math.min(r.length, n.maxEntries),
          l = r.slice(0, m).map(([e, r]) => {
            const m = i(e, n, a, t + 1, s, o.concat("<key>")),
              l = i(r, n, a, t + 1, s, o.concat(String(e)));
            return `${m} ${a.dim("=>")} ${l}`;
          });
        r.length > m && l.push(a.dim(`... ${r.length - m} more`));
        const c = a.dim(", "),
          d = `${a.dim("Map{")}${l.join(c)}${a.dim("}")}`;
        return s.delete(e), d;
      }(e, n, a, t, s, o) : e instanceof Set ? l(Array.from(e.values()), n, a, t, s, o) : function (e, n, a, t, s, o) {
        if (t >= n.maxDepth) {
          const n = e?.constructor?.name ?? "Object";
          return a.dim(`[${n}]`);
        }
        if (s.has(e)) return a.dim("[Circular]");
        s.add(e);
        const r = Object.entries(e);
        if (0 === r.length) {
          const n = a.dim("{}");
          return s.delete(e), n;
        }
        const m = Math.min(r.length, n.maxEntries),
          l = r.slice(0, m).map(([e, r]) => {
            const m = i(r, n, a, t + 1, s, o.concat(e));
            return `${a.cyan(e)}: ${m}`;
          });
        r.length > m && l.push(a.dim(`... ${r.length - m} more`));
        const c = a.dim(", "),
          d = `${a.dim("{")}${l.join(c)}${a.dim("}")}`;
        return s.delete(e), d;
      }(e, n, a, t, s, o);
    }
    function m(e, n, a, t, s, o) {
      const r = e;
      if (s.has(r)) return a.dim("[Circular]");
      s.add(r);
      const m = "string" == typeof e.name ? e.name : "Error",
        l = "string" == typeof e.message ? e.message : "",
        c = l ? `${m}: ${l}` : m;
      let d = a.red(c);
      if ("cause" in e && void 0 !== e.cause) {
        const r = i(e.cause, n, a, t + 1, s, o.concat("cause"));
        d = `${d} ${a.dim("cause=")}${r}`;
      }
      return s.delete(r), d;
    }
    function l(e, n, a, t, s, o) {
      if (t >= n.maxDepth) return a.dim(`[Array(${e.length})]`);
      if (s.has(e)) return a.dim("[Circular]");
      if (s.add(e), 0 === e.length) {
        const n = a.dim("[]");
        return s.delete(e), n;
      }
      const r = Math.min(e.length, n.maxArrayLength),
        m = e.slice(0, r).map((e, r) => i(e, n, a, t + 1, s, o.concat(r)));
      e.length > r && m.push(a.dim(`... ${e.length - r} more`));
      const l = a.dim(", "),
        c = `${a.dim("[")}${m.join(l)}${a.dim("]")}`;
      return s.delete(e), c;
    }
    let c = function (e = {}) {
      const n = function (e) {
          return {
            indent: " ".repeat(e.indent ?? 2),
            maxDepth: e.maxDepth ?? 6,
            maxEntries: e.maxEntries ?? 50,
            maxArrayLength: e.maxArrayLength ?? 40,
            maxStringLength: e.maxStringLength ?? 200,
            includeTimestamp: e.includeTimestamp ?? !0,
            includeContextPath: e.includeContextPath ?? !0,
            inlineSerializer: e.inlineSerializer
          };
        }(e),
        a = function (e) {
          const n = n => a => e ? `[${n.join(";")}m${a}[0m` : a,
            a = n([2]),
            t = n([90]),
            s = n([31]),
            o = n([32]),
            r = n([33]),
            i = n([34]),
            m = n([35]),
            l = n([36]),
            c = n([1]),
            d = n([1, 31]);
          return {
            dim: a,
            gray: t,
            red: s,
            green: o,
            yellow: r,
            blue: i,
            magenta: m,
            cyan: l,
            bold: c,
            level: (e, n) => {
              switch (e) {
                case "debug":
                  return m(n);
                case "info":
                  return i(n);
                case "warn":
                  return r(n);
                case "error":
                  return d(n);
                default:
                  return e;
              }
            }
          };
        }(function (e) {
          if ("boolean" == typeof e) return e;
          if ("undefined" == typeof process) return !1;
          const n = process.env ?? {};
          if ("NO_COLOR" in n) return !1;
          if ("dumb" === n.TERM) return !1;
          const a = n.FORCE_COLOR;
          return "1" === a || "true" === a || "0" !== a && Boolean(process.stdout?.isTTY);
        }(e.useColors)),
        t = e.console ?? console;
      return {
        log: (e, s) => {
          const l = [];
          n.includeTimestamp && l.push(a.dim(s.timestamp.toISOString().slice(11, 23)));
          const c = s.level.toUpperCase().padEnd(5);
          l.push(a.level(s.level, c));
          const d = "error" === s.level ? a.bold(s.message) : s.message;
          if (l.push(d), n.includeContextPath && o(s.context)) {
            const e = s.context.getPath();
            e.length > 0 && l.push(a.dim(`ctx=${e.join("/")}`));
          }
          const u = new WeakSet();
          if (!o(s.context) && s.context && Object.keys(s.context).length > 0) {
            const e = i(s.context, n, a, 0, u, ["context"]);
            l.push(`${a.dim("context=")}${e}`);
          }
          if (s.metadata && Object.keys(s.metadata).length > 0) {
            const e = i(s.metadata, n, a, 0, u, ["metadata"]);
            l.push(`${a.dim("meta=")}${e}`);
          }
          const p = [l.join(" ")];
          if (void 0 !== s.error) {
            const e = r(s.error) ? m(s.error, n, a, 0, u, ["error"]) : i(s.error, n, a, 0, u, ["error"]);
            if (p[0] = `${p[0]} ${a.dim("error=")}${e}`, r(s.error) && "string" == typeof s.error.stack) {
              const e = s.error.stack.split("\n").slice(1);
              for (const t of e) {
                const e = t.trim();
                e && p.push(`${n.indent}${a.dim(e)}`);
              }
            }
          }
          const T = p.join("\n");
          switch (s.level) {
            case "debug":
            case "info":
              t.log(T);
              break;
            case "warn":
              t.warn(T);
              break;
            case "error":
              t.error(T);
              break;
            default:
              {
                const e = s.level;
                throw new Error(`Unhandled log level: ${e}`);
              }
          }
        }
      };
    }();
    const d = {
      log: (e, n) => c.log(e, n)
    };
    const u = e(Symbol("loggerBackend"), d);
    function p(e) {
      function n(n, a) {
        const t = new Date(),
          s = function (e) {
            return e.get(u);
          }(n);
        s.log(n, {
          ...a,
          timestamp: t,
          logger: e
        });
      }
      return {
        debug: (e, a, t) => {
          n(e, {
            level: "debug",
            message: a,
            context: e,
            metadata: t
          });
        },
        info: (e, a, t) => {
          n(e, {
            level: "info",
            message: a,
            context: e,
            metadata: t
          });
        },
        warn: (e, a, t) => {
          n(e, {
            level: "warn",
            message: a,
            context: e,
            metadata: t
          });
        },
        error: (e, a, t, s) => {
          n(e, {
            level: "error",
            message: a,
            context: e,
            error: t,
            metadata: s
          });
        }
      };
    }
    const T = require("node:fs/promises"),
      _ = require("node:path"),
      g = require("vscode"),
      k = require("node:child_process"),
      f = require("node:crypto"),
      h = require("node:net"),
      v = require("node:os"),
      y = require("node:util");
    var E = a(1958);
    const S = {
        width: 1280,
        height: 800
      },
      N = {
        width: 1456,
        height: 840
      };
    function I(e) {
      return "win32" === e ? N : S;
    }
    const R = 28,
      w = 1568,
      b = 1280,
      C = 8,
      O = {
        width: 120,
        height: 60
      };
    function M(e) {
      return e + 2 * Math.ceil(e / 5);
    }
    const P = (() => {
      let e = b;
      for (; M(e) > b;) e -= 1;
      return e;
    })();
    function A({
      start: e,
      end: n,
      minimum: a,
      extent: t
    }) {
      const s = n - e + 1;
      if (s >= a) return [e, n];
      let o = e - Math.floor((a - s) / 2),
        r = o + a - 1;
      return o < 0 ? (o = 0, r = a - 1) : r > t - 1 && (r = t - 1, o = r - a + 1), [o, r];
    }
    function D(e, n) {
      return Math.ceil(e / R) * Math.ceil(n / R);
    }
    const x = ["computer_use_click", "computer_use_drag", "computer_use_press_key", "computer_use_typing", "computer_use_scroll", "computer_use_mouse_move"];
    function U(e) {
      return "computer_use_press_key" === e || "computer_use_typing" === e;
    }
    function F(e) {
      return e.length > 0 && e.every(e => x.includes(e)) && e.length <= function (e) {
        return e.length > 0 && e.every(U) ? 8 : 6;
      }(e);
    }
    E.k5(["ping", "tools/call", "permissions/status", "permissions/open-settings", "control/start", "control/release", "shutdown", "companion/preview", "companion/focus", "messages/snapshot", "messages/copy-attachment", "messages/send", "messages/check-permissions", "apps/icon"]);
    const L = E.k5(["accessibility", "screenRecording"]),
      B = E.k5(["left", "right", "middle"]),
      G = E.k5(["remote", "companion"]),
      q = E.k5(["off", "metadata"]),
      j = E.RZ(() => E.KC([E.Yj(), E.ai(), E.zM(), E.ch(), E.YO(j), E.g1(j)])),
      $ = E.g1(j),
      Y = E.Yj().uuid(),
      V = {
        id: E.ai().int(),
        requestID: E.Yj().nullish(),
        deadlineEpochSeconds: E.ai().nullish(),
        timeoutSeconds: E.ai().nullish(),
        startedAtEpochSeconds: E.ai().nullish(),
        debugVerbosity: q.nullish()
      };
    function J(e, n) {
      return {
        name: E.eu(e),
        arguments: n
      };
    }
    function K(e, n, ...a) {
      return [e, n, ...a];
    }
    const W = {
        button: B.optional(),
        count: E.ai().int().min(1).max(3).optional(),
        modifier_keys: E.Yj().optional()
      },
      H = {
        zoom_id: E.Yj().min(1).optional()
      },
      z = E.Ik({
        ...W,
        x: E.ai(),
        y: E.ai(),
        ...H
      }).passthrough(),
      Z = E.Ik({
        ...W,
        x: E.Zm().optional(),
        y: E.Zm().optional()
      }).passthrough(),
      X = E.KC([z, Z]),
      Q = {
        direction: E.k5(["up", "down", "left", "right"]),
        amount: E.ai().int().min(1).max(20).optional()
      },
      ee = {
        ...Q,
        modifier_keys: E.Yj().optional()
      },
      ne = E.Ik({
        ...ee,
        x: E.ai(),
        y: E.ai(),
        ...H
      }).passthrough(),
      ae = E.Ik({
        ...ee,
        x: E.Zm().optional(),
        y: E.Zm().optional()
      }).passthrough(),
      te = E.KC([ne, ae]),
      se = E.Ik({
        x: E.ai(),
        y: E.ai(),
        ...H
      }).passthrough(),
      oe = E.Ik({
        action: E.k5(["down", "up"]),
        button: B.optional()
      }).passthrough(),
      re = E.Ik({
        x: E.ai(),
        y: E.ai()
      }).passthrough(),
      ie = E.Ik({
        path: E.YO(re).min(2).max(64),
        button: B.optional(),
        modifier_keys: E.Yj().optional(),
        ...H
      }).passthrough(),
      me = E.Ik({
        x1: E.ai(),
        y1: E.ai(),
        x2: E.ai(),
        y2: E.ai()
      }).passthrough(),
      le = E.Ik({
        value: E.Yj().min(1)
      }).passthrough(),
      ce = E.Ik({
        key: E.Yj().min(1),
        hold_duration_ms: E.ai().int().min(0).max(5e3).optional()
      }).passthrough(),
      de = E.Ik({
        name: E.k5(x),
        arguments: $.nullish(),
        expect_change: E.zM().nullish()
      }).passthrough(),
      ue = E.Ik({
        steps: E.YO(de).min(1).max(8),
        allow_destructive: E.zM().nullish()
      }).passthrough(),
      pe = E.Ik({
        ...V,
        method: E.eu("tools/call"),
        mode: E.eu("remote").nullish()
      }).passthrough(),
      Te = pe.extend({
        sessionId: Y
      }),
      _e = K(pe.extend(J("computer_use_screenshot", $.nullish())), pe.extend(J("computer_use_zoom", me)), Te.extend(J("computer_use_click", X.nullish())), Te.extend(J("computer_use_scroll", te)), Te.extend(J("computer_use_mouse_move", se)), Te.extend(J("computer_use_mouse_button", oe)), Te.extend(J("computer_use_drag", ie)), Te.extend(J("computer_use_typing", le)), Te.extend(J("computer_use_press_key", ce)), pe.extend(J("computer_use_check_permissions", $.nullish())), Te.extend(J("computer_use_batch", ue))),
      ge = E.gM("name", _e),
      ke = (Object.freeze(_e.map(e => e.shape.name.value)), {
        session_id: E.Yj().min(1),
        pid: E.ai().int(),
        target_id: E.Yj().min(1)
      });
    function fe(e) {
      return E.Ik({
        ...ke,
        ...e
      }).passthrough();
    }
    const he = E.Ik({
        pid: E.ai().int().optional(),
        bundle_id: E.Yj().min(1).optional(),
        app_path: E.Yj().min(1).optional(),
        app_name: E.Yj().min(1).optional()
      }).passthrough().refine(({
        pid: e,
        bundle_id: n,
        app_path: a,
        app_name: t
      }) => 1 === [e, n, a, t].filter(e => void 0 !== e).length, "Provide exactly one of pid, bundle_id, app_path, or app_name."),
      ve = fe({
        element_id: E.ai().int(),
        snapshot_id: E.Yj().min(1),
        coordinate_token: E.Zm().optional(),
        x: E.Zm().optional(),
        y: E.Zm().optional(),
        button: E.eu("left").optional(),
        count: E.eu(1).optional()
      }),
      ye = fe({
        element_id: E.Zm().optional(),
        snapshot_id: E.Zm().optional(),
        coordinate_token: E.Yj().min(1),
        x: E.ai(),
        y: E.ai(),
        button: B.optional(),
        count: E.ai().int().min(1).max(3).optional()
      }),
      Ee = E.KC([ve, ye]),
      Se = fe({
        element_id: E.ai().int(),
        snapshot_id: E.Yj().min(1),
        coordinate_token: E.Zm().optional(),
        direction: E.Zm().optional(),
        amount: E.Zm().optional(),
        x: E.Zm().optional(),
        y: E.Zm().optional()
      }),
      Ne = fe({
        element_id: E.Zm().optional(),
        snapshot_id: E.Zm().optional(),
        coordinate_token: E.Yj().min(1),
        ...Q,
        x: E.ai().optional(),
        y: E.ai().optional()
      }).refine(({
        x: e,
        y: n
      }) => void 0 === e == (void 0 === n), "Provide both x and y, or neither."),
      Ie = E.KC([Se, Ne]),
      Re = fe({}),
      we = fe({
        element_id: E.ai().int().optional(),
        snapshot_id: E.Yj().min(1).optional()
      }).refine(({
        element_id: e,
        snapshot_id: n
      }) => void 0 === e == (void 0 === n), "Provide both element_id and snapshot_id, or neither."),
      be = fe({
        x: E.ai(),
        y: E.ai(),
        coordinate_token: E.Yj().min(1)
      }),
      Ce = fe({
        ...oe.shape,
        coordinate_token: E.Yj().min(1)
      }),
      Oe = fe({
        path: E.YO(re).min(2),
        button: B.optional(),
        coordinate_token: E.Yj().min(1)
      }),
      Me = fe({
        value: E.Yj().min(1),
        element_id: E.ai().int(),
        snapshot_id: E.Yj().min(1),
        coordinate_token: E.Zm().optional()
      }),
      Pe = fe({
        value: E.Yj().min(1),
        element_id: E.Zm().optional(),
        snapshot_id: E.Zm().optional(),
        coordinate_token: E.Yj().min(1).optional()
      }),
      Ae = E.KC([Me, Pe]),
      De = fe({
        key: E.Yj().min(1)
      }),
      xe = fe({
        element_id: E.ai().int(),
        snapshot_id: E.Yj().min(1),
        value: E.Yj()
      }),
      Ue = fe({
        element_id: E.ai().int(),
        snapshot_id: E.Yj().min(1),
        action: E.Yj().min(1)
      }),
      Fe = E.Ik({
        ...V,
        method: E.eu("tools/call"),
        mode: E.eu("companion")
      }).passthrough(),
      Le = K(Fe.extend(J("computer_use_apps_list", $.nullish())), Fe.extend(J("computer_use_select_app", he)), Fe.extend(J("computer_use_app_state", we)), Fe.extend(J("computer_use_screenshot", Re)), Fe.extend(J("computer_use_click", Ee)), Fe.extend(J("computer_use_scroll", Ie)), Fe.extend(J("computer_use_mouse_move", be)), Fe.extend(J("computer_use_mouse_button", Ce)), Fe.extend(J("computer_use_drag", Oe)), Fe.extend(J("computer_use_typing", Ae)), Fe.extend(J("computer_use_press_key", De)), Fe.extend(J("computer_use_set_value", xe)), Fe.extend(J("computer_use_perform_secondary_action", Ue)), Fe.extend(J("computer_use_check_permissions", $.nullish()))),
      Be = E.gM("name", Le),
      Ge = (Object.freeze(Le.map(e => e.shape.name.value)), {
        ...V,
        name: E.Yj().nullish(),
        arguments: $.nullish(),
        mode: G.nullish()
      }),
      qe = E.Ik({
        ...Ge,
        method: E.eu("ping")
      }).passthrough(),
      je = E.Ik({
        ...Ge,
        method: E.eu("permissions/status")
      }).passthrough(),
      $e = E.Ik({
        ...Ge,
        method: E.eu("permissions/open-settings"),
        permission: L
      }).passthrough(),
      Ye = E.Ik({
        ...Ge,
        method: E.eu("control/start"),
        mode: E.eu("remote")
      }).passthrough(),
      Ve = E.Ik({
        ...Ge,
        method: E.eu("control/release"),
        sessionId: Y,
        mode: E.eu("remote")
      }).passthrough(),
      Je = E.Ik({
        ...Ge,
        method: E.eu("shutdown")
      }).passthrough(),
      Ke = E.ai().int().min(16).max(1600),
      We = ze("companion/preview", E.Ik({
        maxWidth: Ke.optional(),
        maxHeight: Ke.optional(),
        includeIdle: E.zM().optional()
      }).passthrough().nullish()),
      He = ze("companion/focus", E.Ik({
        windowId: E.ai().int().positive().max(4294967295).optional()
      }).passthrough().nullish());
    function ze(e, n) {
      return Qe(e, n).extend({
        sessionId: E.Yj().trim().min(1)
      });
    }
    const Ze = E.k5(["automation", "fullDiskAccess"]),
      Xe = E.k5(["iMessage", "SMS"]);
    function Qe(e, n) {
      return E.Ik({
        ...Ge,
        method: E.eu(e),
        arguments: n
      }).passthrough();
    }
    const en = E.Ik({
        from: E.Yj().min(1)
      }).passthrough(),
      nn = E.Ik({
        prompt: Ze.optional()
      }).passthrough(),
      an = Qe("messages/snapshot", $.nullish()),
      tn = Qe("messages/copy-attachment", en),
      sn = E.Ik({
        to: E.Yj().min(1),
        service: Xe,
        chatId: E.Zm().optional(),
        textFile: E.Yj().min(1)
      }).passthrough(),
      on = E.Ik({
        to: E.Zm().optional(),
        service: E.Zm().optional(),
        chatId: E.Yj().min(1),
        textFile: E.Yj().min(1)
      }).passthrough(),
      rn = Qe("messages/send", E.KC([sn, on])),
      mn = Qe("messages/check-permissions", nn.nullish()),
      ln = Qe("apps/icon", E.Ik({
        bundlePath: E.Yj().min(1)
      }).passthrough()),
      cn = (E.KC([qe, je, $e, Ye, Ve, Je, We, He, an, tn, rn, mn, ln, ge, Be]), E.Ik({
        data: E.Yj(),
        mimeType: E.Yj()
      }).passthrough()),
      dn = E.Ik({
        x: E.ai(),
        y: E.ai()
      }).passthrough(),
      un = E.Ik({
        x: E.ai(),
        y: E.ai(),
        width: E.ai(),
        height: E.ai()
      }).passthrough(),
      pn = E.Ik({
        id: E.ai().int(),
        frame: un,
        visibleFrame: un,
        scale: E.ai(),
        isPrimary: E.zM()
      }).passthrough(),
      Tn = E.Ik({
        pid: E.ai().int(),
        targetID: E.Yj().min(1),
        bundleIdentifier: E.Yj().optional(),
        localizedName: E.Yj().optional(),
        isActive: E.zM()
      }).passthrough(),
      _n = E.Ik({
        accessibilityTrusted: E.zM(),
        screenRecordingGranted: E.zM()
      }).passthrough(),
      gn = E.Ik({
        osVersion: E.Yj(),
        runningAppCount: E.ai().int(),
        frontmostApp: Tn.optional(),
        apps: E.YO(Tn),
        displays: E.YO(pn),
        permissions: _n
      }).passthrough(),
      kn = E.Ik({
        accessibilityTrusted: E.zM(),
        screenRecordingGranted: E.zM(),
        openedSettings: E.zM(),
        missingPermissions: E.YO(L)
      }).passthrough(),
      fn = E.Ik({
        pid: E.ai().int(),
        targetID: E.Yj().min(1),
        bundleIdentifier: E.Yj().optional(),
        localizedName: E.Yj().optional(),
        launched: E.zM(),
        alreadyRunning: E.zM()
      }).passthrough(),
      hn = E.Ik({
        tool: E.Yj(),
        requestedTarget: E.Yj(),
        resolvedTarget: E.Yj().optional(),
        actionPath: E.Yj(),
        postActionWaitMS: E.ai().int(),
        verification: E.Yj().optional(),
        warnings: E.YO(E.Yj())
      }).passthrough(),
      vn = E.k5(["error", "ok"]),
      yn = E.k5(["invalid_arguments", "operation_failed", "timeout", "unknown_tool", "user_aborted"]),
      En = E.k5(["reselect_app", "take_screenshot", "refresh_app_state", "use_ax_or_uncover", "request_permission"]),
      Sn = ["retry", "ask_user", "use_different_tool", "stop"],
      Nn = E.k5(Sn),
      In = ["secure_desktop", "input_desktop_unavailable", "target_elevated", "capture_failed", "screenshot_required", "invalid_arguments", "unknown_tool", "input_failed", "timeout", "unsupported_request", "sidecar_unavailable", "outcome_unknown", "session_required", "session_busy", "permission_required", "user_aborted"],
      Rn = E.k5(In),
      wn = Object.freeze({
        secure_desktop: "ask_user",
        input_desktop_unavailable: "ask_user",
        target_elevated: "ask_user",
        capture_failed: "retry",
        screenshot_required: "use_different_tool",
        invalid_arguments: "retry",
        unknown_tool: "use_different_tool",
        input_failed: "retry",
        timeout: "retry",
        unsupported_request: "ask_user",
        sidecar_unavailable: "ask_user",
        outcome_unknown: "use_different_tool",
        session_required: "use_different_tool",
        session_busy: "ask_user",
        permission_required: "ask_user",
        user_aborted: "stop"
      }),
      bn = E.Ik({
        recommended: Nn,
        reason: E.Yj()
      }).passthrough();
    E.Ik({
      code: Rn,
      message: E.Yj(),
      escalation: bn
    });
    function Cn(e) {
      switch (e) {
        case "retry":
          return "Nothing was actuated; calling the same tool again is safe.";
        case "ask_user":
          return "Only the person at the machine can clear this; tell them what the message says and wait.";
        case "use_different_tool":
          return "Another tool has to run first; the message names it.";
        case "stop":
          return "Do not call input or control tools again this turn.";
        default:
          return e;
      }
    }
    function On(e, n, a) {
      if (void 0 !== a) return {
        code: e,
        message: n,
        escalation: a
      };
      const t = wn[e];
      return {
        code: e,
        message: n,
        escalation: {
          recommended: t,
          reason: Cn(t)
        }
      };
    }
    const Mn = Rn,
      Pn = E.k5(["waiting for earlier computer-use actions", "waiting for the service response"]),
      An = E.Ik({
        timeoutSeconds: E.ai().optional(),
        elapsedMS: E.ai().int().optional(),
        phase: Pn.optional()
      }).passthrough(),
      Dn = E.Ik({
        type: yn,
        recovery: En.optional()
      }).passthrough(),
      xn = E.Ik({
        x1: E.ai().int(),
        y1: E.ai().int(),
        x2: E.ai().int(),
        y2: E.ai().int()
      }).passthrough(),
      Un = E.Ik({
        id: E.Yj().min(1),
        width: E.ai().int().positive(),
        height: E.ai().int().positive(),
        canvasRegion: xn,
        canvasShown: xn,
        physicalCrop: un,
        display: E.Ik({
          width: E.ai().int(),
          height: E.ai().int()
        }).passthrough(),
        magnification: E.ai().positive(),
        widenedFrom: E.Ik({
          width: E.ai().int(),
          height: E.ai().int()
        }).passthrough().nullable().optional()
      }).passthrough(),
      Fn = E.Ik({
        zoomId: E.Yj().min(1),
        anchor: E.k5(["change", "path", "point"]),
        canvasRegion: xn,
        physicalCrop: un,
        width: E.ai().int().positive(),
        height: E.ai().int().positive(),
        sharpness: E.ai().positive(),
        magnification: E.ai().positive(),
        tokens: E.ai().int().positive(),
        caption: E.Yj().min(1)
      }).passthrough(),
      Ln = E.Ik({
        index: E.ai().int().nonnegative(),
        name: E.Yj().min(1),
        ok: E.zM(),
        message: E.Yj(),
        change: E.ai().nullish(),
        target: E.Yj().optional(),
        code: E.Yj().optional()
      }).passthrough(),
      Bn = E.Ik({
        planned: E.ai().int().positive(),
        ran: E.ai().int().nonnegative(),
        steps: E.YO(Ln),
        stop: E.Ik({
          reason: E.k5(["refused", "no_change", "foreground_changed", "deadline"]),
          index: E.ai().int().nonnegative()
        }).passthrough().nullish(),
        endFrame: E.k5(["last_step", "fresh", "missing"])
      }).passthrough(),
      Gn = E.Ik({
        tool: E.Yj(),
        status: vn,
        message: E.Yj(),
        coordinateToken: E.Yj().min(1).optional(),
        snapshotID: E.Yj().min(1).optional(),
        cgWindowID: E.ai().int().optional(),
        cursor: dn.optional(),
        permissions: kn.optional(),
        system: gn.optional(),
        action: hn.optional(),
        select: fn.optional(),
        diagnostics: An.optional(),
        error: Dn.optional(),
        zoom: Un.optional(),
        inset: Fn.optional(),
        batch: Bn.optional(),
        code: Rn.optional(),
        escalation: bn.optional()
      }).passthrough(),
      qn = E.Ik({
        message: E.Yj(),
        screenshot: cn.optional(),
        screenshotBefore: cn.optional(),
        inset: cn.optional(),
        structuredContent: Gn.optional(),
        isError: E.zM()
      }).passthrough(),
      jn = E.Ik({
        accessibilityTrusted: E.zM(),
        screenRecordingGranted: E.zM(),
        autoRefreshExhausted: E.zM().optional()
      }).passthrough(),
      $n = E.Ik({
        permission: L,
        opened: E.zM()
      }).passthrough(),
      Yn = E.k5(["granted", "notAsked", "denied"]),
      Vn = {
        version: E.Yj(),
        verbs: E.YO(E.Yj())
      },
      Jn = (E.Ik({
        ...Vn,
        dir: E.Yj()
      }).passthrough(), E.Ik({
        ...Vn,
        path: E.Yj()
      }).passthrough(), E.Ik({
        ...Vn,
        via: E.k5(["participant", "chat_id"])
      }).passthrough(), E.Ik({
        ...Vn,
        fullDiskAccess: E.zM(),
        automation: Yn,
        prompted: E.zM()
      }).passthrough(), E.Ik({
        windowId: E.ai().int().positive(),
        jpeg: E.Yj().min(1),
        width: E.ai().int().positive(),
        height: E.ai().int().positive(),
        windowTitle: E.Yj().optional()
      }).passthrough()),
      Kn = E.Ik({
        status: E.eu("ok"),
        appName: E.Yj(),
        windows: E.YO(Jn).nonempty()
      }).passthrough(),
      Wn = E.Ik({
        status: E.eu("unavailable")
      }).passthrough(),
      Hn = E.gM("status", [Kn, Wn]),
      zn = (E.Ik({
        status: E.k5(["ok", "unavailable"])
      }).passthrough(), E.Zm().optional()),
      Zn = E.Ik({
        id: E.ai().int(),
        ok: E.eu(!0),
        result: zn,
        permissionStatus: zn,
        permissionSettings: zn,
        sessionId: Y.optional(),
        payload: zn,
        error: zn
      }).passthrough(),
      Xn = E.Ik({
        id: E.ai().int(),
        ok: zn,
        result: qn,
        permissionStatus: zn,
        permissionSettings: zn,
        sessionId: zn,
        payload: zn,
        error: zn
      }).passthrough(),
      Qn = E.Ik({
        id: E.ai().int(),
        ok: zn,
        result: zn,
        permissionStatus: jn,
        permissionSettings: zn,
        sessionId: zn,
        payload: zn,
        error: zn
      }).passthrough(),
      ea = E.Ik({
        id: E.ai().int(),
        ok: zn,
        result: zn,
        permissionStatus: zn,
        permissionSettings: $n,
        sessionId: zn,
        payload: zn,
        error: zn
      }).passthrough(),
      na = E.Ik({
        id: E.ai().int(),
        ok: zn,
        result: zn,
        permissionStatus: zn,
        permissionSettings: zn,
        sessionId: zn,
        payload: $,
        error: zn
      }).passthrough(),
      aa = E.Ik({
        id: E.ai().int().nullable().optional(),
        ok: zn,
        result: zn,
        permissionStatus: zn,
        permissionSettings: zn,
        sessionId: zn,
        payload: zn,
        error: E.Yj(),
        errorCode: Mn.optional(),
        escalation: bn.optional()
      }).passthrough(),
      ta = E.KC([Zn, Xn, Qn, ea, na, aa]),
      sa = (E.k5(["unix-json-rpc", "named-pipe-json-rpc"]), {
        pid: E.ai().int(),
        updatedAt: E.ai(),
        protocolMajor: E.ai().int().positive().nullish(),
        version: E.Yj().nullish()
      }),
      oa = E.Ik({
        ...sa,
        transport: E.eu("unix-json-rpc"),
        rpcSocketPath: E.Yj(),
        appControlSocketPath: E.Yj().nullish()
      }).passthrough(),
      ra = E.Ik({
        ...sa,
        transport: E.eu("unix-json-rpc"),
        rpcSocketPath: E.ch().optional(),
        appControlSocketPath: E.Yj()
      }).passthrough(),
      ia = E.Ik({
        ...sa,
        transport: E.eu("named-pipe-json-rpc"),
        pipeName: E.Yj()
      }).passthrough(),
      ma = E.KC([oa, ra, ia]),
      la = (E.Ik({
        cua: E.eu("hello"),
        version: E.ai().int(),
        token: E.Yj().regex(/^[0-9a-f]+$/)
      }), E.Ik({
        cua: E.eu("welcome"),
        version: E.ai().int(),
        pid: E.ai().int().positive()
      }).passthrough()),
      ca = E.Ik({
        cua: E.eu("denied"),
        reason: E.Yj()
      }).passthrough(),
      da = E.gM("cua", [la, ca]);
    function ua(e) {
      return new Promise(n => {
        setTimeout(n, e);
      });
    }
    Error;
    const pa = require("node:fs"),
      Ta = {
        executableName: "CUCursorService",
        appSupportFolder: "cursor-computer-use"
      },
      _a = {
        executableName: "CUCursorDevService",
        appSupportFolder: "cursor-computer-use-dev"
      },
      ga = _.join(".cursor", "computer-use-sidecar-dev", "Cursor Computer Use Dev.app"),
      ka = "CUA_SERVICE_APP";
    function fa(e) {
      const n = e?.env ?? process.env,
        a = e?.builtProduct ?? !0,
        t = n[ka];
      if (void 0 !== t && "" !== t) return {
        appPath: _.resolve(t),
        source: "env-override",
        identity: a ? Ta : _a
      };
      if (a) return;
      const s = _.join(e?.homeDir ?? v.homedir(), ga);
      return pa.existsSync(_.join(s, "Contents", "Info.plist")) ? {
        appPath: s,
        source: "dev-install",
        identity: _a
      } : void 0;
    }
    const ha = ".lock",
      va = "owner.json";
    class ya extends Error {
      constructor() {
        super("Another Cursor window is installing Cursor Computer Use. Reload after it finishes."), this.name = "SidecarInstallLockedError";
      }
    }
    function Ea(e) {
      const n = `${Math.max(0, Math.round(e.ageMs / 6e4))} min old`;
      return `recovered a stale Cursor Computer Use install lock (${void 0 === e.ownerPid ? "no owner record" : `owner pid ${e.ownerPid} ${e.ownerAlive ? "still running" : "no longer running"}`}, ${n})`;
    }
    const Sa = [50, 150, 400, 1e3];