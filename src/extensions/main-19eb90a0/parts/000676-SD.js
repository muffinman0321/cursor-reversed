function SD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: Ok(e.value, t, r)
            };
          case "writeResult":
            return {
              case: "writeResult",
              value: UO(e.value, t, r)
            };
          case "deleteResult":
            return {
              case: "deleteResult",
              value: Ri(e.value, t, r)
            };
          case "grepResult":
            return {
              case: "grepResult",
              value: iu(e.value, t, r)
            };
          case "readResult":
            return {
              case: "readResult",
              value: yq(e.value, t, r)
            };
          case "redactedReadResult":
            return {
              case: "redactedReadResult",
              value: yq(e.value, t, r)
            };
          case "lsResult":
            return {
              case: "lsResult",
              value: Bu(e.value, t, r)
            };
          case "diagnosticsResult":
            return {
              case: "diagnosticsResult",
              value: zf(e.value, t, r)
            };
          case "requestContextResult":
            return {
              case: "requestContextResult",
              value: bv(e.value, t, r)
            };
          case "mcpResult":
            return {
              case: "mcpResult",
              value: Ud(e.value, t, r)
            };
          case "shellStream":
            return {
              case: "shellStream",
              value: iI(e.value, t, r)
            };
          case "backgroundShellSpawnResult":
            return {
              case: "backgroundShellSpawnResult",
              value: LE(e.value, t, r)
            };
          case "listMcpResourcesExecResult":
            return {
              case: "listMcpResourcesExecResult",
              value: Ep(e.value, t, r)
            };
          case "readMcpResourceExecResult":
            return {
              case: "readMcpResourceExecResult",
              value: Np(e.value, t, r)
            };
          case "mcpStateExecResult":
            return {
              case: "mcpStateExecResult",
              value: hp(e.value, t, r)
            };
          case "fetchResult":
            return {
              case: "fetchResult",
              value: Za(e.value, t, r)
            };
          case "recordScreenResult":
            return {
              case: "recordScreenResult",
              value: gy(e.value, t, r)
            };
          case "computerUseResult":
            return {
              case: "computerUseResult",
              value: ar(e.value, t, r)
            };
          case "writeShellStdinResult":
            return {
              case: "writeShellStdinResult",
              value: QE(e.value, t, r)
            };
          case "executeHookResult":
            return {
              case: "executeHookResult",
              value: ED(e.value, t, r)
            };
          case "subagentResult":
            return {
              case: "subagentResult",
              value: iO(e.value, t, r)
            };
          case "forceBackgroundShellResult":
            return {
              case: "forceBackgroundShellResult",
              value: Tk(e.value, t, r)
            };
          case "forceBackgroundSubagentResult":
            return {
              case: "forceBackgroundSubagentResult",
              value: (n = e.value, new Zq.a3({
                status: n.status
              }))
            };
          case "subagentAwaitResult":
            return {
              case: "subagentAwaitResult",
              value: pO(e.value, t, r)
            };
          case "smartModeClassifierResult":
            return {
              case: "smartModeClassifierResult",
              value: zq(e.value, t, r)
            };
          case "canvasDiagnosticsResult":
            return {
              case: "canvasDiagnosticsResult",
              value: qR(e.value, t, r)
            };
          case "shellAllowlistPrecheckResult":
            return {
              case: "shellAllowlistPrecheckResult",
              value: Dq(e.value)
            };
          case "mcpAllowlistPrecheckResult":
            return {
              case: "mcpAllowlistPrecheckResult",
              value: rD(e.value)
            };
          case "webFetchAllowlistPrecheckResult":
            return {
              case: "webFetchAllowlistPrecheckResult",
              value: BO(e.value)
            };
          case "gitDiffResponse":
            return {
              case: "gitDiffResponse",
              value: Hb(e.value, t, r)
            };
          case "piReadResult":
            return {
              case: "piReadResult",
              value: WM(e.value, t, r)
            };
          case "piBashResult":
            return {
              case: "piBashResult",
              value: GB(e.value, t, r)
            };
          case "piEditResult":
            return {
              case: "piEditResult",
              value: tM(e.value, t, r)
            };
          case "piWriteResult":
            return {
              case: "piWriteResult",
              value: sq(e.value, t, r)
            };
          case "piGrepResult":
            return {
              case: "piGrepResult",
              value: xM(e.value, t, r)
            };
          case "piFindResult":
            return {
              case: "piFindResult",
              value: hM(e.value, t, r)
            };
          case "piLsResult":
            return {
              case: "piLsResult",
              value: OM(e.value, t, r)
            };
          case "conversationSearchResult":
            return {
              case: "conversationSearchResult",
              value: p_(e.value, t, r)
            };
          case "agentStoreConflictResult":
            return {
              case: "agentStoreConflictResult",
              value: KR(e.value, t, r)
            };
          case "miniSweAgentBashResult":
            return {
              case: "miniSweAgentBashResult",
              value: Ok(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function kD(e, t) {
        return {
          _privacyMode: t,
          request: void 0 !== e.request ? CD(e.request, t) : void 0
        };
      }
      function ID(e, t, r) {
        return new ZO.Mq({
          request: void 0 !== e.request ? PD(e.request, t, r) : void 0
        });
      }
      function xD(e, t) {
        return {
          _privacyMode: t,
          response: void 0 !== e.response ? JD(e.response, t) : void 0
        };
      }
      function ED(e, t, r) {
        return new ZO.S1({
          response: void 0 !== e.response ? BD(e.response, t, r) : void 0
        });
      }
      function CD(e, t) {
        return {
          _privacyMode: t,
          request: TD(e.request, t)
        };
      }
      function TD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "preCompact":
            return {
              case: "preCompact",
              value: tB(e.value, t)
            };
          case "subagentStart":
            return {
              case: "subagentStart",
              value: oB(e.value, t)
            };
          case "subagentStop":
            return {
              case: "subagentStop",
              value: lB(e.value, t)
            };
          case "preToolUse":
            return {
              case: "preToolUse",
              value: CB(e.value, t)
            };
          case "postToolUse":
            return {
              case: "postToolUse",
              value: JB(e.value, t)
            };
          case "postToolUseFailure":
            return {
              case: "postToolUseFailure",
              value: qB(e.value, t)
            };
          case "beforeSubmitPrompt":
            return {
              case: "beforeSubmitPrompt",
              value: mB(e.value, t)
            };
          case "afterAgentResponse":
            return {
              case: "afterAgentResponse",
              value: yB(e.value, t)
            };
          case "afterAgentThought":
            return {
              case: "afterAgentThought",
              value: _B(e.value, t)
            };
          case "stop":
            return {
              case: "stop",
              value: kB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PD(e, t, r) {
        return new ZO.Kw({
          request: AD(e.request, t, r)
        });
      }
      function AD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "preCompact":
            return {
              case: "preCompact",
              value: rB(e.value, t, r)
            };
          case "subagentStart":
            return {
              case: "subagentStart",
              value: iB(e.value, t, r)
            };
          case "subagentStop":
            return {
              case: "subagentStop",
              value: uB(e.value, t, r)
            };
          case "preToolUse":
            return {
              case: "preToolUse",
              value: TB(e.value, t, r)
            };
          case "postToolUse":
            return {
              case: "postToolUse",
              value: RB(e.value, t, r)
            };
          case "postToolUseFailure":
            return {
              case: "postToolUseFailure",
              value: OB(e.value, t, r)
            };
          case "beforeSubmitPrompt":
            return {
              case: "beforeSubmitPrompt",
              value: hB(e.value, t, r)
            };
          case "afterAgentResponse":
            return {
              case: "afterAgentResponse",
              value: wB(e.value, t, r)
            };
          case "afterAgentThought":
            return {
              case: "afterAgentThought",
              value: bB(e.value, t, r)
            };
          case "stop":
            return {
              case: "stop",
              value: IB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function JD(e, t) {
        return {
          _privacyMode: t,
          response: RD(e.response, t)
        };
      }
      function RD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "preCompact":
            return {
              case: "preCompact",
              value: nB(e.value, t)
            };
          case "subagentStart":
            return {
              case: "subagentStart",
              value: aB(e.value, t)
            };
          case "subagentStop":
            return {
              case: "subagentStop",
              value: dB(e.value, t)
            };
          case "preToolUse":
            return {
              case: "preToolUse",
              value: PB(e.value, t)
            };
          case "postToolUse":
            return {
              case: "postToolUse",
              value: BB(e.value, t)
            };
          case "postToolUseFailure":
            return {
              case: "postToolUseFailure",
              value: DB(e.value, t)
            };
          case "beforeSubmitPrompt":
            return {
              case: "beforeSubmitPrompt",
              value: fB(e.value, t)
            };
          case "afterAgentResponse":
            return {
              case: "afterAgentResponse",
              value: vB(e.value, t)
            };
          case "afterAgentThought":
            return {
              case: "afterAgentThought",
              value: SB(e.value, t)
            };
          case "stop":
            return {
              case: "stop",
              value: xB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BD(e, t, r) {
        return new ZO.w5({
          response: MD(e.response, t, r)
        });
      }
      function MD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "preCompact":
            return {
              case: "preCompact",
              value: sB(e.value, t, r)
            };
          case "subagentStart":
            return {
              case: "subagentStart",
              value: cB(e.value, t, r)
            };
          case "subagentStop":
            return {
              case: "subagentStop",
              value: pB(e.value, t, r)
            };
          case "preToolUse":
            return {
              case: "preToolUse",
              value: AB(e.value, t, r)
            };
          case "postToolUse":
            return {
              case: "postToolUse",
              value: MB(e.value, t, r)
            };
          case "postToolUseFailure":
            return {
              case: "postToolUseFailure",
              value: NB(e.value, t, r)
            };
          case "beforeSubmitPrompt":
            return {
              case: "beforeSubmitPrompt",
              value: gB(e.value, t, r)
            };
          case "afterAgentResponse":
            return {
              case: "afterAgentResponse",
              value: (e.value, new eB.FW({}))
            };
          case "afterAgentThought":
            return {
              case: "afterAgentThought",
              value: (e.value, new eB.H({}))
            };
          case "stop":
            return {
              case: "stop",
              value: EB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      var qD = r(54386);
      function OD(e, t) {
        return {
          _privacyMode: t,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function DD(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId
        };
      }
      function ND(e, t) {
        return {
          _privacyMode: t,
          blobData: void 0 !== e.blobData ? (0, n.Yz)(e.blobData, n.po.CODE, "blob_data", t) : void 0,
          error: void 0 !== e.error ? OD(e.error, t) : void 0
        };
      }
      function UD(e, t) {
        return {
          _privacyMode: t,
          blobId: e.blobId,
          blobData: (0, n.Yz)(e.blobData, n.po.CODE, "blob_data", t)
        };
      }
      function FD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new qD.Dj({
          blobId: e.blobId,
          blobData: e.blobData.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function $D(e, t) {
        return {
          _privacyMode: t,
          error: void 0 !== e.error ? OD(e.error, t) : void 0
        };
      }
      function LD(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          spanContext: void 0 !== e.spanContext ? mD(e.spanContext, t) : void 0,
          message: jD(e.message, t)
        };
      }
      function jD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "getBlobArgs":
            return {
              case: "getBlobArgs",
              value: DD(e.value, t)
            };
          case "setBlobArgs":
            return {
              case: "setBlobArgs",
              value: UD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GD(e, t, r) {
        return new qD.km({
          id: e.id,
          spanContext: void 0 !== e.spanContext ? hD(e.spanContext) : void 0,
          message: zD(e.message, t, r)
        });
      }
      function zD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "getBlobArgs":
            return {
              case: "getBlobArgs",
              value: (n = e.value, new qD.zn({
                blobId: n.blobId
              }))
            };
          case "setBlobArgs":
            return {
              case: "setBlobArgs",
              value: FD(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function HD(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          message: WD(e.message, t)
        };
      }
      function WD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "getBlobResult":
            return {
              case: "getBlobResult",
              value: ND(e.value, t)
            };
          case "setBlobResult":
            return {
              case: "setBlobResult",
              value: $D(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }