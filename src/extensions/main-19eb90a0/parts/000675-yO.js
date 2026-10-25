function yO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zq.L5({
          agentId: e.agentId,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wO(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId
        };
      }
      function vO(e, t, r) {
        return new Zq.Hq({
          agentId: e.agentId
        });
      }
      function _O(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function bO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zq.Y({
          agentId: e.agentId,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function SO(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          finalMessage: void 0 !== e.finalMessage ? (0, n.cZ)(e.finalMessage, n.po.CODE, "final_message", t) : void 0,
          toolCallCount: e.toolCallCount,
          backgroundReason: e.backgroundReason,
          transcriptPath: void 0 !== e.transcriptPath ? (0, n.cZ)(e.transcriptPath, n.po.PATH, "transcript_path", t) : void 0
        };
      }
      function kO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zq.HJ({
          agentId: e.agentId,
          finalMessage: e.finalMessage?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallCount: e.toolCallCount,
          backgroundReason: e.backgroundReason,
          transcriptPath: e.transcriptPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function IO(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function xO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Zq.od({
          agentId: e.agentId,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function EO(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function CO(e, t, r) {
        return new Zq.S3({
          toolCallId: e.toolCallId
        });
      }
      function TO(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      var PO = r(83508);
      function AO(e, t) {
        return {
          _privacyMode: t,
          url: (0, n.cZ)(e.url, n.po.PATH, "url", t),
          toolCallId: e.toolCallId
        };
      }
      function JO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new PO.K({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function RO(e, t) {
        return {
          _privacyMode: t,
          allowlisted: e.allowlisted
        };
      }
      function BO(e, t, r) {
        return new PO.M({
          allowlisted: e.allowlisted
        });
      }
      var MO = r(19950);
      function qO(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          fileText: (0, n.cZ)(e.fileText, n.po.CODE, "file_text", t),
          toolCallId: e.toolCallId,
          returnFileContentAfterWrite: e.returnFileContentAfterWrite,
          fileBytes: (0, n.Yz)(e.fileBytes, n.po.CODE, "file_bytes", t),
          encodingHint: e.encodingHint
        };
      }
      function OO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MO.hY({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileText: e.fileText.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          returnFileContentAfterWrite: e.returnFileContentAfterWrite,
          fileBytes: e.fileBytes.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          encodingHint: e.encodingHint
        });
      }
      function DO(e, t) {
        return {
          _privacyMode: t,
          result: NO(e.result, t)
        };
      }
      function NO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $O(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: jO(e.value, t)
            };
          case "noSpace":
            return {
              case: "noSpace",
              value: zO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: WO(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: VO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UO(e, t, r) {
        return new MO.v3({
          result: FO(e.result, t, r)
        });
      }
      function FO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: LO(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: GO(e.value, t, r)
            };
          case "noSpace":
            return {
              case: "noSpace",
              value: HO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: KO(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: YO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $O(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          linesCreated: e.linesCreated,
          fileSize: e.fileSize,
          fileContentAfterWrite: void 0 !== e.fileContentAfterWrite ? (0, n.cZ)(e.fileContentAfterWrite, n.po.CODE, "file_content_after_write", t) : void 0
        };
      }
      function LO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MO.j6({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          linesCreated: e.linesCreated,
          fileSize: e.fileSize,
          fileContentAfterWrite: e.fileContentAfterWrite?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function jO(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          directory: (0, n.cZ)(e.directory, n.po.PATH, "directory", t),
          operation: e.operation,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function GO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MO.U7({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          directory: e.directory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          operation: e.operation,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function zO(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function HO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MO.bM({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function WO(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function KO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MO.QM({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function VO(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function YO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new MO.en({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var ZO = r(55094),
        QO = r(88107);
      function XO(e, t) {
        return {
          _privacyMode: t,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          toolCallId: e.toolCallId,
          annotationsJson: e.annotationsJson
        };
      }
      function eD(e, t, r) {
        return new QO.c({
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          toolCallId: e.toolCallId,
          annotationsJson: e.annotationsJson
        });
      }
      function tD(e, t) {
        return {
          _privacyMode: t,
          allowlisted: e.allowlisted
        };
      }
      function rD(e, t, r) {
        return new QO.M({
          allowlisted: e.allowlisted
        });
      }
      function nD(e, t) {
        return {
          _privacyMode: t,
          id: e.id
        };
      }
      function sD(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          stackTrace: void 0 !== e.stackTrace ? (0, n.cZ)(e.stackTrace, n.po.CODE, "stack_trace", t) : void 0,
          errorCode: e.errorCode
        };
      }
      function oD(e, t) {
        return {
          _privacyMode: t,
          id: e.id
        };
      }
      function iD(e, t) {
        return {
          _privacyMode: t,
          message: aD(e.message, t)
        };
      }
      function aD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "streamClose":
            return {
              case: "streamClose",
              value: nD(e.value, t)
            };
          case "throw":
            return {
              case: "throw",
              value: sD(e.value, t)
            };
          case "heartbeat":
            return {
              case: "heartbeat",
              value: oD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cD(e, t) {
        return {
          _privacyMode: t,
          id: e.id
        };
      }
      function lD(e, t) {
        return {
          _privacyMode: t,
          message: uD(e.message, t)
        };
      }
      function uD(e, t) {
        return e && void 0 !== e.case && "abort" === e.case ? {
          case: "abort",
          value: cD(e.value, t)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function dD(e, t, r) {
        return new ZO.Nv({
          message: pD(e.message, t, r)
        });
      }
      function pD(e, t, r) {
        return e && void 0 !== e.case && "abort" === e.case ? {
          case: "abort",
          value: (n = e.value, new ZO.dX({
            id: n.id
          }))
        } : {
          case: void 0,
          value: void 0
        };
        var n;
      }
      function mD(e, t) {
        return {
          _privacyMode: t,
          traceId: e.traceId,
          spanId: e.spanId,
          traceFlags: e.traceFlags,
          traceState: e.traceState
        };
      }
      function hD(e, t, r) {
        return new ZO.Kg({
          traceId: e.traceId,
          spanId: e.spanId,
          traceFlags: e.traceFlags,
          traceState: e.traceState
        });
      }
      function fD(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          execId: e.execId,
          machineId: e.machineId,
          spanContext: void 0 !== e.spanContext ? mD(e.spanContext, t) : void 0,
          acceptHookAdditionalContexts: e.acceptHookAdditionalContexts,
          message: gD(e.message, t)
        };
      }
      function gD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellArgs":
            return {
              case: "shellArgs",
              value: Jk(e.value, t)
            };
          case "writeArgs":
            return {
              case: "writeArgs",
              value: qO(e.value, t)
            };
          case "deleteArgs":
            return {
              case: "deleteArgs",
              value: Ti(e.value, t)
            };
          case "grepArgs":
            return {
              case: "grepArgs",
              value: ru(e.value, t)
            };
          case "readArgs":
            return {
              case: "readArgs",
              value: mq(e.value, t)
            };
          case "redactedReadArgs":
            return {
              case: "redactedReadArgs",
              value: mq(e.value, t)
            };
          case "lsArgs":
            return {
              case: "lsArgs",
              value: Pu(e.value, t)
            };
          case "diagnosticsArgs":
            return {
              case: "diagnosticsArgs",
              value: $f(e.value, t)
            };
          case "requestContextArgs":
            return {
              case: "requestContextArgs",
              value: yv(e.value, t)
            };
          case "mcpArgs":
            return {
              case: "mcpArgs",
              value: qd(e.value, t)
            };
          case "shellStreamArgs":
            return {
              case: "shellStreamArgs",
              value: Jk(e.value, t)
            };
          case "backgroundShellSpawnArgs":
            return {
              case: "backgroundShellSpawnArgs",
              value: NE(e.value, t)
            };
          case "listMcpResourcesExecArgs":
            return {
              case: "listMcpResourcesExecArgs",
              value: Sp(e.value, t)
            };
          case "readMcpResourceExecArgs":
            return {
              case: "readMcpResourceExecArgs",
              value: Mp(e.value, t)
            };
          case "mcpStateExecArgs":
            return {
              case: "mcpStateExecArgs",
              value: dp(e.value, t)
            };
          case "fetchArgs":
            return {
              case: "fetchArgs",
              value: Wa(e.value, t)
            };
          case "recordScreenArgs":
            return {
              case: "recordScreenArgs",
              value: py(e.value, t)
            };
          case "computerUseArgs":
            return {
              case: "computerUseArgs",
              value: Jt(e.value, t)
            };
          case "writeShellStdinArgs":
            return {
              case: "writeShellStdinArgs",
              value: KE(e.value, t)
            };
          case "executeHookArgs":
            return {
              case: "executeHookArgs",
              value: kD(e.value, t)
            };
          case "subagentArgs":
            return {
              case: "subagentArgs",
              value: Qq(e.value, t)
            };
          case "forceBackgroundShellArgs":
            return {
              case: "forceBackgroundShellArgs",
              value: xk(e.value, t)
            };
          case "forceBackgroundSubagentArgs":
            return {
              case: "forceBackgroundSubagentArgs",
              value: EO(e.value, t)
            };
          case "subagentAwaitArgs":
            return {
              case: "subagentAwaitArgs",
              value: cO(e.value, t)
            };
          case "smartModeClassifierArgs":
            return {
              case: "smartModeClassifierArgs",
              value: Uq(e.value, t)
            };
          case "canvasDiagnosticsArgs":
            return {
              case: "canvasDiagnosticsArgs",
              value: JR(e.value, t)
            };
          case "shellAllowlistPrecheckArgs":
            return {
              case: "shellAllowlistPrecheckArgs",
              value: Mq(e.value, t)
            };
          case "mcpAllowlistPrecheckArgs":
            return {
              case: "mcpAllowlistPrecheckArgs",
              value: XO(e.value, t)
            };
          case "webFetchAllowlistPrecheckArgs":
            return {
              case: "webFetchAllowlistPrecheckArgs",
              value: AO(e.value, t)
            };
          case "gitDiffRequest":
            return {
              case: "gitDiffRequest",
              value: jb(e.value, t)
            };
          case "piReadArgs":
            return {
              case: "piReadArgs",
              value: jM(e.value, t)
            };
          case "piBashArgs":
            return {
              case: "piBashArgs",
              value: FB(e.value, t)
            };
          case "piEditArgs":
            return {
              case: "piEditArgs",
              value: ZB(e.value, t)
            };
          case "piWriteArgs":
            return {
              case: "piWriteArgs",
              value: eq(e.value, t)
            };
          case "piGrepArgs":
            return {
              case: "piGrepArgs",
              value: bM(e.value, t)
            };
          case "piFindArgs":
            return {
              case: "piFindArgs",
              value: uM(e.value, t)
            };
          case "piLsArgs":
            return {
              case: "piLsArgs",
              value: RM(e.value, t)
            };
          case "miniSweAgentBashArgs":
            return {
              case: "miniSweAgentBashArgs",
              value: Jk(e.value, t)
            };
          case "conversationSearchArgs":
            return {
              case: "conversationSearchArgs",
              value: c_(e.value, t)
            };
          case "agentStoreConflictArgs":
            return {
              case: "agentStoreConflictArgs",
              value: GR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yD(e, t, r) {
        return new ZO.Ye({
          id: e.id,
          execId: e.execId,
          machineId: e.machineId,
          spanContext: void 0 !== e.spanContext ? hD(e.spanContext) : void 0,
          acceptHookAdditionalContexts: e.acceptHookAdditionalContexts,
          message: wD(e.message, t, r)
        });
      }
      function wD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellArgs":
            return {
              case: "shellArgs",
              value: Rk(e.value, t, r)
            };
          case "writeArgs":
            return {
              case: "writeArgs",
              value: OO(e.value, t, r)
            };
          case "deleteArgs":
            return {
              case: "deleteArgs",
              value: Pi(e.value, t, r)
            };
          case "grepArgs":
            return {
              case: "grepArgs",
              value: nu(e.value, t, r)
            };
          case "readArgs":
            return {
              case: "readArgs",
              value: hq(e.value, t, r)
            };
          case "redactedReadArgs":
            return {
              case: "redactedReadArgs",
              value: hq(e.value, t, r)
            };
          case "lsArgs":
            return {
              case: "lsArgs",
              value: Au(e.value, t, r)
            };
          case "diagnosticsArgs":
            return {
              case: "diagnosticsArgs",
              value: Lf(e.value, t, r)
            };
          case "requestContextArgs":
            return {
              case: "requestContextArgs",
              value: wv(e.value, t, r)
            };
          case "mcpArgs":
            return {
              case: "mcpArgs",
              value: Od(e.value, t, r)
            };
          case "shellStreamArgs":
            return {
              case: "shellStreamArgs",
              value: Rk(e.value, t, r)
            };
          case "backgroundShellSpawnArgs":
            return {
              case: "backgroundShellSpawnArgs",
              value: UE(e.value, t, r)
            };
          case "listMcpResourcesExecArgs":
            return {
              case: "listMcpResourcesExecArgs",
              value: kp(e.value)
            };
          case "readMcpResourceExecArgs":
            return {
              case: "readMcpResourceExecArgs",
              value: qp(e.value, t, r)
            };
          case "mcpStateExecArgs":
            return {
              case: "mcpStateExecArgs",
              value: (n = e.value, new Md.Km({
                serverIdentifiers: n.serverIdentifiers,
                kickOnly: n.kickOnly,
                refreshPolicy: n.refreshPolicy
              }))
            };
          case "fetchArgs":
            return {
              case: "fetchArgs",
              value: Ka(e.value)
            };
          case "recordScreenArgs":
            return {
              case: "recordScreenArgs",
              value: my(e.value, t, r)
            };
          case "computerUseArgs":
            return {
              case: "computerUseArgs",
              value: Rt(e.value, t, r)
            };
          case "writeShellStdinArgs":
            return {
              case: "writeShellStdinArgs",
              value: VE(e.value, t, r)
            };
          case "executeHookArgs":
            return {
              case: "executeHookArgs",
              value: ID(e.value, t, r)
            };
          case "subagentArgs":
            return {
              case: "subagentArgs",
              value: eO(e.value, t, r)
            };
          case "forceBackgroundShellArgs":
            return {
              case: "forceBackgroundShellArgs",
              value: Ek(e.value)
            };
          case "forceBackgroundSubagentArgs":
            return {
              case: "forceBackgroundSubagentArgs",
              value: CO(e.value)
            };
          case "subagentAwaitArgs":
            return {
              case: "subagentAwaitArgs",
              value: lO(e.value)
            };
          case "smartModeClassifierArgs":
            return {
              case: "smartModeClassifierArgs",
              value: Fq(e.value, t, r)
            };
          case "canvasDiagnosticsArgs":
            return {
              case: "canvasDiagnosticsArgs",
              value: RR(e.value, t, r)
            };
          case "shellAllowlistPrecheckArgs":
            return {
              case: "shellAllowlistPrecheckArgs",
              value: qq(e.value, t, r)
            };
          case "mcpAllowlistPrecheckArgs":
            return {
              case: "mcpAllowlistPrecheckArgs",
              value: eD(e.value)
            };
          case "webFetchAllowlistPrecheckArgs":
            return {
              case: "webFetchAllowlistPrecheckArgs",
              value: JO(e.value, t, r)
            };
          case "gitDiffRequest":
            return {
              case: "gitDiffRequest",
              value: Gb(e.value, t, r)
            };
          case "piReadArgs":
            return {
              case: "piReadArgs",
              value: GM(e.value, t, r)
            };
          case "piBashArgs":
            return {
              case: "piBashArgs",
              value: $B(e.value, t, r)
            };
          case "piEditArgs":
            return {
              case: "piEditArgs",
              value: QB(e.value, t, r)
            };
          case "piWriteArgs":
            return {
              case: "piWriteArgs",
              value: tq(e.value, t, r)
            };
          case "piGrepArgs":
            return {
              case: "piGrepArgs",
              value: SM(e.value, t, r)
            };
          case "piFindArgs":
            return {
              case: "piFindArgs",
              value: dM(e.value, t, r)
            };
          case "piLsArgs":
            return {
              case: "piLsArgs",
              value: BM(e.value, t, r)
            };
          case "miniSweAgentBashArgs":
            return {
              case: "miniSweAgentBashArgs",
              value: Rk(e.value, t, r)
            };
          case "conversationSearchArgs":
            return {
              case: "conversationSearchArgs",
              value: l_(e.value, t, r)
            };
          case "agentStoreConflictArgs":
            return {
              case: "agentStoreConflictArgs",
              value: zR(e.value)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function vD(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          execId: e.execId,
          localExecutionTimeMs: e.localExecutionTimeMs,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Eu(e, t)),
          message: _D(e.message, t)
        };
      }
      function _D(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "shellResult":
            return {
              case: "shellResult",
              value: Mk(e.value, t)
            };
          case "writeResult":
            return {
              case: "writeResult",
              value: DO(e.value, t)
            };
          case "deleteResult":
            return {
              case: "deleteResult",
              value: Ai(e.value, t)
            };
          case "grepResult":
            return {
              case: "grepResult",
              value: su(e.value, t)
            };
          case "readResult":
            return {
              case: "readResult",
              value: fq(e.value, t)
            };
          case "redactedReadResult":
            return {
              case: "redactedReadResult",
              value: fq(e.value, t)
            };
          case "lsResult":
            return {
              case: "lsResult",
              value: Ju(e.value, t)
            };
          case "diagnosticsResult":
            return {
              case: "diagnosticsResult",
              value: jf(e.value, t)
            };
          case "requestContextResult":
            return {
              case: "requestContextResult",
              value: vv(e.value, t)
            };
          case "mcpResult":
            return {
              case: "mcpResult",
              value: Dd(e.value, t)
            };
          case "shellStream":
            return {
              case: "shellStream",
              value: sI(e.value, t)
            };
          case "backgroundShellSpawnResult":
            return {
              case: "backgroundShellSpawnResult",
              value: FE(e.value, t)
            };
          case "listMcpResourcesExecResult":
            return {
              case: "listMcpResourcesExecResult",
              value: Ip(e.value, t)
            };
          case "readMcpResourceExecResult":
            return {
              case: "readMcpResourceExecResult",
              value: Op(e.value, t)
            };
          case "mcpStateExecResult":
            return {
              case: "mcpStateExecResult",
              value: pp(e.value, t)
            };
          case "fetchResult":
            return {
              case: "fetchResult",
              value: Va(e.value, t)
            };
          case "recordScreenResult":
            return {
              case: "recordScreenResult",
              value: hy(e.value, t)
            };
          case "computerUseResult":
            return {
              case: "computerUseResult",
              value: or(e.value, t)
            };
          case "writeShellStdinResult":
            return {
              case: "writeShellStdinResult",
              value: YE(e.value, t)
            };
          case "executeHookResult":
            return {
              case: "executeHookResult",
              value: xD(e.value, t)
            };
          case "subagentResult":
            return {
              case: "subagentResult",
              value: sO(e.value, t)
            };
          case "forceBackgroundShellResult":
            return {
              case: "forceBackgroundShellResult",
              value: Ck(e.value, t)
            };
          case "forceBackgroundSubagentResult":
            return {
              case: "forceBackgroundSubagentResult",
              value: TO(e.value, t)
            };
          case "subagentAwaitResult":
            return {
              case: "subagentAwaitResult",
              value: uO(e.value, t)
            };
          case "smartModeClassifierResult":
            return {
              case: "smartModeClassifierResult",
              value: jq(e.value, t)
            };
          case "canvasDiagnosticsResult":
            return {
              case: "canvasDiagnosticsResult",
              value: BR(e.value, t)
            };
          case "shellAllowlistPrecheckResult":
            return {
              case: "shellAllowlistPrecheckResult",
              value: Oq(e.value, t)
            };
          case "mcpAllowlistPrecheckResult":
            return {
              case: "mcpAllowlistPrecheckResult",
              value: tD(e.value, t)
            };
          case "webFetchAllowlistPrecheckResult":
            return {
              case: "webFetchAllowlistPrecheckResult",
              value: RO(e.value, t)
            };
          case "gitDiffResponse":
            return {
              case: "gitDiffResponse",
              value: zb(e.value, t)
            };
          case "piReadResult":
            return {
              case: "piReadResult",
              value: zM(e.value, t)
            };
          case "piBashResult":
            return {
              case: "piBashResult",
              value: LB(e.value, t)
            };
          case "piEditResult":
            return {
              case: "piEditResult",
              value: XB(e.value, t)
            };
          case "piWriteResult":
            return {
              case: "piWriteResult",
              value: rq(e.value, t)
            };
          case "piGrepResult":
            return {
              case: "piGrepResult",
              value: kM(e.value, t)
            };
          case "piFindResult":
            return {
              case: "piFindResult",
              value: pM(e.value, t)
            };
          case "piLsResult":
            return {
              case: "piLsResult",
              value: MM(e.value, t)
            };
          case "conversationSearchResult":
            return {
              case: "conversationSearchResult",
              value: u_(e.value, t)
            };
          case "agentStoreConflictResult":
            return {
              case: "agentStoreConflictResult",
              value: HR(e.value, t)
            };
          case "miniSweAgentBashResult":
            return {
              case: "miniSweAgentBashResult",
              value: Mk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bD(e, t, r) {
        return new ZO.yT({
          id: e.id,
          execId: e.execId,
          localExecutionTimeMs: e.localExecutionTimeMs,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Cu(e, t, r)),
          message: SD(e.message, t, r)
        });
      }