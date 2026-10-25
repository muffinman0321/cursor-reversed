function h$h(e) {
  switch (e) {
    case "explore":
      return new K$({
        type: {
          case: "explore",
          value: new e8i()
        }
      });
    case "bash":
      return new K$({
        type: {
          case: "bash",
          value: new JHs()
        }
      });
    case "shell":
      return new K$({
        type: {
          case: "shell",
          value: new t8i()
        }
      });
    case "computerUse":
      return new K$({
        type: {
          case: "computerUse",
          value: new JUi()
        }
      });
    case "videoReview":
    case "mediaReview":
      return new K$({
        type: {
          case: "mediaReview",
          value: new QHs()
        }
      });
    case "watchVideo":
      return new K$({
        type: {
          case: "watchVideo",
          value: new nWs()
        }
      });
    case "browserUse":
      return new K$({
        type: {
          case: "browserUse",
          value: new eWs()
        }
      });
    case "debug":
      return new K$({
        type: {
          case: "debug",
          value: new n8i()
        }
      });
    case "vmSetupHelper":
      return new K$({
        type: {
          case: "vmSetupHelper",
          value: new tWs()
        }
      });
    case "generalPurpose":
    case "unspecified":
      return new K$({
        type: {
          case: "unspecified",
          value: new ZHs()
        }
      });
    default:
      {
        const t = "custom:",
          n = e.startsWith(t) ? e.slice(t.length) : e;
        return new K$({
          type: {
            case: "custom",
            value: new i8i({
              name: n
            })
          }
        });
      }
  }
}
function FF_(e) {
  switch (e) {
    case "insecure_none":
      return jUe.INSECURE_NONE;
    case "workspace_readonly":
      return jUe.WORKSPACE_READONLY;
    case "workspace_readwrite":
    case void 0:
    default:
      return jUe.WORKSPACE_READWRITE;
  }
}
function p$h(e, t) {
  const n = t.command.trim().split(/\s+/)[0] || t.command,
    i = new fkt({
      parsingFailed: !1,
      executableCommands: [new HUi({
        name: n,
        fullText: t.command,
        args: []
      })],
      hasRedirects: !1,
      hasCommandSubstitution: !1
    }),
    r = new she({
      type: FF_(t.sandbox_type),
      networkAccess: t.network_access ?? !1,
      disableTmpWrite: t.disable_tmp_write ?? !1
    });
  return new qUe({
    command: t.command,
    workingDirectory: t.working_directory ?? "",
    timeout: t.timeout ?? 0,
    toolCallId: e,
    isBackground: t.is_background ?? !1,
    skipApproval: t.skip_approval,
    parsingResult: i,
    requestedSandboxPolicy: r
  });
}
function BF_(e) {
  return m$h[e];
}