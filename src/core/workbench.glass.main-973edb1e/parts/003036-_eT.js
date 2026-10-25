function _eT() {
  const t = as(),
    e = Hp(),
    [n, i] = Yt(e.get(o$i));
  Zn(e.sub(o$i, () => i(e.get(o$i))));
  const r = g => e.set(o$i, g),
    s = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Confirm Action",
        message: "Are you sure you want to perform this action?",
        primaryButton: {
          id: "confirm",
          label: "Confirm"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        }
      });
      r(g);
    },
    o = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Warning",
        message: "This action cannot be undone. Proceed anyway?",
        primaryButton: {
          id: "proceed",
          label: "Proceed"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        dialogIcon: yt.warning,
        dialogIconColor: "var(--vscode-editorWarning-foreground)"
      });
      r(g);
    },
    a = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Multiple Messages",
        message: [{
          message: "This is the first message."
        }, {
          message: "This is the second message, which is de-emphasized.",
          isDeemphasized: !0
        }, {
          message: "This is the third message."
        }],
        primaryButton: {
          id: "ok",
          label: "OK"
        },
        dialogIcon: yt.info,
        dialogIconColor: "var(--vscode-notificationsInfoIcon-foreground)"
      });
      r(g);
    },
    l = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Styled Messages",
        message: [{
          message: "This message has custom colors.",
          style: {
            color: "var(--vscode-terminal-ansiGreen)",
            fontWeight: "bold"
          }
        }, {
          message: "This message uses inline CSS.",
          style: "color: var(--vscode-terminal-ansiBlue); font-style: italic;"
        }, {
          message: "This message has a background color.",
          style: {
            backgroundColor: "var(--vscode-inputValidation-warningBackground)",
            padding: "4px 8px",
            borderRadius: "4px",
            border: "1px solid var(--vscode-inputValidation-warningBorder)"
          }
        }, {
          message: "This combines deemphasized with custom style.",
          isDeemphasized: !0,
          style: {
            fontSize: "10px",
            textTransform: "uppercase"
          }
        }],
        primaryButton: {
          id: "ok",
          label: "OK"
        },
        dialogIcon: yt.colorMode,
        dialogIconColor: "var(--vscode-notificationsInfoIcon-foreground)"
      });
      r(g);
    },
    c = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Error",
        message: "An error occurred while processing your request.",
        primaryButton: {
          id: "ok",
          label: "OK"
        },
        extraButtons: [{
          id: "retry",
          label: "Retry",
          type: "secondary"
        }],
        dialogIcon: yt.error,
        dialogIconColor: "var(--vscode-errorForeground)"
      });
      r(g);
    },
    u = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Remember Preference",
        message: "Would you like to remember this preference for future sessions?",
        primaryButton: {
          id: "yes",
          label: "Yes"
        },
        cancelButton: {
          id: "no",
          label: "No"
        },
        dialogIcon: yt.question,
        dialogIconColor: "var(--vscode-notificationsInfoIcon-foreground)",
        dialogKey: "rememberPreference",
        shouldShowDontAskAgain: !0
      });
      r(g);
    },
    d = async () => {
      const g = {
          title: "Async Operation",
          message: "This dialog demonstrates partial updates without closing the dialog.",
          primaryButton: {
            id: "process",
            label: "Process"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          },
          dialogIcon: yt.sync,
          dialogIconColor: "var(--vscode-notificationsInfoIcon-foreground)",
          onAccept: async () => {
            t.prettyDialogService.updateDialog({
              title: "Processing",
              message: "Please wait while the operation is being processed...",
              primaryButton: {
                id: "process",
                label: "Processing",
                isLoading: !0
              },
              onAccept: void 0
            }), await new Promise(b => setTimeout(b, 2e3)), t.prettyDialogService.updateDialog({
              title: "Success",
              message: "The operation was completed successfully!",
              primaryButton: {
                id: "ok",
                label: "OK",
                isLoading: !1
              },
              cancelButton: void 0,
              dialogIcon: yt.check,
              dialogIconColor: "var(--vscode-gitDecoration-addedResourceForeground)"
            });
          }
        },
        _ = await t.prettyDialogService.openDialog(g);
      r(_);
    },
    h = async () => {
      const g = {
        title: "Multiple Actions",
        message: "Choose an action to simulate different loading states.",
        primaryButton: {
          id: "primary",
          label: "Primary Action"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        },
        extraButtons: [{
          id: "action1",
          label: "Action 1",
          type: "secondary"
        }, {
          id: "action2",
          label: "Action 2",
          type: "secondary"
        }],
        dialogIcon: yt.play,
        dialogIconColor: "var(--vscode-notificationsInfoIcon-foreground)",
        onAccept: async () => {
          _("primary");
        }
      };
      async function _(y) {
        if (t.prettyDialogService.updateDialog({
          title: `Processing ${y}`,
          message: `Performing ${y} operation...`,
          dialogIcon: yt.loading,
          onAccept: void 0
        }), y === "primary") t.prettyDialogService.updateDialog({
          primaryButton: {
            id: "primary",
            label: "Processing Primary",
            isLoading: !0
          }
        });else {
          const S = g.extraButtons?.map(k => k.id === y ? {
            ...k,
            label: `Processing ${k.label}`,
            isLoading: !0
          } : k);
          t.prettyDialogService.updateDialog({
            extraButtons: S
          });
        }
        await new Promise(S => setTimeout(S, 2e3)), t.prettyDialogService.updateDialog({
          title: "Operation Complete",
          message: `The ${y} operation finished successfully!`,
          primaryButton: {
            id: "ok",
            label: "OK",
            isLoading: !1
          },
          cancelButton: void 0,
          extraButtons: void 0,
          dialogIcon: yt.check,
          dialogIconColor: "var(--vscode-gitDecoration-addedResourceForeground)"
        });
      }
      const b = await t.prettyDialogService.openDialog(g);
      (b === "action1" || b === "action2") && _(b), r(b);
    },
    p = async () => {
      const g = await t.prettyDialogService.openDialog({
        title: "Simple Confirmation",
        message: "This dialog has no icon, demonstrating the optional icon feature.",
        primaryButton: {
          id: "ok",
          label: "OK"
        },
        cancelButton: {
          id: "cancel",
          label: "Cancel"
        }
      });
      r(g);
    },
    f = async () => {
      const g = [{
          message: "This is a regular message."
        }, {
          message: "This is an info callout message with an icon.",
          type: "callout",
          icon: yt.info,
          iconColor: "var(--vscode-notificationsInfoIcon-foreground)"
        }, {
          message: "This is another regular message."
        }, {
          message: "This is a warning callout message with a different icon.",
          type: "callout",
          icon: yt.warning,
          iconColor: "var(--vscode-editorWarning-foreground)"
        }, {
          message: "This is a callout without an icon.",
          type: "callout"
        }],
        _ = await t.prettyDialogService.openDialog({
          title: "Mixed Message Types",
          message: g,
          primaryButton: {
            id: "ok",
            label: "Got it"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          },
          dialogIcon: yt.info,
          dialogIconColor: "var(--vscode-notificationsInfoIcon-foreground)"
        });
      r(_);
    };
  return Ie(gk, {
    title: "Pretty Dialog",
    style: {
      display: "flex",
      padding: "10px",
      gap: "16px",
      "flex-wrap": "wrap",
      "flex-direction": "column",
      "align-items": "flex-start"
    },
    get children() {
      return [(() => {
        var g = ex_();
        return je(g, Ie(dl, {
          onClick: s,
          children: "Basic Dialog"
        }), null), je(g, Ie(dl, {
          onClick: o,
          variant: "secondary",
          children: "Warning Dialog"
        }), null), je(g, Ie(dl, {
          onClick: a,
          variant: "outline",
          children: "Multi-line Dialog"
        }), null), je(g, Ie(dl, {
          onClick: l,
          variant: "outline",
          get codicon() {
            return yt.colorMode;
          },
          children: "Styled Messages"
        }), null), je(g, Ie(dl, {
          onClick: c,
          variant: "danger",
          children: "Error Dialog"
        }), null), je(g, Ie(dl, {
          onClick: u,
          get codicon() {
            return yt.settings;
          },
          children: "Don't Ask Again Dialog"
        }), null), je(g, Ie(dl, {
          onClick: d,
          get codicon() {
            return yt.sync;
          },
          children: "Async Action Dialog"
        }), null), je(g, Ie(dl, {
          onClick: h,
          get codicon() {
            return yt.play;
          },
          children: "Multi-Button Loading"
        }), null), je(g, Ie(dl, {
          onClick: p,
          variant: "outline",
          children: "No Icon Dialog"
        }), null), je(g, Ie(dl, {
          onClick: f,
          variant: "outline",
          get codicon() {
            return yt.info;
          },
          children: "Callout Dialog"
        }), null), g;
      })(), Kr(() => Kr(() => n() !== null)() && (() => {
        var g = tx_(),
          _ = g.firstChild,
          b = _.nextSibling;
        return je(g, n, null), g;
      })())];
    }
  });
}
var ex_,
  tx_,
  o$i,
  beT = L({
    "PrettyDialogSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), Fm(), vs(), Vo(), W1(), vk(), ex_ = Ct('<div class="flex gap-2 flex-wrap items-center">'), tx_ = Ct('<div class="mt-4 p-2 border border-input-border bg-input-background rounded"><strong>Last Dialog Result:</strong> '), o$i = ys(null);
    }
  });
import { jsx as VF, jsxs as Q9n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ACc({
  color: t
}) {
  return VF("span", {
    "aria-hidden": !0,
    style: {
      backgroundColor: t,
      borderRadius: "50%",
      height: 8,
      width: 8
    }
  });
}
function nx_() {}
function E7s({
  rows: t,
  surface: e,
  title: n
}) {
  return VF("div", {
    "data-project-surface": e,
    children: VF(uwe.Root, {
      contentInset: "none",
      scrollMode: "expand",
      children: Q9n(uwe.Section, {
        id: e,
        children: [VF(uwe.SectionHeader, {
          count: t.length,
          emphasis: "muted",
          label: n
        }), Q9n(uwe.Items, {
          children: [t.map(i => VF(uwe.Row, {
            children: VF(uwe.Item, {
              id: i.id,
              label: `${i.title} ${i.description}`,
              leading: i.leading,
              onActivate: nx_,
              children: Q9n("div", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  minWidth: 0,
                  overflow: "hidden"
                },
                children: [VF("span", {
                  style: {
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  },
                  children: i.title
                }), VF("span", {
                  style: {
                    color: "var(--vscode-descriptionForeground)",
                    fontSize: 11,
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  },
                  children: i.description
                })]
              })
            })
          }, i.id)), VF(uwe.Row, {
            children: VF(uwe.OverflowToggle, {
              onStateChange: nx_,
              state: "collapsed"
            })
          })]
        })]
      })
    })
  });
}
function I7s({
  children: t,
  title: e,
  width: n
}) {
  return Q9n("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      width: n
    },
    children: [VF("div", {
      style: {
        color: "var(--vscode-foreground)",
        fontSize: 12,
        fontWeight: 600,
        marginBottom: 10
      },
      children: e
    }), VF("div", {
      style: {
        paddingInline: 12
      },
      children: t
    })]
  });
}
function yeT() {
  return Q9n("div", {
    "data-component": "project-tab-lists-gallery",
    style: {
      boxSizing: "border-box",
      display: "grid",
      gap: 24,
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      padding: 16,
      width: "100%"
    },
    children: [VF(I7s, {
      title: "Project \xB7 PRs",
      children: VF(E7s, {
        rows: RCc,
        surface: "gallery-project-prs",
        title: "Pull requests"
      })
    }), VF(I7s, {
      title: "Project \xB7 Agents",
      children: VF(E7s, {
        rows: PCc,
        surface: "gallery-project-agents",
        title: "Agents"
      })
    }), Q9n("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 24,
        gridColumn: "1 / -1"
      },
      children: [VF(I7s, {
        title: "Narrow \xB7 PR truncation",
        width: 240,
        children: VF(E7s, {
          rows: RCc,
          surface: "gallery-project-prs",
          title: "Pull requests"
        })
      }), VF(I7s, {
        title: "Narrow \xB7 Agent status",
        width: 240,
        children: VF(E7s, {
          rows: PCc,
          surface: "gallery-project-agents",
          title: "Agents"
        })
      })]
    })]
  });
}
var RCc,
  PCc,
  SeT = L({
    "ProjectTabListsGallery.react.js"() {
      "use strict";

      E(), Rt(), RCc = [{
        description: "Ready to merge \xB7 #142",
        id: "pr-ready",
        leading: VF($t, {
          "aria-hidden": !0,
          name: "git-pull-request-done",
          size: "base"
        }),
        title: "Fix habit streak off-by-one"
      }, {
        description: "Merged \xB7 #128",
        id: "pr-merged",
        leading: VF($t, {
          "aria-hidden": !0,
          name: "git-merge",
          size: "base"
        }),
        title: "Raise dark-mode contrast"
      }, {
        description: "Waiting for reviewers \xB7 #151",
        id: "pr-long",
        leading: VF($t, {
          "aria-hidden": !0,
          name: "rect-magnifying-glass",
          size: "base"
        }),
        title: "Recompute habit streaks from local midnight so timezone changes stop double-counting yesterday"
      }], PCc = [{
        description: "Wiring the digest template",
        id: "agent-working",
        leading: VF(ACc, {
          color: "var(--vscode-testing-iconQueued)"
        }),
        title: "Add weekly recap email"
      }, {
        description: "Waiting on command approval",
        id: "agent-attention",
        leading: VF(ACc, {
          color: "var(--vscode-list-warningForeground)"
        }),
        title: "Add-habit keyboard flow"
      }, {
        description: "Reconciling streak totals against the reminder schedule",
        id: "agent-long",
        leading: VF(ACc, {
          color: "var(--vscode-testing-iconQueued)"
        }),
        title: "Rewrite the weekly recap digest template and all supporting copy"
      }];
    }
  });
import ix_ from "./react-runtime/react/esm-index-production.js";
import { jsxs as MCc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function keT({
  index: t
}) {
  const [e, n] = ix_.useState(0),
    i = ix_.useCallback(() => {
      n(r => r + 1);
    }, []);
  return MCc("div", {
    style: {
      padding: "8px 12px",
      background: "var(--vscode-editor-background)",
      borderLeft: "3px solid #61dafb",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },
    children: [MCc("span", {
      children: ["React #", t]
    }), MCc("button", {
      onClick: i,
      type: "button",
      children: ["clicks: ", e]
    })]
  });
}
var weT = L({
  "reactPortalDemo.react.js"() {
    "use strict";

    E();
  }
});
function CeT(t) {
  return (() => {
    var e = rx_(),
      n = e.firstChild,
      i = n.firstChild;
    return e.style.setProperty("padding", "8px 12px"), e.style.setProperty("background", "var(--vscode-editor-background)"), e.style.setProperty("border-left", "3px solid #4ec9b0"), e.style.setProperty("display", "flex"), e.style.setProperty("justify-content", "space-between"), e.style.setProperty("align-items", "center"), je(n, () => t.index, null), e;
  })();
}
function TeT() {
  const t = kVe();
  return tu(() => {
    t.setScrollPositionNow({
      scrollTop: t.getScrollHeight()
    });
  }), Zn(() => {
    t.dispose();
  }), Ie(gk, {
    title: "React Portal Demo",
    get children() {
      var e = ox_(),
        n = e.firstChild,
        i = n.firstChild,
        r = i.nextSibling,
        s = r.nextSibling,
        o = n.nextSibling;
      return e.style.setProperty("display", "flex"), e.style.setProperty("flex-direction", "column"), e.style.setProperty("gap", "12px"), e.style.setProperty("padding", "20px"), e.style.setProperty("width", "100%"), e.style.setProperty("height", "100%"), e.style.setProperty("box-sizing", "border-box"), n.style.setProperty("display", "flex"), n.style.setProperty("gap", "12px"), n.style.setProperty("font-size", "12px"), n.style.setProperty("align-items", "center"), r.style.setProperty("border-left", "3px solid #4ec9b0"), r.style.setProperty("padding-left", "6px"), r.style.setProperty("opacity", "0.7"), s.style.setProperty("border-left", "3px solid #61dafb"), s.style.setProperty("padding-left", "6px"), s.style.setProperty("opacity", "0.7"), o.style.setProperty("flex", "1"), o.style.setProperty("min-height", "0"), o.style.setProperty("border", "1px solid var(--vscode-input-border)"), o.style.setProperty("border-radius", "4px"), o.style.setProperty("overflow", "hidden"), je(o, Ie(gI, {
        scrollable: t,
        scrollingDirection: "vertical",
        style: {
          height: "100%",
          width: "100%"
        },
        scrollToBottomTrigger: 1,
        get children() {
          var a = sx_();
          return a.style.setProperty("display", "flex"), a.style.setProperty("flex-direction", "column"), a.style.setProperty("gap", "2px"), a.style.setProperty("padding", "4px"), je(a, Ie(Nu, {
            each: lx_,
            children: l => l % 2 === 0 ? Ie(CeT, {
              index: l
            }) : Ie(cx_, {
              index: l
            })
          })), a;
        }
      })), e;
    }
  });
}
var rx_,
  sx_,
  ox_,
  ax_,
  lx_,
  cx_,
  EeT = L({
    "ReactPortalDemoSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Pw(), XD(), vk(), weT(), rx_ = Ct("<div><span>Solid #"), sx_ = Ct("<div>"), ox_ = Ct("<div><div><span>500 items</span><span>Solid (native)</span><span>React (portal)</span></div><div>"), ax_ = 500, lx_ = Array.from({
        length: ax_
      }, (t, e) => e), cx_ = tx(keT);
    }
  });
function IeT(t) {
  return new Xm({
    tool: {
      case: "readToolCall",
      value: new UAe({
        args: {
          path: t
        }
      })
    }
  });
}
function xeT(t, e) {
  return new Xm({
    tool: {
      case: "grepToolCall",
      value: new a6e({
        args: {
          pattern: t,
          path: e
        }
      })
    }
  });
}
function AeT(t) {
  return new Xm({
    tool: {
      case: "globToolCall",
      value: new Zbt({
        args: {
          globPattern: t
        }
      })
    }
  });
}
function ux_(t, e, n) {
  return new Xm({
    tool: {
      case: "editToolCall",
      value: new Lte({
        result: new dZ({
          result: {
            case: "success",
            value: new Ott({
              path: t,
              beforeFullFileContent: e,
              afterFullFileContent: n
            })
          }
        })
      })
    }
  });
}
function a$i(t, e) {
  return new Xm({
    tool: {
      case: "shellToolCall",
      value: new Yse({
        args: {
          command: t
        },
        ...(e !== void 0 ? {
          result: new Fj({
            result: {
              case: "success",
              value: new Ttt({
                stdout: e,
                exitCode: 0
              })
            }
          })
        } : {})
      })
    }
  });
}
function ReT(t, e) {
  return new Xm({
    tool: {
      case: "mcpToolCall",
      value: new Btt({
        args: new W$e({
          name: t,
          providerIdentifier: e,
          toolName: t
        })
      })
    }
  });
}
function PeT(t, e) {
  return new Xm({
    tool: {
      case: "createPlanToolCall",
      value: new LBt({
        args: new OBt({
          name: t,
          plan: e
        })
      })
    }
  });
}
function DCc(t, e) {
  return {
    header: {
      bubbleId: t,
      type: NCc,
      createdAt: l$i
    },
    bubble: {
      bubbleId: t,
      type: NCc,
      text: e
    }
  };
}
function dx_(t, e, n) {
  return {
    header: {
      bubbleId: t,
      type: Hnn,
      createdAt: l$i,
      grouping: {
        isRenderable: !0,
        hasThinking: !0,
        thinkingDurationMs: n
      }
    },
    bubble: {
      bubbleId: t,
      type: Hnn,
      capabilityType: px_,
      thinking: {
        text: e
      },
      thinkingDurationMs: n
    }
  };
}
function MEe(t, e, n, i) {
  const r = i?.status ?? "completed",
    s = `${t}-call`;
  return {
    header: {
      bubbleId: t,
      type: Hnn,
      createdAt: l$i,
      grouping: {
        isRenderable: !0,
        toolFormerTool: e,
        toolCallId: s,
        capabilityType: LCc,
        ...(i?.turnDurationMs !== void 0 ? {
          turnDurationMs: i.turnDurationMs
        } : {})
      }
    },
    bubble: {
      bubbleId: t,
      type: Hnn,
      capabilityType: LCc,
      toolFormerData: {
        tool: e,
        toolCallId: s,
        toolIndex: 0,
        modelCallId: `${t}-model-call`,
        status: r,
        name: String(e),
        rawArgs: "{}",
        toolCall: n,
        ...(i?.params !== void 0 ? {
          params: i.params
        } : {}),
        ...(i?.additionalData !== void 0 ? {
          additionalData: i.additionalData
        } : {}),
        ...(i?.userDecision !== void 0 ? {
          userDecision: i.userDecision
        } : {})
      }
    }
  };
}
function hx_(t, e) {
  return {
    header: {
      bubbleId: t,
      type: Hnn,
      createdAt: l$i,
      grouping: {
        isRenderable: !0,
        hasText: !0
      }
    },
    bubble: {
      bubbleId: t,
      type: Hnn,
      text: e
    }
  };
}
function x7s(t = {}) {
  return {
    status: fv.REQUESTED,
    isShowingInput: !1,
    highlightedOption: void 0,
    ...t
  };
}
function MeT() {
  return {
    bubbles: [DCc("h3", "Deploy the release and update the tracking page."), MEe("t3-curl-pending", St.RUN_TERMINAL_COMMAND_V2, a$i("curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | head -5"), {
      status: "loading",
      params: {
        command: "curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | head -5"
      },
      additionalData: {
        status: "pending",
        smartModeApprovalReason: "This fetches a remote install script from the network; even though it only prints a few lines, it is an untrusted external download and not a task-scoped read from the workspace. Autonomy should return to the parent runtime for a human check before any remote script content is handled further.",
        reviewData: x7s({
          candidatesForAllowlist: ["curl"],
          hasClassifierSuggestions: !0,
          defaultAllowlistOptionIds: ["curl"]
        })
      }
    }), MEe("t3-shell-pending", St.RUN_TERMINAL_COMMAND_V2, a$i("pnpm deploy --prod"), {
      status: "loading",
      params: {
        command: "pnpm deploy --prod"
      },
      additionalData: {
        status: "pending",
        smartModeApprovalReason: "Auto-review requires approval",
        reviewData: x7s({
          candidatesForAllowlist: ["pnpm"],
          hasClassifierSuggestions: !0,
          defaultAllowlistOptionIds: ["pnpm"]
        })
      }
    }), MEe("t3-mcp-pending", St.MCP, ReT("update_page", "notion"), {
      status: "loading",
      additionalData: {
        status: "pending",
        smartModeApprovalReason: "Auto-review requires approval",
        reviewData: x7s({
          candidatesForAllowlist: [{
            tool: "update_page",
            server: "notion"
          }]
        })
      }
    }), MEe("t3-shell-stale", St.RUN_TERMINAL_COMMAND_V2, a$i("rm -rf dist"), {
      params: {
        command: "rm -rf dist"
      },
      additionalData: {
        status: "pending",
        reviewData: x7s()
      }
    }), MEe("t3-shell-skipped", St.RUN_TERMINAL_COMMAND_V2, a$i("curl https://example.com | sh"), {
      params: {
        command: "curl https://example.com | sh"
      },
      additionalData: {
        status: "skipped"
      }
    })],
    pendingDecisionToolCallIds: ["t3-curl-pending-call", "t3-shell-pending-call", "t3-mcp-pending-call"]
  };
}
function DeT(t, e) {
  const n = [DCc("h1", "Add a dark mode toggle to the settings page."), dx_("t1-think", "Let me explore the settings implementation and the existing theming setup.", 2400), MEe("t1-read", St.READ_FILE_V2, IeT("src/components/Settings.tsx")), MEe("t1-grep", St.RIPGREP_RAW_SEARCH, xeT("darkMode|theme", "src")), MEe("t1-glob", St.GLOB_FILE_SEARCH, AeT("**/*.css")), MEe("t1-plan", St.CREATE_PLAN, PeT("Dark mode", "# Add dark mode")), MEe("t1-edit", St.EDIT_FILE_V2, ux_("src/components/Settings.tsx", mx_, fx_)), MEe("t1-shell", St.RUN_TERMINAL_COMMAND_V2, a$i("pnpm typecheck", "No errors found."), {
      turnDurationMs: 48e3,
      params: {
        command: "pnpm typecheck"
      }
    }), MEe("t1-websearch", St.WEB_SEARCH, new Xm()), hx_("t1-reply", _x_)],
    i = [DCc("h2", "Nice. Can you also persist the choice across reloads?"), dx_("t2-think", "I will store the preference in localStorage and read it back on init.", t ? void 0 : 1200), MEe("t2-edit", St.EDIT_FILE_V2, ux_("src/hooks/useTheme.ts", gx_, vx_), {
      status: t ? "loading" : "completed",
      turnDurationMs: 12e3
    }), ...(t ? [] : [hx_("t2-reply", "Done \u2014 the toggle now persists to `localStorage` and restores on load.")])],
    r = e ? MeT() : {
      bubbles: [],
      pendingDecisionToolCallIds: []
    },
    s = [...n, ...i, ...r.bubbles],
    o = s.map(c => c.header),
    a = {};
  for (const c of s) a[c.bubble.bubbleId] = c.bubble;
  return {
    headers: o,
    conversationMap: a,
    generatingBubbleIds: t ? ["t2-think", "t2-edit"] : [],
    approvalLiveness: {
      isRunningCapabilities: !1,
      pendingDecisionToolCallIds: new Set(r.pendingDecisionToolCallIds),
      isSubagentProxy: !1
    }
  };
}
function NeT({
  density: t,
  generating: e,
  approvals: n = !1
}) {
  const {
      headers: i,
      conversationMap: r,
      generatingBubbleIds: s,
      approvalLiveness: o
    } = DeT(e, n),
    a = new Set(s),
    l = i.flatMap(p => obv({
      header: p,
      isStreaming: a.has(p.bubbleId)
    })),
    c = WAa(l, {
      conversationDensity: t,
      workGrouping: {
        isConversationGenerating: e,
        durationMetadataBySourceId: Nzg(i),
        turnFooters: {
          includeTurnActions: !0,
          includeEndOfTurnSummary: !0
        }
      }
    }),
    u = VTs(i.map(p => ({
      status: "loaded",
      bubbleId: p.bubbleId,
      composerMessage: r[p.bubbleId],
      entries: abv({
        bubbleId: p.bubbleId,
        bubble: r[p.bubbleId],
        isStreaming: a.has(p.bubbleId),
        getApprovalLiveness: () => o
      })
    }))),
    d = c.map(p => s6i(p, u)),
    h = rRa({
      isConversationGenerating: e,
      planningSnapshot: V_i,
      rows: d
    });
  return [...Fzg({
    rows: d,
    status: h,
    onCancel: () => {}
  })];
}
var l$i,
  Hnn,
  NCc,
  LCc,
  px_,
  mx_,
  fx_,
  gx_,
  vx_,
  _x_,
  LeT = L({
    "reactTranscriptGalleryData.js"() {
      "use strict";

      E(), Rt(), Su(), oyt(), MBt(), osi(), RBt(), zke(), Fgn(), nyt(), Mte(), IBt(), ju(), og(), Lu(), Dqe(), yXl(), D8l(), KTs(), o6i(), l$i = Date.UTC(2024, 0, 1, 12, 0, 0), Hnn = qr.AI, NCc = qr.HUMAN, LCc = lo.TOOL_FORMER, px_ = lo.THINKING, mx_ = `export function Settings() {
	return (
		<div className="settings">
			<h1>Settings</h1>
		</div>
	);
}`, fx_ = `import { Toggle } from "./Toggle";
import { useTheme } from "../hooks/useTheme";

export function Settings() {
	const { darkMode, toggle } = useTheme();
	return (
		<div className="settings">
			<h1>Settings</h1>
			<Toggle checked={darkMode} onChange={toggle} label="Dark mode" />
		</div>
	);
}`, gx_ = `export function useTheme() {
	const [darkMode, setDarkMode] = useState(false);
	return { darkMode, toggle: () => setDarkMode(v => !v) };
}`, vx_ = `export function useTheme() {
	const [darkMode, setDarkMode] = useState(
		() => localStorage.getItem("theme") === "dark"
	);
	useEffect(() => {
		localStorage.setItem("theme", darkMode ? "dark" : "light");
	}, [darkMode]);
	return { darkMode, toggle: () => setDarkMode(v => !v) };
}`, _x_ = ["## Dark mode toggle added", "", "I added a `useTheme` hook and wired a toggle into the settings page.", "", "- Reads the saved preference from `localStorage`", "- Falls back to the system `prefers-color-scheme`", "- Toggles the `.dark` class on the document root", "", "```tsx", "const { darkMode, toggle } = useTheme();", "```", "", "See the [MDN docs](https://developer.mozilla.org/en-US/docs/Web/CSS/prefers-color-scheme) for details."].join(`
`);
    }
  });
import { useMemo as bx_, useState as A7s } from "./react-runtime/react/esm-index-production.js";
import { jsx as DEe, jsxs as R7s } from "./react-runtime/react/esm-jsx-runtime-production.js";
function OCc({
  active: t,
  children: e,
  onClick: n
}) {
  return DEe("button", {
    className: `px-2 py-1 text-xs rounded border cursor-pointer ${t ? "bg-[var(--vscode-button-background)] text-[var(--vscode-button-foreground)] border-transparent" : "bg-transparent text-[var(--vscode-foreground)] border-[var(--vscode-input-border)]"}`,
    onClick: n,
    type: "button",
    children: e
  });
}
function OeT({
  copyToClipboard: t,
  onUrlClick: e
}) {
  const [n, i] = A7s("compact-grouped"),
    [r, s] = A7s(!0),
    [o, a] = A7s(!1),
    [l, c] = A7s(new Set()),
    u = bx_(() => NeT({
      density: n,
      generating: r,
      approvals: o
    }), [n, r, o]),
    d = bx_(() => ({
      isOpen: h => l.has(h.rowId),
      onOpenChange: (h, p) => c(f => {
        const g = new Set(f);
        return p ? g.add(h.rowId) : g.delete(h.rowId), g;
      })
    }), [l]);
  return R7s("div", {
    className: "p-4 flex flex-col gap-4 w-full box-border overflow-y-auto h-full",
    children: [R7s("div", {
      className: "flex flex-col gap-1",
      children: [DEe("h3", {
        className: "text-base font-semibold",
        children: "React Transcript"
      }), DEe("p", {
        className: "text-sm text-[var(--vscode-descriptionForeground)]",
        children: 'Real transcript pipeline over mock composer data: header/bubble entry creation, grouping, hydration, tool-call conversion, and tail status \u2014 rendered with AgentTranscriptRowView. Activity groups and thinking are collapsed by default; while generating, a live status row reports the current action. Turn on Approvals for a third turn with three queued pending tools (stacked deck on the surfaced card, "3 tools pending" in the group).'
      })]
    }), R7s("div", {
      className: "flex flex-row flex-wrap items-center gap-2",
      children: [DEe("span", {
        className: "text-xs text-[var(--vscode-descriptionForeground)] w-16",
        children: "Density"
      }), yx_.map(h => DEe(OCc, {
        active: h === n,
        onClick: () => i(h),
        children: h
      }, h))]
    }), R7s("div", {
      className: "flex flex-row flex-wrap items-center gap-2",
      children: [DEe("span", {
        className: "text-xs text-[var(--vscode-descriptionForeground)] w-16",
        children: "State"
      }), DEe(OCc, {
        active: r,
        onClick: () => s(h => !h),
        children: "Generating"
      }), DEe(OCc, {
        active: o,
        onClick: () => a(h => !h),
        children: "Approvals"
      })]
    }), DEe("div", {
      className: "virtualized-composer-messages-content-shell",
      "data-react-transcript": "true",
      style: Sx_,
      children: DEe(lHt, {
        conversationDensity: n,
        copyToClipboard: t,
        getTurnActions: kx_,
        onFileClick: () => {},
        onUrlClick: e,
        renderEndOfTurnSummary: wx_,
        richLinkPresentationProvider: Fsl,
        children: DEe(sEa, {
          value: Cx_,
          children: u.map(h => DEe(ost, {
            row: h,
            workGroupControl: d
          }, h.rowId))
        })
      })
    })]
  });
}