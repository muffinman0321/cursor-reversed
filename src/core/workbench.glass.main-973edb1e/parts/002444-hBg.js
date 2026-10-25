async function hBg({
  flowState: t,
  scope: e,
  variables: n,
  pluginsProviderService: i,
  cursorAuthenticationService: r,
  instantiationService: s,
  pluginComponents: o
}) {
  if (t.step !== "confirm" || !t.selectedPlugin) throw new Error("Plugin flow is not in confirm state");
  const a = t.action === "add";
  let l = 1;
  const c = t.selectedPlugin,
    u = o ?? dBg(c),
    d = await r.dashboardClient(),
    h = {
      headers: bh(xi())
    };
  if (!a) {
    const f = c.installedSources;
    l = Array.isArray(f) && f.length > 0 ? f.length : 1;
  }
  let p = !1;
  if (a) {
    if (c.sourceType === "third-party" && c.thirdPartySource !== void 0) {
      const g = c.thirdPartySource;
      if (!g) throw new Error("Missing third-party plugin source metadata");
      await b20({
        scope: e,
        source: {
          repositoryUrl: g.repositoryUrl,
          gitRef: g.gitRef,
          marketplaceName: g.marketplaceName,
          pluginKey: g.pluginKey,
          gitPath: g.gitPath,
          parsedPlugin: g.parsedPlugin
        },
        variables: n,
        pluginsProviderService: i,
        cursorAuthenticationService: r
      });
    } else if (e === "project") await i.installProjectPlugin({
      type: "first-party",
      key: c.name
    });else if (e === "team") {
      const g = r.getTeamId();
      if (!g) throw new Error("No team ID available");
      const _ = await d.installTeamPlugin(new vIn({
        pluginId: BigInt(c.id),
        teamId: g
      }), h);
      _.install?.plugin && (i.upsertInstalledPluginInCache({
        plugin: xF(_.install.plugin),
        sources: ["team"]
      }), p = !0);
    } else {
      const g = await d.installUserPlugin(new Uot({
        pluginId: BigInt(c.id),
        variables: n ? _h.fromJson(n) : void 0
      }), h);
      g.install?.plugin && (i.upsertInstalledPluginInCache({
        plugin: xF(g.install.plugin),
        sources: ["user"]
      }), p = !0);
    }
  } else if (p = e !== "project", e === "project") await i.removeProjectPlugin(c.name);else if (e === "team") {
    const f = r.getTeamId();
    if (!f) throw new Error("No team ID available");
    await d.uninstallTeamPlugin(new EJr({
      pluginId: BigInt(c.id),
      teamId: f
    }), h), i.removeInstalledPluginSourceFromCache(c.id.toString(), "team");
  } else await d.uninstallUserPlugin(new TJr({
    pluginId: BigInt(c.id)
  }), h), i.removeInstalledPluginSourceFromCache(c.id.toString(), "user");
  return e === "project" || !p ? MNi(i) : i.notifyPluginsChangedWithoutRefetch(), (u.hasMcpServers || u.hasSkillsOrRules || u.hasCommands || u.hasSubagents) && (await s.invokeFunction(f => RLl(f, u))), {
    removeActionScopeCountBefore: l
  };
}
var gNn = L({
    "pluginFlowController.js"() {
      "use strict";

      E(), hr(), Mu(), ta(), fT(), CQt(), jbe(), m3n(), wr();
    }
  }),
  PF0 = L({
    "index.js"() {
      "use strict";

      E(), AF0(), gNn();
    }
  });
function MF0() {
  const t = fg(),
    e = t.getLastChild();
  if (Kc(e)) return e;
  const n = TM();
  return t.append(n), n;
}
var m4l,
  pBg,
  DF0 = L({
    "lexicalVoiceInserter.js"() {
      "use strict";

      E(), D0(), m4l = "cursor-voice-dictation", pBg = class {
        constructor(t) {
          this.editor = t, this.needsSeparator = !1;
        }
        commit(t, e) {
          this.editor.update(() => {
            const n = this.$resolveVoiceNode();
            n !== void 0 && gbk("history-merge");
            const i = n ?? this.$appendVoiceNode(),
              r = this.needsSeparator && !/^\s/.test(t) ? " " : "";
            if (i.setTextContent(r + t), e === "final") {
              i.isUnmergeable() && i.toggleUnmergeable();
              const s = i.getTextContentSize();
              i.select(s, s);
            }
          }, {
            tag: m4l,
            discrete: !0
          }), e === "final" && this.reset();
        }
        reset() {
          this.voiceNodeKey = void 0, this.needsSeparator = !1;
        }
        $resolveVoiceNode() {
          if (this.voiceNodeKey === void 0) return;
          const t = wP(this.voiceNodeKey);
          return Au(t) && t.isAttached() ? t : void 0;
        }
        $appendVoiceNode() {
          const t = MF0();
          this.needsSeparator = /\S$/.test(t.getTextContent());
          const e = tS("");
          return e.toggleUnmergeable(), t.append(e), this.voiceNodeKey = e.getKey(), e;
        }
      };
    }
  }),
  mBg,
  NF0 = L({
    "VoiceDictationServicePlugin.js"() {
      "use strict";

      E(), _i(), ix(), D0(), Vo(), C6l(), DF0(), c6l(), mBg = t => {
        const [e] = RS(),
          n = as(),
          i = vt(() => w6l(t.composerId, t.bubbleId)),
          r = new pBg(e);
        let s;
        Zn(() => {
          s !== void 0 && l() && n.voiceInputService.cancel(), r.reset();
        });
        const o = (...b) => ws(() => {
            const y = n.voiceInputService.getState();
            return b.includes(y.status) && y.ownerId === i();
          }),
          a = () => o("requesting_permission", "recording"),
          l = () => o("requesting_permission", "recording", "processing"),
          c = vt(() => pNg(n.composerDataService, t.composerId, t.bubbleId)),
          u = vt(() => {
            const b = n.composerDataService.allComposersData.selectedComposerIds;
            return !c() || !b.includes(t.composerId);
          }),
          d = b => {
            const y = b === "mic-open" ? a() : l();
            s === void 0 || !y || (r.reset(), n.voiceInputService.cancel());
          },
          h = n.voiceInputService.onTranscriptCommit(b => {
            s === void 0 || b.ownerId !== ws(i) || r.commit(b.text, b.kind);
          });
        Zn(() => h.dispose());
        const p = n.voiceInputService.onSubmitRequested(b => {
          if (s === void 0 || b.ownerId !== ws(i)) return;
          const y = e.getEditorState().read(() => fg().getTextContent()),
            S = JSON.stringify(e.getEditorState());
          n.composerChatService.submitChatMaybeAbortCurrent(ws(() => t.composerId), y, {
            richText: S
          });
        });
        Zn(() => p.dispose());
        const f = n.voiceInputService.onStateChanged(b => {
          if (b.ownerId === ws(i) && (b.status === "requesting_permission" || b.status === "recording")) {
            s ??= e.getEditorState(), ws(u) && d("mic-open");
            return;
          }
          if (b.status !== "idle" && b.status !== "error" || s === void 0) return;
          const y = s;
          s = void 0, b.status === "error" && e.setEditorState(y), r.reset(), b.status === "idle" && ws(c) && e.focus();
        });
        Zn(() => f.dispose()), jn(() => {
          u() && d("mic-open");
        });
        const g = e.registerUpdateListener(({
          tags: b,
          dirtyElements: y,
          dirtyLeaves: S
        }) => {
          b.has(m4l) || b.has(L3n) || (y.size > 0 || S.size > 0) && d("any");
        });
        Zn(() => g());
        const _ = e.registerCommand(fqe, () => l() ? (n.voiceInputService.cancel(), !0) : !1, dqe);
        return Zn(() => _()), [];
      };
    }
  });
function LF0(t) {
  return {
    id: t.uuid,
    name: t.filename,
    url: SPn(t.path, t.loadedAt)
  };
}
function fBg(t) {
  const e = vt(() => t.notification.suggestedMode === "plan"),
    n = vt(() => t.notification.variant === "control"),
    i = vt(() => e() ? yt.todos : yt.bug),
    r = vt(() => e() ? "var(--cursor-text-yellow-primary, #e5c07b)" : "var(--cursor-text-red-primary, #e06c75)"),
    s = vt(() => e() ? "Plan Mode" : "Debug Mode"),
    o = () => (() => {
      var a = _Bg(),
        l = a.firstChild,
        c = l.nextSibling,
        u = c.nextSibling;
      return a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("gap", "4px"), je(a, s, c), je(a, Ie(d50, {
        combo: "Shift+Tab"
      }), null), a;
    })();
  return Ie(Bt, {
    get when() {
      return n();
    },
    get fallback() {
      return Ie(hNn, {
        ref(a) {
          var l = t.ref;
          typeof l == "function" ? l(a) : t.ref = a;
        },
        get icon() {
          return i();
        },
        get iconColor() {
          return r();
        },
        get description() {
          return o();
        },
        get onClick() {
          return t.onClick;
        }
      });
    },
    get children() {
      return Ie(hNn, {
        ref(a) {
          var l = t.ref;
          typeof l == "function" ? l(a) : t.ref = a;
        },
        get description() {
          return o();
        },
        get onClick() {
          return t.onClick;
        }
      });
    }
  });
}
function gBg(t) {
  const e = () => {
    const i = t.pendingNotification();
    return !(!i || i.type === GT.NoInlineDiffsSuggestion || t.hasMessages && !ABg.has(i.type));
  };
  let n;
  return jn(() => {
    const i = t.pendingNotification();
    if (!t.onNotificationVisible || !i) {
      i || (n = void 0);
      return;
    }
    e() && (i.type === GT.ModeNudge && t.shouldShowErrorHere() || i !== n && (n = i, t.onNotificationVisible(i)));
  }), [Ie(Bt, {
    get when() {
      return e();
    },
    get children() {
      return [Ie(Bt, {
        get when() {
          return t.pendingNotification()?.type === "mcp";
        },
        get children() {
          return (() => {
            const i = t.pendingNotification();
            return Ie(hNn, {
              ref(r) {
                var s = t.notificationRef;
                typeof s == "function" ? s(r) : t.notificationRef = r;
              },
              get icon() {
                return i.mcpInfo.icon;
              },
              get description() {
                return `Add ${i.mcpInfo.name}`;
              },
              onClick: () => t.handleMCPInstall(i.mcpInfo, i.url),
              get keybinding() {
                return t.keybinding;
              },
              get onDismiss() {
                return t.handleNotificationDismiss;
              }
            });
          })();
        }
      }), Ie(Bt, {
        get when() {
          return t.pendingNotification()?.type === "network_access";
        },
        get children() {
          return Ie(hNn, {
            ref(i) {
              var r = t.notificationRef;
              typeof r == "function" ? r(i) : t.notificationRef = i;
            },
            get icon() {
              return yt.globe;
            },
            description: "Allow network access",
            get onClick() {
              return t.handleNetworkAccessEnable;
            },
            get keybinding() {
              return t.keybinding;
            },
            get onDismiss() {
              return t.handleNotificationDismiss;
            }
          });
        }
      }), Ie(Bt, {
        get when() {
          return t.pendingNotification()?.type === "github_auth";
        },
        get children() {
          return Ie(hNn, {
            ref(i) {
              var r = t.notificationRef;
              typeof r == "function" ? r(i) : t.notificationRef = i;
            },
            get icon() {
              return yt.github;
            },
            description: "Connect GitHub/GitLab",
            get onClick() {
              return t.handleGitHubAuthConnect;
            },
            get keybinding() {
              return t.keybinding;
            },
            get onDismiss() {
              return t.handleNotificationDismiss;
            }
          });
        }
      }), Ie(Bt, {
        get when() {
          return t.pendingNotification()?.type === GT.PluginSuggestion;
        },
        get children() {
          return (() => {
            const i = t.pendingNotification();
            return Ie(hNn, {
              ref(r) {
                var s = t.notificationRef;
                typeof s == "function" ? s(r) : t.notificationRef = r;
              },
              get icon() {
                return i.pluginLogoUrl || yt.extensions;
              },
              get description() {
                return `Add ${i.pluginDisplayName}`;
              },
              onClick: () => t.handlePluginSuggestionClick(i),
              get keybinding() {
                return t.keybinding;
              },
              get onDismiss() {
                return t.handleNotificationDismiss;
              }
            });
          })();
        }
      }), Ie(Bt, {
        get when() {
          return Kr(() => t.pendingNotification()?.type === GT.ModeNudge)() && !t.shouldShowErrorHere();
        },
        get children() {
          return (() => {
            const i = t.pendingNotification();
            return Ie(Bt, {
              get when() {
                return t.withLayoutPadding;
              },
              get fallback() {
                return Ie(fBg, {
                  ref(r) {
                    var s = t.notificationRef;
                    typeof s == "function" ? s(r) : t.notificationRef = r;
                  },
                  notification: i,
                  onClick: () => t.onSwitchMode(i.suggestedMode)
                });
              },
              get children() {
                var r = zLi();
                return r.style.setProperty("display", "flex"), r.style.setProperty("align-items", "center"), r.style.setProperty("padding-left", "8px"), r.style.setProperty("width", "100%"), je(r, Ie(fBg, {
                  ref(s) {
                    var o = t.notificationRef;
                    typeof o == "function" ? o(s) : t.notificationRef = s;
                  },
                  notification: i,
                  onClick: () => t.onSwitchMode(i.suggestedMode)
                })), r;
              }
            });
          })();
        }
      })];
    }
  }), Ie(Bt, {
    get when() {
      return Kr(() => !t.shouldShowErrorHere())() && t.shouldShowMCPSuccessNotificationHere();
    },
    get children() {
      return Ie(Bt, {
        get when() {
          return t.withLayoutPadding;
        },
        get fallback() {
          return Ie(q9g, {
            get serverName() {
              return t.mcpSuccessNotification().serverName;
            },
            get message() {
              return t.mcpSuccessNotification().message;
            }
          });
        },
        get children() {
          var i = zLi();
          return i.style.setProperty("display", "flex"), i.style.setProperty("align-items", "center"), i.style.setProperty("padding-left", "8px"), i.style.setProperty("padding-right", "8px"), i.style.setProperty("width", "100%"), je(i, Ie(q9g, {
            get serverName() {
              return t.mcpSuccessNotification().serverName;
            },
            get message() {
              return t.mcpSuccessNotification().message;
            }
          })), i;
        }
      });
    }
  })];
}