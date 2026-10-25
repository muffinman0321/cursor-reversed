function $g(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Fg.nU({
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: e.outputFilePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: e.regexMatch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          exitCode: e.exitCode,
          wakeReason: e.wakeReason
        });
      }
      function qg(e, t) {
        return {
          _privacyMode: t,
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: br(e.outputFilePath, Vt.PATH, "output_file_path", t),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: void 0 !== e.regexMatch ? br(e.regexMatch, Vt.CODE, "regex_match", t) : void 0,
          wakeReason: e.wakeReason
        };
      }
      function jg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Fg.Hr({
          taskId: e.taskId,
          runtimeMs: e.runtimeMs,
          outputFilePath: e.outputFilePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLength: e.outputLength,
          regexRequested: e.regexRequested,
          regexMatch: e.regexMatch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          wakeReason: e.wakeReason
        });
      }
      function Jg(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function zg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Fg.vH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Hg(e, t) {
        return {
          _privacyMode: t,
          awaitResult: Wg(e.awaitResult, t)
        };
      }
      function Wg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: Bg(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: qg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Gg(e, t, r) {
        return new Fg.uo({
          awaitResult: Yg(e.awaitResult, t, r)
        });
      }
      function Yg(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: $g(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: jg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Vg(e, t) {
        return {
          _privacyMode: t,
          result: Kg(e.result, t)
        };
      }
      function Kg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: Bg(e.value, t)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: qg(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Jg(e.value, t)
            };
          case "success":
            return {
              case: "success",
              value: Hg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Zg(e, t, r) {
        return new Fg.mK({
          result: Xg(e.result, t, r)
        });
      }
      function Xg(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "complete":
            return {
              case: "complete",
              value: $g(e.value, t, r)
            };
          case "stillRunning":
            return {
              case: "stillRunning",
              value: jg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: zg(e.value, t, r)
            };
          case "success":
            return {
              case: "success",
              value: Gg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Qg(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Lg(e.args, t) : void 0,
          result: void 0 !== e.result ? Vg(e.result, t) : void 0
        };
      }
      function ey(e, t, r) {
        return new Fg.$0({
          args: void 0 !== e.args ? Ug(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Zg(e.result, t, r) : void 0
        });
      }
      var ty = r(99348);
      function ry(e, t) {
        return {
          _privacyMode: t,
          filePath: br(e.filePath, Vt.PATH, "file_path", t),
          startLine: e.startLine,
          endLine: e.endLine
        };
      }
      function ny(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ty.zT({
          filePath: e.filePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          startLine: e.startLine,
          endLine: e.endLine
        });
      }
      function oy(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function sy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ty.Pq({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function iy(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t)
        };
      }
      function ay(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ty.yF({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ly(e, t) {
        return {
          _privacyMode: t,
          result: cy(e.result, t)
        };
      }
      function cy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: oy(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: iy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uy(e, t, r) {
        return new ty.L5({
          result: dy(e.result, t, r)
        });
      }
      function dy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: sy(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ay(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function py(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ry(e.args, t) : void 0,
          result: void 0 !== e.result ? ly(e.result, t) : void 0
        };
      }
      function hy(e, t, r) {
        return new ty.EI({
          args: void 0 !== e.args ? ny(e.args, t, r) : void 0,
          result: void 0 !== e.result ? uy(e.result, t, r) : void 0
        });
      }
      var my = r(828);
      function fy(e, t) {
        return {
          _privacyMode: t,
          line: e.line,
          character: e.character
        };
      }
      function gy(e, t, r) {
        return new my.Yn({
          line: e.line,
          character: e.character
        });
      }
      function yy(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? fy(e.start, t) : void 0,
          end: void 0 !== e.end ? fy(e.end, t) : void 0
        };
      }
      function vy(e, t, r) {
        return new my.YH({
          start: void 0 !== e.start ? gy(e.start) : void 0,
          end: void 0 !== e.end ? gy(e.end) : void 0
        });
      }
      function wy(e, t) {
        return {
          _privacyMode: t,
          contents: br(e.contents, Vt.CODE, "contents", t),
          canvasId: e.canvasId,
          title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0
        };
      }
      function by(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new my.$F({
          contents: e.contents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function _y(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
          url: br(e.url, Vt.PATH, "url", t)
        };
      }
      function Sy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new my.p7({
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function xy(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason,
          diagnostics: e.diagnostics.map(e => function (e, t) {
            return {
              _privacyMode: t,
              message: br(e.message, Vt.CODE, "message", t),
              code: e.code,
              severity: e.severity,
              range: void 0 !== e.range ? yy(e.range, t) : void 0
            };
          }(e, t)),
          detail: void 0 !== e.detail ? br(e.detail, Vt.CODE, "detail", t) : void 0
        };
      }
      function ky(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new my.M0({
          reason: e.reason,
          diagnostics: e.diagnostics.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new my.hR({
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              code: e.code,
              severity: e.severity,
              range: void 0 !== e.range ? vy(e.range) : void 0
            });
          }(e, t, r)),
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ty(e, t) {
        return {
          _privacyMode: t,
          result: Ey(e.result, t)
        };
      }
      function Ey(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _y(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: xy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Cy(e, t, r) {
        return new my.d({
          result: Iy(e.result, t, r)
        });
      }
      function Iy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Sy(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: ky(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ay(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? wy(e.args, t) : void 0,
          result: void 0 !== e.result ? Ty(e.result, t) : void 0
        };
      }
      function Py(e, t, r) {
        return new my.Kn({
          args: void 0 !== e.args ? by(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Cy(e.result, t, r) : void 0
        });
      }
      function My(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          url: void 0 !== e.url ? br(e.url, Vt.PATH, "url", t) : void 0
        };
      }
      function Ry(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new my.Kc({
          canvasId: e.canvasId,
          url: e.url?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Oy(e, t) {
        return {
          _privacyMode: t,
          canvasId: e.canvasId,
          title: void 0 !== e.title ? br(e.title, Vt.CODE, "title", t) : void 0,
          url: br(e.url, Vt.PATH, "url", t),
          source: br(e.source, Vt.CODE, "source", t)
        };
      }
      function Dy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new my.y_({
          canvasId: e.canvasId,
          title: e.title?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          source: e.source.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ny(e, t) {
        return {
          _privacyMode: t,
          reason: e.reason,
          detail: void 0 !== e.detail ? br(e.detail, Vt.CODE, "detail", t) : void 0
        };
      }
      function Fy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new my.tk({
          reason: e.reason,
          detail: e.detail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ly(e, t) {
        return {
          _privacyMode: t,
          result: Uy(e.result, t)
        };
      }
      function Uy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Oy(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: Ny(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function By(e, t, r) {
        return new my.a4({
          result: $y(e.result, t, r)
        });
      }
      function $y(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Dy(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: Fy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qy(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? My(e.args, t) : void 0,
          result: void 0 !== e.result ? Ly(e.result, t) : void 0
        };
      }
      function jy(e, t, r) {
        return new my.LM({
          args: void 0 !== e.args ? Ry(e.args, t, r) : void 0,
          result: void 0 !== e.result ? By(e.result, t, r) : void 0
        });
      }
      var Jy = r(39129);
      function zy(e, t) {
        return {
          _privacyMode: t,
          currentStep: void 0 !== e.currentStep ? br(e.currentStep, Vt.CODE, "current_step", t) : void 0,
          finalSummary: void 0 !== e.finalSummary ? br(e.finalSummary, Vt.CODE, "final_summary", t) : void 0,
          completedSubtitle: void 0 !== e.completedSubtitle ? br(e.completedSubtitle, Vt.CODE, "completed_subtitle", t) : void 0
        };
      }
      function Hy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Jy.kM({
          currentStep: e.currentStep?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          completedSubtitle: e.completedSubtitle?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Wy(e, t) {
        return {
          _privacyMode: t,
          currentStep: br(e.currentStep, Vt.CODE, "current_step", t),
          messageIndex: e.messageIndex
        };
      }
      function Gy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Jy.Y_({
          currentStep: e.currentStep.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          messageIndex: e.messageIndex
        });
      }
      function Yy(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function Vy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new Jy.H6({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function Ky(e, t) {
        return {
          _privacyMode: t,
          result: Zy(e.result, t)
        };
      }
      function Zy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Wy(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Yy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Xy(e, t, r) {
        return new Jy.CH({
          result: Qy(e.result, t, r)
        });
      }
      function Qy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Gy(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Vy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ev(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? zy(e.args, t) : void 0,
          result: void 0 !== e.result ? Ky(e.result, t) : void 0
        };
      }
      function tv(e, t, r) {
        return new Jy.fd({
          args: void 0 !== e.args ? Hy(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Xy(e.result, t, r) : void 0
        });
      }
      function rv(e, t) {
        return {
          _privacyMode: t,
          x: e.x,
          y: e.y
        };
      }
      function nv(e, t, r) {
        return new J.xp({
          x: e.x,
          y: e.y
        });
      }
      function ov(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          actions: e.actions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              action: lv(e.action, t)
            };
          }(e, t)),
          description: void 0 !== e.description ? br(e.description, Vt.CODE, "description", t) : void 0,
          bindUnmappedCharacters: e.bindUnmappedCharacters,
          desktopLeaseActorId: e.desktopLeaseActorId,
          screenshotSettleMs: e.screenshotSettleMs,
          nativeX11Driver: void 0 !== e.nativeX11Driver ? iv(e.nativeX11Driver, t) : void 0
        };
      }
      function sv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new J.K5({
          toolCallId: e.toolCallId,
          actions: e.actions.map(e => function (e, t, r) {
            return new J.ho({
              action: cv(e.action, t, r)
            });
          }(e, t, r)),
          description: e.description?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          bindUnmappedCharacters: e.bindUnmappedCharacters,
          desktopLeaseActorId: e.desktopLeaseActorId,
          screenshotSettleMs: e.screenshotSettleMs,
          nativeX11Driver: void 0 !== e.nativeX11Driver ? av(e.nativeX11Driver, t, r) : void 0
        });
      }
      function iv(e, t) {
        return {
          _privacyMode: t,
          typingDelayMs: e.typingDelayMs,
          allowFallback: e.allowFallback
        };
      }
      function av(e, t, r) {
        return new J.AA({
          typingDelayMs: e.typingDelayMs,
          allowFallback: e.allowFallback
        });
      }
      function lv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "mouseMove":
            return {
              case: "mouseMove",
              value: uv(e.value, t)
            };
          case "click":
            return {
              case: "click",
              value: pv(e.value, t)
            };
          case "mouseDown":
            return {
              case: "mouseDown",
              value: mv(e.value, t)
            };
          case "mouseUp":
            return {
              case: "mouseUp",
              value: gv(e.value, t)
            };
          case "drag":
            return {
              case: "drag",
              value: vv(e.value, t)
            };
          case "scroll":
            return {
              case: "scroll",
              value: bv(e.value, t)
            };
          case "type":
            return {
              case: "type",
              value: Sv(e.value, t)
            };
          case "key":
            return {
              case: "key",
              value: kv(e.value, t)
            };
          case "wait":
            return {
              case: "wait",
              value: Ev(e.value, t)
            };
          case "screenshot":
            return {
              case: "screenshot",
              value: Iv(e.value, t)
            };
          case "cursorPosition":
            return {
              case: "cursorPosition",
              value: Pv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "mouseMove":
            return {
              case: "mouseMove",
              value: dv(e.value, t, r)
            };
          case "click":
            return {
              case: "click",
              value: hv(e.value, t, r)
            };
          case "mouseDown":
            return {
              case: "mouseDown",
              value: fv(e.value, t, r)
            };
          case "mouseUp":
            return {
              case: "mouseUp",
              value: yv(e.value, t, r)
            };
          case "drag":
            return {
              case: "drag",
              value: wv(e.value, t, r)
            };
          case "scroll":
            return {
              case: "scroll",
              value: _v(e.value, t, r)
            };
          case "type":
            return {
              case: "type",
              value: xv(e.value, t, r)
            };
          case "key":
            return {
              case: "key",
              value: Tv(e.value, t, r)
            };
          case "wait":
            return {
              case: "wait",
              value: Cv(e.value, t, r)
            };
          case "screenshot":
            return {
              case: "screenshot",
              value: Av(e.value, t, r)
            };
          case "cursorPosition":
            return {
              case: "cursorPosition",
              value: Mv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uv(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? rv(e.coordinate, t) : void 0
        };
      }
      function dv(e, t, r) {
        return new J.Dc({
          coordinate: void 0 !== e.coordinate ? nv(e.coordinate) : void 0
        });
      }
      function pv(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? rv(e.coordinate, t) : void 0,
          button: e.button,
          count: e.count,
          modifierKeys: e.modifierKeys
        };
      }
      function hv(e, t, r) {
        return new J.vV({
          coordinate: void 0 !== e.coordinate ? nv(e.coordinate) : void 0,
          button: e.button,
          count: e.count,
          modifierKeys: e.modifierKeys
        });
      }
      function mv(e, t) {
        return {
          _privacyMode: t,
          button: e.button
        };
      }
      function fv(e, t, r) {
        return new J._3({
          button: e.button
        });
      }
      function gv(e, t) {
        return {
          _privacyMode: t,
          button: e.button
        };
      }
      function yv(e, t, r) {
        return new J.bG({
          button: e.button
        });
      }
      function vv(e, t) {
        return {
          _privacyMode: t,
          path: e.path.map(e => rv(e, t)),
          button: e.button,
          modifierKeys: e.modifierKeys
        };
      }
      function wv(e, t, r) {
        return new J.RC({
          path: e.path.map(e => nv(e)),
          button: e.button,
          modifierKeys: e.modifierKeys
        });
      }
      function bv(e, t) {
        return {
          _privacyMode: t,
          coordinate: void 0 !== e.coordinate ? rv(e.coordinate, t) : void 0,
          direction: e.direction,
          amount: e.amount,
          modifierKeys: e.modifierKeys
        };
      }
      function _v(e, t, r) {
        return new J.IC({
          coordinate: void 0 !== e.coordinate ? nv(e.coordinate) : void 0,
          direction: e.direction,
          amount: e.amount,
          modifierKeys: e.modifierKeys
        });
      }
      function Sv(e, t) {
        return {
          _privacyMode: t,
          text: br(e.text, Vt.CODE, "text", t)
        };
      }
      function xv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new J.hn({
          text: e.text.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function kv(e, t) {
        return {
          _privacyMode: t,
          key: e.key,
          holdDurationMs: e.holdDurationMs,
          stroke: e.stroke
        };
      }
      function Tv(e, t, r) {
        return new J.I8({
          key: e.key,
          holdDurationMs: e.holdDurationMs,
          stroke: e.stroke
        });
      }
      function Ev(e, t) {
        return {
          _privacyMode: t,
          durationMs: e.durationMs
        };
      }
      function Cv(e, t, r) {
        return new J.wm({
          durationMs: e.durationMs
        });
      }
      function Iv(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Av(e, t, r) {
        return new J.HC({});
      }
      function Pv(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Mv(e, t, r) {
        return new J.oQ({});
      }
      function Rv(e, t) {
        return {
          _privacyMode: t,
          result: Ov(e.result, t)
        };
      }
      function Ov(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Fv(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Uv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Dv(e, t, r) {
        return new J.ks({
          result: Nv(e.result, t, r)
        });
      }
      function Nv(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Lv(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Bv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Fv(e, t) {
        return {
          _privacyMode: t,
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          screenshot: void 0 !== e.screenshot ? br(e.screenshot, Vt.CODE, "screenshot", t) : void 0,
          log: void 0 !== e.log ? br(e.log, Vt.CODE, "log", t) : void 0,
          screenshotPath: void 0 !== e.screenshotPath ? br(e.screenshotPath, Vt.PATH, "screenshot_path", t) : void 0,
          cursorPosition: void 0 !== e.cursorPosition ? rv(e.cursorPosition, t) : void 0,
          settleMs: e.settleMs,
          driver: e.driver
        };
      }
      function Lv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new J.Wd({
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          screenshot: e.screenshot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          log: e.log?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          screenshotPath: e.screenshotPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          cursorPosition: void 0 !== e.cursorPosition ? nv(e.cursorPosition) : void 0,
          settleMs: e.settleMs,
          driver: e.driver
        });
      }
      function Uv(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t),
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          log: void 0 !== e.log ? br(e.log, Vt.CODE, "log", t) : void 0,
          screenshot: void 0 !== e.screenshot ? br(e.screenshot, Vt.CODE, "screenshot", t) : void 0,
          screenshotPath: void 0 !== e.screenshotPath ? br(e.screenshotPath, Vt.PATH, "screenshot_path", t) : void 0,
          driver: e.driver
        };
      }
      function Bv(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new J.Jb({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          actionCount: e.actionCount,
          durationMs: e.durationMs,
          log: e.log?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          screenshot: e.screenshot?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          screenshotPath: e.screenshotPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          driver: e.driver
        });
      }
      function $v(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ov(e.args, t) : void 0,
          result: void 0 !== e.result ? Rv(e.result, t) : void 0
        };
      }
      function qv(e, t, r) {
        return new J.t8({
          args: void 0 !== e.args ? sv(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Dv(e.result, t, r) : void 0
        });
      }
      function jv(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          reconnect: e.reconnect,
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          instanceHost: e.instanceHost,
          target: Jv(e.target, t)
        };
      }
      function Jv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "github":
            return {
              case: "github",
              value: Xv(e.value, t)
            };
          case "gitlab":
            return {
              case: "gitlab",
              value: Wv(e.value, t)
            };
          case "bitbucket":
            return {
              case: "bitbucket",
              value: Yv(e.value, t)
            };
          case "azureDevops":
            return {
              case: "azureDevops",
              value: Kv(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }