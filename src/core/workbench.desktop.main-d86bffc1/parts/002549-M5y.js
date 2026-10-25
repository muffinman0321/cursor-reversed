function M5y({
  storageService: e,
  analyticsService: t,
  cursorCredsService: n,
  cursorAuthenticationService: i,
  openerService: r,
  composerLogService: s
}) {
  const o = _j(e, "lastPaymentFailed"),
    a = _j(e, "pendingCancellationDate"),
    c = _j(e, "paymentRecoveryAction"),
    l = DH_(c),
    u = b5y(I5y, x5y);
  Gjn(() => (wQ.mountedHosts += 1, () => {
    wQ.mountedHosts -= 1, wQ.mountedHosts === 0 && (wQ.refreshOnFocus?.dispose(), wQ.refreshOnFocus = void 0);
  }), []);
  const [h, p] = FSr({
      storageService: e,
      key: RQh,
      scope: 0,
      defaultValue: !1,
      decode: PXp
    }),
    [g, f] = FSr({
      storageService: e,
      key: MQh,
      scope: 0,
      defaultValue: !1,
      decode: PXp
    }),
    [v, b] = FSr({
      storageService: e,
      key: DQh,
      scope: 0,
      defaultValue: null,
      decode: E5y
    }),
    y = o === !0,
    w = PH_(a);
  Gjn(() => {
    UH_({
      lastPaymentFailed: y,
      paymentFailedDismissed: h
    }) && p(!1);
  }, [y, h, p]), Gjn(() => {
    $H_({
      paymentRecoveryAction: l,
      mandateReauthorizationDismissed: g
    }) && f(!1);
  }, [g, l, f]), Gjn(() => {
    HH_({
      pendingCancellationDate: w,
      pendingCancellationDismissalState: v
    }) && b(null);
  }, [w, v, b]);
  const E = BH_({
      lastPaymentFailed: y,
      paymentRecoveryAction: l,
      paymentFailedDismissed: h,
      mandateReauthorizationDismissed: g,
      pendingCancellationDate: w,
      pendingCancellationDismissalState: v
    }),
    x = E === "pending_cancellation" && w ? NH_(w) : "",
    A = v5y(L => {
      A5y(t, L, s);
    });
  Gjn(() => {
    if (E === null) return;
    const L = psa[E];
    return psa[E] = L + 1, L === 0 && A(E), () => {
      psa[E] -= 1;
    };
  }, [E]);
  const M = MXp(() => {
      if (E === "failed_payment") {
        p(!0);
        return;
      }
      if (E === "mandate_reauthorization") {
        f(!0);
        return;
      }
      E === "pending_cancellation" && b({
        dismissedAtMs: Date.now()
      });
    }, [E, f, p, b]),
    D = MXp(() => {
      if (!E || wQ.pending) return;
      if (R5y(t, E), E === "mandate_reauthorization") {
        LXp(!0);
        const O = () => {
          if (wQ.mountedHosts === 0) return !1;
          wQ.refreshOnFocus?.dispose();
          const F = () => {
              wQ.refreshOnFocus?.dispose(), wQ.refreshOnFocus = void 0, i.refreshMembership();
            },
            H = new We();
          for (const {
            window: B
          } of TV()) H.add(Yt(B, "focus", F, {
            once: !0
          }));
          return wQ.refreshOnFocus = H, !0;
        };
        i.createExpressMandateReauthorizationSession().then(F => O() ? r.open(F, {
          openExternal: !0,
          skipValidation: !0
        }) : !1).catch(() => {
          if (!O()) return !1;
          const F = `${n.getSettingsUrl()}${$Un}`;
          return r.open(F, {
            openExternal: !0
          });
        }).finally(() => {
          LXp(!1);
        });
        return;
      }
      const L = `${n.getSettingsUrl()}${$Un}`;
      r.open(L, {
        openExternal: !0
      }), M();
    }, [E, t, i, n, r, M]);
  return _5y(() => ({
    activeBannerType: E,
    formattedCancellationDate: x,
    dismissActiveBanner: M,
    isPrimaryActionPending: u,
    performPrimaryAction: D
  }), [E, x, M, u, D]);
}
import { jsx as oat, jsxs as BSr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var NXp = 8,
  D5y = e => e === "below" ? {
    marginTop: NXp
  } : {
    marginBottom: NXp
  };
function P5y({
  position: e,
  onVisibilityChange: t,
  storageService: n,
  analyticsService: i,
  cursorCredsService: r,
  cursorAuthenticationService: s,
  openerService: o,
  composerLogService: a
}) {
  const {
      activeBannerType: c,
      formattedCancellationDate: l,
      dismissActiveBanner: u,
      isPrimaryActionPending: h,
      performPrimaryAction: p
    } = M5y({
      storageService: n,
      analyticsService: i,
      cursorCredsService: r,
      cursorAuthenticationService: s,
      openerService: o,
      composerLogService: a
    }),
    g = c !== null;
  if (RXp(() => {
    t?.(g);
  }, [g, t]), RXp(() => () => {
    t?.(!1);
  }, [t]), !c) return null;
  const {
    actionLabel: f,
    dismissLabel: v,
    title: b,
    subtitle: y,
    leadingIcon: w,
    leadingIconColor: E
  } = WH_(c, l);
  return oat(Ah.Root, {
    "data-banner-type": c,
    style: D5y(e),
    children: BSr(Ah.Header, {
      children: [oat(Ah.HeaderLeading, {
        children: oat(Ah.HeaderIcon, {
          children: oat(ki, {
            "aria-hidden": !0,
            color: E,
            name: w,
            size: "base"
          })
        })
      }), BSr(Ah.HeaderContent, {
        children: [oat(Ah.HeaderTitle, {
          truncate: !0,
          children: b
        }), oat(Ah.HeaderDescription, {
          truncate: !0,
          children: y
        })]
      }), BSr(Ah.HeaderTrailing, {
        children: [BSr(Sr, {
          disabled: h,
          onClick: x => {
            x.stopPropagation(), p();
          },
          variant: "primary",
          children: [h ? oat(xx, {
            "aria-hidden": !0,
            indeterminate: !0,
            size: "xs",
            variant: "ring"
          }) : null, f]
        }), oat(Ah.HeaderCloseButton, {
          "aria-label": v,
          onClick: u
        })]
      })]
    })
  });
}
var L5y = VI(P5y);
function OXp(e) {
  const t = xr(),
    [n] = $t({
      current: e.onVisibilityChange
    });
  sn(() => {
    n().current = e.onVisibilityChange;
  });
  const i = He(() => {
    const r = n();
    return s => {
      r.current?.(s);
    };
  });
  return _e(L5y, {
    get analyticsService() {
      return t.analyticsService;
    },
    get cursorAuthenticationService() {
      return t.cursorAuthenticationService;
    },
    get cursorCredsService() {
      return t.cursorCredsService;
    },
    get onVisibilityChange() {
      return i();
    },
    get openerService() {
      return t.openerService;
    },
    get position() {
      return e.position;
    },
    get storageService() {
      return t.storageService;
    },
    get composerLogService() {
      return t.composerLogService;
    }
  });
}
function N5y() {
  const [e, t] = $t(!1);
  return [e, t];
}
I(), Ve(), v0(), ho(), qit(), I(), mi();
import { jsx as UWe, jsxs as msa } from "./react-runtime/react/esm-jsx-runtime-production.js";
var O5y = 8;
function F5y({
  message: e,
  description: t,
  leadingIcon: n,
  primaryActionLabel: i,
  onPrimaryAction: r,
  onDismiss: s,
  onOpenLink: o
}) {
  const a = t?.trim(),
    c = a !== void 0 && a.length > 0;
  return UWe(Ah.Root, {
    style: {
      marginTop: O5y
    },
    children: msa(Ah.Header, {
      children: [n ? UWe(Ah.HeaderLeading, {
        children: UWe(Ah.HeaderIcon, {
          children: UWe(ki, {
            "aria-hidden": !0,
            name: n,
            size: "base"
          })
        })
      }) : null, msa(Ah.HeaderContent, {
        children: [UWe(Ah.HeaderTitle, {
          children: UWe(fIe, {
            finished: !0,
            rawText: e,
            services: {
              openLink: o
            }
          })
        }), c ? UWe(Ah.HeaderDescription, {
          children: a
        }) : null]
      }), msa(Ah.HeaderTrailing, {
        children: [i && r ? UWe(Sr, {
          onClick: l => {
            l.stopPropagation(), r();
          },
          variant: "primary",
          children: i
        }) : null, UWe(Ah.HeaderCloseButton, {
          "aria-label": "Dismiss",
          onClick: s
        })]
      })]
    })
  });
}
I(), mi();
import { jsx as $We, jsxs as USr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var FXp = 8,
  B5y = e => e === "below" ? {
    marginTop: FXp
  } : {
    marginBottom: FXp
  };
function BXp({
  title: e,
  description: t,
  leadingIcon: n,
  truncate: i = !1,
  primaryActionLabel: r,
  primaryActionPending: s = !1,
  secondaryActionLabel: o,
  onPrimaryAction: a,
  onSecondaryAction: c,
  onDismiss: l,
  dismissLabel: u,
  position: h,
  "data-banner-type": p
}) {
  return $We(Ah.Root, {
    "data-banner-type": p,
    style: B5y(h),
    children: USr(Ah.Header, {
      children: [n ? $We(Ah.HeaderLeading, {
        children: $We(Ah.HeaderIcon, {
          children: $We(ki, {
            "aria-hidden": !0,
            name: n,
            size: "base"
          })
        })
      }) : null, USr(Ah.HeaderContent, {
        children: [$We(Ah.HeaderTitle, {
          truncate: i,
          children: e
        }), t ? $We(Ah.HeaderDescription, {
          truncate: i,
          children: t
        }) : null]
      }), USr(Ah.HeaderTrailing, {
        children: [o && c ? $We(Sr, {
          onClick: g => {
            g.stopPropagation(), c();
          },
          variant: "text",
          children: o
        }) : null, r && a ? USr(Sr, {
          disabled: s,
          onClick: g => {
            g.stopPropagation(), a();
          },
          variant: "primary",
          children: [s ? $We(xx, {
            "aria-hidden": !0,
            indeterminate: !0,
            size: "xs",
            variant: "ring"
          }) : null, r]
        }) : null, $We(Ah.HeaderCloseButton, {
          "aria-label": u,
          onClick: l
        })]
      })]
    })
  });
}
var UXp = VI(BXp),
  $Xp = VI(F5y);
function U5y(e) {
  const t = xr();
  return _e($Xp, {
    leadingIcon: "cube-transparent",
    get message() {
      return e.nudge.popupMessage ?? N5h;
    },
    onDismiss: () => {
      wL_({
        analyticsService: t.analyticsService,
        composerDataHandle: e.composerDataHandle
      });
    },
    onOpenLink: (n, i) => {
      t.openerService.open(n, {
        allowCommands: i.allowCommands,
        fromUserGesture: !0
      });
    },
    onPrimaryAction: () => {
      kL_({
        aiSettingsService: t.aiSettingsService,
        analyticsService: t.analyticsService,
        composerDataHandle: e.composerDataHandle,
        modelConfigService: t.modelConfigService
      });
    },
    get primaryActionLabel() {
      return e.nudge.acceptLabel ?? O5h;
    }
  });
}
function $5y(e) {
  const t = xr();
  return _e($Xp, {
    get description() {
      return e.nudge.bannerDescription;
    },
    get leadingIcon() {
      return e.nudge.bannerDescription ? "gauge" : "info";
    },
    get message() {
      return e.nudge.bannerMessage ?? L5h;
    },
    onDismiss: () => {
      const n = e.nudge;
      t.composerDataService.updateComposerDataSetStore(e.composerDataHandle, i => i("pendingModelNudge", void 0)), t.analyticsService.trackEvent("model_nudge.dismissed", {
        nudgeId: n.nudgeId,
        action: "banner_dismiss"
      });
    },
    onOpenLink: (n, i) => {
      t.openerService.open(n, {
        allowCommands: i.allowCommands,
        fromUserGesture: !0
      });
    }
  });
}
function H5y(e) {
  const t = xr();
  return _e(UXp, {
    dismissLabel: "Dismiss",
    onDismiss: () => {
      const n = e.previousModel;
      t.composerDataService.updateComposerDataSetStore(e.composerDataHandle, i => i("pendingAutoSwitchPopup", void 0)), t.analyticsService.trackEvent("new_chat_auto_switch.popup_dismissed", {
        action: "dismiss",
        restoredModel: n
      });
    },
    onPrimaryAction: () => {
      t.modelConfigService.setModelConfig("composer", {
        modelName: "default"
      }), t.modelConfigService.setModelConfigForComposer(e.composerDataHandle, {
        modelName: "default"
      }, "composer"), t.composerDataService.updateComposerDataSetStore(e.composerDataHandle, n => n("pendingAutoSwitchPopup", void 0)), t.analyticsService.trackEvent("new_chat_auto_switch.popup_dismissed", {
        action: "accept"
      });
    },
    position: "below",
    primaryActionLabel: "Switch to Auto",
    title: "Auto has significantly higher usage limits"
  });
}
function W5y(e) {
  const t = xr();
  return _e(UXp, {
    dismissLabel: "Dismiss",
    leadingIcon: "info",
    onDismiss: () => {
      t.composerDataService.updateComposerDataSetStore(e.composerDataHandle, n => n("pendingAutoSwitchBanner", void 0)), t.analyticsService.trackEvent("new_chat_auto_switch.popup_dismissed", {
        action: "banner_dismiss"
      });
    },
    position: "below",
    title: "Switched to Auto, which provides significantly higher usage limits."
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), xo(), qn(), Ar(), X$e(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho(), wae(), I(), Ve(), Ve(), Ve(), ti(), tvt(), qn(), ho(), I(), ut(), qn(), we(), Ct(), g0e(), QO(), Hr(), Jt(), gS(), jg(), II(), ao(), ka(), nt(), oc(), I(), Jt(), jg(), tg(), OE(), QO(), zo(), Ct(), kg(), Hr(), we(), hi(), Ui(), Qt(), ut(), X1e(), OWt(), dn(), ka(), nt(), ao(), xu(), oc(), Ar(), di(), I(), Si(), ut(), hh();
var G5y = Fi("settings-folder-dropdown", Oe.triangleDown, k(8573, null)),
  j5y = Fi("settings-more-action", Oe.gear, k(8574, null)),
  V5y = Fi("keybindings-record-keys", Oe.recordKeys, k(8575, null)),
  q5y = Fi("keybindings-sort", Oe.sortPrecedence, k(8576, null)),
  z5y = Fi("keybindings-edit", Oe.edit, k(8577, null)),
  K5y = Fi("keybindings-add", Oe.add, k(8578, null)),
  $Sr = Fi("settings-edit", Oe.edit, k(8579, null)),
  HXp = Fi("settings-remove", Oe.close, k(8580, null)),
  Y5y = Fi("settings-discard", Oe.discard, k(8581, null)),
  WXp = Fi("preferences-clear-input", Oe.clearAll, k(8582, null)),
  X5y = Fi("preferences-filter", Oe.filter, k(8583, null)),
  Aen = Fi("preferences-open-settings", Oe.goToFile, k(8584, null));
jr(), El(), Ff(), yu();
var gsa = class extends YP {
  constructor(e, t, n, i) {
    super(null, e), this.contextService = t, this.contextMenuService = n, this.hoverService = i, this._folderSettingCounts = new Map(), this.renderDisposables = this._register(new We());
    const r = this.contextService.getWorkspace();
    this._folder = r.folders.length === 1 ? r.folders[0] : null, this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.onWorkspaceFoldersChanged()));
  }
  get folder() {
    return this._folder;
  }
  set folder(e) {
    this._folder = e, this.update();
  }
  setCount(e, t) {
    const n = this.contextService.getWorkspaceFolder(e);
    if (!n) throw new Error("unknown folder");
    const i = n.uri;
    this._folderSettingCounts.set(i.toString(), t), this.update();
  }
  render(e) {
    this.renderDisposables.clear(), this.element = e, this.container = e, this.labelElement = ze(".action-title"), this.detailsElement = ze(".action-details"), this.dropDownElement = ze(".dropdown-icon.hide" + Ft.asCSSSelector(G5y)), this.anchorElement = ze("a.action-label.folder-settings", {
      role: "button",
      "aria-haspopup": "true",
      tabindex: "0"
    }, this.labelElement, this.detailsElement, this.dropDownElement), this.anchorElementHover = this._register(this.hoverService.setupManagedHover(dh("mouse"), this.anchorElement, "")), this.renderDisposables.add(Yt(this.anchorElement, On.MOUSE_DOWN, t => Xc.stop(t))), this.renderDisposables.add(Yt(this.anchorElement, On.CLICK, t => this.onClick(t))), this.renderDisposables.add(Yt(this.container, On.KEY_UP, t => this.onKeyUp(t))), Ze(this.container, this.anchorElement), this.update();
  }
  onKeyUp(e) {
    switch (new Cu(e).keyCode) {
      case ve.Enter:
      case ve.Space:
        this.onClick(e);
        return;
    }
  }
  onClick(e) {
    Xc.stop(e, !0), !this.folder || this._action.checked ? this.showMenu() : this._action.run(this._folder);
  }
  updateEnabled() {
    this.update();
  }
  updateChecked() {
    this.update();
  }
  onWorkspaceFoldersChanged() {
    const e = this._folder,
      t = this.contextService.getWorkspace();
    e && (this._folder = t.folders.filter(n => xc(n.uri, e.uri))[0] || t.folders[0]), this._folder = this._folder ? this._folder : t.folders.length === 1 ? t.folders[0] : null, this.update(), this._action.checked && this._action.run(this._folder);
  }
  update() {
    let e = 0;
    this._folderSettingCounts.forEach(n => e += n);
    const t = this.contextService.getWorkspace();
    if (this._folder) {
      this.labelElement.textContent = this._folder.name, this.anchorElementHover.update(this._folder.name);
      const n = this.labelWithCount(this._action.label, e);
      this.detailsElement.textContent = n, this.dropDownElement.classList.toggle("hide", t.folders.length === 1 || !this._action.checked);
    } else {
      const n = this.labelWithCount(this._action.label, e);
      this.labelElement.textContent = n, this.detailsElement.textContent = "", this.anchorElementHover.update(this._action.label), this.dropDownElement.classList.remove("hide");
    }
    this.anchorElement.classList.toggle("checked", this._action.checked), this.container.classList.toggle("disabled", !this._action.enabled);
  }
  showMenu() {
    this.contextMenuService.showContextMenu({
      getAnchor: () => this.container,
      getActions: () => this.getDropdownMenuActions(),
      getActionViewItem: () => {},
      onHide: () => {
        this.anchorElement.blur();
      }
    });
  }
  getDropdownMenuActions() {
    const e = [],
      t = this.contextService.getWorkspace().folders;
    return this.contextService.getWorkbenchState() === 3 && t.length > 0 && e.push(...t.map((n, i) => {
      const r = this._folderSettingCounts.get(n.uri.toString());
      return {
        id: "folderSettingsTarget" + i,
        label: this.labelWithCount(n.name, r),
        tooltip: this.labelWithCount(n.name, r),
        checked: !!this.folder && xc(this.folder.uri, n.uri),
        enabled: !0,
        class: void 0,
        run: () => this._action.run(n)
      };
    })), e;
  }
  labelWithCount(e, t) {
    return t && (e += ` (${t})`), e;
  }
};
gsa = re([C(1, ei), C(2, Jo), C(3, _a)], gsa);
var fsa = class extends mR {
  constructor(e, t, n, i, r, s, o) {
    super(), this.contextService = n, this.instantiationService = i, this.environmentService = r, this.labelService = s, this.languageService = o, this._settingsTarget = null, this._onDidTargetChange = this._register(new be()), this.onDidTargetChange = this._onDidTargetChange.event, this.options = t ?? {}, this.create(e), this._register(this.contextService.onDidChangeWorkbenchState(() => this.onWorkbenchStateChanged())), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.update()));
  }
  resetLabels() {
    const e = this.environmentService.remoteAuthority,
      t = e && this.labelService.getHostLabel(ft.vscodeRemote, e);
    this.userLocalSettings.label = k(8603, null), this.userRemoteSettings.label = k(8604, null) + (t ? ` [${t}]` : ""), this.workspaceSettings.label = k(8605, null), this.folderSettingsAction.label = k(8606, null);
  }
  create(e) {
    const t = Ze(e, ze(".settings-tabs-widget"));
    this.settingsSwitcherBar = this._register(new pm(t, {
      orientation: p1.HORIZONTAL,
      focusOnlyEnabledItems: !0,
      ariaLabel: k(8607, null),
      ariaRole: "tablist",
      actionViewItemProvider: (r, s) => r.id === "folderSettings" ? this.folderSettings : void 0
    })), this.userLocalSettings = new dr("userSettings", "", ".settings-tab", !0, () => this.updateTarget(3)), this.userLocalSettings.tooltip = k(8608, null), this.userRemoteSettings = new dr("userSettingsRemote", "", ".settings-tab", !0, () => this.updateTarget(4));
    const n = this.environmentService.remoteAuthority,
      i = n && this.labelService.getHostLabel(ft.vscodeRemote, n);
    this.userRemoteSettings.tooltip = k(8609, null) + (i ? ` [${i}]` : ""), this.workspaceSettings = new dr("workspaceSettings", "", ".settings-tab", !1, () => this.updateTarget(5)), this.folderSettingsAction = new dr("folderSettings", "", ".settings-tab", !1, async r => {
      this.updateTarget(jCe(r) ? r.uri : 3);
    }), this.folderSettings = this.instantiationService.createInstance(gsa, this.folderSettingsAction), this.resetLabels(), this.update(), this.settingsSwitcherBar.push([this.userLocalSettings, this.userRemoteSettings, this.workspaceSettings, this.folderSettingsAction]);
  }
  get settingsTarget() {
    return this._settingsTarget;
  }
  set settingsTarget(e) {
    this._settingsTarget = e, this.userLocalSettings.checked = this.settingsTarget === 3, this.userRemoteSettings.checked = this.settingsTarget === 4, this.workspaceSettings.checked = this.settingsTarget === 5, this.settingsTarget instanceof Ae ? (this.folderSettings.action.checked = !0, this.folderSettings.folder = this.contextService.getWorkspaceFolder(this.settingsTarget)) : this.folderSettings.action.checked = !1;
  }
  setResultCount(e, t) {
    if (e === 5) {
      let n = k(8610, null);
      t && (n += ` (${t})`), this.workspaceSettings.label = n;
    } else if (e === 3) {
      let n = k(8611, null);
      t && (n += ` (${t})`), this.userLocalSettings.label = n;
    } else e instanceof Ae && this.folderSettings.setCount(e, t);
  }
  updateLanguageFilterIndicators(e) {
    if (this.resetLabels(), e) {
      const t = this.languageService.getLanguageName(e);
      if (t) {
        const n = ` [${t}]`;
        this.userLocalSettings.label += n, this.userRemoteSettings.label += n, this.workspaceSettings.label += n, this.folderSettingsAction.label += n;
      }
    }
  }
  onWorkbenchStateChanged() {
    this.folderSettings.folder = null, this.update(), this.settingsTarget === 5 && this.contextService.getWorkbenchState() === 3 && this.updateTarget(3);
  }
  updateTarget(e) {
    return this.settingsTarget === e || e instanceof Ae && this.settingsTarget instanceof Ae && xc(this.settingsTarget, e) || (this.settingsTarget = e, this._onDidTargetChange.fire(this.settingsTarget)), Promise.resolve(void 0);
  }
  async update() {
    this.settingsSwitcherBar.domNode.classList.toggle("empty-workbench", this.contextService.getWorkbenchState() === 1), this.userRemoteSettings.enabled = !!(this.options.enableRemoteSettings && this.environmentService.remoteAuthority), this.workspaceSettings.enabled = this.contextService.getWorkbenchState() !== 1, this.folderSettings.action.enabled = this.contextService.getWorkbenchState() === 3 && this.contextService.getWorkspace().folders.length > 0, this.workspaceSettings.tooltip = k(8612, null);
  }
};
fsa = re([C(2, ei), C(3, wt), C(4, nr), C(5, pc), C(6, gc)], fsa);
var vsa = class extends mR {
  constructor(e, t, n, i, r, s) {
    super(), this.options = t, this.contextViewService = n, this.instantiationService = i, this.contextKeyService = r, this.keybindingService = s, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onFocus = this._register(new be()), this.onFocus = this._onFocus.event, this.create(e);
  }
  create(e) {
    this.domNode = Ze(e, ze("div.settings-header-widget")), this.createSearchContainer(Ze(this.domNode, ze("div.settings-search-container"))), this.controlsDiv = Ze(this.domNode, ze("div.settings-search-controls")), this.options.showResultCount && (this.countElement = Ze(this.controlsDiv, ze(".settings-count-widget")), this.countElement.style.backgroundColor = Ps(rse), this.countElement.style.color = Ps(kMe), this.countElement.style.border = `1px solid ${Ps(hc)}`), this.inputBox.inputElement.setAttribute("aria-live", this.options.ariaLive || "off"), this.options.ariaLabelledBy && this.inputBox.inputElement.setAttribute("aria-labelledBy", this.options.ariaLabelledBy);
    const t = this._register(uw(this.inputBox.inputElement));
    this._register(t.onDidFocus(() => this._onFocus.fire()));
    const n = this.options.focusKey;
    n && (this._register(t.onDidFocus(() => n.set(!0))), this._register(t.onDidBlur(() => n.set(!1))));
  }
  createSearchContainer(e) {
    this.searchContainer = e;
    const t = Ze(this.searchContainer, ze("div.settings-search-input"));
    this.inputBox = this._register(this.createInputBox(t)), this._register(this.inputBox.onDidChange(n => this._onDidChange.fire(n)));
  }
  createInputBox(e) {
    const t = () => Pet(this.keybindingService);
    return new PWt(e, this.contextViewService, {
      ...this.options,
      showHistoryHint: t
    }, this.contextKeyService);
  }
  showMessage(e) {
    this.countElement && e !== this.countElement.textContent && (this.countElement.textContent = e, this.inputBox.inputElement.setAttribute("aria-label", e), this.inputBox.inputElement.style.paddingRight = this.getControlsWidth() + "px");
  }
  layout(e) {
    e.width < 400 ? (this.countElement?.classList.add("hide"), this.inputBox.inputElement.style.paddingRight = "0px") : (this.countElement?.classList.remove("hide"), this.inputBox.inputElement.style.paddingRight = this.getControlsWidth() + "px");
  }
  getControlsWidth() {
    return (this.countElement ? $P(this.countElement) : 0) + 20;
  }
  focus() {
    this.inputBox.focus(), this.getValue() && this.inputBox.select();
  }
  hasFocus() {
    return this.inputBox.hasFocus();
  }
  clear() {
    this.inputBox.value = "";
  }
  getValue() {
    return this.inputBox.value;
  }
  setValue(e) {
    return this.inputBox.value = e;
  }
  dispose() {
    this.options.focusKey?.set(!1), super.dispose();
  }
};
vsa = re([C(2, Mv), C(3, wt), C(4, Tn), C(5, Yr)], vsa);
var GXp = class extends Ee {
  constructor(e) {
    super(), this.editor = e, this._line = -1, this._preferences = [], this._onClick = this._register(new be()), this.onClick = this._onClick.event, this._editPreferenceDecoration = this.editor.createDecorationsCollection(), this._register(this.editor.onMouseDown(t => {
      t.target.type !== 2 || t.target.detail.isAfterLines || !this.isVisible() || this._onClick.fire(t);
    }));
  }
  get preferences() {
    return this._preferences;
  }
  getLine() {
    return this._line;
  }
  show(e, t, n) {
    this._preferences = n;
    const i = [];
    this._line = e, i.push({
      options: {
        description: "edit-preference-widget-decoration",
        glyphMarginClassName: Ft.asClassName($Sr),
        glyphMarginHoverMessage: new Lc().appendText(t),
        stickiness: 1
      },
      range: {
        startLineNumber: e,
        startColumn: 1,
        endLineNumber: e,
        endColumn: 1
      }
    }), this._editPreferenceDecoration.set(i);
  }
  hide() {
    this._editPreferenceDecoration.clear();
  }
  isVisible() {
    return this._editPreferenceDecoration.length > 0;
  }
  dispose() {
    this.hide(), super.dispose();
  }
};
gn(), dn(), rf();
var HSr = class extends vsa {
  constructor(e, t, n, i, r, s) {
    super(e, t, n, i, r, s), this.recordDisposables = this._register(new We()), this._onKeybinding = this._register(new be()), this.onKeybinding = this._onKeybinding.event, this._onEnter = this._register(new be()), this.onEnter = this._onEnter.event, this._onEscape = this._register(new be()), this.onEscape = this._onEscape.event, this._onBlur = this._register(new be()), this.onBlur = this._onBlur.event, this._register(en(() => this.stopRecordingKeys())), this._chords = null, this._inputValue = "";
  }
  clear() {
    this._chords = null, super.clear();
  }
  startRecordingKeys() {
    this.recordDisposables.add(Yt(this.inputBox.inputElement, On.KEY_DOWN, e => this._onKeyDown(new Cu(e)))), this.recordDisposables.add(Yt(this.inputBox.inputElement, On.BLUR, () => this._onBlur.fire())), this.recordDisposables.add(Yt(this.inputBox.inputElement, On.INPUT, () => {
      this.setInputValue(this._inputValue);
    }));
  }
  stopRecordingKeys() {
    this._chords = null, this.recordDisposables.clear();
  }
  setInputValue(e) {
    this._inputValue = e, this.inputBox.value = this._inputValue;
  }
  _onKeyDown(e) {
    if (e.preventDefault(), e.stopPropagation(), !this.options.recordEnter && e.equals(ve.Enter)) {
      this._onEnter.fire();
      return;
    }
    if (e.equals(ve.Escape)) {
      this._onEscape.fire();
      return;
    }
    this.printKeybinding(e);
  }
  printKeybinding(e) {
    const t = this.keybindingService.resolveKeyboardEvent(e),
      n = `code: ${e.browserEvent.code}, keyCode: ${e.browserEvent.keyCode}, key: ${e.browserEvent.key} => UI: ${t.getAriaLabel()}, user settings: ${t.getUserSettingsLabel()}, dispatch: ${t.getDispatchChords()[0]}`,
      i = this.options;
    this._chords || (this._chords = []), this._chords.length > 0 && this._chords[this._chords.length - 1].getDispatchChords()[0] === null ? this._chords[this._chords.length - 1] = t : (this._chords.length === 2 && (this._chords = []), this._chords.push(t));
    const s = this._chords.map(o => o.getUserSettingsLabel() || "").join(" ");
    this.setInputValue(i.quoteRecordedKeys ? `"${s}"` : s), this.inputBox.inputElement.title = n, this._onKeybinding.fire(this._chords);
  }
};
HSr = re([C(2, Mv), C(3, wt), C(4, Tn), C(5, Yr)], HSr);
var WIe = class extends mR {
  constructor(e, t, n) {
    super(), this._keybindingDisposables = this._register(new We()), this._chords = null, this._isVisible = !1, this._confirmOnBlur = !1, this._onHide = this._register(new be()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onShowExistingKeybindings = this._register(new be()), this.onShowExistingKeybidings = this._onShowExistingKeybindings.event, t && typeof t == "object" && "confirmOnBlur" in t && (this._confirmOnBlur = !!t.confirmOnBlur);
    const i = typeof t == "function" ? t : n;
    this._domNode = x_(document.createElement("div")), this._domNode.setDisplay("none"), this._domNode.setClassName("defineKeybindingWidget"), this._domNode.setWidth(WIe.WIDTH), this._domNode.setHeight(WIe.HEIGHT);
    const r = k(8530, null);
    Ze(this._domNode.domNode, ze(".message", void 0, r)), this._domNode.domNode.style.backgroundColor = Ps(B3), this._domNode.domNode.style.color = Ps(kYe), this._domNode.domNode.style.boxShadow = `0 2px 8px ${Ps(ive)}`, this._keybindingInputWidget = this._register(i.createInstance(HSr, this._domNode.domNode, {
      ariaLabel: r,
      history: new Set([]),
      inputBoxStyles: uN
    })), this._keybindingInputWidget.startRecordingKeys(), this._register(this._keybindingInputWidget.onKeybinding(s => this.onKeybinding(s))), this._register(this._keybindingInputWidget.onEnter(() => this.hide())), this._register(this._keybindingInputWidget.onEscape(() => this.clearOrHide())), this._register(this._keybindingInputWidget.onBlur(() => this.onCancel())), this._outputNode = Ze(this._domNode.domNode, ze(".output")), this._showExistingKeybindingsNode = Ze(this._domNode.domNode, ze(".existing")), e && Ze(e, this._domNode.domNode);
  }
  get domNode() {
    return this._domNode.domNode;
  }
  define() {
    return this._keybindingInputWidget.clear(), Lm.withAsyncBody(async e => {
      this._isVisible || (this._isVisible = !0, this._domNode.setDisplay("block"), this._chords = null, this._keybindingInputWidget.setInputValue(""), Hd(this._outputNode), Hd(this._showExistingKeybindingsNode), await $l(0), this._keybindingInputWidget.focus());
      const t = this._onHide.event(() => {
        e(this.getUserSettingsLabel()), t.dispose();
      });
    });
  }
  layout(e) {
    const t = Math.round((e.height - WIe.HEIGHT) / 2);
    this._domNode.setTop(t);
    const n = Math.round((e.width - WIe.WIDTH) / 2);
    this._domNode.setLeft(n);
  }
  printExisting(e) {
    if (e > 0) {
      const t = ze("span.existingText"),
        n = k(e === 1 ? 8531 : 8532, null, e);
      Ze(t, document.createTextNode(n)), Gy(n), this._showExistingKeybindingsNode.appendChild(t), t.onmousedown = i => {
        i.preventDefault();
      }, t.onmouseup = i => {
        i.preventDefault();
      }, t.onclick = () => {
        this._onShowExistingKeybindings.fire(this.getUserSettingsLabel());
      };
    }
  }
  onKeybinding(e) {
    if (this._keybindingDisposables.clear(), this._chords = e, Hd(this._outputNode), Hd(this._showExistingKeybindingsNode), this._keybindingDisposables.add(new Cve(this._outputNode, dp, CXe)).set(this._chords?.[0] ?? void 0), this._chords) for (let i = 1; i < this._chords.length; i++) this._outputNode.appendChild(document.createTextNode(k(8533, null))), this._keybindingDisposables.add(new Cve(this._outputNode, dp, CXe)).set(this._chords[i]);
    const n = this.getUserSettingsLabel();
    n && this._onDidChange.fire(n);
  }
  getUserSettingsLabel() {
    let e = null;
    return this._chords && (e = this._chords.map(t => t.getUserSettingsLabel()).join(" ")), e;
  }
  onCancel() {
    this._confirmOnBlur && this._chords !== null ? this.hide() : (this._chords = null, this.hide());
  }
  clearOrHide() {
    this._chords === null ? this.hide() : (this._chords = null, this._keybindingInputWidget.clear(), Hd(this._outputNode), Hd(this._showExistingKeybindingsNode));
  }
  hide() {
    this._domNode.setDisplay("none"), this._isVisible = !1, this._onHide.fire();
  }
};
WIe.WIDTH = 400, WIe.HEIGHT = 110, WIe = re([C(2, wt)], WIe);
var jjn = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._widget = this._register(t.createInstance(WIe, null, {
      confirmOnBlur: !1
    })), this._editor.addOverlayWidget(this);
  }
  getId() {
    return jjn.ID;
  }
  getDomNode() {
    return this._widget.domNode;
  }
  getPosition() {
    return {
      preference: null
    };
  }
  dispose() {
    this._editor.removeOverlayWidget(this), super.dispose();
  }
  start() {
    this._editor.hasModel() && this._editor.revealPositionInCenterIfOutsideViewport(this._editor.getPosition(), 0);
    const e = this._editor.getLayoutInfo();
    return this._widget.layout(new Pc(e.width, e.height)), this._widget.define();
  }
};
jjn.ID = "editor.contrib.defineKeybindingWidget", jjn = re([C(1, wt)], jjn);
var Z5y = Et("<div>");