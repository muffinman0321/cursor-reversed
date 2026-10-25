const jr = Ce(fe, e => new N(e, Oe("recordScreenArgs"), Be("recordScreenResult")), (e, t) => {
          t.register(new P(e, qe("recordScreenArgs"), De("recordScreenResult")));
        }),
        Gr = Ce(ye, e => new N(e, Oe("requestContextArgs"), Be("requestContextResult")), (e, t) => {
          t.register(new P(e, qe("requestContextArgs"), De("requestContextResult")));
        });
      var zr = r(82589);
      const Wr = Ce(we, e => new N(e, Oe("shellAllowlistPrecheckArgs"), Be("shellAllowlistPrecheckResult")), (e, t) => {
          t.register(new P(e, qe("shellAllowlistPrecheckArgs"), De("shellAllowlistPrecheckResult")));
        }),
        Hr = Ce(V, e => new N(e, Oe("forceBackgroundShellArgs"), Be("forceBackgroundShellResult")), (e, t) => {
          t.register(new P(e, qe("forceBackgroundShellArgs"), De("forceBackgroundShellResult")));
        });
      function Kr(e, t) {
        e.hookApprovalRequirement = void 0 !== t ? new Tr.In(t) : void 0;
      }
      function Vr(e) {
        return e.hookApprovalRequirement;
      }
      function Yr(e) {
        return new Tr.In({
          kind: Tr.b.FORCE_PROMPT,
          reason: e
        });
      }
      function Qr(e) {
        return e?.kind === Tr.b.FORCE_PROMPT;
      }
      var Xr = r(18846);
      const Zr = Ce(be, e => new N(e, Oe("smartModeClassifierArgs"), Be("smartModeClassifierResult")), (e, t) => {
        t.register(new P(e, qe("smartModeClassifierArgs"), De("smartModeClassifierResult")));
      });
      var en = r(12544);
      const tn = "Sub-agent is currently running. You may send the follow-up message when it has completed.",
        rn = (0, at.cF)(Symbol("pendingSubagentReplay"), void 0);
      const nn = "If you intended to interrupt this agent, you may retry with `interrupt` set to true";
      Error;
      const sn = Ce(ke, e => new N(e, Oe("subagentArgs"), Be("subagentResult")), (e, t) => {
          t.register(new P(e, qe("subagentArgs"), De("subagentResult")));
        }),
        on = Ce(Se, e => new N(e, Oe("subagentAwaitArgs"), Be("subagentAwaitResult")), (e, t) => {
          t.register(new P(e, qe("subagentAwaitArgs"), De("subagentAwaitResult")));
        }),
        an = Ce(Y, e => new N(e, Oe("forceBackgroundSubagentArgs"), Be("forceBackgroundSubagentResult")), (e, t) => {
          t.register(new P(e, qe("forceBackgroundSubagentArgs"), De("forceBackgroundSubagentResult")));
        });
      var cn = r(83508);
      const ln = Ce(xe, e => new N(e, Oe("webFetchAllowlistPrecheckArgs"), Be("webFetchAllowlistPrecheckResult")), (e, t) => {
        t.register(new P(e, qe("webFetchAllowlistPrecheckArgs"), De("webFetchAllowlistPrecheckResult")));
      });