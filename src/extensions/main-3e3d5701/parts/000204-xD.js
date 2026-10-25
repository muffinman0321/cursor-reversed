function xD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.jn({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function ED(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function ID(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.mJ({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var TD = r(202);
      function CD(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? GB(e.args, t) : void 0,
          result: void 0 !== e.result ? WB(e.result, t) : void 0,
          description: e.description
        };
      }
      function PD(e, t, r) {
        return new TD.$M({
          args: void 0 !== e.args ? zB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? KB(e.result, t, r) : void 0,
          description: e.description
        });
      }
      function AD(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function RD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new TD.Ag({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function MD(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function JD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new TD.zw({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function OD(e, t) {
        return {
          _privacyMode: t,
          delta: BD(e.delta, t)
        };
      }
      function BD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: AD(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: MD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DD(e, t, r) {
        return new TD.Nl({
          delta: qD(e.delta, t, r)
        });
      }
      function qD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: RD(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: JD(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      var ND = r(86592);
      function FD(e, t) {
        return {
          _privacyMode: t,
          explanation: void 0 !== e.explanation ? bt(e.explanation, Ye.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function UD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ND.uJ({
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function LD(e, t) {
        return {
          _privacyMode: t,
          result: $D(e.result, t)
        };
      }
      function $D(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: zD(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: HD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jD(e, t, r) {
        return new ND._r({
          result: GD(e.result, t, r)
        });
      }
      function GD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: WD(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: KD(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function WD(e, t, r) {
        return new ND.Ag({});
      }
      function HD(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function KD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ND.Fz({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function VD(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? FD(e.args, t) : void 0,
          result: void 0 !== e.result ? LD(e.result, t) : void 0
        };
      }
      function YD(e, t, r) {
        return new ND.Jk({
          args: void 0 !== e.args ? UD(e.args, t, r) : void 0,
          result: void 0 !== e.result ? jD(e.result, t, r) : void 0
        });
      }
      var QD = r(7577);
      function XD(e, t) {
        return {
          _privacyMode: t,
          explanation: void 0 !== e.explanation ? bt(e.explanation, Ye.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function ZD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new QD.Du({
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function eq(e, t) {
        return {
          _privacyMode: t,
          result: tq(e.result, t)
        };
      }
      function tq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: iq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rq(e, t, r) {
        return new QD.RF({
          result: nq(e.result, t, r)
        });
      }
      function nq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: oq(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: aq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sq(e, t) {
        return {
          _privacyMode: t
        };
      }
      function oq(e, t, r) {
        return new QD.d0({});
      }
      function iq(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function aq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new QD.CA({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function cq(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? XD(e.args, t) : void 0,
          result: void 0 !== e.result ? eq(e.result, t) : void 0
        };
      }
      function lq(e, t, r) {
        return new QD.uo({
          args: void 0 !== e.args ? ZD(e.args, t, r) : void 0,
          result: void 0 !== e.result ? rq(e.result, t, r) : void 0
        });
      }
      function uq(e, t) {
        return {
          _privacyMode: t,
          targetModeId: e.targetModeId,
          explanation: void 0 !== e.explanation ? bt(e.explanation, Ye.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function dq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new K.Bx({
          targetModeId: e.targetModeId,
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function pq(e, t) {
        return {
          _privacyMode: t,
          result: mq(e.result, t)
        };
      }
      function mq(e, t) {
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
              value: wq(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: _q(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hq(e, t, r) {
        return new K.l$({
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
              value: vq(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: bq(e.value, t, r)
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
          fromModeId: e.fromModeId,
          toModeId: e.toModeId
        };
      }
      function yq(e, t, r) {
        return new K.RO({
          fromModeId: e.fromModeId,
          toModeId: e.toModeId
        });
      }
      function wq(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function vq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new K.eU({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _q(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function bq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new K.Ci({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Sq(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? uq(e.args, t) : void 0,
          result: void 0 !== e.result ? pq(e.result, t) : void 0
        };
      }
      function kq(e, t, r) {
        return new K.Cs({
          args: void 0 !== e.args ? dq(e.args, t, r) : void 0,
          result: void 0 !== e.result ? hq(e.result, t, r) : void 0
        });
      }
      function xq(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? uq(e.args, t) : void 0
        };
      }
      function Eq(e, t, r) {
        return new K.Nc({
          args: void 0 !== e.args ? dq(e.args, t, r) : void 0
        });
      }
      function Iq(e, t) {
        return {
          _privacyMode: t,
          result: Tq(e.result, t)
        };
      }
      function Tq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Aq(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Mq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Cq(e, t, r) {
        return new K.w$({
          result: Pq(e.result, t, r)
        });
      }
      function Pq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Rq(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Jq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Aq(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Rq(e, t, r) {
        return new K.q5({});
      }
      function Mq(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function Jq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new K.rA({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Oq = r(7795);
      function Bq(e, t) {
        return {
          _privacyMode: t,
          feedback: bt(e.feedback, Ye.CODE, "feedback", t),
          toolCallId: e.toolCallId,
          baseSha: e.baseSha,
          headSha: e.headSha,
          sourceRevisionId: e.sourceRevisionId,
          revisionId: e.revisionId,
          markdown: void 0 !== e.markdown ? bt(e.markdown, Ye.CODE, "markdown", t) : void 0,
          heading: e.heading,
          artifactPath: void 0 !== e.artifactPath ? bt(e.artifactPath, Ye.PATH, "artifact_path", t) : void 0,
          artifactAlt: void 0 !== e.artifactAlt ? bt(e.artifactAlt, Ye.CODE, "artifact_alt", t) : void 0,
          scopeCommitHashes: e.scopeCommitHashes,
          explicitUserPrompt: void 0 !== e.explicitUserPrompt ? bt(e.explicitUserPrompt, Ye.CODE, "explicit_user_prompt", t) : void 0,
          prUrl: void 0 !== e.prUrl ? bt(e.prUrl, Ye.PATH, "pr_url", t) : void 0
        };
      }
      function Dq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Oq.me({
          feedback: e.feedback.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          baseSha: e.baseSha,
          headSha: e.headSha,
          sourceRevisionId: e.sourceRevisionId,
          revisionId: e.revisionId,
          markdown: e.markdown?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          heading: e.heading,
          artifactPath: e.artifactPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          artifactAlt: e.artifactAlt?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          scopeCommitHashes: e.scopeCommitHashes,
          explicitUserPrompt: e.explicitUserPrompt?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          prUrl: e.prUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function qq(e, t) {
        return {
          _privacyMode: t,
          result: Nq(e.result, t)
        };
      }
      function Nq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Lq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: jq(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Fq(e, t, r) {
        return new Oq.Ql({
          result: Uq(e.result, t, r)
        });
      }
      function Uq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $q(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Gq(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lq(e, t) {
        return {
          _privacyMode: t,
          revisionId: e.revisionId,
          message: bt(e.message, Ye.CODE, "message", t),
          executionMode: e.executionMode
        };
      }
      function $q(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Oq.MN({
          revisionId: e.revisionId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          executionMode: e.executionMode
        });
      }
      function jq(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Gq(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Oq.Z({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function zq(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Bq(e.args, t) : void 0,
          result: void 0 !== e.result ? qq(e.result, t) : void 0
        };
      }
      function Wq(e, t, r) {
        return new Oq.Pk({
          args: void 0 !== e.args ? Dq(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Fq(e.result, t, r) : void 0
        });
      }
      function Hq(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          toolCallId: e.toolCallId
        };
      }
      function Kq(e, t, r) {
        return new V.sA({
          url: e.url,
          toolCallId: e.toolCallId
        });
      }
      function Vq(e, t) {
        return {
          _privacyMode: t,
          result: Yq(e.result, t)
        };
      }
      function Yq(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Zq(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: tN(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: nN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Qq(e, t, r) {
        return new V.wA({
          result: Xq(e.result, t, r)
        });
      }
      function Xq(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: eN(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: rN(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: sN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Zq(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          markdown: bt(e.markdown, Ye.CODE, "markdown", t),
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0
        };
      }
      function eN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new V.Cp({
          url: e.url,
          markdown: e.markdown.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0
        });
      }
      function tN(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function rN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new V.vS({
          url: e.url,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function nN(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function sN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new V.hO({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function oN(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Hq(e.args, t) : void 0,
          result: void 0 !== e.result ? Vq(e.result, t) : void 0
        };
      }
      function iN(e, t, r) {
        return new V.fd({
          args: void 0 !== e.args ? Kq(e.args) : void 0,
          result: void 0 !== e.result ? Qq(e.result, t, r) : void 0
        });
      }
      function aN(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Hq(e.args, t) : void 0,
          skipApproval: e.skipApproval,
          smartModeApproval: void 0 !== e.smartModeApproval ? cm(e.smartModeApproval, t) : void 0
        };
      }
      function cN(e, t, r) {
        return new V.Un({
          args: void 0 !== e.args ? Kq(e.args) : void 0,
          skipApproval: e.skipApproval,
          smartModeApproval: void 0 !== e.smartModeApproval ? lm(e.smartModeApproval, t, r) : void 0
        });
      }
      function lN(e, t) {
        return {
          _privacyMode: t,
          result: uN(e.result, t)
        };
      }
      function uN(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: mN(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dN(e, t, r) {
        return new V.fS({
          result: pN(e.result, t, r)
        });
      }
      function pN(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: hN(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: gN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mN(e, t) {
        return {
          _privacyMode: t
        };
      }
      function hN(e, t, r) {
        return new V.Hs({});
      }
      function fN(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function gN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new V.m$({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function yN(e, t) {
        return {
          _privacyMode: t,
          searchTerm: bt(e.searchTerm, Ye.CODE, "search_term", t),
          toolCallId: e.toolCallId
        };
      }
      function wN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Y.G6({
          searchTerm: e.searchTerm.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function vN(e, t) {
        return {
          _privacyMode: t,
          result: _N(e.result, t)
        };
      }
      function _N(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kN(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: EN(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: TN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bN(e, t, r) {
        return new Y.gT({
          result: SN(e.result, t, r)
        });
      }
      function SN(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xN(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: IN(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: CN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kN(e, t) {
        return {
          _privacyMode: t,
          references: e.references.map(e => function (e, t) {
            return {
              _privacyMode: t,
              title: bt(e.title, Ye.CODE, "title", t),
              url: e.url,
              chunk: bt(e.chunk, Ye.CODE, "chunk", t)
            };
          }(e, t))
        };
      }
      function xN(e, t, r) {
        return new Y.Yb({
          references: e.references.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Y.U8({
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              url: e.url,
              chunk: e.chunk.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function EN(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function IN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Y.xE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function TN(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function CN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Y.P_({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function PN(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? yN(e.args, t) : void 0,
          result: void 0 !== e.result ? vN(e.result, t) : void 0
        };
      }
      function AN(e, t, r) {
        return new Y.pn({
          args: void 0 !== e.args ? wN(e.args, t, r) : void 0,
          result: void 0 !== e.result ? bN(e.result, t, r) : void 0
        });
      }
      function RN(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? yN(e.args, t) : void 0
        };
      }
      function MN(e, t, r) {
        return new Y.KL({
          args: void 0 !== e.args ? wN(e.args, t, r) : void 0
        });
      }
      function JN(e, t) {
        return {
          _privacyMode: t,
          result: ON(e.result, t)
        };
      }
      function ON(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: qN(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: FN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BN(e, t, r) {
        return new Y.lI({
          result: DN(e.result, t, r)
        });
      }
      function DN(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: NN(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: UN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qN(e, t) {
        return {
          _privacyMode: t
        };
      }
      function NN(e, t, r) {
        return new Y.XJ({});
      }
      function FN(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function UN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Y.yc({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var LN = r(44498);
      function $N(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          chars: bt(e.chars, Ye.CODE, "chars", t)
        };
      }
      function jN(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new LN.LL({
          shellId: e.shellId,
          chars: e.chars.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function GN(e, t) {
        return {
          _privacyMode: t,
          result: zN(e.result, t)
        };
      }
      function zN(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: KN(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: YN(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function WN(e, t, r) {
        return new LN.nt({
          result: HN(e.result, t, r)
        });
      }
      function HN(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: VN(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: QN(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KN(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          terminalFileLengthBeforeInputWritten: e.terminalFileLengthBeforeInputWritten
        };
      }
      function VN(e, t, r) {
        return new LN.tR({
          shellId: e.shellId,
          terminalFileLengthBeforeInputWritten: e.terminalFileLengthBeforeInputWritten
        });
      }
      function YN(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }