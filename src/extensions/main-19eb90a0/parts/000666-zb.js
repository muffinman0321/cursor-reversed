function zb(e, t) {
        return {
          _privacyMode: t,
          diff: void 0 !== e.diff ? Wb(e.diff, t) : void 0,
          submoduleDiffs: e.submoduleDiffs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              relativePath: (0, n.cZ)(e.relativePath, n.po.PATH, "relative_path", t),
              diff: void 0 !== e.diff ? Wb(e.diff, t) : void 0,
              errored: e.errored
            };
          }(e, t)),
          patchId: e.patchId,
          headSha: e.headSha,
          hasUncommittedChanges: e.hasUncommittedChanges
        };
      }
      function Hb(e, t, r) {
        return new Fb.df({
          diff: void 0 !== e.diff ? Kb(e.diff, t, r) : void 0,
          submoduleDiffs: e.submoduleDiffs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Fb.Bm({
              relativePath: e.relativePath.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              diff: void 0 !== e.diff ? Kb(e.diff, t, r) : void 0,
              errored: e.errored
            });
          }(e, t, r)),
          patchId: e.patchId,
          headSha: e.headSha,
          hasUncommittedChanges: e.hasUncommittedChanges
        });
      }
      function Wb(e, t) {
        return {
          _privacyMode: t,
          diffs: e.diffs.map(e => function (e, t) {
            return {
              _privacyMode: t,
              added: e.added,
              removed: e.removed,
              from: e.from,
              to: e.to,
              chunks: e.chunks.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
                  lines: e.lines.map(e => (0, n.cZ)(e, n.po.CODE, "lines", t)),
                  oldStart: e.oldStart,
                  oldLines: e.oldLines,
                  newStart: e.newStart,
                  newLines: e.newLines
                };
              }(e, t)),
              beforeFileContents: void 0 !== e.beforeFileContents ? (0, n.cZ)(e.beforeFileContents, n.po.CODE, "before_file_contents", t) : void 0,
              afterFileContents: void 0 !== e.afterFileContents ? (0, n.cZ)(e.afterFileContents, n.po.CODE, "after_file_contents", t) : void 0,
              isGenerated: e.isGenerated,
              oldMode: e.oldMode,
              newMode: e.newMode
            };
          }(e, t)),
          diffType: e.diffType,
          fileContentsOmitted: e.fileContentsOmitted
        };
      }
      function Kb(e, t, r) {
        return new Fb.o$({
          diffs: e.diffs.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Fb.QP({
              added: e.added,
              removed: e.removed,
              from: e.from,
              to: e.to,
              chunks: e.chunks.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new Fb.Ei({
                  content: e.content.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
                  }),
                  lines: e.lines.map(e => e.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
                  })),
                  oldStart: e.oldStart,
                  oldLines: e.oldLines,
                  newStart: e.newStart,
                  newLines: e.newLines
                });
              }(e, t, r)),
              beforeFileContents: e.beforeFileContents?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              afterFileContents: e.afterFileContents?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              isGenerated: e.isGenerated,
              oldMode: e.oldMode,
              newMode: e.newMode
            });
          }(e, t, r)),
          diffType: e.diffType,
          fileContentsOmitted: e.fileContentsOmitted
        });
      }
      function Vb(e, t) {
        return {
          _privacyMode: t,
          startPosition: void 0 !== e.startPosition ? $b(e.startPosition, t) : void 0,
          endPosition: void 0 !== e.endPosition ? $b(e.endPosition, t) : void 0
        };
      }
      function Yb(e, t, r) {
        return new Fb.Uf({
          startPosition: void 0 !== e.startPosition ? Lb(e.startPosition) : void 0,
          endPosition: void 0 !== e.endPosition ? Lb(e.endPosition) : void 0
        });
      }
      function Zb(e, t) {
        return {
          _privacyMode: t,
          relativeWorkspacePath: (0, n.cZ)(e.relativeWorkspacePath, n.po.PATH, "relative_workspace_path", t),
          fileContents: void 0 !== e.fileContents ? (0, n.cZ)(e.fileContents, n.po.CODE, "file_contents", t) : void 0,
          fileContentsLength: e.fileContentsLength,
          range: void 0 !== e.range ? Vb(e.range, t) : void 0,
          contents: (0, n.cZ)(e.contents, n.po.CODE, "contents", t),
          signatures: void 0 !== e.signatures ? Xb(e.signatures, t) : void 0,
          overrideContents: void 0 !== e.overrideContents ? (0, n.cZ)(e.overrideContents, n.po.CODE, "override_contents", t) : void 0,
          originalContents: void 0 !== e.originalContents ? (0, n.cZ)(e.originalContents, n.po.CODE, "original_contents", t) : void 0,
          detailedLines: e.detailedLines.map(e => function (e, t) {
            return {
              _privacyMode: t,
              text: (0, n.cZ)(e.text, n.po.CODE, "text", t),
              lineNumber: e.lineNumber,
              isSignature: e.isSignature
            };
          }(e, t)),
          fileGitContext: void 0 !== e.fileGitContext ? tS(e.fileGitContext, t) : void 0
        };
      }
      function Qb(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Fb.NG({
          relativeWorkspacePath: e.relativeWorkspacePath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileContents: e.fileContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          fileContentsLength: e.fileContentsLength,
          range: void 0 !== e.range ? Yb(e.range) : void 0,
          contents: e.contents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          signatures: void 0 !== e.signatures ? eS(e.signatures, t, r) : void 0,
          overrideContents: e.overrideContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          originalContents: e.originalContents?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          detailedLines: e.detailedLines.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Fb.d7({
              text: e.text.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              lineNumber: e.lineNumber,
              isSignature: e.isSignature
            });
          }(e, t, r)),
          fileGitContext: void 0 !== e.fileGitContext ? rS(e.fileGitContext, t, r) : void 0
        });
      }
      function Xb(e, t) {
        return {
          _privacyMode: t,
          ranges: e.ranges.map(e => Vb(e, t))
        };
      }
      function eS(e, t, r) {
        return new Fb.VC({
          ranges: e.ranges.map(e => Yb(e))
        });
      }
      function tS(e, t) {
        return {
          _privacyMode: t,
          commits: e.commits.map(e => function (e, t) {
            return {
              _privacyMode: t,
              commit: e.commit,
              author: e.author,
              date: e.date,
              message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
            };
          }(e, t))
        };
      }
      function rS(e, t, r) {
        return new Fb.fL({
          commits: e.commits.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Fb.Yg({
              commit: e.commit,
              author: e.author,
              date: e.date,
              message: e.message.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function nS(e, t) {
        return {
          _privacyMode: t,
          codeBlock: void 0 !== e.codeBlock ? Zb(e.codeBlock, t) : void 0,
          score: e.score
        };
      }
      function sS(e, t, r) {
        return new Ub.PT({
          codeBlock: void 0 !== e.codeBlock ? Qb(e.codeBlock, t, r) : void 0,
          score: e.score
        });
      }
      function oS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? aS(e.args, t) : void 0,
          result: void 0 !== e.result ? lS(e.result, t) : void 0
        };
      }
      function iS(e, t, r) {
        return new Nb.ks({
          args: void 0 !== e.args ? cS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? dS(e.result, t, r) : void 0
        });
      }
      function aS(e, t) {
        return {
          _privacyMode: t,
          query: (0, n.cZ)(e.query, n.po.CODE, "query", t),
          targetDirectories: e.targetDirectories.map(e => (0, n.cZ)(e, n.po.PATH, "target_directories", t)),
          explanation: (0, n.cZ)(e.explanation, n.po.CODE, "explanation", t)
        };
      }
      function cS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nb.X_({
          query: e.query.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          targetDirectories: e.targetDirectories.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          explanation: e.explanation.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lS(e, t) {
        return {
          _privacyMode: t,
          result: uS(e.result, t)
        };
      }
      function uS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: fS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dS(e, t, r) {
        return new Nb.h9({
          result: pS(e.result, t, r)
        });
      }
      function pS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: gS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mS(e, t) {
        return {
          _privacyMode: t,
          results: (0, n.cZ)(e.results, n.po.CODE, "results", t),
          codeResults: e.codeResults.map(e => nS(e, t))
        };
      }
      function hS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nb.nT({
          results: e.results.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          codeResults: e.codeResults.map(e => sS(e, t, r))
        });
      }
      function fS(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t)
        };
      }
      function gS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Nb.Kw({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var yS = r(7972);
      function wS(e, t) {
        return {
          _privacyMode: t,
          finalSummary: void 0 !== e.finalSummary ? (0, n.cZ)(e.finalSummary, n.po.CODE, "final_summary", t) : void 0
        };
      }
      function vS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yS.ev({
          finalSummary: e.finalSummary?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function _S(e, t) {
        return {
          _privacyMode: t,
          finalSummary: (0, n.cZ)(e.finalSummary, n.po.CODE, "final_summary", t)
        };
      }
      function bS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yS.s0({
          finalSummary: e.finalSummary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function SS(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function kS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yS.lX({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function IS(e, t) {
        return {
          _privacyMode: t,
          result: xS(e.result, t)
        };
      }
      function xS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: _S(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: SS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ES(e, t, r) {
        return new yS.sA({
          result: CS(e.result, t, r)
        });
      }
      function CS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: bS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: kS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? wS(e.args, t) : void 0,
          result: void 0 !== e.result ? IS(e.result, t) : void 0
        };
      }
      function PS(e, t, r) {
        return new yS.V2({
          args: void 0 !== e.args ? vS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ES(e.result, t, r) : void 0
        });
      }
      var AS = r(93520);
      function JS(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function RS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AS.bj({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function BS(e, t) {
        return {
          _privacyMode: t,
          url: (0, n.cZ)(e.url, n.po.PATH, "url", t),
          alt: void 0 !== e.alt ? (0, n.cZ)(e.alt, n.po.CODE, "alt", t) : void 0
        };
      }
      function MS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AS.Z9({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          alt: e.alt?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function qS(e, t) {
        return {
          _privacyMode: t,
          replyTo: e.replyTo,
          message: OS(e.message, t)
        };
      }
      function OS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: JS(e.value, t)
            };
          case "attachment":
            return {
              case: "attachment",
              value: BS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DS(e, t, r) {
        return new AS.Xg({
          replyTo: e.replyTo,
          message: NS(e.message, t, r)
        });
      }
      function NS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: RS(e.value, t, r)
            };
          case "attachment":
            return {
              case: "attachment",
              value: MS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function US(e, t) {
        return {
          _privacyMode: t,
          timestamp: e.timestamp,
          messageId: e.messageId
        };
      }
      function FS(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function $S(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AS._M({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function LS(e, t) {
        return {
          _privacyMode: t,
          result: jS(e.result, t)
        };
      }
      function jS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: US(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: FS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function GS(e, t, r) {
        return new AS.HU({
          result: zS(e.result, t, r)
        });
      }
      function zS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (n = e.value, new AS.P7({
                timestamp: n.timestamp,
                messageId: n.messageId
              }))
            };
          case "error":
            return {
              case: "error",
              value: $S(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function HS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? qS(e.args, t) : void 0,
          result: void 0 !== e.result ? LS(e.result, t) : void 0
        };
      }
      function WS(e, t, r) {
        return new AS.wl({
          args: void 0 !== e.args ? DS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? GS(e.result, t, r) : void 0
        });
      }
      var KS = r(12522);
      function VS(e, t) {
        return {
          _privacyMode: t,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function YS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new KS.qI({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ZS(e, t) {
        return {
          _privacyMode: t
        };
      }
      function QS(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function XS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new KS.zB({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ek(e, t) {
        return {
          _privacyMode: t,
          result: tk(e.result, t)
        };
      }
      function tk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ZS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: QS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rk(e, t, r) {
        return new KS.Gg({
          result: nk(e.result, t, r)
        });
      }
      function nk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new KS.__({}))
            };
          case "error":
            return {
              case: "error",
              value: XS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sk(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? VS(e.args, t) : void 0,
          result: void 0 !== e.result ? ek(e.result, t) : void 0
        };
      }
      function ok(e, t, r) {
        return new KS.fC({
          args: void 0 !== e.args ? YS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? rk(e.result, t, r) : void 0
        });
      }
      var ik = r(37735);
      function ak(e, t) {
        return {
          _privacyMode: t,
          installCommand: (0, n.cZ)(e.installCommand, n.po.CODE, "install_command", t),
          startCommand: (0, n.cZ)(e.startCommand, n.po.CODE, "start_command", t),
          dockerfileContents: (0, n.cZ)(e.dockerfileContents, n.po.CODE, "dockerfile_contents", t)
        };
      }
      function ck(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ik.BI({
          installCommand: e.installCommand.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          startCommand: e.startCommand.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          dockerfileContents: e.dockerfileContents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lk(e, t) {
        return {
          _privacyMode: t,
          result: uk(e.result, t)
        };
      }
      function uk(e, t) {
        return e && void 0 !== e.case && "success" === e.case ? {
          case: "success",
          value: mk(e.value, t)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function dk(e, t, r) {
        return new ik.r$({
          result: pk(e.result, t, r)
        });
      }
      function pk(e, t, r) {
        return e && void 0 !== e.case && "success" === e.case ? {
          case: "success",
          value: hk(e.value, t, r)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function mk(e, t) {
        return {
          _privacyMode: t
        };
      }
      function hk(e, t, r) {
        return new ik.JH({});
      }
      function fk(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ak(e.args, t) : void 0,
          result: void 0 !== e.result ? lk(e.result, t) : void 0
        };
      }
      function gk(e, t, r) {
        return new ik.MU({
          args: void 0 !== e.args ? ck(e.args, t, r) : void 0,
          result: void 0 !== e.result ? dk(e.result, t, r) : void 0
        });
      }
      var yk = r(62671);
      function wk(e, t) {
        return {
          _privacyMode: t,
          parsingFailed: e.parsingFailed,
          executableCommands: e.executableCommands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: (0, n.cZ)(e.name, n.po.CODE, "name", t),
              args: e.args.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  type: e.type,
                  value: (0, n.cZ)(e.value, n.po.CODE, "value", t)
                };
              }(e, t)),
              fullText: (0, n.cZ)(e.fullText, n.po.CODE, "full_text", t)
            };
          }(e, t)),
          hasRedirects: e.hasRedirects,
          hasCommandSubstitution: e.hasCommandSubstitution,
          allRedirectsAreDevNull: e.allRedirectsAreDevNull,
          redirects: e.redirects.map(e => function (e, t) {
            return {
              _privacyMode: t,
              operator: e.operator,
              destinationFds: e.destinationFds,
              targetNodeType: e.targetNodeType,
              targetText: void 0 !== e.targetText ? (0, n.cZ)(e.targetText, n.po.PATH, "target_text", t) : void 0
            };
          }(e, t))
        };
      }
      function vk(e, t, r) {
        return new yk.HO({
          parsingFailed: e.parsingFailed,
          executableCommands: e.executableCommands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new yk.Pv({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              args: e.args.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new yk.r6({
                  type: e.type,
                  value: e.value.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
                  })
                });
              }(e, t, r)),
              fullText: e.fullText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r)),
          hasRedirects: e.hasRedirects,
          hasCommandSubstitution: e.hasCommandSubstitution,
          allRedirectsAreDevNull: e.allRedirectsAreDevNull,
          redirects: e.redirects.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new yk.mW({
              operator: e.operator,
              destinationFds: e.destinationFds,
              targetNodeType: e.targetNodeType,
              targetText: e.targetText?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function _k(e, t) {
        return {
          parsingFailed: !1,
          executableCommands: [],
          hasRedirects: !1,
          hasCommandSubstitution: !1,
          allRedirectsAreDevNull: void 0,
          redirects: [],
          ...t,
          _privacyMode: e
        };
      }
      function bk(e, t) {
        return {
          _privacyMode: t,
          commands: e.commands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: (0, n.cZ)(e.name, n.po.CODE, "name", t),
              arguments: e.arguments.map(e => (0, n.cZ)(e, n.po.CODE, "arguments", t)),
              suggestedAllowlistEntry: void 0 !== e.suggestedAllowlistEntry ? (0, n.cZ)(e.suggestedAllowlistEntry, n.po.CODE, "suggested_allowlist_entry", t) : void 0,
              subcommandTokens: e.subcommandTokens.map(e => (0, n.cZ)(e, n.po.CODE, "subcommand_tokens", t))
            };
          }(e, t)),
          suggestedSandboxMode: e.suggestedSandboxMode,
          classificationFailed: e.classificationFailed
        };
      }
      function Sk(e, t, r) {
        return new yk.E4({
          commands: e.commands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new yk.nD({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              arguments: e.arguments.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })),
              suggestedAllowlistEntry: e.suggestedAllowlistEntry?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              subcommandTokens: e.subcommandTokens.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }))
            });
          }(e, t, r)),
          suggestedSandboxMode: e.suggestedSandboxMode,
          classificationFailed: e.classificationFailed
        });
      }
      function kk(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.CODE, "pattern", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t),
          debounce: e.debounce,
          notificationLimit: e.notificationLimit
        };
      }
      function Ik(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.$F({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          debounce: e.debounce,
          notificationLimit: e.notificationLimit
        });
      }
      function xk(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId
        };
      }
      function Ek(e, t, r) {
        return new yk.Hu({
          toolCallId: e.toolCallId
        });
      }
      function Ck(e, t) {
        return {
          _privacyMode: t,
          status: e.status,
          shellResult: void 0 !== e.shellResult ? Mk(e.shellResult, t) : void 0
        };
      }
      function Tk(e, t, r) {
        return new yk.jK({
          status: e.status,
          shellResult: void 0 !== e.shellResult ? Ok(e.shellResult, t, r) : void 0
        });
      }
      function Pk(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          reason: void 0 !== e.reason ? (0, n.cZ)(e.reason, n.po.CODE, "reason", t) : void 0
        };
      }
      function Ak(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.In({
          kind: e.kind,
          reason: e.reason?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Jk(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          timeout: e.timeout,
          toolCallId: e.toolCallId,
          simpleCommands: e.simpleCommands.map(e => (0, n.cZ)(e, n.po.CODE, "simple_commands", t)),
          hasInputRedirect: e.hasInputRedirect,
          hasOutputRedirect: e.hasOutputRedirect,
          parsingResult: void 0 !== e.parsingResult ? wk(e.parsingResult, t) : void 0,
          requestedSandboxPolicy: void 0 !== e.requestedSandboxPolicy ? Xl(e.requestedSandboxPolicy, t) : void 0,
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          isBackground: e.isBackground,
          skipApproval: e.skipApproval,
          timeoutBehavior: e.timeoutBehavior,
          hardTimeout: e.hardTimeout,
          description: e.description,
          classifierResult: void 0 !== e.classifierResult ? bk(e.classifierResult, t) : void 0,
          closeStdin: e.closeStdin,
          outputNotification: void 0 !== e.outputNotification ? kk(e.outputNotification, t) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? d(e.smartModeApproval, t) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? Pk(e.hookApprovalRequirement, t) : void 0,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => (0, n.cZ)(e, n.po.CODE, "admin_command_denylist", t)),
          requestId: e.requestId,
          secretScopeId: e.secretScopeId
        };
      }