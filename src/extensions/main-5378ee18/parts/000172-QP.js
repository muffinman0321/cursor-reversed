function QP(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? br(e.branchName, Vt.PATH, "branch_name", t) : void 0,
          body: br(e.body, Vt.CODE, "body", t),
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          inReplyTo: e.inReplyTo,
          path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0,
          line: e.line,
          startLine: e.startLine,
          side: e.side,
          replyToReference: e.replyToReference
        };
      }
      function eM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.ex({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          inReplyTo: e.inReplyTo,
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          line: e.line,
          startLine: e.startLine,
          side: e.side,
          replyToReference: e.replyToReference
        });
      }
      function tM(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? br(e.branchName, Vt.PATH, "branch_name", t) : void 0,
          commentId: e.commentId,
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          commentReference: e.commentReference
        };
      }
      function rM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.ix({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          commentId: e.commentId,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          commentReference: e.commentReference
        });
      }
      function nM(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? br(e.branchName, Vt.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0
        };
      }
      function oM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.DU({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function sM(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? br(e.branchName, Vt.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          status: e.status
        };
      }
      function iM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.Xt({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          status: e.status
        });
      }
      function aM(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? br(e.branchName, Vt.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? br(e.repoUrl, Vt.PATH, "repo_url", t) : void 0,
          mode: e.mode,
          method: e.method,
          expectedHeadSha: e.expectedHeadSha,
          expectedMemberHeadShas: new Map(Object.entries(e.expectedMemberHeadShas)),
          downstack: e.downstack
        };
      }
      function lM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.PE({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          mode: e.mode,
          method: e.method,
          expectedHeadSha: e.expectedHeadSha,
          expectedMemberHeadShas: Object.fromEntries(e.expectedMemberHeadShas.entries()),
          downstack: e.downstack
        });
      }
      function cM(e, t) {
        return {
          _privacyMode: t,
          result: uM(e.result, t)
        };
      }
      function uM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: fM(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: yM(e.value, t)
            };
          case "registered":
            return {
              case: "registered",
              value: wM(e.value, t)
            };
          case "needsConfirmation":
            return {
              case: "needsConfirmation",
              value: _M(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dM(e, t, r) {
        return new zP.HL({
          result: pM(e.result, t, r)
        });
      }
      function pM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: gM(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: vM(e.value, t, r)
            };
          case "registered":
            return {
              case: "registered",
              value: bM(e.value, t, r)
            };
          case "needsConfirmation":
            return {
              case: "needsConfirmation",
              value: SM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hM(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function mM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.N9({
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function fM(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function gM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.K$({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function yM(e, t) {
        return {
          _privacyMode: t,
          reason: br(e.reason, Vt.CODE, "reason", t)
        };
      }
      function vM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.sO({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function wM(e, t) {
        return {
          _privacyMode: t,
          message: br(e.message, Vt.CODE, "message", t),
          title: br(e.title, Vt.CODE, "title", t),
          body: br(e.body, Vt.CODE, "body", t),
          baseBranch: void 0 !== e.baseBranch ? br(e.baseBranch, Vt.PATH, "base_branch", t) : void 0,
          draft: e.draft,
          branchName: br(e.branchName, Vt.PATH, "branch_name", t)
        };
      }
      function bM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.Ur({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          draft: e.draft,
          branchName: e.branchName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function _M(e, t) {
        return {
          _privacyMode: t,
          message: br(e.message, Vt.CODE, "message", t),
          discoveredPrUrl: e.discoveredPrUrl,
          discoveredPrNumber: e.discoveredPrNumber,
          discoveredPrTitle: br(e.discoveredPrTitle, Vt.CODE, "discovered_pr_title", t),
          branchName: br(e.branchName, Vt.PATH, "branch_name", t)
        };
      }
      function SM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new zP.Kc({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          discoveredPrUrl: e.discoveredPrUrl,
          discoveredPrNumber: e.discoveredPrNumber,
          discoveredPrTitle: e.discoveredPrTitle.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          branchName: e.branchName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function xM(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? HP(e.args, t) : void 0,
          result: void 0 !== e.result ? cM(e.result, t) : void 0
        };
      }
      function kM(e, t, r) {
        return new zP.AU({
          args: void 0 !== e.args ? GP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? dM(e.result, t, r) : void 0
        });
      }
      function TM(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? HP(e.args, t) : void 0
        };
      }
      function EM(e, t, r) {
        return new zP.DY({
          args: void 0 !== e.args ? GP(e.args, t, r) : void 0
        });
      }
      var CM = r(43135);
      function IM(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? PM(e.args, t) : void 0,
          result: void 0 !== e.result ? RM(e.result, t) : void 0
        };
      }
      function AM(e, t, r) {
        return new CM.pP({
          args: void 0 !== e.args ? MM(e.args, t, r) : void 0,
          result: void 0 !== e.result ? DM(e.result, t, r) : void 0
        });
      }
      function PM(e, t) {
        return {
          _privacyMode: t,
          paths: e.paths.map(e => br(e, Vt.PATH, "paths", t))
        };
      }
      function MM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new CM.u7({
          paths: e.paths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      function RM(e, t) {
        return {
          _privacyMode: t,
          result: OM(e.result, t)
        };
      }
      function OM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: FM(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: $M(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DM(e, t, r) {
        return new CM.Qi({
          result: NM(e.result, t, r)
        });
      }
      function NM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: LM(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: qM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FM(e, t) {
        return {
          _privacyMode: t,
          fileDiagnostics: e.fileDiagnostics.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: br(e.path, Vt.PATH, "path", t),
              diagnostics: e.diagnostics.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  severity: e.severity,
                  range: void 0 !== e.range ? UM(e.range, t) : void 0,
                  message: br(e.message, Vt.CODE, "message", t),
                  source: e.source,
                  code: e.code,
                  isStale: e.isStale
                };
              }(e, t)),
              diagnosticsCount: e.diagnosticsCount
            };
          }(e, t)),
          totalFiles: e.totalFiles,
          totalDiagnostics: e.totalDiagnostics
        };
      }
      function LM(e, t, r) {
        return new CM.Yk({
          fileDiagnostics: e.fileDiagnostics.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new CM.PR({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              diagnostics: e.diagnostics.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  o = r?.enforcing;
                return new CM.RY({
                  severity: e.severity,
                  range: void 0 !== e.range ? BM(e.range, t, r) : void 0,
                  message: e.message.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: o
                  }),
                  source: e.source,
                  code: e.code,
                  isStale: e.isStale
                });
              }(e, t, r)),
              diagnosticsCount: e.diagnosticsCount
            });
          }(e, t, r)),
          totalFiles: e.totalFiles,
          totalDiagnostics: e.totalDiagnostics
        });
      }
      function UM(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? qf(e.start, t) : void 0,
          end: void 0 !== e.end ? qf(e.end, t) : void 0
        };
      }
      function BM(e, t, r) {
        return new CM.L6({
          start: void 0 !== e.start ? jf(e.start) : void 0,
          end: void 0 !== e.end ? jf(e.end) : void 0
        });
      }
      function $M(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t)
        };
      }
      function qM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new CM.Tm({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var jM = r(43955);
      function JM(e, t) {
        return {
          _privacyMode: t
        };
      }
      function zM(e, t) {
        return {
          _privacyMode: t,
          globs: e.globs.map(e => br(e, Vt.PATH, "globs", t))
        };
      }
      function HM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new jM.uT({
          globs: e.globs.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      function WM(e, t) {
        return {
          _privacyMode: t,
          description: br(e.description, Vt.CODE, "description", t)
        };
      }
      function GM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new jM.Xo({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function YM(e, t) {
        return {
          _privacyMode: t
        };
      }
      function VM(e, t) {
        return {
          _privacyMode: t,
          type: KM(e.type, t)
        };
      }
      function KM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "global":
            return {
              case: "global",
              value: JM(e.value, t)
            };
          case "fileGlobbed":
            return {
              case: "fileGlobbed",
              value: zM(e.value, t)
            };
          case "agentFetched":
            return {
              case: "agentFetched",
              value: WM(e.value, t)
            };
          case "manuallyAttached":
            return {
              case: "manuallyAttached",
              value: YM(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ZM(e, t, r) {
        return new jM.f5({
          type: XM(e.type, t, r)
        });
      }
      function XM(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "global":
            return {
              case: "global",
              value: (e.value, new jM.i9({}))
            };
          case "fileGlobbed":
            return {
              case: "fileGlobbed",
              value: HM(e.value, t, r)
            };
          case "agentFetched":
            return {
              case: "agentFetched",
              value: GM(e.value, t, r)
            };
          case "manuallyAttached":
            return {
              case: "manuallyAttached",
              value: (e.value, new jM._u({}))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function QM(e, t) {
        return {
          _privacyMode: t,
          fullPath: br(e.fullPath, Vt.PATH, "full_path", t),
          content: br(e.content, Vt.CODE, "content", t),
          type: void 0 !== e.type ? VM(e.type, t) : void 0,
          source: e.source,
          gitRemoteOrigin: void 0 !== e.gitRemoteOrigin ? br(e.gitRemoteOrigin, Vt.PATH, "git_remote_origin", t) : void 0,
          parseError: void 0 !== e.parseError ? br(e.parseError, Vt.CODE, "parse_error", t) : void 0,
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          scopedTo: e.scopedTo,
          frontmatter: br(e.frontmatter, Vt.CODE, "frontmatter", t),
          isRequired: e.isRequired,
          warnings: e.warnings.map(e => br(e, Vt.CODE, "warnings", t))
        };
      }
      function eR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new jM.DX({
          fullPath: e.fullPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          type: void 0 !== e.type ? ZM(e.type, t, r) : void 0,
          source: e.source,
          gitRemoteOrigin: e.gitRemoteOrigin?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          parseError: e.parseError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          scopedTo: e.scopedTo,
          frontmatter: e.frontmatter.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isRequired: e.isRequired,
          warnings: e.warnings.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      var tR = r(42506);
      function rR(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? oR(e.args, t) : void 0,
          result: void 0 !== e.result ? iR(e.result, t) : void 0
        };
      }
      function nR(e, t, r) {
        return new tR.D8({
          args: void 0 !== e.args ? sR(e.args, t, r) : void 0,
          result: void 0 !== e.result ? lR(e.result, t, r) : void 0
        });
      }
      function oR(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          offset: e.offset,
          limit: e.limit,
          includeLineNumbers: e.includeLineNumbers
        };
      }
      function sR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new tR.Qc({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          offset: e.offset,
          limit: e.limit,
          includeLineNumbers: e.includeLineNumbers
        });
      }
      function iR(e, t) {
        return {
          _privacyMode: t,
          result: aR(e.result, t)
        };
      }
      function aR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pR(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: gR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lR(e, t, r) {
        return new tR.uX({
          result: cR(e.result, t, r)
        });
      }
      function cR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mR(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: yR(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uR(e, t) {
        return {
          _privacyMode: t,
          startLine: e.startLine,
          endLine: e.endLine
        };
      }
      function dR(e, t, r) {
        return new tR.E8({
          startLine: e.startLine,
          endLine: e.endLine
        });
      }
      function pR(e, t) {
        return {
          _privacyMode: t,
          isEmpty: e.isEmpty,
          exceededLimit: e.exceededLimit,
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          path: br(e.path, Vt.PATH, "path", t),
          readRange: void 0 !== e.readRange ? uR(e.readRange, t) : void 0,
          includeLineNumbers: e.includeLineNumbers,
          relatedCursorRulePaths: e.relatedCursorRulePaths.map(e => br(e, Vt.PATH, "related_cursor_rule_paths", t)),
          relatedCursorRules: e.relatedCursorRules.map(e => QM(e, t)),
          output: hR(e.output, t)
        };
      }
      function hR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "content":
            return {
              case: "content",
              value: br(e.value, Vt.CODE, "content", t)
            };
          case "data":
            return {
              case: "data",
              value: _r(e.value, Vt.CODE, "data", t)
            };
          case "dataBlobId":
            return {
              case: "dataBlobId",
              value: e.value
            };
          case "contentBlobId":
            return {
              case: "contentBlobId",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new tR.A2({
          isEmpty: e.isEmpty,
          exceededLimit: e.exceededLimit,
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          readRange: void 0 !== e.readRange ? dR(e.readRange) : void 0,
          includeLineNumbers: e.includeLineNumbers,
          relatedCursorRulePaths: e.relatedCursorRulePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          relatedCursorRules: e.relatedCursorRules.map(e => eR(e, t, r)),
          output: fR(e.output, t, r)
        });
      }
      function fR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "content":
            return {
              case: "content",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "dataBlobId":
            return {
              case: "dataBlobId",
              value: e.value
            };
          case "contentBlobId":
            return {
              case: "contentBlobId",
              value: e.value
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gR(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t)
        };
      }
      function yR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new tR.vO({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var vR = r(36584);
      function wR(e, t) {
        return {
          _privacyMode: t,
          summary: br(e.summary, Vt.CODE, "summary", t),
          themes: e.themes.map(e => br(e, Vt.CODE, "themes", t)),
          recommendedAction: e.recommendedAction,
          recommendedActionEvidence: void 0 !== e.recommendedActionEvidence ? br(e.recommendedActionEvidence, Vt.CODE, "recommended_action_evidence", t) : void 0,
          checkKeys: e.checkKeys
        };
      }
      function bR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new vR.dF({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          themes: e.themes.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          recommendedAction: e.recommendedAction,
          recommendedActionEvidence: e.recommendedActionEvidence?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          checkKeys: e.checkKeys
        });
      }
      function _R(e, t) {
        return {
          _privacyMode: t,
          findings: e.findings.map(e => function (e, t) {
            return {
              _privacyMode: t,
              checkName: e.checkName,
              detailsUrl: void 0 !== e.detailsUrl ? br(e.detailsUrl, Vt.PATH, "details_url", t) : void 0,
              tldr: br(e.tldr, Vt.CODE, "tldr", t),
              rootCause: void 0 !== e.rootCause ? br(e.rootCause, Vt.CODE, "root_cause", t) : void 0,
              failingSignal: void 0 !== e.failingSignal ? br(e.failingSignal, Vt.CODE, "failing_signal", t) : void 0,
              suggestedNextStep: void 0 !== e.suggestedNextStep ? br(e.suggestedNextStep, Vt.CODE, "suggested_next_step", t) : void 0,
              diffRelation: e.diffRelation,
              diffRelationEvidence: void 0 !== e.diffRelationEvidence ? br(e.diffRelationEvidence, Vt.CODE, "diff_relation_evidence", t) : void 0,
              flakeAssessment: e.flakeAssessment,
              flakeEvidence: void 0 !== e.flakeEvidence ? br(e.flakeEvidence, Vt.CODE, "flake_evidence", t) : void 0,
              rerunAvailable: e.rerunAvailable,
              rerunEvidence: void 0 !== e.rerunEvidence ? br(e.rerunEvidence, Vt.CODE, "rerun_evidence", t) : void 0,
              recommendedAction: e.recommendedAction,
              recommendedActionEvidence: void 0 !== e.recommendedActionEvidence ? br(e.recommendedActionEvidence, Vt.CODE, "recommended_action_evidence", t) : void 0,
              confidence: e.confidence
            };
          }(e, t)),
          overall: void 0 !== e.overall ? wR(e.overall, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function SR(e, t, r) {
        return new vR.XR({
          findings: e.findings.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new vR.v4({
              checkName: e.checkName,
              detailsUrl: e.detailsUrl?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              tldr: e.tldr.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              rootCause: e.rootCause?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              failingSignal: e.failingSignal?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              suggestedNextStep: e.suggestedNextStep?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              diffRelation: e.diffRelation,
              diffRelationEvidence: e.diffRelationEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              flakeAssessment: e.flakeAssessment,
              flakeEvidence: e.flakeEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              rerunAvailable: e.rerunAvailable,
              rerunEvidence: e.rerunEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              recommendedAction: e.recommendedAction,
              recommendedActionEvidence: e.recommendedActionEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              confidence: e.confidence
            });
          }(e, t, r)),
          overall: void 0 !== e.overall ? bR(e.overall, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function xR(e, t) {
        return {
          _privacyMode: t,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function kR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new vR.LO({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function TR(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function ER(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new vR.Ag({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function CR(e, t) {
        return {
          _privacyMode: t,
          result: IR(e.result, t)
        };
      }
      function IR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xR(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: TR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function AR(e, t, r) {
        return new vR.Ro({
          result: PR(e.result, t, r)
        });
      }
      function PR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kR(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ER(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function MR(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? _R(e.args, t) : void 0,
          result: void 0 !== e.result ? CR(e.result, t) : void 0
        };
      }