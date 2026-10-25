function RR(e, t, r) {
        return new vR.ge({
          args: void 0 !== e.args ? SR(e.args, t, r) : void 0,
          result: void 0 !== e.result ? AR(e.result, t, r) : void 0
        });
      }
      function OR(e, t) {
        return {
          _privacyMode: t,
          mode: e.mode,
          toolCallId: e.toolCallId,
          saveAsFilename: void 0 !== e.saveAsFilename ? br(e.saveAsFilename, Vt.PATH, "save_as_filename", t) : void 0
        };
      }
      function DR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new D.zH({
          mode: e.mode,
          toolCallId: e.toolCallId,
          saveAsFilename: e.saveAsFilename?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function NR(e, t) {
        return {
          _privacyMode: t,
          result: FR(e.result, t)
        };
      }
      function FR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "startSuccess":
            return {
              case: "startSuccess",
              value: BR(e.value, t)
            };
          case "saveSuccess":
            return {
              case: "saveSuccess",
              value: qR(e.value, t)
            };
          case "discardSuccess":
            return {
              case: "discardSuccess",
              value: JR(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: HR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function LR(e, t, r) {
        return new D.Tj({
          result: UR(e.result, t, r)
        });
      }
      function UR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "startSuccess":
            return {
              case: "startSuccess",
              value: $R(e.value, t, r)
            };
          case "saveSuccess":
            return {
              case: "saveSuccess",
              value: jR(e.value, t, r)
            };
          case "discardSuccess":
            return {
              case: "discardSuccess",
              value: zR(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: WR(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function BR(e, t) {
        return {
          _privacyMode: t,
          wasPriorRecordingCancelled: e.wasPriorRecordingCancelled,
          wasSaveAsFilenameIgnored: e.wasSaveAsFilenameIgnored
        };
      }
      function $R(e, t, r) {
        return new D.T4({
          wasPriorRecordingCancelled: e.wasPriorRecordingCancelled,
          wasSaveAsFilenameIgnored: e.wasSaveAsFilenameIgnored
        });
      }
      function qR(e, t) {
        return {
          _privacyMode: t,
          path: br(e.path, Vt.PATH, "path", t),
          recordingDurationMs: e.recordingDurationMs,
          requestedFilePathRejectedReason: e.requestedFilePathRejectedReason
        };
      }
      function jR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new D.ol({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          recordingDurationMs: e.recordingDurationMs,
          requestedFilePathRejectedReason: e.requestedFilePathRejectedReason
        });
      }
      function JR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function zR(e, t, r) {
        return new D.N8({});
      }
      function HR(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function WR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new D.yH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      var GR = r(35110);
      function YR(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? OR(e.args, t) : void 0,
          result: void 0 !== e.result ? NR(e.result, t) : void 0
        };
      }
      function VR(e, t, r) {
        return new GR.q({
          args: void 0 !== e.args ? DR(e.args, t, r) : void 0,
          result: void 0 !== e.result ? LR(e.result, t, r) : void 0
        });
      }
      var KR = r(95621);
      function ZR(e, t) {
        return {
          _privacyMode: t,
          unexpectedActionOutcomes: br(e.unexpectedActionOutcomes, Vt.CODE, "unexpected_action_outcomes", t),
          relevantInstructions: br(e.relevantInstructions, Vt.CODE, "relevant_instructions", t),
          scenarioAnalysis: br(e.scenarioAnalysis, Vt.CODE, "scenario_analysis", t),
          criticalSynthesis: br(e.criticalSynthesis, Vt.CODE, "critical_synthesis", t),
          nextSteps: br(e.nextSteps, Vt.CODE, "next_steps", t),
          toolCallId: e.toolCallId
        };
      }
      function XR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new KR.fQ({
          unexpectedActionOutcomes: e.unexpectedActionOutcomes.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          relevantInstructions: e.relevantInstructions.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          scenarioAnalysis: e.scenarioAnalysis.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          criticalSynthesis: e.criticalSynthesis.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          nextSteps: e.nextSteps.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          toolCallId: e.toolCallId
        });
      }
      function QR(e, t) {
        return {
          _privacyMode: t,
          result: eO(e.result, t)
        };
      }
      function eO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: sO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tO(e, t, r) {
        return new KR.V$({
          result: rO(e.result, t, r)
        });
      }
      function rO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: oO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: iO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nO(e, t) {
        return {
          _privacyMode: t
        };
      }
      function oO(e, t, r) {
        return new KR.xq({});
      }
      function sO(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function iO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new KR.ML({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function aO(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ZR(e.args, t) : void 0,
          result: void 0 !== e.result ? QR(e.result, t) : void 0
        };
      }
      function lO(e, t, r) {
        return new KR.YF({
          args: void 0 !== e.args ? XR(e.args, t, r) : void 0,
          result: void 0 !== e.result ? tO(e.result, t, r) : void 0
        });
      }
      var cO = r(23476);
      function uO(e, t) {
        return {
          _privacyMode: t,
          installScript: br(e.installScript, Vt.CODE, "install_script", t),
          dockerfileContents: br(e.dockerfileContents, Vt.CODE, "dockerfile_contents", t)
        };
      }
      function dO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new cO.ec({
          installScript: e.installScript.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          dockerfileContents: e.dockerfileContents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function pO(e, t) {
        return {
          _privacyMode: t,
          config: void 0 !== e.config ? uO(e.config, t) : void 0,
          mode: e.mode,
          checkoutRefOverrides: e.checkoutRefOverrides.map(e => function (e, t) {
            return {
              _privacyMode: t,
              repoUrl: br(e.repoUrl, Vt.PATH, "repo_url", t),
              ref: br(e.ref, Vt.PATH, "ref", t)
            };
          }(e, t))
        };
      }
      function hO(e, t, r) {
        return new cO.TO({
          config: void 0 !== e.config ? dO(e.config, t, r) : void 0,
          mode: e.mode,
          checkoutRefOverrides: e.checkoutRefOverrides.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new cO.u1({
              repoUrl: e.repoUrl.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              ref: e.ref.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function mO(e, t) {
        return {
          _privacyMode: t,
          setupLogs: br(e.setupLogs, Vt.CODE, "setup_logs", t)
        };
      }
      function fO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new cO.fv({
          setupLogs: e.setupLogs.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function gO(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t),
          setupLogs: br(e.setupLogs, Vt.CODE, "setup_logs", t)
        };
      }
      function yO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new cO.uq({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          setupLogs: e.setupLogs.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function vO(e, t) {
        return {
          _privacyMode: t,
          result: wO(e.result, t)
        };
      }
      function wO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: mO(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: gO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bO(e, t, r) {
        return new cO.dV({
          result: _O(e.result, t, r)
        });
      }
      function _O(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fO(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: yO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function SO(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? pO(e.args, t) : void 0,
          result: void 0 !== e.result ? vO(e.result, t) : void 0,
          associatedPodKey: e.associatedPodKey
        };
      }
      function xO(e, t, r) {
        return new cO.us({
          args: void 0 !== e.args ? hO(e.args, t, r) : void 0,
          result: void 0 !== e.result ? bO(e.result, t, r) : void 0,
          associatedPodKey: e.associatedPodKey
        });
      }
      function kO(e, t) {
        return {
          _privacyMode: t,
          associatedPodKey: e.associatedPodKey
        };
      }
      var TO = r(28689);
      function EO(e, t) {
        return {
          _privacyMode: t,
          title: br(e.title, Vt.CODE, "title", t),
          file: br(e.file, Vt.PATH, "file", t),
          startLine: e.startLine,
          endLine: e.endLine,
          description: br(e.description, Vt.CODE, "description", t),
          severity: e.severity,
          category: e.category,
          rationale: br(e.rationale, Vt.CODE, "rationale", t)
        };
      }
      function CO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new TO.iv({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          file: e.file.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          startLine: e.startLine,
          endLine: e.endLine,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          severity: e.severity,
          category: e.category,
          rationale: e.rationale.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function IO(e, t) {
        return {
          _privacyMode: t,
          output: br(e.output, Vt.CODE, "output", t)
        };
      }
      function AO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new TO.I6({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function PO(e, t) {
        return {
          _privacyMode: t,
          errorMessage: br(e.errorMessage, Vt.CODE, "error_message", t)
        };
      }
      function MO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new TO.Tu({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function RO(e, t) {
        return {
          _privacyMode: t,
          result: OO(e.result, t)
        };
      }
      function OO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: IO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: PO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function DO(e, t, r) {
        return new TO.Uk({
          result: NO(e.result, t, r)
        });
      }
      function NO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: AO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: MO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function FO(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? EO(e.args, t) : void 0,
          result: void 0 !== e.result ? RO(e.result, t) : void 0
        };
      }
      function LO(e, t, r) {
        return new TO.FW({
          args: void 0 !== e.args ? CO(e.args, t, r) : void 0,
          result: void 0 !== e.result ? DO(e.result, t, r) : void 0
        });
      }
      function UO(e, t) {
        return {
          _privacyMode: t,
          bugId: e.bugId,
          bugTitle: br(e.bugTitle, Vt.CODE, "bug_title", t),
          verdict: e.verdict,
          explanation: br(e.explanation, Vt.CODE, "explanation", t),
          severity: e.severity
        };
      }
      function BO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new z.Y6({
          bugId: e.bugId,
          bugTitle: e.bugTitle.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          verdict: e.verdict,
          explanation: e.explanation.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          severity: e.severity
        });
      }
      function $O(e, t) {
        return {
          _privacyMode: t,
          summary: br(e.summary, Vt.CODE, "summary", t),
          results: e.results.map(e => UO(e, t))
        };
      }
      function qO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new z.p4({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          results: e.results.map(e => BO(e, t, r))
        });
      }
      function jO(e, t) {
        return {
          _privacyMode: t,
          results: e.results.map(e => UO(e, t))
        };
      }
      function JO(e, t, r) {
        return new z.RH({
          results: e.results.map(e => BO(e, t, r))
        });
      }
      function zO(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function HO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new z.q3({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function WO(e, t) {
        return {
          _privacyMode: t,
          result: GO(e.result, t)
        };
      }
      function GO(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: jO(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: zO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function YO(e, t, r) {
        return new z.Ht({
          result: VO(e.result, t, r)
        });
      }
      function VO(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: JO(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: HO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KO(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? $O(e.args, t) : void 0,
          result: void 0 !== e.result ? WO(e.result, t) : void 0
        };
      }
      function ZO(e, t, r) {
        return new z.U_({
          args: void 0 !== e.args ? qO(e.args, t, r) : void 0,
          result: void 0 !== e.result ? YO(e.result, t, r) : void 0
        });
      }
      var XO = r(83133);
      function QO(e, t) {
        return {
          _privacyMode: t,
          fullPath: br(e.fullPath, Vt.PATH, "full_path", t),
          content: br(e.content, Vt.CODE, "content", t),
          description: br(e.description, Vt.CODE, "description", t),
          parseError: void 0 !== e.parseError ? br(e.parseError, Vt.CODE, "parse_error", t) : void 0,
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          gitRemoteOrigin: void 0 !== e.gitRemoteOrigin ? br(e.gitRemoteOrigin, Vt.PATH, "git_remote_origin", t) : void 0,
          disableModelInvocation: e.disableModelInvocation,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          globs: e.globs.map(e => br(e, Vt.PATH, "globs", t)),
          scopedTo: e.scopedTo,
          argumentHint: br(e.argumentHint, Vt.CODE, "argument_hint", t),
          disableUserInvocation: e.disableUserInvocation
        };
      }
      function eD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new XO.N({
          fullPath: e.fullPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          parseError: e.parseError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          gitRemoteOrigin: e.gitRemoteOrigin?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          disableModelInvocation: e.disableModelInvocation,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          globs: e.globs.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          scopedTo: e.scopedTo,
          argumentHint: e.argumentHint.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          disableUserInvocation: e.disableUserInvocation
        });
      }
      var tD = r(91881);
      function rD(e, t) {
        return {
          _privacyMode: t,
          type: nD(e.type, t)
        };
      }
      function nD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "unspecified":
            return {
              case: "unspecified",
              value: iD(e.value, t)
            };
          case "computerUse":
            return {
              case: "computerUse",
              value: lD(e.value, t)
            };
          case "custom":
            return {
              case: "custom",
              value: ID(e.value, t)
            };
          case "explore":
            return {
              case: "explore",
              value: uD(e.value, t)
            };
          case "mediaReview":
            return {
              case: "mediaReview",
              value: pD(e.value, t)
            };
          case "bash":
            return {
              case: "bash",
              value: mD(e.value, t)
            };
          case "browserUse":
            return {
              case: "browserUse",
              value: vD(e.value, t)
            };
          case "shell":
            return {
              case: "shell",
              value: gD(e.value, t)
            };
          case "vmSetupHelper":
            return {
              case: "vmSetupHelper",
              value: bD(e.value, t)
            };
          case "debug":
            return {
              case: "debug",
              value: SD(e.value, t)
            };
          case "cursorGuide":
            return {
              case: "cursorGuide",
              value: kD(e.value, t)
            };
          case "watchVideo":
            return {
              case: "watchVideo",
              value: ED(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oD(e, t, r) {
        return new q._L({
          type: sD(e.type, t, r)
        });
      }
      function sD(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "unspecified":
            return {
              case: "unspecified",
              value: aD(e.value, t, r)
            };
          case "computerUse":
            return {
              case: "computerUse",
              value: cD(e.value, t, r)
            };
          case "custom":
            return {
              case: "custom",
              value: AD(e.value, t, r)
            };
          case "explore":
            return {
              case: "explore",
              value: dD(e.value, t, r)
            };
          case "mediaReview":
            return {
              case: "mediaReview",
              value: hD(e.value, t, r)
            };
          case "bash":
            return {
              case: "bash",
              value: fD(e.value, t, r)
            };
          case "browserUse":
            return {
              case: "browserUse",
              value: wD(e.value, t, r)
            };
          case "shell":
            return {
              case: "shell",
              value: yD(e.value, t, r)
            };
          case "vmSetupHelper":
            return {
              case: "vmSetupHelper",
              value: _D(e.value, t, r)
            };
          case "debug":
            return {
              case: "debug",
              value: xD(e.value, t, r)
            };
          case "cursorGuide":
            return {
              case: "cursorGuide",
              value: TD(e.value, t, r)
            };
          case "watchVideo":
            return {
              case: "watchVideo",
              value: CD(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function aD(e, t, r) {
        return new q.p_({});
      }
      function lD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function cD(e, t, r) {
        return new q._x({});
      }
      function uD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function dD(e, t, r) {
        return new q.$j({});
      }
      function pD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function hD(e, t, r) {
        return new q.aF({});
      }
      function mD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function fD(e, t, r) {
        return new q.IR({});
      }
      function gD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function yD(e, t, r) {
        return new q.cr({});
      }
      function vD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function wD(e, t, r) {
        return new q.zn({});
      }
      function bD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function _D(e, t, r) {
        return new q.iq({});
      }
      function SD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function xD(e, t, r) {
        return new q.l0({});
      }
      function kD(e, t) {
        return {
          _privacyMode: t
        };
      }
      function TD(e, t, r) {
        return new q.sx({});
      }
      function ED(e, t) {
        return {
          _privacyMode: t
        };
      }
      function CD(e, t, r) {
        return new q.cl({});
      }
      function ID(e, t) {
        return {
          _privacyMode: t,
          name: e.name
        };
      }
      function AD(e, t, r) {
        return new q.Bk({
          name: e.name
        });
      }
      var PD = r(38427);
      function MD(e, t) {
        return {
          _privacyMode: t,
          spec: RD(e.spec, t)
        };
      }
      function RD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "replace":
            return {
              case: "replace",
              value: br(e.value, Vt.CODE, "replace", t)
            };
          case "append":
            return {
              case: "append",
              value: br(e.value, Vt.CODE, "append", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OD(e, t, r) {
        return new PD.$({
          spec: DD(e.spec, t, r)
        });
      }
      function DD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "replace":
            return {
              case: "replace",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          case "append":
            return {
              case: "append",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ND(e, t) {
        return {
          _privacyMode: t,
          osVersion: e.osVersion,
          workspacePaths: e.workspacePaths.map(e => br(e, Vt.PATH, "workspace_paths", t)),
          shell: e.shell,
          sandboxEnabled: e.sandboxEnabled,
          terminalsFolder: br(e.terminalsFolder, Vt.PATH, "terminals_folder", t),
          agentSharedNotesFolder: br(e.agentSharedNotesFolder, Vt.PATH, "agent_shared_notes_folder", t),
          agentConversationNotesFolder: br(e.agentConversationNotesFolder, Vt.PATH, "agent_conversation_notes_folder", t),
          timeZone: e.timeZone,
          projectFolder: br(e.projectFolder, Vt.PATH, "project_folder", t),
          agentTranscriptsFolder: br(e.agentTranscriptsFolder, Vt.PATH, "agent_transcripts_folder", t),
          artifactsFolder: void 0 !== e.artifactsFolder ? br(e.artifactsFolder, Vt.PATH, "artifacts_folder", t) : void 0,
          sandboxSupported: e.sandboxSupported,
          sandboxNetworkHasDefaults: e.sandboxNetworkHasDefaults,
          sandboxNetworkExplicitAllowlist: e.sandboxNetworkExplicitAllowlist,
          secretRedactionEnabled: e.secretRedactionEnabled,
          computerUseSupported: e.computerUseSupported,
          isWorkingDirHomeDir: e.isWorkingDirHomeDir,
          processWorkingDirectory: void 0 !== e.processWorkingDirectory ? br(e.processWorkingDirectory, Vt.PATH, "process_working_directory", t) : void 0,
          smartModeClassifierAutoModeEnabled: e.smartModeClassifierAutoModeEnabled,
          devForceNextSmartModeClassifierBlockToken: void 0 !== e.devForceNextSmartModeClassifierBlockToken ? br(e.devForceNextSmartModeClassifierBlockToken, Vt.CREDENTIALS, "dev_force_next_smart_mode_classifier_block_token", t) : void 0,
          devDelayNextSmartModeClassifierToken: void 0 !== e.devDelayNextSmartModeClassifierToken ? br(e.devDelayNextSmartModeClassifierToken, Vt.CREDENTIALS, "dev_delay_next_smart_mode_classifier_token", t) : void 0,
          mountedAgentStores: e.mountedAgentStores.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: br(e.path, Vt.PATH, "path", t),
              kind: e.kind,
              alias: void 0 !== e.alias ? br(e.alias, Vt.PATH, "alias", t) : void 0,
              readOnly: e.readOnly,
              inheritedFromPath: void 0 !== e.inheritedFromPath ? br(e.inheritedFromPath, Vt.PATH, "inherited_from_path", t) : void 0
            };
          }(e, t)),
          userAgentStoreWebContext: void 0 !== e.userAgentStoreWebContext ? LD(e.userAgentStoreWebContext, t) : void 0,
          devMockPromptTime: void 0 !== e.devMockPromptTime ? e.devMockPromptTime.toDate() : void 0,
          agentStoreDynamicMountEnabled: e.agentStoreDynamicMountEnabled
        };
      }