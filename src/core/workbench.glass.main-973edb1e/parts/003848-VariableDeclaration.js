var Wjx = async (t, e) => {
    const n = "VS Code",
      i = await t.openDialog({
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
        dialogIcon: yt.import,
        dialogIconClass: "!text-foreground !opacity-50"
      });
    return i === "import" || i === "import-without-extensions" ? (await e.executeCommand(C0r, !1, i === "import-without-extensions"), !0) : !1;
  },
  Gjx = Ct('<div class="flex gap-2 items-center z-[2551] absolute top-0 h-[35px]">'),
  qjx = Ct('<div><div class=onboarding-v2-overlay><div class="flex h-full w-full items-center justify-center transition-all duration-150 ease bg-[var(--vscode-editor-background)]"></div><div class="z-[2550] fixed top-0 h-[35px] w-full left-0 right-0">'),
  zjx = Ct('<div class="flex items-center justify-center"><div class="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-editor-foreground">'),
  Vjx = Ct("<span>Loading..."),
  Rry = ["welcome", "marketplace", "data-sharing"],
  Bpu = (t, e, n) => {
    if (t === "welcome" && e) return !1;
    if (t === "data-sharing") {
      if (n === "off" || n === "on_logged_in" && !e) return !1;
      if (n === "on" || n === void 0) return !0;
    }
    return !0;
  },
  Kjx = t => (() => {
    var e = Gjx();
    return e.style.setProperty("-webkit-app-region", "no-drag"), je(e, Ie(Z_, {
      get onClick() {
        return t.onNavigateBack;
      },
      get codicon() {
        return yt.arrowUpTwo;
      },
      get disabled() {
        return !t.canNavigateBack;
      },
      get style() {
        return {
          transform: "rotate(-90deg)",
          opacity: t.canNavigateBack ? void 0 : "0.2"
        };
      }
    }), null), je(e, Ie(Z_, {
      get onClick() {
        return t.onNavigateForward;
      },
      get codicon() {
        return yt.arrowUpTwo;
      },
      get disabled() {
        return !t.canNavigateForward;
      },
      get style() {
        return {
          transform: "rotate(90deg)",
          opacity: t.canNavigateForward ? void 0 : "0.2"
        };
      }
    }), null), Wn(n => (n = vr && !t.isFullScreen ? Wwb : "16px") != null ? e.style.setProperty("left", n) : e.style.removeProperty("left")), e;
  })(),
  Yjx = t => {
    const e = as(),
      [n, i] = jFe(!1),
      [r, s] = jFe(!0),
      [o, a] = jFe(!1),
      [l, c] = jFe(e.cursorAuthenticationService.isAuthenticated()),
      [u] = jFe(Date.now()),
      [d, h] = jFe(0);
    let p = !1;
    const f = AMi("privacy_mode_acknowledgement_onboarding", "mode");
    tu(() => {
      Hjx(e);
    });
    const [g, _] = jFe(!1),
      [b, y] = jFe("legacy"),
      {
        currentPage: S,
        navigateForward: k,
        navigateBack: w,
        canNavigateForward: T,
        canNavigateBack: I,
        isLastPage: A,
        cleanup: P
      } = VUx({
        pages: () => Rry,
        isPageValid: $ => {
          const H = f();
          return Bpu($, l(), H);
        }
      }),
      M = () => {
        const $ = S();
        w();
        const H = S();
        $ !== H && e.analyticsService?.trackEvent("onboarding.navigation.back_clicked", {
          from_step: $,
          to_step: H
        });
      },
      N = () => {
        k();
      };
    jn(() => {
      t.getShouldUseNewDataPrivacyOnboarding().then($ => {
        y($), _(!0);
      }).catch(() => {
        _(!0);
      });
    }), jn(() => {
      kry(e.fileService, t.nativeWorkbenchEnvironmentService).then($ => {
        const H = o();
        s($), H || e.analyticsService?.trackEvent("onboarding.started", {
          has_vscode: $,
          is_authenticated: l()
        }), a(!0);
      });
    });
    const O = async () => {
      p = !0;
      const $ = Date.now() - u();
      e.analyticsService?.trackEvent("onboarding.completed", {
        duration_ms: $,
        steps_completed: d()
      }), await t.aboutToDispose(), i(!0), setTimeout(() => {
        t.doDispose();
      }, Opu);
    };
    jn(() => {
      if (p) return;
      const $ = S(),
        H = f(),
        W = l();
      if (!Bpu($, W, H)) {
        if (!Rry.some(G => Bpu(G, W, H))) {
          O();
          return;
        }
        k();
      }
    });
    const U = () => {
        if (h($ => $ + 1), A()) {
          O();
          return;
        }
        N();
      },
      j = zUx();
    return Zn(() => {
      if (!p) {
        const $ = Date.now() - u();
        e.analyticsService?.trackEvent("onboarding.aborted", {
          last_step: S(),
          duration_ms: $
        });
      }
      P();
    }), (() => {
      var $ = qjx(),
        H = $.firstChild,
        W = H.firstChild,
        z = W.nextSibling;
      return `${Opu}ms` != null ? $.style.setProperty("transition-duration", `${Opu}ms`) : $.style.removeProperty("transition-duration"), $.style.setProperty("transition-timing-function", "ease-out"), je(W, Ie(Bt, {
        get when() {
          return o();
        },
        get fallback() {
          return zjx();
        },
        get children() {
          return Ie(o2, {
            get children() {
              return [Ie(Up, {
                get when() {
                  return S() === "welcome";
                },
                get children() {
                  return Ie($jx, {
                    setIsLoggedIn: K => c(K),
                    onContinue: () => {
                      S() === "welcome" && U();
                    },
                    get hasVscode() {
                      return r();
                    }
                  });
                }
              }), Ie(Up, {
                get when() {
                  return S() === "marketplace";
                },
                get children() {
                  return Ie(Ljx, {
                    onContinue: U,
                    get isLastScreen() {
                      return A();
                    },
                    showLink: !0
                  });
                }
              }), Ie(Up, {
                get when() {
                  return S() === "data-sharing";
                },
                get children() {
                  return Ie(Bt, {
                    get when() {
                      return g();
                    },
                    get fallback() {
                      return Vjx();
                    },
                    get children() {
                      return Ie(o2, {
                        get children() {
                          return [Ie(Up, {
                            get when() {
                              return b() === "new";
                            },
                            get children() {
                              return Ie(Iry, {
                                onContinue: U,
                                get hasVscode() {
                                  return r();
                                }
                              });
                            }
                          }), Ie(Up, {
                            get when() {
                              return b() === "new2";
                            },
                            get children() {
                              return Ie(bjx, {
                                onContinue: U,
                                get hasVscode() {
                                  return r();
                                }
                              });
                            }
                          }), Ie(Up, {
                            when: !0,
                            get children() {
                              return Ie(Cjx, {
                                onContinue: U,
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
      })), z.style.setProperty("-webkit-app-region", "drag"), je(z, Ie(Kjx, {
        get canNavigateBack() {
          return I();
        },
        get canNavigateForward() {
          return T();
        },
        onNavigateBack: M,
        onNavigateForward: N,
        get isFullScreen() {
          return j();
        }
      })), Wn(() => Lr($, `flex flex-col h-full w-full overflow-hidden transition-opacity ${n() ? "opacity-0" : "opacity-100"}`)), $;
    })();
  };
function Xjx(t, e, n, i, r, s, o) {
  return mC(() => Ie(Yjx, {
    nativeWorkbenchEnvironmentService: n,
    nativeHostService: i,
    getShouldUseNewDataPrivacyOnboarding: r,
    doDispose: s,
    aboutToDispose: o
  }), t, e);
}
E();
var Pry = "dataPrivacyOnboarding",
  Qjx = "cursor/glass.firstLaunchSplashShown",
  Upu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b) {
      super(), this.layoutService = t, this._instantiationService = e, this._editorService = n, this._jsService = i, this._storageService = r, this._fileService = s, this._hostService = o, this._nativeWorkbenchEnvironmentService = a, this._reactiveStorageService = l, this._workbenchLayoutService = c, this.nativeHostService = u, this.environmentService = d, this.commandService = h, this.onboardingConfigService = p, this.cursorAuthenticationService = f, this.paneCompositePartService = g, this.contextKeyService = _, this.workspaceContextService = b, this._disposables = new Pt(), this._solidRenderDisposable = this._register(new ei()), this._originalZoomLevel = 0, this._wasFullScreen = !1, this._jsService.activate(), this._onboardingShowingContextKey = this.contextKeyService.createKey(iAn, !1);
    }
    setOnboardingShowing(t) {
      this._onboardingShowingContextKey?.set(t);
    }
    maybeOnboard() {
      if (!(this._solidRenderDisposable.value || this._nativeWorkbenchEnvironmentService.isGlass || this.environmentService.skipOnboarding || this._storageService.get(k$e, -1, "true") !== "true")) {
        if (this.glassWelcomeSplashShown()) {
          this._storageService.store(k$e, "false", -1, 1);
          return;
        }
        this.renderPopupBar();
      }
    }
    glassWelcomeSplashShown() {
      const t = this._storageService.get(Qjx, -1);
      if (t === void 0) return !1;
      try {
        return JSON.parse(t) === !0;
      } catch {
        return !1;
      }
    }
    async prepareWindowForModal(t, e) {
      if (this._solidRenderDisposable.value) return;
      this._wasFullScreen = await this.nativeHostService.isFullScreen(), this._wasFullScreen || (this._originalBounds = await this.nativeHostService.getActiveWindowPosition()), this._wasFullScreen && (await this.nativeHostService.toggleFullScreen()), this._originalZoomLevel = Ave(al()), Eon(0, wNt.ACTIVE_WINDOW);
      const n = await this.nativeHostService.getCursorScreenPoint();
      if (n && n.display) {
        const i = n.display,
          r = Math.floor(i.x + (i.width - t) / 2),
          s = Math.floor(i.y + (i.height - e) / 2);
        await this.nativeHostService.positionWindow({
          x: r,
          y: s,
          width: t,
          height: e
        });
      } else await this.nativeHostService.positionWindow({
        x: 0,
        y: 0,
        width: t,
        height: e
      });
    }
    async restoreWindowState(t, e) {
      if (Eon(this._originalZoomLevel, wNt.ACTIVE_WINDOW), this._wasFullScreen) await this.nativeHostService.toggleFullScreen();else {
        const n = await this.nativeHostService.getCursorScreenPoint();
        if (n && n.display) {
          const i = n.display;
          if (this._originalBounds) {
            const r = Math.min(this._originalBounds.width, i.width - Qio),
              s = Math.min(this._originalBounds.height, i.height - Qio);
            await this.nativeHostService.positionWindow({
              x: this._originalBounds.x,
              y: this._originalBounds.y,
              width: r,
              height: s
            });
          } else if (t && e) {
            const r = Math.min(t, i.width - Qio),
              s = Math.min(e, i.height - Qio),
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
      this._solidRenderDisposable.value || (this.setOnboardingShowing(!0), this.prepareWindowForModal(HUx, WUx).then(() => {
        this._workbenchLayoutService.isVisible("workbench.parts.sidebar") && this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.sidebar");
        const t = document.createElement("style");
        t.id = "hide-sidebar-during-onboarding", t.textContent = `
				.part.sidebar {
					display: none !important;
				}
				.monaco-workbench .part.sidebar {
					display: none !important;
				}
			`, al().document.head.appendChild(t), this._reactiveStorageService.setApplicationUserPersistentStorage("newUserData", "toolUsageCount", "plainChat", 0), this._reactiveStorageService.setApplicationUserPersistentStorage("newUserData", "toolUsageCount", "contextChat", 0), this._reactiveStorageService.setApplicationUserPersistentStorage("newUserData", "toolUsageCount", "intentChat", 0), this._reactiveStorageService.setApplicationUserPersistentStorage("haveNotImportedFromVSC", !0), this.commandService.executeCommand(I0r, 10 * 6e4);
        const e = async () => {
          const i = async () => {
              try {
                await this.onboardingConfigService.maybeRefreshConfigUnauthenticated(Pry);
                const s = this.onboardingConfigService.getCachedConfig(Pry);
                return s === 2 ? "new" : s === 3 ? "new2" : "legacy";
              } catch {
                return "legacy";
              }
            },
            r = this._storageService.get(k4o, -1);
          if (r === void 0 || !["legacy", "new", "new2"].includes(r)) {
            const s = await i();
            return this._storageService.store(k4o, s, -1, 1), this._reactiveStorageService.setApplicationUserPersistentStorage("onboardingDataPrivacyVersion", s), s;
          }
          return r;
        };
        let n = this.layoutService.mainContainer;
        this._solidRenderDisposable.value = Xjx(n, this._instantiationService, this._nativeWorkbenchEnvironmentService, this.nativeHostService, e, () => {
          this._storageService.store(k$e, "false", -1, 1), U3x(this._storageService);
          const i = tp(this._storageService, "isPostOnboardingFirstLanding");
          i.set(!0, void 0), i.dispose(), this._storageService.store(wni, "true", -1, 1), this.commandService.executeCommand(I0r, 3e4);
        }, async () => {
          await this.restoreWindowState(GUx, qUx), this._solidRenderDisposable.clear(), this.setOnboardingShowing(!1), al().document.getElementById("hide-sidebar-during-onboarding")?.remove(), await this._workbenchLayoutService.setUnifiedMaximizeState(!1), this._workbenchLayoutService.setPartHidden(!1, "workbench.parts.editor", Ut), this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.panel"), this.paneCompositePartService.openPaneComposite(FMe, 0, !1), this.workspaceContextService.getWorkbenchState() !== 1 ? this._workbenchLayoutService.setPartHidden(!1, "workbench.parts.sidebar") : this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.sidebar"), this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.auxiliarybar"), this._workbenchLayoutService.setPartHidden(!0, "workbench.parts.unifiedsidebar");
        });
      }).catch(() => {
        this.setOnboardingShowing(!1);
      }));
    }
    dispose() {
      super.dispose(), this._disposables.dispose(), this._solidRenderDisposable.clear(), this.setOnboardingShowing(!1);
    }
  };
Upu = Ae([F(0, WI), F(1, _n), F(2, mr), F(3, F2b), F(4, yi), F(5, Vr), F(6, Ec), F(7, wb), F(8, ia), F(9, Td), F(10, Ah), F(11, cs), F(12, sr), F(13, pIb), F(14, ts), F(15, jO), F(16, Dr), F(17, kr)], Upu), Cn(Fqc, Upu, 1), E(), sa(), To(), Ve(), wr(), er(), ds(), Lt(), $o(), zv(), Gs(), Ja(), Ri(), Ss(), nu(), F$(), Ns(), ba(), fs(), OE();
var rtr = class {
  constructor(t) {
    this.onboardingService = t, t.maybeOnboard();
  }
};
rtr.ID = "workbench.contrib.onboarding.onStart.cursor", rtr = Ae([F(0, Fqc)], rtr);
var Zjx = 10 * 6e4,
  qWn = "onboarding.importFromVSCodeToastEligibleAt";
Wo(rtr.ID, rtr, Ho.BlockRestore);
var jpu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(), this.workspaceContextService = t, this.storageService = e, this.commandService = n, this.editorService = i, this.telemetryService = r, this.notificationService = s, this.reactiveStorageService = o, this.reactiveContextKeyService = a, this.keybindingService = l, this.extensionsWorkbenchService = c, this.fileService = u, this.nativeWorkbenchEnvironmentService = d, this.prettyDialogService = h, this.nativeWorkbenchEnvironmentService.isGlass || this.schedulePostOnboardingVSCodeImportToast(), this.reactiveContextKeyService.bindInitialKeys(), this.workspaceContextService.getWorkspace().folders.length > 0 && this.telemetryService.publicLogCapture("did.newfolder.nontutor");
    let p = 0;
    this._register(this.editorService.onDidActiveEditorChange(() => {
      const k = Date.now();
      k - p > 720 * 60 * 1e3 && (this.telemetryService.publicLogCapture("did.editor.changed"), p = k);
    }));
    const f = () => {
        this.reactiveStorageService.setApplicationUserPersistentStorage("cmdLineHookState", {
          ignored: !0
        });
      },
      g = this.reactiveStorageService.applicationUserPersistentStorage.cmdLineHookState,
      _ = g.remindLaterDate ? new Date(parseInt(g.remindLaterDate)) : void 0,
      b = _ ? Date.now() - _.getTime() > 7200 * 60 * 1e3 : !0,
      y = "workbench.action.showCommands",
      S = this.keybindingService.lookupKeybinding(y)?.getLabel();
    !this.nativeWorkbenchEnvironmentService.isGlass && !g.ignored && g.timesShown < 2 && (La || vr) && b && setTimeout(() => {
      this.reactiveStorageService.setApplicationUserPersistentStorage("cmdLineHookState", {
        timesShown: g.timesShown + 1
      }), this.reactiveStorageService.setApplicationUserPersistentStorage("cmdLineHookState", "remindLaterDate", Date.now().toString()), this.notificationService.prompt(ii.Info, "Want to launch Cursor from the command line? You can add the `code` or `cursor` commands" + (S !== void 0 ? ` now, or later with [${S}](command:${y}) and typing 'install code command'.` : "."), [{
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
      this.storageService.remove(qWn, -1);
      return;
    }
    let e = this.storageService.getNumber(qWn, -1);
    this.storageService.get(k$e, -1, "true") === "true" && e === void 0 && (e = Date.now() + Zjx, this.storageService.store(qWn, e, -1, 0)), e !== void 0 && Ut.setTimeout(() => {
      this.maybeShowPostOnboardingVSCodeImportToast();
    }, Math.max(e - Date.now(), 0));
  }
  async maybeShowPostOnboardingVSCodeImportToast() {
    if (this.nativeWorkbenchEnvironmentService.isGlass) return;
    if (this.reactiveStorageService.applicationUserPersistentStorage.haveNotImportedFromVSC !== !0) {
      this.storageService.remove(qWn, -1);
      return;
    }
    const t = this.storageService.getNumber(qWn, -1);
    t === void 0 || Date.now() < t || !(await kry(this.fileService, this.nativeWorkbenchEnvironmentService)) || (this.storageService.remove(qWn, -1), this.notificationService.prompt(ii.Info, D(8382, null), [{
      label: D(8383, null),
      run: () => {
        Wjx(this.prettyDialogService, this.commandService);
      }
    }], {
      sticky: !0
    }));
  }
};
jpu = Ae([F(0, kr), F(1, yi), F(2, sr), F(3, mr), F(4, Ov), F(5, $r), F(6, ia), F(7, KQr), F(8, Nl), F(9, O$), F(10, Vr), F(11, wb), F(12, r0)], jpu), Ui.as(gf.Workbench).registerWorkbenchContribution(jpu, 3), E(), Ve(), ur(), Xi(), er(), SE(), WQl(), HFi(), DF(), sa(), lr_(), ur_();
var zWn = "window.autoDetectColorScheme",
  $pu = "workbench.colorTheme",
  Jjx = "cursor/glass.firstLaunchSplashShown",
  Mry = "glass.theme.detectColorScheme",
  e$x = "glass.theme.settingsId",
  t$x = "glass.theme.customThemesV1",
  Dry = "cursor-custom-theme:",
  n$x = "Cursor Light Colorblind",
  i$x = "Cursor Dark Colorblind",
  r$x = "Cursor Dark High Contrast",
  s$x = "Cursor Light High Contrast";
function Zio(t) {
  return t.applicationValue !== void 0 || t.userValue !== void 0 || t.userLocalValue !== void 0 || t.userRemoteValue !== void 0;
}
function VWn(t) {
  return t.userRemoteValue ?? t.userLocalValue ?? t.userValue ?? t.applicationValue;
}
var str = class extends at {
  constructor(t, e, n) {
    if (super(), this.configurationService = t, this.storageService = e, this.logService = n, this.storageService.getBoolean(Ffc, -1, !1)) return;
    const i = this.configurationService.inspect(zWn),
      r = i.applicationValue !== void 0 || i.userValue !== void 0 || i.userLocalValue !== void 0 || i.userRemoteValue !== void 0;
    if (i.policyValue !== void 0) return;
    if (r) {
      this.markMigrationRan();
      return;
    }
    const s = this.storageService.getBoolean(zFn, -1, !1);
    if (!this.storageService.isNew(-1) && !s) return;
    const o = this.configurationService.inspect("workbench.colorTheme");
    if (o.applicationValue !== void 0 || o.userValue !== void 0 || o.userLocalValue !== void 0 || o.userRemoteValue !== void 0) {
      this.clearPendingSeed();
      return;
    }
    this.storageService.store(zFn, !0, -1, 1), this.configurationService.updateValue(zWn, !0, 2).then(() => {
      this.clearPendingSeed(), this.markMigrationRan();
    }).catch(l => {
      this.logService.warn(`[CursorDefaultColorScheme] Failed to write ${zWn}=true:`, l);
    });
  }
  markMigrationRan() {
    this.storageService.store(Ffc, !0, -1, 1);
  }
  clearPendingSeed() {
    this.storageService.remove(zFn, -1);
  }
};
str.ID = "workbench.contrib.cursor.defaultColorScheme", str = Ae([F(0, fi), F(1, yi), F(2, Ni)], str), Wo(str.ID, str, Ho.BlockStartup);
var otr = class extends at {
  constructor(t, e, n) {
    if (super(), this.configurationService = t, this.storageService = e, this.logService = n, this.storageService.getBoolean(Bfc, -1, !1)) {
      this.storageService.remove(VFn, -1), this.healPreferredSlotDivergence();
      return;
    }
    const i = cr_(this.storageService.get(VFn, -1));
    if (i !== null) {
      this.replayPendingDecision(i);
      return;
    }
    const r = pTC(this.gatherInputs());
    if (r.kind === "no-op") {
      r.markRan && this.markMigrationRan();
      return;
    }
    if (r.kind === "preserve-divergence") {
      this.storageService.store(Itn, !1, -1, 1), this.markMigrationRan(), this.markPreferredSlotHealRan();
      return;
    }
    const s = hTC(r);
    this.storageService.store(VFn, s, -1, 1), this.applyDecisionWrite(s);
  }
  healPreferredSlotDivergence() {
    if (this.storageService.getBoolean(L8i, -1, !1)) return;
    if (this.storageService.get(Itn, -1) === "false") {
      this.markPreferredSlotHealRan();
      return;
    }
    const t = this.gatherInputs();
    if (O5s(t)) {
      this.storageService.store(Itn, !1, -1, 1), this.storageService.store(Mry, t.ideAutoDetectEffectiveValue, -1, 1), this.markPreferredSlotHealRan();
      return;
    }
    const e = VWn(this.configurationService.inspect(yh.PREFERRED_LIGHT_THEME)),
      n = VWn(this.configurationService.inspect(yh.PREFERRED_DARK_THEME));
    if (e === void 0 && n === void 0) {
      this.markPreferredSlotHealRan();
      return;
    }
    e !== void 0 && t.idePreferredLightPolarity === null || n !== void 0 && t.idePreferredDarkPolarity === null || this.markPreferredSlotHealRan();
  }
  markPreferredSlotHealRan() {
    this.storageService.store(L8i, !0, -1, 1);
  }
  replayPendingDecision(t) {
    const e = this.configurationService.inspect(zWn);
    if (t === "adopt-system" && e.policyValue !== void 0) return;
    const n = this.configurationService.inspect($pu);
    if (Zio(e) || Zio(n)) {
      this.markMigrationRan();
      return;
    }
    this.applyDecisionWrite(t);
  }
  applyDecisionWrite(t) {
    const [e, n] = t === "adopt-system" ? [zWn, !0] : [$pu, t === "adopt-pinned-dark" ? fI.COLOR_THEME_DARK : fI.COLOR_THEME_LIGHT];
    this.configurationService.updateValue(e, n, 2).then(() => {
      this.markMigrationRan();
    }).catch(i => {
      this.logService.warn(`[CursorThemeUnification] Failed to write ${e}=${n}:`, i);
    });
  }
  gatherInputs() {
    const t = this.configurationService.inspect(zWn),
      e = this.configurationService.inspect($pu),
      n = this.readGlassDetectColorScheme(),
      i = this.storageService.get(e$x, -1);
    return {
      ideAutoDetectPolicyValue: t.policyValue,
      ideAutoDetectHasExplicitGlobalValue: Zio(t),
      ideAutoDetectEffectiveValue: VWn(t) ?? u2s,
      ideColorThemeIsPinned: Zio(e),
      ideColorThemePolarity: this.resolveIdeSettingsIdPolarity(VWn(e)),
      idePreferredLightPolarity: this.resolveIdeSettingsIdPolarity(VWn(this.configurationService.inspect(yh.PREFERRED_LIGHT_THEME))),
      idePreferredDarkPolarity: this.resolveIdeSettingsIdPolarity(VWn(this.configurationService.inspect(yh.PREFERRED_DARK_THEME))),
      isNewApplicationStorage: this.storageService.isNew(-1),
      newInstallSeedPending: this.storageService.getBoolean(zFn, -1, !1),
      glassDetectColorScheme: n,
      glassSettingsId: i,
      glassSettingsIdPolarity: i === void 0 ? null : this.resolveGlassPolarity(i),
      hasUsedGlass: this.storageService.getBoolean(Jjx, -1, !1) || i !== void 0 || n !== void 0
    };
  }
  resolveIdeSettingsIdPolarity(t) {
    if (t === void 0) return null;
    const e = this.resolveGlassPolarity(t);
    if (e !== null) return e;
    const n = iEe.fromStorageData(this.storageService);
    if (n !== void 0 && n.settingsId === t) switch (n.type) {
      case Lg.DARK:
      case Lg.HIGH_CONTRAST_DARK:
        return "dark";
      case Lg.LIGHT:
      case Lg.HIGH_CONTRAST_LIGHT:
        return "light";
    }
    return null;
  }
  readGlassDetectColorScheme() {
    const t = this.storageService.get(Mry, -1);
    if (t === "true") return !0;
    if (t === "false") return !1;
  }
  resolveGlassPolarity(t) {
    switch (GPi(t)) {
      case fI.COLOR_THEME_DARK:
      case i$x:
      case r$x:
        return "dark";
      case fI.COLOR_THEME_LIGHT:
      case n$x:
      case s$x:
        return "light";
    }
    if (!t.startsWith(Dry)) return null;
    const e = t.slice(Dry.length);
    try {
      const r = JSON.parse(this.storageService.get(t$x, -1) ?? "").themes?.[e]?.definition?.appearance;
      return r === "dark" || r === "light" ? r : null;
    } catch {
      return null;
    }
  }
  markMigrationRan() {
    this.storageService.remove(VFn, -1), this.storageService.store(Bfc, !0, -1, 1);
  }
};
otr.ID = "workbench.contrib.cursor.themeUnification", otr = Ae([F(0, fi), F(1, yi), F(2, Ni)], otr), Wo(otr.ID, otr, Ho.BlockStartup), E(), Ve(), sa(), To(), sVt();
var Jio = class extends at {
  constructor(t) {
    super(), this.systemNotificationService = t, this.checkPermissions();
  }
  async checkPermissions() {
    this.systemNotificationService.isSupported() && this.systemNotificationService.hasPermission();
  }
};
Jio.ID = "workbench.contrib.systemNotification", Jio = Ae([F(0, jTt)], Jio), Ui.as(gf.Workbench).registerWorkbenchContribution(Jio, 3), E(), Upl(), E(), E(), zRs(), E(), _i(), Gd(), Nss(), lFi(), Wfl(), Hu(), Su(), pZ(), fW(), ju(), og(), _z(), aI(), Vse(), qu(), nS(), R_(), qn(), gu(), Xn(), Kg(), bi(), mp(), za(), fo(), ba(), qt(), Ve(), Gl(), Ri(), Rr(), Sn(), ta(), U4(), Vp(), Pm(), Abn(), ds(), Vi(), By(), fs(), Un(), kt(), Gs(), kc(), au(), sb(), Gu(), Ja(), Hm(), To(), er(), wr(), dk(), jc(), s_(), j1(), Gpe(), fT(), pf(), Ss(), Rs(), x2(), RJ(), $o(), FA(), NTe(), Iv(), jp(), qf(), If(), bs(), bd(), IM(), BT(), y_(), YT(), Xzt(), Lk(), jRi(), g1(), PJ(), FB(), Zpe(), Vg(), bzt(), Hl(), ME(), tMn(), Bg(), wUl(), OE(), gL(), xv(), eQl(), mI(), P$f(), zRs(), oCl(), KIn(), jB(), KXl(), Yis(), QXl(), Qqe(), Iyv(), zo(), _a(), C$(), Ef(), jm(), lAn(), E(), TE(), zo(), S$(), nKt();
var o$x = 16;
async function a$x(t) {
  const {
    bcId: e,
    composerId: n,
    waitForPendingWrites: i,
    getConversationState: r,
    getCachedBlob: s,
    storeBlobs: o,
    fetchBlobFromAgentKv: a,
    structuredLogService: l
  } = t;
  await i();
  const c = await r();
  if (!c) {
    l.debug("background_composer", "No checkpoint conversation state found for local conversion", {
      bcId: e,
      composerId: n
    });
    return;
  }
  const u = new Map(),
    d = _Et({
      getBlobFromCache: f => s(f),
      getBlobFromRemote: async f => a(f),
      onBlobResolved: (f, g, _) => {
        if (_ !== "remote") return;
        const b = {
          id: f,
          value: g
        };
        u.set(av(f), b);
      }
    }),
    p = await fze(c, {
      getBlob: async (f, g) => d.getBlob(g)
    });
  if (await OCi(p, async f => {
    const g = av(f);
    u.has(g) || (await d.getBlob(f));
  }, {
    max: o$x
  }), u.size === 0) {
    l.debug("background_composer", "Local conversion checkpoint blobs already cached", {
      bcId: e,
      composerId: n,
      referencedBlobCount: p.length
    });
    return;
  }
  await o(Array.from(u.values())), l.info("background_composer", "Backfilled checkpoint blobs for local conversion", {
    bcId: e,
    composerId: n,
    referencedBlobCount: p.length,
    fetchedBlobCount: u.size
  });
}