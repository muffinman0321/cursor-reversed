const bu = 864e5;
      function Su(e) {
        return new s({
          baseDelayMs: e.baseDelayMs,
          maxDelayMs: e.maxDelayMs,
          jitter: .2
        });
      }
      function ku(e, t) {
        if (void 0 === e) return;
        let r;
        try {
          r = e(t);
        } catch {
          return;
        }
        null != r && "function" == typeof r.then && r.then(xu, xu);
      }
      function xu() {}
      const Eu = 3e4;
      async function Iu(e, t) {
        let r;
        const n = new Promise(e => {
          r = setTimeout(() => e({
            kind: "deadline"
          }), t), r.unref?.();
        });
        try {
          return await Promise.race([e, n]);
        } finally {
          void 0 !== r && clearTimeout(r);
        }
      }
      function Tu(e) {
        return void 0 === e ? "" : `lane=${e.lane} parked=${e.parked} phase=${e.phase}(${Math.round(e.phaseAgeMs)}ms) inflightOp=${e.inflightOp}(${Math.round(e.inflightAgeMs)}ms) waitingOp=${e.waitingOp} waiting=${e.waiting} runningLocal=${e.runningLocal} runningNetwork=${e.runningNetwork}`;
      }
      function Cu(e) {
        if ("rejected" === e.kind) throw e.error;
        return e.summary;
      }
      function Pu(e, t) {
        if ("rejected" === t.kind) throw t.error;
        const r = e.reason;
        if (r instanceof Error) throw r;
        throw new zi({
          code: "round_aborted",
          message: "sync round aborted before completion",
          ...(void 0 !== r ? {
            cause: r
          } : {})
        });
      }
      async function Au(e, t) {
        if (t <= 0) return await e, "settled";
        let r;
        const n = new Promise(e => {
            r = setTimeout(() => e("timeout"), t), r.unref?.();
          }),
          s = e.then(() => "settled");
        try {
          return await Promise.race([s, n]);
        } finally {
          void 0 !== r && clearTimeout(r);
        }
      }
      function Ru(e) {
        return !Bu(e) && (e instanceof zi ? "round_aborted" === e.code || void 0 !== e.timeoutClass : Uu(e));
      }
      function Mu(e) {
        return "session closing" === e || "host resumed from suspend" === e;
      }
      function Ju(e) {
        return Mu(e) || e.includes("still draining after watchdog abandon") || e === Ka;
      }
      function Ou(e, t) {
        let r = e;
        const n = new Set();
        for (; "object" == typeof r && null !== r && !n.has(r);) {
          if (n.add(r), r instanceof zi && "round_aborted" === r.code && t(r.message)) return !0;
          r = "cause" in r ? r.cause : void 0;
        }
        return !1;
      }
      function Bu(e) {
        return Ou(e, Ju);
      }
      function Du(e) {
        if ("object" == typeof e && null !== e && "code" in e) {
          const t = e.code;
          return "string" == typeof t ? t : void 0;
        }
      }
      function qu(e) {
        try {
          return p.lstatSync(e), !1;
        } catch (e) {
          if ("ENOENT" === Du(e)) return !0;
          throw e;
        }
      }
      const Nu = /^[A-Za-z_$][\w$]{0,63}$/,
        Fu = [...("function" == typeof DOMException ? [[DOMException, "DOMException"]] : []), [AggregateError, "AggregateError"], [EvalError, "EvalError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"], [TypeError, "TypeError"], [URIError, "URIError"]];
      function Uu(e) {
        let t = e;
        const r = new Set();
        for (; "object" == typeof t && null !== t && !r.has(t);) {
          if (r.add(t), "code" in t) {
            const e = t.code;
            if (e === se.C.DeadlineExceeded || "DeadlineExceeded" === e || "deadline_exceeded" === e) return !0;
          }
          t = "cause" in t ? t.cause : void 0;
        }
        return !1;
      }
      function Lu(e) {
        if (void 0 === e || "" === e) return;
        const t = Number(e);
        return Number.isSafeInteger(t) && t > 0 ? t : void 0;
      }
      function $u(e) {
        return e.configBit && "user_state" === e.storeBaseSource && "darwin" === e.platform;
      }