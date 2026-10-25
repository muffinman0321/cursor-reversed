function _VE() {
  const t = fMn(),
    {
      showHover: e,
      hideHover: n
    } = OF(600),
    [i, r, s, o] = vVE(t.instantiationService, 500),
    [a, l] = Yt([]),
    [c, u] = Yt(!1),
    [d, h] = Yt(!1),
    p = vt(() => ({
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
    f = vt(() => ({
      "font-size": "16px",
      color: "var(--vscode-foreground)"
    })),
    g = vt(() => ({
      "font-size": "12px",
      color: "var(--vscode-foreground)",
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis"
    })),
    _ = vt(() => ({
      ...p(),
      position: "relative",
      "background-color": "var(--vscode-editor-foreground)",
      border: "1px solid transparent"
    })),
    b = vt(() => ({
      "font-size": "16px",
      color: "var(--vscode-editor-background)"
    })),
    y = vt(() => ({
      ...g(),
      color: "var(--vscode-editor-background)"
    })),
    S = vt(() => ({
      position: "absolute",
      top: "10px",
      right: "12px",
      "--cursor-icon-content": `"${Ewb}"`,
      "font-size": "12px",
      color: "var(--vscode-editor-background)"
    })),
    k = be => [zqe(be) ? be.folderUri.toString() : `${be.workspace.id} ${be.workspace.configPath.toString()}`, be.label ?? "", be.remoteAuthority ?? ""].join(`
`);
  tu(() => {
    const be = async () => {
      const _e = await t.workspacesService.getRecentlyOpened(),
        Ee = ws(a);
      (Ee.length !== _e.workspaces.length || Ee.some((ye, Te) => k(ye) !== k(_e.workspaces[Te]))) && l(_e.workspaces), u(!0);
    };
    be();
    const ge = t.workspacesService.onDidChangeRecentlyOpened(() => {
      be();
    });
    Zn(() => {
      ge.dispose();
    });
  }), jn(() => {
    d() || !c() || s() || (h(!0), t.analyticsService.trackEvent("editor.landing_screen_empty.viewed", {
      signedIn: i(),
      membershipType: r(),
      subscriptionStatus: o(),
      isRemoteSSH: w(),
      isEnterprise: U(),
      recentProjectCount: a().length
    }));
  });
  const w = () => t.remoteAgentService.getConnection() !== null,
    [T, I] = c7(t.storageService, "isPostOnboardingFirstLanding"),
    A = t.storageService.get(k$e, -1, "true") === "true",
    [P, M] = Yt(A || T());
  jn(() => {
    T() && (M(!0), I(!1));
  });
  const N = vt(() => P()),
    O = () => N(),
    U = vt(() => t.reactiveStorageService.applicationUserPersistentStorage.isEnterprise ?? !1),
    [j, $] = Yt(void 0),
    H = t.instantiationService.invokeFunction(be => be.get(ts)),
    W = t.instantiationService.invokeFunction(be => be.get(zT)),
    z = new KzE({
      isSignedIn: () => i() && dL(W, "scm-integration"),
      getClient: () => H.dashboardClient(),
      onValue: $
    });
  jn(() => {
    i(), z.refresh();
  }), jn(() => {
    const be = t.hostService.onDidChangeFocus(ge => {
      ge && z.refresh();
    });
    Zn(() => {
      be.dispose();
    });
  });
  const K = vt(() => i() && j() === !1 && !O()),
    G = pXt("ide_connect_git_repos_start", "variant", () => K()),
    Y = vt(() => K() ? ZzE(G()) : null),
    Q = () => {
      const be = Y();
      if (!be) return;
      const ge = G();
      if (t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
        button: "connect_git_repos",
        variant: ge === "control" ? void 0 : ge
      }), be.skipModal) {
        KYf(t.instantiationService, XS, _e => {
          _e.openGithubConnectUrl();
        });
        return;
      }
      t.uiOverlayService.showGithubConnectModal({
        title: be.modal.title,
        connectLabel: be.modal.connectLabel
      });
    },
    [X, ee] = c7(t.storageService, "steerFromCloudModalOpened"),
    te = vt(() => JzE({
      signedIn: i(),
      githubConnected: j(),
      isEligibleForConnectGitRepos: K(),
      isEligibleForNewProjectButton: O(),
      hasOpenedSteerFromCloudModal: X()
    })),
    ie = NS0("ide_steer_from_cloud_start", "enabled", () => te()),
    re = () => {
      t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
        button: "steer_from_cloud"
      }), t.uiOverlayService.showSteerFromCloudModal(), ee(!0);
    },
    [se, oe] = Yt(t.contextKeyService.getContextKeyValue(XEt) === !0);
  jn(() => {
    const be = t.contextKeyService.onDidChangeContext(ge => {
      ge.affectsSome(new Set([XEt])) && oe(t.contextKeyService.getContextKeyValue(XEt) === !0);
    });
    Zn(() => {
      be.dispose();
    });
  });
  const le = "flex gap-1.5 translate-x-[34px]",
    ce = "text-xs text-description-foreground font-light",
    ae = "flex flex-row gap-1.5 items-center text-description-foreground",
    de = "w-0.5 h-0.5 rounded-full bg-description-foreground inline-block",
    ue = "text-xs text-text-link-foreground font-light hover:underline cursor-pointer opacity-80",
    [pe, me] = Yt((() => {
      const be = t.themeService.getColorTheme();
      return she(be.type);
    })());
  jn(() => {
    const be = t.themeService.onDidColorThemeChange(ge => {
      me(() => she(ge.type));
    });
    Zn(() => {
      be.dispose();
    });
  });
  const fe = vt(() => pe() ? "../../../workbench/browser/parts/editor/media/lockup-horizontal-dark.png" : "../../../workbench/browser/parts/editor/media/lockup-horizontal-light.png");
  return (() => {
    var be = oVE(),
      ge = be.firstChild,
      _e = ge.firstChild,
      Ee = _e.firstChild;
    return be.style.setProperty("position", "relative"), be.style.setProperty("display", "flex"), be.style.setProperty("justify-content", "center"), be.style.setProperty("align-items", "center"), be.style.setProperty("height", "100%"), be.style.setProperty("width", "100%"), be.style.setProperty("min-width", "420px"), be.style.setProperty("margin-left", "auto"), be.style.setProperty("margin-right", "auto"), be.style.setProperty("flex-direction", "column"), be.style.setProperty("background", "var(--vscode-editor-background)"), be.style.setProperty("padding", "48px"), be.style.setProperty("gap", "24px"), be.style.setProperty("box-sizing", "border-box"), ge.style.setProperty("display", "flex"), ge.style.setProperty("gap", "12px"), ge.style.setProperty("align-items", "center"), ge.style.setProperty("width", "100%"), ge.style.setProperty("max-width", "calc(420px - 0.8rem)"), So(Ee, "draggable", !1), je(_e, Ie(Bt, {
      get when() {
        return !s();
      },
      get fallback() {
        return aVE();
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return i();
          },
          get fallback() {
            return (() => {
              var ye = lVE();
              return ye.addEventListener("click", () => {
                t.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                  cta: "sign_in",
                  membershipType: r()
                }), KYf(t.instantiationService, ts, Te => {
                  Te.login();
                });
              }), ye;
            })();
          },
          get children() {
            return [Ie(Bt, {
              get when() {
                return r() === Ur.ENTERPRISE;
              },
              get children() {
                var ye = wwb(),
                  Te = ye.firstChild,
                  Ce = Te.nextSibling,
                  De = Ce.firstChild,
                  Re = De.nextSibling;
                return je(Te, () => U() ? "Enterprise" : "Team"), Re.addEventListener("click", () => {
                  t.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                    cta: "settings",
                    membershipType: r()
                  }), t.commandService.executeCommand(hP, "general");
                }), ye;
              }
            }), Ie(Bt, {
              get when() {
                return Kr(() => r() === Ur.PRO || r() === Ur.PRO_PLUS || r() === Ur.ULTRA)() && o() !== "trialing";
              },
              get children() {
                var ye = wwb(),
                  Te = ye.firstChild,
                  Ce = Te.nextSibling,
                  De = Ce.firstChild,
                  Re = De.nextSibling;
                return je(Te, (() => {
                  var Me = Kr(() => r() === Ur.PRO_PLUS);
                  return () => Me() ? "Pro+" : r() === Ur.ULTRA ? "Ultra" : "Pro";
                })()), Re.addEventListener("click", () => {
                  t.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                    cta: "settings",
                    membershipType: r()
                  }), t.commandService.executeCommand(hP, "general");
                }), ye;
              }
            }), Ie(Bt, {
              get when() {
                return r() === Ur.FREE_TRIAL || r() === Ur.FREE || r() === Ur.PRO_PLUS && o() === "trialing" || r() === Ur.PRO && o() === "trialing";
              },
              get children() {
                var ye = eVE(),
                  Te = ye.firstChild,
                  Ce = Te.nextSibling,
                  De = Ce.firstChild,
                  Re = De.nextSibling;
                return je(Te, (() => {
                  var Me = Kr(() => r() === Ur.FREE_TRIAL || r() === Ur.PRO);
                  return () => Me() ? "Pro Trial" : r() === Ur.FREE ? "Free Plan" : "Pro+ Trial";
                })()), Re.addEventListener("click", () => {
                  t.analyticsService.trackEvent("editor.landing_screen_empty.cta_clicked", {
                    cta: "upgrade",
                    membershipType: r()
                  }), t.commandService.executeCommand(XFo);
                }), ye;
              }
            })];
          }
        });
      }
    }), null), je(be, Ie(Bt, {
      get when() {
        return O();
      },
      get fallback() {
        return (() => {
          var ye = Twb();
          return ye.style.setProperty("display", "grid"), ye.style.setProperty("gap", "12px"), ye.style.setProperty("justify-content", "center"), ye.style.setProperty("width", "100%"), ye.style.setProperty("max-width", "calc(420px - 0.8rem)"), je(ye, Ie(Xp, {
            title: "",
            type: "secondary",
            get codicon() {
              return yt.folderTwo;
            },
            get style() {
              return p();
            },
            get codiconStyle() {
              return f();
            },
            class: "empty-screen-button",
            onClick: () => {
              t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                button: "open_project"
              }), t.commandService.executeCommand("workbench.action.files.openFolder");
            },
            get children() {
              var Te = Cwb();
              return Wn(Ce => Ka(Te, g(), Ce)), Te;
            }
          }), null), je(ye, Ie(Xp, {
            title: "",
            type: "secondary",
            get codicon() {
              return yt.cloneTwo;
            },
            get style() {
              return p();
            },
            get codiconStyle() {
              return f();
            },
            class: "empty-screen-button",
            onClick: () => {
              t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                button: "clone_repo"
              }), XzE(t.commandService, t.contextKeyService, t.notificationService);
            },
            get children() {
              var Te = cVE();
              return Wn(Ce => Ka(Te, g(), Ce)), Te;
            }
          }), null), je(ye, Ie(Bt, {
            get when() {
              return !w();
            },
            get children() {
              return Ie(Xp, {
                title: "",
                type: "secondary",
                get codicon() {
                  return yt.terminal;
                },
                get style() {
                  return p();
                },
                get codiconStyle() {
                  return f();
                },
                class: "empty-screen-button",
                onClick: () => {
                  t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                    button: "connect_ssh"
                  });
                  const Te = t.extensionService,
                    Ce = t.commandService;
                  (async () => {
                    const De = ["ms-vscode-remote.remote-ssh", "jeanp413.open-remote-ssh", "anysphere.remote-ssh"],
                      [Re, Me, Fe] = await Promise.all(De.map(we => Te.getExtension(we)));
                    if (Re || Fe) Ce.executeCommand("opensshremotes.openEmptyWindowInCurrentWindow");else if (Me) Ce.executeCommand("openremotessh.openEmptyWindowInCurrentWindow");else {
                      const we = t.extensionEnablementService,
                        $e = t.extensionManagementService,
                        Le = t.notificationService,
                        qe = t.hostService,
                        Ue = (await $e.getInstalled(0)).find(Pe => Pe.identifier.id === "anysphere.remote-ssh");
                      if (Ue) Le.prompt(ii.Info, D(3779, null), [{
                        label: D(3780, null),
                        run: async () => {
                          we.setEnablement([Ue], 11), await qe.reload();
                        }
                      }], {
                        sticky: !0,
                        priority: $S.URGENT
                      });else return t.paneCompositeService.openPaneComposite(w2l, 0, !0).then(Oe => {
                        Oe && ((Oe?.getViewPaneContainer()).search("@recommended:remotes"), Oe.focus());
                      });
                    }
                  })();
                },
                get children() {
                  var Te = uVE();
                  return Wn(Ce => Ka(Te, g(), Ce)), Te;
                }
              });
            }
          }), null), je(ye, Ie(Bt, {
            get when() {
              return w();
            },
            get children() {
              return Ie(Xp, {
                title: "",
                type: "secondary",
                get codicon() {
                  return yt.window;
                },
                get style() {
                  return p();
                },
                get codiconStyle() {
                  return f();
                },
                class: "empty-screen-button",
                onClick: () => {
                  t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
                    button: "new_window"
                  }), t.commandService.executeCommand("workbench.action.newWindow");
                },
                get children() {
                  var Te = dVE();
                  return Wn(Ce => Ka(Te, g(), Ce)), Te;
                }
              });
            }
          }), null), je(ye, Ie(Bt, {
            get when() {
              return Y();
            },
            children: Te => Ie(Xp, {
              title: "",
              type: "primary",
              get codicon() {
                return yt.github;
              },
              get style() {
                return _();
              },
              get codiconStyle() {
                return b();
              },
              class: "empty-screen-button",
              onClick: Q,
              get children() {
                return [(() => {
                  var Ce = pVE();
                  return Wn(De => Ka(Ce, S(), De)), Ce;
                })(), (() => {
                  var Ce = Twb();
                  return je(Ce, () => Te().buttonLabel), Wn(De => Ka(Ce, y(), De)), Ce;
                })()];
              }
            })
          }), null), je(ye, Ie(Bt, {
            get when() {
              return ie();
            },
            get children() {
              return Ie(Xp, {
                title: "",
                type: "primary",
                get codicon() {
                  return yt.deviceMobile;
                },
                get style() {
                  return _();
                },
                get codiconStyle() {
                  return b();
                },
                class: "empty-screen-button",
                onClick: re,
                get children() {
                  var Te = hVE();
                  return Wn(Ce => Ka(Te, y(), Ce)), Te;
                }
              });
            }
          }), null), Wn(Te => (Te = `repeat(${Y() || ie() ? 2 : 3}, minmax(0, 1fr))`) != null ? ye.style.setProperty("grid-template-columns", Te) : ye.style.removeProperty("grid-template-columns")), ye;
        })();
      },
      get children() {
        var ye = nVE(),
          Te = ye.firstChild;
        return ye.style.setProperty("display", "flex"), ye.style.setProperty("flex-direction", "column"), ye.style.setProperty("gap", "8px"), ye.style.setProperty("width", "100%"), ye.style.setProperty("max-width", "calc(420px - 0.8rem)"), Te.style.setProperty("display", "grid"), Te.style.setProperty("grid-template-columns", "repeat(2, minmax(0, 1fr))"), Te.style.setProperty("gap", "12px"), Te.style.setProperty("justify-content", "center"), Te.style.setProperty("width", "100%"), je(Te, Ie(Xp, {
          title: "",
          type: "secondary",
          get codicon() {
            return yt.plus;
          },
          get style() {
            return p();
          },
          get codiconStyle() {
            return f();
          },
          class: "empty-screen-button",
          onClick: () => {
            t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
              button: "new_project"
            }), t.commandService.executeCommand("workbench.action.files.newProject");
          },
          get children() {
            var Ce = tVE();
            return Wn(De => Ka(Ce, g(), De)), Ce;
          }
        }), null), je(Te, Ie(Xp, {
          title: "",
          type: "secondary",
          get codicon() {
            return yt.folderTwo;
          },
          get style() {
            return p();
          },
          get codiconStyle() {
            return f();
          },
          class: "empty-screen-button",
          onClick: () => {
            t.analyticsService.trackEvent("editor.landing_screen_empty.button_clicked", {
              button: "open_project"
            }), t.commandService.executeCommand("workbench.action.files.openFolder");
          },
          get children() {
            var Ce = Cwb();
            return Wn(De => Ka(Ce, g(), De)), Ce;
          }
        }), null), ye;
      }
    }), null), je(be, Ie(Bt, {
      get when() {
        return a().length > 0;
      },
      get children() {
        var ye = rVE(),
          Te = ye.firstChild,
          Ce = Te.firstChild,
          De = Ce.firstChild,
          Re = Te.nextSibling;
        return ye.style.setProperty("width", "100%"), ye.style.setProperty("max-width", "420px"), Te.style.setProperty("display", "flex"), Te.style.setProperty("align-items", "center"), Te.style.setProperty("justify-content", "space-between"), Te.style.setProperty("padding", "0.2rem 0.4rem"), Te.style.setProperty("font-size", "0.65rem"), Te.style.setProperty("line-height", "1.2"), Te.style.setProperty("margin-bottom", "0.15rem"), Te.style.setProperty("opacity", "0.9"), Te.style.setProperty("gap", "0.5rem"), Te.style.setProperty("color", "var(--vscode-foreground)"), Ce.style.setProperty("display", "flex"), Ce.style.setProperty("align-items", "center"), De.style.setProperty("font-weight", "400"), De.style.setProperty("margin-right", "0.25rem"), De.style.setProperty("opacity", "0.6"), je(Te, Ie(Bt, {
          get when() {
            return a().length > 5;
          },
          get children() {
            var Me = iVE(),
              Fe = Me.firstChild,
              we = Fe.nextSibling,
              $e = we.nextSibling;
            return Me.addEventListener("click", () => {
              t.analyticsService.trackEvent("editor.landing_screen_empty.view_all_clicked", {
                recentProjectCount: a().length
              }), t.commandService.executeCommand(FKs.ID);
            }), Me.style.setProperty("cursor", "pointer"), Me.style.setProperty("opacity", "0.6"), je(Me, () => a().length, we), Me;
          }
        }), null), Re.style.setProperty("display", "flex"), Re.style.setProperty("flex-direction", "column"), Re.style.setProperty("gap", "0.15rem"), je(Re, Ie(Nu, {
          get each() {
            return a().slice(0, 5);
          },
          children: (Me, Fe) => {
            let we, $e, Le;
            zqe(Me) ? (Le = Me.folderUri, $e = {
              folderUri: Me.folderUri
            }, we = Me.label || t.labelService.getWorkspaceLabel(Me.folderUri, {
              verbose: 2
            })) : (we = Me.label || t.labelService.getWorkspaceLabel(Me.workspace, {
              verbose: 2
            }), Le = Me.workspace.configPath, $e = {
              workspaceUri: Me.workspace.configPath
            });
            const {
              name: qe,
              parentPath: Ue
            } = eJp(we);
            return (() => {
              var Pe = mVE(),
                Oe = Pe.firstChild,
                Je = Oe.nextSibling,
                it = Je.firstChild;
              return Pe.addEventListener("mouseleave", () => n()), Pe.addEventListener("mouseenter", rt => e({
                target: rt.currentTarget,
                content: we,
                appearance: {
                  compact: !0,
                  showPointer: !0
                },
                position: {
                  hoverPosition: $u.BELOW
                }
              })), Pe.addEventListener("contextmenu", rt => {
                rt.preventDefault(), rt.stopPropagation(), n(), t.contextMenuService.showContextMenu({
                  getAnchor: () => ({
                    x: rt.clientX,
                    y: rt.clientY
                  }),
                  getActions: () => [Cf({
                    id: "editor.landing_screen_empty.remove_recent_project",
                    label: D(3781, null),
                    run: async () => {
                      await t.workspacesService.removeRecentlyOpened([Le]), l(Ke => Ke.filter(nt => zqe(nt) ? nt.folderUri.toString() !== Le.toString() : nt.workspace.configPath.toString() !== Le.toString()));
                    }
                  })]
                });
              }), Pe.addEventListener("click", rt => {
                const Ke = vr ? rt.metaKey : rt.ctrlKey;
                t.analyticsService.trackEvent("editor.landing_screen_empty.recent_project_clicked", {
                  index: Fe(),
                  forceNewWindow: Ke
                }), t.hostService.openWindow([$e], {
                  forceNewWindow: Ke,
                  remoteAuthority: Me.remoteAuthority || null
                }), rt.preventDefault(), rt.stopPropagation();
              }), Pe.style.setProperty("display", "flex"), Pe.style.setProperty("outline", "none"), Pe.style.setProperty("align-items", "center"), Pe.style.setProperty("padding", "0.2rem 0.4rem"), Pe.style.setProperty("border-radius", "0.25rem"), Pe.style.setProperty("cursor", "pointer"), Pe.style.setProperty("justify-content", "center"), Pe.style.setProperty("min-width", "0"), Pe.style.setProperty("line-height", "1.2"), Oe.style.setProperty("flex-grow", "1"), Oe.style.setProperty("flex-shrink", "1"), Oe.style.setProperty("min-width", "0"), Oe.style.setProperty("font-size", "0.75rem"), Oe.style.setProperty("color", "var(--vscode-foreground)"), Oe.style.setProperty("opacity", "0.8"), Oe.style.setProperty("white-space", "nowrap"), Oe.style.setProperty("overflow", "hidden"), Oe.style.setProperty("text-overflow", "ellipsis"), je(Oe, qe), Je.style.setProperty("font-size", "0.65rem"), Je.style.setProperty("color", "var(--vscode-foreground)"), Je.style.setProperty("opacity", "0.6"), Je.style.setProperty("margin-left", "12px"), Je.style.setProperty("flex-shrink", "0"), Je.style.setProperty("direction", "rtl"), Je.style.setProperty("white-space", "nowrap"), Je.style.setProperty("overflow", "hidden"), Je.style.setProperty("text-overflow", "ellipsis"), Je.style.setProperty("max-width", "50%"), it.style.setProperty("direction", "ltr"), it.style.setProperty("unicode-bidi", "embed"), je(it, Ue), Pe;
            })();
          }
        })), ye;
      }
    }), null), je(be, Ie(Bt, {
      get when() {
        return !se();
      },
      get children() {
        var ye = sVE(),
          Te = ye.firstChild,
          Ce = Te.nextSibling;
        return ye.addEventListener("click", () => {
          se() || t.commandService.executeCommand(ime, {
            agentsWindowOpenSource: "ide_empty_editor_parallel_agents_button"
          });
        }), ye.style.setProperty("position", "absolute"), ye.style.setProperty("bottom", "32px"), ye.style.setProperty("display", "flex"), ye.style.setProperty("align-items", "center"), ye.style.setProperty("gap", "4px"), ye.style.setProperty("cursor", "pointer"), ye.style.setProperty("border-radius", "999px"), ye.style.setProperty("padding", "6px 16px"), ye.style.setProperty("font-size", "12px"), ye.style.setProperty("color", "var(--vscode-foreground)"), Wn(De => {
          var Re = p()["background-color"],
            Me = p().border,
            Fe = {
              "--cursor-icon-content": `"${Ewb}"`,
              "font-size": "12px"
            };
          return Re !== De.e && ((De.e = Re) != null ? ye.style.setProperty("background-color", Re) : ye.style.removeProperty("background-color")), Me !== De.t && ((De.t = Me) != null ? ye.style.setProperty("border", Me) : ye.style.removeProperty("border")), De.a = Ka(Ce, Fe, De.a), De;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), ye;
      }
    }), null), Wn(() => So(Ee, "src", fe())), be;
  })();
}
var Zjc = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    super(), this.group = e, this.lifecycleService = n, this.keybindingService = i, this.contextService = r, this.contextKeyService = s, this.configurationService = o, this.commandService = a, this.remoteAgentService = l, this.instantiationService = c, this.editorGroupsService = u, this.isInEmbeddedAuxBarEditor = !!t.closest(".embedded-aux-bar-editor"), this.mainDiv = wv(".editorCursorMainDiv").root, this.mainDiv.style.height = "100%", gr(t, this.mainDiv), this._register(gVE(this.mainDiv, this.instantiationService)), this.workbenchState = r.getWorkbenchState(), this.registerListeners(), this.render();
  }
  registerListeners() {
    this._register(this.lifecycleService.onDidShutdown(() => this.dispose())), this._register(this.contextService.onDidChangeWorkbenchState(t => {
      this.workbenchState !== t && (this.workbenchState = t, this.render());
    })), this._register(this.group.onDidModelChange(() => {
      this.render();
    })), this._register(this.editorGroupsService.onDidChangeActiveGroup(t => {
      this.render();
    }));
  }
  render() {
    const t = this.workbenchState !== 1,
      e = !this.group.isEmpty;
    if (this.isInEmbeddedAuxBarEditor) {
      this.mainDiv.style.display = "none";
      return;
    }
    !t && !e ? this.mainDiv.style.display = "block" : this.mainDiv.style.display = "none";
  }
  dispose() {
    super.dispose();
  }
};
Zjc = Ae([F(2, Cp), F(3, Nl), F(4, kr), F(5, Dr), F(6, fi), F(7, sr), F(8, Fh), F(9, _n), F(10, wa)], Zjc), E(), qn(), qn(), P8t(), ho(), Ve(), Ri(), Rr(), Lt(), ds(), yX(), ur(), Vi(), fs(), nu(), er(), pM(), Ip(), wr(), HD(), ug(), Bg(), fU(), bn("editorWatermark.foreground", {
  dark: lu(bD, .6),
  light: lu(bD, .68),
  hcDark: bD,
  hcLight: bD
}, D(3684, null));
var Iwb = {
    text: D(3685, null),
    id: "workbench.action.quickOpen"
  },
  xwb = {
    text: D(3686, null),
    id: "composer.openBrowserTab"
  },
  Awb = {
    text: D(3687, null),
    id: Q2e
  },
  Jjc = {
    text: D(3688, null),
    id: "workbench.action.togglePanel"
  },
  Rwb = {
    text: D(3689, null),
    id: "workbench.action.togglePanel"
  },
  Pwb = {
    text: D(3690, null),
    id: "workbench.view.explorer"
  },
  Mwb = {
    text: D(3691, null),
    id: "workbench.action.addRootFolder"
  },
  Dwb = {
    text: D(3692, null),
    id: "workbench.action.addRootFolder"
  },
  Nwb = {
    text: D(3693, null),
    id: "workbench.action.maximizeChatSize"
  },
  bVE = xm([Awb, Jjc, Pwb, Iwb, xwb]),
  yVE = [],
  Lwb = [Awb, Jjc, Rwb, Pwb, Iwb, xwb, Nwb],
  Owb = [],
  NUn = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this.keybindingService = e, this.contextService = n, this.contextKeyService = i, this.configurationService = r, this.storageService = s, this.fileService = o, this.workspacesService = a, this.commandService = l, this.workbenchCommandRegistry = c, this.transientDisposables = this._register(new Pt()), this.keybindingLabels = this._register(new Pt()), this.enabled = !1, this.renderGeneration = 0, this.isInEmbeddedAuxBarEditor = !!t.closest(".embedded-aux-bar-editor"), this.cachedWhen = this.storageService.getObject(NUn.CACHED_WHEN, 0, Object.create(null)), this.workbenchState = this.contextService.getWorkbenchState(), this.watermark = gr(t, wi(".editor-group-watermark")), this.registerListeners(), this.render();
    }
    renderLegacyUI(t, e) {
      this.watermark.classList.remove("new-watermark-ui"), gr(this.watermark, wi(".letterpress"));
      const n = gr(this.watermark, wi(".shortcuts")),
        i = [...t, ...e];
      let r = n.querySelector(".watermark-box");
      r || (r = gr(n, wi(".watermark-box")));
      const s = this.transientDisposables.add(new Pt()),
        o = () => {
          if (this._store.isDisposed) return;
          ay(r), this.keybindingLabels.clear(), s.clear();
          const a = FIt.getValue(this.contextKeyService) ?? !1,
            l = tAl.getValue(this.contextKeyService) ?? !1;
          for (const c of i) {
            if (c.id === "workbench.view.explorer" && l || c.id === "workbench.action.togglePanel" && (a && c === Jjc || !a && c === Rwb)) continue;
            const u = c.suppressKeybindingLabel ? void 0 : this.keybindingService.lookupKeybinding(c.id);
            if (!c.suppressKeybindingLabel && !u) continue;
            const d = gr(r, wi("dl.watermark-item")),
              h = gr(d, wi("dt"));
            h.textContent = c.text;
            const p = gr(d, wi("dd"));
            u && this.keybindingLabels.add(new eSt(p, Hf, {
              renderUnboundKeybindings: !0,
              ...Hci
            })).set(u), d.style.cursor = "pointer", s.add(si(d, Mr.CLICK, () => {
              this.commandService.executeCommand(c.id).catch(f => {
                console.error(`Failed to execute command ${c.id}:`, f);
              });
            }));
          }
        };
      o(), this.transientDisposables.add(this.keybindingService.onDidUpdateKeybindings(o));
    }
    filterEntries(t, e) {
      const n = t.filter(i => {
        const r = ih ? i.when?.web : i.when?.native;
        return r ? this.cachedWhen[i.id] !== void 0 ? this.cachedWhen[i.id] : this.contextKeyService.contextMatchesRules(r) : !0;
      }).filter(i => !!this.workbenchCommandRegistry.getCommand(i.id)).filter(i => !!this.keybindingService.lookupKeybinding(i.id));
      return e && FPo(n), n;
    }
    async getSingleFolderWorkspaceEntry() {
      if (this.workbenchState !== 2 && this.workbenchState !== 3) return;
      const t = this.contextService.getWorkspace().folders;
      if (t.length === 1) {
        try {
          const e = await this.fileService.resolve(js(t[0].uri, ".git"));
          if (e.isDirectory || e.isFile) return this.workbenchState === 3 ? {
            ...Dwb,
            suppressKeybindingLabel: !0
          } : Dwb;
        } catch {}
        return this.workbenchState === 3 ? {
          ...Mwb,
          suppressKeybindingLabel: !0
        } : Mwb;
      }
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(t => {
        t.affectsConfiguration("workbench.tips.enabled") && this.enabled !== this.configurationService.getValue("workbench.tips.enabled") && this.render();
      })), this._register(this.contextService.onDidChangeWorkbenchState(t => {
        this.workbenchState !== t && (this.workbenchState = t, this.render());
      })), this._register(this.storageService.onWillSaveState(t => {
        if (t.reason === uve.SHUTDOWN) {
          const e = [...bVE, ...yVE, ...Lwb, ...Owb];
          for (const n of e) {
            const i = ih ? n.when?.web : n.when?.native;
            i && (this.cachedWhen[n.id] = this.contextKeyService.contextMatchesRules(i));
          }
          this.storageService.store(NUn.CACHED_WHEN, JSON.stringify(this.cachedWhen), 0, 1);
        }
      })), this._register(this.workspacesService.onDidChangeRecentlyOpened(() => {
        this.render();
      })), this._register(this.contextService.onDidChangeWorkspaceFolders(() => {
        this.render();
      })), this._register(this.storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", this._register(new Pt()))(() => {
        delete this.cachedWhen[Nwb.id], this.render();
      }));
    }
    async render() {
      const t = ++this.renderGeneration;
      if (this.enabled = this.configurationService.getValue("workbench.tips.enabled"), !this.enabled) {
        this.transientDisposables.clear(), ay(this.watermark), this.keybindingLabels.clear(), this.renderedKey = void 0;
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
      const e = await this.getSingleFolderWorkspaceEntry();
      if (this._store.isDisposed || t !== this.renderGeneration) return;
      const n = this.filterEntries(Lwb, !1),
        i = e ? [...n, e] : n,
        r = this.filterEntries(Owb, !0).slice(0, Math.max(0, 5 - i.length)),
        s = JSON.stringify([FIt.getValue(this.contextKeyService) ?? !1, tAl.getValue(this.contextKeyService) ?? !1, [...i, ...r].map(o => {
          const a = this.keybindingService.lookupKeybinding(o.id);
          return [o.id, o.text, !!o.suppressKeybindingLabel, a?.getLabel(), a?.getAriaLabel()];
        })]);
      s !== this.renderedKey && (this.renderedKey = s, this.transientDisposables.clear(), ay(this.watermark), this.watermark.style.display = "", this.renderLegacyUI(i, r));
    }
  };
NUn.CACHED_WHEN = "editorGroupWatermark.whenConditions", NUn = Ae([F(1, Nl), F(2, kr), F(3, Dr), F(4, fi), F(5, yi), F(6, Vr), F(7, sN), F(8, sr), F(9, yV)], NUn), bn("editorWatermark.foreground", {
  dark: lu(bD, .6),
  light: lu(bD, .68),
  hcDark: bD,
  hcLight: bD
}, D(3694, null)), BJ(), E(), qn(), nT(), bi(), qt(), Ve(), rb(), Eo(), Lt(), _d(), dB(), kt(), Xi(), sb(), To(), qx(), cd(), bd(), Iv(), c9e();