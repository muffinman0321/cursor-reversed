function GU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.jn({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isReadonly: e.isReadonly
        });
      }
      function YU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function VU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.mJ({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var KU = r(202);
      function ZU(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mU(e.args, t) : void 0,
          result: void 0 !== e.result ? gU(e.result, t) : void 0,
          description: e.description
        };
      }
      function XU(e, t, r) {
        return new KU.$M({
          args: void 0 !== e.args ? fU(e.args, t, r) : void 0,
          result: void 0 !== e.result ? vU(e.result, t, r) : void 0,
          description: e.description
        });
      }
      function QU(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function eB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new KU.Ag({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function tB(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function rB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new KU.zw({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function nB(e, t) {
        return {
          _privacyMode: t,
          delta: oB(e.delta, t)
        };
      }
      function oB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: QU(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: tB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sB(e, t, r) {
        return new KU.Nl({
          delta: iB(e.delta, t, r)
        });
      }
      function iB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: eB(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: rB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      var aB = r(86592);
      function lB(e, t) {
        return {
          _privacyMode: t,
          explanation: void 0 !== e.explanation ? br(e.explanation, Vt.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function cB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new aB.uJ({
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId
        });
      }
      function uB(e, t) {
        return {
          _privacyMode: t,
          result: dB(e.result, t)
        };
      }
      function dB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mB(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: gB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pB(e, t, r) {
        return new aB._r({
          result: hB(e.result, t, r)
        });
      }
      function hB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fB(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: yB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function fB(e, t, r) {
        return new aB.Ag({});
      }
      function gB(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function yB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new aB.Fz({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function vB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? lB(e.args, t) : void 0,
          result: void 0 !== e.result ? uB(e.result, t) : void 0
        };
      }
      function wB(e, t, r) {
        return new aB.Jk({
          args: void 0 !== e.args ? cB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? pB(e.result, t, r) : void 0
        });
      }
      var bB = r(7577);
      function _B(e, t) {
        return {
          _privacyMode: t,
          explanation: void 0 !== e.explanation ? br(e.explanation, Vt.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function SB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new bB.Du({
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId
        });
      }
      function xB(e, t) {
        return {
          _privacyMode: t,
          result: kB(e.result, t)
        };
      }
      function kB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: CB(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: AB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TB(e, t, r) {
        return new bB.RF({
          result: EB(e.result, t, r)
        });
      }
      function EB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: IB(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: PB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function IB(e, t, r) {
        return new bB.d0({});
      }
      function AB(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function PB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new bB.CA({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function MB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? _B(e.args, t) : void 0,
          result: void 0 !== e.result ? xB(e.result, t) : void 0
        };
      }
      function RB(e, t, r) {
        return new bB.uo({
          args: void 0 !== e.args ? SB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? TB(e.result, t, r) : void 0
        });
      }
      function OB(e, t) {
        return {
          _privacyMode: t,
          targetModeId: e.targetModeId,
          explanation: void 0 !== e.explanation ? br(e.explanation, Vt.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function DB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ge.Bx({
          targetModeId: e.targetModeId,
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId
        });
      }
      function NB(e, t) {
        return {
          _privacyMode: t,
          result: FB(e.result, t)
        };
      }
      function FB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: BB(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: qB(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: JB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function LB(e, t, r) {
        return new Ge.l$({
          result: UB(e.result, t, r)
        });
      }
      function UB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $B(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: jB(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: zB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BB(e, t) {
        return {
          _privacyMode: t,
          fromModeId: e.fromModeId,
          toModeId: e.toModeId
        };
      }
      function $B(e, t, r) {
        return new Ge.RO({
          fromModeId: e.fromModeId,
          toModeId: e.toModeId
        });
      }
      function qB(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function jB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ge.eU({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function JB(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function zB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ge.Ci({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function HB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? OB(e.args, t) : void 0,
          result: void 0 !== e.result ? NB(e.result, t) : void 0
        };
      }
      function WB(e, t, r) {
        return new Ge.Cs({
          args: void 0 !== e.args ? DB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? LB(e.result, t, r) : void 0
        });
      }
      function GB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? OB(e.args, t) : void 0
        };
      }
      function YB(e, t, r) {
        return new Ge.Nc({
          args: void 0 !== e.args ? DB(e.args, t, r) : void 0
        });
      }
      function VB(e, t) {
        return {
          _privacyMode: t,
          result: KB(e.result, t)
        };
      }
      function KB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: QB(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: t$(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ZB(e, t, r) {
        return new Ge.w$({
          result: XB(e.result, t, r)
        });
      }
      function XB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: e$(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: r$(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function e$(e, t, r) {
        return new Ge.q5({});
      }
      function t$(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function r$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ge.rA({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var n$ = r(7795);
      function o$(e, t) {
        return {
          _privacyMode: t,
          feedback: br(e.feedback, Vt.CODE, "feedback", t),
          toolCallId: e.toolCallId,
          baseSha: e.baseSha,
          headSha: e.headSha,
          sourceRevisionId: e.sourceRevisionId,
          revisionId: e.revisionId,
          markdown: void 0 !== e.markdown ? br(e.markdown, Vt.CODE, "markdown", t) : void 0,
          heading: e.heading,
          artifactPath: void 0 !== e.artifactPath ? br(e.artifactPath, Vt.PATH, "artifact_path", t) : void 0,
          artifactAlt: void 0 !== e.artifactAlt ? br(e.artifactAlt, Vt.CODE, "artifact_alt", t) : void 0,
          scopeCommitHashes: e.scopeCommitHashes,
          explicitUserPrompt: void 0 !== e.explicitUserPrompt ? br(e.explicitUserPrompt, Vt.CODE, "explicit_user_prompt", t) : void 0,
          prUrl: void 0 !== e.prUrl ? br(e.prUrl, Vt.PATH, "pr_url", t) : void 0
        };
      }
      function s$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new n$.me({
          feedback: e.feedback.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId,
          baseSha: e.baseSha,
          headSha: e.headSha,
          sourceRevisionId: e.sourceRevisionId,
          revisionId: e.revisionId,
          markdown: e.markdown?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          heading: e.heading,
          artifactPath: e.artifactPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          artifactAlt: e.artifactAlt?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          scopeCommitHashes: e.scopeCommitHashes,
          explicitUserPrompt: e.explicitUserPrompt?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          prUrl: e.prUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function i$(e, t) {
        return {
          _privacyMode: t,
          result: a$(e.result, t)
        };
      }
      function a$(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: u$(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: p$(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function l$(e, t, r) {
        return new n$.Ql({
          result: c$(e.result, t, r)
        });
      }
      function c$(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: d$(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: h$(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function u$(e, t) {
        return {
          _privacyMode: t,
          revisionId: e.revisionId,
          message: br(e.message, Vt.CODE, "message", t),
          executionMode: e.executionMode
        };
      }
      function d$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new n$.MN({
          revisionId: e.revisionId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          executionMode: e.executionMode
        });
      }
      function p$(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function h$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new n$.Z({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function m$(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? o$(e.args, t) : void 0,
          result: void 0 !== e.result ? i$(e.result, t) : void 0
        };
      }
      function f$(e, t, r) {
        return new n$.Pk({
          args: void 0 !== e.args ? s$(e.args, t, r) : void 0,
          result: void 0 !== e.result ? l$(e.result, t, r) : void 0
        });
      }
      function g$(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          toolCallId: e.toolCallId
        };
      }
      function y$(e, t, r) {
        return new Ye.sA({
          url: e.url,
          toolCallId: e.toolCallId
        });
      }
      function v$(e, t) {
        return {
          _privacyMode: t,
          result: w$(e.result, t)
        };
      }
      function w$(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: S$(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: k$(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: E$(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function b$(e, t, r) {
        return new Ye.wA({
          result: _$(e.result, t, r)
        });
      }
      function _$(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: x$(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: T$(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: C$(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function S$(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          markdown: br(e.markdown, Vt.CODE, "markdown", t),
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0
        };
      }
      function x$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ye.Cp({
          url: e.url,
          markdown: e.markdown.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0
        });
      }
      function k$(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function T$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ye.vS({
          url: e.url,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function E$(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function C$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ye.hO({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function I$(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? g$(e.args, t) : void 0,
          result: void 0 !== e.result ? v$(e.result, t) : void 0
        };
      }
      function A$(e, t, r) {
        return new Ye.fd({
          args: void 0 !== e.args ? y$(e.args) : void 0,
          result: void 0 !== e.result ? b$(e.result, t, r) : void 0
        });
      }
      function P$(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? g$(e.args, t) : void 0,
          skipApproval: e.skipApproval,
          smartModeApproval: void 0 !== e.smartModeApproval ? Hf(e.smartModeApproval, t) : void 0
        };
      }
      function M$(e, t, r) {
        return new Ye.Un({
          args: void 0 !== e.args ? y$(e.args) : void 0,
          skipApproval: e.skipApproval,
          smartModeApproval: void 0 !== e.smartModeApproval ? Wf(e.smartModeApproval, t, r) : void 0
        });
      }
      function R$(e, t) {
        return {
          _privacyMode: t,
          result: O$(e.result, t)
        };
      }
      function O$(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: F$(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: U$(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function D$(e, t, r) {
        return new Ye.fS({
          result: N$(e.result, t, r)
        });
      }
      function N$(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: L$(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: B$(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function F$(e, t) {
        return {
          _privacyMode: t
        };
      }
      function L$(e, t, r) {
        return new Ye.Hs({});
      }
      function U$(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function B$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ye.m$({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function $$(e, t) {
        return {
          _privacyMode: t,
          searchTerm: br(e.searchTerm, Vt.CODE, "search_term", t),
          toolCallId: e.toolCallId
        };
      }
      function q$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ve.G6({
          searchTerm: e.searchTerm.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId
        });
      }
      function j$(e, t) {
        return {
          _privacyMode: t,
          result: J$(e.result, t)
        };
      }
      function J$(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: W$(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Y$(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: K$(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function z$(e, t, r) {
        return new Ve.gT({
          result: H$(e.result, t, r)
        });
      }
      function H$(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: G$(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: V$(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Z$(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function W$(e, t) {
        return {
          _privacyMode: t,
          references: e.references.map(e => function (e, t) {
            return {
              _privacyMode: t,
              title: br(e.title, Vt.CODE, "title", t),
              url: e.url,
              chunk: br(e.chunk, Vt.CODE, "chunk", t)
            };
          }(e, t))
        };
      }
      function G$(e, t, r) {
        return new Ve.Yb({
          references: e.references.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new Ve.U8({
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              url: e.url,
              chunk: e.chunk.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function Y$(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function V$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ve.xE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function K$(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function Z$(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ve.P_({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function X$(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? $$(e.args, t) : void 0,
          result: void 0 !== e.result ? j$(e.result, t) : void 0
        };
      }
      function Q$(e, t, r) {
        return new Ve.pn({
          args: void 0 !== e.args ? q$(e.args, t, r) : void 0,
          result: void 0 !== e.result ? z$(e.result, t, r) : void 0
        });
      }
      function eq(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? $$(e.args, t) : void 0
        };
      }
      function tq(e, t, r) {
        return new Ve.KL({
          args: void 0 !== e.args ? q$(e.args, t, r) : void 0
        });
      }
      function rq(e, t) {
        return {
          _privacyMode: t,
          result: nq(e.result, t)
        };
      }
      function nq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: iq(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: lq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oq(e, t, r) {
        return new Ve.lI({
          result: sq(e.result, t, r)
        });
      }
      function sq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: aq(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: cq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iq(e, t) {
        return {
          _privacyMode: t
        };
      }
      function aq(e, t, r) {
        return new Ve.XJ({});
      }
      function lq(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function cq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Ve.yc({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function uq(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          chars: br(e.chars, Vt.CODE, "chars", t)
        };
      }
      function dq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new O.LL({
          shellId: e.shellId,
          chars: e.chars.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function pq(e, t) {
        return {
          _privacyMode: t,
          result: hq(e.result, t)
        };
      }
      function hq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: gq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: vq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mq(e, t, r) {
        return new O.nt({
          result: fq(e.result, t, r)
        });
      }
      function fq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: wq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gq(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          terminalFileLengthBeforeInputWritten: e.terminalFileLengthBeforeInputWritten
        };
      }
      function yq(e, t, r) {
        return new O.tR({
          shellId: e.shellId,
          terminalFileLengthBeforeInputWritten: e.terminalFileLengthBeforeInputWritten
        });
      }
      function vq(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }