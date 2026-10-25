function neT() {
  const e = as().notificationService,
    n = () => {
      e.notify({
        severity: ii.Info,
        message: "This is an info notification",
        sticky: !0
      });
    },
    i = () => {
      e.notify({
        severity: ii.Warning,
        message: "This is a warning notification",
        sticky: !0
      });
    },
    r = () => {
      e.notify({
        severity: ii.Error,
        message: "This is an error notification",
        sticky: !0
      });
    },
    s = () => {
      e.notify({
        severity: ii.Info,
        message: "This is a very long notification message that will wrap to multiple lines. It contains a lot of text to demonstrate how the notification system handles lengthy content that might not fit in a single line. This is useful for showing detailed error messages or instructions to the user.",
        sticky: !0
      });
    },
    o = () => {
      ["First notification in the array", "Second notification in the array", "Third notification in the array"].forEach(M => {
        e.notify({
          severity: ii.Info,
          message: M,
          sticky: !0
        });
      });
    },
    a = () => {
      e.notify({
        severity: ii.Info,
        message: "This notification includes a source",
        source: {
          id: "example-source",
          label: "Example Extension"
        },
        sticky: !0
      });
    },
    l = () => {
      e.notify({
        severity: ii.Warning,
        message: "This is a high priority notification",
        priority: $S.URGENT,
        sticky: !0
      });
    },
    c = () => {
      e.prompt(ii.Info, "This is a prompt notification", [{
        label: "OK",
        run: () => console.log("OK clicked")
      }, {
        label: "Cancel",
        run: () => console.log("Cancel clicked")
      }], {
        sticky: !0
      });
    },
    u = () => {
      e.prompt(ii.Warning, "Please select an option:", [{
        label: "Option 1",
        run: () => console.log("Option 1 clicked")
      }, {
        label: "Option 2",
        run: () => console.log("Option 2 clicked")
      }, {
        label: "Option 3",
        run: () => console.log("Option 3 clicked")
      }, {
        label: "More Info",
        run: () => console.log("More Info clicked"),
        isSecondary: !0
      }, {
        label: "Help",
        run: () => console.log("Help clicked"),
        isSecondary: !0
      }], {
        sticky: !0
      });
    },
    d = () => {
      e.notify({
        severity: ii.Info,
        message: `This notification has a "Don't Show Again" option`,
        neverShowAgain: {
          id: "dontShowAgainExample",
          scope: Vte.APPLICATION
        },
        sticky: !0
      });
    },
    h = () => {
      e.notify({
        severity: ii.Info,
        message: `This notification has a secondary "Don't Show Again" option`,
        neverShowAgain: {
          id: "dontShowAgainSecondaryExample",
          scope: Vte.APPLICATION,
          isSecondary: !0
        },
        sticky: !0
      });
    },
    p = () => {
      e.prompt(ii.Info, `This prompt has a "Don't Show Again" option`, [{
        label: "OK",
        run: () => console.log("OK clicked")
      }], {
        neverShowAgain: {
          id: "promptDontShowAgainExample2",
          scope: Vte.APPLICATION
        },
        sticky: !0
      });
    },
    f = () => {
      e.status("This is a status message", {
        hideAfter: 1 / 0
      });
    },
    g = () => {
      const M = e.notify({
        severity: ii.Info,
        message: "Operation in progress...",
        progress: {
          infinite: !0
        },
        sticky: !0
      });
      setTimeout(() => {
        M.progress.done(), M.updateMessage("Operation completed successfully"), setTimeout(() => M.close(), 2e3);
      }, 5e3);
    },
    _ = () => {
      const M = e.notify({
        severity: ii.Info,
        message: "Downloading update...",
        progress: {
          total: 100
        },
        sticky: !0
      });
      let N = 0;
      const O = setInterval(() => {
        N += 10, M.progress.worked(10), M.updateMessage(`Downloading update... ${N}%`), N >= 100 && (clearInterval(O), M.updateMessage("Download complete!"), setTimeout(() => M.close(), 2e3));
      }, 500);
    },
    b = () => {
      const M = e.notify({
        severity: ii.Info,
        message: "Installing extensions...",
        progress: {
          total: 100
        },
        sticky: !0,
        actions: {
          primary: [{
            id: "cancel",
            label: "Cancel",
            tooltip: "Cancel the installation",
            class: "",
            enabled: !0,
            run: () => {
              clearInterval(O), M.close();
            }
          }, {
            id: "background",
            label: "Run in Background",
            tooltip: "Continue in background",
            class: "",
            enabled: !0,
            run: () => console.log("Run in Background clicked")
          }]
        }
      });
      let N = 0;
      const O = setInterval(() => {
        N += 5, M.progress.worked(5), M.updateMessage(`Installing extensions... ${N}%`), N >= 100 && (clearInterval(O), M.updateMessage("Installation complete!"), setTimeout(() => M.close(), 2e3));
      }, 300);
    },
    y = () => {
      let M = 0;
      const N = e.notify({
        severity: ii.Warning,
        message: `Interactive notification: click counter = ${M}`,
        actions: {
          primary: [{
            id: "increment",
            label: "Increment",
            tooltip: "Increment counter",
            class: "",
            enabled: !0,
            run: () => {
              M++, N.updateMessage(`Interactive notification: click counter = ${M}`);
            }
          }]
        },
        sticky: !0
      });
    },
    S = () => {
      const M = e.notify({
        severity: ii.Warning,
        message: "Your project contains 3 critical security vulnerabilities",
        actions: {
          primary: [{
            id: "fix-all",
            label: "Fix All",
            tooltip: "Fix all vulnerabilities",
            class: "",
            enabled: !0,
            run: () => {
              M.updateSeverity(ii.Info), M.updateMessage("Fixing vulnerabilities...");
              const N = e.notify({
                severity: ii.Info,
                message: "Fixing vulnerabilities...",
                progress: {
                  infinite: !0
                },
                sticky: !0
              });
              setTimeout(() => {
                N.updateMessage("All vulnerabilities fixed successfully!"), N.progress.done(), setTimeout(() => N.close(), 2e3), M.close();
              }, 3e3);
            }
          }, {
            id: "view-details",
            label: "View Details",
            tooltip: "View vulnerability details",
            class: "",
            enabled: !0,
            run: () => console.log("View Details clicked")
          }, {
            id: "ignore",
            label: "Ignore",
            tooltip: "Ignore these warnings",
            class: "",
            enabled: !0,
            run: () => console.log("Ignore clicked")
          }]
        },
        neverShowAgain: {
          id: "securityWarningExample",
          scope: Vte.APPLICATION
        },
        sticky: !0
      });
    },
    k = () => {
      const M = e.notify({
        severity: ii.Info,
        message: "Starting multi-stage process...",
        progress: {
          infinite: !0
        },
        sticky: !0
      });
      setTimeout(() => {
        M.progress.done(), M.close();
        const N = e.notify({
          severity: ii.Warning,
          message: "Process requires your attention",
          actions: {
            primary: [{
              id: "continue",
              label: "Continue",
              tooltip: "Continue the process",
              class: "",
              enabled: !0,
              run: () => {
                N.close();
                const O = e.notify({
                  severity: ii.Info,
                  message: "Finalizing process...",
                  progress: {
                    infinite: !0
                  },
                  sticky: !0
                });
                setTimeout(() => {
                  O.updateMessage("Process completed successfully!"), O.progress.done(), setTimeout(() => O.close(), 2e3);
                }, 2e3);
              }
            }, {
              id: "cancel",
              label: "Cancel",
              tooltip: "Cancel the process",
              class: "",
              enabled: !0,
              run: () => N.close()
            }]
          },
          sticky: !0
        });
      }, 2e3);
    },
    w = () => {
      e.notify({
        severity: ii.Info,
        message: "This is a very long notification message with buttons. It contains a lot of text to demonstrate how the notification system handles lengthy content with interactive elements. This is useful for showing detailed error messages or instructions that require user action.",
        actions: {
          primary: [{
            id: "proceed",
            label: "Proceed",
            tooltip: "Proceed with the action",
            class: "",
            enabled: !0,
            run: () => console.log("Proceed clicked")
          }, {
            id: "dismiss",
            label: "Dismiss",
            tooltip: "Dismiss this notification",
            class: "",
            enabled: !0,
            run: () => console.log("Dismiss clicked")
          }],
          secondary: [{
            id: "learn-more",
            label: "Learn More",
            tooltip: "Get more information",
            class: "",
            enabled: !0,
            run: () => console.log("Learn More clicked")
          }]
        },
        sticky: !0
      });
    },
    T = () => {
      e.notify({
        severity: ii.Error,
        message: "An error occurred while processing your request",
        actions: {
          primary: [{
            id: "retry",
            label: "Retry",
            tooltip: "Try again",
            class: "",
            enabled: !0,
            run: () => console.log("Retry clicked")
          }, {
            id: "report",
            label: "Report Issue",
            tooltip: "Report this problem",
            class: "",
            enabled: !0,
            run: () => console.log("Report Issue clicked")
          }],
          secondary: [{
            id: "ignore",
            label: "Ignore",
            tooltip: "Ignore this error",
            class: "",
            enabled: !0,
            run: () => console.log("Ignore clicked")
          }]
        },
        sticky: !0
      });
    },
    I = () => {
      e.notify({
        severity: ii.Warning,
        message: "Docker container configuration has changed. The container needs to be rebuilt for changes to take effect.",
        source: {
          id: "dev-containers",
          label: "Dev Containers"
        },
        actions: {
          primary: [{
            id: "rebuild",
            label: "Rebuild Container",
            tooltip: "Rebuild the dev container with new configuration",
            class: "",
            enabled: !0,
            run: () => console.log("Rebuild Container clicked")
          }, {
            id: "show-changes",
            label: "Show Changes",
            tooltip: "View configuration changes",
            class: "",
            enabled: !0,
            run: () => console.log("Show Changes clicked")
          }, {
            id: "ignore-changes",
            label: "Ignore",
            tooltip: "Continue without rebuilding",
            class: "",
            enabled: !0,
            run: () => console.log("Ignore Changes clicked")
          }]
        },
        sticky: !0
      });
    },
    A = () => {
      const M = e.notify({
        severity: ii.Info,
        message: "This notification has initially disabled actions",
        actions: {
          primary: [{
            id: "action1",
            label: "Disabled Action",
            tooltip: "This action is initially disabled",
            class: "",
            enabled: !1,
            run: () => console.log("Disabled action clicked")
          }, {
            id: "enable-action",
            label: "Enable Action",
            tooltip: "Click to enable the other action",
            class: "",
            enabled: !0,
            run: () => {
              M.updateActions({
                primary: [{
                  id: "action1",
                  label: "Now Enabled",
                  tooltip: "This action is now enabled",
                  class: "",
                  enabled: !0,
                  run: () => {
                    console.log("Previously disabled action clicked"), M.close();
                  }
                }, {
                  id: "enable-action",
                  label: "Enable Action",
                  tooltip: "Action already enabled",
                  class: "",
                  enabled: !1,
                  run: () => {}
                }]
              });
            }
          }]
        },
        sticky: !0
      });
    },
    P = () => {
      e.notify({
        severity: ii.Info,
        message: "This notification contains [links](https://code.visualstudio.com) in the text. You can also visit [GitHub](https://github.com) or read the [documentation](https://code.visualstudio.com/docs).",
        actions: {
          primary: [{
            id: "ok",
            label: "OK",
            tooltip: "Acknowledge",
            class: "",
            enabled: !0,
            run: () => console.log("OK clicked")
          }]
        },
        sticky: !0
      });
    };
  return Ie(gk, {
    title: "Notifications",
    style: {
      display: "flex",
      gap: "4px",
      "flex-wrap": "wrap",
      "flex-direction": "row",
      "align-items": "flex-start",
      padding: "10px"
    },
    get children() {
      var M = $I_();
      return je(M, Ie(Xp, {
        title: "Info",
        onClick: n
      }), null), je(M, Ie(Xp, {
        title: "Warning",
        onClick: i
      }), null), je(M, Ie(Xp, {
        title: "Error",
        onClick: r
      }), null), je(M, Ie(Xp, {
        title: "Long Content",
        onClick: s
      }), null), je(M, Ie(Xp, {
        title: "Multiple Notifications",
        onClick: o
      }), null), je(M, Ie(Xp, {
        title: "With Source",
        onClick: a
      }), null), je(M, Ie(Xp, {
        title: "High Priority",
        onClick: l
      }), null), je(M, Ie(Xp, {
        title: "Prompt",
        onClick: c
      }), null), je(M, Ie(Xp, {
        title: "Many Buttons",
        onClick: u
      }), null), je(M, Ie(Xp, {
        title: "Never Show Again",
        onClick: d
      }), null), je(M, Ie(Xp, {
        title: "Never Show (Secondary)",
        onClick: h
      }), null), je(M, Ie(Xp, {
        title: "Prompt w/ Never Show",
        onClick: p
      }), null), je(M, Ie(Xp, {
        title: "Status",
        onClick: f
      }), null), je(M, Ie(Xp, {
        title: "Infinite Progress",
        onClick: g
      }), null), je(M, Ie(Xp, {
        title: "Progress Bar",
        onClick: _
      }), null), je(M, Ie(Xp, {
        title: "Long Content w/ Buttons",
        onClick: w
      }), null), je(M, Ie(Xp, {
        title: "Error w/ Buttons",
        onClick: T
      }), null), je(M, Ie(Xp, {
        title: "Progress w/ Buttons",
        onClick: b
      }), null), je(M, Ie(Xp, {
        title: "Interactive",
        onClick: y
      }), null), je(M, Ie(Xp, {
        title: "Complex",
        onClick: S
      }), null), je(M, Ie(Xp, {
        title: "Multi-Stage",
        onClick: k
      }), null), je(M, Ie(Xp, {
        title: "Dev Container",
        onClick: I
      }), null), je(M, Ie(Xp, {
        title: "Disabled Actions",
        onClick: A
      }), null), je(M, Ie(Xp, {
        title: "With Links",
        onClick: P
      }), null), M;
    }
  });
}
var $I_,
  ieT = L({
    "NotificationsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Gs(), Vo(), u5(), vk(), $I_ = Ct('<div class="flex flex-row gap-2 items-center flex-wrap">');
    }
  });
function reT() {
  return {
    "margin-bottom": "8px",
    padding: "4px 6px",
    "border-radius": "4px",
    border: "1px solid var(--vscode-input-border)",
    "background-color": "var(--vscode-input-background)",
    color: "var(--vscode-input-foreground)",
    width: "100%",
    "box-sizing": "border-box"
  };
}
function yCc(t) {
  return t instanceof U8 ? t.symbol.range.startLineNumber * 1e6 + t.symbol.range.startColumn : t instanceof ine ? Math.min(...Array.from(t.children.values()).map(yCc)) : 1 / 0;
}
function SCc(t, e) {
  const n = Array.from(t.children.values()).sort((i, r) => yCc(i) - yCc(r));
  return (() => {
    var i = HI_(),
      r = i.firstChild;
    return i.style.setProperty("position", "relative"), r.style.setProperty("padding-left", "20px"), r.style.setProperty("list-style-type", "circle"), r.style.setProperty("margin-top", "5px"), je(r, Ie(Nu, {
      each: n,
      children: s => (() => {
        var o = WI_();
        return o.style.setProperty("margin-bottom", "5px"), je(o, s instanceof U8 ? [(() => {
          var a = GI_(),
            l = a.firstChild,
            c = l.nextSibling;
          return a.addEventListener("click", () => e(s.symbol.range)), a.style.setProperty("cursor", "pointer"), a.style.setProperty("text-decoration", "underline"), je(l, () => s.symbol.name), je(a, () => s.symbol.kind, null), a;
        })(), (() => {
          var a = qI_(),
            l = a.firstChild,
            c = l.nextSibling,
            u = c.nextSibling,
            d = u.nextSibling,
            h = d.nextSibling,
            p = h.nextSibling,
            f = p.nextSibling,
            g = f.nextSibling,
            _ = g.nextSibling;
          return a.style.setProperty("font-size", "0.9em"), a.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), je(a, () => s.symbol.range.startLineNumber, c), je(a, () => s.symbol.range.startColumn, d), je(a, () => s.symbol.range.endLineNumber, p), je(a, () => s.symbol.range.endColumn, g), a;
        })(), Kr(() => Kr(() => s.children.size > 0)() && SCc(s, e))] : s instanceof ine ? [(() => {
          var a = zI_();
          return je(a, () => s.label), a;
        })(), Kr(() => SCc(s, e))] : null), o;
      })()
    })), i;
  })();
}
function seT() {
  const t = as(),
    e = t.labelService,
    n = Hp(),
    i = ja(n, kCc),
    r = I => n.set(kCc, I),
    s = ja(n, wCc),
    o = I => n.set(wCc, I),
    {
      options: a
    } = cE_(i, () => [Iee.File]),
    l = ja(n, CCc),
    c = I => n.set(CCc, I),
    u = ja(n, TCc),
    d = I => n.set(TCc, I);
  let h = !1,
    p = 0;
  Zn(() => {
    h = !0;
  });
  const f = async I => {
    const A = ++p,
      P = Qs.None,
      N = await t.outlineService.getOrCreate((await t.textModelService.createModelReference(I)).object.textEditorModel, P);
    if (h || A !== p) return;
    d(N);
    const O = await t.textModelService.createModelReference(I);
    h || A !== p || c(O.object.textEditorModel.getValue());
  };
  let g;
  const _ = kVe();
  let b,
    y,
    S = null;
  const k = I => {
      y && (y.revealRangeInCenter(I), y.setSelection(I));
    },
    w = reT();
  tu(() => {
    if (b) {
      if (y = t.instantiationService.createInstance(Ole, b, {
        readOnly: !0,
        fontSize: 14,
        scrollbar: {
          ignoreHorizontalScrollbarInContentHeight: !0,
          alwaysConsumeMouseWheel: !1
        },
        padding: {
          top: 6,
          bottom: 6
        }
      }, {
        enableSemanticSyntaxHighlighting: !0
      }), y) {
        const A = t.languageService.createByLanguageNameOrFilepathOrFirstLine("", null, void 0),
          P = st.parse(`outline-model-playground://${cXm()}`);
        S = t.modelService.createModel(l(), A, P, !1, !0, !0), S && y.setModel(S);
      }
      Zn(() => {
        S?.dispose(), y?.dispose();
      });
    }
  });
  let T;
  return jn(() => {
    if (S) {
      S.setValue(l());
      const I = t.languageService.createByLanguageNameOrFilepathOrFirstLine("", s() ?? null, l());
      I && S.setLanguage(I), clearTimeout(T), T = setTimeout(() => {
        y?.layout();
      });
    }
  }), Zn(() => {
    clearTimeout(T);
  }), Zn(() => {
    _.dispose();
  }), Ie(gk, {
    title: "Outline Model Playground",
    get children() {
      var I = VI_(),
        A = I.firstChild,
        P = A.firstChild,
        M = P.nextSibling,
        N = M.firstChild,
        O = M.nextSibling,
        U = O.firstChild,
        j = U.nextSibling;
      I.style.setProperty("display", "flex"), I.style.setProperty("width", "100%"), A.style.setProperty("flex", "1"), A.style.setProperty("padding", "10px"), P.addEventListener("input", H => r(H.currentTarget.value)), je(A, Ie(gI, {
        ref(H) {
          var W = g;
          typeof W == "function" ? W(H) : g = H;
        },
        scrollable: _,
        scrollingDirection: "vertical",
        style: {
          height: "120px",
          border: "1px solid var(--vscode-input-border)",
          "border-radius": "3px"
        },
        nonReactiveElementOptions: {
          alwaysConsumeMouseWheel: !0
        },
        get children() {
          return Ie(Nu, {
            get each() {
              return a();
            },
            children: H => (() => {
              var W = KI_();
              return W.addEventListener("click", () => {
                H.uri && (o(H.uri), f(H.uri));
              }), W.style.setProperty("cursor", "pointer"), W.style.setProperty("padding", "4px 8px"), W.style.setProperty("border-radius", "3px"), W.style.setProperty("transition", "background-color 0.2s, color 0.2s"), je(W, (() => {
                var z = Kr(() => !!H.uri);
                return () => z() ? e.getUriLabel(H.uri) : "";
              })()), Wn(z => {
                var K = s() === H.uri ? "var(--vscode-list-activeSelectionForeground)" : "var(--vscode-list-hoverForeground)",
                  G = s() === H.uri ? "var(--vscode-list-activeSelectionBackground)" : "transparent";
                return K !== z.e && ((z.e = K) != null ? W.style.setProperty("color", K) : W.style.removeProperty("color")), G !== z.t && ((z.t = G) != null ? W.style.setProperty("background-color", G) : W.style.removeProperty("background-color")), z;
              }, {
                e: void 0,
                t: void 0
              }), W;
            })()
          });
        }
      }), M), M.style.setProperty("margin-bottom", "10px"), M.style.setProperty("font-size", "1em"), M.style.setProperty("margin-top", "8px"), je(M, (() => {
        var H = Kr(() => !!s());
        return () => H() ? e.getUriLabel(s()) : "None";
      })(), null), O.style.setProperty("display", "flex"), O.style.setProperty("height", "800px"), U.style.setProperty("height", "100%"), U.style.setProperty("flex", "1"), U.style.setProperty("padding-right", "4px"), U.style.setProperty("position", "relative"), je(U, Ie(Bt, {
        get when() {
          return u();
        },
        get children() {
          return Ie(gI, {
            scrollingDirection: "vertical",
            style: {
              height: "100%"
            },
            get children() {
              return SCc(u(), k);
            }
          });
        }
      }));
      var $ = b;
      return typeof $ == "function" ? td($, j) : b = j, j.style.setProperty("border-left", "1px solid var(--vscode-input-border)"), j.style.setProperty("flex", "1"), Wn(H => Ka(P, w, H)), Wn(() => P.value = i()), I;
    }
  });
}
var HI_,
  WI_,
  GI_,
  qI_,
  zI_,
  VI_,
  KI_,
  kCc,
  wCc,
  CCc,
  TCc,
  oeT = L({
    "OutlineModelPlaygroundSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), fo(), Sn(), Jve(), LC(), Vo(), Onn(), uE_(), o_(), XD(), sxt(), vk(), HI_ = Ct("<div><ul>"), WI_ = Ct("<li>"), GI_ = Ct("<span><strong></strong> - "), qI_ = Ct("<span> [<!>:<!> - <!>:<!>]"), zI_ = Ct("<strong>"), VI_ = Ct('<div><div><input type=text placeholder="Search for files..."><div>Selected File: </div><div><div></div><div>'), KI_ = Ct("<div>"), kCc = ys(""), wCc = ys(void 0), CCc = ys(""), TCc = ys(void 0);
    }
  }),
  aeT = L({
    "PlanBuildMessageSection.css"() {}
  });
function leT() {
  const t = ["Add authentication", "Implement user authentication with OAuth2 and JWT tokens", "Create a comprehensive user authentication system that supports multiple providers including Google, GitHub, and email/password with two-factor authentication and password reset functionality", "Build a full-stack application with authentication, database integration, and API endpoints"];
  return Ie(gk, {
    title: "Plan Build Message",
    get children() {
      var e = YI_();
      return je(e, Ie(Nu, {
        each: t,
        children: (n, i) => {
          const r = {
            executionLabel: "Build",
            explicitPlanTitle: n,
            planUri: void 0,
            todos: [],
            isCheckedOutToThisBubble: !1
          };
          return (() => {
            var s = XI_(),
              o = s.firstChild,
              a = o.firstChild,
              l = a.nextSibling,
              c = l.nextSibling,
              u = c.nextSibling,
              d = u.nextSibling;
            return je(o, () => i() + 1, l), je(o, () => n.length, u), je(s, Ie(QI_, {
              isGlass: !0,
              isSubagent: !1,
              isSticky: !1,
              loadTitle: ZI_,
              onRedo: ECc,
              onRestore: ECc,
              onStop: JI_,
              plan: r,
              showRestoreButton: !1,
              showStopButton: !1,
              stopKeybinding: void 0
            }), null), s;
          })();
        }
      })), e;
    }
  });
}
var YI_,
  XI_,
  QI_,
  ZI_,
  ECc,
  JI_,
  ceT = L({
    "PlanBuildMessageSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), Pw(), RZg(), Adv(), vk(), aeT(), YI_ = Ct("<div class=plan-build-gallery-container>"), XI_ = Ct("<div class=plan-build-example-container><div class=plan-build-example-label>Example <!>: <!> characters"), QI_ = tx(xdv), ZI_ = async () => {}, ECc = async () => {}, JI_ = () => {};
    }
  });
import { useCallback as ICc, useState as xCc } from "./react-runtime/react/esm-index-production.js";
import { jsx as q1, jsxs as d9 } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Y9n(t) {
  return ICc(e => {
    e || t();
  }, [t]);
}
function ueT({
  onClose: t
}) {
  const e = Y9n(t);
  return d9(xr, {
    "aria-label": "Confirm Action",
    closeOnEscape: !0,
    onOpenChange: e,
    open: !0,
    size: "sm",
    width: 450,
    children: [d9(xr.Header, {
      children: [d9("div", {
        className: "flex min-w-0 flex-col gap-1",
        children: [q1(xr.Title, {
          children: "Confirm Action"
        }), q1(xr.Description, {
          children: "Are you sure you want to perform this action?"
        })]
      }), q1(xr.Close, {})]
    }), d9(xr.Footer, {
      children: [q1(Fn, {
        onClick: t,
        size: "sm",
        variant: "text",
        children: "Cancel (esc)"
      }), q1(Fn, {
        kbs: "\u23CE",
        onClick: t,
        size: "sm",
        variant: "primary",
        children: "Confirm"
      })]
    })]
  });
}
function deT({
  onClose: t
}) {
  const e = Y9n(t);
  return d9(xr, {
    "aria-label": "Warning",
    closeOnEscape: !0,
    onOpenChange: e,
    open: !0,
    size: "sm",
    width: 450,
    children: [d9(xr.Header, {
      children: [d9("div", {
        className: "flex min-w-0 flex-col gap-1",
        children: [q1(xr.Title, {
          children: "Warning"
        }), q1(xr.Description, {
          children: "This action cannot be undone. Proceed anyway?"
        })]
      }), q1(xr.Close, {})]
    }), d9(xr.Footer, {
      children: [q1(Fn, {
        onClick: t,
        size: "sm",
        variant: "text",
        children: "Cancel (esc)"
      }), q1(Fn, {
        kbs: "\u23CE",
        onClick: t,
        size: "sm",
        variant: "primary",
        children: "Proceed"
      })]
    })]
  });
}
function heT({
  onClose: t
}) {
  const e = Y9n(t);
  return d9(xr, {
    "aria-label": "Multiple Messages",
    closeOnEscape: !0,
    onOpenChange: e,
    open: !0,
    size: "sm",
    width: 450,
    children: [q1(xr.Header, {
      children: q1("div", {
        className: "flex min-w-0 flex-col gap-1",
        children: q1(xr.Title, {
          children: "Multiple Messages"
        })
      })
    }), q1(xr.Content, {
      children: d9("div", {
        className: "flex flex-col gap-1 text-xs text-secondary-foreground",
        children: [q1("div", {
          children: "This is the first message."
        }), q1("div", {
          className: "opacity-60",
          children: "This is the second message, which is de-emphasized."
        }), q1("div", {
          className: "rounded bg-black/5 p-2",
          children: "This is a callout message."
        }), q1("div", {
          children: "This is the fourth message."
        })]
      })
    }), q1(xr.Footer, {
      children: q1(Fn, {
        kbs: "\u23CE",
        onClick: t,
        size: "sm",
        variant: "primary",
        children: "OK"
      })
    })]
  });
}
function peT({
  onClose: t
}) {
  const [e, n] = xCc(!1),
    i = Y9n(t);
  return d9(xr, {
    "aria-label": "Remember Preference",
    closeOnEscape: !0,
    onOpenChange: i,
    open: !0,
    size: "sm",
    width: 450,
    children: [d9(xr.Header, {
      children: [d9("div", {
        className: "flex min-w-0 flex-col gap-1",
        children: [q1(xr.Title, {
          children: "Remember Preference"
        }), q1(xr.Description, {
          children: "Would you like to remember this preference for future sessions?"
        })]
      }), q1(xr.Close, {})]
    }), q1(xr.Content, {
      children: q1("div", {
        className: "flex flex-col gap-3",
        children: d9("label", {
          className: "flex items-center gap-2 text-xs cursor-pointer select-none text-secondary-foreground",
          children: [q1(X3, {
            checked: e,
            onCheckedChange: n,
            size: "sm"
          }), "Don't ask again"]
        })
      })
    }), d9(xr.Footer, {
      children: [q1(Fn, {
        onClick: t,
        size: "sm",
        variant: "text",
        children: "No (esc)"
      }), q1(Fn, {
        kbs: "\u23CE",
        onClick: t,
        size: "sm",
        variant: "primary",
        children: "Yes"
      })]
    })]
  });
}
function meT({
  onClose: t
}) {
  const e = Y9n(t);
  return d9(xr, {
    "aria-label": "Error",
    closeOnEscape: !0,
    onOpenChange: e,
    open: !0,
    size: "sm",
    width: 450,
    children: [q1(xr.Header, {
      children: d9("div", {
        className: "flex min-w-0 flex-col gap-1",
        children: [q1(xr.Title, {
          children: "Error"
        }), q1(xr.Description, {
          children: "An error occurred while processing your request."
        })]
      })
    }), d9(xr.Footer, {
      children: [q1(Fn, {
        onClick: t,
        size: "sm",
        variant: "secondary",
        children: "Retry"
      }), q1(Fn, {
        kbs: "\u23CE",
        onClick: t,
        size: "sm",
        variant: "primary",
        children: "OK"
      })]
    })]
  });
}
function feT({
  onClose: t
}) {
  const [e, n] = xCc(!1),
    i = Y9n(t);
  return d9(xr, {
    "aria-label": "Destructive Action",
    closeOnEscape: !0,
    onOpenChange: i,
    open: !0,
    size: "sm",
    width: 450,
    children: [d9(xr.Header, {
      children: [d9("div", {
        className: "flex min-w-0 flex-col gap-1",
        children: [q1(xr.Title, {
          children: "Delete All Data"
        }), q1(xr.Description, {
          children: "This will permanently delete all your data. This action cannot be undone."
        })]
      }), q1(xr.Close, {})]
    }), q1(xr.Content, {
      children: q1("div", {
        className: "flex flex-col gap-3",
        children: d9("label", {
          className: "flex items-center gap-2 text-xs cursor-pointer select-none text-secondary-foreground",
          children: [q1(X3, {
            checked: e,
            onCheckedChange: n,
            size: "sm"
          }), "I understand this action is irreversible"]
        })
      })
    }), d9(xr.Footer, {
      children: [q1(Fn, {
        onClick: t,
        size: "sm",
        variant: "text",
        children: "Cancel (esc)"
      }), q1(Fn, {
        disabled: !e,
        kbs: e ? "\u23CE" : void 0,
        onClick: t,
        size: "sm",
        tone: "danger",
        variant: "primary",
        children: "Delete"
      })]
    })]
  });
}
function X9n({
  label: t,
  variant: e,
  onSelect: n
}) {
  const i = ICc(() => n(e), [n, e]);
  return q1(Fn, {
    onClick: i,
    size: "sm",
    variant: "secondary",
    children: t
  });
}
function geT() {
  const [t, e] = xCc(null),
    n = ICc(() => e(null), []);
  return d9("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
      padding: "16px",
      width: "100%"
    },
    children: [d9("div", {
      style: {
        display: "flex",
        gap: "8px",
        flexWrap: "wrap"
      },
      children: [q1(X9n, {
        label: "Basic",
        onSelect: e,
        variant: "basic"
      }), q1(X9n, {
        label: "Warning",
        onSelect: e,
        variant: "warning"
      }), q1(X9n, {
        label: "Multi Message",
        onSelect: e,
        variant: "multiMessage"
      }), q1(X9n, {
        label: "Don\u2019t Ask Again",
        onSelect: e,
        variant: "dontAskAgain"
      }), q1(X9n, {
        label: "Extra Buttons",
        onSelect: e,
        variant: "extraButtons"
      }), q1(X9n, {
        label: "Confirmation Checkbox",
        onSelect: e,
        variant: "confirmation"
      })]
    }), t === "basic" && q1(ueT, {
      onClose: n
    }), t === "warning" && q1(deT, {
      onClose: n
    }), t === "multiMessage" && q1(heT, {
      onClose: n
    }), t === "dontAskAgain" && q1(peT, {
      onClose: n
    }), t === "extraButtons" && q1(meT, {
      onClose: n
    }), t === "confirmation" && q1(feT, {
      onClose: n
    })]
  });
}
var veT = L({
  "prettyDialogGlassDemo.react.js"() {
    "use strict";

    E(), Rt();
  }
});