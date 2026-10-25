function cGx() {
  const t = as(),
    e = xC(t.uiOverlayService.githubConnectModal),
    n = () => {
      t.uiOverlayService.closeGithubConnectModal();
    },
    i = () => {
      const s = t.instantiationService.invokeFunction(o => o.get(XS));
      Promise.resolve(s.openGithubConnectUrl()).finally(() => {
        n();
      });
    },
    r = s => ({
      "--cursor-icon-content": `"${s}"`,
      "font-size": "22px"
    });
  return Ie(Bt, {
    get when() {
      return e();
    },
    children: s => Ie(rDe, {
      closeModal: n,
      center: !0,
      backOpacity: .2,
      xOpacity: .5,
      extras: {
        style: {
          width: "340px",
          padding: "24px"
        }
      },
      get children() {
        var o = oGx(),
          a = o.firstChild,
          l = a.firstChild,
          c = l.nextSibling,
          u = c.nextSibling,
          d = a.nextSibling,
          h = d.nextSibling;
        return o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "column"), o.style.setProperty("align-items", "center"), o.style.setProperty("text-align", "center"), o.style.setProperty("gap", "12px"), a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("justify-content", "center"), a.style.setProperty("gap", "10px"), a.style.setProperty("color", "var(--vscode-foreground)"), c.style.setProperty("opacity", "0.4"), c.style.setProperty("font-size", "13px"), c.style.setProperty("letter-spacing", "2px"), d.style.setProperty("font-size", "16px"), d.style.setProperty("font-weight", "600"), d.style.setProperty("color", "var(--vscode-foreground)"), je(d, () => s().title), h.style.setProperty("font-size", "13px"), h.style.setProperty("line-height", "1.4"), h.style.setProperty("color", "var(--vscode-descriptionForeground)"), je(o, Ie(Xp, {
          title: "",
          type: "primary",
          get codicon() {
            return yt.github;
          },
          onClick: i,
          style: {
            width: "100%",
            "justify-content": "center",
            "margin-top": "4px",
            padding: "8px 12px"
          },
          codiconStyle: {
            "font-size": "14px"
          },
          get children() {
            var p = sGx();
            return p.style.setProperty("font-size", "13px"), je(p, () => s().connectLabel), p;
          }
        }), null), Wn(p => {
          var f = r(aGx),
            g = r(lGx);
          return p.e = Ka(l, f, p.e), p.t = Ka(u, g, p.t), p;
        }, {
          e: void 0,
          t: void 0
        }), o;
      }
    })
  });
}
E(), ut(), ut(), ut(), ut(), ut(), _i(), Xk(), SE(), Vo(), nut();
var uGx = Ct("<img alt>"),
  dGx = Ct('<div><div><div>Connect Cursor to Your Phone</div><div><svg viewBox="0 0 29 29"width=145 height=145 shape-rendering=crispEdges role=img aria-label="QR code linking to https://apps.apple.com/app/cursor/id6767085653"><path d="M0 0h7v1H0zM8 0h3v1H8zM12 0h1v1H12zM14 0h2v1H14zM17 0h3v1H17zM22 0h7v1H22zM0 1h1v1H0zM6 1h1v1H6zM8 1h1v1H8zM10 1h1v1H10zM14 1h1v1H14zM18 1h1v1H18zM22 1h1v1H22zM28 1h1v1H28zM0 2h1v1H0zM2 2h3v1H2zM6 2h1v1H6zM10 2h1v1H10zM12 2h2v1H12zM18 2h3v1H18zM22 2h1v1H22zM24 2h3v1H24zM28 2h1v1H28zM0 3h1v1H0zM2 3h3v1H2zM6 3h1v1H6zM8 3h3v1H8zM13 3h1v1H13zM15 3h1v1H15zM17 3h1v1H17zM19 3h1v1H19zM22 3h1v1H22zM24 3h3v1H24zM28 3h1v1H28zM0 4h1v1H0zM2 4h3v1H2zM6 4h1v1H6zM9 4h1v1H9zM12 4h6v1H12zM19 4h1v1H19zM22 4h1v1H22zM24 4h3v1H24zM28 4h1v1H28zM0 5h1v1H0zM6 5h1v1H6zM19 5h2v1H19zM22 5h1v1H22zM28 5h1v1H28zM0 6h7v1H0zM8 6h1v1H8zM10 6h1v1H10zM12 6h1v1H12zM14 6h1v1H14zM16 6h1v1H16zM18 6h1v1H18zM20 6h1v1H20zM22 6h7v1H22zM8 7h2v1H8zM11 7h4v1H11zM17 7h3v1H17zM0 8h1v1H0zM2 8h2v1H2zM5 8h3v1H5zM9 8h1v1H9zM11 8h2v1H11zM15 8h4v1H15zM22 8h1v1H22zM25 8h1v1H25zM27 8h2v1H27zM1 9h1v1H1zM3 9h2v1H3zM9 9h4v1H9zM16 9h1v1H16zM19 9h4v1H19zM24 9h1v1H24zM28 9h1v1H28zM1 10h1v1H1zM4 10h1v1H4zM6 10h1v1H6zM9 10h1v1H9zM16 10h2v1H16zM21 10h2v1H21zM24 10h1v1H24zM26 10h2v1H26zM0 11h6v1H0zM10 11h2v1H10zM15 11h1v1H15zM28 11h1v1H28zM0 12h1v1H0zM2 12h2v1H2zM6 12h1v1H6zM8 12h2v1H8zM11 12h3v1H11zM17 12h1v1H17zM23 12h1v1H23zM25 12h2v1H25zM0 13h1v1H0zM2 13h1v1H2zM5 13h1v1H5zM7 13h4v1H7zM15 13h1v1H15zM17 13h3v1H17zM22 13h1v1H22zM26 13h3v1H26zM0 14h4v1H0zM6 14h3v1H6zM10 14h2v1H10zM13 14h1v1H13zM16 14h1v1H16zM19 14h1v1H19zM22 14h1v1H22zM26 14h3v1H26zM2 15h1v1H2zM5 15h1v1H5zM7 15h1v1H7zM9 15h1v1H9zM14 15h1v1H14zM18 15h3v1H18zM24 15h1v1H24zM27 15h1v1H27zM0 16h3v1H0zM6 16h1v1H6zM8 16h2v1H8zM11 16h1v1H11zM13 16h2v1H13zM16 16h1v1H16zM19 16h3v1H19zM24 16h2v1H24zM27 16h1v1H27zM2 17h4v1H2zM8 17h1v1H8zM12 17h2v1H12zM15 17h1v1H15zM17 17h1v1H17zM21 17h1v1H21zM23 17h1v1H23zM25 17h3v1H25zM0 18h1v1H0zM2 18h2v1H2zM5 18h2v1H5zM8 18h4v1H8zM13 18h1v1H13zM15 18h3v1H15zM20 18h2v1H20zM24 18h1v1H24zM26 18h1v1H26zM3 19h2v1H3zM8 19h1v1H8zM10 19h1v1H10zM15 19h4v1H15zM23 19h1v1H23zM26 19h1v1H26zM1 20h2v1H1zM6 20h1v1H6zM8 20h2v1H8zM13 20h14v1H13zM8 21h1v1H8zM11 21h1v1H11zM14 21h1v1H14zM16 21h1v1H16zM18 21h1v1H18zM20 21h1v1H20zM24 21h5v1H24zM0 22h7v1H0zM8 22h4v1H8zM13 22h2v1H13zM16 22h1v1H16zM19 22h2v1H19zM22 22h1v1H22zM24 22h2v1H24zM27 22h1v1H27zM0 23h1v1H0zM6 23h1v1H6zM8 23h1v1H8zM12 23h5v1H12zM18 23h1v1H18zM20 23h1v1H20zM24 23h2v1H24zM28 23h1v1H28zM0 24h1v1H0zM2 24h3v1H2zM6 24h1v1H6zM10 24h3v1H10zM15 24h3v1H15zM20 24h5v1H20zM26 24h1v1H26zM0 25h1v1H0zM2 25h3v1H2zM6 25h1v1H6zM8 25h2v1H8zM11 25h1v1H11zM14 25h5v1H14zM20 25h2v1H20zM24 25h2v1H24zM28 25h1v1H28zM0 26h1v1H0zM2 26h3v1H2zM6 26h1v1H6zM8 26h4v1H8zM13 26h2v1H13zM16 26h1v1H16zM18 26h1v1H18zM20 26h2v1H20zM23 26h1v1H23zM26 26h1v1H26zM28 26h1v1H28zM0 27h1v1H0zM6 27h1v1H6zM11 27h3v1H11zM20 27h2v1H20zM23 27h3v1H23zM27 27h1v1H27zM0 28h7v1H0zM8 28h2v1H8zM11 28h1v1H11zM13 28h2v1H13zM16 28h1v1H16zM18 28h3v1H18zM23 28h1v1H23zM27 28h1v1H27z"fill=#000000></path></svg></div><div>Scan to download Cursor for iOS and steer your agents from anywhere'),
  hGx = "https://cursor.com/mobile-launch-in-app-ad-modal-dark.png",
  pGx = "https://cursor.com/mobile-launch-in-app-ad-modal-light.png";
function mGx() {
  const t = as(),
    e = t.workbenchEnvironmentService.isGlass === !0,
    n = xC(t.uiOverlayService.steerFromCloudModal),
    i = () => {
      t.uiOverlayService.closeSteerFromCloudModal();
    },
    [r, s] = Yt(she(t.themeService.getColorTheme().type));
  jn(() => {
    const l = t.themeService.onDidColorThemeChange(c => {
      s(she(c.type));
    });
    Zn(() => {
      l.dispose();
    });
  });
  const [o, a] = Yt(!1);
  return jn(() => {
    n(), r(), a(!1);
  }), Ie(Bt, {
    get when() {
      return !e && n();
    },
    get children() {
      return Ie(rDe, {
        closeModal: i,
        center: !0,
        backOpacity: .2,
        xOpacity: .5,
        extras: {
          style: {
            width: "340px",
            padding: "0",
            overflow: "hidden"
          }
        },
        get children() {
          var l = dGx(),
            c = l.firstChild,
            u = c.firstChild,
            d = u.nextSibling,
            h = d.firstChild,
            p = h.firstChild,
            f = d.nextSibling;
          return l.style.setProperty("display", "flex"), l.style.setProperty("flex-direction", "column"), je(l, Ie(Bt, {
            get when() {
              return !o();
            },
            get children() {
              var g = uGx();
              return g.addEventListener("error", () => a(!0)), So(g, "draggable", !1), g.style.setProperty("width", "100%"), g.style.setProperty("height", "120px"), g.style.setProperty("object-fit", "cover"), g.style.setProperty("object-position", "center bottom"), Wn(() => So(g, "src", r() ? hGx : pGx)), g;
            }
          }), c), c.style.setProperty("display", "flex"), c.style.setProperty("flex-direction", "column"), c.style.setProperty("align-items", "center"), c.style.setProperty("text-align", "center"), c.style.setProperty("gap", "12px"), c.style.setProperty("padding", "20px 24px 24px"), u.style.setProperty("font-size", "16px"), u.style.setProperty("font-weight", "600"), u.style.setProperty("color", "var(--vscode-foreground)"), d.style.setProperty("background-color", "#ffffff"), d.style.setProperty("border-radius", "8px"), d.style.setProperty("padding", "20px"), d.style.setProperty("line-height", "0"), d.style.setProperty("border", "1px solid var(--vscode-widget-border)"), f.style.setProperty("font-size", "13px"), f.style.setProperty("line-height", "1.4"), f.style.setProperty("color", "var(--vscode-descriptionForeground)"), l;
        }
      });
    }
  });
}
E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Sn(), ym(), DEi(), Xk(), P2i(), Vo(), vMn(), E(), ut(), ut(), ut(), ut();
var fGx = Ct("<input>"),
  gGx = t => {
    const e = () => t.size ?? "medium";
    return (() => {
      var n = fGx(),
        i = t.setRef ?? (() => {});
      return typeof i == "function" && td(i, n), Sbe(n, p1({
        get value() {
          return t.value;
        },
        get style() {
          return {
            width: "min(200px, 100%)",
            "background-color": "var(--vscode-input-background)",
            "border-radius": "2px",
            border: "1px solid var(--vscode-settings-dropdownBorder)",
            outline: "none",
            padding: e() === "small" ? "2px 6px" : "8px 12px",
            "font-size": e() === "small" ? "12px" : "14px",
            "font-family": "inherit",
            color: "var(--vscode-input-foreground)",
            "line-height": "1.4",
            "box-sizing": "border-box",
            ...t.extraStyles
          };
        }
      }, () => t.extras), !1, !1), n;
    })();
  },
  Esy = gGx;
o_(), m9e(), nut(), u5();
var vGx = Ct("<div><span>"),
  lro = Ct("<div>"),
  _Gx = Ct("<div><div><h2>Configure local agent</h2><p></p></div><div><label>Base URL</label><label>API Key</label></div><div>"),
  bGx = Ct("<a>"),
  Isy = ys(oPn),
  xsy = ys(""),
  Asy = ys(void 0),
  Rsy = ys(!1),
  Psy = ys(!1),
  Msy = ys("Import data from existing Cursor installation"),
  Dsy = ys(void 0),
  Nsy = ys(!1),
  Lsy = ys(void 0),
  Osy = ys(void 0),
  yGx = () => {
    const t = as(),
      e = xC(t.uiOverlayService.localAgentConfigurationModal),
      n = Hp(),
      i = ja(n, Isy),
      r = ja(n, xsy),
      s = ja(n, Asy),
      o = ja(n, Rsy),
      a = ja(n, Psy),
      l = ja(n, Msy),
      c = ja(n, Dsy),
      u = ja(n, Nsy),
      d = ja(n, Lsy),
      h = ja(n, Osy),
      p = O => n.set(Isy, O),
      f = O => n.set(xsy, O),
      g = O => n.set(Asy, O),
      _ = O => n.set(Rsy, O),
      b = O => n.set(Psy, O),
      y = O => n.set(Msy, O),
      S = O => n.set(Dsy, O),
      k = O => n.set(Nsy, O),
      w = O => n.set(Lsy, O),
      T = O => n.set(Osy, O);
    let I = !1,
      A = !1;
    const P = () => AYt(t.cursorAuthenticationService.getTeamId())?.extraText,
      M = () => {
        u() || t.uiOverlayService.closeLocalAgentConfigurationModal();
      };
    jn(() => {
      if (!e()) return;
      const O = ws(() => {
        const j = t.reactiveStorageService.applicationUserPersistentStorage,
          $ = t.cursorAuthenticationService.openAIKey(),
          H = Qps({
            openAIBaseUrl: j.openAIBaseUrl,
            openAIKey: $,
            teamId: t.cursorAuthenticationService.getTeamId()
          });
        return {
          storage: j,
          openAIKey: $,
          seed: H,
          importCheckboxInputs: {
            hasCompletedImport: t.storageService.getBoolean(Til, -1, !1),
            gatewayWasConfigured: !!j.openAIBaseUrl?.trim() && !!$?.trim()
          }
        };
      });
      p(O.seed.baseUrl), f(O.seed.apiKey), I = !1, A = !1, g(void 0), b(!1), S(void 0), w(void 0), T(void 0);
      let U = !1;
      _(!1), Promise.all([t.shellEnvironmentService.getShellEnv(), t.localModeDataImportService.getAvailability()]).then(([j, $]) => {
        if (U) return;
        const H = Qps({
          openAIBaseUrl: O.storage.openAIBaseUrl,
          openAIKey: O.openAIKey,
          localAgentBaseUrl: j.CURSOR_LOCAL_AGENT_BASE_URL,
          localAgentApiKey: j.CURSOR_LOCAL_AGENT_API_KEY,
          teamId: t.cursorAuthenticationService.getTeamId()
        });
        p(Zps({
          wasEdited: I,
          currentValue: i(),
          resolvedValue: H.baseUrl
        })), f(Zps({
          wasEdited: A,
          currentValue: r(),
          resolvedValue: H.apiKey
        }));
        const W = z => {
          const K = i4f({
            ...O.importCheckboxInputs,
            replacedChatCount: z
          });
          b(K.checkedByDefault), y(K.label), S(K.warning), _(!0);
        };
        switch ($.kind) {
          case "available":
            W($.replacedChatCount);
            return;
          case "unavailable":
            b(!1);
            return;
          case "error":
            W($.replacedChatCount), g($.message);
            return;
          default:
            return $;
        }
      }), Zn(() => {
        U = !0;
      });
    });
    const N = async () => {
      k(!0), g(void 0), w(a() ? "Saving gateway settings\u2026" : void 0);
      try {
        if (!o() || !a()) {
          const U = await s4f({
            auth: t.cursorAuthenticationService,
            storage: t.reactiveStorageService,
            aiSettingsService: t.aiSettingsService,
            aiService: t.aiService
          }, {
            apiKey: r(),
            baseUrl: i()
          });
          if (U !== void 0) {
            g(U);
            return;
          }
          n4f({
            teamId: t.cursorAuthenticationService.getTeamId(),
            storageService: t.storageService,
            setAutoRun: t.composerModesService.setComposerAutoRun.bind(t.composerModesService),
            setFullAutoRun: t.composerModesService.setComposerFullAutoRun.bind(t.composerModesService),
            setSmartModeAutoRun: t.composerModesService.setComposerSmartModeAutoRun.bind(t.composerModesService)
          }), M();
          return;
        }
        let O = h();
        if (O === void 0) {
          const U = await o4f({
            auth: t.cursorAuthenticationService,
            reactiveStorage: t.reactiveStorageService,
            storage: t.storageService
          }, {
            apiKey: r(),
            baseUrl: i()
          });
          if (U !== void 0) {
            w(void 0), g(U);
            return;
          }
          w("Importing data\u2026");
          const j = await t.localModeDataImportService.stageImport({
            baseUrl: i(),
            apiKey: r(),
            defaultAgentRunMode: AYt(t.cursorAuthenticationService.getTeamId())?.defaultAgentRunMode
          });
          switch (j.kind) {
            case "staged":
              O = j.relaunchToken, T(O);
              break;
            case "source-running":
              w(void 0), g("Quit existing Cursor, then select Save again.");
              return;
            case "source-missing":
              w(void 0), _(!1), b(!1), g("No Cursor user data was found to import.");
              return;
            case "error":
              w(void 0), g(j.message);
              return;
            default:
              return j;
          }
        }
        w("Restarting Cursor\u2026"), await t.localModeDataImportService.relaunchPreparedImport(O), w(void 0), g("Restart was canceled. Select Save to try again.");
        return;
      } catch (O) {
        w(void 0), g(O instanceof Error ? O.message : String(O));
      } finally {
        k(!1);
      }
    };
    return Ie(Bt, {
      get when() {
        return Kr(() => !!Rl.localMode)() && e();
      },
      get children() {
        return Ie(rDe, {
          closeModal: M,
          disableClickOff: !0,
          extras: {
            style: {
              width: "480px",
              padding: "24px"
            }
          },
          get children() {
            var O = _Gx(),
              U = O.firstChild,
              j = U.firstChild,
              $ = j.nextSibling,
              H = U.nextSibling,
              W = H.firstChild,
              z = W.firstChild,
              K = W.nextSibling,
              G = K.firstChild,
              Y = H.nextSibling;
            return O.style.setProperty("display", "flex"), O.style.setProperty("flex-direction", "column"), O.style.setProperty("gap", "16px"), U.style.setProperty("display", "flex"), U.style.setProperty("flex-direction", "column"), U.style.setProperty("gap", "6px"), j.style.setProperty("margin", "0"), j.style.setProperty("font-size", "16px"), j.style.setProperty("font-weight", "600"), $.style.setProperty("margin", "0"), $.style.setProperty("font-size", "12px"), $.style.setProperty("opacity", "0.8"), $.style.setProperty("line-height", "1.5"), je($, Jps), H.style.setProperty("display", "flex"), H.style.setProperty("flex-direction", "column"), H.style.setProperty("gap", "12px"), W.style.setProperty("display", "flex"), W.style.setProperty("flex-direction", "column"), W.style.setProperty("gap", "6px"), W.style.setProperty("font-size", "12px"), je(W, Ie(Esy, {
              extraStyles: {
                width: "100%",
                "min-width": "100%"
              },
              size: "small",
              get extras() {
                return {
                  disabled: u() || h() !== void 0,
                  placeholder: oPn,
                  value: i(),
                  onInput: Q => {
                    I = !0, p(Q.currentTarget.value);
                  },
                  spellcheck: !1
                };
              }
            }), null), K.style.setProperty("display", "flex"), K.style.setProperty("flex-direction", "column"), K.style.setProperty("gap", "6px"), K.style.setProperty("font-size", "12px"), je(K, Ie(Esy, {
              extraStyles: {
                width: "100%",
                "min-width": "100%"
              },
              size: "small",
              get extras() {
                return {
                  disabled: u() || h() !== void 0,
                  type: "password",
                  placeholder: "Enter your API key",
                  value: r(),
                  onInput: Q => {
                    A = !0, f(Q.currentTarget.value);
                  },
                  spellcheck: !1
                };
              }
            }), null), je(O, Ie(Bt, {
              get when() {
                return o();
              },
              get children() {
                var Q = vGx(),
                  X = Q.firstChild;
                return Q.style.setProperty("display", "flex"), Q.style.setProperty("align-items", "center"), Q.style.setProperty("gap", "8px"), Q.style.setProperty("font-size", "12px"), je(Q, Ie(eye, {
                  get value() {
                    return a();
                  },
                  onChange: ee => {
                    h() === void 0 && b(ee);
                  },
                  size: "small",
                  tabFocusable: !0,
                  get ariaLabel() {
                    return l();
                  }
                }), X), X.addEventListener("click", () => {
                  h() === void 0 && b(!a());
                }), X.style.setProperty("cursor", "pointer"), je(X, l), Q;
              }
            }), Y), je(O, Ie(Bt, {
              get when() {
                return Kr(() => !!o())() && c();
              },
              children: Q => (() => {
                var X = lro();
                return X.style.setProperty("font-size", "12px"), X.style.setProperty("line-height", "1.5"), X.style.setProperty("color", "var(--vscode-editorWarning-foreground)"), je(X, Q), X;
              })()
            }), Y), je(O, Ie(Bt, {
              get when() {
                return d();
              },
              get children() {
                var Q = lro();
                return Q.style.setProperty("display", "flex"), Q.style.setProperty("align-items", "center"), Q.style.setProperty("gap", "8px"), Q.style.setProperty("font-size", "12px"), Q.style.setProperty("opacity", "0.8"), je(Q, Ie(xTe, {
                  small: !0
                }), null), je(Q, d, null), Q;
              }
            }), Y), je(O, Ie(Bt, {
              get when() {
                return s();
              },
              get children() {
                var Q = lro();
                return Q.style.setProperty("font-size", "12px"), Q.style.setProperty("color", "var(--vscode-errorForeground)"), je(Q, s), Q;
              }
            }), Y), je(O, Ie(Bt, {
              get when() {
                return P();
              },
              children: Q => (() => {
                var X = lro();
                return X.style.setProperty("font-size", "12px"), je(X, () => Q().text, null), je(X, Ie(Bt, {
                  get when() {
                    return Q().link;
                  },
                  children: ee => [" ", (() => {
                    var te = bGx();
                    return te.addEventListener("click", ie => {
                      ie.preventDefault(), t.openerService.open(st.parse(ee().url), {
                        openExternal: !0
                      });
                    }), je(te, () => ee().label), Wn(() => So(te, "href", ee().url)), te;
                  })()]
                }), null), X;
              })()
            }), Y), Y.style.setProperty("display", "flex"), Y.style.setProperty("justify-content", "flex-end"), Y.style.setProperty("gap", "8px"), je(Y, Ie(Xp, {
              type: "secondary",
              get disabled() {
                return u();
              },
              onClick: M,
              children: "Cancel"
            }), null), je(Y, Ie(Xp, {
              get disabled() {
                return u();
              },
              get isLoading() {
                return u();
              },
              onClick: () => void N(),
              children: "Save"
            }), null), O;
          }
        });
      }
    });
  };
E(), ut(), ut(), ut(), _i(), Xk(), Vo(), nut(), u5();
var SGx = Ct("<div><div><h2>Cursor Private Inference is available</h2><p>Download Cursor Private Inference to use your organization\u2019s private inference deployment.</p></div><div>"),
  kGx = () => {
    const t = as(),
      e = xC(t.uiOverlayService.privateInferenceDownloadPrompt),
      n = () => {
        t.uiOverlayService.closePrivateInferenceDownloadPrompt("continueUpdate");
      },
      i = () => {
        t.uiOverlayService.closePrivateInferenceDownloadPrompt("download");
      };
    return Ie(Bt, {
      get when() {
        return e();
      },
      get children() {
        return Ie(rDe, {
          backOpacity: .3,
          center: !0,
          closeModal: n,
          extras: {
            style: {
              width: "400px",
              "max-width": "90vw",
              padding: "24px"
            }
          },
          xOpacity: .5,
          get children() {
            var r = SGx(),
              s = r.firstChild,
              o = s.firstChild,
              a = o.nextSibling,
              l = s.nextSibling;
            return r.style.setProperty("display", "flex"), r.style.setProperty("flex-direction", "column"), r.style.setProperty("gap", "20px"), s.style.setProperty("display", "flex"), s.style.setProperty("flex-direction", "column"), s.style.setProperty("gap", "8px"), s.style.setProperty("text-align", "left"), o.style.setProperty("color", "var(--vscode-foreground)"), o.style.setProperty("font-size", "20px"), o.style.setProperty("font-weight", "600"), o.style.setProperty("margin", "0"), a.style.setProperty("color", "var(--vscode-descriptionForeground)"), a.style.setProperty("font-size", "14px"), a.style.setProperty("line-height", "1.4"), a.style.setProperty("margin", "0"), l.style.setProperty("display", "flex"), l.style.setProperty("gap", "12px"), l.style.setProperty("justify-content", "flex-end"), je(l, Ie(Xp, {
              onClick: n,
              size: "medium",
              type: "tertiary",
              children: "Continue Update"
            }), null), je(l, Ie(Xp, {
              onClick: i,
              size: "medium",
              children: "Download Cursor Private Inference"
            }), null), r;
          }
        });
      }
    });
  };
E(), ut(), ut(), ut(), ut(), _i(), Hm(), Vo(), nut(), u5();
var wGx = Ct("<div><h2>Your Free Trial Has Ended</h2><p>Thank you for trying Cursor! To continue enjoying premium features like:</p><ul><li>Unlimited Tab completions</li><li>Extended Agent usage</li><li>Cloud Agents</li><li>And more...</li></ul><div>"),
  CGx = () => {
    const t = as(),
      [e, n] = Yt(!1),
      [i, r] = Yt(null),
      [s, o] = Yt(Ur.FREE),
      a = () => {
        n(!1);
      };
    jn(() => {
      const u = async (d, h, p) => {
        o(h);
        const f = h === Ur.FREE_TRIAL || h === Ur.PRO && p === "trialing" || h === Ur.PRO_PLUS && p === "trialing";
        if (f) {
          const g = await t.cursorAuthenticationService.getDaysRemainingOnTrial();
          g !== void 0 && g <= 0 && n(!0);
        }
        if (d !== Ur.FREE && n(!1), f) r(Date.now()), setTimeout(() => {
          t.cursorAuthenticationService.refreshMembership();
        }, 2e3);else if (h === Ur.FREE && d === Ur.FREE_TRIAL && i() !== null) {
          const g = Date.now() - i();
          t.analyticsService.trackEvent("membership.free_trial_banner_flicker", {
            flickerDurationMs: g
          }), r(null);
        }
      };
      t.cursorAuthenticationService.addSubscriptionChangedListener(u), Zn(() => {
        t.cursorAuthenticationService.removeSubscriptionChangedListener(u);
      });
    });
    const l = vt(() => s() === Ur.FREE_TRIAL || s() === Ur.FREE || s() === Ur.PRO ? "pro" : "pro_plus"),
      c = vt(() => l() === "pro" ? "Pro" : "Pro+");
    return Ie(Bt, {
      get when() {
        return e();
      },
      get children() {
        return Ie(rDe, {
          closeModal: a,
          disableClickOff: !1,
          extras: {
            style: {
              width: "500px",
              padding: "24px"
            }
          },
          get children() {
            var u = wGx(),
              d = u.firstChild,
              h = d.nextSibling,
              p = h.nextSibling,
              f = p.nextSibling;
            return u.style.setProperty("display", "flex"), u.style.setProperty("flex-direction", "column"), u.style.setProperty("gap", "16px"), d.style.setProperty("margin", "0"), d.style.setProperty("font-size", "18px"), d.style.setProperty("font-weight", "600"), h.style.setProperty("margin", "0"), h.style.setProperty("line-height", "1.5"), h.style.setProperty("color", "var(--vscode-foreground)"), h.style.setProperty("opacity", "0.8"), p.style.setProperty("margin", "0"), p.style.setProperty("padding", "0 0 0 20px"), p.style.setProperty("line-height", "1.5"), f.style.setProperty("display", "flex"), f.style.setProperty("gap", "12px"), f.style.setProperty("margin-top", "8px"), je(f, Ie(Xp, {
              type: "primary",
              onClick: () => {
                a(), t.cursorAuthenticationService.pay(l(), !1, !1);
              },
              get children() {
                return ["Upgrade to ", Kr(() => c())];
              }
            }), null), je(f, Ie(Xp, {
              type: "secondary",
              onClick: a,
              children: "Maybe Later"
            }), null), u;
          }
        });
      }
    });
  };
E(), ut(), ut(), ut(), Fm(), _i(), vs(), Xk(), Hm(), HNi(), Vo(), o_(), nut(), u5();