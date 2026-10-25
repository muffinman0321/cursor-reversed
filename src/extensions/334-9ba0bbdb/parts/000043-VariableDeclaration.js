const ac = 864e5;
    function dc(e) {
      return new n({
        baseDelayMs: e.baseDelayMs,
        maxDelayMs: e.maxDelayMs,
        jitter: .2
      });
    }
    function lc(e, t) {
      if (void 0 === e) return;
      let i;
      try {
        i = e(t);
      } catch {
        return;
      }
      null != i && "function" == typeof i.then && i.then(cc, cc);
    }
    function cc() {}
    const hc = 3e4;
    async function uc(e, t) {
      let i;
      const s = new Promise(e => {
        i = setTimeout(() => e({
          kind: "deadline"
        }), t), i.unref?.();
      });
      try {
        return await Promise.race([e, s]);
      } finally {
        void 0 !== i && clearTimeout(i);
      }
    }
    function mc(e) {
      return void 0 === e ? "" : `lane=${e.lane} parked=${e.parked} phase=${e.phase}(${Math.round(e.phaseAgeMs)}ms) inflightOp=${e.inflightOp}(${Math.round(e.inflightAgeMs)}ms) waitingOp=${e.waitingOp} waiting=${e.waiting} runningLocal=${e.runningLocal} runningNetwork=${e.runningNetwork}`;
    }
    function fc(e) {
      if ("rejected" === e.kind) throw e.error;
      return e.summary;
    }
    function pc(e, t) {
      if ("rejected" === t.kind) throw t.error;
      const i = e.reason;
      if (i instanceof Error) throw i;
      throw new Ao({
        code: "round_aborted",
        message: "sync round aborted before completion",
        ...(void 0 !== i ? {
          cause: i
        } : {})
      });
    }
    async function gc(e, t) {
      if (t <= 0) return await e, "settled";
      let i;
      const s = new Promise(e => {
          i = setTimeout(() => e("timeout"), t), i.unref?.();
        }),
        n = e.then(() => "settled");
      try {
        return await Promise.race([n, s]);
      } finally {
        void 0 !== i && clearTimeout(i);
      }
    }
    function yc(e) {
      return !wc(e) && (e instanceof Ao ? "round_aborted" === e.code || void 0 !== e.timeoutClass : Ic(e));
    }
    function vc(e) {
      return "session closing" === e || "host resumed from suspend" === e;
    }
    function Mc(e) {
      return vc(e) || e.includes("still draining after watchdog abandon") || e === Fa;
    }
    function Sc(e, t) {
      let i = e;
      const s = new Set();
      for (; "object" == typeof i && null !== i && !s.has(i);) {
        if (s.add(i), i instanceof Ao && "round_aborted" === i.code && t(i.message)) return !0;
        i = "cause" in i ? i.cause : void 0;
      }
      return !1;
    }
    function wc(e) {
      return Sc(e, Mc);
    }
    function Pc(e) {
      if ("object" == typeof e && null !== e && "code" in e) {
        const t = e.code;
        return "string" == typeof t ? t : void 0;
      }
    }
    function bc(e) {
      try {
        return u.lstatSync(e), !1;
      } catch (e) {
        if ("ENOENT" === Pc(e)) return !0;
        throw e;
      }
    }
    const Rc = /^[A-Za-z_$][\w$]{0,63}$/,
      kc = [...("function" == typeof DOMException ? [[DOMException, "DOMException"]] : []), [AggregateError, "AggregateError"], [EvalError, "EvalError"], [RangeError, "RangeError"], [ReferenceError, "ReferenceError"], [SyntaxError, "SyntaxError"], [TypeError, "TypeError"], [URIError, "URIError"]];
    function Ic(e) {
      let t = e;
      const i = new Set();
      for (; "object" == typeof t && null !== t && !i.has(t);) {
        if (i.add(t), "code" in t) {
          const e = t.code;
          if (e === G.C.DeadlineExceeded || "DeadlineExceeded" === e || "deadline_exceeded" === e) return !0;
        }
        t = "cause" in t ? t.cause : void 0;
      }
      return !1;
    }
    function _c(e) {
      if (void 0 === e || "" === e) return;
      const t = Number(e);
      return Number.isSafeInteger(t) && t > 0 ? t : void 0;
    }
    function Ec(e) {
      return e.configBit && "user_state" === e.storeBaseSource && "darwin" === e.platform;
    }