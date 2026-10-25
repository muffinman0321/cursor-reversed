function kC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? bt(e.branchName, Ye.PATH, "branch_name", t) : void 0,
          body: bt(e.body, Ye.CODE, "body", t),
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          inReplyTo: e.inReplyTo,
          path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0,
          line: e.line,
          startLine: e.startLine,
          side: e.side,
          replyToReference: e.replyToReference
        };
      }
      function xC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.ex({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          inReplyTo: e.inReplyTo,
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          line: e.line,
          startLine: e.startLine,
          side: e.side,
          replyToReference: e.replyToReference
        });
      }
      function EC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? bt(e.branchName, Ye.PATH, "branch_name", t) : void 0,
          commentId: e.commentId,
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          commentReference: e.commentReference
        };
      }
      function IC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.ix({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          commentId: e.commentId,
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          commentReference: e.commentReference
        });
      }
      function TC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? bt(e.branchName, Ye.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0
        };
      }
      function CC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.DU({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function PC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? bt(e.branchName, Ye.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          status: e.status
        };
      }
      function AC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.Xt({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          status: e.status
        });
      }
      function RC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? bt(e.branchName, Ye.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? bt(e.repoUrl, Ye.PATH, "repo_url", t) : void 0,
          mode: e.mode,
          method: e.method,
          expectedHeadSha: e.expectedHeadSha,
          expectedMemberHeadShas: new Map(Object.entries(e.expectedMemberHeadShas)),
          downstack: e.downstack
        };
      }
      function MC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.PE({
          prUrl: e.prUrl,
          branchName: e.branchName?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          repoUrl: e.repoUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mode: e.mode,
          method: e.method,
          expectedHeadSha: e.expectedHeadSha,
          expectedMemberHeadShas: Object.fromEntries(e.expectedMemberHeadShas.entries()),
          downstack: e.downstack
        });
      }
      function JC(e, t) {
        return {
          _privacyMode: t,
          result: OC(e.result, t)
        };
      }
      function OC(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qC(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: FC(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: LC(e.value, t)
            };
          case "registered":
            return {
              case: "registered",
              value: jC(e.value, t)
            };
          case "needsConfirmation":
            return {
              case: "needsConfirmation",
              value: zC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BC(e, t, r) {
        return new hC.HL({
          result: DC(e.result, t, r)
        });
      }
      function DC(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NC(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: UC(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: $C(e.value, t, r)
            };
          case "registered":
            return {
              case: "registered",
              value: GC(e.value, t, r)
            };
          case "needsConfirmation":
            return {
              case: "needsConfirmation",
              value: WC(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qC(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function NC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.N9({
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function FC(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function UC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.K$({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function LC(e, t) {
        return {
          _privacyMode: t,
          reason: bt(e.reason, Ye.CODE, "reason", t)
        };
      }
      function $C(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.sO({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function jC(e, t) {
        return {
          _privacyMode: t,
          message: bt(e.message, Ye.CODE, "message", t),
          title: bt(e.title, Ye.CODE, "title", t),
          body: bt(e.body, Ye.CODE, "body", t),
          baseBranch: void 0 !== e.baseBranch ? bt(e.baseBranch, Ye.PATH, "base_branch", t) : void 0,
          draft: e.draft,
          branchName: bt(e.branchName, Ye.PATH, "branch_name", t)
        };
      }
      function GC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.Ur({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          body: e.body.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          baseBranch: e.baseBranch?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          draft: e.draft,
          branchName: e.branchName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function zC(e, t) {
        return {
          _privacyMode: t,
          message: bt(e.message, Ye.CODE, "message", t),
          discoveredPrUrl: e.discoveredPrUrl,
          discoveredPrNumber: e.discoveredPrNumber,
          discoveredPrTitle: bt(e.discoveredPrTitle, Ye.CODE, "discovered_pr_title", t),
          branchName: bt(e.branchName, Ye.PATH, "branch_name", t)
        };
      }
      function WC(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new hC.Kc({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          discoveredPrUrl: e.discoveredPrUrl,
          discoveredPrNumber: e.discoveredPrNumber,
          discoveredPrTitle: e.discoveredPrTitle.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          branchName: e.branchName.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function HC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? fC(e.args, t) : void 0,
          result: void 0 !== e.result ? JC(e.result, t) : void 0
        };
      }
      function KC(e, t, r) {
        return new hC.AU({
          args: void 0 !== e.args ? yC(e.args, t, r) : void 0,
          result: void 0 !== e.result ? BC(e.result, t, r) : void 0
        });
      }
      function VC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? fC(e.args, t) : void 0
        };
      }
      function YC(e, t, r) {
        return new hC.DY({
          args: void 0 !== e.args ? yC(e.args, t, r) : void 0
        });
      }
      var QC = r(43135);
      function XC(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? eP(e.args, t) : void 0,
          result: void 0 !== e.result ? rP(e.result, t) : void 0
        };
      }
      function ZC(e, t, r) {
        return new QC.pP({
          args: void 0 !== e.args ? tP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? sP(e.result, t, r) : void 0
        });
      }
      function eP(e, t) {
        return {
          _privacyMode: t,
          paths: e.paths.map(e => bt(e, Ye.PATH, "paths", t))
        };
      }
      function tP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new QC.u7({
          paths: e.paths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function rP(e, t) {
        return {
          _privacyMode: t,
          result: nP(e.result, t)
        };
      }
      function nP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: iP(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: uP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sP(e, t, r) {
        return new QC.Qi({
          result: oP(e.result, t, r)
        });
      }
      function oP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: aP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: dP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iP(e, t) {
        return {
          _privacyMode: t,
          fileDiagnostics: e.fileDiagnostics.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: bt(e.path, Ye.PATH, "path", t),
              diagnostics: e.diagnostics.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  severity: e.severity,
                  range: void 0 !== e.range ? cP(e.range, t) : void 0,
                  message: bt(e.message, Ye.CODE, "message", t),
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
      function aP(e, t, r) {
        return new QC.Yk({
          fileDiagnostics: e.fileDiagnostics.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new QC.PR({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              diagnostics: e.diagnostics.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new QC.RY({
                  severity: e.severity,
                  range: void 0 !== e.range ? lP(e.range, t, r) : void 0,
                  message: e.message.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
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
      function cP(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? sm(e.start, t) : void 0,
          end: void 0 !== e.end ? sm(e.end, t) : void 0
        };
      }
      function lP(e, t, r) {
        return new QC.L6({
          start: void 0 !== e.start ? om(e.start) : void 0,
          end: void 0 !== e.end ? om(e.end) : void 0
        });
      }
      function uP(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t)
        };
      }
      function dP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new QC.Tm({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var pP = r(43955);
      function mP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function hP(e, t) {
        return {
          _privacyMode: t,
          globs: e.globs.map(e => bt(e, Ye.PATH, "globs", t))
        };
      }
      function fP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pP.uT({
          globs: e.globs.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function gP(e, t) {
        return {
          _privacyMode: t,
          description: bt(e.description, Ye.CODE, "description", t)
        };
      }
      function yP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pP.Xo({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wP(e, t) {
        return {
          _privacyMode: t
        };
      }
      function vP(e, t) {
        return {
          _privacyMode: t,
          type: _P(e.type, t)
        };
      }
      function _P(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "global":
            return {
              case: "global",
              value: mP(e.value, t)
            };
          case "fileGlobbed":
            return {
              case: "fileGlobbed",
              value: hP(e.value, t)
            };
          case "agentFetched":
            return {
              case: "agentFetched",
              value: gP(e.value, t)
            };
          case "manuallyAttached":
            return {
              case: "manuallyAttached",
              value: wP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bP(e, t, r) {
        return new pP.f5({
          type: SP(e.type, t, r)
        });
      }
      function SP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "global":
            return {
              case: "global",
              value: (e.value, new pP.i9({}))
            };
          case "fileGlobbed":
            return {
              case: "fileGlobbed",
              value: fP(e.value, t, r)
            };
          case "agentFetched":
            return {
              case: "agentFetched",
              value: yP(e.value, t, r)
            };
          case "manuallyAttached":
            return {
              case: "manuallyAttached",
              value: (e.value, new pP._u({}))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kP(e, t) {
        return {
          _privacyMode: t,
          fullPath: bt(e.fullPath, Ye.PATH, "full_path", t),
          content: bt(e.content, Ye.CODE, "content", t),
          type: void 0 !== e.type ? vP(e.type, t) : void 0,
          source: e.source,
          gitRemoteOrigin: void 0 !== e.gitRemoteOrigin ? bt(e.gitRemoteOrigin, Ye.PATH, "git_remote_origin", t) : void 0,
          parseError: void 0 !== e.parseError ? bt(e.parseError, Ye.CODE, "parse_error", t) : void 0,
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          scopedTo: e.scopedTo,
          frontmatter: bt(e.frontmatter, Ye.CODE, "frontmatter", t),
          isRequired: e.isRequired,
          warnings: e.warnings.map(e => bt(e, Ye.CODE, "warnings", t))
        };
      }
      function xP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pP.DX({
          fullPath: e.fullPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          type: void 0 !== e.type ? bP(e.type, t, r) : void 0,
          source: e.source,
          gitRemoteOrigin: e.gitRemoteOrigin?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          parseError: e.parseError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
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
            enforcing: s
          }),
          isRequired: e.isRequired,
          warnings: e.warnings.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      var EP = r(42506);
      function IP(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? CP(e.args, t) : void 0,
          result: void 0 !== e.result ? AP(e.result, t) : void 0
        };
      }
      function TP(e, t, r) {
        return new EP.D8({
          args: void 0 !== e.args ? PP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? MP(e.result, t, r) : void 0
        });
      }
      function CP(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          offset: e.offset,
          limit: e.limit,
          includeLineNumbers: e.includeLineNumbers
        };
      }
      function PP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new EP.Qc({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          offset: e.offset,
          limit: e.limit,
          includeLineNumbers: e.includeLineNumbers
        });
      }
      function AP(e, t) {
        return {
          _privacyMode: t,
          result: RP(e.result, t)
        };
      }
      function RP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: DP(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: UP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function MP(e, t, r) {
        return new EP.uX({
          result: JP(e.result, t, r)
        });
      }
      function JP(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: LP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OP(e, t) {
        return {
          _privacyMode: t,
          startLine: e.startLine,
          endLine: e.endLine
        };
      }
      function BP(e, t, r) {
        return new EP.E8({
          startLine: e.startLine,
          endLine: e.endLine
        });
      }
      function DP(e, t) {
        return {
          _privacyMode: t,
          isEmpty: e.isEmpty,
          exceededLimit: e.exceededLimit,
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          path: bt(e.path, Ye.PATH, "path", t),
          readRange: void 0 !== e.readRange ? OP(e.readRange, t) : void 0,
          includeLineNumbers: e.includeLineNumbers,
          relatedCursorRulePaths: e.relatedCursorRulePaths.map(e => bt(e, Ye.PATH, "related_cursor_rule_paths", t)),
          relatedCursorRules: e.relatedCursorRules.map(e => kP(e, t)),
          output: qP(e.output, t)
        };
      }
      function qP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "content":
            return {
              case: "content",
              value: bt(e.value, Ye.CODE, "content", t)
            };
          case "data":
            return {
              case: "data",
              value: St(e.value, Ye.CODE, "data", t)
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
      function NP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new EP.A2({
          isEmpty: e.isEmpty,
          exceededLimit: e.exceededLimit,
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          readRange: void 0 !== e.readRange ? BP(e.readRange) : void 0,
          includeLineNumbers: e.includeLineNumbers,
          relatedCursorRulePaths: e.relatedCursorRulePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          relatedCursorRules: e.relatedCursorRules.map(e => xP(e, t, r)),
          output: FP(e.output, t, r)
        });
      }
      function FP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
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
                enforcing: s
              })
            };
          case "data":
            return {
              case: "data",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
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
      function UP(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t)
        };
      }
      function LP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new EP.vO({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var $P = r(36584);
      function jP(e, t) {
        return {
          _privacyMode: t,
          summary: bt(e.summary, Ye.CODE, "summary", t),
          themes: e.themes.map(e => bt(e, Ye.CODE, "themes", t)),
          recommendedAction: e.recommendedAction,
          recommendedActionEvidence: void 0 !== e.recommendedActionEvidence ? bt(e.recommendedActionEvidence, Ye.CODE, "recommended_action_evidence", t) : void 0,
          checkKeys: e.checkKeys
        };
      }
      function GP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $P.dF({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          themes: e.themes.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          recommendedAction: e.recommendedAction,
          recommendedActionEvidence: e.recommendedActionEvidence?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          checkKeys: e.checkKeys
        });
      }
      function zP(e, t) {
        return {
          _privacyMode: t,
          findings: e.findings.map(e => function (e, t) {
            return {
              _privacyMode: t,
              checkName: e.checkName,
              detailsUrl: void 0 !== e.detailsUrl ? bt(e.detailsUrl, Ye.PATH, "details_url", t) : void 0,
              tldr: bt(e.tldr, Ye.CODE, "tldr", t),
              rootCause: void 0 !== e.rootCause ? bt(e.rootCause, Ye.CODE, "root_cause", t) : void 0,
              failingSignal: void 0 !== e.failingSignal ? bt(e.failingSignal, Ye.CODE, "failing_signal", t) : void 0,
              suggestedNextStep: void 0 !== e.suggestedNextStep ? bt(e.suggestedNextStep, Ye.CODE, "suggested_next_step", t) : void 0,
              diffRelation: e.diffRelation,
              diffRelationEvidence: void 0 !== e.diffRelationEvidence ? bt(e.diffRelationEvidence, Ye.CODE, "diff_relation_evidence", t) : void 0,
              flakeAssessment: e.flakeAssessment,
              flakeEvidence: void 0 !== e.flakeEvidence ? bt(e.flakeEvidence, Ye.CODE, "flake_evidence", t) : void 0,
              rerunAvailable: e.rerunAvailable,
              rerunEvidence: void 0 !== e.rerunEvidence ? bt(e.rerunEvidence, Ye.CODE, "rerun_evidence", t) : void 0,
              recommendedAction: e.recommendedAction,
              recommendedActionEvidence: void 0 !== e.recommendedActionEvidence ? bt(e.recommendedActionEvidence, Ye.CODE, "recommended_action_evidence", t) : void 0,
              confidence: e.confidence
            };
          }(e, t)),
          overall: void 0 !== e.overall ? jP(e.overall, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function WP(e, t, r) {
        return new $P.XR({
          findings: e.findings.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new $P.v4({
              checkName: e.checkName,
              detailsUrl: e.detailsUrl?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              tldr: e.tldr.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              rootCause: e.rootCause?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              failingSignal: e.failingSignal?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              suggestedNextStep: e.suggestedNextStep?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              diffRelation: e.diffRelation,
              diffRelationEvidence: e.diffRelationEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              flakeAssessment: e.flakeAssessment,
              flakeEvidence: e.flakeEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              rerunAvailable: e.rerunAvailable,
              rerunEvidence: e.rerunEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              recommendedAction: e.recommendedAction,
              recommendedActionEvidence: e.recommendedActionEvidence?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              confidence: e.confidence
            });
          }(e, t, r)),
          overall: void 0 !== e.overall ? GP(e.overall, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function HP(e, t) {
        return {
          _privacyMode: t,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function KP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $P.LO({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function VP(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function YP(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new $P.Ag({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function QP(e, t) {
        return {
          _privacyMode: t,
          result: XP(e.result, t)
        };
      }
      function XP(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: HP(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: VP(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ZP(e, t, r) {
        return new $P.Ro({
          result: eA(e.result, t, r)
        });
      }
      function eA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: KP(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: YP(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? zP(e.args, t) : void 0,
          result: void 0 !== e.result ? QP(e.result, t) : void 0
        };
      }