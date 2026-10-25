8051(e, t, r) {
      "use strict";

      r.r(t), r.d(t, {
        ChunkerRouter: () => n.ChunkerRouter
      });
      const n = require("../../cursor-agent-exec/dist/node_modules/@anysphere/tree-chunk-napi");
    },
    28117(e, t, r) {
      "use strict";

      r.d(t, {
        qU: () => a,
        uw: () => l
      });
      var n = r(33002);
      const s = new (r(68505).q)({
          maxSize: 1e5,
          sizeCalculation: () => 1
        }),
        o = "abcdefghijklmnopqrstuvwxyz0123456789";
      function i(e) {
        const t = s.get(e) ?? 0;
        return s.set(e, t + 1), t;
      }
      function a(e) {
        return `${e}-${i(e)}-${function () {
          const e = new Uint8Array(4);
          return crypto.getRandomValues(e), Array.from(e, e => o.charAt(e % 36)).join("");
        }()}`;
      }
      const c = (0, n.cF)(Symbol("invocationIdGenerator"), () => crypto.randomUUID());
      function l(e) {
        return e.get(c)();
      }
      r.d(t, ["an", 0, c]);
    },
    84304(e, t, r) {
      "use strict";

      r.d(t, {
        $6: () => te,
        DS: () => V,
        FN: () => K,
        HY: () => ee,
        Kw: () => T,
        S2: () => G,
        _N: () => P,
        b9: () => M,
        bx: () => Q,
        jg: () => X,
        jj: () => re,
        kE: () => Y,
        o8: () => Z,
        vB: () => J,
        xs: () => A
      });
      var n = r(33002),
        s = r(98875),
        o = r(28117);
      const i = (0, n.cF)(Symbol.for("@anysphere/agent/requestId"), void 0),
        a = (0, n.cF)(Symbol.for("@anysphere/agent/parentRequestId"), void 0),
        c = (0, n.cF)(Symbol.for("@anysphere/agent/rootParentRequestId"), void 0),
        l = (0, n.cF)(Symbol("parentAgentToolCallId"), void 0),
        u = (0, n.cF)(Symbol("subagentType"), void 0),
        d = (0, n.cF)(Symbol("directMetaParentChildSubagent"), void 0),
        p = (0, n.cF)(Symbol("requestModelName"), void 0),
        m = (0, n.cF)(Symbol("conversationGroupId"), void 0),
        h = (0, n.cF)(Symbol("conversationId"), void 0),
        f = (0, n.cF)(Symbol("secretScopeId"), void 0),
        g = (0, n.cF)(Symbol("bubbleRetryableTaskErrors"), void 0),
        y = e => e.get(i),
        w = e => e.get(a),
        v = e => e.get(c),
        _ = (0, n.cF)(Symbol("clientVersion"), void 0),
        b = /^v?\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/,
        S = ["sdk-python-", "sdk-", "agentkit-"],
        k = (0, n.cF)(Symbol("clientType"), void 0),
        I = (0, n.cF)(Symbol("clientRemoteType"), void 0),
        x = (0, n.cF)(Symbol("clientOs"), void 0),
        E = new Set(["darwin", "win32", "linux", "ios", "android"]);
      function C(e) {
        if (void 0 === e || "" === e.trim()) return "unknown";
        const t = e.trim().toLowerCase();
        return "windows" === t ? "win32" : E.has(t) ? t : "other";
      }
      function T(e) {
        const t = e.get(_)?.trim();
        let r = "unknown";
        if (void 0 !== t && "" !== t) {
          const e = t.toLowerCase(),
            n = S.find(t => e.startsWith(t)),
            s = void 0 === n ? t : t.slice(n.length);
          b.test(s) && (r = s.replace(/^v/, ""));
        }
        return {
          clientversion: r,
          clienttype: e.get(k) ?? "unknown"
        };
      }
      function P(e) {
        const t = e.get(_)?.trim().toLowerCase();
        return void 0 === t ? {
          sdkflavor: "none"
        } : t.startsWith("sdk-python-") ? {
          sdkflavor: "python"
        } : t.startsWith("sdk-") ? {
          sdkflavor: "ts"
        } : t.startsWith("agentkit-") ? {
          sdkflavor: "agentkit"
        } : {
          sdkflavor: "none"
        };
      }
      function A(e) {
        return {
          remoteType: e.get(I) ?? "unknown"
        };
      }
      function J(e) {
        return {
          os: C(e.get(x))
        };
      }
      const R = (0, n.cF)(Symbol("membershipType"), void 0),
        B = "membershiptype";
      function M(e) {
        const t = e.get(R) ?? "unknown";
        return {
          [B]: t
        };
      }
      const q = (0, n.cF)(Symbol("isAuto"), void 0),
        O = (0, n.cF)(Symbol("isPremium"), void 0),
        D = (0, n.cF)(Symbol("teamId"), void 0),
        N = (0, n.cF)(Symbol("isUserApiKey"), void 0),
        U = (0, n.cF)(Symbol("maxMode"), void 0),
        F = (0, n.cF)(Symbol("autoRoutingReason"), void 0),
        $ = (0, n.cF)(Symbol("conversationInitMsRecorder"), void 0),
        L = (0, n.cF)(Symbol("firstStepSetupMsRecorder"), void 0),
        j = (0, n.cF)(Symbol("cloudAgentPreAgentTurnPrepMsRecorder"), void 0);
      async function G(e, t, r) {
        const n = performance.now();
        try {
          return await r();
        } finally {
          e.get(j)?.(t, performance.now() - n);
        }
      }
      const z = (0, n.cF)(Symbol("cloudAgentTurnPrepGlueMsRecorder"), void 0),
        H = (0, n.cF)(Symbol("cloudAgentTurnPrepPrewarmRecorder"), void 0),
        W = (0, n.cF)(Symbol("cloudAgentTurnPrepRootPromptRestoreRecorder"), void 0);
      function K(e) {
        return !0 === e.get(q);
      }
      function V(e) {
        return !0 === e.get(O);
      }
      function Y(e) {
        const t = e.get(D);
        return void 0 !== t && 1 === t;
      }
      function Z(e) {
        return !0 === e.get(N);
      }
      function Q(e) {
        return !0 === e.get(s.b6)["user.is_dev"];
      }
      function X(e) {
        return void 0 !== e.get(a);
      }
      function ee(e) {
        const t = w(e);
        if (void 0 === t) return !0;
        const r = v(e);
        return void 0 === r || t === r;
      }
      function te(e) {
        return !0 === e.get(U);
      }
      function re(e) {
        return e.get(F) ?? "unknown";
      }
      r.d(t, ["$I", 0, e => !0 === e.get(d), "$d", 0, L, "A6", 0, h, "Ah", 0, l, "B2", 0, w, "Eo", 0, H, "F3", 0, F, "Hv", 0, e => e.get(h), "Jm", 0, d, "OR", 0, c, "RE", 0, y, "RQ", 0, U, "SP", 0, W, "UI", 0, a, "V5", 0, e => e.get(l), "V8", 0, u, "bG", 0, m, "cr", 0, e => e.get(f), "dU", 0, $, "df", 0, p, "gH", 0, g, "gI", 0, e => e.get(m) ?? e.get(h), "j7", 0, (e, t, r) => {
        const n = y(e),
          s = v(e) ?? n;
        return e.with(i, t).with(o.an, () => (0, o.qU)(t)).with(a, n).with(c, s).with(d, void 0).with(l, r).with(L, void 0);
      }, "ku", 0, i, "nH", 0, v, "rP", 0, e => !0 === e.get(g), "uu", 0, O, "vJ", 0, q, "zo", 0, z]);
    },
    76576(e, t, r) {
      "use strict";

      r.d(t, {
        IR: () => l,
        Up: () => a,
        vP: () => i,
        wz: () => c
      });
      var n = r(61933);
      const s = "canvas.json",
        o = "canvas.bundle.gz";
      function i(e, t) {
        return `${e}/${t}/${n.EN}`;
      }
      function a(e) {
        return i(n.b1, e);
      }
      function c(e) {
        const t = e.trim().toLowerCase();
        return n.__.test(t) ? {
          ok: !0,
          value: t
        } : {
          ok: !1
        };
      }
      function l(e) {
        return e.length >= 2 && 31 === e[0] && 139 === e[1];
      }
      r.d(t, ["Rj", 0, o, "_g", 0, s]);
    }