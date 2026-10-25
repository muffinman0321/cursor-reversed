function ey(e, t, r) {
        return new Yg.XR({
          findings: e.findings.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Yg.v4({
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
          overall: void 0 !== e.overall ? Qg(e.overall, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function ty(e, t) {
        return {
          _privacyMode: t,
          message: (0, n.cZ)(e.message, n.po.CODE, "message", t)
        };
      }
      function ry(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Yg.LO({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function ny(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function sy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Yg.Ag({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function oy(e, t) {
        return {
          _privacyMode: t,
          result: iy(e.result, t)
        };
      }
      function iy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ty(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: ny(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ay(e, t, r) {
        return new Yg.Ro({
          result: cy(e.result, t, r)
        });
      }
      function cy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ry(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: sy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ly(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Xg(e.args, t) : void 0,
          result: void 0 !== e.result ? oy(e.result, t) : void 0
        };
      }
      function uy(e, t, r) {
        return new Yg.ge({
          args: void 0 !== e.args ? ey(e.args, t, r) : void 0,
          result: void 0 !== e.result ? ay(e.result, t, r) : void 0
        });
      }
      var dy = r(11531);
      function py(e, t) {
        return {
          _privacyMode: t,
          mode: e.mode,
          toolCallId: e.toolCallId,
          saveAsFilename: void 0 !== e.saveAsFilename ? (0, n.cZ)(e.saveAsFilename, n.po.PATH, "save_as_filename", t) : void 0
        };
      }
      function my(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new dy.zH({
          mode: e.mode,
          toolCallId: e.toolCallId,
          saveAsFilename: e.saveAsFilename?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function hy(e, t) {
        return {
          _privacyMode: t,
          result: fy(e.result, t)
        };
      }
      function fy(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "startSuccess":
            return {
              case: "startSuccess",
              value: wy(e.value, t)
            };
          case "saveSuccess":
            return {
              case: "saveSuccess",
              value: _y(e.value, t)
            };
          case "discardSuccess":
            return {
              case: "discardSuccess",
              value: Sy(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: Iy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function gy(e, t, r) {
        return new dy.Tj({
          result: yy(e.result, t, r)
        });
      }
      function yy(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "startSuccess":
            return {
              case: "startSuccess",
              value: vy(e.value, t, r)
            };
          case "saveSuccess":
            return {
              case: "saveSuccess",
              value: by(e.value, t, r)
            };
          case "discardSuccess":
            return {
              case: "discardSuccess",
              value: ky(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: xy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function wy(e, t) {
        return {
          _privacyMode: t,
          wasPriorRecordingCancelled: e.wasPriorRecordingCancelled,
          wasSaveAsFilenameIgnored: e.wasSaveAsFilenameIgnored
        };
      }
      function vy(e, t, r) {
        return new dy.T4({
          wasPriorRecordingCancelled: e.wasPriorRecordingCancelled,
          wasSaveAsFilenameIgnored: e.wasSaveAsFilenameIgnored
        });
      }
      function _y(e, t) {
        return {
          _privacyMode: t,
          path: (0, n.cZ)(e.path, n.po.PATH, "path", t),
          recordingDurationMs: e.recordingDurationMs,
          requestedFilePathRejectedReason: e.requestedFilePathRejectedReason
        };
      }
      function by(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new dy.ol({
          path: e.path.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          recordingDurationMs: e.recordingDurationMs,
          requestedFilePathRejectedReason: e.requestedFilePathRejectedReason
        });
      }
      function Sy(e, t) {
        return {
          _privacyMode: t
        };
      }
      function ky(e, t, r) {
        return new dy.N8({});
      }
      function Iy(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function xy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new dy.yH({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var Ey = r(35110);
      function Cy(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? py(e.args, t) : void 0,
          result: void 0 !== e.result ? hy(e.result, t) : void 0
        };
      }
      function Ty(e, t, r) {
        return new Ey.q({
          args: void 0 !== e.args ? my(e.args, t, r) : void 0,
          result: void 0 !== e.result ? gy(e.result, t, r) : void 0
        });
      }
      var Py = r(95621);
      function Ay(e, t) {
        return {
          _privacyMode: t,
          unexpectedActionOutcomes: (0, n.cZ)(e.unexpectedActionOutcomes, n.po.CODE, "unexpected_action_outcomes", t),
          relevantInstructions: (0, n.cZ)(e.relevantInstructions, n.po.CODE, "relevant_instructions", t),
          scenarioAnalysis: (0, n.cZ)(e.scenarioAnalysis, n.po.CODE, "scenario_analysis", t),
          criticalSynthesis: (0, n.cZ)(e.criticalSynthesis, n.po.CODE, "critical_synthesis", t),
          nextSteps: (0, n.cZ)(e.nextSteps, n.po.CODE, "next_steps", t),
          toolCallId: e.toolCallId
        };
      }
      function Jy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Py.fQ({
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
      function Ry(e, t) {
        return {
          _privacyMode: t,
          result: By(e.result, t)
        };
      }
      function By(e, t) {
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
          case "error":
            return {
              case: "error",
              value: Ny(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function My(e, t, r) {
        return new Py.V$({
          result: qy(e.result, t, r)
        });
      }
      function qy(e, t, r) {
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
          case "error":
            return {
              case: "error",
              value: Uy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Oy(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Dy(e, t, r) {
        return new Py.xq({});
      }
      function Ny(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function Uy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Py.ML({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Fy(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Ay(e.args, t) : void 0,
          result: void 0 !== e.result ? Ry(e.result, t) : void 0
        };
      }
      function $y(e, t, r) {
        return new Py.YF({
          args: void 0 !== e.args ? Jy(e.args, t, r) : void 0,
          result: void 0 !== e.result ? My(e.result, t, r) : void 0
        });
      }
      var Ly = r(23476);
      function jy(e, t) {
        return {
          _privacyMode: t,
          installScript: (0, n.cZ)(e.installScript, n.po.CODE, "install_script", t),
          dockerfileContents: (0, n.cZ)(e.dockerfileContents, n.po.CODE, "dockerfile_contents", t)
        };
      }
      function Gy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ly.ec({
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
      function zy(e, t) {
        return {
          _privacyMode: t,
          config: void 0 !== e.config ? jy(e.config, t) : void 0,
          mode: e.mode,
          checkoutRefOverrides: e.checkoutRefOverrides.map(e => function (e, t) {
            return {
              _privacyMode: t,
              repoUrl: (0, n.cZ)(e.repoUrl, n.po.PATH, "repo_url", t),
              ref: (0, n.cZ)(e.ref, n.po.PATH, "ref", t)
            };
          }(e, t))
        };
      }
      function Hy(e, t, r) {
        return new Ly.TO({
          config: void 0 !== e.config ? Gy(e.config, t, r) : void 0,
          mode: e.mode,
          checkoutRefOverrides: e.checkoutRefOverrides.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new Ly.u1({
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
      function Wy(e, t) {
        return {
          _privacyMode: t,
          setupLogs: (0, n.cZ)(e.setupLogs, n.po.CODE, "setup_logs", t)
        };
      }
      function Ky(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ly.fv({
          setupLogs: e.setupLogs.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Vy(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t),
          setupLogs: (0, n.cZ)(e.setupLogs, n.po.CODE, "setup_logs", t)
        };
      }
      function Yy(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Ly.uq({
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
      function Zy(e, t) {
        return {
          _privacyMode: t,
          result: Qy(e.result, t)
        };
      }
      function Qy(e, t) {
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
          case "failure":
            return {
              case: "failure",
              value: Vy(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Xy(e, t, r) {
        return new Ly.dV({
          result: ew(e.result, t, r)
        });
      }
      function ew(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Ky(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: Yy(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? zy(e.args, t) : void 0,
          result: void 0 !== e.result ? Zy(e.result, t) : void 0,
          associatedPodKey: e.associatedPodKey
        };
      }
      function rw(e, t, r) {
        return new Ly.us({
          args: void 0 !== e.args ? Hy(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Xy(e.result, t, r) : void 0,
          associatedPodKey: e.associatedPodKey
        });
      }
      function nw(e, t) {
        return {
          _privacyMode: t,
          associatedPodKey: e.associatedPodKey
        };
      }
      var sw = r(28689);
      function ow(e, t) {
        return {
          _privacyMode: t,
          title: (0, n.cZ)(e.title, n.po.CODE, "title", t),
          file: (0, n.cZ)(e.file, n.po.PATH, "file", t),
          startLine: e.startLine,
          endLine: e.endLine,
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          severity: e.severity,
          category: e.category,
          rationale: (0, n.cZ)(e.rationale, n.po.CODE, "rationale", t)
        };
      }
      function iw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new sw.iv({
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
      function aw(e, t) {
        return {
          _privacyMode: t,
          output: (0, n.cZ)(e.output, n.po.CODE, "output", t)
        };
      }
      function cw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new sw.I6({
          output: e.output.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lw(e, t) {
        return {
          _privacyMode: t,
          errorMessage: (0, n.cZ)(e.errorMessage, n.po.CODE, "error_message", t)
        };
      }
      function uw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new sw.Tu({
          errorMessage: e.errorMessage.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function dw(e, t) {
        return {
          _privacyMode: t,
          result: pw(e.result, t)
        };
      }
      function pw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: aw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: lw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function mw(e, t, r) {
        return new sw.Uk({
          result: hw(e.result, t, r)
        });
      }
      function hw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: cw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: uw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ow(e.args, t) : void 0,
          result: void 0 !== e.result ? dw(e.result, t) : void 0
        };
      }
      function gw(e, t, r) {
        return new sw.FW({
          args: void 0 !== e.args ? iw(e.args, t, r) : void 0,
          result: void 0 !== e.result ? mw(e.result, t, r) : void 0
        });
      }
      var yw = r(60867);
      function ww(e, t) {
        return {
          _privacyMode: t,
          bugId: e.bugId,
          bugTitle: (0, n.cZ)(e.bugTitle, n.po.CODE, "bug_title", t),
          verdict: e.verdict,
          explanation: (0, n.cZ)(e.explanation, n.po.CODE, "explanation", t),
          severity: e.severity
        };
      }
      function vw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yw.Y6({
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
      function _w(e, t) {
        return {
          _privacyMode: t,
          summary: (0, n.cZ)(e.summary, n.po.CODE, "summary", t),
          results: e.results.map(e => ww(e, t))
        };
      }
      function bw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yw.p4({
          summary: e.summary.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          results: e.results.map(e => vw(e, t, r))
        });
      }
      function Sw(e, t) {
        return {
          _privacyMode: t,
          results: e.results.map(e => ww(e, t))
        };
      }
      function kw(e, t, r) {
        return new yw.RH({
          results: e.results.map(e => vw(e, t, r))
        });
      }
      function Iw(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function xw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yw.q3({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Ew(e, t) {
        return {
          _privacyMode: t,
          result: Cw(e.result, t)
        };
      }
      function Cw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: Sw(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: Iw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Tw(e, t, r) {
        return new yw.Ht({
          result: Pw(e.result, t, r)
        });
      }
      function Pw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: kw(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: xw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Aw(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? _w(e.args, t) : void 0,
          result: void 0 !== e.result ? Ew(e.result, t) : void 0
        };
      }
      function Jw(e, t, r) {
        return new yw.U_({
          args: void 0 !== e.args ? bw(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Tw(e.result, t, r) : void 0
        });
      }
      var Rw = r(83133);
      function Bw(e, t) {
        return {
          _privacyMode: t,
          fullPath: (0, n.cZ)(e.fullPath, n.po.PATH, "full_path", t),
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t),
          description: (0, n.cZ)(e.description, n.po.CODE, "description", t),
          parseError: void 0 !== e.parseError ? (0, n.cZ)(e.parseError, n.po.CODE, "parse_error", t) : void 0,
          environments: e.environments,
          disabledEnvironments: e.disabledEnvironments,
          gitRemoteOrigin: void 0 !== e.gitRemoteOrigin ? (0, n.cZ)(e.gitRemoteOrigin, n.po.PATH, "git_remote_origin", t) : void 0,
          disableModelInvocation: e.disableModelInvocation,
          plugin: e.plugin,
          marketplace: e.marketplace,
          pluginId: e.pluginId,
          marketplaceId: e.marketplaceId,
          globs: e.globs.map(e => (0, n.cZ)(e, n.po.PATH, "globs", t)),
          scopedTo: e.scopedTo,
          argumentHint: (0, n.cZ)(e.argumentHint, n.po.CODE, "argument_hint", t),
          disableUserInvocation: e.disableUserInvocation
        };
      }
      function Mw(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new Rw.N({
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
      var qw = r(91881);
      var Ow = r(11491);
      function Dw(e, t) {
        return {
          _privacyMode: t,
          type: Nw(e.type, t)
        };
      }
      function Nw(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "unspecified":
            return {
              case: "unspecified",
              value: $w(e.value, t)
            };
          case "computerUse":
            return {
              case: "computerUse",
              value: jw(e.value, t)
            };
          case "custom":
            return {
              case: "custom",
              value: lv(e.value, t)
            };
          case "explore":
            return {
              case: "explore",
              value: zw(e.value, t)
            };
          case "mediaReview":
            return {
              case: "mediaReview",
              value: Ww(e.value, t)
            };
          case "bash":
            return {
              case: "bash",
              value: Vw(e.value, t)
            };
          case "browserUse":
            return {
              case: "browserUse",
              value: Xw(e.value, t)
            };
          case "shell":
            return {
              case: "shell",
              value: Zw(e.value, t)
            };
          case "vmSetupHelper":
            return {
              case: "vmSetupHelper",
              value: tv(e.value, t)
            };
          case "debug":
            return {
              case: "debug",
              value: nv(e.value, t)
            };
          case "cursorGuide":
            return {
              case: "cursorGuide",
              value: ov(e.value, t)
            };
          case "watchVideo":
            return {
              case: "watchVideo",
              value: av(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Uw(e, t, r) {
        return new Ow._L({
          type: Fw(e.type, t, r)
        });
      }
      function Fw(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "unspecified":
            return {
              case: "unspecified",
              value: Lw(e.value, t, r)
            };
          case "computerUse":
            return {
              case: "computerUse",
              value: Gw(e.value, t, r)
            };
          case "custom":
            return {
              case: "custom",
              value: uv(e.value, t, r)
            };
          case "explore":
            return {
              case: "explore",
              value: Hw(e.value, t, r)
            };
          case "mediaReview":
            return {
              case: "mediaReview",
              value: Kw(e.value, t, r)
            };
          case "bash":
            return {
              case: "bash",
              value: Yw(e.value, t, r)
            };
          case "browserUse":
            return {
              case: "browserUse",
              value: ev(e.value, t, r)
            };
          case "shell":
            return {
              case: "shell",
              value: Qw(e.value, t, r)
            };
          case "vmSetupHelper":
            return {
              case: "vmSetupHelper",
              value: rv(e.value, t, r)
            };
          case "debug":
            return {
              case: "debug",
              value: sv(e.value, t, r)
            };
          case "cursorGuide":
            return {
              case: "cursorGuide",
              value: iv(e.value, t, r)
            };
          case "watchVideo":
            return {
              case: "watchVideo",
              value: cv(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function $w(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Lw(e, t, r) {
        return new Ow.p_({});
      }
      function jw(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Gw(e, t, r) {
        return new Ow._x({});
      }
      function zw(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Hw(e, t, r) {
        return new Ow.$j({});
      }
      function Ww(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Kw(e, t, r) {
        return new Ow.aF({});
      }
      function Vw(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Yw(e, t, r) {
        return new Ow.IR({});
      }
      function Zw(e, t) {
        return {
          _privacyMode: t
        };
      }
      function Qw(e, t, r) {
        return new Ow.cr({});
      }
      function Xw(e, t) {
        return {
          _privacyMode: t
        };
      }
      function ev(e, t, r) {
        return new Ow.zn({});
      }
      function tv(e, t) {
        return {
          _privacyMode: t
        };
      }
      function rv(e, t, r) {
        return new Ow.iq({});
      }
      function nv(e, t) {
        return {
          _privacyMode: t
        };
      }
      function sv(e, t, r) {
        return new Ow.l0({});
      }
      function ov(e, t) {
        return {
          _privacyMode: t
        };
      }
      function iv(e, t, r) {
        return new Ow.sx({});
      }
      function av(e, t) {
        return {
          _privacyMode: t
        };
      }
      function cv(e, t, r) {
        return new Ow.cl({});
      }
      function lv(e, t) {
        return {
          _privacyMode: t,
          name: e.name
        };
      }
      function uv(e, t, r) {
        return new Ow.Bk({
          name: e.name
        });
      }
      var dv = r(38427);
      function pv(e, t) {
        return {
          _privacyMode: t,
          spec: mv(e.spec, t)
        };
      }
      function mv(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "replace":
            return {
              case: "replace",
              value: (0, n.cZ)(e.value, n.po.CODE, "replace", t)
            };
          case "append":
            return {
              case: "append",
              value: (0, n.cZ)(e.value, n.po.CODE, "append", t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function hv(e, t, r) {
        return new dv.$({
          spec: fv(e.spec, t, r)
        });
      }