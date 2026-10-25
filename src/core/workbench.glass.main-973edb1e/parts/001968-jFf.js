function jFf(t) {
  switch (t) {
    case "explore":
      return new wY({
        type: {
          case: "explore",
          value: new Kwr()
        }
      });
    case "bash":
      return new wY({
        type: {
          case: "bash",
          value: new vBo()
        }
      });
    case "shell":
      return new wY({
        type: {
          case: "shell",
          value: new Ywr()
        }
      });
    case "computerUse":
      return new wY({
        type: {
          case: "computerUse",
          value: new Vwr()
        }
      });
    case "videoReview":
    case "mediaReview":
      return new wY({
        type: {
          case: "mediaReview",
          value: new gBo()
        }
      });
    case "watchVideo":
      return new wY({
        type: {
          case: "watchVideo",
          value: new yBo()
        }
      });
    case "browserUse":
      return new wY({
        type: {
          case: "browserUse",
          value: new _Bo()
        }
      });
    case "debug":
      return new wY({
        type: {
          case: "debug",
          value: new Xwr()
        }
      });
    case "vmSetupHelper":
      return new wY({
        type: {
          case: "vmSetupHelper",
          value: new bBo()
        }
      });
    case "generalPurpose":
    case "unspecified":
      return new wY({
        type: {
          case: "unspecified",
          value: new fBo()
        }
      });
    default:
      {
        const e = "custom:",
          n = t.startsWith(e) ? t.slice(e.length) : t;
        return new wY({
          type: {
            case: "custom",
            value: new Qwr({
              name: n
            })
          }
        });
      }
  }
}
function qc0(t) {
  switch (t) {
    case "insecure_none":
      return wtt.INSECURE_NONE;
    case "workspace_readonly":
      return wtt.WORKSPACE_READONLY;
    case "workspace_readwrite":
    case void 0:
    default:
      return wtt.WORKSPACE_READWRITE;
  }
}
function $Ff(t, e) {
  const n = e.command.trim().split(/\s+/)[0] || e.command,
    i = new uBt({
      parsingFailed: !1,
      executableCommands: [new Lwr({
        name: n,
        fullText: e.command,
        args: []
      })],
      hasRedirects: !1,
      hasCommandSubstitution: !1
    }),
    r = new Wke({
      type: qc0(e.sandbox_type),
      networkAccess: e.network_access ?? !1,
      disableTmpWrite: e.disable_tmp_write ?? !1
    });
  return new B$e({
    command: e.command,
    workingDirectory: e.working_directory ?? "",
    timeout: e.timeout ?? 0,
    toolCallId: t,
    isBackground: e.is_background ?? !1,
    skipApproval: e.skip_approval,
    parsingResult: i,
    requestedSandboxPolicy: r
  });
}
function zc0(t) {
  return HFf[t];
}