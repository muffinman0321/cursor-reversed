function Rk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.a({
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
          parsingResult: void 0 !== e.parsingResult ? vk(e.parsingResult, t, r) : void 0,
          requestedSandboxPolicy: void 0 !== e.requestedSandboxPolicy ? eu(e.requestedSandboxPolicy, t, r) : void 0,
          fileOutputThresholdBytes: e.fileOutputThresholdBytes,
          isBackground: e.isBackground,
          skipApproval: e.skipApproval,
          timeoutBehavior: e.timeoutBehavior,
          hardTimeout: e.hardTimeout,
          description: e.description,
          classifierResult: void 0 !== e.classifierResult ? Sk(e.classifierResult, t, r) : void 0,
          closeStdin: e.closeStdin,
          outputNotification: void 0 !== e.outputNotification ? Ik(e.outputNotification, t, r) : void 0,
          smartModeApproval: void 0 !== e.smartModeApproval ? p(e.smartModeApproval, t, r) : void 0,
          hookApprovalRequirement: void 0 !== e.hookApprovalRequirement ? Ak(e.hookApprovalRequirement, t, r) : void 0,
          conversationId: e.conversationId,
          adminCommandDenylist: e.adminCommandDenylist.map(e => e.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })),
          requestId: e.requestId,
          secretScopeId: e.secretScopeId
        });
      }
      function Bk(e, t) {
        return {
          command: (0, n.cZ)("", n.po.CODE, "command", e),
          workingDirectory: (0, n.cZ)("", n.po.PATH, "working_directory", e),
          timeout: 0,
          toolCallId: "",
          simpleCommands: [],
          hasInputRedirect: !1,
          hasOutputRedirect: !1,
          parsingResult: void 0,
          requestedSandboxPolicy: void 0,
          fileOutputThresholdBytes: void 0,
          isBackground: !1,
          skipApproval: !1,
          timeoutBehavior: 0,
          hardTimeout: void 0,
          description: void 0,
          classifierResult: void 0,
          closeStdin: !1,
          outputNotification: void 0,
          smartModeApproval: void 0,
          hookApprovalRequirement: void 0,
          conversationId: void 0,
          adminCommandDenylist: [],
          requestId: void 0,
          secretScopeId: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function Mk(e, t) {
        return {
          _privacyMode: t,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Xl(e.sandboxPolicy, t) : void 0,
          isBackground: e.isBackground,
          terminalsFolder: void 0 !== e.terminalsFolder ? (0, n.cZ)(e.terminalsFolder, n.po.PATH, "terminals_folder", t) : void 0,
          pid: e.pid,
          result: qk(e.result, t)
        };
      }
      function qk(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: cI(e.value, t)
            };
          case "failure":
            return {
              case: "failure",
              value: uI(e.value, t)
            };
          case "timeout":
            return {
              case: "timeout",
              value: pI(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: hI(e.value, t)
            };
          case "spawnError":
            return {
              case: "spawnError",
              value: wI(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: gI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Ok(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.W4({
          sandboxPolicy: void 0 !== e.sandboxPolicy ? eu(e.sandboxPolicy, t, r) : void 0,
          isBackground: e.isBackground,
          terminalsFolder: e.terminalsFolder?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pid: e.pid,
          result: Dk(e.result, t, r)
        });
      }
      function Dk(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: lI(e.value, t, r)
            };
          case "failure":
            return {
              case: "failure",
              value: dI(e.value, t, r)
            };
          case "timeout":
            return {
              case: "timeout",
              value: mI(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fI(e.value, t, r)
            };
          case "spawnError":
            return {
              case: "spawnError",
              value: vI(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: yI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function Nk(e, t) {
        return {
          _privacyMode: t,
          kind: e.kind,
          memoryLimitBytes: e.memoryLimitBytes
        };
      }
      function Uk(e, t, r) {
        return new yk.iH({
          kind: e.kind,
          memoryLimitBytes: e.memoryLimitBytes
        });
      }
      function Fk(e, t) {
        return {
          _privacyMode: t,
          data: (0, n.cZ)(e.data, n.po.CODE, "data", t)
        };
      }
      function $k(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.o0({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Lk(e, t) {
        return {
          data: (0, n.cZ)("", n.po.CODE, "data", e),
          ...t,
          _privacyMode: e
        };
      }
      function jk(e, t) {
        return {
          _privacyMode: t,
          data: (0, n.cZ)(e.data, n.po.CODE, "data", t)
        };
      }
      function Gk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.Db({
          data: e.data.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function zk(e, t) {
        return {
          data: (0, n.cZ)("", n.po.CODE, "data", e),
          ...t,
          _privacyMode: e
        };
      }
      function Hk(e, t) {
        return {
          _privacyMode: t,
          code: e.code,
          cwd: (0, n.cZ)(e.cwd, n.po.PATH, "cwd", t),
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0,
          aborted: e.aborted,
          abortReason: e.abortReason,
          localExecutionTimeMs: e.localExecutionTimeMs,
          oomKill: void 0 !== e.oomKill ? Nk(e.oomKill, t) : void 0
        };
      }
      function Wk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.vb({
          code: e.code,
          cwd: e.cwd.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0,
          aborted: e.aborted,
          abortReason: e.abortReason,
          localExecutionTimeMs: e.localExecutionTimeMs,
          oomKill: void 0 !== e.oomKill ? Uk(e.oomKill) : void 0
        });
      }
      function Kk(e, t) {
        return {
          code: 0,
          cwd: (0, n.cZ)("", n.po.PATH, "cwd", e),
          outputLocation: void 0,
          aborted: !1,
          abortReason: void 0,
          localExecutionTimeMs: void 0,
          oomKill: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function Vk(e, t) {
        return {
          _privacyMode: t,
          sandboxPolicy: void 0 !== e.sandboxPolicy ? Xl(e.sandboxPolicy, t) : void 0,
          command: void 0 !== e.command ? (0, n.cZ)(e.command, n.po.CODE, "command", t) : void 0
        };
      }
      function Yk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.tD({
          sandboxPolicy: void 0 !== e.sandboxPolicy ? eu(e.sandboxPolicy, t, r) : void 0,
          command: e.command?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function Zk(e, t) {
        return {
          sandboxPolicy: void 0,
          command: void 0,
          ...t,
          _privacyMode: e
        };
      }
      function Qk(e, t) {
        return {
          _privacyMode: t,
          shellId: e.shellId,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          pid: e.pid,
          msToWait: e.msToWait,
          reason: e.reason
        };
      }
      function Xk(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.Y9({
          shellId: e.shellId,
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          pid: e.pid,
          msToWait: e.msToWait,
          reason: e.reason
        });
      }
      function eI(e, t) {
        return {
          _privacyMode: t,
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Eu(e, t))
        };
      }
      function tI(e, t, r) {
        return new yk.Ng({
          hookAdditionalContexts: e.hookAdditionalContexts.map(e => Cu(e, t, r))
        });
      }
      function rI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          sandboxPolicyType: e.sandboxPolicyType,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function nI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.rI({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          sandboxPolicyType: e.sandboxPolicyType,
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function sI(e, t) {
        return {
          _privacyMode: t,
          event: oI(e.event, t)
        };
      }
      function oI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: Fk(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: jk(e.value, t)
            };
          case "exit":
            return {
              case: "exit",
              value: Hk(e.value, t)
            };
          case "start":
            return {
              case: "start",
              value: Vk(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: hI(e.value, t)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: gI(e.value, t)
            };
          case "backgrounded":
            return {
              case: "backgrounded",
              value: Qk(e.value, t)
            };
          case "hookContext":
            return {
              case: "hookContext",
              value: eI(e.value, t)
            };
          case "sandboxUnsupported":
            return {
              case: "sandboxUnsupported",
              value: rI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function iI(e, t, r) {
        return new yk.FI({
          event: aI(e.event, t, r)
        });
      }
      function aI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: $k(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: Gk(e.value, t, r)
            };
          case "exit":
            return {
              case: "exit",
              value: Wk(e.value, t, r)
            };
          case "start":
            return {
              case: "start",
              value: Yk(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fI(e.value, t, r)
            };
          case "permissionDenied":
            return {
              case: "permissionDenied",
              value: yI(e.value, t, r)
            };
          case "backgrounded":
            return {
              case: "backgrounded",
              value: Xk(e.value, t, r)
            };
          case "hookContext":
            return {
              case: "hookContext",
              value: tI(e.value, t, r)
            };
          case "sandboxUnsupported":
            return {
              case: "sandboxUnsupported",
              value: nI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: (0, n.cZ)(e.stdout, n.po.CODE, "stdout", t),
          stderr: (0, n.cZ)(e.stderr, n.po.CODE, "stderr", t),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0,
          shellId: e.shellId,
          interleavedOutput: void 0 !== e.interleavedOutput ? (0, n.cZ)(e.interleavedOutput, n.po.CODE, "interleaved_output", t) : void 0,
          pid: e.pid,
          msToWait: e.msToWait,
          localExecutionTimeMs: e.localExecutionTimeMs,
          backgroundReason: e.backgroundReason,
          outputHead: void 0 !== e.outputHead ? (0, n.cZ)(e.outputHead, n.po.CODE, "output_head", t) : void 0,
          outputTail: void 0 !== e.outputTail ? (0, n.cZ)(e.outputTail, n.po.CODE, "output_tail", t) : void 0,
          elidedChars: e.elidedChars
        };
      }
      function lI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.QR({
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
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0,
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
      function uI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          exitCode: e.exitCode,
          signal: e.signal,
          stdout: (0, n.cZ)(e.stdout, n.po.CODE, "stdout", t),
          stderr: (0, n.cZ)(e.stderr, n.po.CODE, "stderr", t),
          executionTime: e.executionTime,
          outputLocation: void 0 !== e.outputLocation ? l(e.outputLocation, t) : void 0,
          interleavedOutput: void 0 !== e.interleavedOutput ? (0, n.cZ)(e.interleavedOutput, n.po.CODE, "interleaved_output", t) : void 0,
          abortReason: e.abortReason,
          aborted: e.aborted,
          localExecutionTimeMs: e.localExecutionTimeMs,
          outputHead: void 0 !== e.outputHead ? (0, n.cZ)(e.outputHead, n.po.CODE, "output_head", t) : void 0,
          outputTail: void 0 !== e.outputTail ? (0, n.cZ)(e.outputTail, n.po.CODE, "output_tail", t) : void 0,
          elidedChars: e.elidedChars,
          oomKill: void 0 !== e.oomKill ? Nk(e.oomKill, t) : void 0
        };
      }
      function dI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.xC({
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
          outputLocation: void 0 !== e.outputLocation ? u(e.outputLocation, t, r) : void 0,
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
          oomKill: void 0 !== e.oomKill ? Uk(e.oomKill) : void 0
        });
      }
      function pI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          timeoutMs: e.timeoutMs
        };
      }
      function mI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.eG({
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
      function hI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t),
          isReadonly: e.isReadonly
        };
      }
      function fI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.pZ({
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
      function gI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t),
          isReadonly: e.isReadonly
        };
      }
      function yI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.jn({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          isReadonly: e.isReadonly
        });
      }
      function wI(e, t) {
        return {
          _privacyMode: t,
          command: (0, n.cZ)(e.command, n.po.CODE, "command", t),
          workingDirectory: (0, n.cZ)(e.workingDirectory, n.po.PATH, "working_directory", t),
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function vI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new yk.mJ({
          command: e.command.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          workingDirectory: e.workingDirectory.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      var _I = r(202);
      function bI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Jk(e.args, t) : void 0,
          result: void 0 !== e.result ? Mk(e.result, t) : void 0,
          description: e.description
        };
      }
      function SI(e, t, r) {
        return new _I.$M({
          args: void 0 !== e.args ? Rk(e.args, t, r) : void 0,
          result: void 0 !== e.result ? Ok(e.result, t, r) : void 0,
          description: e.description
        });
      }
      function kI(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function II(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _I.Ag({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function xI(e, t) {
        return {
          _privacyMode: t,
          content: (0, n.cZ)(e.content, n.po.CODE, "content", t)
        };
      }
      function EI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new _I.zw({
          content: e.content.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function CI(e, t) {
        return {
          _privacyMode: t,
          delta: TI(e.delta, t)
        };
      }
      function TI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: kI(e.value, t)
            };
          case "stderr":
            return {
              case: "stderr",
              value: xI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function PI(e, t, r) {
        return new _I.Nl({
          delta: AI(e.delta, t, r)
        });
      }
      function AI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "stdout":
            return {
              case: "stdout",
              value: II(e.value, t, r)
            };
          case "stderr":
            return {
              case: "stderr",
              value: EI(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      var JI = r(86592);
      function RI(e, t) {
        return {
          _privacyMode: t,
          explanation: void 0 !== e.explanation ? (0, n.cZ)(e.explanation, n.po.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function BI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new JI.uJ({
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function MI(e, t) {
        return {
          _privacyMode: t,
          result: qI(e.result, t)
        };
      }
      function qI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: NI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: FI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OI(e, t, r) {
        return new JI._r({
          result: DI(e.result, t, r)
        });
      }
      function DI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: UI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: $I(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function NI(e, t) {
        return {
          _privacyMode: t
        };
      }
      function UI(e, t, r) {
        return new JI.Ag({});
      }
      function FI(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function $I(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new JI.Fz({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function LI(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? RI(e.args, t) : void 0,
          result: void 0 !== e.result ? MI(e.result, t) : void 0
        };
      }
      function jI(e, t, r) {
        return new JI.Jk({
          args: void 0 !== e.args ? BI(e.args, t, r) : void 0,
          result: void 0 !== e.result ? OI(e.result, t, r) : void 0
        });
      }
      var GI = r(7577);
      function zI(e, t) {
        return {
          _privacyMode: t,
          explanation: void 0 !== e.explanation ? (0, n.cZ)(e.explanation, n.po.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function HI(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new GI.Du({
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function WI(e, t) {
        return {
          _privacyMode: t,
          result: KI(e.result, t)
        };
      }
      function KI(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ZI(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: XI(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function VI(e, t, r) {
        return new GI.RF({
          result: YI(e.result, t, r)
        });
      }
      function YI(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: QI(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: ex(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ZI(e, t) {
        return {
          _privacyMode: t
        };
      }
      function QI(e, t, r) {
        return new GI.d0({});
      }
      function XI(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function ex(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new GI.CA({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function tx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? zI(e.args, t) : void 0,
          result: void 0 !== e.result ? WI(e.result, t) : void 0
        };
      }
      function rx(e, t, r) {
        return new GI.uo({
          args: void 0 !== e.args ? HI(e.args, t, r) : void 0,
          result: void 0 !== e.result ? VI(e.result, t, r) : void 0
        });
      }
      var nx = r(70682);
      function sx(e, t) {
        return {
          _privacyMode: t,
          targetModeId: e.targetModeId,
          explanation: void 0 !== e.explanation ? (0, n.cZ)(e.explanation, n.po.CODE, "explanation", t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function ox(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nx.Bx({
          targetModeId: e.targetModeId,
          explanation: e.explanation?.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          }),
          toolCallId: e.toolCallId
        });
      }
      function ix(e, t) {
        return {
          _privacyMode: t,
          result: ax(e.result, t)
        };
      }
      function ax(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: ux(e.value, t)
            };
          case "error":
            return {
              case: "error",
              value: px(e.value, t)
            };
          case "rejected":
            return {
              case: "rejected",
              value: hx(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function cx(e, t, r) {
        return new nx.l$({
          result: lx(e.result, t, r)
        });
      }
      function lx(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "success":
            return {
              case: "success",
              value: dx(e.value, t, r)
            };
          case "error":
            return {
              case: "error",
              value: mx(e.value, t, r)
            };
          case "rejected":
            return {
              case: "rejected",
              value: fx(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function ux(e, t) {
        return {
          _privacyMode: t,
          fromModeId: e.fromModeId,
          toModeId: e.toModeId
        };
      }
      function dx(e, t, r) {
        return new nx.RO({
          fromModeId: e.fromModeId,
          toModeId: e.toModeId
        });
      }
      function px(e, t) {
        return {
          _privacyMode: t,
          error: (0, n.cZ)(e.error, n.po.CODE, "error", t)
        };
      }
      function mx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nx.eU({
          error: e.error.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function hx(e, t) {
        return {
          _privacyMode: t,
          reason: (0, n.cZ)(e.reason, n.po.CODE, "reason", t)
        };
      }
      function fx(e, t, r) {
        const n = r?.redactUnallowedFieldsInsteadOfThrowing ?? !1,
          s = r?.enforcing;
        return new nx.Ci({
          reason: e.reason.unwrap(t, {
            redactUnallowedFieldsInsteadOfThrowing: n,
            enforcing: s
          })
        });
      }
      function gx(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? sx(e.args, t) : void 0,
          result: void 0 !== e.result ? ix(e.result, t) : void 0
        };
      }