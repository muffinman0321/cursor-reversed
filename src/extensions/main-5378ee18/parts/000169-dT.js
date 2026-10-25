function dT(e, t, r) {
        return new cT.VM({
          server: e.server,
          toolName: e.toolName,
          pattern: e.pattern,
          toolCallId: e.toolCallId
        });
      }
      function pT(e, t) {
        return {
          _privacyMode: t,
          result: hT(e.result, t)
        };
      }
      function hT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: gT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: vT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mT(e, t, r) {
        return new cT.Al({
          result: fT(e.result, t, r)
        });
      }
      function fT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: yT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: wT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gT(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t),
          outputFilePath: void 0 !== e.outputFilePath ? br(e.outputFilePath, Vt.PATH, "output_file_path", t) : void 0
        };
      }
      function yT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new cT.RN({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputFilePath: e.outputFilePath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function vT(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function wT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new cT.iz({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function bT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? uT(e.args, t) : void 0,
          result: void 0 !== e.result ? pT(e.result, t) : void 0
        };
      }
      function _T(e, t, r) {
        return new cT.mJ({
          args: void 0 !== e.args ? dT(e.args) : void 0,
          result: void 0 !== e.result ? mT(e.result, t, r) : void 0
        });
      }
      var ST = r(95058);
      function xT(e, t) {
        return {
          _privacyMode: t,
          toolCallId: e.toolCallId,
          revisionId: e.revisionId,
          sectionId: void 0 !== e.sectionId ? br(e.sectionId, Vt.CODE, "section_id", t) : void 0,
          headSha: e.headSha,
          prUrl: void 0 !== e.prUrl ? br(e.prUrl, Vt.PATH, "pr_url", t) : void 0
        };
      }
      function kT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ST.pz({
          toolCallId: e.toolCallId,
          revisionId: e.revisionId,
          sectionId: e.sectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          headSha: e.headSha,
          prUrl: e.prUrl?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function TT(e, t) {
        return {
          _privacyMode: t,
          revisions: e.revisions.map(e => function (e, t) {
            return {
              _privacyMode: t,
              revisionId: e.revisionId,
              status: e.status,
              headSha: e.headSha,
              feedback: br(e.feedback, Vt.CODE, "feedback", t),
              updatedAtMs: e.updatedAtMs,
              isCurrent: e.isCurrent,
              markdown: br(e.markdown, Vt.CODE, "markdown", t),
              source: e.source,
              prUrl: br(e.prUrl, Vt.PATH, "pr_url", t),
              editedByBcId: e.editedByBcId
            };
          }(e, t)),
          sectionId: void 0 !== e.sectionId ? br(e.sectionId, Vt.CODE, "section_id", t) : void 0
        };
      }
      function ET(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ST.vj({
          revisions: e.revisions.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new ST.R_({
              revisionId: e.revisionId,
              status: e.status,
              headSha: e.headSha,
              feedback: e.feedback.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              updatedAtMs: e.updatedAtMs,
              isCurrent: e.isCurrent,
              markdown: e.markdown.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              source: e.source,
              prUrl: e.prUrl.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              editedByBcId: e.editedByBcId
            });
          }(e, t, r)),
          sectionId: e.sectionId?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function CT(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function IT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new ST.CA({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function AT(e, t) {
        return {
          _privacyMode: t,
          result: PT(e.result, t)
        };
      }
      function PT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: TT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: CT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function MT(e, t, r) {
        return new ST.Ly({
          result: RT(e.result, t, r)
        });
      }
      function RT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ET(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: IT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? xT(e.args, t) : void 0,
          result: void 0 !== e.result ? AT(e.result, t) : void 0
        };
      }
      function DT(e, t, r) {
        return new ST.SQ({
          args: void 0 !== e.args ? kT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? MT(e.result, t, r) : void 0
        });
      }
      var NT = r(58544);
      function FT(e, t) {
        return {
          _privacyMode: t,
          targetDirectory: void 0 !== e.targetDirectory ? br(e.targetDirectory, Vt.PATH, "target_directory", t) : void 0,
          globPattern: br(e.globPattern, Vt.PATH, "glob_pattern", t)
        };
      }
      function LT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new NT.kt({
          targetDirectory: e.targetDirectory?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          globPattern: e.globPattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function UT(e, t) {
        return {
          _privacyMode: t,
          result: BT(e.result, t)
        };
      }
      function BT(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: zT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: jT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $T(e, t, r) {
        return new NT.g1({
          result: qT(e.result, t, r)
        });
      }
      function qT(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: HT(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: JT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function jT(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function JT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new NT.NU({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function zT(e, t) {
        return {
          _privacyMode: t,
          pattern: br(e.pattern, Vt.PATH, "pattern", t),
          path: br(e.path, Vt.PATH, "path", t),
          files: e.files.map(e => br(e, Vt.PATH, "files", t)),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated
        };
      }
      function HT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new NT.wJ({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          files: e.files.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated
        });
      }
      function WT(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? FT(e.args, t) : void 0,
          result: void 0 !== e.result ? UT(e.result, t) : void 0
        };
      }
      function GT(e, t, r) {
        return new NT.FM({
          args: void 0 !== e.args ? LT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? $T(e.result, t, r) : void 0
        });
      }
      var YT = r(53145);
      function VT(e, t) {
        return {
          _privacyMode: t,
          objective: br(e.objective, Vt.CODE, "objective", t)
        };
      }
      function KT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new YT.L4({
          objective: e.objective.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ZT(e, t) {
        return {
          _privacyMode: t
        };
      }
      function XT(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function QT(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new YT.uQ({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function eE(e, t) {
        return {
          _privacyMode: t,
          result: tE(e.result, t)
        };
      }
      function tE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ZT(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: XT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function rE(e, t, r) {
        return new YT.dl({
          result: nE(e.result, t, r)
        });
      }
      function nE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new YT.XV({}))
            };
          case "error":
            return {
              case: "error",
              value: QT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? VT(e.args, t) : void 0,
          result: void 0 !== e.result ? eE(e.result, t) : void 0
        };
      }
      function sE(e, t, r) {
        return new YT.GS({
          args: void 0 !== e.args ? KT(e.args, t, r) : void 0,
          result: void 0 !== e.result ? rE(e.result, t, r) : void 0
        });
      }
      function iE(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      function aE(e, t, r) {
        return new YT._F({
          status: e.status
        });
      }
      function lE(e, t) {
        return {
          _privacyMode: t,
          status: e.status
        };
      }
      function cE(e, t) {
        return {
          _privacyMode: t,
          result: uE(e.result, t)
        };
      }
      function uE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lE(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: XT(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function dE(e, t, r) {
        return new YT.KD({
          result: pE(e.result, t, r)
        });
      }
      function pE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (n = e.value, new YT.ar({
                status: n.status
              }))
            };
          case "error":
            return {
              case: "error",
              value: QT(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function hE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? iE(e.args, t) : void 0,
          result: void 0 !== e.result ? cE(e.result, t) : void 0
        };
      }
      function mE(e, t, r) {
        return new YT.Ll({
          args: void 0 !== e.args ? aE(e.args) : void 0,
          result: void 0 !== e.result ? dE(e.result, t, r) : void 0
        });
      }
      function fE(e, t) {
        return {
          _privacyMode: t,
          decisionLogPath: void 0 !== e.decisionLogPath ? br(e.decisionLogPath, Vt.PATH, "decision_log_path", t) : void 0,
          logFormat: e.logFormat
        };
      }
      function gE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new B.Qq({
          decisionLogPath: e.decisionLogPath?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          logFormat: e.logFormat
        });
      }
      function yE(e, t) {
        return {
          _privacyMode: t,
          version: e.version,
          defaultAction: e.defaultAction,
          deny: e.deny,
          allow: e.allow,
          logging: void 0 !== e.logging ? fE(e.logging, t) : void 0
        };
      }
      function vE(e, t, r) {
        return new B.RB({
          version: e.version,
          defaultAction: e.defaultAction,
          deny: e.deny,
          allow: e.allow,
          logging: void 0 !== e.logging ? gE(e.logging, t, r) : void 0
        });
      }
      function wE(e, t) {
        return {
          _privacyMode: t,
          type: e.type,
          networkAccess: e.networkAccess,
          additionalReadwritePaths: e.additionalReadwritePaths.map(e => br(e, Vt.PATH, "additional_readwrite_paths", t)),
          additionalReadonlyPaths: e.additionalReadonlyPaths.map(e => br(e, Vt.PATH, "additional_readonly_paths", t)),
          debugOutputDir: void 0 !== e.debugOutputDir ? br(e.debugOutputDir, Vt.PATH, "debug_output_dir", t) : void 0,
          disableTmpWrite: e.disableTmpWrite,
          allowlistEscalated: e.allowlistEscalated,
          enableSharedBuildCache: e.enableSharedBuildCache,
          networkPolicy: void 0 !== e.networkPolicy ? yE(e.networkPolicy, t) : void 0,
          networkPolicyStrict: e.networkPolicyStrict,
          captureDenies: e.captureDenies,
          skipStatsigDefaults: e.skipStatsigDefaults,
          readBoundary: e.readBoundary,
          additionalReadPaths: e.additionalReadPaths.map(e => br(e, Vt.PATH, "additional_read_paths", t))
        };
      }
      function bE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new B.Mw({
          type: e.type,
          networkAccess: e.networkAccess,
          additionalReadwritePaths: e.additionalReadwritePaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          additionalReadonlyPaths: e.additionalReadonlyPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          debugOutputDir: e.debugOutputDir?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          disableTmpWrite: e.disableTmpWrite,
          allowlistEscalated: e.allowlistEscalated,
          enableSharedBuildCache: e.enableSharedBuildCache,
          networkPolicy: void 0 !== e.networkPolicy ? vE(e.networkPolicy, t, r) : void 0,
          networkPolicyStrict: e.networkPolicyStrict,
          captureDenies: e.captureDenies,
          skipStatsigDefaults: e.skipStatsigDefaults,
          readBoundary: e.readBoundary,
          additionalReadPaths: e.additionalReadPaths.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }))
        });
      }
      var _E = r(59903);
      function SE(e, t) {
        return {
          _privacyMode: t,
          pattern: br(e.pattern, Vt.CODE, "pattern", t),
          path: void 0 !== e.path ? br(e.path, Vt.PATH, "path", t) : void 0,
          glob: void 0 !== e.glob ? br(e.glob, Vt.PATH, "glob", t) : void 0,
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
          sandboxPolicy: void 0 !== e.sandboxPolicy ? wE(e.sandboxPolicy, t) : void 0,
          offset: e.offset
        };
      }
      function xE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new _E.Qj({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          path: e.path?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          glob: e.glob?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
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
          sandboxPolicy: void 0 !== e.sandboxPolicy ? bE(e.sandboxPolicy, t, r) : void 0,
          offset: e.offset
        });
      }
      function kE(e, t) {
        return {
          _privacyMode: t,
          result: TE(e.result, t)
        };
      }
      function TE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: PE(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: IE(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function EE(e, t, r) {
        return new _E.Ud({
          result: CE(e.result, t, r)
        });
      }
      function CE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ME(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: AE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function IE(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function AE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new _E.ts({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function PE(e, t) {
        return {
          _privacyMode: t,
          pattern: br(e.pattern, Vt.CODE, "pattern", t),
          path: br(e.path, Vt.PATH, "path", t),
          outputMode: e.outputMode,
          workspaceResults: new Map(Object.entries(e.workspaceResults).map(([e, r]) => [br(e, Vt.PATH, "workspace_results", t), RE(r, t)])),
          activeEditorResult: void 0 !== e.activeEditorResult ? RE(e.activeEditorResult, t) : void 0
        };
      }
      function ME(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new _E._0({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputMode: e.outputMode,
          workspaceResults: Object.fromEntries(Array.from(e.workspaceResults.entries()).map(([e, s]) => [e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }), DE(s, t, r)])),
          activeEditorResult: void 0 !== e.activeEditorResult ? DE(e.activeEditorResult, t, r) : void 0
        });
      }
      function RE(e, t) {
        return {
          _privacyMode: t,
          result: OE(e.result, t)
        };
      }
      function OE(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "count":
            return {
              case: "count",
              value: FE(e.value, t)
            };
          case "files":
            return {
              case: "files",
              value: UE(e.value, t)
            };
          case "content":
            return {
              case: "content",
              value: $E(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DE(e, t, r) {
        return new _E.vD({
          result: NE(e.result, t, r)
        });
      }
      function NE(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "count":
            return {
              case: "count",
              value: LE(e.value, t, r)
            };
          case "files":
            return {
              case: "files",
              value: BE(e.value, t, r)
            };
          case "content":
            return {
              case: "content",
              value: qE(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FE(e, t) {
        return {
          _privacyMode: t,
          counts: e.counts.map(e => function (e, t) {
            return {
              _privacyMode: t,
              file: br(e.file, Vt.PATH, "file", t),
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
      function LE(e, t, r) {
        return new _E.xA({
          counts: e.counts.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new _E.sS({
              file: e.file.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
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
      function UE(e, t) {
        return {
          _privacyMode: t,
          files: e.files.map(e => br(e, Vt.PATH, "files", t)),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        };
      }
      function BE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new _E.T7({
          files: e.files.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          totalFiles: e.totalFiles,
          clientTruncated: e.clientTruncated,
          ripgrepTruncated: e.ripgrepTruncated,
          headLimitApplied: e.headLimitApplied,
          offsetApplied: e.offsetApplied
        });
      }
      function $E(e, t) {
        return {
          _privacyMode: t,
          matches: e.matches.map(e => function (e, t) {
            return {
              _privacyMode: t,
              file: br(e.file, Vt.PATH, "file", t),
              matches: e.matches.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  lineNumber: e.lineNumber,
                  content: br(e.content, Vt.CODE, "content", t),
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
      function qE(e, t, r) {
        return new _E.Zp({
          matches: e.matches.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new _E.uI({
              file: e.file.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              matches: e.matches.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  o = r?.enforcing;
                return new _E.dx({
                  lineNumber: e.lineNumber,
                  content: e.content.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: o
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
      var jE = r(15354);
      function JE(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? SE(e.args, t) : void 0,
          result: void 0 !== e.result ? kE(e.result, t) : void 0
        };
      }
      function zE(e, t, r) {
        return new jE.j({
          args: void 0 !== e.args ? xE(e.args, t, r) : void 0,
          result: void 0 !== e.result ? EE(e.result, t, r) : void 0
        });
      }
      var HE = r(21180);
      function WE(e, t) {
        return {
          _privacyMode: t,
          hookEventName: e.hookEventName,
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function GE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new HE.C({
          hookEventName: e.hookEventName,
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function YE(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          ignore: e.ignore.map(e => br(e, Vt.PATH, "ignore", t)),
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? wE(e.sandboxPolicy, t) : void 0,
          timeoutMs: e.timeoutMs
        };
      }
      function VE(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new j.xe({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          ignore: e.ignore.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          toolCallId: e.toolCallId,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? bE(e.sandboxPolicy, t, r) : void 0,
          timeoutMs: e.timeoutMs
        });
      }
      function KE(e, t) {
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
              value: oC(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: iC(e.value, t)
            };
          case "timeout":
            return {
              case: "timeout",
              value: lC(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function XE(e, t, r) {
        return new j.fv({
          result: QE(e.result, t, r)
        });
      }
      function QE(e, t, r) {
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
              value: sC(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: aC(e.value, t, r)
            };
          case "timeout":
            return {
              case: "timeout",
              value: cC(e.value, t, r)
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
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? rC(e.directoryTreeRoot, t) : void 0
        };
      }
      function tC(e, t, r) {
        return new j.PC({
          directoryTreeRoot: void 0 !== e.directoryTreeRoot ? nC(e.directoryTreeRoot, t, r) : void 0
        });
      }
      function rC(e, t) {
        return {
          _privacyMode: t,
          absPath: br(e.absPath, Vt.PATH, "abs_path", t),
          childrenDirs: e.childrenDirs.map(e => rC(e, t)),
          childrenFiles: e.childrenFiles.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: br(e.name, Vt.PATH, "name", t),
              terminalMetadata: void 0 !== e.terminalMetadata ? uC(e.terminalMetadata, t) : void 0
            };
          }(e, t)),
          childrenWereProcessed: e.childrenWereProcessed,
          fullSubtreeExtensionCounts: new Map(Object.entries(e.fullSubtreeExtensionCounts)),
          numFiles: e.numFiles
        };
      }