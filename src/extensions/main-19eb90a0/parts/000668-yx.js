function yx(e, t, r) {
        return new nx.Cs({
          args: void 0 !== e.args ? ox(e.args, t, r) : void 0,
          result: void 0 !== e.result ? cx(e.result, t, r) : void 0
        });
      }
      function wx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? sx(e.args, t) : void 0
        };
      }
      function vx(e, t, r) {
        return new nx.Nc({
          args: void 0 !== e.args ? ox(e.args, t, r) : void 0
        });
      }
      function _x(e, t) {
        return {
          _privacyMode: t,
          result: bx(e.result, t)
        };
      }
      function bx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Ix(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Ex(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Sx(e, t, r) {
        return new nx.w$({
          result: kx(e.result, t, r)
        });
      }
      function kx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: xx(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Cx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ix(e, t) {
        return {
          _privacyMode: t
        };
      }
      function xx(e, t, r) {
        return new nx.q5({});
      }
      function Ex(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Cx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nx.rA({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Tx = r(7795);
      function Px(e, t) {
        return {
          _privacyMode: t,
          feedback: (0, n.cZ)(e.feedback, n.po.CODE, "feedback", t),
          toolCallId: e.toolCallId,
          baseSha: e.baseSha,
          headSha: e.headSha,
          sourceRevisionId: e.sourceRevisionId,
          revisionId: e.revisionId,
          markdown: void 0 !== e.markdown ? (0, n.cZ)(e.markdown, n.po.CODE, "markdown", t) : void 0,
          heading: e.heading,
          artifactPath: void 0 !== e.artifactPath ? (0, n.cZ)(e.artifactPath, n.po.PATH, "artifact_path", t) : void 0,
          artifactAlt: void 0 !== e.artifactAlt ? (0, n.cZ)(e.artifactAlt, n.po.CODE, "artifact_alt", t) : void 0,
          scopeCommitHashes: e.scopeCommitHashes,
          explicitUserPrompt: void 0 !== e.explicitUserPrompt ? (0, n.cZ)(e.explicitUserPrompt, n.po.CODE, "explicit_user_prompt", t) : void 0,
          prUrl: void 0 !== e.prUrl ? (0, n.cZ)(e.prUrl, n.po.PATH, "pr_url", t) : void 0
        };
      }
      function Ax(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tx.me({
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
      function Jx(e, t) {
        return {
          _privacyMode: t,
          result: Rx(e.result, t)
        };
      }
      function Rx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qx(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Dx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Bx(e, t, r) {
        return new Tx.Ql({
          result: Mx(e.result, t, r)
        });
      }
      function Mx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ox(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Nx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qx(e, t) {
        return {
          _privacyMode: t,
          revisionId: e.revisionId,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
          executionMode: e.executionMode
        };
      }
      function Ox(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tx.MN({
          revisionId: e.revisionId,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          executionMode: e.executionMode
        });
      }
      function Dx(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Nx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tx.Z({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ux(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Px(e.args, t) : void 0,
          result: void 0 !== e.result ? Jx(e.result, t) : void 0
        };
      }
      function Fx(e, t, r) {
        return new Tx.Pk({
          args: void 0 !== e.args ? Ax(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Bx(e.result, t, r) : void 0
        });
      }
      var $x = r(337);
      function Lx(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          toolCallId: e.toolCallId
        };
      }
      function jx(e, t, r) {
        return new $x.sA({
          url: e.url,
          toolCallId: e.toolCallId
        });
      }
      function Gx(e, t) {
        return {
          _privacyMode: t,
          result: zx(e.result, t)
        };
      }
      function zx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Kx(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Yx(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Qx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Hx(e, t, r) {
        return new $x.wA({
          result: Wx(e.result, t, r)
        });
      }
      function Wx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Vx(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Zx(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Xx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kx(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          markdown: (0, n.cZ)(e.markdown, n.po.CODE, "markdown", t),
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0
        };
      }
      function Vx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $x.Cp({
          url: e.url,
          markdown: e.markdown.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0
        });
      }
      function Yx(e, t) {
        return {
          _privacyMode: t,
          url: e.url,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Zx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $x.vS({
          url: e.url,
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Qx(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Xx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $x.hO({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function eE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Lx(e.args, t) : void 0,
          result: void 0 !== e.result ? Gx(e.result, t) : void 0
        };
      }
      function tE(e, t, r) {
        return new $x.fd({
          args: void 0 !== e.args ? jx(e.args) : void 0,
          result: void 0 !== e.result ? Hx(e.result, t, r) : void 0
        });
      }
      function rE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Lx(e.args, t) : void 0,
          skipApproval: e.skipApproval,
          smartModeApproval: void 0 !== e.smartModeApproval ? d(e.smartModeApproval, t) : void 0
        };
      }
      function nE(e, t, r) {
        return new $x.Un({
          args: void 0 !== e.args ? jx(e.args) : void 0,
          skipApproval: e.skipApproval,
          smartModeApproval: void 0 !== e.smartModeApproval ? p(e.smartModeApproval, t, r) : void 0
        });
      }
      function sE(e, t) {
        return {
          _privacyMode: t,
          result: oE(e.result, t)
        };
      }
      function oE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: cE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: uE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iE(e, t, r) {
        return new $x.fS({
          result: aE(e.result, t, r)
        });
      }
      function aE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: lE(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: dE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cE(e, t) {
        return {
          _privacyMode: t
        };
      }
      function lE(e, t, r) {
        return new $x.Hs({});
      }
      function uE(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function dE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $x.m$({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var pE = r(32325);
      function mE(e, t) {
        return {
          _privacyMode: t,
          searchTerm: (0, n.cZ)(e.searchTerm, n.po.CODE, "search_term", t),
          toolCallId: e.toolCallId
        };
      }
      function hE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pE.G6({
          searchTerm: e.searchTerm.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function fE(e, t) {
        return {
          _privacyMode: t,
          result: gE(e.result, t)
        };
      }
      function gE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: vE(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: bE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: kE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yE(e, t, r) {
        return new pE.gT({
          result: wE(e.result, t, r)
        });
      }
      function wE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _E(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: SE(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: IE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vE(e, t) {
        return {
          _privacyMode: t,
          references: e.references.map(e => function (e, t) {
            return {
              _privacyMode: t,
              title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
              url: e.url,
              chunk: (0, n.cZ)(e.chunk, n.po.CODE, "chunk", t)
            };
          }(e, t))
        };
      }
      function _E(e, t, r) {
        return new pE.Yb({
          references: e.references.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new pE.U8({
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
      function bE(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function SE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pE.xE({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function kE(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function IE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pE.P_({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function xE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mE(e.args, t) : void 0,
          result: void 0 !== e.result ? fE(e.result, t) : void 0
        };
      }
      function EE(e, t, r) {
        return new pE.pn({
          args: void 0 !== e.args ? hE(e.args, t, r) : void 0,
          result: void 0 !== e.result ? yE(e.result, t, r) : void 0
        });
      }
      function CE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mE(e.args, t) : void 0
        };
      }
      function TE(e, t, r) {
        return new pE.KL({
          args: void 0 !== e.args ? hE(e.args, t, r) : void 0
        });
      }
      function PE(e, t) {
        return {
          _privacyMode: t,
          result: AE(e.result, t)
        };
      }
      function AE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: BE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: qE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function JE(e, t, r) {
        return new pE.lI({
          result: RE(e.result, t, r)
        });
      }
      function RE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: ME(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: OE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BE(e, t) {
        return {
          _privacyMode: t
        };
      }
      function ME(e, t, r) {
        return new pE.XJ({});
      }
      function qE(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function OE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pE.yc({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var DE = r(44498);
      function NE(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          toolCallId: e.toolCallId,
          parsingResult: void 0 !== e.parsingResult ? wk(e.parsingResult, t) : void 0,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Xl(e.sandboxPolicy, t) : void 0,
          enableWriteShellStdinTool: e.enableWriteShellStdinTool,
          description: void 0 !== e.description ? (0, n.cZ)(e.description, n.po.CODE, "description", t) : void 0,
          classifierResult: void 0 !== e.classifierResult ? bk(e.classifierResult, t) : void 0,
          outputNotification: void 0 !== e.outputNotification ? kk(e.outputNotification, t) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? d(e.smartModeApproval, t) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? Pk(e.hookApprovalRequirement, t) : void 0,
          skipApproval: e.skipApproval,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => (0, n.cZ)(e, n.po.CODE, "admin_command_denylist", t)),
          requestId: e.requestId,
          suppressStdinLogging: e.suppressStdinLogging,
          secretScopeId: e.secretScopeId
        };
      }
      function UE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new DE.$P({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId,
          parsingResult: void 0 !== e.parsingResult ? vk(e.parsingResult, t, r) : void 0,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? eu(e.sandboxPolicy, t, r) : void 0,
          enableWriteShellStdinTool: e.enableWriteShellStdinTool,
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          classifierResult: void 0 !== e.classifierResult ? Sk(e.classifierResult, t, r) : void 0,
          outputNotification: void 0 !== e.outputNotification ? Ik(e.outputNotification, t, r) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? p(e.smartModeApproval, t, r) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? Ak(e.hookApprovalRequirement, t, r) : void 0,
          skipApproval: e.skipApproval,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          requestId: e.requestId,
          suppressStdinLogging: e.suppressStdinLogging,
          secretScopeId: e.secretScopeId
        });
      }
      function FE(e, t) {
        return {
          _privacyMode: t,
          result: $E(e.result, t)
        };
      }
      function $E(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: GE(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: HE(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: hI(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: gI(e.value, t)
            };
          case "sandboxUnsupported":
            return {
              case: "sandboxUnsupported",
              value: rI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function LE(e, t, r) {
        return new DE.Lt({
          result: jE(e.result, t, r)
        });
      }
      function jE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: zE(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: WE(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fI(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: yI(e.value, t, r)
            };
          case "sandboxUnsupported":
            return {
              case: "sandboxUnsupported",
              value: nI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GE(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          pid: e.pid
        };
      }
      function zE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new DE.Po({
          shellId: e.shellId,
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pid: e.pid
        });
      }
      function HE(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function WE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new DE.Of({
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
      function KE(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          chars: (0, n.cZ)(e.chars, n.po.CODE, "chars", t)
        };
      }
      function VE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new DE.LL({
          shellId: e.shellId,
          chars: e.chars.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function YE(e, t) {
        return {
          _privacyMode: t,
          result: ZE(e.result, t)
        };
      }
      function ZE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: eC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: rC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QE(e, t, r) {
        return new DE.nt({
          result: XE(e.result, t, r)
        });
      }
      function XE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: tC(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: nC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function eC(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          terminalFileLengthBeforeInputWritten: e.terminalFileLengthBeforeInputWritten
        };
      }
      function tC(e, t, r) {
        return new DE.tR({
          shellId: e.shellId,
          terminalFileLengthBeforeInputWritten: e.terminalFileLengthBeforeInputWritten
        });
      }
      function rC(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function nC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new DE.Gv({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var sC = r(69495);
      function oC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? KE(e.args, t) : void 0,
          result: void 0 !== e.result ? YE(e.result, t) : void 0
        };
      }
      function iC(e, t, r) {
        return new sC.k({
          args: void 0 !== e.args ? VE(e.args, t, r) : void 0,
          result: void 0 !== e.result ? QE(e.result, t, r) : void 0
        });
      }
      var aC = r(63583);
      function cC(e, t) {
        return {
          _privacyMode: t,
          query: (0, n.cZ)(e.query, n.po.CODE, "query", t),
          fromDate: e.fromDate,
          toDate: e.toDate,
          allowedXHandles: e.allowedXHandles.map(e => (0, n.cZ)(e, n.po.CODE, "allowed_x_handles", t)),
          excludedXHandles: e.excludedXHandles.map(e => (0, n.cZ)(e, n.po.CODE, "excluded_x_handles", t))
        };
      }
      function lC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new aC._d({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fromDate: e.fromDate,
          toDate: e.toDate,
          allowedXHandles: e.allowedXHandles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          excludedXHandles: e.excludedXHandles.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function uC(e, t) {
        return {
          _privacyMode: t,
          result: dC(e.result, t)
        };
      }
      function dC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: gC(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: wC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pC(e, t, r) {
        return new aC.q3({
          result: mC(e.result, t, r)
        });
      }
      function mC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fC(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: yC(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: vC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hC(e, t) {
        return {
          _privacyMode: t,
          answer: (0, n.cZ)(e.answer, n.po.CODE, "answer", t),
          citations: e.citations.map(e => function (e, t) {
            return {
              _privacyMode: t,
              url: e.url,
              title: (0, n.cZ)(e.title, n.po.CODE, "title", t)
            };
          }(e, t))
        };
      }
      function fC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new aC.gu({
          answer: e.answer.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          citations: e.citations.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new aC.W1({
              url: e.url,
              title: e.title.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function gC(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function yC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new aC.zI({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wC(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function vC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new aC.JI({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _C(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? cC(e.args, t) : void 0,
          result: void 0 !== e.result ? uC(e.result, t) : void 0
        };
      }
      function bC(e, t, r) {
        return new aC.Vi({
          args: void 0 !== e.args ? lC(e.args, t, r) : void 0,
          result: void 0 !== e.result ? pC(e.result, t, r) : void 0
        });
      }
      var SC = r(69584);
      function kC(e, t) {
        return {
          _privacyMode: t,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
          subagentType: void 0 !== e.subagentType ? Dw(e.subagentType, t) : void 0,
          model: e.model,
          resume: e.resume,
          agentId: e.agentId,
          attachments: e.attachments.map(e => (0, n.cZ)(e, n.po.PATH, "attachments", t)),
          mode: e.mode,
          respondingToMessageIds: e.respondingToMessageIds,
          environment: e.environment,
          machine: void 0 !== e.machine ? xC(e.machine, t) : void 0
        };
      }