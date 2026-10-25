function oh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new th.nU({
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
      function ih(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: bt(e.outputFilePath, Ye.PATH, "output_file_path", t),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: void 0 !== e.regexMatch ? bt(e.regexMatch, Ye.CODE, "regex_match", t) : void 0,
          wakeReason: e.wakeReason
        };
      }
      function ah(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new th.Hr({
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
      function ch(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function lh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new th.vH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function uh(e, t) {
        return {
          _privacyMode: t,
          awaitResult: dh(e.awaitResult, t)
        };
      }
      function dh(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: sh(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: ih(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ph(e, t, r) {
        return new th.uo({
          awaitResult: mh(e.awaitResult, t, r)
        });
      }
      function mh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: oh(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: ah(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hh(e, t) {
        return {
          _privacyMode: t,
          result: fh(e.result, t)
        };
      }
      function fh(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: sh(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: ih(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ch(e.value, t)
            };
          case "success":
            return {
              case: "success",
              value: uh(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gh(e, t, r) {
        return new th.mK({
          result: yh(e.result, t, r)
        });
      }
      function yh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: oh(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: ah(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: lh(e.value, t, r)
            };
          case "success":
            return {
              case: "success",
              value: ph(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wh(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? rh(e.args, t) : void 0,
          result: void 0 !== e.result ? hh(e.result, t) : void 0
        };
      }
      function vh(e, t, r) {
        return new th.$0({
          args: void 0 !== e.args ? nh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? gh(e.result, t, r) : void 0
        });
      }
      var _h = r(99348);
      function bh(e, t) {
        return {
          _privacyMode: t,
          filePath: bt(e.filePath, Ye.PATH, "file_path", t),
          startLine: e.startLine,
          endLine: e.endLine
        };
      }
      function Sh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _h.zT({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          startLine: e.startLine,
          endLine: e.endLine
        });
      }
      function kh(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function xh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _h.Pq({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Eh(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t)
        };
      }
      function Ih(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _h.yF({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Th(e, t) {
        return {
          _privacyMode: t,
          result: Ch(e.result, t)
        };
      }
      function Ch(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kh(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Eh(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ph(e, t, r) {
        return new _h.L5({
          result: Ah(e.result, t, r)
        });
      }
      function Ah(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xh(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Ih(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Rh(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? bh(e.args, t) : void 0,
          result: void 0 !== e.result ? Th(e.result, t) : void 0
        };
      }
      function Mh(e, t, r) {
        return new _h.EI({
          args: void 0 !== e.args ? Sh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Ph(e.result, t, r) : void 0
        });
      }
      var Jh = r(828);
      function Oh(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          character: e.character
        };
      }
      function Bh(e, t, r) {
        return new Jh.Yn({
          line: e.line,
          character: e.character
        });
      }
      function Dh(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? Oh(e.start, t) : void 0,
          end: void 0 !== e.end ? Oh(e.end, t) : void 0
        };
      }
      function qh(e, t, r) {
        return new Jh.YH({
          start: void 0 !== e.start ? Bh(e.start) : void 0,
          end: void 0 !== e.end ? Bh(e.end) : void 0
        });
      }
      function Nh(e, t) {
        return {
          _privacyMode: t,
          contents: bt(e.contents, Ye.CODE, "contents", t),
          canvasId: e.canvasId,
          title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0
        };
      }
      function Fh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Jh.$F({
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
      function Uh(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
          url: bt(e.url, Ye.PATH, "url", t)
        };
      }
      function Lh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Jh.p7({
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
      function $h(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason,
          diagnostics: e.diagnostics.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: bt(e.message, Ye.CODE, "message", t),
              code: e.code,
              severity: e.severity,
              range: void 0 !== e.range ? Dh(e.range, t) : void 0
            };
          }(e, t)),
          detail: void 0 !== e.detail ? bt(e.detail, Ye.CODE, "detail", t) : void 0
        };
      }
      function jh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Jh.M0({
          reason: e.reason,
          diagnostics: e.diagnostics.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Jh.hR({
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              code: e.code,
              severity: e.severity,
              range: void 0 !== e.range ? qh(e.range) : void 0
            });
          }(e, t, r)),
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Gh(e, t) {
        return {
          _privacyMode: t,
          result: zh(e.result, t)
        };
      }
      function zh(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Uh(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: $h(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wh(e, t, r) {
        return new Jh.d({
          result: Hh(e.result, t, r)
        });
      }
      function Hh(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Lh(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: jh(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kh(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Nh(e.args, t) : void 0,
          result: void 0 !== e.result ? Gh(e.result, t) : void 0
        };
      }
      function Vh(e, t, r) {
        return new Jh.Kn({
          args: void 0 !== e.args ? Fh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Wh(e.result, t, r) : void 0
        });
      }
      function Yh(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          url: void 0 !== e.url ? bt(e.url, Ye.PATH, "url", t) : void 0
        };
      }
      function Qh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Jh.Kc({
          canvasId: e.canvasId,
          url: e.url?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Xh(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? bt(e.title, Ye.CODE, "title", t) : void 0,
          url: bt(e.url, Ye.PATH, "url", t),
          source: bt(e.source, Ye.CODE, "source", t)
        };
      }
      function Zh(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Jh.y_({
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
      function ef(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason,
          detail: void 0 !== e.detail ? bt(e.detail, Ye.CODE, "detail", t) : void 0
        };
      }
      function tf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Jh.tk({
          reason: e.reason,
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rf(e, t) {
        return {
          _privacyMode: t,
          result: nf(e.result, t)
        };
      }
      function nf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Xh(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: ef(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sf(e, t, r) {
        return new Jh.a4({
          result: of(e.result, t, r)
        });
      }
      function of(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Zh(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: tf(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function af(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Yh(e.args, t) : void 0,
          result: void 0 !== e.result ? rf(e.result, t) : void 0
        };
      }
      function cf(e, t, r) {
        return new Jh.LM({
          args: void 0 !== e.args ? Qh(e.args, t, r) : void 0,
          result: void 0 !== e.result ? sf(e.result, t, r) : void 0
        });
      }
      var lf = r(39129);
      function uf(e, t) {
        return {
          _privacyMode: t,
          currentStep: void 0 !== e.currentStep ? bt(e.currentStep, Ye.CODE, "current_step", t) : void 0,
          finalSummary: void 0 !== e.finalSummary ? bt(e.finalSummary, Ye.CODE, "final_summary", t) : void 0,
          completedSubtitle: void 0 !== e.completedSubtitle ? bt(e.completedSubtitle, Ye.CODE, "completed_subtitle", t) : void 0
        };
      }
      function df(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lf.kM({
          currentStep: e.currentStep?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          completedSubtitle: e.completedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function pf(e, t) {
        return {
          _privacyMode: t,
          currentStep: bt(e.currentStep, Ye.CODE, "current_step", t),
          messageIndex: e.messageIndex
        };
      }
      function mf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lf.Y_({
          currentStep: e.currentStep.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          messageIndex: e.messageIndex
        });
      }
      function hf(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function ff(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lf.H6({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function gf(e, t) {
        return {
          _privacyMode: t,
          result: yf(e.result, t)
        };
      }
      function yf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pf(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: hf(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wf(e, t, r) {
        return new lf.CH({
          result: vf(e.result, t, r)
        });
      }
      function vf(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mf(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ff(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _f(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? uf(e.args, t) : void 0,
          result: void 0 !== e.result ? gf(e.result, t) : void 0
        };
      }
      function bf(e, t, r) {
        return new lf.fd({
          args: void 0 !== e.args ? df(e.args, t, r) : void 0,
          result: void 0 !== e.result ? wf(e.result, t, r) : void 0
        });
      }
      var Sf = r(43643);
      function kf(e, t) {
        return {
          _privacyMode: t,
          x: e.x,
          y: e.y
        };
      }
      function xf(e, t, r) {
        return new Sf.xp({
          x: e.x,
          y: e.y
        });
      }
      function Ef(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          actions: e.actions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              action: Pf(e.action, t)
            };
          }(e, t)),
          description: void 0 !== e.description ? bt(e.description, Ye.CODE, "description", t) : void 0,
          bindUnmappedCharacters: e.bindUnmappedCharacters,
          desktopLeaseActorId: e.desktopLeaseActorId,
          screenshotSettleMs: e.screenshotSettleMs,
          nativeX11Driver: void 0 !== e.nativeX11Driver ? Tf(e.nativeX11Driver, t) : void 0
        };
      }
      function If(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Sf.K5({
          toolCallId: e.toolCallId,
          actions: e.actions.map(e => function (e, t, r) {
            return new Sf.ho({
              action: Af(e.action, t, r)
            });
          }(e, t, r)),
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          bindUnmappedCharacters: e.bindUnmappedCharacters,
          desktopLeaseActorId: e.desktopLeaseActorId,
          screenshotSettleMs: e.screenshotSettleMs,
          nativeX11Driver: void 0 !== e.nativeX11Driver ? Cf(e.nativeX11Driver, t, r) : void 0
        });
      }
      function Tf(e, t) {
        return {
          _privacyMode: t,
          typingDelayMs: e.typingDelayMs,
          allowFallback: e.allowFallback
        };
      }
      function Cf(e, t, r) {
        return new Sf.AA({
          typingDelayMs: e.typingDelayMs,
          allowFallback: e.allowFallback
        });
      }
      function Pf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "mouseMove":
            return {
              case: "mouseMove",
              value: Rf(e.value, t)
            };
          case "click":
            return {
              case: "click",
              value: Jf(e.value, t)
            };
          case "mouseDown":
            return {
              case: "mouseDown",
              value: Bf(e.value, t)
            };
          case "mouseUp":
            return {
              case: "mouseUp",
              value: qf(e.value, t)
            };
          case "drag":
            return {
              case: "drag",
              value: Ff(e.value, t)
            };
          case "scroll":
            return {
              case: "scroll",
              value: Lf(e.value, t)
            };
          case "type":
            return {
              case: "type",
              value: jf(e.value, t)
            };
          case "key":
            return {
              case: "key",
              value: zf(e.value, t)
            };
          case "wait":
            return {
              case: "wait",
              value: Hf(e.value, t)
            };
          case "screenshot":
            return {
              case: "screenshot",
              value: Vf(e.value, t)
            };
          case "cursorPosition":
            return {
              case: "cursorPosition",
              value: Qf(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Af(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "mouseMove":
            return {
              case: "mouseMove",
              value: Mf(e.value, t, r)
            };
          case "click":
            return {
              case: "click",
              value: Of(e.value, t, r)
            };
          case "mouseDown":
            return {
              case: "mouseDown",
              value: Df(e.value, t, r)
            };
          case "mouseUp":
            return {
              case: "mouseUp",
              value: Nf(e.value, t, r)
            };
          case "drag":
            return {
              case: "drag",
              value: Uf(e.value, t, r)
            };
          case "scroll":
            return {
              case: "scroll",
              value: $f(e.value, t, r)
            };
          case "type":
            return {
              case: "type",
              value: Gf(e.value, t, r)
            };
          case "key":
            return {
              case: "key",
              value: Wf(e.value, t, r)
            };
          case "wait":
            return {
              case: "wait",
              value: Kf(e.value, t, r)
            };
          case "screenshot":
            return {
              case: "screenshot",
              value: Yf(e.value, t, r)
            };
          case "cursorPosition":
            return {
              case: "cursorPosition",
              value: Xf(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Rf(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? kf(e.coordinate, t) : void 0
        };
      }
      function Mf(e, t, r) {
        return new Sf.Dc({
          coordinate: void 0 !== e.coordinate ? xf(e.coordinate) : void 0
        });
      }
      function Jf(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? kf(e.coordinate, t) : void 0,
          button: e.button,
          count: e.count,
          modifierKeys: e.modifierKeys
        };
      }
      function Of(e, t, r) {
        return new Sf.vV({
          coordinate: void 0 !== e.coordinate ? xf(e.coordinate) : void 0,
          button: e.button,
          count: e.count,
          modifierKeys: e.modifierKeys
        });
      }
      function Bf(e, t) {
        return {
          _privacyMode: t,
          button: e.button
        };
      }
      function Df(e, t, r) {
        return new Sf._3({
          button: e.button
        });
      }
      function qf(e, t) {
        return {
          _privacyMode: t,
          button: e.button
        };
      }
      function Nf(e, t, r) {
        return new Sf.bG({
          button: e.button
        });
      }
      function Ff(e, t) {
        return {
          _privacyMode: t,
          path: e.path.map(e => kf(e, t)),
          button: e.button,
          modifierKeys: e.modifierKeys
        };
      }
      function Uf(e, t, r) {
        return new Sf.RC({
          path: e.path.map(e => xf(e)),
          button: e.button,
          modifierKeys: e.modifierKeys
        });
      }
      function Lf(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? kf(e.coordinate, t) : void 0,
          direction: e.direction,
          amount: e.amount,
          modifierKeys: e.modifierKeys
        };
      }
      function $f(e, t, r) {
        return new Sf.IC({
          coordinate: void 0 !== e.coordinate ? xf(e.coordinate) : void 0,
          direction: e.direction,
          amount: e.amount,
          modifierKeys: e.modifierKeys
        });
      }
      function jf(e, t) {
        return {
          _privacyMode: t,
          text: bt(e.text, Ye.CODE, "text", t)
        };
      }
      function Gf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Sf.hn({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function zf(e, t) {
        return {
          _privacyMode: t,
          key: e.key,
          holdDurationMs: e.holdDurationMs,
          stroke: e.stroke
        };
      }
      function Wf(e, t, r) {
        return new Sf.I8({
          key: e.key,
          holdDurationMs: e.holdDurationMs,
          stroke: e.stroke
        });
      }
      function Hf(e, t) {
        return {
          _privacyMode: t,
          durationMs: e.durationMs
        };
      }
      function Kf(e, t, r) {
        return new Sf.wm({
          durationMs: e.durationMs
        });
      }
      function Vf(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Yf(e, t, r) {
        return new Sf.HC({});
      }
      function Qf(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Xf(e, t, r) {
        return new Sf.oQ({});
      }
      function Zf(e, t) {
        return {
          _privacyMode: t,
          result: eg(e.result, t)
        };
      }
      function eg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ng(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: og(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tg(e, t, r) {
        return new Sf.ks({
          result: rg(e.result, t, r)
        });
      }
      function rg(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ig(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ng(e, t) {
        return {
          _privacyMode: t,
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          screenshot: void 0 !== e.screenshot ? bt(e.screenshot, Ye.CODE, "screenshot", t) : void 0,
          log: void 0 !== e.log ? bt(e.log, Ye.CODE, "log", t) : void 0,
          screenshotPath: void 0 !== e.screenshotPath ? bt(e.screenshotPath, Ye.PATH, "screenshot_path", t) : void 0,
          cursorPosition: void 0 !== e.cursorPosition ? kf(e.cursorPosition, t) : void 0,
          settleMs: e.settleMs,
          driver: e.driver
        };
      }
      function sg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Sf.Wd({
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          screenshot: e.screenshot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          log: e.log?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          screenshotPath: e.screenshotPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          cursorPosition: void 0 !== e.cursorPosition ? xf(e.cursorPosition) : void 0,
          settleMs: e.settleMs,
          driver: e.driver
        });
      }
      function og(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t),
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          log: void 0 !== e.log ? bt(e.log, Ye.CODE, "log", t) : void 0,
          screenshot: void 0 !== e.screenshot ? bt(e.screenshot, Ye.CODE, "screenshot", t) : void 0,
          screenshotPath: void 0 !== e.screenshotPath ? bt(e.screenshotPath, Ye.PATH, "screenshot_path", t) : void 0,
          driver: e.driver
        };
      }
      function ig(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Sf.Jb({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          log: e.log?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          screenshot: e.screenshot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          screenshotPath: e.screenshotPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          driver: e.driver
        });
      }
      function ag(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ef(e.args, t) : void 0,
          result: void 0 !== e.result ? Zf(e.result, t) : void 0
        };
      }
      function cg(e, t, r) {
        return new Sf.t8({
          args: void 0 !== e.args ? If(e.args, t, r) : void 0,
          result: void 0 !== e.result ? tg(e.result, t, r) : void 0
        });
      }
      function lg(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          reconnect: e.reconnect,
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          instanceHost: e.instanceHost,
          target: ug(e.target, t)
        };
      }
      function ug(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "github":
            return {
              case: "github",
              value: vg(e.value, t)
            };
          case "gitlab":
            return {
              case: "gitlab",
              value: mg(e.value, t)
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: fg(e.value, t)
            };
          case "azureDevops":
            return {
              case: "azureDevops",
              value: yg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }