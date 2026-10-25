var vL = r(93520);
      function wL(e, t) {
        return {
          _privacyMode: t,
          content: br(e.content, Vt.CODE, "content", t)
        };
      }
      function bL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new vL.bj({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function _L(e, t) {
        return {
          _privacyMode: t,
          url: br(e.url, Vt.PATH, "url", t),
          alt: void 0 !== e.alt ? br(e.alt, Vt.CODE, "alt", t) : void 0
        };
      }
      function SL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new vL.Z9({
          url: e.url.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          alt: e.alt?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function xL(e, t) {
        return {
          _privacyMode: t,
          replyTo: e.replyTo,
          message: kL(e.message, t)
        };
      }
      function kL(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: wL(e.value, t)
            };
          case "attachment":
            return {
              case: "attachment",
              value: _L(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function TL(e, t, r) {
        return new vL.Xg({
          replyTo: e.replyTo,
          message: EL(e.message, t, r)
        });
      }
      function EL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "text":
            return {
              case: "text",
              value: bL(e.value, t, r)
            };
          case "attachment":
            return {
              case: "attachment",
              value: SL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function CL(e, t) {
        return {
          _privacyMode: t,
          timestamp: e.timestamp,
          messageId: e.messageId
        };
      }
      function IL(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function AL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new vL._M({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function PL(e, t) {
        return {
          _privacyMode: t,
          result: ML(e.result, t)
        };
      }
      function ML(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: CL(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: IL(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function RL(e, t, r) {
        return new vL.HU({
          result: OL(e.result, t, r)
        });
      }
      function OL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (n = e.value, new vL.P7({
                timestamp: n.timestamp,
                messageId: n.messageId
              }))
            };
          case "error":
            return {
              case: "error",
              value: AL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function DL(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? xL(e.args, t) : void 0,
          result: void 0 !== e.result ? PL(e.result, t) : void 0
        };
      }
      function NL(e, t, r) {
        return new vL.wl({
          args: void 0 !== e.args ? TL(e.args, t, r) : void 0,
          result: void 0 !== e.result ? RL(e.result, t, r) : void 0
        });
      }
      var FL = r(12522);
      function LL(e, t) {
        return {
          _privacyMode: t,
          message: br(e.message, Vt.CODE, "message", t)
        };
      }
      function UL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new FL.qI({
          message: e.message.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function BL(e, t) {
        return {
          _privacyMode: t
        };
      }
      function $L(e, t) {
        return {
          _privacyMode: t,
          error: br(e.error, Vt.CODE, "error", t)
        };
      }
      function qL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new FL.zB({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function jL(e, t) {
        return {
          _privacyMode: t,
          result: JL(e.result, t)
        };
      }
      function JL(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: BL(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: $L(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function zL(e, t, r) {
        return new FL.Gg({
          result: HL(e.result, t, r)
        });
      }
      function HL(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: (e.value, new FL.__({}))
            };
          case "error":
            return {
              case: "error",
              value: qL(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function WL(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? LL(e.args, t) : void 0,
          result: void 0 !== e.result ? jL(e.result, t) : void 0
        };
      }
      function GL(e, t, r) {
        return new FL.fC({
          args: void 0 !== e.args ? UL(e.args, t, r) : void 0,
          result: void 0 !== e.result ? zL(e.result, t, r) : void 0
        });
      }
      var YL = r(37735);
      function VL(e, t) {
        return {
          _privacyMode: t,
          installCommand: br(e.installCommand, Vt.CODE, "install_command", t),
          startCommand: br(e.startCommand, Vt.CODE, "start_command", t),
          dockerfileContents: br(e.dockerfileContents, Vt.CODE, "dockerfile_contents", t)
        };
      }
      function KL(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new YL.BI({
          installCommand: e.installCommand.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          startCommand: e.startCommand.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          dockerfileContents: e.dockerfileContents.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function ZL(e, t) {
        return {
          _privacyMode: t,
          result: XL(e.result, t)
        };
      }
      function XL(e, t) {
        return e && void 0 !== e.case && "success" === e.case ? {
          case: "success",
          value: tU(e.value, t)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function QL(e, t, r) {
        return new YL.r$({
          result: eU(e.result, t, r)
        });
      }
      function eU(e, t, r) {
        return e && void 0 !== e.case && "success" === e.case ? {
          case: "success",
          value: rU(e.value, t, r)
        } : {
          case: void 0,
          value: void 0
        };
      }
      function tU(e, t) {
        return {
          _privacyMode: t
        };
      }
      function rU(e, t, r) {
        return new YL.JH({});
      }
      function nU(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? VL(e.args, t) : void 0,
          result: void 0 !== e.result ? ZL(e.result, t) : void 0
        };
      }
      function oU(e, t, r) {
        return new YL.MU({
          args: void 0 !== e.args ? KL(e.args, t, r) : void 0,
          result: void 0 !== e.result ? QL(e.result, t, r) : void 0
        });
      }
      function sU(e, t) {
        return {
          _privacyMode: t,
          parsingFailed: e.parsingFailed,
          executableCommands: e.executableCommands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: br(e.name, Vt.CODE, "name", t),
              args: e.args.map(e => function (e, t) {
                return {
                  _privacyMode: t,
                  type: e.type,
                  value: br(e.value, Vt.CODE, "value", t)
                };
              }(e, t)),
              fullText: br(e.fullText, Vt.CODE, "full_text", t)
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
              targetText: void 0 !== e.targetText ? br(e.targetText, Vt.PATH, "target_text", t) : void 0
            };
          }(e, t))
        };
      }
      function iU(e, t, r) {
        return new $.HO({
          parsingFailed: e.parsingFailed,
          executableCommands: e.executableCommands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new $.Pv({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              args: e.args.map(e => function (e, t, r) {
                const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
                  o = r?.enforcing;
                return new $.r6({
                  type: e.type,
                  value: e.value.unwrap(t, {
                    redactUnallowedFieldsInsteadOfThrowing: n,
                    enforcing: o
                  })
                });
              }(e, t, r)),
              fullText: e.fullText.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r)),
          hasRedirects: e.hasRedirects,
          hasCommandSubstitution: e.hasCommandSubstitution,
          allRedirectsAreDevNull: e.allRedirectsAreDevNull,
          redirects: e.redirects.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new $.mW({
              operator: e.operator,
              destinationFds: e.destinationFds,
              targetNodeType: e.targetNodeType,
              targetText: e.targetText?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })
            });
          }(e, t, r))
        });
      }
      function aU(e, t) {
        return {
          parsingFailed: !1,
          executableCommands: [],
          hasRedirects: !1,
          hasCommandSubstitution: !1,
          allRedirectsAreDevNull: void 0,
          redirects: [],
          ...t,
          _privacyMode: e
        };
      }
      function lU(e, t) {
        return {
          _privacyMode: t,
          commands: e.commands.map(e => function (e, t) {
            return {
              _privacyMode: t,
              name: br(e.name, Vt.CODE, "name", t),
              arguments: e.arguments.map(e => br(e, Vt.CODE, "arguments", t)),
              suggestedAllowlistEntry: void 0 !== e.suggestedAllowlistEntry ? br(e.suggestedAllowlistEntry, Vt.CODE, "suggested_allowlist_entry", t) : void 0,
              subcommandTokens: e.subcommandTokens.map(e => br(e, Vt.CODE, "subcommand_tokens", t))
            };
          }(e, t)),
          suggestedSandboxMode: e.suggestedSandboxMode,
          classificationFailed: e.classificationFailed
        };
      }
      function cU(e, t, r) {
        return new $.E4({
          commands: e.commands.map(e => function (e, t, r) {
            const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
              o = r?.enforcing;
            return new $.nD({
              name: e.name.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              arguments: e.arguments.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              })),
              suggestedAllowlistEntry: e.suggestedAllowlistEntry?.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }),
              subcommandTokens: e.subcommandTokens.map(e => e.unwrap(t, {
                redactUnallowedFieldsInsteadOfThrowing: n,
                enforcing: o
              }))
            });
          }(e, t, r)),
          suggestedSandboxMode: e.suggestedSandboxMode,
          classificationFailed: e.classificationFailed
        });
      }
      function uU(e, t) {
        return {
          _privacyMode: t,
          pattern: br(e.pattern, Vt.CODE, "pattern", t),
          reason: br(e.reason, Vt.CODE, "reason", t),
          debounce: e.debounce,
          notificationLimit: e.notificationLimit
        };
      }
      function dU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.$F({
          pattern: e.pattern.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          debounce: e.debounce,
          notificationLimit: e.notificationLimit
        });
      }
      function pU(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          reason: void 0 !== e.reason ? br(e.reason, Vt.CODE, "reason", t) : void 0
        };
      }
      function hU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.In({
          kind: e.kind,
          reason: e.reason?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function mU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          timeout: e.timeout,
          toolCallId: e.toolCallId,
          simpleCommands: e.simpleCommands.map(e => br(e, Vt.CODE, "simple_commands", t)),
          hasInputRedirect: e.hasInputRedirect,
          hasOutputRedirect: e.hasOutputRedirect,
          parsingResult: void 0 !== e.parsingResult ? sU(e.parsingResult, t) : void 0,
          requestedSandboxPolicy: void 0 !== e.requestedSandboxPolicy ? wE(e.requestedSandboxPolicy, t) : void 0,
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          isBackground: e.isBackground,
          skipApproval: e.skipApproval,
          timeoutBehavior: e.timeoutBehavior,
          hardTimeout: e.hardTimeout,
          description: e.description,
          classifierResult: void 0 !== e.classifierResult ? lU(e.classifierResult, t) : void 0,
          closeStdin: e.closeStdin,
          outputNotification: void 0 !== e.outputNotification ? uU(e.outputNotification, t) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? Hf(e.smartModeApproval, t) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? pU(e.hookApprovalRequirement, t) : void 0,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => br(e, Vt.CODE, "admin_command_denylist", t)),
          requestId: e.requestId,
          secretScopeId: e.secretScopeId
        };
      }
      function fU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.a({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          timeout: e.timeout,
          toolCallId: e.toolCallId,
          simpleCommands: e.simpleCommands.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          hasInputRedirect: e.hasInputRedirect,
          hasOutputRedirect: e.hasOutputRedirect,
          parsingResult: void 0 !== e.parsingResult ? iU(e.parsingResult, t, r) : void 0,
          requestedSandboxPolicy: void 0 !== e.requestedSandboxPolicy ? bE(e.requestedSandboxPolicy, t, r) : void 0,
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          isBackground: e.isBackground,
          skipApproval: e.skipApproval,
          timeoutBehavior: e.timeoutBehavior,
          hardTimeout: e.hardTimeout,
          description: e.description,
          classifierResult: void 0 !== e.classifierResult ? cU(e.classifierResult, t, r) : void 0,
          closeStdin: e.closeStdin,
          outputNotification: void 0 !== e.outputNotification ? dU(e.outputNotification, t, r) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? Wf(e.smartModeApproval, t, r) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? hU(e.hookApprovalRequirement, t, r) : void 0,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })),
          requestId: e.requestId,
          secretScopeId: e.secretScopeId
        });
      }
      function gU(e, t) {
        return {
          _privacyMode: t,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? wE(e.sandboxPolicy, t) : void 0,
          isBackground: e.isBackground,
          terminalsFolder: void 0 !== e.terminalsFolder ? br(e.terminalsFolder, Vt.PATH, "terminals_folder", t) : void 0,
          pid: e.pid,
          result: yU(e.result, t)
        };
      }
      function yU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: UU(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: $U(e.value, t)
            };
          case "timeout":
            return {
              case: "timeout",
              value: jU(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: zU(e.value, t)
            };
          case "spawnError":
            return {
              case: "spawnError",
              value: YU(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: WU(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function vU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.W4({
          sandboxPolicy: void 0 !== e.sandboxPolicy ? bE(e.sandboxPolicy, t, r) : void 0,
          isBackground: e.isBackground,
          terminalsFolder: e.terminalsFolder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          pid: e.pid,
          result: wU(e.result, t, r)
        });
      }
      function wU(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: BU(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: qU(e.value, t, r)
            };
          case "timeout":
            return {
              case: "timeout",
              value: JU(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: HU(e.value, t, r)
            };
          case "spawnError":
            return {
              case: "spawnError",
              value: VU(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: GU(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function bU(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          memoryLimitBytes: e.memoryLimitBytes
        };
      }
      function _U(e, t, r) {
        return new $.iH({
          kind: e.kind,
          memoryLimitBytes: e.memoryLimitBytes
        });
      }
      function SU(e, t) {
        return {
          _privacyMode: t,
          data: br(e.data, Vt.CODE, "data", t)
        };
      }
      function xU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.o0({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function kU(e, t) {
        return {
          data: br("", Vt.CODE, "data", e),
          ...t,
          _privacyMode: e
        };
      }
      function TU(e, t) {
        return {
          _privacyMode: t,
          data: br(e.data, Vt.CODE, "data", t)
        };
      }
      function EU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.Db({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function CU(e, t) {
        return {
          data: br("", Vt.CODE, "data", e),
          ...t,
          _privacyMode: e
        };
      }
      function IU(e, t) {
        return {
          _privacyMode: t,
          code: e.code,
          cwd: br(e.cwd, Vt.PATH, "cwd", t),
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0,
          aborted: e.aborted,
          abortReason: e.abortReason,
          localExecutionTimeMs: e.localExecutionTimeMs,
          oomKill: void 0 !== e.oomKill ? bU(e.oomKill, t) : void 0
        };
      }
      function AU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.vb({
          code: e.code,
          cwd: e.cwd.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0,
          aborted: e.aborted,
          abortReason: e.abortReason,
          localExecutionTimeMs: e.localExecutionTimeMs,
          oomKill: void 0 !== e.oomKill ? _U(e.oomKill) : void 0
        });
      }
      function PU(e, t) {
        return {
          code: 0,
          cwd: br("", Vt.PATH, "cwd", e),
          outputLocation: void 0,
          aborted: !1,
          abortReason: void 0,
          localExecutionTimeMs: void 0,
          oomKill: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function MU(e, t) {
        return {
          _privacyMode: t,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? wE(e.sandboxPolicy, t) : void 0,
          command: void 0 !== e.command ? br(e.command, Vt.CODE, "command", t) : void 0
        };
      }
      function RU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.tD({
          sandboxPolicy: void 0 !== e.sandboxPolicy ? bE(e.sandboxPolicy, t, r) : void 0,
          command: e.command?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          })
        });
      }
      function OU(e, t) {
        return {
          sandboxPolicy: void 0,
          command: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function DU(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          pid: e.pid,
          msToWait: e.msToWait,
          reason: e.reason
        };
      }
      function NU(e, t) {
        return {
          _privacyMode: t,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => WE(e, t))
        };
      }
      function FU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          sandboxPolicyType: e.sandboxPolicyType,
          reason: br(e.reason, Vt.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function LU(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: SU(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: TU(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: IU(e.value, t)
            };
          case "start":
            return {
              case: "start",
              value: MU(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: zU(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: WU(e.value, t)
            };
          case "backgrounded":
            return {
              case: "backgrounded",
              value: DU(e.value, t)
            };
          case "hookContext":
            return {
              case: "hookContext",
              value: NU(e.value, t)
            };
          case "sandboxUnsupported":
            return {
              case: "sandboxUnsupported",
              value: FU(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function UU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: br(e.stdout, Vt.CODE, "stdout", t),
          stderr: br(e.stderr, Vt.CODE, "stderr", t),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0,
          shellId: e.shellId,
          interleavedOutput: void 0 !== e.interleavedOutput ? br(e.interleavedOutput, Vt.CODE, "interleaved_output", t) : void 0,
          pid: e.pid,
          msToWait: e.msToWait,
          localExecutionTimeMs: e.localExecutionTimeMs,
          backgroundReason: e.backgroundReason,
          outputHead: void 0 !== e.outputHead ? br(e.outputHead, Vt.CODE, "output_head", t) : void 0,
          outputTail: void 0 !== e.outputTail ? br(e.outputTail, Vt.CODE, "output_tail", t) : void 0,
          elidedChars: e.elidedChars
        };
      }
      function BU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.QR({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: e.stdout.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          stderr: e.stderr.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0,
          shellId: e.shellId,
          interleavedOutput: e.interleavedOutput?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          pid: e.pid,
          msToWait: e.msToWait,
          localExecutionTimeMs: e.localExecutionTimeMs,
          backgroundReason: e.backgroundReason,
          outputHead: e.outputHead?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputTail: e.outputTail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          elidedChars: e.elidedChars
        });
      }
      function $U(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: br(e.stdout, Vt.CODE, "stdout", t),
          stderr: br(e.stderr, Vt.CODE, "stderr", t),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? Jf(e.outputLocation, t) : void 0,
          interleavedOutput: void 0 !== e.interleavedOutput ? br(e.interleavedOutput, Vt.CODE, "interleaved_output", t) : void 0,
          abortReason: e.abortReason,
          aborted: e.aborted,
          localExecutionTimeMs: e.localExecutionTimeMs,
          outputHead: void 0 !== e.outputHead ? br(e.outputHead, Vt.CODE, "output_head", t) : void 0,
          outputTail: void 0 !== e.outputTail ? br(e.outputTail, Vt.CODE, "output_tail", t) : void 0,
          elidedChars: e.elidedChars,
          oomKill: void 0 !== e.oomKill ? bU(e.oomKill, t) : void 0
        };
      }
      function qU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.xC({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: e.stdout.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          stderr: e.stderr.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? zf(e.outputLocation, t, r) : void 0,
          interleavedOutput: e.interleavedOutput?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          abortReason: e.abortReason,
          aborted: e.aborted,
          localExecutionTimeMs: e.localExecutionTimeMs,
          outputHead: e.outputHead?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          outputTail: e.outputTail?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          elidedChars: e.elidedChars,
          oomKill: void 0 !== e.oomKill ? _U(e.oomKill) : void 0
        });
      }
      function jU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          timeoutMs: e.timeoutMs
        };
      }
      function JU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.eG({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          timeoutMs: e.timeoutMs
        });
      }
      function zU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          reason: br(e.reason, Vt.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function HU(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          o = r?.enforcing;
        return new $.pZ({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: o
          }),
          isReadonly: e.isReadonly
        });
      }
      function WU(e, t) {
        return {
          _privacyMode: t,
          command: br(e.command, Vt.CODE, "command", t),
          workingDirectory: br(e.workingDirectory, Vt.PATH, "working_directory", t),
          error: br(e.error, Vt.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }