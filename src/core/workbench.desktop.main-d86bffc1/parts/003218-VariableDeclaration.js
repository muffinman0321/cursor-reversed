var brw = async (e, t) => {
    const n = "VS Code",
      i = await e.openDialog({
        title: `Import settings from ${n}`,
        message: `Settings, extensions, and other profile preferences will be replaced with current settings from ${n}`,
        primaryButton: {
          label: "Import",
          id: "import"
        },
        extraButtons: [{
          label: "Import without extensions",
          id: "import-without-extensions"
        }],
        cancelButton: {
          label: "Cancel",
          id: "cancel"
        },
        dialogParentClass: "!z-[2560]",
        dialogIcon: Oe.import,
        dialogIconClass: "!text-foreground !opacity-50"
      });
    return i === "import" || i === "import-without-extensions" ? (await t.executeCommand(I_n, !1, i === "import-without-extensions"), !0) : !1;
  },
  yrw = Et('<div class="flex gap-2 items-center z-[2551] absolute top-0 h-[35px]">'),
  Srw = Et('<div><div class=onboarding-v2-overlay><div class="flex h-full w-full items-center justify-center transition-all duration-150 ease bg-[var(--vscode-editor-background)]"></div><div class="z-[2550] fixed top-0 h-[35px] w-full left-0 right-0">'),
  krw = Et('<div class="flex items-center justify-center"><div class="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-editor-foreground">'),
  wrw = Et("<span>Loading..."),
  mGm = ["welcome", "marketplace", "data-sharing"],
  y5a = (e, t, n) => {
    if (e === "welcome" && t) return !1;
    if (e === "data-sharing") {
      if (n === "off" || n === "on_logged_in" && !t) return !1;
      if (n === "on" || n === void 0) return !0;
    }
    return !0;
  },
  Crw = e => (() => {
    var t = yrw();
    return t.style.setProperty("-webkit-app-region", "no-drag"), Fe(t, _e(bv, {
      get onClick() {
        return e.onNavigateBack;
      },
      get codicon() {
        return Oe.arrowUpTwo;
      },
      get disabled() {
        return !e.canNavigateBack;
      },
      get style() {
        return {
          transform: "rotate(-90deg)",
          opacity: e.canNavigateBack ? void 0 : "0.2"
        };
      }
    }), null), Fe(t, _e(bv, {
      get onClick() {
        return e.onNavigateForward;
      },
      get codicon() {
        return Oe.arrowUpTwo;
      },
      get disabled() {
        return !e.canNavigateForward;
      },
      get style() {
        return {
          transform: "rotate(90deg)",
          opacity: e.canNavigateForward ? void 0 : "0.2"
        };
      }
    }), null), Dn(n => (n = Di && !e.isFullScreen ? Qzp : "16px") != null ? t.style.setProperty("left", n) : t.style.removeProperty("left")), t;
  })(),
  Trw = e => {
    const t = xr(),
      [n, i] = wTe(!1),
      [r, s] = wTe(!0),
      [o, a] = wTe(!1),
      [c, l] = wTe(t.cursorAuthenticationService.isAuthenticated()),
      [u] = wTe(Date.now()),
      [h, p] = wTe(0);
    let g = !1;
    const f = m8n("privacy_mode_acknowledgement_onboarding", "mode");
    il(() => {
      _rw(t);
    });
    const [v, b] = wTe(!1),
      [y, w] = wTe("legacy"),
      {
        currentPage: E,
        navigateForward: x,
        navigateBack: A,
        canNavigateForward: M,
        canNavigateBack: D,
        isLastPage: L,
        cleanup: O
      } = wiw({
        pages: () => mGm,
        isPageValid: q => {
          const z = f();
          return y5a(q, c(), z);
        }
      }),
      F = () => {
        const q = E();
        A();
        const z = E();
        q !== z && t.analyticsService?.trackEvent("onboarding.navigation.back_clicked", {
          from_step: q,
          to_step: z
        });
      },
      H = () => {
        x();
      };
    sn(() => {
      e.getShouldUseNewDataPrivacyOnboarding().then(q => {
        w(q), b(!0);
      }).catch(() => {
        b(!0);
      });
    }), sn(() => {
      oGm(t.fileService, e.nativeWorkbenchEnvironmentService).then(q => {
        const z = o();
        s(q), z || t.analyticsService?.trackEvent("onboarding.started", {
          has_vscode: q,
          is_authenticated: c()
        }), a(!0);
      });
    });
    const B = async () => {
      g = !0;
      const q = Date.now() - u();
      t.analyticsService?.trackEvent("onboarding.completed", {
        duration_ms: q,
        steps_completed: h()
      }), await e.aboutToDispose(), i(!0), setTimeout(() => {
        e.doDispose();
      }, _5a);
    };
    sn(() => {
      if (g) return;
      const q = E(),
        z = f(),
        Y = c();
      if (!y5a(q, Y, z)) {
        if (!mGm.some(K => y5a(K, Y, z))) {
          B();
          return;
        }
        x();
      }
    });
    const G = () => {
        if (p(q => q + 1), L()) {
          B();
          return;
        }
        H();
      },
      j = kiw();
    return Rn(() => {
      if (!g) {
        const q = Date.now() - u();
        t.analyticsService?.trackEvent("onboarding.aborted", {
          last_step: E(),
          duration_ms: q
        });
      }
      O();
    }), (() => {
      var q = Srw(),
        z = q.firstChild,
        Y = z.firstChild,
        Z = Y.nextSibling;
      return `${_5a}ms` != null ? q.style.setProperty("transition-duration", `${_5a}ms`) : q.style.removeProperty("transition-duration"), q.style.setProperty("transition-timing-function", "ease-out"), Fe(Y, _e(Dt, {
        get when() {
          return o();
        },
        get fallback() {
          return krw();
        },
        get children() {
          return _e(XT, {
            get children() {
              return [_e(Gd, {
                get when() {
                  return E() === "welcome";
                },
                get children() {
                  return _e(vrw, {
                    setIsLoggedIn: X => l(X),
                    onContinue: () => {
                      E() === "welcome" && G();
                    },
                    get hasVscode() {
                      return r();
                    }
                  });
                }
              }), _e(Gd, {
                get when() {
                  return E() === "marketplace";
                },
                get children() {
                  return _e(drw, {
                    onContinue: G,
                    get isLastScreen() {
                      return L();
                    },
                    showLink: !0
                  });
                }
              }), _e(Gd, {
                get when() {
                  return E() === "data-sharing";
                },
                get children() {
                  return _e(Dt, {
                    get when() {
                      return v();
                    },
                    get fallback() {
                      return wrw();
                    },
                    get children() {
                      return _e(XT, {
                        get children() {
                          return [_e(Gd, {
                            get when() {
                              return y() === "new";
                            },
                            get children() {
                              return _e(dGm, {
                                onContinue: G,
                                get hasVscode() {
                                  return r();
                                }
                              });
                            }
                          }), _e(Gd, {
                            get when() {
                              return y() === "new2";
                            },
                            get children() {
                              return _e(Yiw, {
                                onContinue: G,
                                get hasVscode() {
                                  return r();
                                }
                              });
                            }
                          }), _e(Gd, {
                            when: !0,
                            get children() {
                              return _e(erw, {
                                onContinue: G,
                                get hasVscode() {
                                  return r();
                                }
                              });
                            }
                          })];
                        }
                      });
                    }
                  });
                }
              })];
            }
          });
        }
      })), Z.style.setProperty("-webkit-app-region", "drag"), Fe(Z, _e(Crw, {
        get canNavigateBack() {
          return D();
        },
        get canNavigateForward() {
          return M();
        },
        onNavigateBack: F,
        onNavigateForward: H,
        get isFullScreen() {
          return j();
        }
      })), Dn(() => Ki(q, `flex flex-col h-full w-full overflow-hidden transition-opacity ${n() ? "opacity-0" : "opacity-100"}`)), q;
    })();
  };
function Erw(e, t, n, i, r, s, o) {
  return IS(() => _e(Trw, {
    nativeWorkbenchEnvironmentService: n,
    nativeHostService: i,
    getShouldUseNewDataPrivacyOnboarding: r,
    doDispose: s,
    aboutToDispose: o
  }), e, t);
}
I();
var gGm = "dataPrivacyOnboarding",
  Irw = "cursor/glass.firstLaunchSplashShown",
  S5a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
      super(), this.layoutService = e, this._instantiationService = t, this._editorService = n, this._jsService = i, this._storageService = r, this._fileService = s, this._hostService = o, this._nativeWorkbenchEnvironmentService = a, this._reactiveStorageService = c, this._workbenchLayoutService = l, this.nativeHostService = u, this.environmentService = h, this.commandService = p, this.onboardingConfigService = g, this.cursorAuthenticationService = f, this.paneCompositePartService = v, this.contextKeyService = b, this.workspaceContextService = y, this._disposables = new We(), this._solidRenderDisposable = this._register(new on()), this._originalZoomLevel = 0, this._wasFullScreen = !1, this._jsService.activate(), this._onboardingShowingContextKey = this.contextKeyService.createKey(pqt, !1);
    }
    setOnboardingShowing(e) {
      this._onboardingShowingContextKey?.set(e);
    }
    maybeOnboard() {
      if (!(this._solidRenderDisposable.value || this._nativeWorkbenchEnvironmentService.isGlass || this.environmentService.skipOnboarding || this._storageService.get(a9e, -1, "true") !== "true")) {
        if (this.glassWelcomeSplashShown()) {
          this._storageService.store(a9e, "false", -1, 1);
          return;
        }
        this.renderPopupBar();
      }
    }
    glassWelcomeSplashShown() {
      const e = this._storageService.get(Irw, -1);
      if (e === void 0) return !1;
      try {
        return JSON.parse(e) === !0;
      } catch {
        return !1;
      }
    }
    async prepareWindowForModal(e, t) {
      if (this._solidRenderDisposable.value) return;
      this._wasFullScreen = await this.nativeHostService.isFullScreen(), this._wasFullScreen || (this._originalBounds = await this.nativeHostService.getActiveWindowPosition()), this._wasFullScreen && (await this.nativeHostService.toggleFullScreen()), this._originalZoomLevel = Yre(ua()), Gon(0, Tlt.ACTIVE_WINDOW);
      const n = await this.nativeHostService.getCursorScreenPoint();
      if (n && n.display) {
        const i = n.display,
          r = Math.floor(i.x + (i.width - e) / 2),
          s = Math.floor(i.y + (i.height - t) / 2);
        await this.nativeHostService.positionWindow({
          x: r,
          y: s,
          width: e,
          height: t
        });
      } else await this.nativeHostService.positionWindow({
        x: 0,
        y: 0,
        width: e,
        height: t
      });
    }
    async restoreWindowState(e, t) {
      if (Gon(this._originalZoomLevel, Tlt.ACTIVE_WINDOW), this._wasFullScreen) await this.nativeHostService.toggleFullScreen();else {
        const n = await this.nativeHostService.getCursorScreenPoint();
        if (n && n.display) {
          const i = n.display;
          if (this._originalBounds) {
            const r = Math.min(this._originalBounds.width, i.width - eDr),
              s = Math.min(this._originalBounds.height, i.height - eDr);
            await this.nativeHostService.positionWindow({
              x: this._originalBounds.x,
              y: this._originalBounds.y,
              width: r,
              height: s
            });
          } else if (e && t) {
            const r = Math.min(e, i.width - eDr),
              s = Math.min(t, i.height - eDr),
              o = Math.floor(i.x + (i.width - r) / 2),
              a = Math.floor(i.y + (i.height - s) / 2);
            await this.nativeHostService.positionWindow({
              x: o,
              y: a,
              width: r,
              height: s
            });
          }
        }
      }
    }
    renderPopupBar() {
      this._solidRenderDisposable.value || (this.setOnboardingShowing(!0), this.prepareWindowForModal(_iw, biw).then(() => {
        this._workbenchLayoutService.isVisible("workbench.parts.sidebar") && this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.sidebar");
        const e = document.createElement("style");
        e.id = "hide-sidebar-during-onboarding", e.textContent = `
				.part.sidebar {
					display: none !important;
				}
				.monaco-workbench .part.sidebar {
					display: none !important;
				}
			`, ua().document.head.appendChild(e), this._reactiveStorageService.setApplicationUserPersistentStorage("newUserData", "toolUsageCount", "plainChat", 0), this._reactiveStorageService.setApplicationUserPersistentStorage("newUserData", "toolUsageCount", "contextChat", 0), this._reactiveStorageService.setApplicationUserPersistentStorage("newUserData", "toolUsageCount", "intentChat", 0), this._reactiveStorageService.setApplicationUserPersistentStorage("haveNotImportedFromVSC", !0), this.commandService.executeCommand(vSi, 10 * 6e4);
        const t = async () => {
          const i = async () => {
              try {
                await this.onboardingConfigService.maybeRefreshConfigUnauthenticated(gGm);
                const s = this.onboardingConfigService.getCachedConfig(gGm);
                return s === 2 ? "new" : s === 3 ? "new2" : "legacy";
              } catch {
                return "legacy";
              }
            },
            r = this._storageService.get(Cis, -1);
          if (r === void 0 || !["legacy", "new", "new2"].includes(r)) {
            const s = await i();
            return this._storageService.store(Cis, s, -1, 1), this._reactiveStorageService.setApplicationUserPersistentStorage("onboardingDataPrivacyVersion", s), s;
          }
          return r;
        };
        let n = this.layoutService.mainContainer;
        this._solidRenderDisposable.value = Erw(n, this._instantiationService, this._nativeWorkbenchEnvironmentService, this.nativeHostService, t, () => {
          this._storageService.store(a9e, "false", -1, 1), $qk(this._storageService);
          const i = Rh(this._storageService, "isPostOnboardingFirstLanding");
          i.set(!0, void 0), i.dispose(), this._storageService.store(f_n, "true", -1, 1), this.commandService.executeCommand(vSi, 3e4);
        }, async () => {
          await this.restoreWindowState(yiw, Siw), this._solidRenderDisposable.clear(), this.setOnboardingShowing(!1), ua().document.getElementById("hide-sidebar-during-onboarding")?.remove(), await this._workbenchLayoutService.setUnifiedMaximizeState(!1), this._workbenchLayoutService.setPartHidden(!1, "workbench.parts.editor", rn), this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.panel"), this.paneCompositePartService.openPaneComposite(lj, 0, !1), this.workspaceContextService.getWorkbenchState() !== 1 ? this._workbenchLayoutService.setPartHidden(!1, "workbench.parts.sidebar") : this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.sidebar"), this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar");
        });
      }).catch(() => {
        this.setOnboardingShowing(!1);
      }));
    }
    dispose() {
      super.dispose(), this._disposables.dispose(), this._solidRenderDisposable.clear(), this.setOnboardingShowing(!1);
    }
  };
S5a = re([C(0, kC), C(1, wt), C(2, hn), C(3, hwm), C(4, _n), C(5, Mi), C(6, ec), C(7, yv), C(8, Co), C(9, Vc), C(10, yd), C(11, nr), C(12, Wn), C(13, fym), C(14, Xs), C(15, UC), C(16, Tn), C(17, ei)], S5a), un(S_a, S5a, 1), I(), ms(), pr(), we(), di(), Vn(), wi(), ut(), $i(), ap(), tr(), Na(), qn(), ea(), ao(), ro(), xo(), Wi(), WR();
var Nti = class {
  constructor(e) {
    this.onboardingService = e, e.maybeOnboard();
  }
};
Nti.ID = "workbench.contrib.onboarding.onStart.cursor", Nti = re([C(0, S_a)], Nti);
var xrw = 10 * 6e4,
  aan = "onboarding.importFromVSCodeToastEligibleAt";
ls(Nti.ID, Nti, ds.BlockRestore);
var k5a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
    super(), this.workspaceContextService = e, this.storageService = t, this.commandService = n, this.editorService = i, this.telemetryService = r, this.notificationService = s, this.reactiveStorageService = o, this.reactiveContextKeyService = a, this.keybindingService = c, this.extensionsWorkbenchService = l, this.fileService = u, this.nativeWorkbenchEnvironmentService = h, this.prettyDialogService = p, this.nativeWorkbenchEnvironmentService.isGlass || this.schedulePostOnboardingVSCodeImportToast(), this.reactiveContextKeyService.bindInitialKeys(), this.workspaceContextService.getWorkspace().folders.length > 0 && this.telemetryService.publicLogCapture("did.newfolder.nontutor");
    let g = 0;
    this._register(this.editorService.onDidActiveEditorChange(() => {
      const x = Date.now();
      x - g > 720 * 60 * 1e3 && (this.telemetryService.publicLogCapture("did.editor.changed"), g = x);
    }));
    const f = () => {
        this.reactiveStorageService.setApplicationUserPersistentStorage("cmdLineHookState", {
          ignored: !0
        });
      },
      v = this.reactiveStorageService.applicationUserPersistentStorage.cmdLineHookState,
      b = v.remindLaterDate ? new Date(parseInt(v.remindLaterDate)) : void 0,
      y = b ? Date.now() - b.getTime() > 7200 * 60 * 1e3 : !0,
      w = "workbench.action.showCommands",
      E = this.keybindingService.lookupKeybinding(w)?.getLabel();
    !this.nativeWorkbenchEnvironmentService.isGlass && !v.ignored && v.timesShown < 2 && (Ho || Di) && y && setTimeout(() => {
      this.reactiveStorageService.setApplicationUserPersistentStorage("cmdLineHookState", {
        timesShown: v.timesShown + 1
      }), this.reactiveStorageService.setApplicationUserPersistentStorage("cmdLineHookState", "remindLaterDate", Date.now().toString()), this.notificationService.prompt(_i.Info, "Want to launch Cursor from the command line? You can add the `code` or `cursor` commands" + (E !== void 0 ? ` now, or later with [${E}](command:${w}) and typing 'install code command'.` : "."), [{
        label: "Install 'code'",
        run: () => {
          f(), this.telemetryService.publicLogCapture("submitted.notification.code_command"), this.commandService.executeCommand("workbench.action.replaceCommandLine");
        }
      }, {
        label: "Install 'cursor'",
        run: () => {
          f(), this.telemetryService.publicLogCapture("submitted.notification.cursor_command"), this.commandService.executeCommand("workbench.action.installCommandLine");
        }
      }, {
        label: "Never show again",
        run: () => {
          this.telemetryService.publicLogCapture("submitted.notification.ignore_code_cursor_commands"), f();
        }
      }], {
        sticky: !0
      });
    }, 3e5);
  }
  schedulePostOnboardingVSCodeImportToast() {
    if (this.nativeWorkbenchEnvironmentService.isGlass) return;
    if (!(this.reactiveStorageService.applicationUserPersistentStorage.haveNotImportedFromVSC === !0)) {
      this.storageService.remove(aan, -1);
      return;
    }
    let t = this.storageService.getNumber(aan, -1);
    this.storageService.get(a9e, -1, "true") === "true" && t === void 0 && (t = Date.now() + xrw, this.storageService.store(aan, t, -1, 0)), t !== void 0 && rn.setTimeout(() => {
      this.maybeShowPostOnboardingVSCodeImportToast();
    }, Math.max(t - Date.now(), 0));
  }
  async maybeShowPostOnboardingVSCodeImportToast() {
    if (this.nativeWorkbenchEnvironmentService.isGlass) return;
    if (this.reactiveStorageService.applicationUserPersistentStorage.haveNotImportedFromVSC !== !0) {
      this.storageService.remove(aan, -1);
      return;
    }
    const e = this.storageService.getNumber(aan, -1);
    e === void 0 || Date.now() < e || !(await oGm(this.fileService, this.nativeWorkbenchEnvironmentService)) || (this.storageService.remove(aan, -1), this.notificationService.prompt(_i.Info, k(8382, null), [{
      label: k(8383, null),
      run: () => {
        brw(this.prettyDialogService, this.commandService);
      }
    }], {
      sticky: !0
    }));
  }
};
k5a = re([C(0, ei), C(1, _n), C(2, Wn), C(3, hn), C(4, jh), C(5, pi), C(6, Co), C(7, UWi), C(8, Yr), C(9, mh), C(10, Mi), C(11, yv), C(12, m0)], k5a), yn.as(Mu.Workbench).registerWorkbenchContribution(k5a, 3), I(), we(), Sn(), Xn(), Vn(), yC(), w4(), ms(), I();
var fGm = "cursor.defaultColorScheme.migrationRan",
  tDr = "cursor.defaultColorScheme.pendingSeed",
  vGm = "cursor.themeUnification.migrationRan",
  nDr = "cursor.themeUnification.pendingDecision",
  _Gm = "cursor.themeUnification.preferredSlotHealRan",
  w5a = "cursor.themeSync.enabled";
I(), w4();
function Arw(e) {
  if (e.glassDetectColorScheme === void 0 && e.glassSettingsId === void 0) return !1;
  const t = e.ideColorThemePolarity === "light" ? q2.COLOR_THEME_LIGHT : q2.COLOR_THEME_DARK;
  return !(e.glassDetectColorScheme === !1 && e.glassSettingsId === t);
}
function iDr(e) {
  return e.idePreferredLightPolarity === "dark" || e.idePreferredDarkPolarity === "light";
}
function Rrw(e) {
  return e.glassDetectColorScheme !== e.ideAutoDetectEffectiveValue ? !1 : e.glassDetectColorScheme === !0 ? !iDr(e) : e.glassSettingsIdPolarity !== null && e.ideColorThemePolarity !== null && e.glassSettingsIdPolarity === e.ideColorThemePolarity;
}
function Mrw(e) {
  return e.kind === "adopt-system" ? "adopt-system" : e.polarity === "dark" ? "adopt-pinned-dark" : "adopt-pinned-light";
}
function Drw(e) {
  return e === "adopt-system" || e === "adopt-pinned-light" || e === "adopt-pinned-dark" ? e : null;
}
function Prw(e) {
  if (e.ideAutoDetectPolicyValue !== void 0) return {
    kind: "no-op",
    reason: "policy-managed",
    markRan: !1
  };
  if (e.isNewApplicationStorage || e.newInstallSeedPending) return {
    kind: "no-op",
    reason: "new-install",
    markRan: !1
  };
  if (e.ideAutoDetectHasExplicitGlobalValue || e.ideColorThemeIsPinned) {
    const t = e.ideAutoDetectHasExplicitGlobalValue ? "ide-explicit-mode" : "ide-pinned-theme";
    return !Arw(e) || Rrw(e) ? {
      kind: "no-op",
      reason: t,
      markRan: !0
    } : {
      kind: "preserve-divergence",
      reason: "glass-ide-settings-disagree"
    };
  }
  return e.glassDetectColorScheme === !0 ? iDr(e) ? {
    kind: "preserve-divergence",
    reason: "glass-ide-settings-disagree"
  } : {
    kind: "adopt-system",
    reason: "glass-followed-system"
  } : e.glassDetectColorScheme === !1 && e.glassSettingsId !== void 0 && e.glassSettingsId !== q2.COLOR_THEME_DARK && e.glassSettingsIdPolarity !== null ? {
    kind: "adopt-pinned",
    reason: "glass-pinned-theme",
    polarity: e.glassSettingsIdPolarity
  } : e.hasUsedGlass ? iDr(e) ? {
    kind: "preserve-divergence",
    reason: "glass-ide-settings-disagree"
  } : {
    kind: "adopt-system",
    reason: "glass-user-default"
  } : {
    kind: "no-op",
    reason: "ide-only-install",
    markRan: !0
  };
}
var can = "window.autoDetectColorScheme",
  C5a = "workbench.colorTheme",
  Lrw = "cursor/glass.firstLaunchSplashShown",
  bGm = "glass.theme.detectColorScheme",
  Nrw = "glass.theme.settingsId",
  Orw = "glass.theme.customThemesV1",
  yGm = "cursor-custom-theme:",
  Frw = "Cursor Light Colorblind",
  Brw = "Cursor Dark Colorblind",
  Urw = "Cursor Dark High Contrast",
  $rw = "Cursor Light High Contrast";
function rDr(e) {
  return e.applicationValue !== void 0 || e.userValue !== void 0 || e.userLocalValue !== void 0 || e.userRemoteValue !== void 0;
}
function lan(e) {
  return e.userRemoteValue ?? e.userLocalValue ?? e.userValue ?? e.applicationValue;
}
var Oti = class extends Ee {
  constructor(e, t, n) {
    if (super(), this.configurationService = e, this.storageService = t, this.logService = n, this.storageService.getBoolean(fGm, -1, !1)) return;
    const i = this.configurationService.inspect(can),
      r = i.applicationValue !== void 0 || i.userValue !== void 0 || i.userLocalValue !== void 0 || i.userRemoteValue !== void 0;
    if (i.policyValue !== void 0) return;
    if (r) {
      this.markMigrationRan();
      return;
    }
    const s = this.storageService.getBoolean(tDr, -1, !1);
    if (!this.storageService.isNew(-1) && !s) return;
    const o = this.configurationService.inspect("workbench.colorTheme");
    if (o.applicationValue !== void 0 || o.userValue !== void 0 || o.userLocalValue !== void 0 || o.userRemoteValue !== void 0) {
      this.clearPendingSeed();
      return;
    }
    this.storageService.store(tDr, !0, -1, 1), this.configurationService.updateValue(can, !0, 2).then(() => {
      this.clearPendingSeed(), this.markMigrationRan();
    }).catch(c => {
      this.logService.warn(`[CursorDefaultColorScheme] Failed to write ${can}=true:`, c);
    });
  }
  markMigrationRan() {
    this.storageService.store(fGm, !0, -1, 1);
  }
  clearPendingSeed() {
    this.storageService.remove(tDr, -1);
  }
};
Oti.ID = "workbench.contrib.cursor.defaultColorScheme", Oti = re([C(0, qt), C(1, _n), C(2, Gn)], Oti), ls(Oti.ID, Oti, ds.BlockStartup);
var Fti = class extends Ee {
  constructor(e, t, n) {
    if (super(), this.configurationService = e, this.storageService = t, this.logService = n, this.storageService.getBoolean(vGm, -1, !1)) {
      this.storageService.remove(nDr, -1), this.healPreferredSlotDivergence();
      return;
    }
    const i = Drw(this.storageService.get(nDr, -1));
    if (i !== null) {
      this.replayPendingDecision(i);
      return;
    }
    const r = Prw(this.gatherInputs());
    if (r.kind === "no-op") {
      r.markRan && this.markMigrationRan();
      return;
    }
    if (r.kind === "preserve-divergence") {
      this.storageService.store(w5a, !1, -1, 1), this.markMigrationRan(), this.markPreferredSlotHealRan();
      return;
    }
    const s = Mrw(r);
    this.storageService.store(nDr, s, -1, 1), this.applyDecisionWrite(s);
  }
  healPreferredSlotDivergence() {
    if (this.storageService.getBoolean(_Gm, -1, !1)) return;
    if (this.storageService.get(w5a, -1) === "false") {
      this.markPreferredSlotHealRan();
      return;
    }
    const e = this.gatherInputs();
    if (iDr(e)) {
      this.storageService.store(w5a, !1, -1, 1), this.storageService.store(bGm, e.ideAutoDetectEffectiveValue, -1, 1), this.markPreferredSlotHealRan();
      return;
    }
    const t = lan(this.configurationService.inspect(Fp.PREFERRED_LIGHT_THEME)),
      n = lan(this.configurationService.inspect(Fp.PREFERRED_DARK_THEME));
    if (t === void 0 && n === void 0) {
      this.markPreferredSlotHealRan();
      return;
    }
    t !== void 0 && e.idePreferredLightPolarity === null || n !== void 0 && e.idePreferredDarkPolarity === null || this.markPreferredSlotHealRan();
  }
  markPreferredSlotHealRan() {
    this.storageService.store(_Gm, !0, -1, 1);
  }
  replayPendingDecision(e) {
    const t = this.configurationService.inspect(can);
    if (e === "adopt-system" && t.policyValue !== void 0) return;
    const n = this.configurationService.inspect(C5a);
    if (rDr(t) || rDr(n)) {
      this.markMigrationRan();
      return;
    }
    this.applyDecisionWrite(e);
  }
  applyDecisionWrite(e) {
    const [t, n] = e === "adopt-system" ? [can, !0] : [C5a, e === "adopt-pinned-dark" ? q2.COLOR_THEME_DARK : q2.COLOR_THEME_LIGHT];
    this.configurationService.updateValue(t, n, 2).then(() => {
      this.markMigrationRan();
    }).catch(i => {
      this.logService.warn(`[CursorThemeUnification] Failed to write ${t}=${n}:`, i);
    });
  }
  gatherInputs() {
    const e = this.configurationService.inspect(can),
      t = this.configurationService.inspect(C5a),
      n = this.readGlassDetectColorScheme(),
      i = this.storageService.get(Nrw, -1);
    return {
      ideAutoDetectPolicyValue: e.policyValue,
      ideAutoDetectHasExplicitGlobalValue: rDr(e),
      ideAutoDetectEffectiveValue: lan(e) ?? Svm,
      ideColorThemeIsPinned: rDr(t),
      ideColorThemePolarity: this.resolveIdeSettingsIdPolarity(lan(t)),
      idePreferredLightPolarity: this.resolveIdeSettingsIdPolarity(lan(this.configurationService.inspect(Fp.PREFERRED_LIGHT_THEME))),
      idePreferredDarkPolarity: this.resolveIdeSettingsIdPolarity(lan(this.configurationService.inspect(Fp.PREFERRED_DARK_THEME))),
      isNewApplicationStorage: this.storageService.isNew(-1),
      newInstallSeedPending: this.storageService.getBoolean(tDr, -1, !1),
      glassDetectColorScheme: n,
      glassSettingsId: i,
      glassSettingsIdPolarity: i === void 0 ? null : this.resolveGlassPolarity(i),
      hasUsedGlass: this.storageService.getBoolean(Lrw, -1, !1) || i !== void 0 || n !== void 0
    };
  }
  resolveIdeSettingsIdPolarity(e) {
    if (e === void 0) return null;
    const t = this.resolveGlassPolarity(e);
    if (t !== null) return t;
    const n = Gat.fromStorageData(this.storageService);
    if (n !== void 0 && n.settingsId === e) switch (n.type) {
      case ef.DARK:
      case ef.HIGH_CONTRAST_DARK:
        return "dark";
      case ef.LIGHT:
      case ef.HIGH_CONTRAST_LIGHT:
        return "light";
    }
    return null;
  }
  readGlassDetectColorScheme() {
    const e = this.storageService.get(bGm, -1);
    if (e === "true") return !0;
    if (e === "false") return !1;
  }
  resolveGlassPolarity(e) {
    switch (ABo(e)) {
      case q2.COLOR_THEME_DARK:
      case Brw:
      case Urw:
        return "dark";
      case q2.COLOR_THEME_LIGHT:
      case Frw:
      case $rw:
        return "light";
    }
    if (!e.startsWith(yGm)) return null;
    const t = e.slice(yGm.length);
    try {
      const r = JSON.parse(this.storageService.get(Orw, -1) ?? "").themes?.[t]?.definition?.appearance;
      return r === "dark" || r === "light" ? r : null;
    } catch {
      return null;
    }
  }
  markMigrationRan() {
    this.storageService.remove(nDr, -1), this.storageService.store(vGm, !0, -1, 1);
  }
};
Fti.ID = "workbench.contrib.cursor.themeUnification", Fti = re([C(0, qt), C(1, _n), C(2, Gn)], Fti), ls(Fti.ID, Fti, ds.BlockStartup), I(), we(), ms(), pr(), sqt();
var sDr = class extends Ee {
  constructor(e) {
    super(), this.systemNotificationService = e, this.checkPermissions();
  }
  async checkPermissions() {
    this.systemNotificationService.isSupported() && this.systemNotificationService.hasPermission();
  }
};
sDr.ID = "workbench.contrib.systemNotification", sDr = re([C(0, P0t)], sDr), yn.as(Mu.Workbench).registerWorkbenchContribution(sDr, 3), I(), pAo(), I(), I(), I(), ti(), fm(), CQi(), sMo(), Rp(), Md(), Dq(), PG(), Nu(), qm(), J$(), $I(), QX(), Su(), N2(), e_(), Jt(), zo(), gn(), Ov(), ii(), A_(), Fo(), Lr(), xo(), Ct(), we(), ga(), qn(), Ui(), Qt(), eo(), MN(), El(), jl(), _6e(), wi(), dn(), Bg(), Wi(), Mn(), nt(), tr(), lo(), Xa(), bp(), tc(), Na(), qp(), pr(), Vn(), di(), bd(), eh(), sE(), B0(), sz(), Cw(), Bv(), ea(), wo(), H2(), fz(), $i(), ES(), ep(), Nd(), Vw(), Mp(), Ks(), Ul(), lL(), iT(), Dg(), Op(), w0t(), O0(), Y6n(), Ty(), vz(), cB(), oae(), If(), FCt(), rl(), DA(), XYt(), Tg(), X$o(), WR(), cE(), rg(), BN(), Lzh(), IBo(), qjt(), e9(), kyo(), oNe(), Il(), Sc(), hz(), Np(), em(), _qt(), I(), E1(), Il(), dH(), _1t();
var Hrw = 16;
async function Wrw(e) {
  const {
    bcId: t,
    composerId: n,
    waitForPendingWrites: i,
    getConversationState: r,
    getCachedBlob: s,
    storeBlobs: o,
    fetchBlobFromAgentKv: a,
    structuredLogService: c
  } = e;
  await i();
  const l = await r();
  if (!l) {
    c.debug("background_composer", "No checkpoint conversation state found for local conversion", {
      bcId: t,
      composerId: n
    });
    return;
  }
  const u = new Map(),
    h = vit({
      getBlobFromCache: f => s(f),
      getBlobFromRemote: async f => a(f),
      onBlobResolved: (f, v, b) => {
        if (b !== "remote") return;
        const y = {
          id: f,
          value: v
        };
        u.set(av(f), y);
      }
    }),
    g = await V7e(l, {
      getBlob: async (f, v) => h.getBlob(v)
    });
  if (await uFn(g, async f => {
    const v = av(f);
    u.has(v) || (await h.getBlob(f));
  }, {
    max: Hrw
  }), u.size === 0) {
    c.debug("background_composer", "Local conversion checkpoint blobs already cached", {
      bcId: t,
      composerId: n,
      referencedBlobCount: g.length
    });
    return;
  }
  await o(Array.from(u.values())), c.info("background_composer", "Backfilled checkpoint blobs for local conversion", {
    bcId: t,
    composerId: n,
    referencedBlobCount: g.length,
    fetchedBlobCount: u.size
  });
}