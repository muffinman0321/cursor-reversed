function rA(e, t, r) {
        return new $P.ge({
          args: void 0 !== e.args ? WP(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ZP(e.result, t, r) : void 0
        });
      }
      var nA = r(11531);
      function sA(e, t) {
        return {
          _privacyMode: t,
          mode: e.mode,
          toolCallId: e.toolCallId,
          saveAsFilename: void 0 !== e.saveAsFilename ? bt(e.saveAsFilename, Ye.PATH, "save_as_filename", t) : void 0
        };
      }
      function oA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nA.zH({
          mode: e.mode,
          toolCallId: e.toolCallId,
          saveAsFilename: e.saveAsFilename?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function iA(e, t) {
        return {
          _privacyMode: t,
          result: aA(e.result, t)
        };
      }
      function aA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "startSuccess":
            return {
              case: "startSuccess",
              value: uA(e.value, t)
            };
          case "saveSuccess":
            return {
              case: "saveSuccess",
              value: pA(e.value, t)
            };
          case "discardSuccess":
            return {
              case: "discardSuccess",
              value: hA(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: gA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cA(e, t, r) {
        return new nA.Tj({
          result: lA(e.result, t, r)
        });
      }
      function lA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "startSuccess":
            return {
              case: "startSuccess",
              value: dA(e.value, t, r)
            };
          case "saveSuccess":
            return {
              case: "saveSuccess",
              value: mA(e.value, t, r)
            };
          case "discardSuccess":
            return {
              case: "discardSuccess",
              value: fA(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: yA(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function uA(e, t) {
        return {
          _privacyMode: t,
          wasPriorRecordingCancelled: e.wasPriorRecordingCancelled,
          wasSaveAsFilenameIgnored: e.wasSaveAsFilenameIgnored
        };
      }
      function dA(e, t, r) {
        return new nA.T4({
          wasPriorRecordingCancelled: e.wasPriorRecordingCancelled,
          wasSaveAsFilenameIgnored: e.wasSaveAsFilenameIgnored
        });
      }
      function pA(e, t) {
        return {
          _privacyMode: t,
          path: bt(e.path, Ye.PATH, "path", t),
          recordingDurationMs: e.recordingDurationMs,
          requestedFilePathRejectedReason: e.requestedFilePathRejectedReason
        };
      }
      function mA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nA.ol({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          recordingDurationMs: e.recordingDurationMs,
          requestedFilePathRejectedReason: e.requestedFilePathRejectedReason
        });
      }
      function hA(e, t) {
        return {
          _privacyMode: t
        };
      }
      function fA(e, t, r) {
        return new nA.N8({});
      }
      function gA(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function yA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nA.yH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var wA = r(35110);
      function vA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? sA(e.args, t) : void 0,
          result: void 0 !== e.result ? iA(e.result, t) : void 0
        };
      }
      function _A(e, t, r) {
        return new wA.q({
          args: void 0 !== e.args ? oA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? cA(e.result, t, r) : void 0
        });
      }
      var bA = r(95621);
      function SA(e, t) {
        return {
          _privacyMode: t,
          unexpectedActionOutcomes: bt(e.unexpectedActionOutcomes, Ye.CODE, "unexpected_action_outcomes", t),
          relevantInstructions: bt(e.relevantInstructions, Ye.CODE, "relevant_instructions", t),
          scenarioAnalysis: bt(e.scenarioAnalysis, Ye.CODE, "scenario_analysis", t),
          criticalSynthesis: bt(e.criticalSynthesis, Ye.CODE, "critical_synthesis", t),
          nextSteps: bt(e.nextSteps, Ye.CODE, "next_steps", t),
          toolCallId: e.toolCallId
        };
      }
      function kA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new bA.fQ({
          unexpectedActionOutcomes: e.unexpectedActionOutcomes.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          relevantInstructions: e.relevantInstructions.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          scenarioAnalysis: e.scenarioAnalysis.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          criticalSynthesis: e.criticalSynthesis.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          nextSteps: e.nextSteps.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function xA(e, t) {
        return {
          _privacyMode: t,
          result: EA(e.result, t)
        };
      }
      function EA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: CA(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: AA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function IA(e, t, r) {
        return new bA.V$({
          result: TA(e.result, t, r)
        });
      }
      function TA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: PA(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: RA(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CA(e, t) {
        return {
          _privacyMode: t
        };
      }
      function PA(e, t, r) {
        return new bA.xq({});
      }
      function AA(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function RA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new bA.ML({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function MA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? SA(e.args, t) : void 0,
          result: void 0 !== e.result ? xA(e.result, t) : void 0
        };
      }
      function JA(e, t, r) {
        return new bA.YF({
          args: void 0 !== e.args ? kA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? IA(e.result, t, r) : void 0
        });
      }
      var OA = r(23476);
      function BA(e, t) {
        return {
          _privacyMode: t,
          installScript: bt(e.installScript, Ye.CODE, "install_script", t),
          dockerfileContents: bt(e.dockerfileContents, Ye.CODE, "dockerfile_contents", t)
        };
      }
      function DA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new OA.ec({
          installScript: e.installScript.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          dockerfileContents: e.dockerfileContents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function qA(e, t) {
        return {
          _privacyMode: t,
          config: void 0 !== e.config ? BA(e.config, t) : void 0,
          mode: e.mode,
          checkoutRefOverrides: e.checkoutRefOverrides.map(e => function (e, t) {
            return {
              _privacyMode: t,
              repoUrl: bt(e.repoUrl, Ye.PATH, "repo_url", t),
              ref: bt(e.ref, Ye.PATH, "ref", t)
            };
          }(e, t))
        };
      }
      function NA(e, t, r) {
        return new OA.TO({
          config: void 0 !== e.config ? DA(e.config, t, r) : void 0,
          mode: e.mode,
          checkoutRefOverrides: e.checkoutRefOverrides.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new OA.u1({
              repoUrl: e.repoUrl.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              ref: e.ref.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            });
          }(e, t, r))
        });
      }
      function FA(e, t) {
        return {
          _privacyMode: t,
          setupLogs: bt(e.setupLogs, Ye.CODE, "setup_logs", t)
        };
      }
      function UA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new OA.fv({
          setupLogs: e.setupLogs.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function LA(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t),
          setupLogs: bt(e.setupLogs, Ye.CODE, "setup_logs", t)
        };
      }
      function $A(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new OA.uq({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          setupLogs: e.setupLogs.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function jA(e, t) {
        return {
          _privacyMode: t,
          result: GA(e.result, t)
        };
      }
      function GA(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: FA(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: LA(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zA(e, t, r) {
        return new OA.dV({
          result: WA(e.result, t, r)
        });
      }
      function WA(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: UA(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: $A(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function HA(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? qA(e.args, t) : void 0,
          result: void 0 !== e.result ? jA(e.result, t) : void 0,
          associatedPodKey: e.associatedPodKey
        };
      }
      function KA(e, t, r) {
        return new OA.us({
          args: void 0 !== e.args ? NA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? zA(e.result, t, r) : void 0,
          associatedPodKey: e.associatedPodKey
        });
      }
      function VA(e, t) {
        return {
          _privacyMode: t,
          associatedPodKey: e.associatedPodKey
        };
      }
      var YA = r(28689);
      function QA(e, t) {
        return {
          _privacyMode: t,
          title: bt(e.title, Ye.CODE, "title", t),
          file: bt(e.file, Ye.PATH, "file", t),
          startLine: e.startLine,
          endLine: e.endLine,
          description: bt(e.description, Ye.CODE, "description", t),
          severity: e.severity,
          category: e.category,
          rationale: bt(e.rationale, Ye.CODE, "rationale", t)
        };
      }
      function XA(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YA.iv({
          title: e.title.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          file: e.file.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          startLine: e.startLine,
          endLine: e.endLine,
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          severity: e.severity,
          category: e.category,
          rationale: e.rationale.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ZA(e, t) {
        return {
          _privacyMode: t,
          output: bt(e.output, Ye.CODE, "output", t)
        };
      }
      function eR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YA.I6({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function tR(e, t) {
        return {
          _privacyMode: t,
          errorMessage: bt(e.errorMessage, Ye.CODE, "error_message", t)
        };
      }
      function rR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new YA.Tu({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function nR(e, t) {
        return {
          _privacyMode: t,
          result: sR(e.result, t)
        };
      }
      function sR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ZA(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: tR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function oR(e, t, r) {
        return new YA.Uk({
          result: iR(e.result, t, r)
        });
      }
      function iR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: eR(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: rR(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function aR(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? QA(e.args, t) : void 0,
          result: void 0 !== e.result ? nR(e.result, t) : void 0
        };
      }
      function cR(e, t, r) {
        return new YA.FW({
          args: void 0 !== e.args ? XA(e.args, t, r) : void 0,
          result: void 0 !== e.result ? oR(e.result, t, r) : void 0
        });
      }
      var lR = r(60867);
      function uR(e, t) {
        return {
          _privacyMode: t,
          bugId: e.bugId,
          bugTitle: bt(e.bugTitle, Ye.CODE, "bug_title", t),
          verdict: e.verdict,
          explanation: bt(e.explanation, Ye.CODE, "explanation", t),
          severity: e.severity
        };
      }
      function dR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lR.Y6({
          bugId: e.bugId,
          bugTitle: e.bugTitle.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          verdict: e.verdict,
          explanation: e.explanation.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          severity: e.severity
        });
      }
      function pR(e, t) {
        return {
          _privacyMode: t,
          summary: bt(e.summary, Ye.CODE, "summary", t),
          results: e.results.map(e => uR(e, t))
        };
      }
      function mR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lR.p4({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          results: e.results.map(e => dR(e, t, r))
        });
      }
      function hR(e, t) {
        return {
          _privacyMode: t,
          results: e.results.map(e => uR(e, t))
        };
      }
      function fR(e, t, r) {
        return new lR.RH({
          results: e.results.map(e => dR(e, t, r))
        });
      }
      function gR(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function yR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new lR.q3({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wR(e, t) {
        return {
          _privacyMode: t,
          result: vR(e.result, t)
        };
      }
      function vR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: hR(e.value, t)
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
      function _R(e, t, r) {
        return new lR.Ht({
          result: bR(e.result, t, r)
        });
      }
      function bR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fR(e.value, t, r)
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
      function SR(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? pR(e.args, t) : void 0,
          result: void 0 !== e.result ? wR(e.result, t) : void 0
        };
      }
      function kR(e, t, r) {
        return new lR.U_({
          args: void 0 !== e.args ? mR(e.args, t, r) : void 0,
          result: void 0 !== e.result ? _R(e.result, t, r) : void 0
        });
      }
      var xR = r(83133);
      function ER(e, t) {
        return {
          _privacyMode: t,
          fullPath: bt(e.fullPath, Ye.PATH, "full_path", t),
          content: bt(e.content, Ye.CODE, "content", t),
          description: bt(e.description, Ye.CODE, "description", t),
          parseError: void 0 !== e.parseError ? bt(e.parseError, Ye.CODE, "parse_error", t) : void 0,
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          gitRemoteOrigin: void 0 !== e.gitRemoteOrigin ? bt(e.gitRemoteOrigin, Ye.PATH, "git_remote_origin", t) : void 0,
          disableModelInvocation: e.disableModelInvocation,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          globs: e.globs.map(e => bt(e, Ye.PATH, "globs", t)),
          scopedTo: e.scopedTo,
          argumentHint: bt(e.argumentHint, Ye.CODE, "argument_hint", t),
          disableUserInvocation: e.disableUserInvocation
        };
      }
      function IR(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new xR.N({
          fullPath: e.fullPath.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          description: e.description.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          parseError: e.parseError?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          gitRemoteOrigin: e.gitRemoteOrigin?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          disableModelInvocation: e.disableModelInvocation,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          globs: e.globs.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          scopedTo: e.scopedTo,
          argumentHint: e.argumentHint.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          disableUserInvocation: e.disableUserInvocation
        });
      }
      var TR = r(91881);
      var CR = r(11491);
      function PR(e, t) {
        return {
          _privacyMode: t,
          type: AR(e.type, t)
        };
      }
      function AR(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "unspecified":
            return {
              case: "unspecified",
              value: JR(e.value, t)
            };
          case "computerUse":
            return {
              case: "computerUse",
              value: BR(e.value, t)
            };
          case "custom":
            return {
              case: "custom",
              value: tM(e.value, t)
            };
          case "explore":
            return {
              case: "explore",
              value: qR(e.value, t)
            };
          case "mediaReview":
            return {
              case: "mediaReview",
              value: FR(e.value, t)
            };
          case "bash":
            return {
              case: "bash",
              value: LR(e.value, t)
            };
          case "browserUse":
            return {
              case: "browserUse",
              value: zR(e.value, t)
            };
          case "shell":
            return {
              case: "shell",
              value: jR(e.value, t)
            };
          case "vmSetupHelper":
            return {
              case: "vmSetupHelper",
              value: HR(e.value, t)
            };
          case "debug":
            return {
              case: "debug",
              value: VR(e.value, t)
            };
          case "cursorGuide":
            return {
              case: "cursorGuide",
              value: QR(e.value, t)
            };
          case "watchVideo":
            return {
              case: "watchVideo",
              value: ZR(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function RR(e, t, r) {
        return new CR._L({
          type: MR(e.type, t, r)
        });
      }
      function MR(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "unspecified":
            return {
              case: "unspecified",
              value: OR(e.value, t, r)
            };
          case "computerUse":
            return {
              case: "computerUse",
              value: DR(e.value, t, r)
            };
          case "custom":
            return {
              case: "custom",
              value: rM(e.value, t, r)
            };
          case "explore":
            return {
              case: "explore",
              value: NR(e.value, t, r)
            };
          case "mediaReview":
            return {
              case: "mediaReview",
              value: UR(e.value, t, r)
            };
          case "bash":
            return {
              case: "bash",
              value: $R(e.value, t, r)
            };
          case "browserUse":
            return {
              case: "browserUse",
              value: WR(e.value, t, r)
            };
          case "shell":
            return {
              case: "shell",
              value: GR(e.value, t, r)
            };
          case "vmSetupHelper":
            return {
              case: "vmSetupHelper",
              value: KR(e.value, t, r)
            };
          case "debug":
            return {
              case: "debug",
              value: YR(e.value, t, r)
            };
          case "cursorGuide":
            return {
              case: "cursorGuide",
              value: XR(e.value, t, r)
            };
          case "watchVideo":
            return {
              case: "watchVideo",
              value: eM(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function JR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function OR(e, t, r) {
        return new CR.p_({});
      }
      function BR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function DR(e, t, r) {
        return new CR._x({});
      }
      function qR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function NR(e, t, r) {
        return new CR.$j({});
      }
      function FR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function UR(e, t, r) {
        return new CR.aF({});
      }
      function LR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function $R(e, t, r) {
        return new CR.IR({});
      }
      function jR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function GR(e, t, r) {
        return new CR.cr({});
      }
      function zR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function WR(e, t, r) {
        return new CR.zn({});
      }
      function HR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function KR(e, t, r) {
        return new CR.iq({});
      }
      function VR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function YR(e, t, r) {
        return new CR.l0({});
      }
      function QR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function XR(e, t, r) {
        return new CR.sx({});
      }
      function ZR(e, t) {
        return {
          _privacyMode: t
        };
      }
      function eM(e, t, r) {
        return new CR.cl({});
      }
      function tM(e, t) {
        return {
          _privacyMode: t,
          name: e.name
        };
      }
      function rM(e, t, r) {
        return new CR.Bk({
          name: e.name
        });
      }
      var nM = r(38427);
      function sM(e, t) {
        return {
          _privacyMode: t,
          spec: oM(e.spec, t)
        };
      }
      function oM(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "replace":
            return {
              case: "replace",
              value: bt(e.value, Ye.CODE, "replace", t)
            };
          case "append":
            return {
              case: "append",
              value: bt(e.value, Ye.CODE, "append", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iM(e, t, r) {
        return new nM.$({
          spec: aM(e.spec, t, r)
        });
      }
      function aM(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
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
                enforcing: s
              })
            };
          case "append":
            return {
              case: "append",
              value: e.value.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              })
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      var cM = r(89396);
      function lM(e, t) {
        return {
          _privacyMode: t,
          osVersion: e.osVersion,
          workspacePaths: e.workspacePaths.map(e => bt(e, Ye.PATH, "workspace_paths", t)),
          shell: e.shell,
          sandboxEnabled: e.sandboxEnabled,
          terminalsFolder: bt(e.terminalsFolder, Ye.PATH, "terminals_folder", t),
          agentSharedNotesFolder: bt(e.agentSharedNotesFolder, Ye.PATH, "agent_shared_notes_folder", t),
          agentConversationNotesFolder: bt(e.agentConversationNotesFolder, Ye.PATH, "agent_conversation_notes_folder", t),
          timeZone: e.timeZone,
          projectFolder: bt(e.projectFolder, Ye.PATH, "project_folder", t),
          agentTranscriptsFolder: bt(e.agentTranscriptsFolder, Ye.PATH, "agent_transcripts_folder", t),
          artifactsFolder: void 0 !== e.artifactsFolder ? bt(e.artifactsFolder, Ye.PATH, "artifacts_folder", t) : void 0,
          sandboxSupported: e.sandboxSupported,
          sandboxNetworkHasDefaults: e.sandboxNetworkHasDefaults,
          sandboxNetworkExplicitAllowlist: e.sandboxNetworkExplicitAllowlist,
          secretRedactionEnabled: e.secretRedactionEnabled,
          computerUseSupported: e.computerUseSupported,
          isWorkingDirHomeDir: e.isWorkingDirHomeDir,
          processWorkingDirectory: void 0 !== e.processWorkingDirectory ? bt(e.processWorkingDirectory, Ye.PATH, "process_working_directory", t) : void 0,
          smartModeClassifierAutoModeEnabled: e.smartModeClassifierAutoModeEnabled,
          devForceNextSmartModeClassifierBlockToken: void 0 !== e.devForceNextSmartModeClassifierBlockToken ? bt(e.devForceNextSmartModeClassifierBlockToken, Ye.CREDENTIALS, "dev_force_next_smart_mode_classifier_block_token", t) : void 0,
          devDelayNextSmartModeClassifierToken: void 0 !== e.devDelayNextSmartModeClassifierToken ? bt(e.devDelayNextSmartModeClassifierToken, Ye.CREDENTIALS, "dev_delay_next_smart_mode_classifier_token", t) : void 0,
          mountedAgentStores: e.mountedAgentStores.map(e => function (e, t) {
            return {
              _privacyMode: t,
              path: bt(e.path, Ye.PATH, "path", t),
              kind: e.kind,
              alias: void 0 !== e.alias ? bt(e.alias, Ye.PATH, "alias", t) : void 0,
              readOnly: e.readOnly,
              inheritedFromPath: void 0 !== e.inheritedFromPath ? bt(e.inheritedFromPath, Ye.PATH, "inherited_from_path", t) : void 0
            };
          }(e, t)),
          userAgentStoreWebContext: void 0 !== e.userAgentStoreWebContext ? dM(e.userAgentStoreWebContext, t) : void 0,
          devMockPromptTime: void 0 !== e.devMockPromptTime ? e.devMockPromptTime.toDate() : void 0,
          agentStoreDynamicMountEnabled: e.agentStoreDynamicMountEnabled
        };
      }