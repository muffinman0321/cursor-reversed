function Dl(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Tl(e.args, t) : void 0,
          result: void 0 !== e.result ? Bl(e.result, t) : void 0
        };
      }
      function Nl(e, t, r) {
        return new Cl.GS({
          args: void 0 !== e.args ? Pl(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ql(e.result, t, r) : void 0
        });
      }
      function Ul(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      function Fl(e, t, r) {
        return new Cl._F({
          status: e.status
        });
      }
      function $l(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      function Ll(e, t) {
        return {
          _privacyMode: t,
          result: jl(e.result, t)
        };
      }
      function jl(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: $l(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Jl(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Gl(e, t, r) {
        return new Cl.KD({
          result: zl(e.result, t, r)
        });
      }
      function zl(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (n = e.value, new Cl.ar({
                status: n.status
              }))
            };
          case "error":
            return {
              case: "error",
              value: Rl(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function Hl(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ul(e.args, t) : void 0,
          result: void 0 !== e.result ? Ll(e.result, t) : void 0
        };
      }
      function Wl(e, t, r) {
        return new Cl.Ll({
          args: void 0 !== e.args ? Fl(e.args) : void 0,
          result: void 0 !== e.result ? Gl(e.result, t, r) : void 0
        });
      }
      var Kl = r(13574);
      function Vl(e, t) {
        return {
          _privacyMode: t,
          decisionLogPath: void 0 !== e.decisionLogPath ? (0, n.cZ)(e.decisionLogPath, n.po.PATH, "decision_log_path", t) : void 0,
          logFormat: e.logFormat
        };
      }
      function Yl(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Kl.Qq({
          decisionLogPath: e.decisionLogPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          logFormat: e.logFormat
        });
      }
      function Zl(e, t) {
        return {
          _privacyMode: t,
          version: e.version,
          defaultAction: e.defaultAction,
          deny: e.deny,
          allow: e.allow,
          logging: void 0 !== e.logging ? Vl(e.logging, t) : void 0
        };
      }
      function Ql(e, t, r) {
        return new Kl.RB({
          version: e.version,
          defaultAction: e.defaultAction,
          deny: e.deny,
          allow: e.allow,
          logging: void 0 !== e.logging ? Yl(e.logging, t, r) : void 0
        });
      }
      function Xl(e, t) {
        return {
          _privacyMode: t,
          type: e.type,
          networkAccess: e.networkAccess,
          additionalReadwritePaths: e.additionalReadwritePaths.map(e => (0, n.cZ)(e, n.po.PATH, "additional_readwrite_paths", t)),
          additionalReadonlyPaths: e.additionalReadonlyPaths.map(e => (0, n.cZ)(e, n.po.PATH, "additional_readonly_paths", t)),
          debugOutputDir: void 0 !== e.debugOutputDir ? (0, n.cZ)(e.debugOutputDir, n.po.PATH, "debug_output_dir", t) : void 0,
          disableTmpWrite: e.disableTmpWrite,
          allowlistEscalated: e.allowlistEscalated,
          enableSharedBuildCache: e.enableSharedBuildCache,
          networkPolicy: void 0 !== e.networkPolicy ? Zl(e.networkPolicy, t) : void 0,
          networkPolicyStrict: e.networkPolicyStrict,
          captureDenies: e.captureDenies,
          skipStatsigDefaults: e.skipStatsigDefaults,
          readBoundary: e.readBoundary,
          additionalReadPaths: e.additionalReadPaths.map(e => (0, n.cZ)(e, n.po.PATH, "additional_read_paths", t))
        };
      }
      function eu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Kl.Mw({
          type: e.type,
          networkAccess: e.networkAccess,
          additionalReadwritePaths: e.additionalReadwritePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          additionalReadonlyPaths: e.additionalReadonlyPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          debugOutputDir: e.debugOutputDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          disableTmpWrite: e.disableTmpWrite,
          allowlistEscalated: e.allowlistEscalated,
          enableSharedBuildCache: e.enableSharedBuildCache,
          networkPolicy: void 0 !== e.networkPolicy ? Ql(e.networkPolicy, t, r) : void 0,
          networkPolicyStrict: e.networkPolicyStrict,
          captureDenies: e.captureDenies,
          skipStatsigDefaults: e.skipStatsigDefaults,
          readBoundary: e.readBoundary,
          additionalReadPaths: e.additionalReadPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }))
        });
      }
      var tu = r(59903);
      function ru(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.CODE, "pattern", t),
          path: void 0 !== e.path ? (0, n.cZ)(e.path, n.po.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? (0, n.cZ)(e.glob, n.po.PATH, "glob", t) : void 0,
          outputMode: e.outputMode,
          contextBefore: e.contextBefore,
          contextAfter: e.contextAfter,
          context: e.context,
          caseInsensitive: e.caseInsensitive,
          type: e.type,
          headLimit: e.headLimit,
          multiline: e.multiline,
          sort: e.sort,
          sortAscending: e.sortAscending,
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Xl(e.sandboxPolicy, t) : void 0,
          offset: e.offset
        };
      }
      function nu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tu.Qj({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          glob: e.glob?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputMode: e.outputMode,
          contextBefore: e.contextBefore,
          contextAfter: e.contextAfter,
          context: e.context,
          caseInsensitive: e.caseInsensitive,
          type: e.type,
          headLimit: e.headLimit,
          multiline: e.multiline,
          sort: e.sort,
          sortAscending: e.sortAscending,
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? eu(e.sandboxPolicy, t, r) : void 0,
          offset: e.offset
        });
      }
      function su(e, t) {
        return {
          _privacyMode: t,
          result: ou(e.result, t)
        };
      }
      function ou(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: uu(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: cu(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iu(e, t, r) {
        return new tu.Ud({
          result: au(e.result, t, r)
        });
      }
      function au(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: du(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: lu(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cu(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function lu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tu.ts({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function uu(e, t) {
        return {
          _privacyMode: t,
          pattern: (0, n.cZ)(e.pattern, n.po.CODE, "pattern", t),
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          outputMode: e.outputMode,
          workspaceResults: new Map(Object.entries(e.workspaceResults).map(([e, r]) => [(0, n.cZ)(e, n.po.PATH, "workspace_results", t), pu(r, t)])),
          activeEditorResult: void 0 !== e.activeEditorResult ? pu(e.activeEditorResult, t) : void 0
        };
      }
      function du(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tu._0({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputMode: e.outputMode,
          workspaceResults: Object.fromEntries(Array.from(e.workspaceResults.entries()).map(([e, o]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }), hu(o, t, r)])),
          activeEditorResult: void 0 !== e.activeEditorResult ? hu(e.activeEditorResult, t, r) : void 0
        });
      }
      function pu(e, t) {
        return {
          _privacyMode: t,
          result: mu(e.result, t)
        };
      }
      function mu(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "count":
            return {
              case: "count",
              value: gu(e.value, t)
            };
          case "files":
            return {
              case: "files",
              value: wu(e.value, t)
            };
          case "content":
            return {
              case: "content",
              value: _u(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hu(e, t, r) {
        return new tu.vD({
          result: fu(e.result, t, r)
        });
      }
      function fu(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "count":
            return {
              case: "count",
              value: yu(e.value, t, r)
            };
          case "files":
            return {
              case: "files",
              value: vu(e.value, t, r)
            };
          case "content":
            return {
              case: "content",
              value: bu(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gu(e, t) {
        return {
          _privacyMode: t,
          counts: e.counts.map(e => function (e, t) {
            return {
              _privacyMode: t,
              file: (0, n.cZ)(e.file, n.po.PATH, "file", t),
              count: e.count
            };
          }(e, t)),
          totalFiles: e.totalFiles,
          totalMatches: e.totalMatches,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        };
      }
      function yu(e, t, r) {
        return new tu.xA({
          counts: e.counts.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new tu.sS({
              file: e.file.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              count: e.count
            });
          }(e, t, r)),
          totalFiles: e.totalFiles,
          totalMatches: e.totalMatches,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        });
      }
      function wu(e, t) {
        return {
          _privacyMode: t,
          files: e.files.map(e => (0, n.cZ)(e, n.po.PATH, "files", t)),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        };
      }
      function vu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new tu.T7({
          files: e.files.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        });
      }
      function _u(e, t) {
        return {
          _privacyMode: t,
          matches: e.matches.map(e => function (e, t) {
            return {
              _privacyMode: t,
              file: (0, n.cZ)(e.file, n.po.PATH, "file", t),
              matches: e.matches.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  lineNumber: e.lineNumber,
                  content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
                  contentTruncated: e.contentTruncated,
                  isContextLine: e.isContextLine
                };
              }(e, t))
            };
          }(e, t)),
          totalLines: e.totalLines,
          totalMatchedLines: e.totalMatchedLines,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        };
      }
      function bu(e, t, r) {
        return new tu.Zp({
          matches: e.matches.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new tu.uI({
              file: e.file.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              matches: e.matches.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new tu.dx({
                  lineNumber: e.lineNumber,
                  content: e.content.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: s
                  }),
                  contentTruncated: e.contentTruncated,
                  isContextLine: e.isContextLine
                });
              }(e, t, r))
            });
          }(e, t, r)),
          totalLines: e.totalLines,
          totalMatchedLines: e.totalMatchedLines,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        });
      }
      var Su = r(15354);
      function ku(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ru(e.args, t) : void 0,
          result: void 0 !== e.result ? su(e.result, t) : void 0
        };
      }
      function Iu(e, t, r) {
        return new Su.j({
          args: void 0 !== e.args ? nu(e.args, t, r) : void 0,
          result: void 0 !== e.result ? iu(e.result, t, r) : void 0
        });
      }
      var xu = r(21180);
      function Eu(e, t) {
        return {
          _privacyMode: t,
          hookEventName: e.hookEventName,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function Cu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new xu.C({
          hookEventName: e.hookEventName,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Tu = r(72730);
      function Pu(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          ignore: e.ignore.map(e => (0, n.cZ)(e, n.po.PATH, "ignore", t)),
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Xl(e.sandboxPolicy, t) : void 0,
          timeoutMs: e.timeoutMs
        };
      }
      function Au(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tu.xe({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          ignore: e.ignore.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? eu(e.sandboxPolicy, t, r) : void 0,
          timeoutMs: e.timeoutMs
        });
      }
      function Ju(e, t) {
        return {
          _privacyMode: t,
          result: Ru(e.result, t)
        };
      }
      function Ru(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qu(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Uu(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: $u(e.value, t)
            };
          case "timeout":
            return {
              case: "timeout",
              value: ju(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Bu(e, t, r) {
        return new Tu.fv({
          result: Mu(e.result, t, r)
        });
      }
      function Mu(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ou(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Fu(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Lu(e.value, t, r)
            };
          case "timeout":
            return {
              case: "timeout",
              value: Gu(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qu(e, t) {
        return {
          _privacyMode: t,
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Du(e.directoryTreeRoot, t) : void 0
        };
      }
      function Ou(e, t, r) {
        return new Tu.PC({
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Nu(e.directoryTreeRoot, t, r) : void 0
        });
      }
      function Du(e, t) {
        return {
          _privacyMode: t,
          absPath: (0, n.cZ)(e.absPath, n.po.PATH, "abs_path", t),
          childrenDirs: e.childrenDirs.map(e => Du(e, t)),
          childrenFiles: e.childrenFiles.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: (0, n.cZ)(e.name, n.po.PATH, "name", t),
              terminalMetadata: void 0 !== e.terminalMetadata ? zu(e.terminalMetadata, t) : void 0
            };
          }(e, t)),
          childrenWereProcessed: e.childrenWereProcessed,
          fullSubtreeExtensionCounts: new Map(Object.entries(e.fullSubtreeExtensionCounts)),
          numFiles: e.numFiles
        };
      }
      function Nu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tu.vq({
          absPath: e.absPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          childrenDirs: e.childrenDirs.map(e => Nu(e, t, r)),
          childrenFiles: e.childrenFiles.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Tu.ur({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              terminalMetadata: void 0 !== e.terminalMetadata ? Hu(e.terminalMetadata, t, r) : void 0
            });
          }(e, t, r)),
          childrenWereProcessed: e.childrenWereProcessed,
          fullSubtreeExtensionCounts: Object.fromEntries(e.fullSubtreeExtensionCounts.entries()),
          numFiles: e.numFiles
        });
      }
      function Uu(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Fu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tu.uj({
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
      function $u(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Lu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tu.k2({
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
      function ju(e, t) {
        return {
          _privacyMode: t,
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Du(e.directoryTreeRoot, t) : void 0
        };
      }
      function Gu(e, t, r) {
        return new Tu.ze({
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Nu(e.directoryTreeRoot, t, r) : void 0
        });
      }
      function zu(e, t) {
        return {
          _privacyMode: t,
          cwd: void 0 !== e.cwd ? (0, n.cZ)(e.cwd, n.po.PATH, "cwd", t) : void 0,
          lastCommands: e.lastCommands.map(e => Wu(e, t)),
          lastModifiedMs: e.lastModifiedMs,
          currentCommand: void 0 !== e.currentCommand ? Wu(e.currentCommand, t) : void 0
        };
      }
      function Hu(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tu.Y$({
          cwd: e.cwd?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          lastCommands: e.lastCommands.map(e => Ku(e, t, r)),
          lastModifiedMs: e.lastModifiedMs,
          currentCommand: void 0 !== e.currentCommand ? Ku(e.currentCommand, t, r) : void 0
        });
      }
      function Wu(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          exitCode: e.exitCode,
          timestampMs: e.timestampMs,
          durationMs: e.durationMs
        };
      }
      function Ku(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Tu.Sf({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          exitCode: e.exitCode,
          timestampMs: e.timestampMs,
          durationMs: e.durationMs
        });
      }
      var Vu = r(14151);
      function Yu(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Pu(e.args, t) : void 0,
          result: void 0 !== e.result ? Ju(e.result, t) : void 0
        };
      }
      function Zu(e, t, r) {
        return new Vu.q({
          args: void 0 !== e.args ? Au(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Bu(e.result, t, r) : void 0
        });
      }
      var Qu = r(13342),
        Xu = r(34175);
      function ed(e, t) {
        return {
          _privacyMode: t,
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          inputSchema: e.inputSchema?.toJson(),
          inputSchemaJson: e.inputSchemaJson,
          outputSchemaJson: e.outputSchemaJson,
          annotationsJson: e.annotationsJson,
          metaJson: void 0 !== e.metaJson ? (0, n.cZ)(e.metaJson, n.po.CODE, "meta_json", t) : void 0
        };
      }
      function td(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Xu.gd({
          name: e.name,
          providerIdentifier: e.providerIdentifier,
          toolName: e.toolName,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          inputSchema: void 0 !== e.inputSchema ? Qu.Value.fromJson(e.inputSchema) : void 0,
          inputSchemaJson: e.inputSchemaJson,
          outputSchemaJson: e.outputSchemaJson,
          annotationsJson: e.annotationsJson,
          metaJson: e.metaJson?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function rd(e, t) {
        return {
          _privacyMode: t,
          serverName: e.serverName,
          instructions: (0, n.cZ)(e.instructions, n.po.CODE, "instructions", t),
          serverIdentifier: e.serverIdentifier
        };
      }
      function nd(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Xu.I0({
          serverName: e.serverName,
          instructions: e.instructions.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          serverIdentifier: e.serverIdentifier
        });
      }
      function sd(e, t) {
        return {
          _privacyMode: t,
          serverName: e.serverName,
          serverIdentifier: e.serverIdentifier,
          folderPath: void 0 !== e.folderPath ? (0, n.cZ)(e.folderPath, n.po.PATH, "folder_path", t) : void 0,
          serverUseInstructions: void 0 !== e.serverUseInstructions ? (0, n.cZ)(e.serverUseInstructions, n.po.CODE, "server_use_instructions", t) : void 0,
          tools: e.tools.map(e => function (e, t) {
            return {
              _privacyMode: t,
              toolName: e.toolName,
              definitionPath: void 0 !== e.definitionPath ? (0, n.cZ)(e.definitionPath, n.po.PATH, "definition_path", t) : void 0,
              description: e.description,
              inputSchema: e.inputSchema?.toJson(),
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            };
          }(e, t)),
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginDbId: e.pluginDbId,
          marketplaceId: e.marketplaceId
        };
      }
      function od(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Xu.UC({
          serverName: e.serverName,
          serverIdentifier: e.serverIdentifier,
          folderPath: e.folderPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          serverUseInstructions: e.serverUseInstructions?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          tools: e.tools.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Xu.E$({
              toolName: e.toolName,
              definitionPath: e.definitionPath?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              description: e.description,
              inputSchema: void 0 !== e.inputSchema ? Qu.Value.fromJson(e.inputSchema) : void 0,
              inputSchemaJson: e.inputSchemaJson,
              annotationsJson: e.annotationsJson
            });
          }(e, t, r)),
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginDbId: e.pluginDbId,
          marketplaceId: e.marketplaceId
        });
      }
      function id(e, t) {
        return {
          _privacyMode: t,
          enabled: e.enabled,
          workspaceProjectDir: (0, n.cZ)(e.workspaceProjectDir, n.po.PATH, "workspace_project_dir", t),
          mcpDescriptors: e.mcpDescriptors.map(e => sd(e, t))
        };
      }
      function ad(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Xu.Is({
          enabled: e.enabled,
          workspaceProjectDir: e.workspaceProjectDir.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          mcpDescriptors: e.mcpDescriptors.map(e => od(e, t, r))
        });
      }
      function cd(e, t) {
        return {
          _privacyMode: t,
          enabled: e.enabled,
          mcpDescriptors: e.mcpDescriptors.map(e => sd(e, t))
        };
      }
      function ld(e, t, r) {
        return new Xu.U_({
          enabled: e.enabled,
          mcpDescriptors: e.mcpDescriptors.map(e => od(e, t, r))
        });
      }
      var ud = r(16821);
      function dd(e, t) {
        return {
          _privacyMode: t,
          serverIdentifier: e.serverIdentifier,
          toolCallId: e.toolCallId
        };
      }
      function pd(e, t, r) {
        return new ud.QZ({
          serverIdentifier: e.serverIdentifier,
          toolCallId: e.toolCallId
        });
      }
      function md(e, t) {
        return {
          _privacyMode: t,
          result: hd(e.result, t)
        };
      }
      function hd(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yd(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: vd(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: bd(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fd(e, t, r) {
        return new ud.wT({
          result: gd(e.result, t, r)
        });
      }
      function gd(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wd(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: _d(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Sd(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function yd(e, t) {
        return {
          _privacyMode: t,
          serverIdentifier: e.serverIdentifier
        };
      }
      function wd(e, t, r) {
        return new ud.Ib({
          serverIdentifier: e.serverIdentifier
        });
      }
      function vd(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function _d(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ud.vP({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function bd(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function Sd(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new ud.P2({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function kd(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? dd(e.args, t) : void 0,
          result: void 0 !== e.result ? md(e.result, t) : void 0
        };
      }
      function Id(e, t, r) {
        return new ud.NX({
          args: void 0 !== e.args ? pd(e.args) : void 0,
          result: void 0 !== e.result ? fd(e.result, t, r) : void 0
        });
      }
      function xd(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? dd(e.args, t) : void 0
        };
      }
      function Ed(e, t) {
        return {
          _privacyMode: t,
          result: Cd(e.result, t)
        };
      }
      function Cd(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "approved":
            return {
              case: "approved",
              value: Ad(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Rd(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }