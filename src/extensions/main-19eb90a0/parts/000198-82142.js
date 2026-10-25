82142(e, t, r) {
      "use strict";

      r.d(t, {
        YW: () => c,
        Je: () => 2e4,
        Ol: () => l,
        g4: () => 4e4,
        cW: () => p,
        _y: () => u,
        vv: () => h,
        bI: () => d
      });
      var n = r(77598),
        s = r(76760),
        o = r(11197),
        i = r(64500),
        a = r(19950);
      const c = "agent-tools",
        l = 51380224;
      async function u({
        contentItems: e,
        thresholdBytes: t,
        write: r
      }) {
        const n = e.filter(e => "text" === e.content.case && void 0 === e.content.value.outputLocation).map(e => "text" === e.content.case ? e.content.value.text : "").join("\n\n");
        if (t <= 0 || Buffer.byteLength(n, "utf8") <= t) return e;
        const s = await r(n);
        if (void 0 === s) return;
        const i = [];
        let a = !1;
        for (const t of e) {
          "text" === t.content.case && void 0 === t.content.value.outputLocation ? a || (i.push(new o._Z({
            content: {
              case: "text",
              value: new o.zN({
                text: "",
                outputLocation: s
              })
            }
          })), a = !0) : i.push(t);
        }
        return i;
      }
      async function d(e, t, {
        content: r,
        projectDir: o,
        osPlatform: u,
        toolCallId: d,
        maxSize: p
      }) {
        const m = function (e, t) {
            const r = Buffer.from(e, "utf8");
            if (r.byteLength <= t) return e;
            const n = r.subarray(0, t).toString("utf8");
            return n.endsWith("�") ? n.slice(0, -1) : n;
          }(r, Math.min(p ?? l, l)),
          h = ("win32" === u ? s.win32.join : s.posix.join)(o, c, `${(0, n.randomUUID)()}.txt`),
          f = m.split("\n").length,
          g = Buffer.byteLength(m, "utf8"),
          y = await t.execute(e, new a.hY({
            path: h,
            fileText: m,
            toolCallId: d
          }));
        switch (y.result.case) {
          case "success":
            return new i.pV({
              filePath: y.result.value.path,
              sizeBytes: BigInt(g),
              lineCount: BigInt(f)
            });
          case "permissionDenied":
          case "noSpace":
          case "error":
          case "rejected":
          case void 0:
            return;
          default:
            {
              const e = y.result;
              throw new Error(`Unhandled write result case: ${e}`);
            }
        }
      }
      function p(e, t) {
        return `${t?.leadText ?? "Content"} written to file: ${e.filePath}\nSize: ${function (e) {
          const t = Number(e);
          return t >= 1024 ? `${(t / 1024).toFixed(1)} KB` : `${t} bytes`;
        }(e.sizeBytes)}, ${e.lineCount} lines`;
      }
      const m = new (r(16698).AsyncLocalStorage)();
      function h(e, t) {
        return m.run(e, t);
      }
    },
    94831(e, t, r) {
      "use strict";

      r.d(t, {
        Z: () => i
      });
      var n = r(43860),
        s = r(76263),
        o = r(59844);
      function i(e, t = o.UU) {
        const r = t(n.E, e);
        return {
          runWebSearch: r.runWebSearch,
          runWebFetch: r.runWebFetch,
          runGenerateImage: r.runGenerateImage,
          runGenerateVideo: r.runGenerateVideo,
          runXSearch: r.runXSearch,
          codebaseSearch: t(s.B, e),
          smartModeClassifier: r
        };
      }
    },
    88608(e, t, r) {
      "use strict";

      function n(e, t) {
        return null !== e ? `exit code ${e}` : null !== t ? `signal ${t}` : "unknown exit status";
      }
      function s(e) {
        const t = e.trim();
        return t ? `; stderr: ${o(t).slice(0, 1e3)}` : "";
      }
      function o(e) {
        return e.replace(/[A-Za-z0-9_./+=-]{24,}/gu, "[redacted]");
      }
      r.d(t, {
        KE: () => n,
        mF: () => s,
        rg: () => o
      });
    },
    66797(e, t, r) {
      "use strict";

      r(46144);
      const n = "agent_host_surface";
      r.d(t, ["y3", 0, n]);
    },
    28963(e, t, r) {
      "use strict";

      r.d(t, {
        p: () => o
      });
      var n = r(24804),
        s = r(69584);
      function o(e) {
        const t = e?.mode;
        return void 0 === t || t === s.xyI.UNSPECIFIED ? "unspecified" : (0, n.zn)(t);
      }
    }