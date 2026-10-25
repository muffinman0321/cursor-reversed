function MS(e, t, r) {
        return new AS.VM({
          server: e.server,
          toolName: e.toolName,
          pattern: e.pattern,
          toolCallId: e.toolCallId
        });
      }
      function JS(e, t) {
        return {
          _privacyMode: t,
          result: OS(e.result, t)
        };
      }
      function OS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: qS(e.value, t)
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
      function BS(e, t, r) {
        return new AS.Al({
          result: DS(e.result, t, r)
        });
      }
      function DS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: US(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function qS(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t),
          outputFilePath: void 0 !== e.outputFilePath ? bt(e.outputFilePath, Ye.PATH, "output_file_path", t) : void 0
        };
      }
      function NS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AS.RN({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputFilePath: e.outputFilePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function FS(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function US(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new AS.iz({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function LS(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? RS(e.args, t) : void 0,
          result: void 0 !== e.result ? JS(e.result, t) : void 0
        };
      }
      function $S(e, t, r) {
        return new AS.mJ({
          args: void 0 !== e.args ? MS(e.args) : void 0,
          result: void 0 !== e.result ? BS(e.result, t, r) : void 0
        });
      }
      var jS = r(95058);
      function GS(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          revisionId: e.revisionId,
          sectionId: void 0 !== e.sectionId ? bt(e.sectionId, Ye.CODE, "section_id", t) : void 0,
          headSha: e.headSha,
          prUrl: void 0 !== e.prUrl ? bt(e.prUrl, Ye.PATH, "pr_url", t) : void 0
        };
      }
      function zS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jS.pz({
          toolCallId: e.toolCallId,
          revisionId: e.revisionId,
          sectionId: e.sectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          headSha: e.headSha,
          prUrl: e.prUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function WS(e, t) {
        return {
          _privacyMode: t,
          revisions: e.revisions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              revisionId: e.revisionId,
              status: e.status,
              headSha: e.headSha,
              feedback: bt(e.feedback, Ye.CODE, "feedback", t),
              updatedAtMs: e.updatedAtMs,
              isCurrent: e.isCurrent,
              markdown: bt(e.markdown, Ye.CODE, "markdown", t),
              source: e.source,
              prUrl: bt(e.prUrl, Ye.PATH, "pr_url", t),
              editedByBcId: e.editedByBcId
            };
          }(e, t)),
          sectionId: void 0 !== e.sectionId ? bt(e.sectionId, Ye.CODE, "section_id", t) : void 0
        };
      }
      function HS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jS.vj({
          revisions: e.revisions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new jS.R_({
              revisionId: e.revisionId,
              status: e.status,
              headSha: e.headSha,
              feedback: e.feedback.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              updatedAtMs: e.updatedAtMs,
              isCurrent: e.isCurrent,
              markdown: e.markdown.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              source: e.source,
              prUrl: e.prUrl.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              editedByBcId: e.editedByBcId
            });
          }(e, t, r)),
          sectionId: e.sectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function KS(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function VS(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jS.CA({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function YS(e, t) {
        return {
          _privacyMode: t,
          result: QS(e.result, t)
        };
      }
      function QS(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: WS(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: KS(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function XS(e, t, r) {
        return new jS.Ly({
          result: ZS(e.result, t, r)
        });
      }
      function ZS(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: HS(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: VS(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ek(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? GS(e.args, t) : void 0,
          result: void 0 !== e.result ? YS(e.result, t) : void 0
        };
      }
      function tk(e, t, r) {
        return new jS.SQ({
          args: void 0 !== e.args ? zS(e.args, t, r) : void 0,
          result: void 0 !== e.result ? XS(e.result, t, r) : void 0
        });
      }
      var rk = r(58544);
      function nk(e, t) {
        return {
          _privacyMode: t,
          targetDirectory: void 0 !== e.targetDirectory ? bt(e.targetDirectory, Ye.PATH, "target_directory", t) : void 0,
          globPattern: bt(e.globPattern, Ye.PATH, "glob_pattern", t)
        };
      }
      function sk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rk.kt({
          targetDirectory: e.targetDirectory?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          globPattern: e.globPattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ok(e, t) {
        return {
          _privacyMode: t,
          result: ik(e.result, t)
        };
      }
      function ik(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: dk(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: lk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ak(e, t, r) {
        return new rk.g1({
          result: ck(e.result, t, r)
        });
      }
      function ck(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: pk(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: uk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function lk(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function uk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rk.NU({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function dk(e, t) {
        return {
          _privacyMode: t,
          pattern: bt(e.pattern, Ye.PATH, "pattern", t),
          path: bt(e.path, Ye.PATH, "path", t),
          files: e.files.map(e => bt(e, Ye.PATH, "files", t)),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated
        };
      }
      function pk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new rk.wJ({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          files: e.files.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated
        });
      }
      function mk(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? nk(e.args, t) : void 0,
          result: void 0 !== e.result ? ok(e.result, t) : void 0
        };
      }
      function hk(e, t, r) {
        return new rk.FM({
          args: void 0 !== e.args ? sk(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ak(e.result, t, r) : void 0
        });
      }
      var fk = r(53145);
      function gk(e, t) {
        return {
          _privacyMode: t,
          objective: bt(e.objective, Ye.CODE, "objective", t)
        };
      }
      function yk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fk.L4({
          objective: e.objective.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wk(e, t) {
        return {
          _privacyMode: t
        };
      }
      function vk(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function _k(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new fk.uQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function bk(e, t) {
        return {
          _privacyMode: t,
          result: Sk(e.result, t)
        };
      }
      function Sk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: wk(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: vk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kk(e, t, r) {
        return new fk.dl({
          result: xk(e.result, t, r)
        });
      }
      function xk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new fk.XV({}))
            };
          case "error":
            return {
              case: "error",
              value: _k(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ek(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? gk(e.args, t) : void 0,
          result: void 0 !== e.result ? bk(e.result, t) : void 0
        };
      }
      function Ik(e, t, r) {
        return new fk.GS({
          args: void 0 !== e.args ? yk(e.args, t, r) : void 0,
          result: void 0 !== e.result ? kk(e.result, t, r) : void 0
        });
      }
      function Tk(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      function Ck(e, t, r) {
        return new fk._F({
          status: e.status
        });
      }
      function Pk(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      function Ak(e, t) {
        return {
          _privacyMode: t,
          result: Rk(e.result, t)
        };
      }
      function Rk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Pk(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: vk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Mk(e, t, r) {
        return new fk.KD({
          result: Jk(e.result, t, r)
        });
      }
      function Jk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (n = e.value, new fk.ar({
                status: n.status
              }))
            };
          case "error":
            return {
              case: "error",
              value: _k(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function Ok(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Tk(e.args, t) : void 0,
          result: void 0 !== e.result ? Ak(e.result, t) : void 0
        };
      }
      function Bk(e, t, r) {
        return new fk.Ll({
          args: void 0 !== e.args ? Ck(e.args) : void 0,
          result: void 0 !== e.result ? Mk(e.result, t, r) : void 0
        });
      }
      var Dk = r(13574);
      function qk(e, t) {
        return {
          _privacyMode: t,
          decisionLogPath: void 0 !== e.decisionLogPath ? bt(e.decisionLogPath, Ye.PATH, "decision_log_path", t) : void 0,
          logFormat: e.logFormat
        };
      }
      function Nk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Dk.Qq({
          decisionLogPath: e.decisionLogPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          logFormat: e.logFormat
        });
      }
      function Fk(e, t) {
        return {
          _privacyMode: t,
          version: e.version,
          defaultAction: e.defaultAction,
          deny: e.deny,
          allow: e.allow,
          logging: void 0 !== e.logging ? qk(e.logging, t) : void 0
        };
      }
      function Uk(e, t, r) {
        return new Dk.RB({
          version: e.version,
          defaultAction: e.defaultAction,
          deny: e.deny,
          allow: e.allow,
          logging: void 0 !== e.logging ? Nk(e.logging, t, r) : void 0
        });
      }
      function Lk(e, t) {
        return {
          _privacyMode: t,
          type: e.type,
          networkAccess: e.networkAccess,
          additionalReadwritePaths: e.additionalReadwritePaths.map(e => bt(e, Ye.PATH, "additional_readwrite_paths", t)),
          additionalReadonlyPaths: e.additionalReadonlyPaths.map(e => bt(e, Ye.PATH, "additional_readonly_paths", t)),
          debugOutputDir: void 0 !== e.debugOutputDir ? bt(e.debugOutputDir, Ye.PATH, "debug_output_dir", t) : void 0,
          disableTmpWrite: e.disableTmpWrite,
          allowlistEscalated: e.allowlistEscalated,
          enableSharedBuildCache: e.enableSharedBuildCache,
          networkPolicy: void 0 !== e.networkPolicy ? Fk(e.networkPolicy, t) : void 0,
          networkPolicyStrict: e.networkPolicyStrict,
          captureDenies: e.captureDenies,
          skipStatsigDefaults: e.skipStatsigDefaults,
          readBoundary: e.readBoundary,
          additionalReadPaths: e.additionalReadPaths.map(e => bt(e, Ye.PATH, "additional_read_paths", t))
        };
      }
      function $k(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Dk.Mw({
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
          networkPolicy: void 0 !== e.networkPolicy ? Uk(e.networkPolicy, t, r) : void 0,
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
      var jk = r(59903);
      function Gk(e, t) {
        return {
          _privacyMode: t,
          pattern: bt(e.pattern, Ye.CODE, "pattern", t),
          path: void 0 !== e.path ? bt(e.path, Ye.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? bt(e.glob, Ye.PATH, "glob", t) : void 0,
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
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Lk(e.sandboxPolicy, t) : void 0,
          offset: e.offset
        };
      }
      function zk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jk.Qj({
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
          sandboxPolicy: void 0 !== e.sandboxPolicy ? $k(e.sandboxPolicy, t, r) : void 0,
          offset: e.offset
        });
      }
      function Wk(e, t) {
        return {
          _privacyMode: t,
          result: Hk(e.result, t)
        };
      }
      function Hk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Xk(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Yk(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Kk(e, t, r) {
        return new jk.Ud({
          result: Vk(e.result, t, r)
        });
      }
      function Vk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Zk(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Qk(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Yk(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function Qk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jk.ts({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Xk(e, t) {
        return {
          _privacyMode: t,
          pattern: bt(e.pattern, Ye.CODE, "pattern", t),
          path: bt(e.path, Ye.PATH, "path", t),
          outputMode: e.outputMode,
          workspaceResults: new Map(Object.entries(e.workspaceResults).map(([e, r]) => [bt(e, Ye.PATH, "workspace_results", t), ex(r, t)])),
          activeEditorResult: void 0 !== e.activeEditorResult ? ex(e.activeEditorResult, t) : void 0
        };
      }
      function Zk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jk._0({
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
          }), rx(o, t, r)])),
          activeEditorResult: void 0 !== e.activeEditorResult ? rx(e.activeEditorResult, t, r) : void 0
        });
      }
      function ex(e, t) {
        return {
          _privacyMode: t,
          result: tx(e.result, t)
        };
      }
      function tx(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "count":
            return {
              case: "count",
              value: sx(e.value, t)
            };
          case "files":
            return {
              case: "files",
              value: ix(e.value, t)
            };
          case "content":
            return {
              case: "content",
              value: cx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rx(e, t, r) {
        return new jk.vD({
          result: nx(e.result, t, r)
        });
      }
      function nx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "count":
            return {
              case: "count",
              value: ox(e.value, t, r)
            };
          case "files":
            return {
              case: "files",
              value: ax(e.value, t, r)
            };
          case "content":
            return {
              case: "content",
              value: lx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function sx(e, t) {
        return {
          _privacyMode: t,
          counts: e.counts.map(e => function (e, t) {
            return {
              _privacyMode: t,
              file: bt(e.file, Ye.PATH, "file", t),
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
      function ox(e, t, r) {
        return new jk.xA({
          counts: e.counts.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new jk.sS({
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
      function ix(e, t) {
        return {
          _privacyMode: t,
          files: e.files.map(e => bt(e, Ye.PATH, "files", t)),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        };
      }
      function ax(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new jk.T7({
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
      function cx(e, t) {
        return {
          _privacyMode: t,
          matches: e.matches.map(e => function (e, t) {
            return {
              _privacyMode: t,
              file: bt(e.file, Ye.PATH, "file", t),
              matches: e.matches.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  lineNumber: e.lineNumber,
                  content: bt(e.content, Ye.CODE, "content", t),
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
      function lx(e, t, r) {
        return new jk.Zp({
          matches: e.matches.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new jk.uI({
              file: e.file.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              matches: e.matches.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new jk.dx({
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
      var ux = r(15354);
      function dx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Gk(e.args, t) : void 0,
          result: void 0 !== e.result ? Wk(e.result, t) : void 0
        };
      }
      function px(e, t, r) {
        return new ux.j({
          args: void 0 !== e.args ? zk(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Kk(e.result, t, r) : void 0
        });
      }
      var mx = r(21180);
      function hx(e, t) {
        return {
          _privacyMode: t,
          hookEventName: e.hookEventName,
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function fx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new mx.C({
          hookEventName: e.hookEventName,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var gx = r(72730);
      function yx(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          ignore: e.ignore.map(e => bt(e, Ye.PATH, "ignore", t)),
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Lk(e.sandboxPolicy, t) : void 0,
          timeoutMs: e.timeoutMs
        };
      }
      function wx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new gx.xe({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          ignore: e.ignore.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? $k(e.sandboxPolicy, t, r) : void 0,
          timeoutMs: e.timeoutMs
        });
      }
      function vx(e, t) {
        return {
          _privacyMode: t,
          result: _x(e.result, t)
        };
      }
      function _x(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kx(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Tx(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Px(e.value, t)
            };
          case "timeout":
            return {
              case: "timeout",
              value: Rx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bx(e, t, r) {
        return new gx.fv({
          result: Sx(e.result, t, r)
        });
      }
      function Sx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: xx(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: Cx(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: Ax(e.value, t, r)
            };
          case "timeout":
            return {
              case: "timeout",
              value: Mx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function kx(e, t) {
        return {
          _privacyMode: t,
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Ex(e.directoryTreeRoot, t) : void 0
        };
      }
      function xx(e, t, r) {
        return new gx.PC({
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? Ix(e.directoryTreeRoot, t, r) : void 0
        });
      }
      function Ex(e, t) {
        return {
          _privacyMode: t,
          absPath: bt(e.absPath, Ye.PATH, "abs_path", t),
          childrenDirs: e.childrenDirs.map(e => Ex(e, t)),
          childrenFiles: e.childrenFiles.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: bt(e.name, Ye.PATH, "name", t),
              terminalMetadata: void 0 !== e.terminalMetadata ? Jx(e.terminalMetadata, t) : void 0
            };
          }(e, t)),
          childrenWereProcessed: e.childrenWereProcessed,
          fullSubtreeExtensionCounts: new Map(Object.entries(e.fullSubtreeExtensionCounts)),
          numFiles: e.numFiles
        };
      }