function vf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.Xt({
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
      function _f(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          branchName: void 0 !== e.branchName ? (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t) : void 0,
          repoUrl: void 0 !== e.repoUrl ? (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t) : void 0,
          mode: e.mode,
          method: e.method,
          expectedHeadSha: e.expectedHeadSha,
          expectedMemberHeadShas: new Map(Object.entries(e.expectedMemberHeadShas)),
          downstack: e.downstack
        };
      }
      function bf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.PE({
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
      function Sf(e, t) {
        return {
          _privacyMode: t,
          result: kf(e.result, t)
        };
      }
      function kf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ef(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Tf(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Af(e.value, t)
            };
          case "registered":
            return {
              case: "registered",
              value: Rf(e.value, t)
            };
          case "needsConfirmation":
            return {
              case: "needsConfirmation",
              value: Mf(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function If(e, t, r) {
        return new rf.HL({
          result: xf(e.result, t, r)
        });
      }
      function xf(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Cf(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Pf(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Jf(e.value, t, r)
            };
          case "registered":
            return {
              case: "registered",
              value: Bf(e.value, t, r)
            };
          case "needsConfirmation":
            return {
              case: "needsConfirmation",
              value: qf(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ef(e, t) {
        return {
          _privacyMode: t,
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function Cf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.N9({
          prUrl: e.prUrl,
          prNumber: e.prNumber,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Tf(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Pf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.K$({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Af(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Jf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.sO({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Rf(e, t) {
        return {
          _privacyMode: t,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          body: (0, n.cZ)(e.body, n.po.CODE, "body", t),
          baseBranch: void 0 !== e.baseBranch ? (0, n.cZ)(e.baseBranch, n.po.PATH, "base_branch", t) : void 0,
          draft: e.draft,
          branchName: (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t)
        };
      }
      function Bf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.Ur({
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
      function Mf(e, t) {
        return {
          _privacyMode: t,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
          discoveredPrUrl: e.discoveredPrUrl,
          discoveredPrNumber: e.discoveredPrNumber,
          discoveredPrTitle: (0, n.cZ)(e.discoveredPrTitle, n.po.CODE, "discovered_pr_title", t),
          branchName: (0, n.cZ)(e.branchName, n.po.PATH, "branch_name", t)
        };
      }
      function qf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rf.Kc({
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
      function Of(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? nf(e.args, t) : void 0,
          result: void 0 !== e.result ? Sf(e.result, t) : void 0
        };
      }
      function Df(e, t, r) {
        return new rf.AU({
          args: void 0 !== e.args ? of(e.args, t, r) : void 0,
          result: void 0 !== e.result ? If(e.result, t, r) : void 0
        });
      }
      function Nf(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? nf(e.args, t) : void 0
        };
      }
      function Uf(e, t, r) {
        return new rf.DY({
          args: void 0 !== e.args ? of(e.args, t, r) : void 0
        });
      }
      var Ff = r(26885);
      function $f(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          toolCallId: e.toolCallId
        };
      }
      function Lf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff._B({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function jf(e, t) {
        return {
          _privacyMode: t,
          result: Gf(e.result, t)
        };
      }
      function Gf(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Wf(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Zf(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Xf(e.value, t)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: tg(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: ng(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zf(e, t, r) {
        return new Ff.Ek({
          result: Hf(e.result, t, r)
        });
      }
      function Hf(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Kf(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Qf(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: eg(e.value, t, r)
            };
          case "fileNotFound":
            return {
              case: "fileNotFound",
              value: rg(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: sg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Wf(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          diagnostics: e.diagnostics.map(e => Vf(e, t)),
          totalDiagnostics: e.totalDiagnostics
        };
      }
      function Kf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff.a1({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          diagnostics: e.diagnostics.map(e => Yf(e, t, r)),
          totalDiagnostics: e.totalDiagnostics
        });
      }
      function Vf(e, t) {
        return {
          _privacyMode: t,
          severity: e.severity,
          range: void 0 !== e.range ? o(e.range, t) : void 0,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
          source: e.source,
          code: e.code,
          isStale: e.isStale
        };
      }
      function Yf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff.oQ({
          severity: e.severity,
          range: void 0 !== e.range ? i(e.range, t, r) : void 0,
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          source: e.source,
          code: e.code,
          isStale: e.isStale
        });
      }
      function Zf(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Qf(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff.Ho({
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
      function Xf(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function eg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff.J6({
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
      function tg(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function rg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff.Mu({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ng(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t)
        };
      }
      function sg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ff.RP({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var og = r(43135);
      function ig(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? cg(e.args, t) : void 0,
          result: void 0 !== e.result ? ug(e.result, t) : void 0
        };
      }
      function ag(e, t, r) {
        return new og.pP({
          args: void 0 !== e.args ? lg(e.args, t, r) : void 0,
          result: void 0 !== e.result ? pg(e.result, t, r) : void 0
        });
      }
      function cg(e, t) {
        return {
          _privacyMode: t,
          paths: e.paths.map(e => (0, n.cZ)(e, n.po.PATH, "paths", t))
        };
      }
      function lg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new og.u7({
          paths: e.paths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function ug(e, t) {
        return {
          _privacyMode: t,
          result: dg(e.result, t)
        };
      }
      function dg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hg(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: wg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function pg(e, t, r) {
        return new og.Qi({
          result: mg(e.result, t, r)
        });
      }
      function mg(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: vg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hg(e, t) {
        return {
          _privacyMode: t,
          fileDiagnostics: e.fileDiagnostics.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
              diagnostics: e.diagnostics.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  severity: e.severity,
                  range: void 0 !== e.range ? gg(e.range, t) : void 0,
                  message: (0, n.cZ)(e.message, n.po.CODE, "message", t),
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
      function fg(e, t, r) {
        return new og.Yk({
          fileDiagnostics: e.fileDiagnostics.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new og.PR({
              path: e.path.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              diagnostics: e.diagnostics.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new og.RY({
                  severity: e.severity,
                  range: void 0 !== e.range ? yg(e.range, t, r) : void 0,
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
      function gg(e, t) {
        return {
          _privacyMode: t,
          start: void 0 !== e.start ? a(e.start, t) : void 0,
          end: void 0 !== e.end ? a(e.end, t) : void 0
        };
      }
      function yg(e, t, r) {
        return new og.L6({
          start: void 0 !== e.start ? c(e.start) : void 0,
          end: void 0 !== e.end ? c(e.end) : void 0
        });
      }
      function wg(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t)
        };
      }
      function vg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new og.Tm({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var _g = r(43955);
      function bg(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Sg(e, t) {
        return {
          _privacyMode: t,
          globs: e.globs.map(e => (0, n.cZ)(e, n.po.PATH, "globs", t))
        };
      }
      function kg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _g.uT({
          globs: e.globs.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      function Ig(e, t) {
        return {
          _privacyMode: t,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t)
        };
      }
      function xg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _g.Xo({
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Eg(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Cg(e, t) {
        return {
          _privacyMode: t,
          type: Tg(e.type, t)
        };
      }
      function Tg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "global":
            return {
              case: "global",
              value: bg(e.value, t)
            };
          case "fileGlobbed":
            return {
              case: "fileGlobbed",
              value: Sg(e.value, t)
            };
          case "agentFetched":
            return {
              case: "agentFetched",
              value: Ig(e.value, t)
            };
          case "manuallyAttached":
            return {
              case: "manuallyAttached",
              value: Eg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Pg(e, t, r) {
        return new _g.f5({
          type: Ag(e.type, t, r)
        });
      }
      function Ag(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "global":
            return {
              case: "global",
              value: (e.value, new _g.i9({}))
            };
          case "fileGlobbed":
            return {
              case: "fileGlobbed",
              value: kg(e.value, t, r)
            };
          case "agentFetched":
            return {
              case: "agentFetched",
              value: xg(e.value, t, r)
            };
          case "manuallyAttached":
            return {
              case: "manuallyAttached",
              value: (e.value, new _g._u({}))
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Jg(e, t) {
        return {
          _privacyMode: t,
          fullPath: (0, n.cZ)(e.fullPath, n.po.PATH, "full_path", t),
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          type: void 0 !== e.type ? Cg(e.type, t) : void 0,
          source: e.source,
          gitRemoteOrigin: void 0 !== e.gitRemoteOrigin ? (0, n.cZ)(e.gitRemoteOrigin, n.po.PATH, "git_remote_origin", t) : void 0,
          parseError: void 0 !== e.parseError ? (0, n.cZ)(e.parseError, n.po.CODE, "parse_error", t) : void 0,
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          scopedTo: e.scopedTo,
          frontmatter: (0, n.cZ)(e.frontmatter, n.po.CODE, "frontmatter", t),
          isRequired: e.isRequired,
          warnings: e.warnings.map(e => (0, n.cZ)(e, n.po.CODE, "warnings", t))
        };
      }
      function Rg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _g.DX({
          fullPath: e.fullPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          type: void 0 !== e.type ? Pg(e.type, t, r) : void 0,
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
      var Bg = r(42506);
      function Mg(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Og(e.args, t) : void 0,
          result: void 0 !== e.result ? Ng(e.result, t) : void 0
        };
      }
      function qg(e, t, r) {
        return new Bg.D8({
          args: void 0 !== e.args ? Dg(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Fg(e.result, t, r) : void 0
        });
      }
      function Og(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          offset: e.offset,
          limit: e.limit,
          includeLineNumbers: e.includeLineNumbers
        };
      }
      function Dg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Bg.Qc({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          offset: e.offset,
          limit: e.limit,
          includeLineNumbers: e.includeLineNumbers
        });
      }
      function Ng(e, t) {
        return {
          _privacyMode: t,
          result: Ug(e.result, t)
        };
      }
      function Ug(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Gg(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Kg(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Fg(e, t, r) {
        return new Bg.uX({
          result: $g(e.result, t, r)
        });
      }
      function $g(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Hg(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Vg(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Lg(e, t) {
        return {
          _privacyMode: t,
          startLine: e.startLine,
          endLine: e.endLine
        };
      }
      function jg(e, t, r) {
        return new Bg.E8({
          startLine: e.startLine,
          endLine: e.endLine
        });
      }
      function Gg(e, t) {
        return {
          _privacyMode: t,
          isEmpty: e.isEmpty,
          exceededLimit: e.exceededLimit,
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          readRange: void 0 !== e.readRange ? Lg(e.readRange, t) : void 0,
          includeLineNumbers: e.includeLineNumbers,
          relatedCursorRulePaths: e.relatedCursorRulePaths.map(e => (0, n.cZ)(e, n.po.PATH, "related_cursor_rule_paths", t)),
          relatedCursorRules: e.relatedCursorRules.map(e => Jg(e, t)),
          output: zg(e.output, t)
        };
      }
      function zg(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "content":
            return {
              case: "content",
              value: (0, n.cZ)(e.value, n.po.CODE, "content", t)
            };
          case "data":
            return {
              case: "data",
              value: (0, n.Yz)(e.value, n.po.CODE, "data", t)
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
      function Hg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Bg.A2({
          isEmpty: e.isEmpty,
          exceededLimit: e.exceededLimit,
          totalLines: e.totalLines,
          fileSize: e.fileSize,
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          readRange: void 0 !== e.readRange ? jg(e.readRange) : void 0,
          includeLineNumbers: e.includeLineNumbers,
          relatedCursorRulePaths: e.relatedCursorRulePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          relatedCursorRules: e.relatedCursorRules.map(e => Rg(e, t, r)),
          output: Wg(e.output, t, r)
        });
      }
      function Wg(e, t, r) {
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
      function Kg(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t)
        };
      }
      function Vg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Bg.vO({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Yg = r(36584);
      function Zg(e, t) {
        return {
          _privacyMode: t,
          summary: (0, n.cZ)(e.summary, n.po.CODE, "summary", t),
          themes: e.themes.map(e => (0, n.cZ)(e, n.po.CODE, "themes", t)),
          recommendedAction: e.recommendedAction,
          recommendedActionEvidence: void 0 !== e.recommendedActionEvidence ? (0, n.cZ)(e.recommendedActionEvidence, n.po.CODE, "recommended_action_evidence", t) : void 0,
          checkKeys: e.checkKeys
        };
      }
      function Qg(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Yg.dF({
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
      function Xg(e, t) {
        return {
          _privacyMode: t,
          findings: e.findings.map(e => function (e, t) {
            return {
              _privacyMode: t,
              checkName: e.checkName,
              detailsUrl: void 0 !== e.detailsUrl ? (0, n.cZ)(e.detailsUrl, n.po.PATH, "details_url", t) : void 0,
              tldr: (0, n.cZ)(e.tldr, n.po.CODE, "tldr", t),
              rootCause: void 0 !== e.rootCause ? (0, n.cZ)(e.rootCause, n.po.CODE, "root_cause", t) : void 0,
              failingSignal: void 0 !== e.failingSignal ? (0, n.cZ)(e.failingSignal, n.po.CODE, "failing_signal", t) : void 0,
              suggestedNextStep: void 0 !== e.suggestedNextStep ? (0, n.cZ)(e.suggestedNextStep, n.po.CODE, "suggested_next_step", t) : void 0,
              diffRelation: e.diffRelation,
              diffRelationEvidence: void 0 !== e.diffRelationEvidence ? (0, n.cZ)(e.diffRelationEvidence, n.po.CODE, "diff_relation_evidence", t) : void 0,
              flakeAssessment: e.flakeAssessment,
              flakeEvidence: void 0 !== e.flakeEvidence ? (0, n.cZ)(e.flakeEvidence, n.po.CODE, "flake_evidence", t) : void 0,
              rerunAvailable: e.rerunAvailable,
              rerunEvidence: void 0 !== e.rerunEvidence ? (0, n.cZ)(e.rerunEvidence, n.po.CODE, "rerun_evidence", t) : void 0,
              recommendedAction: e.recommendedAction,
              recommendedActionEvidence: void 0 !== e.recommendedActionEvidence ? (0, n.cZ)(e.recommendedActionEvidence, n.po.CODE, "recommended_action_evidence", t) : void 0,
              confidence: e.confidence
            };
          }(e, t)),
          overall: void 0 !== e.overall ? Zg(e.overall, t) : void 0,
          toolCallId: e.toolCallId
        };
      }