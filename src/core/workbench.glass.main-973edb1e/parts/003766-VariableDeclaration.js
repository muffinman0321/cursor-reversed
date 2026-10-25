var _Lt = {
  "1.0": "Background Agent preview for everyone, diagrams and tables in Chat, Jupyter Notebook support and more",
  "0.50": "Background Agent and refreshed Quick Edit",
  "0.49": "Rules generation, improved agent terminal, MCP images",
  "0.48": "Multi-chat support, custom modes, faster indexing",
  "0.47": "Quality improvements, bug fixes, keyboard bindings",
  "0.46": "Agent is here. New clean look. Sonnet 3.7. MCP and more."
};
E(), Fm(), _i(), o_();
var Tey = ys(!1);
function Eey(t, e, n) {
  const i = Hp(),
    r = () => {
      i.set(Tey, n.isVisible(t, e));
    };
  r();
  const s = ja(i, Tey);
  return jn(() => {
    const o = n.onDidChangePartVisibility(() => {
      r();
    });
    Zn(() => {
      o.dispose();
    });
  }), s;
}
E(), ut(), ut(), ut(), ut(), ut(), _i(), qn(), FT(), SXt(), IW(), sb(), pM(), VMi(), E(), ut(), _i(), D1(), qn(), ba(), oN();
var Wu2 = L3();
E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), E(), E(), E(), _i(), E(), _i(), E(), ut(), _i(), D1();
var Gu2 = L3();
E(), E(), _i(), E(), E(), ut(), _i(), D1(), E();
var qu2 = L3();
E(), ut(), E(), _i(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), EZ(), B3(), gu(), ss(), RC(), Lt(), dk(), vs(), yy(), na(), Eo(), Sn(), Ip(), L2(), Vo();
var q3x = Ct('<div class="cursor-bg-glass cursor-box-shadow-lg update-notification-container"><div class=update-notification-icon><div class=update-notification-icon-decoration><div class=update-notification-icon-decoration-ping></div><div class=update-notification-icon-decoration-line></div></div></div><div class=update-notification-content><p class=update-notification-eyebrow>Update to v</p><p class=update-notification-title></p><div class=update-notification-footer></div></div><div>'),
  z3x = Ct("<div class=update-notification-outer-container>"),
  V3x = Ct('<div class="cursor-bg-glass cursor-box-shadow-lg minor-version-notification-container"><div class=minor-version-notification-content><span></span><span class=minor-version-notification-text>New update available</span></div><div class=minor-version-notification-trailing-actions><div class=minor-version-notification-buttons>'),
  K3x = Ct("<div><div><div class=changelog-notification><div><span>New in </span></div><span></span></div><div>"),
  Y3x = {
    width: "340px",
    "background-color": "var(--vscode-editorWidget-background)",
    "backdrop-filter": "blur(40px)",
    "box-shadow": "0 4px 8px var(--vscode-inlineChat-shadow)",
    padding: "8px",
    "padding-top": "6px",
    "border-color": "var(--vscode-notifications-border)",
    "border-radius": "7px",
    "box-sizing": "border-box",
    "border-width": "1px",
    "border-style": "solid",
    display: "flex",
    "flex-direction": "column",
    opacity: "1",
    position: "relative",
    overflow: "hidden",
    isolation: "isolate"
  },
  X3x = {
    display: "flex",
    "align-items": "center",
    "justify-content": "space-between",
    width: "100%"
  },
  Q3x = {
    cursor: "pointer",
    "border-radius": "3px",
    "font-size": "12px",
    padding: "2px",
    transition: "background-color 0.1s ease",
    opacity: "0.8"
  },
  Iey = Xa("remove-update-modal", yt.x, "Icon for removing the update modal."),
  Z3x = () => {
    const t = as(),
      e = t.productService.version,
      n = xC(t.updateNotificationService.version),
      i = () => {
        const y = n();
        if (y) {
          const k = y.split(".");
          return k.length >= 2 ? `${k[0]}.${k[1]}` : y;
        }
        const S = e.split(".");
        return S.length >= 2 ? `${S[0]}.${S[1]}` : e;
      },
      r = vt(() => e in _Lt ? _Lt[e] : i() in _Lt ? _Lt[i()] : "Update to the latest version of Cursor"),
      s = vt(() => r() !== "Update to the latest version of Cursor"),
      o = Eey("workbench.parts.statusbar", t.window, t.workbenchLayoutService),
      a = xC(t.uiOverlayService.isTestingUpdateButton),
      [l, c] = Yt(t.workbenchLayoutService.getSideBarPosition()),
      u = t.configurationService.onDidChangeConfiguration(y => {
        y.affectsConfiguration("workbench.sideBar.location") && c(t.workbenchLayoutService.getSideBarPosition());
      });
    Zn(() => {
      u.dispose();
    });
    const d = vt(() => l() === 0 ? "left" : "right"),
      h = vt(() => d() === "left"),
      p = xC(t.updateNotificationService.showing),
      [f] = HXt(t.updateNotificationService.forceUpdate),
      [g, _] = HXt(t.updateNotificationService.lastUpdateHiddenVersion),
      b = y => {
        y.stopPropagation();
        const k = t.experimentService.getDynamicConfig("update_prompt_config", {
            disableExposureLog: !1
          }).snooze_duration_hours ?? 24,
          w = Math.max(1, Math.min(240, Number.isNaN(k) ? 24 : k));
        t.updateNotificationService.setSnooze(w), t.updateNotificationService.setShowing(!1), _(t.productService.version);
      };
    return Ie(Bt, {
      get when() {
        return a() || p();
      },
      get children() {
        var y = z3x();
        return je(y, Ie(Bt, {
          get when() {
            return s() || f();
          },
          get fallback() {
            return (() => {
              var S = V3x(),
                k = S.firstChild,
                w = k.firstChild,
                T = k.nextSibling,
                I = T.firstChild;
              return w.style.setProperty("font-size", "14px"), w.style.setProperty("opacity", "0.8"), je(I, Ie(dl, {
                variant: "text",
                onClick: b,
                children: "Later"
              }), null), je(I, Ie(dl, {
                onClick: () => {
                  t.commandService.executeCommand("cursor.doupdate", "notification"), t.updateNotificationService.setShowing(!1);
                },
                children: "Install Now"
              }), null), Wn(() => Lr(w, ni.asClassName(yt.gift))), S;
            })();
          },
          get children() {
            var S = q3x(),
              k = S.firstChild,
              w = k.nextSibling,
              T = w.firstChild,
              I = T.firstChild,
              A = T.nextSibling,
              P = A.nextSibling,
              M = w.nextSibling;
            return je(T, i, null), je(A, r), je(P, Ie(dl, {
              variant: "text",
              get rightCodicon() {
                return yt.linkExternal;
              },
              onClick: N => {
                (async () => {
                  let U = st.parse("https://changelog.cursor.com");
                  t.productService.version.includes("nightly") && (U = st.parse("https://changelog.cursor.com/?nightly=true")), N.stopPropagation(), N.preventDefault();
                  try {
                    await t.openerService.open(U, {
                      fromUserGesture: !0
                    });
                  } catch (j) {
                    console.error(j);
                  }
                })();
              },
              children: "Changelog"
            }), null), je(P, Ie(dl, {
              isPulsing: !0,
              onClick: () => {
                t.commandService.executeCommand("cursor.doupdate", "notification"), t.updateNotificationService.setShowing(!1);
              },
              children: "Install Now"
            }), null), M.addEventListener("click", b), M.addEventListener("mouseout", N => {
              N.currentTarget.style.background = "transparent", N.currentTarget.style.color = "var(--cursor-icon-secondary)";
            }), M.addEventListener("mouseover", N => {
              N.currentTarget.style.background = "var(--cursor-bg-tertiary)", N.currentTarget.style.color = "var(--cursor-icon-primary)";
            }), M.style.setProperty("font-size", "12px"), Wn(() => Lr(M, "update-notification-xmark " + ni.asClassName(Iey))), S;
          }
        })), Wn(S => {
          var k = !!h(),
            w = !h(),
            T = o() ? "30px" : "16px";
          return k !== S.e && y.classList.toggle("update-notification-outer-container-left", S.e = k), w !== S.t && y.classList.toggle("update-notification-outer-container-right", S.t = w), T !== S.a && ((S.a = T) != null ? y.style.setProperty("bottom", T) : y.style.removeProperty("bottom")), S;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), y;
      }
    });
  },
  J3x = () => {
    const t = as(),
      e = t.productService.version,
      n = xC(t.uiOverlayService.isTestingChangelogComponent),
      i = () => {
        const a = e.split(".");
        return a.length >= 2 ? `${a[0]}.${a[1]}` : e;
      },
      r = vt(() => n() ? "Agent is here. New clean look. Sonnet 3.7. MCP and more." : e in _Lt ? _Lt[e] : i() in _Lt ? _Lt[i()] : ""),
      s = Eey("workbench.parts.statusbar", t.window, t.workbenchLayoutService),
      o = xC(t.updateNotificationService.shouldShowReleaseNotes);
    return Ie(Bt, {
      get when() {
        return n() || o() && r() !== "";
      },
      get children() {
        var a = K3x(),
          l = a.firstChild,
          c = l.firstChild,
          u = c.firstChild,
          d = u.firstChild,
          h = d.firstChild,
          p = u.nextSibling,
          f = c.nextSibling;
        return Ka(l, Y3x), u.style.setProperty("display", "flex"), u.style.setProperty("align-items", "center"), u.style.setProperty("gap", "6px"), d.style.setProperty("white-space", "nowrap"), d.style.setProperty("overflow", "hidden"), d.style.setProperty("text-overflow", "ellipsis"), d.style.setProperty("font-size", "10px"), d.style.setProperty("font-weight", "500"), d.style.setProperty("opacity", "0.5"), d.style.setProperty("color", "var(--vscode-editor-foreground)"), je(d, i, null), p.addEventListener("click", g => {
          g.stopPropagation(), t.updateNotificationService.setShouldShowReleaseNotes(!1);
        }), p.addEventListener("mouseout", g => g.currentTarget.style.background = "transparent"), p.addEventListener("mouseover", g => g.currentTarget.style.background = "var(--vscode-toolbar-hoverBackground)"), Ka(p, Q3x), f.style.setProperty("font-size", "11px"), f.style.setProperty("color", "var(--vscode-foreground)"), f.style.setProperty("line-height", "135%"), f.style.setProperty("margin-bottom", "6px"), f.style.setProperty("letter-spacing", "0.066px"), f.style.setProperty("user-select", "text"), je(f, r), je(l, Ie(dl, {
          onClick: g => {
            (async () => {
              let b = st.parse("https://changelog.cursor.com");
              t.productService.version.includes("nightly") && (b = st.parse("https://changelog.cursor.com/?nightly=true")), g.stopPropagation(), g.preventDefault();
              try {
                await t.openerService.open(b, {
                  fromUserGesture: !0
                });
              } catch (y) {
                console.error(y);
              }
              t.updateNotificationService.setShouldShowReleaseNotes(!1);
            })();
          },
          children: "View changelog"
        }), null), Wn(g => {
          var _ = s() ? "30px" : "8px",
            b = {
              ...X3x,
              "margin-bottom": "2px"
            },
            y = ni.asClassName(Iey);
          return _ !== g.e && ((g.e = _) != null ? a.style.setProperty("bottom", _) : a.style.removeProperty("bottom")), g.t = Ka(c, b, g.t), y !== g.a && Lr(p, g.a = y), g;
        }, {
          e: void 0,
          t: void 0,
          a: void 0
        }), a;
      }
    });
  };
function eNx(t, e) {
  return mC(() => [Ie(Z3x, {}), Ie(J3x, {})], t, e);
}
E(), Lt(), ss(), Vi(), Iv(), Oa(), Wm(), r7(), ug(), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.closeSidebar",
      title: xt(3925, "Close Primary Side Bar"),
      category: Zi.View,
      f1: !0,
      precondition: ft.and(wMe, FE.toNegated())
    });
  }
  run(t) {
    t.get(Td).setPartHidden(!0, "workbench.parts.sidebar");
  }
});
var tNx = class extends ln {
  constructor() {
    super({
      id: "workbench.action.focusSideBar",
      title: xt(3926, "Focus into Primary Side Bar"),
      category: Zi.View,
      f1: !0,
      keybinding: {
        weight: 200,
        when: FE.toNegated(),
        primary: dt.CtrlCmd | Xe.Digit0
      },
      precondition: FE.toNegated()
    });
  }
  async run(t) {
    const e = t.get(Td),
      n = t.get(jO);
    e.isVisible("workbench.parts.sidebar") || e.setPartHidden(!1, "workbench.parts.sidebar"), n.getActivePaneComposite(0)?.focus();
  }
};
Ht(tNx);
var bWn = class extends qsn {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super("workbench.parts.sidebar", {
      hasTitle: !0,
      borderWidth: () => this.getColor(dxt) || this.getColor(Id) ? 1 : 0
    }, bWn.activeViewletSettingsKey, $qf.bindTo(c), gVe.bindTo(c), "sideBar", "viewlet", png, $xl, t, e, n, i, r, s, o, a, l, c, u, h, p, f, d), this.configurationService = d, this._solidConstantsRenderDisposable = this._register(new ei()), this.minimumWidth = 214, this.maximumWidth = Number.POSITIVE_INFINITY, this.minimumHeight = 0, this.maximumHeight = Number.POSITIVE_INFINITY, this.priority = U8t.Low, this.activityBarPart = this._register(this.instantiationService.createInstance(Ofe, this)), this.rememberActivityBarVisiblePosition(), this._register(d.onDidChangeConfiguration(_ => {
      _.affectsConfiguration("workbench.activityBar.location") && this.onDidChangeActivityBarLocation();
    }));
    const g = this.layoutService.onDidLayoutMainContainer(() => {
      this._solidConstantsRenderDisposable.value = eNx(this.layoutService.activeContainer, this.instantiationService), g.dispose();
    });
  }
  get snap() {
    return !0;
  }
  get preferredWidth() {
    const t = this.getActivePaneComposite();
    if (!t) return;
    const e = t.getOptimalWidth();
    if (typeof e == "number") return Math.max(e, 300);
  }
  onDidChangeActivityBarLocation() {
    this.activityBarPart.hide(), this.updateCompositeBar();
    const t = this.getActiveComposite()?.getId();
    t && this.onTitleAreaUpdate(t), this.shouldShowActivityBar() && this.activityBarPart.show(), this.rememberActivityBarVisiblePosition();
  }
  updateStyles() {
    super.updateStyles();
    const t = Pd(this.getContainer());
    t.style.backgroundColor = this.getColor(NMe) || "", t.style.color = this.getColor(sDi) || "";
    const e = this.getColor(dxt) || this.getColor(Id),
      n = this.layoutService.getSideBarPosition() === 0;
    t.style.borderRightWidth = e && n ? "1px" : "", t.style.borderRightStyle = e && n ? "solid" : "", t.style.borderRightColor = n && e || "", t.style.borderLeftWidth = e && !n ? "1px" : "", t.style.borderLeftStyle = e && !n ? "solid" : "", t.style.borderLeftColor = n ? "" : e || "", t.style.outlineColor = this.getColor(oDi) ?? "";
  }
  layout(t, e, n, i) {
    this.layoutService.isVisible("workbench.parts.sidebar") && super.layout(t, e, n, i);
  }
  getTitleAreaDropDownAnchorAlignment() {
    return this.layoutService.getSideBarPosition() === 0 ? V3e.LEFT : V3e.RIGHT;
  }
  createCompositeBar() {
    return this.instantiationService.createInstance(aio, this.getCompositeBarOptions(), this.partId, this, !1);
  }
  getCompositeBarOptions() {
    return {
      partContainerClass: "sidebar",
      pinnedViewContainersKey: Ofe.pinnedViewContainersKey,
      placeholderViewContainersKey: Ofe.placeholderViewContainersKey,
      viewContainersWorkspaceStateKey: Ofe.viewContainersWorkspaceStateKey,
      icon: !0,
      orientation: hM.HORIZONTAL,
      recomputeSizes: !0,
      activityHoverOptions: {
        position: () => this.getCompositeBarPosition() === hQ.BOTTOM ? $u.ABOVE : $u.BELOW
      },
      fillExtraContextMenuActions: t => {
        if (this.getCompositeBarPosition() === hQ.TITLE) {
          const e = this.getViewsSubmenuAction();
          e && (t.push(new Qh()), t.push(e));
        }
      },
      compositeSize: 0,
      iconSize: 16,
      overflowActionSize: 30,
      colors: t => ({
        activeBackgroundColor: t.getColor(NMe),
        inactiveBackgroundColor: t.getColor(NMe),
        activeBorderBottomColor: t.getColor(Lxl),
        activeForegroundColor: t.getColor(cxt),
        inactiveForegroundColor: t.getColor(Oxl),
        badgeBackground: t.getColor(dct),
        badgeForeground: t.getColor(hct),
        dragAndDropBorder: t.getColor(Fxl)
      }),
      compact: !0
    };
  }
  shouldShowCompositeBar() {
    const t = this.configurationService.getValue("workbench.activityBar.location");
    return t === "top" || t === "bottom";
  }
  shouldShowActivityBar() {
    return this.shouldShowCompositeBar() ? !1 : this.configurationService.getValue("workbench.activityBar.location") !== "hidden";
  }
  getCompositeBarPosition() {
    switch (this.configurationService.getValue("workbench.activityBar.location")) {
      case "top":
        return hQ.TOP;
      case "bottom":
        return hQ.BOTTOM;
      case "hidden":
      case "default":
      default:
        return hQ.TITLE;
    }
  }
  rememberActivityBarVisiblePosition() {
    const t = this.configurationService.getValue("workbench.activityBar.location");
    t !== "hidden" && this.storageService.store("workbench.activityBar.location", t, 0, 0);
  }
  getRememberedActivityBarVisiblePosition() {
    switch (this.storageService.get("workbench.activityBar.location", 0)) {
      case "top":
        return "top";
      case "bottom":
        return "bottom";
      default:
        return "default";
    }
  }
  getPinnedPaneCompositeIds() {
    return this.shouldShowCompositeBar() ? super.getPinnedPaneCompositeIds() : this.activityBarPart.getPinnedPaneCompositeIds();
  }
  getVisiblePaneCompositeIds() {
    return this.shouldShowCompositeBar() ? super.getVisiblePaneCompositeIds() : this.activityBarPart.getVisiblePaneCompositeIds();
  }
  getPaneCompositeIds() {
    return this.shouldShowCompositeBar() ? super.getPaneCompositeIds() : this.activityBarPart.getPaneCompositeIds();
  }
  async focusActivityBar() {
    this.configurationService.getValue("workbench.activityBar.location") === "hidden" && (await this.configurationService.updateValue("workbench.activityBar.location", this.getRememberedActivityBarVisiblePosition()), this.onDidChangeActivityBarLocation()), this.shouldShowCompositeBar() ? this.focusCompositeBar() : (this.layoutService.isVisible("workbench.parts.activitybar") || this.layoutService.setPartHidden(!1, "workbench.parts.activitybar"), this.activityBarPart.show(!0));
  }
  toJSON() {
    return {
      type: "workbench.parts.sidebar"
    };
  }
};
bWn.activeViewletSettingsKey = "workbench.sidebar.activeviewletid", bWn = Ae([F(0, $r), F(1, yi), F(2, Og), F(3, Td), F(4, Nl), F(5, iv), F(6, _n), F(7, Ul), F(8, KS), F(9, Dr), F(10, nd), F(11, fi), F(12, Db), F(13, Zr), F(14, Pr)], bWn), Ht(class extends ln {
  constructor() {
    super({
      id: T2g,
      title: xt(3935, "Toggle Activity Bar Visibility")
    });
  }
  run(t) {
    const e = t.get(Td),
      n = t.get(fi),
      i = t.get(yi);
    try {
      if (!e.getContainer(Ut, "workbench.parts.activitybar")) throw new Error();
    } catch {
      return n.updateValue("workbench.activityBar.location", void 0), t.get(ud).confirm({
        message: "Please quit and reopen for the activity bar to be displayed vertically.",
        type: "info"
      }), Promise.resolve();
    }
    const r = i.get("workbench.activityBar.location", 0);
    let s;
    switch (r) {
      case "top":
        s = "top";
        break;
      case "bottom":
        s = "bottom";
        break;
      default:
        s = "default";
        break;
    }
    const o = n.getValue("workbench.activityBar.location") === "hidden" ? s : "hidden";
    return n.updateValue("workbench.activityBar.location", o);
  }
}), E(), qn(), Ns(), ba(), Eo(), ur(), kt(), wu(), er(), Ip(), jl(), wr(), L2(), E(), ut(), ut(), ut(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Fm(), ju(), qn(), CR(), Xn(), mp(), vs(), Ve(), na(), dO(), Ble(), Zms(), Qpe(), c5(), zx(), E();
var nNx = "workbench.action.openAutomationsEditor",
  iNx = "ide_automations_tab_no_search";
fdt(), d3n(), Qqe(), j4(), mTt(), rye(), E(), pN(), WG(), oBe();
import { jsx as xey } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rNx(t) {
  return _l(eDe) ? xey(sNx, {
    ...t
  }) : null;
}
function sNx({
  agentId: t,
  isOnScreen: e
}) {
  return OFl(t) && !e ? xey(yau, {}) : null;
}
Pw(), Vo(), BF(), lNn(), XD(), qut(), uss(), E(), zat();
function Aey(t) {
  const e = t.get(Txi, -1);
  if (e === void 0) return !0;
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    return !0;
  }
  if (typeof n != "object" || n === null || !("subtitle" in n)) return !0;
  const {
    subtitle: i
  } = n;
  return typeof i == "object" && i !== null && "timestamp" in i && typeof i.timestamp == "boolean" ? i.timestamp : !0;
}
function oNx(t, e) {
  return t.onDidChangeValue(-1, Txi, e);
}
E();
var yWn = 6,
  aNx = [{
    key: "today",
    label: "Today"
  }, {
    key: "yesterday",
    label: "Yesterday"
  }, {
    key: "last_7_days",
    label: "Last 7 Days"
  }, {
    key: "last_30_days",
    label: "Last 30 Days"
  }, {
    key: "older",
    label: "Older"
  }],
  cer = [{
    key: "pinned",
    label: "Pinned"
  }, ...aNx, {
    key: "archived",
    label: "Archived"
  }];
function lNx(t) {
  const e = new Date(t);
  return `${e.getFullYear()}-${e.getMonth()}-${e.getDate()}`;
}
function Rey({
  updatedAt: t,
  now: e
}) {
  const i = (e - t) / (1e3 * 60 * 60 * 24),
    r = new Date(t),
    s = new Date(e);
  if (r.getFullYear() === s.getFullYear() && r.getMonth() === s.getMonth() && r.getDate() === s.getDate()) return "today";
  const a = new Date(e);
  return a.setDate(a.getDate() - 1), r.getFullYear() === a.getFullYear() && r.getMonth() === a.getMonth() && r.getDate() === a.getDate() ? "yesterday" : i < 7 ? "last_7_days" : i < 30 ? "last_30_days" : "older";
}
SQl(), tDe(), Eac(), L1v(), E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), x0(), Lt(), wWl(), Vo(), FF(), l5i(), HNi(), Pw(), E(), Rt(), SQl();
import { useCallback as cNx } from "./react-runtime/react/esm-index-production.js";
import { jsx as cZe, jsxs as uNx } from "./react-runtime/react/esm-jsx-runtime-production.js";
var dNx = [{
  value: "cloud",
  label: "Cloud",
  icon: "cloud"
}, {
  value: "local",
  label: "Local",
  icon: "laptop"
}];
function hNx({
  filterActive: t
}) {
  return cZe(mn.Trigger, {
    children: cZe(Cs, {
      content: cZe(to, {
        title: "Filter by Environment"
      }),
      placement: "top",
      sameAxisOnly: !0,
      children: cZe(co, {
        "aria-label": "Filter by Environment",
        icon: "list-filter",
        size: "sm",
        tone: t ? "accent" : void 0
      })
    })
  });
}
function pNx({
  option: t,
  isSelected: e,
  onSelect: n
}) {
  const i = cNx(() => {
    n(t.value);
  }, [t.value, n]);
  return cZe(mn.CheckboxItem, {
    checked: e,
    closeOnSelect: !1,
    indicator: "check",
    leading: cZe($t, {
      name: t.icon
    }),
    onChange: i,
    children: t.label
  });
}
function mNx({
  selectedValues: t,
  onToggleValue: e
}) {
  const n = _Ql(t);
  return uNx(mn, {
    children: [cZe(hNx, {
      filterActive: !n.isAllSelected
    }), cZe(mn.Content, {
      "aria-label": "Environment filters",
      placement: "top-end",
      children: cZe(mn.Section, {
        children: dNx.map(i => cZe(pNx, {
          isSelected: RRt(n, i.value),
          onSelect: e,
          option: i
        }, i.value))
      })
    })]
  });
}
E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Rt(), _i(), x0(), Vo(), FF();
var fNx = Ct("<i>"),
  gNx = Ct("<div class=agent-sidebar-cell-icon-hover>"),
  vNx = Ct("<input type=text class=agent-sidebar-cell-rename-input>"),
  _Nx = Ct("<span class=agent-sidebar-cell-shortcut>"),
  bNx = Ct("<div class=agent-sidebar-cell-trailing-icon>"),
  yNx = Ct("<div class=agent-sidebar-cell-actions>"),
  SNx = Ct("<div class=agent-sidebar-cell><div class=agent-sidebar-cell-leading><div><div class=agent-sidebar-cell-icon-default></div></div><div class=agent-sidebar-cell-content-wrapper><div class=agent-sidebar-cell-content></div></div></div><div class=agent-sidebar-cell-trailing><div class=agent-sidebar-cell-trailing-content>"),
  kNx = Ct("<span>");
function ift(t) {
  return (() => {
    var e = fNx();
    return Wn(n => {
      var i = `cursor-icon ui-icon ${t.class ?? ""}`,
        r = {
          "--cursor-icon-content": `"${ane(t.name, t.variant)}"`,
          "--icon-size": `${t.size ?? 14}px`
        };
      return i !== n.e && Lr(e, n.e = i), n.t = Ka(e, r, n.t), n;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })();
}
var Pey = L3({
  lastShownTime: () => 0,
  setLastShownTime: () => {}
});
function Aan(t) {
  const e = () => t.isTertiary ? "agent-sidebar-cell-text tertiary" : "agent-sidebar-cell-text",
    n = () => t.isTertiary ? "tertiary" : "",
    i = as(),
    r = DT(Pey),
    {
      showHover: s,
      hideHover: o,
      hoverWidget: a
    } = OF(500);
  let l, c;
  jn(() => {
    a() && r.setLastShownTime(Date.now());
  });
  const u = () => {
      if (t.onMouseEnter?.(), !l || !c) return;
      const h = c.scrollWidth > c.clientWidth;
      if (!t.hoverContent && !h) return;
      const f = i.workbenchLayoutService.getSideBarPosition() === 0 ? $u.LEFT : $u.RIGHT,
        _ = Date.now() - r.lastShownTime() < 500 ? 0 : void 0;
      s({
        content: t.hoverContent ?? t.name,
        target: l,
        appearance: {
          compact: !0
        },
        position: {
          hoverPosition: f
        }
      }, _);
    },
    d = () => {
      o();
    };
  return (() => {
    var h = SNx(),
      p = h.firstChild,
      f = p.firstChild,
      g = f.firstChild,
      _ = f.nextSibling,
      b = _.firstChild,
      y = p.nextSibling,
      S = y.firstChild;
    return h.addEventListener("mouseleave", d), h.addEventListener("mouseenter", u), h.addEventListener("contextmenu", k => t.onContextMenu?.(k)), h.addEventListener("dblclick", k => {
      t.onDblClick && (k.preventDefault(), k.stopPropagation(), t.onDblClick());
    }), h.addEventListener("click", k => t.onClick?.(k)), td(k => {
      l = k, k && t.dragRef && t.dragRef(k);
    }, h), je(g, () => t.icon), je(f, Ie(Bt, {
      get when() {
        return t.hoverIcon;
      },
      get children() {
        var k = gNx();
        return je(k, () => t.hoverIcon), k;
      }
    }), null), je(b, Ie(Bt, {
      get when() {
        return t.isRenaming;
      },
      get fallback() {
        return (() => {
          var k = kNx(),
            w = c;
          return typeof w == "function" ? td(w, k) : c = k, je(k, () => t.name), Wn(() => Lr(k, e())), k;
        })();
      },
      get children() {
        var k = vNx();
        k.addEventListener("mousedown", T => T.stopPropagation()), k.addEventListener("dblclick", T => T.stopPropagation()), k.addEventListener("click", T => T.stopPropagation()), k.addEventListener("blur", () => t.onRenameBlur?.()), k.addEventListener("keydown", T => t.onRenameKeyDown?.(T)), k.addEventListener("input", T => t.onRenameValueChange?.(T.currentTarget.value));
        var w = t.setRenameInputRef;
        return typeof w == "function" ? td(w, k) : t.setRenameInputRef = k, Wn(() => k.value = t.renameValue ?? ""), k;
      }
    })), je(y, Ie(Bt, {
      get when() {
        return t.shortcutLabel !== void 0;
      },
      get children() {
        var k = _Nx();
        return je(k, () => t.shortcutLabel), k;
      }
    }), S), je(y, Ie(Bt, {
      get when() {
        return t.trailingIcon;
      },
      get children() {
        var k = bNx();
        return je(k, () => t.trailingIcon), k;
      }
    }), S), je(S, () => t.trailingContent), je(y, Ie(Bt, {
      get when() {
        return t.hoverActions;
      },
      get children() {
        var k = yNx();
        return je(k, () => t.hoverActions), k;
      }
    }), null), Wn(k => {
      var w = !!t.dragRef,
        T = t.isSelected ? "true" : "false",
        I = t.isHighlighted ? "true" : "false",
        A = t.showTrailingContentAtRest ? "true" : "false",
        P = t.hoverActions ? "true" : "false",
        M = t.hoverIcon ? "true" : "false",
        N = t.isRenaming ? "true" : "false",
        O = `agent-sidebar-cell-icon ${n()}`;
      return w !== k.e && So(h, "draggable", k.e = w), T !== k.t && So(h, "data-selected", k.t = T), I !== k.a && So(h, "data-highlighted", k.a = I), A !== k.o && So(h, "data-trailing-content-at-rest", k.o = A), P !== k.i && So(h, "data-has-hover-actions", k.i = P), M !== k.n && So(h, "data-has-hover-icon", k.n = M), N !== k.s && So(h, "data-renaming", k.s = N), O !== k.h && Lr(f, k.h = O), k;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0
    }), h;
  })();
}
E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), x0(), Lt(), g$(), c5(), Vo(), FF(), o_();
var wNx = Ct('<svg class=agent-sidebar-update-button-spinner width=13 height=13 viewBox="0 0 16 16"fill=none aria-hidden=true><circle class=agent-sidebar-update-button-spinner-track cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 fill=none></circle><circle class=agent-sidebar-update-button-spinner-fill cx=8 cy=8 r=6 stroke=currentColor stroke-width=1.5 stroke-dasharray="6.03 31.67"stroke-linecap=round fill=none>'),
  CNx = Ct("<button class=agent-sidebar-update-button type=button><span class=agent-sidebar-update-button-label>"),
  TNx = D(4746, null);
function ENx(t) {
  return t === void 0 ? TNx : D(4747, null, t);
}
var INx = D(4748, null),
  Mey = D(4749, null),
  Dey = D(4750, null),
  xNx = 300,
  duu = ys(!1),
  huu = ys(void 0),
  uer = ys(void 0),
  ANx = ys(null, (t, e, n) => {
    const i = t(uer);
    i !== void 0 && clearTimeout(i), e(duu, !0), e(uer, n.armRestartTimer());
  });
function RNx() {
  const t = as(),
    {
      showHover: e,
      hideHover: n
    } = OF(100),
    i = Hp();
  i.set(huu, ws(() => Qxn(t.updateService.state)));
  const r = ja(i, duu),
    s = f => i.set(duu, f),
    o = ja(i, huu),
    a = f => i.set(huu, f),
    l = t.updateService.onStateChange(f => {
      a(Qxn(f));
    });
  Zn(() => {
    l.dispose();
  });
  const c = vt(() => o() !== void 0),
    u = pXt("ide_update_ux_exp", "variant", () => c()),
    d = vt(() => c() && u() === "sidebar");
  jn(() => {
    if (!r()) return;
    const f = t.lifecycleService.onShutdownVeto(() => s(!1)),
      g = t.lifecycleService.onBeforeShutdownError(() => s(!1));
    Zn(() => {
      f.dispose(), g.dispose();
    });
  });
  let h = !1;
  Zn(() => {
    h = !0;
    const f = i.get(uer);
    f !== void 0 && (clearTimeout(f), i.set(uer, void 0));
  });
  const p = f => {
    f.stopPropagation(), f.preventDefault(), !r() && (i.set(ANx, {
      armRestartTimer: () => setTimeout(() => {
        h || (i.set(uer, void 0), t.commandService.executeCommand(LQs, "agent_sidebar").then(g => {
          g === "restartSkipped" && !h && s(!1);
        }).catch(() => {
          h || s(!1);
        }));
      }, xNx)
    }), n());
  };
  return Ie(Bt, {
    get when() {
      return d();
    },
    get children() {
      var f = CNx(),
        g = f.firstChild;
      return f.addEventListener("click", p), f.addEventListener("mouseleave", () => n()), f.addEventListener("mouseenter", _ => {
        e({
          target: _.currentTarget,
          content: r() ? INx : ENx(o()),
          appearance: {
            compact: !0,
            showPointer: !0
          },
          position: {
            hoverPosition: $u.ABOVE
          }
        });
      }), je(f, Ie(Bt, {
        get when() {
          return r();
        },
        get children() {
          return wNx();
        }
      }), g), je(g, () => r() ? Dey : Mey), Wn(_ => {
        var b = r() ? "true" : "false",
          y = r() ? Dey : Mey,
          S = r() ? "true" : "false";
        return b !== _.e && So(f, "data-installing", _.e = b), y !== _.t && So(f, "aria-label", _.t = y), S !== _.a && So(f, "aria-busy", _.a = S), _;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), f;
    }
  });
}
var PNx = Ct("<span class=agent-sidebar-footer-private-inference role=img data-private-inference-indicator>"),
  MNx = Ct("<img alt>"),
  DNx = Ct("<span class=agent-sidebar-footer-avatar-badge>"),
  NNx = Ct("<div class=agent-sidebar-footer-avatar-slot><div class=agent-sidebar-footer-avatar>"),
  LNx = Ct("<span class=agent-sidebar-footer-avatar-initials>"),
  ONx = Ct("<span class=agent-sidebar-footer-name>"),
  FNx = Ct('<div class=agent-sidebar-footer-plan-row><span class="agent-sidebar-footer-plan agent-sidebar-footer-plan--with-adornment">'),
  BNx = Ct("<div class=agent-sidebar-footer-text>"),
  UNx = Ct('<div class=agent-sidebar-footer-skeletons><span class="agent-sidebar-footer-skeleton agent-sidebar-footer-skeleton--name"></span><span class="agent-sidebar-footer-skeleton agent-sidebar-footer-skeleton--plan">'),
  jNx = Ct("<span class=agent-sidebar-footer-plan>"),
  $Nx = Ct("<div class=agent-sidebar-footer>"),
  HNx = "Cursor",
  Ney = D(4745, null);
function WNx() {
  const t = as(),
    e = $Ni(),
    n = t.reactiveStorageService,
    i = t.cursorAuthenticationService,
    [r, s] = Yt(a5i),
    [o, a] = Yt(!1),
    [l, c] = Yt(n.applicationUserPersistentStorage.isEnterprise ?? !1);
  return jn(() => {
    const d = n.onChangeEffectManuallyDisposed({
      deps: [() => n.applicationUserPersistentStorage.isEnterprise],
      onChange: () => {
        c(n.applicationUserPersistentStorage.isEnterprise ?? !1);
      }
    });
    Zn(() => d.dispose());
  }), jn(() => {
    if (!e.signedIn()) {
      s(a5i), a(!1);
      return;
    }
    let d = !1;
    a(!0), (async () => {
      const h = await EWl(i);
      d || (s(h), a(!1));
    })(), Zn(() => {
      d = !0;
    });
  }), vt(() => {
    const d = r(),
      h = e.displayEmail().trim(),
      p = d.displayName.length > 0 ? d.displayName : h.length > 0 ? h : HNx,
      f = kWl({
        membershipType: e.membershipType(),
        subscriptionStatus: e.subscriptionStatus(),
        isEnterpriseTeam: l(),
        teamName: d.teamName
      });
    return {
      signedIn: e.signedIn(),
      displayName: p,
      planLabel: f,
      profilePictureUrl: d.pictureUrl,
      initials: eiv(p),
      isProfilePending: e.signedIn() && o()
    };
  });
}
function Ley() {
  const {
    showHover: t,
    hideHover: e
  } = OF(100);
  return (() => {
    var n = PNx();
    return n.addEventListener("mouseleave", () => e()), n.addEventListener("mouseenter", i => t({
      target: i.currentTarget,
      content: Ney,
      appearance: {
        compact: !0,
        showPointer: !0
      },
      position: {
        hoverPosition: $u.ABOVE
      }
    })), So(n, "aria-label", Ney), je(n, Ie(ift, {
      name: "lock",
      variant: "outline",
      size: 12
    })), n;
  })();
}
function GNx(t) {
  const [e, n] = Yt(!1);
  jn(() => {
    t.src, n(!1);
  });
  const i = () => !!t.src && !e();
  return (() => {
    var r = NNx(),
      s = r.firstChild;
    return je(s, Ie(Bt, {
      get when() {
        return i();
      },
      get fallback() {
        return (() => {
          var o = LNx();
          return je(o, () => t.initials), o;
        })();
      },
      get children() {
        var o = MNx();
        return o.addEventListener("error", () => n(!0)), Wn(() => So(o, "src", t.src)), o;
      }
    })), je(r, Ie(Bt, {
      get when() {
        return t.badge;
      },
      get children() {
        var o = DNx();
        return je(o, () => t.badge), o;
      }
    }), null), Wn(() => So(s, "data-pending", t.isPending ? "true" : void 0)), r;
  })();
}