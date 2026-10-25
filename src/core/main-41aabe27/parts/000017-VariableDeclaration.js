var wC,
  EC,
  bC,
  RC,
  CC,
  IC,
  AC,
  MC,
  yc,
  co,
  gk,
  wc = g({
    "themeMainService.js"() {
      "use strict";

      p(), $n(), re(), j(), oe(), ot(), ze(), ne(), Cr(), gt(), X8e(), Q8e(), eWe(), U8(), $8(), wC = "theme", EC = "themeBackground", bC = "windowSplash", RC = "windowSplashWorkspaceOverride", CC = "glassSplash", IC = "glass.theme.settingsId", AC = "glass.theme.detectColorScheme", MC = new Map([["Cursor Dark High Contrast", "cursor-dark-high-contrast"], ["Cursor Light High Contrast", "cursor-light-high-contrast"]]), (e => {
        e.DETECT_COLOR_SCHEME = "window.autoDetectColorScheme", e.DETECT_HC = "window.autoDetectHighContrast", e.SYSTEM_COLOR_THEME = "window.systemColorTheme";
      })(yc || (yc = {})), co = Q("themeMainService"), gk = class extends Y {
        constructor(e, t, n) {
          super(), this.stateService = e, this.configurationService = t, this.environmentMainService = n, this._onDidChangeColorScheme = this._register(new N()), this.onDidChangeColorScheme = this._onDidChangeColorScheme.event, this.glassWindows = new WeakSet(), this.windowVibrancyState = new WeakMap(), this.windowGlassMaterialState = new WeakMap(), Be || this._register(this.configurationService.onDidChangeConfiguration(r => {
            (r.affectsConfiguration(yc.SYSTEM_COLOR_THEME) || r.affectsConfiguration(yc.DETECT_COLOR_SCHEME)) && this.updateSystemColorTheme();
          })), this.updateSystemColorTheme(), this._register(O.fromNodeEventEmitter(Gt.nativeTheme, "updated")(() => this._onDidChangeColorScheme.fire(this.getColorScheme())));
        }
        updateSystemColorTheme() {
          if (q && this.resolveIsGlass()) {
            if (this.glassDetectColorScheme()) Gt.nativeTheme.themeSource = "system";else {
              const e = this.getGlassThemeForVibrancy({
                isGlass: !0
              });
              Gt.nativeTheme.themeSource = j8(e) ? "light" : "dark";
            }
            return;
          }
          if (Be || this.detectColorScheme()) Gt.nativeTheme.themeSource = "system";else switch (this.configurationService.getValue(yc.SYSTEM_COLOR_THEME)) {
            case "dark":
              Gt.nativeTheme.themeSource = "dark";
              break;
            case "light":
              Gt.nativeTheme.themeSource = "light";
              break;
            case "auto":
              switch (this.getPreferredBaseTheme() ?? this.getStoredBaseTheme()) {
                case Bt.VS:
                  Gt.nativeTheme.themeSource = "light";
                  break;
                case Bt.VS_DARK:
                  Gt.nativeTheme.themeSource = "dark";
                  break;
                default:
                  Gt.nativeTheme.themeSource = "system";
              }
              break;
            default:
              Gt.nativeTheme.themeSource = "system";
              break;
          }
        }
        getColorScheme(e) {
          const t = this.resolveIsGlass(e);
          if (q && t) {
            const n = Gt.nativeTheme.shouldUseInvertedColorScheme || Gt.nativeTheme.shouldUseHighContrastColors;
            if (this.glassDetectColorScheme()) return {
              dark: Gt.nativeTheme.shouldUseDarkColors,
              highContrast: n
            };
            const r = this.getStoredGlassThemeForVibrancy();
            if (r !== void 0) return {
              dark: !j8(r),
              highContrast: n || tWe(r)
            };
            const s = this.getStoredBaseTheme();
            switch (s) {
              case Bt.VS:
                return {
                  dark: !1,
                  highContrast: n
                };
              case Bt.VS_DARK:
                return {
                  dark: !0,
                  highContrast: n
                };
              case Bt.HC_BLACK:
                return {
                  dark: !0,
                  highContrast: !0
                };
              case Bt.HC_LIGHT:
                return {
                  dark: !1,
                  highContrast: !0
                };
              default:
                return s;
            }
          }
          if (ee) {
            if (Gt.nativeTheme.shouldUseHighContrastColors) return {
              dark: Gt.nativeTheme.shouldUseInvertedColorScheme,
              highContrast: !0
            };
          } else if (q) {
            if (Gt.nativeTheme.shouldUseInvertedColorScheme || Gt.nativeTheme.shouldUseHighContrastColors) return {
              dark: Gt.nativeTheme.shouldUseDarkColors,
              highContrast: !0
            };
          } else if (Be && Gt.nativeTheme.shouldUseHighContrastColors) return {
            dark: !0,
            highContrast: !0
          };
          return {
            dark: Gt.nativeTheme.shouldUseDarkColors,
            highContrast: !1
          };
        }
        getOSColorScheme() {
          return Z8e({
            isWindows: ee,
            isMacintosh: q,
            isLinux: Be
          }, {
            shouldUseDarkColors: Gt.nativeTheme.shouldUseDarkColors,
            shouldUseHighContrastColors: Gt.nativeTheme.shouldUseHighContrastColors,
            shouldUseInvertedColorScheme: Gt.nativeTheme.shouldUseInvertedColorScheme,
            themeSource: Gt.nativeTheme.themeSource,
            macOSInterfaceStyleIsDark: q && Gt.systemPreferences.getUserDefault("AppleInterfaceStyle", "string") === "Dark"
          });
        }
        getGlassThemeForVibrancy(e) {
          const t = this.resolveIsGlass(e);
          if (q && t) {
            const r = this.getColorScheme({
              isGlass: t
            });
            if (r.highContrast) return r.dark ? "cursor-dark-high-contrast" : "cursor-light-high-contrast";
            const s = this.getStoredGlassThemeForVibrancy();
            if (s !== void 0) return s;
            const i = this.getStoredGlassBaseTheme();
            return i !== void 0 ? this.toGlassThemeForVibrancy(i) : this.toGlassThemeForVibrancy(this.getStoredBaseTheme());
          }
          const n = this.getPreferredBaseTheme({
            isGlass: t
          }) ?? this.getStoredBaseTheme();
          return this.toGlassThemeForVibrancy(n);
        }
        toGlassThemeForVibrancy(e) {
          switch (e) {
            case Bt.VS:
              return "cursor-light";
            case Bt.VS_DARK:
              return "cursor-dark";
            case Bt.HC_BLACK:
              return "cursor-dark-high-contrast";
            case Bt.HC_LIGHT:
              return "cursor-light-high-contrast";
            default:
              return e;
          }
        }
        getStoredGlassBaseTheme() {
          return this.getStoredGlassSplash()?.baseTheme ?? this.getStoredBaseTheme();
        }
        getStoredGlassSplash() {
          return this.stateService.getItem(CC);
        }
        getGlassSplashOrDefault() {
          const e = this.getStoredGlassSplash();
          return e || {
            baseTheme: this.getStoredGlassBaseTheme(),
            background: this.getBackgroundColor({
              isGlass: !0
            })
          };
        }
        setWindowGlassMode(e, t) {
          t ? this.glassWindows.add(e) : (this.glassWindows.delete(e), this.windowVibrancyState.delete(e), this.windowGlassMaterialState.delete(e), ee && e.setBackgroundMaterial("none")), this.updateSystemColorTheme();
        }
        isWindowGlassMode(e) {
          return this.glassWindows.has(e);
        }
        getPreferredBaseTheme(e) {
          const t = this.resolveIsGlass(e);
          if (q && t) return;
          const n = this.getColorScheme({
            isGlass: t
          });
          if (this.configurationService.getValue(yc.DETECT_HC) && n.highContrast) return n.dark ? Bt.HC_BLACK : Bt.HC_LIGHT;
          if (this.detectColorScheme()) return n.dark ? Bt.VS_DARK : Bt.VS;
        }
        resolveIsGlass(e) {
          return e?.isGlass !== void 0 ? e.isGlass : this.environmentMainService.args?.glass === !0 || uo().some(t => this.isWindowGlassMode(t));
        }
        getBackgroundColor(e) {
          if (this.resolveIsGlass(e)) {
            const r = this.getStoredGlassSplash();
            return r?.background ? r.background : x8(this.getStoredGlassBaseTheme());
          }
          const t = this.getPreferredBaseTheme(e),
            n = this.getStoredBaseTheme();
          if (t === void 0 || t === n) {
            const r = this.stateService.getItem(EC, null);
            if (r) return r;
          }
          return x8(t ?? n);
        }
        getStoredBaseTheme() {
          switch (this.stateService.getItem(wC, Bt.VS_DARK).split(" ")[0]) {
            case Bt.VS:
              return Bt.VS;
            case Bt.HC_BLACK:
              return Bt.HC_BLACK;
            case Bt.HC_LIGHT:
              return Bt.HC_LIGHT;
            default:
              return Bt.VS_DARK;
          }
        }
        detectColorScheme() {
          return this.configurationService.getValue(yc.DETECT_COLOR_SCHEME) ?? yC;
        }
        glassDetectColorScheme() {
          return this.stateService.getItem(AC, V8);
        }
        glassStoredSettingsId() {
          return this.stateService.getItem(IC, void 0);
        }
        getStoredGlassThemeForVibrancy() {
          if (this.glassDetectColorScheme()) return nWe(this.glassStoredSettingsId(), {
            dark: Gt.nativeTheme.shouldUseDarkColors,
            highContrast: Gt.nativeTheme.shouldUseInvertedColorScheme || Gt.nativeTheme.shouldUseHighContrastColors
          });
          const e = this.getStoredGlassSplash();
          if (e !== void 0) return this.toGlassThemeForVibrancy(e.baseTheme);
          const t = this.glassStoredSettingsId();
          if (t === void 0) return;
          const n = MC.get(t);
          return n !== void 0 ? n : t.toLowerCase().includes("light") ? "cursor-light" : "cursor-dark";
        }
        saveWindowSplash(e, t, n) {
          const r = typeof e == "number" ? this.isGlassWindow(e) : this.environmentMainService.args?.glass === !0,
            s = q && r ? this.getColorScheme({
              isGlass: r
            }) : void 0,
            i = this.updateWindowSplashOverride(t, n);
          if (this.stateService.setItems(bn([{
            key: wC,
            data: n.baseTheme
          }, {
            key: EC,
            data: n.colorInfo.background
          }, {
            key: bC,
            data: n
          }, i ? {
            key: RC,
            data: i
          } : void 0])), typeof e == "number" && this.updateBackgroundColor(e, n), this.updateSystemColorTheme(), s !== void 0) {
            const a = this.getColorScheme({
              isGlass: r
            });
            (s.dark !== a.dark || s.highContrast !== a.highContrast) && this._onDidChangeColorScheme.fire(a);
          }
        }
        saveGlassSplash(e, t) {
          const {
              splash: n,
              glassPreference: r
            } = t,
            s = typeof e == "number" ? this.isGlassWindow(e) : this.environmentMainService.args?.glass === !0,
            i = q && s ? this.getColorScheme({
              isGlass: s
            }) : void 0,
            a = [{
              key: CC,
              data: n
            }];
          if (r !== void 0 && a.push({
            key: AC,
            data: r.detectColorScheme
          }, {
            key: IC,
            data: r.settingsId
          }), this.stateService.setItems(a), typeof e == "number" && this.updateGlassBackgroundColor(e, n.background), this.updateSystemColorTheme(), i !== void 0) {
            const o = this.getColorScheme({
              isGlass: s
            });
            (i.dark !== o.dark || i.highContrast !== o.highContrast) && this._onDidChangeColorScheme.fire(o);
          }
        }
        isGlassWindow(e) {
          for (const t of uo()) if (t.id === e) return this.isWindowGlassMode(t);
          return !1;
        }
        updateWindowSplashOverride(e, t) {
          let n,
            r = !1;
          if (e) {
            n = {
              ...this.getWindowSplashOverride()
            };
            const [s, i] = n.layoutInfo?.auxiliarySideBarWidth ?? [0, []];
            if (t.layoutInfo?.auxiliarySideBarWidth) s !== t.layoutInfo.auxiliarySideBarWidth && (typeof n.layoutInfo.auxiliarySideBarWidth > "u" ? n.layoutInfo.auxiliarySideBarWidth = [t.layoutInfo.auxiliarySideBarWidth, i] : n.layoutInfo.auxiliarySideBarWidth[0] = t.layoutInfo.auxiliarySideBarWidth, r = !0), i.includes(e.id) || (i.push(e.id), r = !0);else {
              const a = i.indexOf(e.id);
              a > -1 && (i.splice(a, 1), r = !0);
            }
          }
          return r ? n : void 0;
        }
        updateBackgroundColor(e, t) {
          for (const n of uo()) if (n.id === e) {
            if (this.isWindowGlassMode(n)) {
              const r = this.getGlassThemeForVibrancy({
                isGlass: !0
              });
              if (q) this.windowVibrancyState.set(n, H8(n, r, this.windowVibrancyState.get(n), t.colorInfo.background));else if (ee) {
                n.setVibrancy(null), this.windowVibrancyState.delete(n);
                const s = Ap(r),
                  i = this.windowGlassMaterialState.has(n),
                  a = i ? this.windowGlassMaterialState.get(n) : void 0;
                s === "none" ? ((!i || a !== "none") && n.setBackgroundMaterial("none"), n.setBackgroundColor(t.colorInfo.background), this.windowGlassMaterialState.set(n, "none")) : ((!i || a !== "mica") && n.setBackgroundMaterial("mica"), n.setBackgroundColor(Mp(r)), this.windowGlassMaterialState.set(n, "mica"));
              } else n.setVibrancy(null), n.setBackgroundColor(t.colorInfo.background), this.windowVibrancyState.delete(n), this.windowGlassMaterialState.delete(n);
            } else n.setBackgroundColor(t.colorInfo.background), this.windowVibrancyState.delete(n), this.windowGlassMaterialState.delete(n);
            break;
          }
        }
        updateGlassBackgroundColor(e, t) {
          for (const n of uo()) {
            if (n.id !== e || !this.isWindowGlassMode(n)) continue;
            const r = this.getGlassThemeForVibrancy({
              isGlass: !0
            });
            if (q) this.windowVibrancyState.set(n, H8(n, r, this.windowVibrancyState.get(n), t));else if (ee) {
              n.setVibrancy(null), this.windowVibrancyState.delete(n);
              const s = Ap(r),
                i = this.windowGlassMaterialState.has(n),
                a = i ? this.windowGlassMaterialState.get(n) : void 0;
              s === "none" ? ((!i || a !== "none") && n.setBackgroundMaterial("none"), n.setBackgroundColor(t), this.windowGlassMaterialState.set(n, "none")) : ((!i || a !== "mica") && n.setBackgroundMaterial("mica"), n.setBackgroundColor(Mp(r)), this.windowGlassMaterialState.set(n, "mica"));
            } else n.setVibrancy(null), n.setBackgroundColor(t), this.windowVibrancyState.delete(n), this.windowGlassMaterialState.delete(n);
            break;
          }
        }
        getWindowSplash(e) {
          const t = this.stateService.getItem(bC);
          if (!t?.layoutInfo) return t;
          let n;
          if (e) {
            const [r, s] = this.getWindowSplashOverride().layoutInfo.auxiliarySideBarWidth ?? [0, []];
            s.includes(e.id) && (n = r);
          }
          return {
            ...t,
            layoutInfo: {
              ...t.layoutInfo,
              auxiliarySideBarWidth: typeof n == "number" ? n : 0
            }
          };
        }
        getWindowSplashOverride() {
          return this.stateService.getItem(RC, {
            layoutInfo: {
              auxiliarySideBarWidth: [0, []]
            }
          });
        }
      }, gk = W([w(0, _r), w(1, lt), w(2, je)], gk);
    }
  });
function q8(e, t) {
  return t !== void 0 ? `${e} \xB7 ${Y8e(t)}` : Q8;
}
function fk(e) {
  return !!e.workspaceUri;
}
function K8(e) {
  return !!e.folderUri;
}
function z8(e) {
  return !!e.fileUri;
}
function rWe(e, t) {
  if (ni) return !1;
  const n = Ec(e, t),
    r = e.getValue("window");
  return r?.menuStyle === "native" ? !(!q && !n) : r?.menuStyle === "custom" ? !1 : n;
}
function sWe(e, t) {
  return ni ? !1 : q ? !0 : rWe(e, t);
}
function iWe(e) {
  const t = e.getValue("window.menuBarVisibility");
  return t === "default" || t === "compact" && sWe(e) || q && yR ? "classic" : t;
}
function Ec(e, t) {
  return t || (t = PC(e)), t === "native";
}
function PC(e, t) {
  if (ni) return "custom";
  const n = e.getValue("window");
  if (n) {
    if (_k(n, t) || q && n.nativeFullScreen === !1) return "native";
    const i = n.titleBarStyle;
    if (i === "native" || i === "custom") return "custom";
  }
  return "custom";
}
function _k(e, t) {
  return (t?.isMacintosh ?? q) && t?.isGlassWindow !== !0 && e?.nativeTabs === !0;
}
function Y8(e, t) {
  const n = e.getValue("window");
  return _k(n, t);
}
function aWe(e) {
  if (ni || q || PC(e) === "native") return "native";
  const n = e.getValue("window")?.controlsStyle;
  return n === "custom" || n === "hidden" ? n : "native";
}
function J8(e, t) {
  if (ni || Ec(e) || Be && t?.isGlassWindow === !0) return !1;
  if (!q) {
    const n = aWe(e);
    if (n === "custom" || n === "hidden") return !1;
  }
  return !0;
}
function X8(e, t) {
  const n = e.getValue("window");
  return !n || typeof n.nativeFullScreen != "boolean" || _k(n, t) ? !0 : n.nativeFullScreen !== !1;
}
function oWe(e) {
  if (typeof e != "object" || e === null) return !1;
  const t = Object.getOwnPropertyDescriptor(e, "ok")?.value;
  return t === !0 ? Object.getOwnPropertyDescriptor(e, "value") !== void 0 : t === !1 ? typeof Object.getOwnPropertyDescriptor(e, "error")?.value == "string" : !1;
}
function NC(e = 0) {
  return Math.pow(1.2, e);
}
var Pp,
  Q8,
  Z8,
  DC,
  OC,
  Fi = g({
    "window.js"() {
      "use strict";

      p(), oe(), SC(), Pp = {
        WIDTH: 400,
        WIDTH_WITH_VERTICAL_PANEL: 600,
        WIDTH_GLASS: 500,
        HEIGHT: 270,
        HEIGHT_GLASS: 520
      }, Q8 = "Cursor Agents", Z8 = 35, DC = {
        width: 1280,
        height: 800
      }, OC = {
        width: 1024,
        height: 768
      };
    }
  });
import cWe from "electron";
var lo,
  eW,
  Np = g({
    "window.js"() {
      "use strict";

      p(), Fi(), lo = function (e = 1) {
        return {
          width: DC.width,
          height: DC.height,
          mode: e
        };
      }, eW = function () {
        const e = OC.width,
          t = OC.height,
          n = cWe.screen.getPrimaryDisplay().workArea,
          r = Math.max(n.x + n.width / 2 - e / 2, 0),
          s = Math.max(n.y + n.height / 2 - t / 2, 0);
        return {
          x: r,
          y: s,
          width: e,
          height: t,
          mode: 1
        };
      };
    }
  });
import vk from "electron";
function lWe(e, t) {
  const {
    glass: n,
    classic: r,
    ...s
  } = e;
  return {
    ...s,
    _: [],
    glass: t,
    classic: !t
  };
}
function Tk(e, t, n, r) {
  const s = e.get(co),
    i = e.get(Qe),
    a = e.get(lt),
    o = e.get(je),
    l = a.getValue("window"),
    d = o.args["enable-smoke-test-driver"],
    u = q8(i.nameShort, L8({
      rawRemoteDebuggingPortSwitch: vk.app.commandLine.getSwitchValue("remote-debugging-port"),
      applicationName: i.applicationName
    })),
    m = {
      backgroundColor: s.getBackgroundColor({
        isGlass: n.isGlassWindow === !0
      }),
      minWidth: n.isGlassWindow === !0 ? Pp.WIDTH_GLASS : Pp.WIDTH,
      minHeight: Pp.HEIGHT,
      title: n.isGlassWindow === !0 ? u : i.nameLong,
      show: !d && n.hideBecauseShadowWindow === !1 && t.mode !== 0 && t.mode !== 3,
      x: t.x,
      y: t.y,
      width: t.width,
      height: t.height,
      webPreferences: {
        ...r,
        enableWebSQL: !1,
        spellcheck: !1,
        zoomFactor: NC(t.zoomLevel ?? l?.zoomLevel),
        autoplayPolicy: "user-gesture-required",
        enableBlinkFeatures: "HighlightAPI",
        sandbox: !0,
        enableDeprecatedPaste: !0,
        webviewTag: !0
      },
      experimentalDarkMode: !0
    };
  if (n.isGlassWindow === !0 && (m.minHeight = Pp.HEIGHT_GLASS, m.hasShadow = !0, q && (m.show = !1)), n.isGlassWindow === !0 || n.glassVibrancy === !0) if (m.hasShadow = !0, q) {
    const T = s.getGlassThemeForVibrancy({
        isGlass: !0
      }),
      S = pk(T);
    S !== void 0 && (m.backgroundColor = hk(T), m.vibrancy = S, m.visualEffectState = "active");
  } else if (ee) {
    const T = s.getGlassThemeForVibrancy({
        isGlass: !0
      }),
      S = Ap(T);
    m.backgroundMaterial = S, m.backgroundColor = S === "mica" ? Mp(T) : s.getBackgroundColor({
      isGlass: !0
    });
  } else n.isGlassWindow === !0 && (m.backgroundColor = s.getBackgroundColor({
    isGlass: !0
  }));
  if (n.glassVibrancy === !0 && (m.show = !1, m.resizable = !1, m.maximizable = !1, m.fullscreenable = !1, typeof t.width == "number" && t.width > 0 && (m.minWidth = Math.max(m.minWidth ?? 0, t.width), m.maxWidth = t.width), m.glassDeferShow = !0), Be ? m.icon = L(o.appRoot, "resources/linux/code.png") : ee && !o.isBuilt && (m.icon = L(o.appRoot, "resources/win32/code_150x150.png")), q && (m.acceptFirstMouse = !0, l?.clickThroughInactive === !1 && (m.acceptFirstMouse = !1)), n?.disableFullscreen ? m.fullscreen = !1 : q && !X8(a, n) && (m.fullscreenable = !1), Y8(a, n) && (m.tabbingIdentifier = i.nameShort), !Ec(a, n?.forceNativeTitlebar ? "native" : PC(a, n)) && (m.titleBarStyle = "hidden", q || (m.frame = !1), J8(a, n))) if (q) m.titleBarOverlay = !0;else {
    const S = s.getWindowSplash(void 0)?.colorInfo.titleBarBackground ?? s.getBackgroundColor({
        isGlass: n.isGlassWindow === !0
      }),
      k = Ip.fromHex(S).isDarker() ? "#FFFFFF" : "#000000";
    m.titleBarOverlay = {
      height: 29,
      color: S,
      symbolColor: k
    };
  }
  return m;
}
function LC(e) {
  let t,
    n = Number.MIN_VALUE;
  for (const r of e) r.lastFocusTime > n && (n = r.lastFocusTime, t = r);
  return t;
}
function uo() {
  return vk.BrowserWindow.getAllWindows().filter(e => !e.webContents.isOffscreen());
}
var dt,
  kk,
  gt = g({
    "windows.js"() {
      "use strict";

      p(), O8(), be(), oe(), ot(), SC(), ze(), ne(), ht(), wc(), Fi(), Np(), dt = Q("windowsMainService"), (e => {
        function t(r, s, i = vk.screen.getAllDisplays()) {
          if (r.trace(`window#validateWindowState: validating window state on ${i.length} display(s)`, s), typeof s.x != "number" || typeof s.y != "number" || typeof s.width != "number" || typeof s.height != "number") {
            r.trace("window#validateWindowState: unexpected type of state values");
            return;
          }
          if (s.width <= 0 || s.height <= 0) {
            r.trace("window#validateWindowState: unexpected negative values");
            return;
          }
          if (i.length === 1) {
            const d = n(i[0]);
            if (r.trace("window#validateWindowState: single monitor working area", d), d) {
              let u = function () {
                !s || typeof s.x != "number" || typeof s.y != "number" || !d || (s.x < d.x && (s.x = d.x), s.y < d.y && (s.y = d.y));
              };
              var a = u;
              u(), s.width > d.width && (s.width = d.width), s.height > d.height && (s.height = d.height), s.x > d.x + d.width - 128 && (s.x = d.x + d.width - s.width), s.y > d.y + d.height - 128 && (s.y = d.y + d.height - s.height), u();
            }
            return s;
          }
          if (s.display && s.mode === 3) {
            const d = i.find(u => u.id === s.display);
            if (d && typeof d.bounds?.x == "number" && typeof d.bounds?.y == "number") {
              r.trace("window#validateWindowState: restoring fullscreen to previous display");
              const u = lo(3);
              return u.x = d.bounds.x, u.y = d.bounds.y, u;
            }
          }
          let o, l;
          try {
            o = vk.screen.getDisplayMatching({
              x: s.x,
              y: s.y,
              width: s.width,
              height: s.height
            }), l = n(o), r.trace("window#validateWindowState: multi-monitor working area", l);
          } catch (d) {
            r.error("window#validateWindowState: error finding display for window state", d);
          }
          if (o && l && s.x + s.width > l.x && s.y + s.height > l.y && s.x < l.x + l.width && s.y < l.y + l.height) return s;
          r.trace("window#validateWindowState: state is outside of the multi-monitor working area");
        }
        e.validateWindowState = t;
        function n(r) {
          if (r.workArea.width > 0 && r.workArea.height > 0) return r.workArea;
          if (r.bounds.width > 0 && r.bounds.height > 0) return r.bounds;
        }
      })(kk || (kk = {}));
    }
  });
import xs from "electron";
var ft,
  ps,
  Vt = g({
    "lifecycleMainService.js"() {
      "use strict";

      p(), gr(), le(), re(), j(), oe(), Ii(), tt(), ne(), te(), Cr(), ze(), gt(), ft = Q("lifecycleMainService"), ps = class extends Y {
        constructor(e, t, n) {
          super(), this.logService = e, this.stateService = t, this.environmentMainService = n, this._onBeforeShutdown = this._register(new N()), this.onBeforeShutdown = this._onBeforeShutdown.event, this._onWillShutdown = this._register(new N()), this.onWillShutdown = this._onWillShutdown.event, this._onWillLoadWindow = this._register(new N()), this.onWillLoadWindow = this._onWillLoadWindow.event, this._onBeforeCloseWindow = this._register(new N()), this.onBeforeCloseWindow = this._onBeforeCloseWindow.event, this._quitRequested = !1, this._wasRestarted = !1, this._phase = 1, this.windowToCloseRequest = new Set(), this.oneTimeListenerTokenGenerator = 0, this.windowCounter = 0, this.pendingQuitPromise = void 0, this.pendingQuitPromiseResolve = void 0, this.pendingWillShutdownPromise = void 0, this.mapWindowIdToPendingUnload = new Map(), this.phaseWhen = new Map(), this.relaunchHandler = void 0, this.shutdownHangWatchdogService = void 0, this._processExitWatchdog = this._register(new Ot()), this.resolveRestarted(), this.when(2).then(() => this.registerListeners());
        }
        get quitRequested() {
          return this._quitRequested;
        }
        get wasRestarted() {
          return this._wasRestarted;
        }
        get phase() {
          return this._phase;
        }
        resolveRestarted() {
          this._wasRestarted = !!this.stateService.getItem(ps.QUIT_AND_RESTART_KEY), this._wasRestarted && this.stateService.removeItem(ps.QUIT_AND_RESTART_KEY);
        }
        registerListeners() {
          const e = () => {
            this._quitRequested || (this.trace("Lifecycle#app.on(before-quit)"), this._quitRequested = !0, this.trace("Lifecycle#onBeforeShutdown.fire()"), this._onBeforeShutdown.fire(), q && this.windowCounter === 0 && this.fireOnWillShutdown(1));
          };
          xs.app.addListener("before-quit", e);
          const t = () => {
            this.trace("Lifecycle#app.on(window-all-closed)"), (this._quitRequested || !q) && xs.app.quit();
          };
          xs.app.addListener("window-all-closed", t), xs.app.once("will-quit", n => {
            this.trace("Lifecycle#app.on(will-quit) - begin"), n.preventDefault(), this.fireOnWillShutdown(1).finally(() => {
              this.trace("Lifecycle#app.on(will-quit) - after fireOnWillShutdown"), this.resolvePendingQuitPromise(!1), xs.app.removeListener("before-quit", e), xs.app.removeListener("window-all-closed", t), this.trace("Lifecycle#app.on(will-quit) - calling app.quit()"), xs.app.quit();
            });
          });
        }
        fireOnWillShutdown(e) {
          if (this.pendingWillShutdownPromise) return this.pendingWillShutdownPromise;
          const t = this.logService,
            n = e === 1 ? this.shutdownHangWatchdogService : void 0;
          this.trace("Lifecycle#onWillShutdown.fire()");
          const r = async () => {
            const s = [],
              i = {};
            this._onWillShutdown.fire({
              reason: e,
              join(a, o) {
                t.trace(`Lifecycle#onWillShutdown - begin '${a}'`);
                const l = Date.now(),
                  d = n ? n.wrapJoiner(a, o) : o;
                s.push(d.finally(() => {
                  const u = Date.now() - l;
                  i[a] = Math.max(i[a] ?? 0, u), t.trace(`Lifecycle#onWillShutdown - end '${a}' (${u}ms)`);
                }));
              }
            });
            try {
              await Zn.settled(s);
            } catch (a) {
              this.logService.error(a);
            }
            try {
              this.stateService.setItem(ps.LAST_SHUTDOWN_JOINER_TIMINGS_KEY, i);
            } catch (a) {
              this.logService.error("Lifecycle#onWillShutdown - failed to persist joiner timings", a);
            }
            try {
              await this.stateService.close();
            } catch (a) {
              this.logService.error(a);
            }
          };
          return this.pendingWillShutdownPromise = n ? n.wrapFireOnWillShutdown(r) : r(), this.pendingWillShutdownPromise;
        }
        consumeLastShutdownJoinerTimings() {
          try {
            const e = this.stateService.getItem(ps.LAST_SHUTDOWN_JOINER_TIMINGS_KEY);
            return e && this.stateService.removeItem(ps.LAST_SHUTDOWN_JOINER_TIMINGS_KEY), e;
          } catch (e) {
            this.logService.error("Lifecycle#consumeLastShutdownJoinerTimings - failed to read joiner timings", e);
            return;
          }
        }
        set phase(e) {
          if (e < this.phase) throw new Error("Lifecycle cannot go backwards");
          if (this._phase === e) return;
          this.trace(`lifecycle (main): phase changed (value: ${e})`), this._phase = e;
          const t = this.phaseWhen.get(this._phase);
          t && (t.open(), this.phaseWhen.delete(this._phase));
        }
        async when(e) {
          if (e <= this._phase) return;
          let t = this.phaseWhen.get(e);
          t || (t = new ed(), this.phaseWhen.set(e, t)), await t.wait();
        }
        registerWindow(e) {
          const t = new Te();
          this.windowCounter++, t.add(e.onWillLoad(r => this._onWillLoadWindow.fire({
            window: e,
            workspace: r.workspace,
            reason: r.reason
          })));
          let n = e.win && t.add(O.fromNodeEventEmitter(e.win, "close")(r => {
            const s = e.id;
            if (this.windowToCloseRequest.has(s)) {
              this.windowToCloseRequest.delete(s);
              return;
            }
            this.trace(`Lifecycle#window.on('close') - window ID ${e.id}`), r.preventDefault(), this.unload(e, 1).then(i => {
              if (i) {
                this.windowToCloseRequest.delete(s);
                return;
              }
              this.windowToCloseRequest.add(s), this.trace(`Lifecycle#onBeforeCloseWindow.fire() - window ID ${s}`), this._onBeforeCloseWindow.fire(e), e.close();
            });
          }));
          t.add(e.onDidClose(() => {
            this.trace(`Lifecycle#window.on('closed') - window ID ${e.id}`), this.windowCounter--, t.dispose(), this.windowCounter === 0 && (!q || this._quitRequested) && this.fireOnWillShutdown(1);
          }));
        }
        registerAuxWindow(e) {
          const t = Hl(e.win),
            n = new Te();
          n.add(O.fromNodeEventEmitter(t, "close")(r => {
            this.trace(`Lifecycle#auxWindow.on('close') - window ID ${e.id}`), this._quitRequested && (this.trace("Lifecycle#auxWindow.on('close') - preventDefault() because quit requested"), r.preventDefault());
          })), n.add(O.fromNodeEventEmitter(t, "closed")(() => {
            this.trace(`Lifecycle#auxWindow.on('closed') - window ID ${e.id}`), n.dispose();
          }));
        }
        async reload(e, t) {
          (await this.unload(e, 3)) || e.reload(t);
        }
        unload(e, t) {
          const n = this.mapWindowIdToPendingUnload.get(e.id);
          if (n) return n;
          const r = this.doUnload(e, t).finally(() => {
            this.mapWindowIdToPendingUnload.delete(e.id);
          });
          return this.mapWindowIdToPendingUnload.set(e.id, r), r;
        }
        async doUnload(e, t) {
          if (!e.isReady) return !1;
          this.trace(`Lifecycle#unload() - window ID ${e.id}`);
          const n = this._quitRequested ? 2 : t,
            r = await this.onBeforeUnloadWindowInRenderer(e, n);
          return r ? (this.trace(`Lifecycle#unload() - veto in renderer (window ID ${e.id})`), this.handleWindowUnloadVeto(r)) : (await this.onWillUnloadWindowInRenderer(e, n), !1);
        }
        handleWindowUnloadVeto(e) {
          return e ? (this.resolvePendingQuitPromise(!0), this._quitRequested = !1, this.stateService.removeItem(ps.QUIT_AND_RESTART_KEY), !0) : !1;
        }
        resolvePendingQuitPromise(e) {
          this.pendingQuitPromiseResolve && (this.pendingQuitPromiseResolve(e), this.pendingQuitPromiseResolve = void 0, this.pendingQuitPromise = void 0), e && this._processExitWatchdog.clear();
        }
        onBeforeUnloadWindowInRenderer(e, t) {
          return new Promise(n => {
            const r = this.oneTimeListenerTokenGenerator++,
              s = `vscode:ok${r}`,
              i = `vscode:cancel${r}`,
              a = d => {
                ke.removeListener(s, o), ke.removeListener(i, l), n(d);
              },
              o = () => {
                a(!1);
              },
              l = () => {
                a(!0);
              };
            ke.on(s, o), ke.on(i, l), e.send("vscode:onBeforeUnload", {
              okChannel: s,
              cancelChannel: i,
              reason: t
            });
          });
        }
        onWillUnloadWindowInRenderer(e, t) {
          return new Promise(n => {
            const s = `vscode:reply${this.oneTimeListenerTokenGenerator++}`;
            ke.once(s, () => n()), e.send("vscode:onWillUnload", {
              replyChannel: s,
              reason: t
            });
          });
        }
        quit(e) {
          return this.doQuit(e).then(t => {
            if (!t && e) try {
              if (ee) {
                const n = Ci();
                n !== process.cwd() && process.chdir(n);
              }
            } catch (n) {
              this.logService.error(n);
            }
            return t;
          });
        }
        doQuit(e) {
          return this.trace(`Lifecycle#quit() - begin (willRestart: ${e})`), this.pendingQuitPromise ? (this.trace("Lifecycle#quit() - returning pending quit promise"), this.pendingQuitPromise) : (e && this.stateService.setItem(ps.QUIT_AND_RESTART_KEY, !0), this._processExitWatchdog.value = this.shutdownHangWatchdogService?.armProcessExitWatchdog(), this.pendingQuitPromise = new Promise(t => {
            this.pendingQuitPromiseResolve = t, this.trace("Lifecycle#quit() - calling app.quit()"), xs.app.quit();
          }), this.pendingQuitPromise);
        }
        trace(e) {
          this.environmentMainService.args["enable-smoke-test-driver"] ? this.logService.info(e) : this.logService.trace(e);
        }
        setRelaunchHandler(e) {
          this.relaunchHandler = e;
        }
        setShutdownHangWatchdogService(e) {
          this.shutdownHangWatchdogService = e;
        }
        async relaunch(e) {
          this.trace("Lifecycle#relaunch()");
          const t = process.argv.slice(1);
          if (e?.addArgs && t.push(...e.addArgs), e?.removeArgs) for (const s of e.removeArgs) {
            const i = t.indexOf(s);
            i >= 0 && t.splice(i, 1);
          }
          const n = () => {
            this.relaunchHandler?.handleRelaunch(e) || (this.trace("Lifecycle#relaunch() - calling app.relaunch()"), xs.app.relaunch({
              args: t
            }));
          };
          xs.app.once("quit", n), (await this.quit(!0)) && xs.app.removeListener("quit", n);
        }
        async kill(e) {
          this.trace("Lifecycle#kill()"), await this.fireOnWillShutdown(2), await Promise.race([Rn(1e3), (async () => {
            for (const t of uo()) if (t && !t.isDestroyed()) {
              let n;
              t.webContents && !t.webContents.isDestroyed() ? n = new Promise(r => t.once("closed", r)) : n = Promise.resolve(), t.destroy(), await n;
            }
          })()]), xs.app.exit(e);
        }
      }, ps.QUIT_AND_RESTART_KEY = "lifecycle.quitAndRestart", ps.LAST_SHUTDOWN_JOINER_TIMINGS_KEY = "lifecycle.lastShutdownJoinerTimings", ps = W([w(0, Z), w(1, _r), w(2, je)], ps);
    }
  });
function UC() {
  return {
    fileBytes: 0,
    walBytes: 0,
    freeBytes: 0,
    categories: []
  };
}