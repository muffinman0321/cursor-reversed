function HO(e, t, r) {
        return new BO.V2({
          args: void 0 !== e.args ? qO(e.args, t, r) : void 0,
          result: void 0 !== e.result ? GO(e.result, t, r) : void 0
        });
      }
      var KO = r(93520);
      function VO(e, t) {
        return {
          _privacyMode: t,
          content: bt(e.content, Ye.CODE, "content", t)
        };
      }
      function YO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new KO.bj({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function QO(e, t) {
        return {
          _privacyMode: t,
          url: bt(e.url, Ye.PATH, "url", t),
          alt: void 0 !== e.alt ? bt(e.alt, Ye.CODE, "alt", t) : void 0
        };
      }
      function XO(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new KO.Z9({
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
      function ZO(e, t) {
        return {
          _privacyMode: t,
          replyTo: e.replyTo,
          message: eB(e.message, t)
        };
      }
      function eB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: VO(e.value, t)
            };
          case "attachment":
            return {
              case: "attachment",
              value: QO(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function tB(e, t, r) {
        return new KO.Xg({
          replyTo: e.replyTo,
          message: rB(e.message, t, r)
        });
      }
      function rB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: YO(e.value, t, r)
            };
          case "attachment":
            return {
              case: "attachment",
              value: XO(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function nB(e, t) {
        return {
          _privacyMode: t,
          timestamp: e.timestamp,
          messageId: e.messageId
        };
      }
      function sB(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function oB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new KO._M({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function iB(e, t) {
        return {
          _privacyMode: t,
          result: aB(e.result, t)
        };
      }
      function aB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: nB(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: sB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cB(e, t, r) {
        return new KO.HU({
          result: lB(e.result, t, r)
        });
      }
      function lB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (n = e.value, new KO.P7({
                timestamp: n.timestamp,
                messageId: n.messageId
              }))
            };
          case "error":
            return {
              case: "error",
              value: oB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function uB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? ZO(e.args, t) : void 0,
          result: void 0 !== e.result ? iB(e.result, t) : void 0
        };
      }
      function dB(e, t, r) {
        return new KO.wl({
          args: void 0 !== e.args ? tB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? cB(e.result, t, r) : void 0
        });
      }
      var pB = r(12522);
      function mB(e, t) {
        return {
          _privacyMode: t,
          message: bt(e.message, Ye.CODE, "message", t)
        };
      }
      function hB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pB.qI({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function fB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function gB(e, t) {
        return {
          _privacyMode: t,
          error: bt(e.error, Ye.CODE, "error", t)
        };
      }
      function yB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new pB.zB({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function wB(e, t) {
        return {
          _privacyMode: t,
          result: vB(e.result, t)
        };
      }
      function vB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fB(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: gB(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function _B(e, t, r) {
        return new pB.Gg({
          result: bB(e.result, t, r)
        });
      }
      function bB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new pB.__({}))
            };
          case "error":
            return {
              case: "error",
              value: yB(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function SB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? mB(e.args, t) : void 0,
          result: void 0 !== e.result ? wB(e.result, t) : void 0
        };
      }
      function kB(e, t, r) {
        return new pB.fC({
          args: void 0 !== e.args ? hB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? _B(e.result, t, r) : void 0
        });
      }
      var xB = r(37735);
      function EB(e, t) {
        return {
          _privacyMode: t,
          installCommand: bt(e.installCommand, Ye.CODE, "install_command", t),
          startCommand: bt(e.startCommand, Ye.CODE, "start_command", t),
          dockerfileContents: bt(e.dockerfileContents, Ye.CODE, "dockerfile_contents", t)
        };
      }
      function IB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new xB.BI({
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
      function TB(e, t) {
        return {
          _privacyMode: t,
          result: CB(e.result, t)
        };
      }
      function CB(e, t) {
        return e && void 0 !== e.case && "success" === e.case ? {
          case: "success",
          value: RB(e.value, t)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function PB(e, t, r) {
        return new xB.r$({
          result: AB(e.result, t, r)
        });
      }
      function AB(e, t, r) {
        return e && void 0 !== e.case && "success" === e.case ? {
          case: "success",
          value: MB(e.value, t, r)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function RB(e, t) {
        return {
          _privacyMode: t
        };
      }
      function MB(e, t, r) {
        return new xB.JH({});
      }
      function JB(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? EB(e.args, t) : void 0,
          result: void 0 !== e.result ? TB(e.result, t) : void 0
        };
      }
      function OB(e, t, r) {
        return new xB.MU({
          args: void 0 !== e.args ? IB(e.args, t, r) : void 0,
          result: void 0 !== e.result ? PB(e.result, t, r) : void 0
        });
      }
      var BB = r(62671);
      function DB(e, t) {
        return {
          _privacyMode: t,
          parsingFailed: e.parsingFailed,
          executableCommands: e.executableCommands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: bt(e.name, Ye.CODE, "name", t),
              args: e.args.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  type: e.type,
                  value: bt(e.value, Ye.CODE, "value", t)
                };
              }(e, t)),
              fullText: bt(e.fullText, Ye.CODE, "full_text", t)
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
              targetText: void 0 !== e.targetText ? bt(e.targetText, Ye.PATH, "target_text", t) : void 0
            };
          }(e, t))
        };
      }
      function qB(e, t, r) {
        return new BB.HO({
          parsingFailed: e.parsingFailed,
          executableCommands: e.executableCommands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new BB.Pv({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: s
              }),
              args: e.args.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  s = r?.enforcing;
                return new BB.r6({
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
            return new BB.mW({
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
      function NB(e, t) {
        return {
          _privacyMode: t,
          commands: e.commands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: bt(e.name, Ye.CODE, "name", t),
              arguments: e.arguments.map(e => bt(e, Ye.CODE, "arguments", t)),
              suggestedAllowlistEntry: void 0 !== e.suggestedAllowlistEntry ? bt(e.suggestedAllowlistEntry, Ye.CODE, "suggested_allowlist_entry", t) : void 0,
              subcommandTokens: e.subcommandTokens.map(e => bt(e, Ye.CODE, "subcommand_tokens", t))
            };
          }(e, t)),
          suggestedSandboxMode: e.suggestedSandboxMode,
          classificationFailed: e.classificationFailed
        };
      }
      function FB(e, t, r) {
        return new BB.E4({
          commands: e.commands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              s = r?.enforcing;
            return new BB.nD({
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
      function UB(e, t) {
        return {
          _privacyMode: t,
          pattern: bt(e.pattern, Ye.CODE, "pattern", t),
          reason: bt(e.reason, Ye.CODE, "reason", t),
          debounce: e.debounce,
          notificationLimit: e.notificationLimit
        };
      }
      function LB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.$F({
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
      function $B(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          reason: void 0 !== e.reason ? bt(e.reason, Ye.CODE, "reason", t) : void 0
        };
      }
      function jB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.In({
          kind: e.kind,
          reason: e.reason?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function GB(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          timeout: e.timeout,
          toolCallId: e.toolCallId,
          simpleCommands: e.simpleCommands.map(e => bt(e, Ye.CODE, "simple_commands", t)),
          hasInputRedirect: e.hasInputRedirect,
          hasOutputRedirect: e.hasOutputRedirect,
          parsingResult: void 0 !== e.parsingResult ? DB(e.parsingResult, t) : void 0,
          requestedSandboxPolicy: void 0 !== e.requestedSandboxPolicy ? Lk(e.requestedSandboxPolicy, t) : void 0,
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          isBackground: e.isBackground,
          skipApproval: e.skipApproval,
          timeoutBehavior: e.timeoutBehavior,
          hardTimeout: e.hardTimeout,
          description: e.description,
          classifierResult: void 0 !== e.classifierResult ? NB(e.classifierResult, t) : void 0,
          closeStdin: e.closeStdin,
          outputNotification: void 0 !== e.outputNotification ? UB(e.outputNotification, t) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? cm(e.smartModeApproval, t) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? $B(e.hookApprovalRequirement, t) : void 0,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => bt(e, Ye.CODE, "admin_command_denylist", t)),
          requestId: e.requestId,
          secretScopeId: e.secretScopeId
        };
      }
      function zB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.a({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          timeout: e.timeout,
          toolCallId: e.toolCallId,
          simpleCommands: e.simpleCommands.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          hasInputRedirect: e.hasInputRedirect,
          hasOutputRedirect: e.hasOutputRedirect,
          parsingResult: void 0 !== e.parsingResult ? qB(e.parsingResult, t, r) : void 0,
          requestedSandboxPolicy: void 0 !== e.requestedSandboxPolicy ? $k(e.requestedSandboxPolicy, t, r) : void 0,
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          isBackground: e.isBackground,
          skipApproval: e.skipApproval,
          timeoutBehavior: e.timeoutBehavior,
          hardTimeout: e.hardTimeout,
          description: e.description,
          classifierResult: void 0 !== e.classifierResult ? FB(e.classifierResult, t, r) : void 0,
          closeStdin: e.closeStdin,
          outputNotification: void 0 !== e.outputNotification ? LB(e.outputNotification, t, r) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? lm(e.smartModeApproval, t, r) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? jB(e.hookApprovalRequirement, t, r) : void 0,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          requestId: e.requestId,
          secretScopeId: e.secretScopeId
        });
      }
      function WB(e, t) {
        return {
          _privacyMode: t,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Lk(e.sandboxPolicy, t) : void 0,
          isBackground: e.isBackground,
          terminalsFolder: void 0 !== e.terminalsFolder ? bt(e.terminalsFolder, Ye.PATH, "terminals_folder", t) : void 0,
          pid: e.pid,
          result: HB(e.result, t)
        };
      }
      function HB(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: fD(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: yD(e.value, t)
            };
          case "timeout":
            return {
              case: "timeout",
              value: vD(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: bD(e.value, t)
            };
          case "spawnError":
            return {
              case: "spawnError",
              value: ED(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: kD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function KB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.W4({
          sandboxPolicy: void 0 !== e.sandboxPolicy ? $k(e.sandboxPolicy, t, r) : void 0,
          isBackground: e.isBackground,
          terminalsFolder: e.terminalsFolder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pid: e.pid,
          result: VB(e.result, t, r)
        });
      }
      function VB(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: gD(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: wD(e.value, t, r)
            };
          case "timeout":
            return {
              case: "timeout",
              value: _D(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: SD(e.value, t, r)
            };
          case "spawnError":
            return {
              case: "spawnError",
              value: ID(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: xD(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function YB(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          memoryLimitBytes: e.memoryLimitBytes
        };
      }
      function QB(e, t, r) {
        return new BB.iH({
          kind: e.kind,
          memoryLimitBytes: e.memoryLimitBytes
        });
      }
      function XB(e, t) {
        return {
          _privacyMode: t,
          data: bt(e.data, Ye.CODE, "data", t)
        };
      }
      function ZB(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.o0({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function eD(e, t) {
        return {
          data: bt("", Ye.CODE, "data", e),
          ...t,
          _privacyMode: e
        };
      }
      function tD(e, t) {
        return {
          _privacyMode: t,
          data: bt(e.data, Ye.CODE, "data", t)
        };
      }
      function rD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.Db({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function nD(e, t) {
        return {
          data: bt("", Ye.CODE, "data", e),
          ...t,
          _privacyMode: e
        };
      }
      function sD(e, t) {
        return {
          _privacyMode: t,
          code: e.code,
          cwd: bt(e.cwd, Ye.PATH, "cwd", t),
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0,
          aborted: e.aborted,
          abortReason: e.abortReason,
          localExecutionTimeMs: e.localExecutionTimeMs,
          oomKill: void 0 !== e.oomKill ? YB(e.oomKill, t) : void 0
        };
      }
      function oD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.vb({
          code: e.code,
          cwd: e.cwd.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0,
          aborted: e.aborted,
          abortReason: e.abortReason,
          localExecutionTimeMs: e.localExecutionTimeMs,
          oomKill: void 0 !== e.oomKill ? QB(e.oomKill) : void 0
        });
      }
      function iD(e, t) {
        return {
          code: 0,
          cwd: bt("", Ye.PATH, "cwd", e),
          outputLocation: void 0,
          aborted: !1,
          abortReason: void 0,
          localExecutionTimeMs: void 0,
          oomKill: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function aD(e, t) {
        return {
          _privacyMode: t,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Lk(e.sandboxPolicy, t) : void 0,
          command: void 0 !== e.command ? bt(e.command, Ye.CODE, "command", t) : void 0
        };
      }
      function cD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.tD({
          sandboxPolicy: void 0 !== e.sandboxPolicy ? $k(e.sandboxPolicy, t, r) : void 0,
          command: e.command?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function lD(e, t) {
        return {
          sandboxPolicy: void 0,
          command: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function uD(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          pid: e.pid,
          msToWait: e.msToWait,
          reason: e.reason
        };
      }
      function dD(e, t) {
        return {
          _privacyMode: t,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => hx(e, t))
        };
      }
      function pD(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          sandboxPolicyType: e.sandboxPolicyType,
          reason: bt(e.reason, Ye.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function mD(e, t) {
        return {
          _privacyMode: t,
          event: hD(e.event, t)
        };
      }
      function hD(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: XB(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: tD(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: sD(e.value, t)
            };
          case "start":
            return {
              case: "start",
              value: aD(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: bD(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: kD(e.value, t)
            };
          case "backgrounded":
            return {
              case: "backgrounded",
              value: uD(e.value, t)
            };
          case "hookContext":
            return {
              case: "hookContext",
              value: dD(e.value, t)
            };
          case "sandboxUnsupported":
            return {
              case: "sandboxUnsupported",
              value: pD(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function fD(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: bt(e.stdout, Ye.CODE, "stdout", t),
          stderr: bt(e.stderr, Ye.CODE, "stderr", t),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0,
          shellId: e.shellId,
          interleavedOutput: void 0 !== e.interleavedOutput ? bt(e.interleavedOutput, Ye.CODE, "interleaved_output", t) : void 0,
          pid: e.pid,
          msToWait: e.msToWait,
          localExecutionTimeMs: e.localExecutionTimeMs,
          backgroundReason: e.backgroundReason,
          outputHead: void 0 !== e.outputHead ? bt(e.outputHead, Ye.CODE, "output_head", t) : void 0,
          outputTail: void 0 !== e.outputTail ? bt(e.outputTail, Ye.CODE, "output_tail", t) : void 0,
          elidedChars: e.elidedChars
        };
      }
      function gD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.QR({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: e.stdout.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          stderr: e.stderr.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0,
          shellId: e.shellId,
          interleavedOutput: e.interleavedOutput?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pid: e.pid,
          msToWait: e.msToWait,
          localExecutionTimeMs: e.localExecutionTimeMs,
          backgroundReason: e.backgroundReason,
          outputHead: e.outputHead?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputTail: e.outputTail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          elidedChars: e.elidedChars
        });
      }
      function yD(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: bt(e.stdout, Ye.CODE, "stdout", t),
          stderr: bt(e.stderr, Ye.CODE, "stderr", t),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? im(e.outputLocation, t) : void 0,
          interleavedOutput: void 0 !== e.interleavedOutput ? bt(e.interleavedOutput, Ye.CODE, "interleaved_output", t) : void 0,
          abortReason: e.abortReason,
          aborted: e.aborted,
          localExecutionTimeMs: e.localExecutionTimeMs,
          outputHead: void 0 !== e.outputHead ? bt(e.outputHead, Ye.CODE, "output_head", t) : void 0,
          outputTail: void 0 !== e.outputTail ? bt(e.outputTail, Ye.CODE, "output_tail", t) : void 0,
          elidedChars: e.elidedChars,
          oomKill: void 0 !== e.oomKill ? YB(e.oomKill, t) : void 0
        };
      }
      function wD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.xC({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: e.stdout.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          stderr: e.stderr.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? am(e.outputLocation, t, r) : void 0,
          interleavedOutput: e.interleavedOutput?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          abortReason: e.abortReason,
          aborted: e.aborted,
          localExecutionTimeMs: e.localExecutionTimeMs,
          outputHead: e.outputHead?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputTail: e.outputTail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          elidedChars: e.elidedChars,
          oomKill: void 0 !== e.oomKill ? QB(e.oomKill) : void 0
        });
      }
      function vD(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          timeoutMs: e.timeoutMs
        };
      }
      function _D(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.eG({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          timeoutMs: e.timeoutMs
        });
      }
      function bD(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          reason: bt(e.reason, Ye.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function SD(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new BB.pZ({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function kD(e, t) {
        return {
          _privacyMode: t,
          command: bt(e.command, Ye.CODE, "command", t),
          workingDirectory: bt(e.workingDirectory, Ye.PATH, "working_directory", t),
          error: bt(e.error, Ye.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }