function p2y() {
  const e = pEt(),
    {
      showHover: t,
      hideHover: n
    } = SB(600),
    [i, r, s, o] = h2y(e.instantiationService, 500),
    [a, c] = $t([]),
    [l, u] = $t(!1),
    [h, p] = $t(!1),
    g = He(() => ({
      "background-color": "color-mix(in srgb, color-mix(in srgb, var(--vscode-quickInput-background) 80%, var(--vscode-editor-foreground) 5%) 95%, rgb(128, 128, 128) 5%)",
      border: "1px solid var(--vscode-widget-border)",
      padding: "10px 12px",
      "border-radius": "6px",
      display: "flex",
      "flex-direction": "column",
      "justify-content": "center",
      "align-items": "flex-start",
      gap: "6px",
      cursor: "pointer",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "box-shadow": "0 0 1px var(--vscode-widget-shadow)"
    })),
    f = He(() => ({
      "font-size": "16px",
      color: "var(--vscode-foreground)"
    })),
    v = He(() => ({
      "font-size": "12px",
      color: "var(--vscode-foreground)",
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis"
    })),
    b = He(() => ({
      ...g(),
      position: "relative",
      "background-color": "var(--vscode-editor-foreground)",
      border: "1px solid transparent"
    })),
    y = He(() => ({
      "font-size": "16px",
      color: "var(--vscode-editor-background)"
    })),
    w = He(() => ({
      ...v(),
      color: "var(--vscode-editor-background)"
    })),
    E = He(() => ({
      position: "absolute",
      top: "10px",
      right: "12px",
      "--cursor-icon-content": `"${Lzp}"`,
      "font-size": "12px",
      color: "var(--vscode-editor-background)"
    })),
    x = Ke => [WTe(Ke) ? Ke.folderUri.toString() : `${Ke.workspace.id} ${Ke.workspace.configPath.toString()}`, Ke.label ?? "", Ke.remoteAuthority ?? ""].join(`
`);
  il(() => {
    const Ke = async () => {
      const je = await e.workspacesService.getRecentlyOpened(),
        it = yr(a);
      (it.length !== je.workspaces.length || it.some((Ge, Xe) => x(Ge) !== x(je.workspaces[Xe]))) && c(je.workspaces), u(!0);
    };
    Ke();
    const qe = e.workspacesService.onDidChangeRecentlyOpened(() => {
      Ke();
    });
    Rn(() => {
      qe.dispose();
    });
  }), sn(() => {
    h() || !l() || s() || (p(!0), e.analyticsService.trackEvent("editor.landing_screen_empty.viewed", {
      signedIn: i(),
      membershipType: r(),
      subscriptionStatus: o(),
      isRemoteSSH: A(),
      isEnterprise: G(),
      recentProjectCount: a().length
    }));
  });
  const A = () => e.remoteAgentService.getConnection() !== null,
    [M, D] = jF(e.storageService, "isPostOnboardingFirstLanding"),
    L = e.storageService.get(a9e, -1, "true") === "true",
    [O, F] = $t(L || M());
  sn(() => {
    M() && (F(!0), D(!1));
  });
  const H = He(() => O()),
    B = () => H(),
    G = He(() => e.reactiveStorageService.applicationUserPersistentStorage.isEnterprise ?? !1),
    [j, q] = $t(void 0),
    z = e.instantiationService.invokeFunction(Ke => Ke.get(Xs)),
    Y = e.instantiationService.invokeFunction(Ke => Ke.get(A1)),
    Z = new GNy({
      isSignedIn: () => i() && XD(Y, "scm-integration"),
      getClient: () => z.dashboardClient(),
      onValue: q
    });
  sn(() => {
    i(), Z.refresh();
  }), sn(() => {
    const Ke = e.hostService.onDidChangeFocus(qe => {
      qe && Z.refresh();
    });
    Rn(() => {
      Ke.dispose();
    });
  });
  const X = He(() => i() && j() === !1 && !B()),
    K = _Et("ide_connect_git_repos_start", "variant", () => X()),
    Q = He(() => X() ? zNy(K()) : null),
    te = () => {
      const Ke = Q();
      if (!Ke) return;
      const qe = K();
      if (e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
        button: "connect_git_repos",
        variant: qe === "control" ? void 0 : qe
      }), Ke.skipModal) {
        Ktp(e.instantiationService, vT, je => {
          je.openGithubConnectUrl();
        });
        return;
      }
      e.uiOverlayService.showGithubConnectModal({
        title: Ke.modal.title,
        connectLabel: Ke.modal.connectLabel
      });
    },
    [ee, ne] = jF(e.storageService, "steerFromCloudModalOpened"),
    oe = He(() => KNy({
      signedIn: i(),
      githubConnected: j(),
      isEligibleForConnectGitRepos: X(),
      isEligibleForNewProjectButton: B(),
      hasOpenedSteerFromCloudModal: ee()
    })),
    ce = Lj_("ide_steer_from_cloud_start", "enabled", () => oe()),
    le = () => {
      e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
        button: "steer_from_cloud"
      }), e.uiOverlayService.showSteerFromCloudModal(), ne(!0);
    },
    [ue, de] = $t(e.contextKeyService.getContextKeyValue(lTt) === !0);
  sn(() => {
    const Ke = e.contextKeyService.onDidChangeContext(qe => {
      qe.affectsSome(new Set([lTt])) && de(e.contextKeyService.getContextKeyValue(lTt) === !0);
    });
    Rn(() => {
      Ke.dispose();
    });
  });
  const pe = "flex gap-1.5 translate-x-[34px]",
    fe = "text-xs text-description-foreground font-light",
    me = "flex flex-row gap-1.5 items-center text-description-foreground",
    Ce = "w-0.5 h-0.5 rounded-full bg-description-foreground inline-block",
    ye = "text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80",
    [ke, Re] = $t((() => {
      const Ke = e.themeService.getColorTheme();
      return mee(Ke.type);
    })());
  sn(() => {
    const Ke = e.themeService.onDidColorThemeChange(qe => {
      Re(() => mee(qe.type));
    });
    Rn(() => {
      Ke.dispose();
    });
  });
  const Ne = He(() => ke() ? "../../../workbench/browser/parts/editor/media/lockup-horizontal-dark.png" : "../../../workbench/browser/parts/editor/media/lockup-horizontal-light.png");
  return (() => {
    var Ke = t2y(),
      qe = Ke.firstChild,
      je = qe.firstChild,
      it = je.firstChild;
    return Ke.style.setProperty("position", "relative"), Ke.style.setProperty("display", "flex"), Ke.style.setProperty("justify-content", "center"), Ke.style.setProperty("align-items", "center"), Ke.style.setProperty("height", "100%"), Ke.style.setProperty("width", "100%"), Ke.style.setProperty("min-width", "420px"), Ke.style.setProperty("margin-left", "auto"), Ke.style.setProperty("margin-right", "auto"), Ke.style.setProperty("flex-direction", "column"), Ke.style.setProperty("background", "var(--vscode-editor-background)"), Ke.style.setProperty("padding", "48px"), Ke.style.setProperty("gap", "24px"), Ke.style.setProperty("box-sizing", "border-box"), qe.style.setProperty("display", "flex"), qe.style.setProperty("gap", "12px"), qe.style.setProperty("align-items", "center"), qe.style.setProperty("width", "100%"), qe.style.setProperty("max-width", "calc(420px - 0.8rem)"), Bs(it, "draggable", !1), Fe(je, _e(Dt, {
      get when() {
        return !s();
      },
      get fallback() {
        return n2y();
      },
      get children() {
        return _e(Dt, {
          get when() {
            return i();
          },
          get fallback() {
            return (() => {
              var Ge = i2y();
              return Ge.addEventListener("click", () => {
                e.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                  cta: "sign_in",
                  membershipType: r()
                }), Ktp(e.instantiationService, Xs, Xe => {
                  Xe.login();
                });
              }), Ge;
            })();
          },
          get children() {
            return [_e(Dt, {
              get when() {
                return r() === Ji.ENTERPRISE;
              },
              get children() {
                var Ge = Mzp(),
                  Xe = Ge.firstChild,
                  Be = Xe.nextSibling,
                  dt = Be.firstChild,
                  et = dt.nextSibling;
                return Fe(Xe, () => G() ? "Enterprise" : "Team"), et.addEventListener("click", () => {
                  e.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                    cta: "settings",
                    membershipType: r()
                  }), e.commandService.executeCommand(cR, "general");
                }), Ge;
              }
            }), _e(Dt, {
              get when() {
                return Wr(() => r() === Ji.PRO || r() === Ji.PRO_PLUS || r() === Ji.ULTRA)() && o() !== "trialing";
              },
              get children() {
                var Ge = Mzp(),
                  Xe = Ge.firstChild,
                  Be = Xe.nextSibling,
                  dt = Be.firstChild,
                  et = dt.nextSibling;
                return Fe(Xe, (() => {
                  var Qe = Wr(() => r() === Ji.PRO_PLUS);
                  return () => Qe() ? "Pro+" : r() === Ji.ULTRA ? "Ultra" : "Pro";
                })()), et.addEventListener("click", () => {
                  e.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                    cta: "settings",
                    membershipType: r()
                  }), e.commandService.executeCommand(cR, "general");
                }), Ge;
              }
            }), _e(Dt, {
              get when() {
                return r() === Ji.FREE_TRIAL || r() === Ji.FREE || r() === Ji.PRO_PLUS && o() === "trialing" || r() === Ji.PRO && o() === "trialing";
              },
              get children() {
                var Ge = YNy(),
                  Xe = Ge.firstChild,
                  Be = Xe.nextSibling,
                  dt = Be.firstChild,
                  et = dt.nextSibling;
                return Fe(Xe, (() => {
                  var Qe = Wr(() => r() === Ji.FREE_TRIAL || r() === Ji.PRO);
                  return () => Qe() ? "Pro Trial" : r() === Ji.FREE ? "Free Plan" : "Pro+ Trial";
                })()), et.addEventListener("click", () => {
                  e.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                    cta: "upgrade",
                    membershipType: r()
                  }), e.commandService.executeCommand(Zns);
                }), Ge;
              }
            })];
          }
        });
      }
    }), null), Fe(Ke, _e(Dt, {
      get when() {
        return B();
      },
      get fallback() {
        return (() => {
          var Ge = Pzp();
          return Ge.style.setProperty("display", "grid"), Ge.style.setProperty("gap", "12px"), Ge.style.setProperty("justify-content", "center"), Ge.style.setProperty("width", "100%"), Ge.style.setProperty("max-width", "calc(420px - 0.8rem)"), Fe(Ge, _e(S0, {
            title: "",
            type: "secondary",
            get codicon() {
              return Oe.folderTwo;
            },
            get style() {
              return g();
            },
            get codiconStyle() {
              return f();
            },
            class: "empty-screen-button",
            onClick: () => {
              e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                button: "open_project"
              }), e.commandService.executeCommand("workbench.action.files.openFolder");
            },
            get children() {
              var Xe = Dzp();
              return Dn(Be => Oa(Xe, v(), Be)), Xe;
            }
          }), null), Fe(Ge, _e(S0, {
            title: "",
            type: "secondary",
            get codicon() {
              return Oe.cloneTwo;
            },
            get style() {
              return g();
            },
            get codiconStyle() {
              return f();
            },
            class: "empty-screen-button",
            onClick: () => {
              e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                button: "clone_repo"
              }), VNy(e.commandService, e.contextKeyService, e.notificationService);
            },
            get children() {
              var Xe = r2y();
              return Dn(Be => Oa(Xe, v(), Be)), Xe;
            }
          }), null), Fe(Ge, _e(Dt, {
            get when() {
              return !A();
            },
            get children() {
              return _e(S0, {
                title: "",
                type: "secondary",
                get codicon() {
                  return Oe.terminal;
                },
                get style() {
                  return g();
                },
                get codiconStyle() {
                  return f();
                },
                class: "empty-screen-button",
                onClick: () => {
                  e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                    button: "connect_ssh"
                  });
                  const Xe = e.extensionService,
                    Be = e.commandService;
                  (async () => {
                    const dt = ["ms-vscode-remote.remote-ssh", "jeanp413.open-remote-ssh", "anysphere.remote-ssh"],
                      [et, Qe, lt] = await Promise.all(dt.map(xe => Xe.getExtension(xe)));
                    if (et || lt) Be.executeCommand("opensshremotes.openEmptyWindowInCurrentWindow");else if (Qe) Be.executeCommand("openremotessh.openEmptyWindowInCurrentWindow");else {
                      const xe = e.extensionEnablementService,
                        rt = e.extensionManagementService,
                        Ue = e.notificationService,
                        mt = e.hostService,
                        at = (await rt.getInstalled(0)).find(Je => Je.identifier.id === "anysphere.remote-ssh");
                      if (at) Ue.prompt(_i.Info, k(3779, null), [{
                        label: k(3780, null),
                        run: async () => {
                          xe.setEnablement([at], 11), await mt.reload();
                        }
                      }], {
                        sticky: !0,
                        priority: Cy.URGENT
                      });else return e.paneCompositeService.openPaneComposite(xB, 0, !0).then(ht => {
                        ht && ((ht?.getViewPaneContainer()).search("@recommended:remotes"), ht.focus());
                      });
                    }
                  })();
                },
                get children() {
                  var Xe = s2y();
                  return Dn(Be => Oa(Xe, v(), Be)), Xe;
                }
              });
            }
          }), null), Fe(Ge, _e(Dt, {
            get when() {
              return A();
            },
            get children() {
              return _e(S0, {
                title: "",
                type: "secondary",
                get codicon() {
                  return Oe.window;
                },
                get style() {
                  return g();
                },
                get codiconStyle() {
                  return f();
                },
                class: "empty-screen-button",
                onClick: () => {
                  e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                    button: "new_window"
                  }), e.commandService.executeCommand("workbench.action.newWindow");
                },
                get children() {
                  var Xe = o2y();
                  return Dn(Be => Oa(Xe, v(), Be)), Xe;
                }
              });
            }
          }), null), Fe(Ge, _e(Dt, {
            get when() {
              return Q();
            },
            children: Xe => _e(S0, {
              title: "",
              type: "primary",
              get codicon() {
                return Oe.github;
              },
              get style() {
                return b();
              },
              get codiconStyle() {
                return y();
              },
              class: "empty-screen-button",
              onClick: te,
              get children() {
                return [(() => {
                  var Be = c2y();
                  return Dn(dt => Oa(Be, E(), dt)), Be;
                })(), (() => {
                  var Be = Pzp();
                  return Fe(Be, () => Xe().buttonLabel), Dn(dt => Oa(Be, w(), dt)), Be;
                })()];
              }
            })
          }), null), Fe(Ge, _e(Dt, {
            get when() {
              return ce();
            },
            get children() {
              return _e(S0, {
                title: "",
                type: "primary",
                get codicon() {
                  return Oe.deviceMobile;
                },
                get style() {
                  return b();
                },
                get codiconStyle() {
                  return y();
                },
                class: "empty-screen-button",
                onClick: le,
                get children() {
                  var Xe = a2y();
                  return Dn(Be => Oa(Xe, w(), Be)), Xe;
                }
              });
            }
          }), null), Dn(Xe => (Xe = `repeat(${Q() || ce() ? 2 : 3}, minmax(0, 1fr))`) != null ? Ge.style.setProperty("grid-template-columns", Xe) : Ge.style.removeProperty("grid-template-columns")), Ge;
        })();
      },
      get children() {
        var Ge = ZNy(),
          Xe = Ge.firstChild;
        return Ge.style.setProperty("display", "flex"), Ge.style.setProperty("flex-direction", "column"), Ge.style.setProperty("gap", "8px"), Ge.style.setProperty("width", "100%"), Ge.style.setProperty("max-width", "calc(420px - 0.8rem)"), Xe.style.setProperty("display", "grid"), Xe.style.setProperty("grid-template-columns", "repeat(2, minmax(0, 1fr))"), Xe.style.setProperty("gap", "12px"), Xe.style.setProperty("justify-content", "center"), Xe.style.setProperty("width", "100%"), Fe(Xe, _e(S0, {
          title: "",
          type: "secondary",
          get codicon() {
            return Oe.plus;
          },
          get style() {
            return g();
          },
          get codiconStyle() {
            return f();
          },
          class: "empty-screen-button",
          onClick: () => {
            e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
              button: "new_project"
            }), e.commandService.executeCommand("workbench.action.files.newProject");
          },
          get children() {
            var Be = XNy();
            return Dn(dt => Oa(Be, v(), dt)), Be;
          }
        }), null), Fe(Xe, _e(S0, {
          title: "",
          type: "secondary",
          get codicon() {
            return Oe.folderTwo;
          },
          get style() {
            return g();
          },
          get codiconStyle() {
            return f();
          },
          class: "empty-screen-button",
          onClick: () => {
            e.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
              button: "open_project"
            }), e.commandService.executeCommand("workbench.action.files.openFolder");
          },
          get children() {
            var Be = Dzp();
            return Dn(dt => Oa(Be, v(), dt)), Be;
          }
        }), null), Ge;
      }
    }), null), Fe(Ke, _e(Dt, {
      get when() {
        return a().length > 0;
      },
      get children() {
        var Ge = JNy(),
          Xe = Ge.firstChild,
          Be = Xe.firstChild,
          dt = Be.firstChild,
          et = Xe.nextSibling;
        return Ge.style.setProperty("width", "100%"), Ge.style.setProperty("max-width", "420px"), Xe.style.setProperty("display", "flex"), Xe.style.setProperty("align-items", "center"), Xe.style.setProperty("justify-content", "space-between"), Xe.style.setProperty("padding", "0.2rem 0.4rem"), Xe.style.setProperty("font-size", "0.65rem"), Xe.style.setProperty("line-height", "1.2"), Xe.style.setProperty("margin-bottom", "0.15rem"), Xe.style.setProperty("opacity", "0.9"), Xe.style.setProperty("gap", "0.5rem"), Xe.style.setProperty("color", "var(--vscode-foreground)"), Be.style.setProperty("display", "flex"), Be.style.setProperty("align-items", "center"), dt.style.setProperty("font-weight", "400"), dt.style.setProperty("margin-right", "0.25rem"), dt.style.setProperty("opacity", "0.6"), Fe(Xe, _e(Dt, {
          get when() {
            return a().length > 5;
          },
          get children() {
            var Qe = QNy(),
              lt = Qe.firstChild,
              xe = lt.nextSibling,
              rt = xe.nextSibling;
            return Qe.addEventListener("click", () => {
              e.analyticsService.trackEvent("editor.landing_screen_empty.view_all_clicked", {
                recentProjectCount: a().length
              }), e.commandService.executeCommand(qxt.ID);
            }), Qe.style.setProperty("cursor", "pointer"), Qe.style.setProperty("opacity", "0.6"), Fe(Qe, () => a().length, xe), Qe;
          }
        }), null), et.style.setProperty("display", "flex"), et.style.setProperty("flex-direction", "column"), et.style.setProperty("gap", "0.15rem"), Fe(et, _e(Nm, {
          get each() {
            return a().slice(0, 5);
          },
          children: (Qe, lt) => {
            let xe, rt, Ue;
            WTe(Qe) ? (Ue = Qe.folderUri, rt = {
              folderUri: Qe.folderUri
            }, xe = Qe.label || e.labelService.getWorkspaceLabel(Qe.folderUri, {
              verbose: 2
            })) : (xe = Qe.label || e.labelService.getWorkspaceLabel(Qe.workspace, {
              verbose: 2
            }), Ue = Qe.workspace.configPath, rt = {
              workspaceUri: Qe.workspace.configPath
            });
            const {
              name: mt,
              parentPath: at
            } = UXs(xe);
            return (() => {
              var Je = l2y(),
                ht = Je.firstChild,
                Ot = ht.nextSibling,
                Tt = Ot.firstChild;
              return Je.addEventListener("mouseleave", () => n()), Je.addEventListener("mouseenter", Wt => t({
                target: Wt.currentTarget,
                content: xe,
                appearance: {
                  compact: !0,
                  showPointer: !0
                },
                position: {
                  hoverPosition: Al.BELOW
                }
              })), Je.addEventListener("contextmenu", Wt => {
                Wt.preventDefault(), Wt.stopPropagation(), n(), e.contextMenuService.showContextMenu({
                  getAnchor: () => ({
                    x: Wt.clientX,
                    y: Wt.clientY
                  }),
                  getActions: () => [uh({
                    id: "editor.landing_screen_empty.remove_recent_project",
                    label: k(3781, null),
                    run: async () => {
                      await e.workspacesService.removeRecentlyOpened([Ue]), c(Ht => Ht.filter(Pt => WTe(Pt) ? Pt.folderUri.toString() !== Ue.toString() : Pt.workspace.configPath.toString() !== Ue.toString()));
                    }
                  })]
                });
              }), Je.addEventListener("click", Wt => {
                const Ht = Di ? Wt.metaKey : Wt.ctrlKey;
                e.analyticsService.trackEvent("editor.landing_screen_empty.recent_project_clicked", {
                  index: lt(),
                  forceNewWindow: Ht
                }), e.hostService.openWindow([rt], {
                  forceNewWindow: Ht,
                  remoteAuthority: Qe.remoteAuthority || null
                }), Wt.preventDefault(), Wt.stopPropagation();
              }), Je.style.setProperty("display", "flex"), Je.style.setProperty("outline", "none"), Je.style.setProperty("align-items", "center"), Je.style.setProperty("padding", "0.2rem 0.4rem"), Je.style.setProperty("border-radius", "0.25rem"), Je.style.setProperty("cursor", "pointer"), Je.style.setProperty("justify-content", "center"), Je.style.setProperty("min-width", "0"), Je.style.setProperty("line-height", "1.2"), ht.style.setProperty("flex-grow", "1"), ht.style.setProperty("flex-shrink", "1"), ht.style.setProperty("min-width", "0"), ht.style.setProperty("font-size", "0.75rem"), ht.style.setProperty("color", "var(--vscode-foreground)"), ht.style.setProperty("opacity", "0.8"), ht.style.setProperty("white-space", "nowrap"), ht.style.setProperty("overflow", "hidden"), ht.style.setProperty("text-overflow", "ellipsis"), Fe(ht, mt), Ot.style.setProperty("font-size", "0.65rem"), Ot.style.setProperty("color", "var(--vscode-foreground)"), Ot.style.setProperty("opacity", "0.6"), Ot.style.setProperty("margin-left", "12px"), Ot.style.setProperty("flex-shrink", "0"), Ot.style.setProperty("direction", "rtl"), Ot.style.setProperty("white-space", "nowrap"), Ot.style.setProperty("overflow", "hidden"), Ot.style.setProperty("text-overflow", "ellipsis"), Ot.style.setProperty("max-width", "50%"), Tt.style.setProperty("direction", "ltr"), Tt.style.setProperty("unicode-bidi", "embed"), Fe(Tt, at), Je;
            })();
          }
        })), Ge;
      }
    }), null), Fe(Ke, _e(Dt, {
      get when() {
        return !ue();
      },
      get children() {
        var Ge = e2y(),
          Xe = Ge.firstChild,
          Be = Xe.nextSibling;
        return Ge.addEventListener("click", () => {
          ue() || e.commandService.executeCommand(hae, {
            agentsWindowOpenSource: "ide_empty_editor_parallel_agents_button"
          });
        }), Ge.style.setProperty("position", "absolute"), Ge.style.setProperty("bottom", "32px"), Ge.style.setProperty("display", "flex"), Ge.style.setProperty("align-items", "center"), Ge.style.setProperty("gap", "4px"), Ge.style.setProperty("cursor", "pointer"), Ge.style.setProperty("border-radius", "999px"), Ge.style.setProperty("padding", "6px 16px"), Ge.style.setProperty("font-size", "12px"), Ge.style.setProperty("color", "var(--vscode-foreground)"), Dn(dt => {
          var et = g()["background-color"],
            Qe = g().border,
            lt = {
              "--cursor-icon-content": `"${Lzp}"`,
              "font-size": "12px"
            };
          return et !== dt.e && ((dt.e = et) != null ? Ge.style.setProperty("background-color", et) : Ge.style.removeProperty("background-color")), Qe !== dt.t && ((dt.t = Qe) != null ? Ge.style.setProperty("border", Qe) : Ge.style.removeProperty("border")), dt.a = Oa(Be, lt, dt.a), dt;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), Ge;
      }
    }), null), Dn(() => Bs(it, "src", Ne())), Ke;
  })();
}
var zia = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this.group = t, this.lifecycleService = n, this.keybindingService = i, this.contextService = r, this.contextKeyService = s, this.configurationService = o, this.commandService = a, this.remoteAgentService = c, this.instantiationService = l, this.editorGroupsService = u, this.isInEmbeddedAuxBarEditor = !!e.closest(".embedded-aux-bar-editor"), this.mainDiv = _u(".editorCursorMainDiv").root, this.mainDiv.style.height = "100%", Ze(e, this.mainDiv), this._register(d2y(this.mainDiv, this.instantiationService)), this.workbenchState = r.getWorkbenchState(), this.registerListeners(), this.render();
  }
  registerListeners() {
    this._register(this.lifecycleService.onDidShutdown(() => this.dispose())), this._register(this.contextService.onDidChangeWorkbenchState(e => {
      this.workbenchState !== e && (this.workbenchState = e, this.render());
    })), this._register(this.group.onDidModelChange(() => {
      this.render();
    })), this._register(this.editorGroupsService.onDidChangeActiveGroup(e => {
      this.render();
    }));
  }
  render() {
    const e = this.workbenchState !== 1,
      t = !this.group.isEmpty;
    if (this.isInEmbeddedAuxBarEditor) {
      this.mainDiv.style.display = "none";
      return;
    }
    !e && !t ? this.mainDiv.style.display = "block" : this.mainDiv.style.display = "none";
  }
  dispose() {
    super.dispose();
  }
};
zia = re([C(2, Ed), C(3, Yr), C(4, ei), C(5, Tn), C(6, qt), C(7, Wn), C(8, Jd), C(9, wt), C(10, ys)], zia), I(), Jt(), Jt(), g0e(), br(), we(), qn(), Ui(), ut(), wi(), M8(), Sn(), dn(), Wi(), ao(), Vn(), rf(), oc(), di(), FR(), Id(), Tg(), UA(), Nt("editorWatermark.foreground", {
  dark: pa(l1, .6),
  light: pa(l1, .68),
  hcDark: l1,
  hcLight: l1
}, k(3684, null));
var Nzp = {
    text: k(3685, null),
    id: "workbench.action.quickOpen"
  },
  Ozp = {
    text: k(3686, null),
    id: "composer.openBrowserTab"
  },
  Fzp = {
    text: k(3687, null),
    id: rbe
  },
  Kia = {
    text: k(3688, null),
    id: "workbench.action.togglePanel"
  },
  Bzp = {
    text: k(3689, null),
    id: "workbench.action.togglePanel"
  },
  Uzp = {
    text: k(3690, null),
    id: "workbench.view.explorer"
  },
  $zp = {
    text: k(3691, null),
    id: "workbench.action.addRootFolder"
  },
  Hzp = {
    text: k(3692, null),
    id: "workbench.action.addRootFolder"
  },
  Wzp = {
    text: k(3693, null),
    id: "workbench.action.maximizeChatSize"
  },
  m2y = id([Fzp, Kia, Uzp, Nzp, Ozp]),
  g2y = [],
  Gzp = [Fzp, Kia, Bzp, Uzp, Nzp, Ozp, Wzp],
  jzp = [],
  hen = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.keybindingService = t, this.contextService = n, this.contextKeyService = i, this.configurationService = r, this.storageService = s, this.fileService = o, this.workspacesService = a, this.commandService = c, this.workbenchCommandRegistry = l, this.transientDisposables = this._register(new We()), this.keybindingLabels = this._register(new We()), this.enabled = !1, this.renderGeneration = 0, this.isInEmbeddedAuxBarEditor = !!e.closest(".embedded-aux-bar-editor"), this.cachedWhen = this.storageService.getObject(hen.CACHED_WHEN, 0, Object.create(null)), this.workbenchState = this.contextService.getWorkbenchState(), this.watermark = Ze(e, ze(".editor-group-watermark")), this.registerListeners(), this.render();
    }
    renderLegacyUI(e, t) {
      this.watermark.classList.remove("new-watermark-ui"), Ze(this.watermark, ze(".letterpress"));
      const n = Ze(this.watermark, ze(".shortcuts")),
        i = [...e, ...t];
      let r = n.querySelector(".watermark-box");
      r || (r = Ze(n, ze(".watermark-box")));
      const s = this.transientDisposables.add(new We()),
        o = () => {
          if (this._store.isDisposed) return;
          Hd(r), this.keybindingLabels.clear(), s.clear();
          const a = Trt.getValue(this.contextKeyService) ?? !1,
            c = Mur.getValue(this.contextKeyService) ?? !1;
          for (const l of i) {
            if (l.id === "workbench.view.explorer" && c || l.id === "workbench.action.togglePanel" && (a && l === Kia || !a && l === Bzp)) continue;
            const u = l.suppressKeybindingLabel ? void 0 : this.keybindingService.lookupKeybinding(l.id);
            if (!l.suppressKeybindingLabel && !u) continue;
            const h = Ze(r, ze("dl.watermark-item")),
              p = Ze(h, ze("dt"));
            p.textContent = l.text;
            const g = Ze(h, ze("dd"));
            u && this.keybindingLabels.add(new Cve(g, dp, {
              renderUnboundKeybindings: !0,
              ...CXe
            })).set(u), h.style.cursor = "pointer", s.add(Yt(h, On.CLICK, () => {
              this.commandService.executeCommand(l.id).catch(f => {
                console.error(`Failed to execute command ${l.id}:`, f);
              });
            }));
          }
        };
      o(), this.transientDisposables.add(this.keybindingService.onDidUpdateKeybindings(o));
    }
    filterEntries(e, t) {
      const n = e.filter(i => {
        const r = Fl ? i.when?.web : i.when?.native;
        return r ? this.cachedWhen[i.id] !== void 0 ? this.cachedWhen[i.id] : this.contextKeyService.contextMatchesRules(r) : !0;
      }).filter(i => !!this.workbenchCommandRegistry.getCommand(i.id)).filter(i => !!this.keybindingService.lookupKeybinding(i.id));
      return t && Fvn(n), n;
    }
    async getSingleFolderWorkspaceEntry() {
      if (this.workbenchState !== 2 && this.workbenchState !== 3) return;
      const e = this.contextService.getWorkspace().folders;
      if (e.length === 1) {
        try {
          const t = await this.fileService.resolve(Zr(e[0].uri, ".git"));
          if (t.isDirectory || t.isFile) return this.workbenchState === 3 ? {
            ...Hzp,
            suppressKeybindingLabel: !0
          } : Hzp;
        } catch {}
        return this.workbenchState === 3 ? {
          ...$zp,
          suppressKeybindingLabel: !0
        } : $zp;
      }
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(e => {
        e.affectsConfiguration("workbench.tips.enabled") && this.enabled !== this.configurationService.getValue("workbench.tips.enabled") && this.render();
      })), this._register(this.contextService.onDidChangeWorkbenchState(e => {
        this.workbenchState !== e && (this.workbenchState = e, this.render());
      })), this._register(this.storageService.onWillSaveState(e => {
        if (e.reason === TY.SHUTDOWN) {
          const t = [...m2y, ...g2y, ...Gzp, ...jzp];
          for (const n of t) {
            const i = Fl ? n.when?.web : n.when?.native;
            i && (this.cachedWhen[n.id] = this.contextKeyService.contextMatchesRules(i));
          }
          this.storageService.store(hen.CACHED_WHEN, JSON.stringify(this.cachedWhen), 0, 1);
        }
      })), this._register(this.workspacesService.onDidChangeRecentlyOpened(() => {
        this.render();
      })), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
        this.render();
      })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._register(new We()))(() => {
        delete this.cachedWhen[Wzp.id], this.render();
      }));
    }
    async render() {
      const e = ++this.renderGeneration;
      if (this.enabled = this.configurationService.getValue("workbench.tips.enabled"), !this.enabled) {
        this.transientDisposables.clear(), Hd(this.watermark), this.keybindingLabels.clear(), this.renderedKey = void 0;
        return;
      }
      if (this.isInEmbeddedAuxBarEditor) {
        this.watermark.style.display = "none";
        return;
      }
      if (!this.enabled) {
        this.watermark.style.display = "none";
        return;
      }
      if (this.workbenchState === 1) {
        this.transientDisposables.clear(), this.watermark.style.display = "none", this.renderedKey = void 0;
        return;
      }
      const t = await this.getSingleFolderWorkspaceEntry();
      if (this._store.isDisposed || e !== this.renderGeneration) return;
      const n = this.filterEntries(Gzp, !1),
        i = t ? [...n, t] : n,
        r = this.filterEntries(jzp, !0).slice(0, Math.max(0, 5 - i.length)),
        s = JSON.stringify([Trt.getValue(this.contextKeyService) ?? !1, Mur.getValue(this.contextKeyService) ?? !1, [...i, ...r].map(o => {
          const a = this.keybindingService.lookupKeybinding(o.id);
          return [o.id, o.text, !!o.suppressKeybindingLabel, a?.getLabel(), a?.getAriaLabel()];
        })]);
      s !== this.renderedKey && (this.renderedKey = s, this.transientDisposables.clear(), Hd(this.watermark), this.watermark.style.display = "", this.renderLegacyUI(i, r));
    }
  };
hen.CACHED_WHEN = "editorGroupWatermark.whenConditions", hen = re([C(1, Yr), C(2, ei), C(3, Tn), C(4, qt), C(5, _n), C(6, Mi), C(7, JD), C(8, Wn), C(9, f4)], hen), Nt("editorWatermark.foreground", {
  dark: pa(l1, .6),
  light: pa(l1, .68),
  hcDark: l1,
  hcLight: l1
}, k(3694, null)), BA(), I(), Jt(), GS(), ii(), Ct(), we(), Zp(), Ir(), ut(), jc(), xD(), nt(), Xn(), bp(), pr(), OC(), Nc(), Ul(), ep(), HEe();