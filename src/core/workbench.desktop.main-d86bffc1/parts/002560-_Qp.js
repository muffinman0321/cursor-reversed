function _Qp(e) {
  const t = () => {
    const i = e.pendingNotification();
    return !(!i || i.type === jw.NoInlineDiffsSuggestion || e.hasMessages && !x7y.has(i.type));
  };
  let n;
  return sn(() => {
    const i = e.pendingNotification();
    if (!e.onNotificationVisible || !i) {
      i || (n = void 0);
      return;
    }
    t() && (i.type === jw.ModeNudge && e.shouldShowErrorHere() || i !== n && (n = i, e.onNotificationVisible(i)));
  }), [_e(Dt, {
    get when() {
      return t();
    },
    get children() {
      return [_e(Dt, {
        get when() {
          return e.pendingNotification()?.type === "mcp";
        },
        get children() {
          return (() => {
            const i = e.pendingNotification();
            return _e(Den, {
              ref(r) {
                var s = e.notificationRef;
                typeof s == "function" ? s(r) : e.notificationRef = r;
              },
              get icon() {
                return i.mcpInfo.icon;
              },
              get description() {
                return `Add ${i.mcpInfo.name}`;
              },
              onClick: () => e.handleMCPInstall(i.mcpInfo, i.url),
              get keybinding() {
                return e.keybinding;
              },
              get onDismiss() {
                return e.handleNotificationDismiss;
              }
            });
          })();
        }
      }), _e(Dt, {
        get when() {
          return e.pendingNotification()?.type === "network_access";
        },
        get children() {
          return _e(Den, {
            ref(i) {
              var r = e.notificationRef;
              typeof r == "function" ? r(i) : e.notificationRef = i;
            },
            get icon() {
              return Oe.globe;
            },
            description: "Allow network access",
            get onClick() {
              return e.handleNetworkAccessEnable;
            },
            get keybinding() {
              return e.keybinding;
            },
            get onDismiss() {
              return e.handleNotificationDismiss;
            }
          });
        }
      }), _e(Dt, {
        get when() {
          return e.pendingNotification()?.type === "github_auth";
        },
        get children() {
          return _e(Den, {
            ref(i) {
              var r = e.notificationRef;
              typeof r == "function" ? r(i) : e.notificationRef = i;
            },
            get icon() {
              return Oe.github;
            },
            description: "Connect GitHub/GitLab",
            get onClick() {
              return e.handleGitHubAuthConnect;
            },
            get keybinding() {
              return e.keybinding;
            },
            get onDismiss() {
              return e.handleNotificationDismiss;
            }
          });
        }
      }), _e(Dt, {
        get when() {
          return e.pendingNotification()?.type === jw.PluginSuggestion;
        },
        get children() {
          return (() => {
            const i = e.pendingNotification();
            return _e(Den, {
              ref(r) {
                var s = e.notificationRef;
                typeof s == "function" ? s(r) : e.notificationRef = r;
              },
              get icon() {
                return i.pluginLogoUrl || Oe.extensions;
              },
              get description() {
                return `Add ${i.pluginDisplayName}`;
              },
              onClick: () => e.handlePluginSuggestionClick(i),
              get keybinding() {
                return e.keybinding;
              },
              get onDismiss() {
                return e.handleNotificationDismiss;
              }
            });
          })();
        }
      }), _e(Dt, {
        get when() {
          return Wr(() => e.pendingNotification()?.type === jw.ModeNudge)() && !e.shouldShowErrorHere();
        },
        get children() {
          return (() => {
            const i = e.pendingNotification();
            return _e(Dt, {
              get when() {
                return e.withLayoutPadding;
              },
              get fallback() {
                return _e(vQp, {
                  ref(r) {
                    var s = e.notificationRef;
                    typeof s == "function" ? s(r) : e.notificationRef = r;
                  },
                  notification: i,
                  onClick: () => e.onSwitchMode(i.suggestedMode)
                });
              },
              get children() {
                var r = rkr();
                return r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("padding-left", "8px"), r.style.setProperty("width", "100%"), Fe(r, _e(vQp, {
                  ref(s) {
                    var o = e.notificationRef;
                    typeof o == "function" ? o(s) : e.notificationRef = s;
                  },
                  notification: i,
                  onClick: () => e.onSwitchMode(i.suggestedMode)
                })), r;
              }
            });
          })();
        }
      })];
    }
  }), _e(Dt, {
    get when() {
      return Wr(() => !e.shouldShowErrorHere())() && e.shouldShowMCPSuccessNotificationHere();
    },
    get children() {
      return _e(Dt, {
        get when() {
          return e.withLayoutPadding;
        },
        get fallback() {
          return _e(cQp, {
            get serverName() {
              return e.mcpSuccessNotification().serverName;
            },
            get message() {
              return e.mcpSuccessNotification().message;
            }
          });
        },
        get children() {
          var i = rkr();
          return i.style.setProperty("display", "flex"), i.style.setProperty("align-items", "center"), i.style.setProperty("padding-left", "8px"), i.style.setProperty("padding-right", "8px"), i.style.setProperty("width", "100%"), Fe(i, _e(cQp, {
            get serverName() {
              return e.mcpSuccessNotification().serverName;
            },
            get message() {
              return e.mcpSuccessNotification().message;
            }
          })), i;
        }
      });
    }
  })];
}