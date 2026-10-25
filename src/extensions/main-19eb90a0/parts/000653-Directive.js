"use strict";

      r.d(t, {
        PMe: () => W,
        jU_: () => X,
        rlg: () => re,
        ItD: () => ne,
        CoO: () => G,
        Uwx: () => OA,
        y2v: () => UA,
        zcK: () => KA,
        k78: () => Bk,
        Xc5: () => _k,
        UHN: () => CA,
        z9K: () => Kk,
        HUJ: () => Zk,
        HPD: () => zk,
        os_: () => Lk,
        N7j: () => uT,
        zcw: () => yP,
        pHZ: () => H,
        Jtz: () => Z,
        gDy: () => MT,
        WHw: () => zT,
        xUl: () => PA,
        eqd: () => cJ,
        A5s: () => CT,
        MM7: () => qA,
        gnL: () => NA,
        DO4: () => WA,
        qhh: () => bD,
        DwO: () => dD,
        AA_: () => yD,
        XU9: () => BA,
        RA0: () => _R,
        ig9: () => IR,
        Au: () => uR,
        sTQ: () => $T,
        Wbm: () => GD,
        zqs: () => Nu,
        qQx: () => td,
        hB4: () => JA,
        $uu: () => $A,
        ROD: () => Gv,
        z8A: () => vb,
        wfQ: () => Rk,
        On2: () => IA,
        c3T: () => EA,
        iQl: () => sJ,
        EvW: () => OT,
        oaR: () => Uo,
        tTx: () => cT,
        Pj2: () => hA,
        p46: () => PT,
        qek: () => TA,
        bvF: () => aJ,
        F0p: () => xT,
        LHk: () => MA,
        DjL: () => DA,
        KHu: () => iD,
        f1_: () => vD,
        eJ8: () => lD,
        nJ0: () => fD,
        uS3: () => wR,
        jE$: () => SR,
        btc: () => cR,
        NuS: () => HD,
        xch: () => LD,
        g95: () => GA,
        O5R: () => FA,
        fYR: () => kA,
        x36: () => xA,
        KJ$: () => sI,
        TnL: () => nJ,
        dFU: () => No,
        sO1: () => iT,
        S$T: () => mA
      });
      var n = r(24725),
        s = r(64500);
      function o(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? a(e.start, t) : void 0,
          end: void 0 !== e.end ? a(e.end, t) : void 0
        };
      }
      function i(e, t, r) {
        return new s.Q6({
          start: void 0 !== e.start ? c(e.start, t, r) : void 0,
          end: void 0 !== e.end ? c(e.end, t, r) : void 0
        });
      }
      function a(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          column: e.column
        };
      }
      function c(e, t, r) {
        return new s.yX({
          line: e.line,
          column: e.column
        });
      }
      function l(e, t) {
        return {
          _privacyMode: t,
          filePath: (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t),
          sizeBytes: e.sizeBytes,
          lineCount: e.lineCount
        };
      }
      function u(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new s.pV({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          sizeBytes: e.sizeBytes,
          lineCount: e.lineCount
        });
      }
      function d(e, t) {
        return {
          _privacyMode: t,
          requestId: e.requestId,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function p(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new s.UC({
          requestId: e.requestId,
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var m = r(75178);
      function h(e, t) {
        return {
          _privacyMode: t,
          filePaths: e.filePaths.map(e => (0, n.cZ)(e, n.po.PATH, "file_paths", t)),
          startLine: e.startLine,
          endLine: e.endLine,
          commitHashes: e.commitHashes,
          outputMode: e.outputMode,
          maxCommits: e.maxCommits,
          includeLineRanges: e.includeLineRanges
        };
      }
      function f(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new m.Fw({
          filePaths: e.filePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          startLine: e.startLine,
          endLine: e.endLine,
          commitHashes: e.commitHashes,
          outputMode: e.outputMode,
          maxCommits: e.maxCommits,
          includeLineRanges: e.includeLineRanges
        });
      }
      function g(e, t) {
        return {
          _privacyMode: t,
          result: y(e.result, t)
        };
      }
      function y(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: S(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function w(e, t, r) {
        return new m.Zc({
          result: v(e.result, t, r)
        });
      }
      function v(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: b(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: k(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _(e, t) {
        return {
          _privacyMode: t,
          attributionText: (0, n.cZ)(e.attributionText, n.po.CODE, "attribution_text", t),
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0
        };
      }
      function b(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new m.v({
          attributionText: e.attributionText.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0
        });
      }
      function S(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function k(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new m.qL({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function I(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? h(e.args, t) : void 0,
          result: void 0 !== e.result ? g(e.result, t) : void 0
        };
      }
      function x(e, t, r) {
        return new m.ex({
          args: void 0 !== e.args ? f(e.args, t, r) : void 0,
          result: void 0 !== e.result ? w(e.result, t, r) : void 0
        });
      }
      var E = r(85814);
      function C(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? P(e.args, t) : void 0,
          result: void 0 !== e.result ? J(e.result, t) : void 0
        };
      }
      function T(e, t, r) {
        return new E.JU({
          args: void 0 !== e.args ? A(e.args, t, r) : void 0,
          result: void 0 !== e.result ? B(e.result, t, r) : void 0
        });
      }
      function P(e, t) {
        return {
          _privacyMode: t,
          agentId: e.agentId
        };
      }
      function A(e, t, r) {
        return new E.W1({
          agentId: e.agentId
        });
      }
      function J(e, t) {
        return {
          _privacyMode: t,
          result: R(e.result, t)
        };
      }
      function R(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: q(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: U(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function B(e, t, r) {
        return new E.y$({
          result: M(e.result, t, r)
        });
      }
      function M(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: O(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: F(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function q(e, t) {
        return {
          _privacyMode: t,
          appliedChanges: e.appliedChanges.map(e => D(e, t))
        };
      }
      function O(e, t, r) {
        return new E.ud({
          appliedChanges: e.appliedChanges.map(e => N(e, t, r))
        });
      }
      function D(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          changeType: e.changeType,
          beforeContent: void 0 !== e.beforeContent ? (0, n.cZ)(e.beforeContent, n.po.CODE, "before_content", t) : void 0,
          afterContent: void 0 !== e.afterContent ? (0, n.cZ)(e.afterContent, n.po.CODE, "after_content", t) : void 0,
          error: void 0 !== e.error ? (0, n.cZ)(e.error, n.po.CODE, "error", t) : void 0,
          messageForModel: void 0 !== e.messageForModel ? (0, n.cZ)(e.messageForModel, n.po.CODE, "message_for_model", t) : void 0
        };
      }
      function N(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new E.H4({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          changeType: e.changeType,
          beforeContent: e.beforeContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          afterContent: e.afterContent?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageForModel: e.messageForModel?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function U(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          appliedChanges: e.appliedChanges.map(e => D(e, t))
        };
      }
      function F(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new E.rQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          appliedChanges: e.appliedChanges.map(e => N(e, t, r))
        });
      }
      var $ = r(68892);
      function L(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? z(e.args, t) : void 0,
          result: void 0 !== e.result ? V(e.result, t) : void 0
        };
      }
      function j(e, t, r) {
        return new $.OU({
          args: void 0 !== e.args ? H(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Z(e.result, t, r) : void 0
        });
      }
      function G(e, t) {
        return {
          args: void 0,
          result: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function z(e, t) {
        return {
          _privacyMode: t,
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          questions: e.questions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              id: e.id,
              prompt: (0, n.cZ)(e.prompt, n.po.CODE, "prompt", t),
              options: e.options.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  id: e.id,
                  label: (0, n.cZ)(e.label, n.po.CODE, "label", t)
                };
              }(e, t)),
              allowMultiple: e.allowMultiple
            };
          }(e, t)),
          runAsync: e.runAsync,
          asyncOriginalToolCallId: e.asyncOriginalToolCallId
        };
      }
      function H(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $.ju({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          questions: e.questions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new $.WW({
              id: e.id,
              prompt: e.prompt.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              options: e.options.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new $.pq({
                  id: e.id,
                  label: e.label.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
                  })
                });
              }(e, t, r)),
              allowMultiple: e.allowMultiple
            });
          }(e, t, r)),
          runAsync: e.runAsync,
          asyncOriginalToolCallId: e.asyncOriginalToolCallId
        });
      }
      function W(e, t) {
        return {
          title: (0, n.cZ)("", n.po.CODE, "title", e),
          questions: [],
          runAsync: !1,
          asyncOriginalToolCallId: "",
          ...t,
          _privacyMode: e
        };
      }
      function K(e, t) {
        return {
          _privacyMode: t,
          interactionId: e.interactionId
        };
      }
      function V(e, t) {
        return {
          _privacyMode: t,
          result: Y(e.result, t)
        };
      }
      function Y(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ee(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: se(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ie(e.value, t)
            };
          case "async":
            return {
              case: "async",
              value: K(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Z(e, t, r) {
        return new $.tz({
          result: Q(e.result, t, r)
        });
      }
      function Q(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: te(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: oe(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: ae(e.value, t, r)
            };
          case "async":
            return {
              case: "async",
              value: (n = e.value, new $.yt({
                interactionId: n.interactionId
              }))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function X(e, t) {
        return {
          result: {
            case: void 0,
            value: void 0
          },
          ...t,
          _privacyMode: e
        };
      }
      function ee(e, t) {
        return {
          _privacyMode: t,
          answers: e.answers.map(e => function (e, t) {
            return {
              _privacyMode: t,
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: (0, n.cZ)(e.freeformText, n.po.CODE, "freeform_text", t)
            };
          }(e, t))
        };
      }
      function te(e, t, r) {
        return new $.dE({
          answers: e.answers.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new $.wh({
              questionId: e.questionId,
              selectedOptionIds: e.selectedOptionIds,
              freeformText: e.freeformText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function re(e, t) {
        return {
          answers: [],
          ...t,
          _privacyMode: e
        };
      }
      function ne(e, t) {
        return {
          questionId: "",
          selectedOptionIds: [],
          freeformText: (0, n.cZ)("", n.po.CODE, "freeform_text", e),
          ...t,
          _privacyMode: e
        };
      }
      function se(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t)
        };
      }
      function oe(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $.Ww({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ie(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function ae(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $.ox({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var ce = r(46326);
      function le(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          blockUntilMs: e.blockUntilMs,
          regex: void 0 !== e.regex ? (0, n.cZ)(e.regex, n.po.CODE, "regex", t) : void 0
        };
      }
      function ue(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ce.wj({
          taskId: e.taskId,
          blockUntilMs: e.blockUntilMs,
          regex: e.regex?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function de(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: (0, n.cZ)(e.outputFilePath, n.po.PATH, "output_file_path", t),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: void 0 !== e.regexMatch ? (0, n.cZ)(e.regexMatch, n.po.CODE, "regex_match", t) : void 0,
          exitCode: e.exitCode,
          wakeReason: e.wakeReason
        };
      }
      function pe(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ce.nU({
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: e.outputFilePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: e.regexMatch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          exitCode: e.exitCode,
          wakeReason: e.wakeReason
        });
      }
      function me(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: (0, n.cZ)(e.outputFilePath, n.po.PATH, "output_file_path", t),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: void 0 !== e.regexMatch ? (0, n.cZ)(e.regexMatch, n.po.CODE, "regex_match", t) : void 0,
          wakeReason: e.wakeReason
        };
      }
      function he(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ce.Hr({
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: e.outputFilePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: e.regexMatch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          wakeReason: e.wakeReason
        });
      }
      function fe(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function ge(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ce.vH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ye(e, t) {
        return {
          _privacyMode: t,
          awaitResult: we(e.awaitResult, t)
        };
      }
      function we(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: de(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: me(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ve(e, t, r) {
        return new ce.uo({
          awaitResult: _e(e.awaitResult, t, r)
        });
      }
      function _e(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: pe(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: he(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function be(e, t) {
        return {
          _privacyMode: t,
          result: Se(e.result, t)
        };
      }
      function Se(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: de(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: me(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: fe(e.value, t)
            };
          case "success":
            return {
              case: "success",
              value: ye(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ke(e, t, r) {
        return new ce.mK({
          result: Ie(e.result, t, r)
        });
      }
      function Ie(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: pe(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: he(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ge(e.value, t, r)
            };
          case "success":
            return {
              case: "success",
              value: ve(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function xe(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? le(e.args, t) : void 0,
          result: void 0 !== e.result ? be(e.result, t) : void 0
        };
      }
      function Ee(e, t, r) {
        return new ce.$0({
          args: void 0 !== e.args ? ue(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ke(e.result, t, r) : void 0
        });
      }
      var Ce = r(99348);
      function Te(e, t) {
        return {
          _privacyMode: t,
          filePath: (0, n.cZ)(e.filePath, n.po.PATH, "file_path", t),
          startLine: e.startLine,
          endLine: e.endLine
        };
      }
      function Pe(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ce.zT({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          startLine: e.startLine,
          endLine: e.endLine
        });
      }
      function Ae(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function Je(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ce.Pq({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Re(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t)
        };
      }
      function Be(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ce.yF({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Me(e, t) {
        return {
          _privacyMode: t,
          result: qe(e.result, t)
        };
      }
      function qe(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ae(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Re(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Oe(e, t, r) {
        return new Ce.L5({
          result: De(e.result, t, r)
        });
      }
      function De(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Je(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Be(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ne(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Te(e.args, t) : void 0,
          result: void 0 !== e.result ? Me(e.result, t) : void 0
        };
      }
      function Ue(e, t, r) {
        return new Ce.EI({
          args: void 0 !== e.args ? Pe(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Oe(e.result, t, r) : void 0
        });
      }
      var Fe = r(828);
      function $e(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          character: e.character
        };
      }
      function Le(e, t, r) {
        return new Fe.Yn({
          line: e.line,
          character: e.character
        });
      }
      function je(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? $e(e.start, t) : void 0,
          end: void 0 !== e.end ? $e(e.end, t) : void 0
        };
      }
      function Ge(e, t, r) {
        return new Fe.YH({
          start: void 0 !== e.start ? Le(e.start) : void 0,
          end: void 0 !== e.end ? Le(e.end) : void 0
        });
      }
      function ze(e, t) {
        return {
          _privacyMode: t,
          contents: (0, n.cZ)(e.contents, n.po.CODE, "contents", t),
          canvasId: e.canvasId,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0
        };
      }
      function He(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fe.$F({
          contents: e.contents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function We(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
          url: (0, n.cZ)(e.url, n.po.PATH, "url", t)
        };
      }
      function Ke(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fe.p7({
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ve(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason,
          diagnostics: e.diagnostics.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
              code: e.code,
              severity: e.severity,
              range: void 0 !== e.range ? je(e.range, t) : void 0
            };
          }(e, t)),
          detail: void 0 !== e.detail ? (0, n.cZ)(e.detail, n.po.CODE, "detail", t) : void 0
        };
      }
      function Ye(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fe.M0({
          reason: e.reason,
          diagnostics: e.diagnostics.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Fe.hR({
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              code: e.code,
              severity: e.severity,
              range: void 0 !== e.range ? Ge(e.range) : void 0
            });
          }(e, t, r)),
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ze(e, t) {
        return {
          _privacyMode: t,
          result: Qe(e.result, t)
        };
      }
      function Qe(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: We(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: Ve(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Xe(e, t, r) {
        return new Fe.d({
          result: et(e.result, t, r)
        });
      }
      function et(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ke(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: Ye(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tt(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ze(e.args, t) : void 0,
          result: void 0 !== e.result ? Ze(e.result, t) : void 0
        };
      }
      function rt(e, t, r) {
        return new Fe.Kn({
          args: void 0 !== e.args ? He(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Xe(e.result, t, r) : void 0
        });
      }
      function nt(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          url: void 0 !== e.url ? (0, n.cZ)(e.url, n.po.PATH, "url", t) : void 0
        };
      }
      function st(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fe.Kc({
          canvasId: e.canvasId,
          url: e.url?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ot(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? (0, n.cZ)(e.title, n.po.CODE, "title", t) : void 0,
          url: (0, n.cZ)(e.url, n.po.PATH, "url", t),
          source: (0, n.cZ)(e.source, n.po.CODE, "source", t)
        };
      }
      function it(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fe.y_({
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          source: e.source.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function at(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason,
          detail: void 0 !== e.detail ? (0, n.cZ)(e.detail, n.po.CODE, "detail", t) : void 0
        };
      }