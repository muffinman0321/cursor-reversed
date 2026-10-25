function lAt(e) {
  const t = xr(),
    [n, i] = $t(!1),
    r = He(() => e.variant ?? "inline");
  let s, o, a;
  const [c, l, u] = yae(),
    h = "composer-warning-dropdown-" + Math.random().toString(36).substring(2, 15),
    p = () => {
      if (!e.onHeightChange) return;
      if (!e.positionBottom || r() !== "inline") {
        e.onHeightChange(0);
        return;
      }
      const F = o;
      if (!F) {
        e.onHeightChange(0);
        return;
      }
      const H = F.getBoundingClientRect().height,
        B = e.positionBottom ? 4 : 0;
      e.onHeightChange(H > 0 ? H + B : 0);
    };
  sn(() => {
    if (!e.onHeightChange) return;
    const F = r() === "inline",
      H = !!e.positionBottom;
    let B = !1;
    queueMicrotask(() => {
      if (B || !e.onHeightChange) return;
      if (!F || !H) {
        e.onHeightChange(0);
        return;
      }
      const G = o;
      if (!G) {
        e.onHeightChange(0);
        return;
      }
      a || (a = new ResizeObserver(() => {
        p();
      })), a.observe(G), p();
    }), Rn(() => {
      B = !0, a && o && a.unobserve(o);
    });
  }), Rn(() => {
    a && a.disconnect(), e.onHeightChange?.(0);
  }), il(() => {
    if (r() === "modal") {
      const F = H => {
        L(H);
      };
      window.addEventListener("keydown", F, !0), Rn(() => {
        window.removeEventListener("keydown", F, !0);
      }), s && s.focus();
    }
  });
  const g = He(() => e.primaryButtonKeybinding ?? ["enter"]),
    f = He(() => e.secondaryButtonKeybinding ?? (Di ? ["meta", "enter"] : ["ctrl", "enter"])),
    v = He(() => e.tertiaryButtonKeybinding),
    b = He(() => e.closeKeybinding ?? ["escape"]),
    y = F => {
      if (!(!F || F.length === 0)) return F.map(H => {
        const B = H.toLowerCase().trim();
        return B === "meta" || B === "cmd" || B === "command" ? "\u2318" : B === "ctrl" || B === "control" ? "^" : B === "alt" || B === "opt" || B === "option" ? "\u2325" : B === "shift" ? "\u21E7" : B === "enter" || B === "return" ? "\u23CE" : B === "escape" || B === "esc" ? "Esc" : H.charAt(0).toUpperCase() + H.slice(1).toLowerCase();
      }).join("");
    },
    w = He(() => {
      const F = e.secondaryDropdown;
      return F ? F.options.find(B => B.id === F.selectedId)?.label ?? F.selectedId : "";
    }),
    E = () => {
      const F = e.secondaryDropdown;
      return F ? [{
        type: "items",
        items: F.options.map(B => ({
          id: B.id,
          title: B.label,
          textColor: "var(--cursor-text-secondary)",
          showType: F.selectedId === B.id ? "check" : void 0,
          onClick: () => {
            F.onSelect(B.id), u();
          }
        }))
      }] : [];
    },
    x = () => _e(bv, {
      get codicon() {
        return Oe.xTwo;
      },
      get onClick() {
        return e.onDismiss;
      },
      class: "h-[14px] w-[16px] p-0 ml-auto composer-warning-popup-close-button",
      iconClass: "!text-[15px]"
    }),
    A = He(() => e.primaryButton || e.secondaryButton || e.tertiaryButton),
    M = He(() => {
      const F = e.toolbarHeight;
      if (e.positionBottom && F !== void 0) return {
        "margin-bottom": `${F + 4}px`
      };
    }),
    D = (F, H, B) => {
      if (!H || H.length === 0) return !1;
      let G = !1,
        j = !1,
        q = !1,
        z = !1,
        Y = null;
      for (const X of H) {
        const K = X.toLowerCase().trim();
        K === "ctrl" || K === "control" ? G = !0 : K === "cmd" || K === "meta" || K === "command" ? j = !0 : K === "alt" || K === "option" ? q = !0 : K === "shift" ? z = !0 : Y = K;
      }
      return G && !B.ctrlKey || j && !B.metaKey || q && !B.altKey || z && !B.shiftKey || !G && B.ctrlKey || !j && B.metaKey || !q && B.altKey || !z && B.shiftKey ? !1 : Y ? F.toLowerCase() === Y : !0;
    },
    L = F => {
      if (r() === "modal") {
        if (D(F.key, g(), F) && e.primaryButton) {
          F.preventDefault(), F.stopImmediatePropagation(), e.primaryButton.onClick();
          return;
        }
        if (D(F.key, f(), F) && e.secondaryButton) {
          F.preventDefault(), F.stopImmediatePropagation(), e.secondaryButton.onClick();
          return;
        }
        if (D(F.key, v(), F) && e.tertiaryButton) {
          F.preventDefault(), F.stopImmediatePropagation(), e.tertiaryButton.onClick();
          return;
        }
        if (D(F.key, b(), F)) {
          F.preventDefault(), F.stopImmediatePropagation(), e.onDismiss?.();
          return;
        }
        F.preventDefault(), F.stopImmediatePropagation();
        return;
      }
      if (D(F.key, g(), F) && e.primaryButton) {
        F.preventDefault(), F.stopImmediatePropagation(), e.primaryButton.onClick();
        return;
      }
      if (D(F.key, f(), F) && e.secondaryButton) {
        F.preventDefault(), F.stopImmediatePropagation(), e.secondaryButton.onClick();
        return;
      }
      if (D(F.key, v(), F) && e.tertiaryButton) {
        F.preventDefault(), F.stopImmediatePropagation(), e.tertiaryButton.onClick();
        return;
      }
      D(F.key, b(), F) && (F.preventDefault(), F.stopImmediatePropagation(), e.onDismiss?.());
    },
    O = () => [_e(Dt, {
      get when() {
        return e.icon || e.title;
      },
      get children() {
        var F = V8y();
        return Fe(F, (() => {
          var H = Wr(() => !!e.icon);
          return () => H() && (() => {
            var B = Qsa();
            return Dn(() => Ki(B, `${e.icon} composer-warning-popup-icon`)), B;
          })();
        })(), null), Fe(F, (() => {
          var H = Wr(() => !!e.title);
          return () => H() && (() => {
            var B = X8y();
            return Fe(B, _e(XT, {
              get fallback() {
                return e.title;
              },
              get children() {
                return _e(Gd, {
                  get when() {
                    return typeof e.title == "string";
                  },
                  get children() {
                    var G = Y8y();
                    return Fe(G, () => e.title), G;
                  }
                });
              }
            }), null), Fe(B, _e(Dt, {
              get when() {
                return Wr(() => !!e.onDismiss)() && r() === "inline";
              },
              get children() {
                return x();
              }
            }), null), B;
          })();
        })(), null), Fe(F, _e(Dt, {
          get when() {
            return Wr(() => !!(!e.title && e.onDismiss && e.icon))() && r() === "inline";
          },
          get children() {
            return x();
          }
        }), null), F;
      }
    }), _e(Dt, {
      get when() {
        return e.message;
      },
      get children() {
        var F = q8y();
        return Fe(F, (() => {
          var H = Wr(() => typeof e.message == "string");
          return () => H() ? (() => {
            var B = Qsa();
            return Fe(B, _e(e7y, {
              allowCommandLinks: !0,
              class: "text-[12px] select-text [color:var(--vscode-foreground)]",
              finished: !0,
              get rawText() {
                return e.message;
              },
              services: {
                openLink: (G, j) => {
                  if (/^https?:\/\//i.test(G)) {
                    if (t.analyticsService.trackEvent("composer.warning_popup.https_link_clicked", {
                      url: G
                    }), j.openInBrowser) {
                      BZ(t.openerService, G, {
                        openExternal: !0
                      });
                      return;
                    }
                    t.commandService.executeCommand("workbench.action.openBrowserEditor", {
                      url: G
                    });
                    return;
                  }
                  BZ(t.openerService, G, {
                    allowCommands: j.allowCommands && !!e.allowCommandLinksPotentiallyUnsafe
                  });
                }
              }
            })), Dn(() => Ki(B, e.title ? "composer-warning-message-with-title" : "composer-warning-message-without-title")), B;
          })() : (() => {
            var B = Qsa();
            return Fe(B, () => e.message), Dn(() => Ki(B, `composer-error-message ${e.title ? "composer-warning-message-with-title" : "composer-warning-message-without-title"}`)), B;
          })();
        })()), F;
      }
    }), _e(Dt, {
      get when() {
        return e.children;
      },
      get children() {
        var F = z8y();
        return Fe(F, () => e.children), F;
      }
    }), _e(Dt, {
      get when() {
        return A();
      },
      get children() {
        var F = K8y(),
          H = F.firstChild;
        return Fe(F, _e(Dt, {
          get when() {
            return e.tertiaryButton;
          },
          children: B => _e(Od, {
            get id() {
              return B().id;
            },
            variant: "text",
            get onClick() {
              return B().onClick;
            },
            get class() {
              return `h-fit composer-warning-button composer-warning-button-tertiary ${B().class || ""}`;
            },
            get style() {
              return B().style;
            },
            get textStyle() {
              return B().textStyle;
            },
            get hintText() {
              return e.tertiaryButtonHintText;
            },
            get isLoading() {
              return B().isLoading;
            },
            get "data-testid"() {
              return B().testId;
            },
            get keybinding() {
              return y(v());
            },
            get children() {
              var G = Jsa();
              return Fe(G, () => B().label), G;
            }
          })
        }), H), Fe(H, _e(Dt, {
          get when() {
            return e.primaryButton || e.secondaryButton;
          },
          get children() {
            return [_e(Dt, {
              get when() {
                return e.secondaryButton;
              },
              children: B => _e(Od, {
                get id() {
                  return B().id;
                },
                get variant() {
                  return B().variant ?? "secondary";
                },
                get onClick() {
                  return B().onClick;
                },
                get class() {
                  return `h-fit composer-warning-button ${B().class || ""}`;
                },
                get style() {
                  return B().style;
                },
                get textStyle() {
                  return B().textStyle;
                },
                get hintText() {
                  return e.secondaryButtonHintText;
                },
                get isLoading() {
                  return B().isLoading;
                },
                get "data-testid"() {
                  return B().testId;
                },
                get keybinding() {
                  return y(f());
                },
                get children() {
                  var G = Jsa();
                  return Fe(G, () => B().label), G;
                }
              })
            }), _e(Dt, {
              get when() {
                return e.secondaryDropdown && !e.secondaryButton;
              },
              get children() {
                return [_e(Od, {
                  id: h,
                  variant: "text",
                  class: "composer-tool-call-allowlist-button h-fit",
                  get rightCodicon() {
                    return Oe.chevronDown;
                  },
                  onClick: B => {
                    if (B.preventDefault(), B.stopPropagation(), c()) {
                      u();
                      return;
                    }
                    const G = B.currentTarget.getBoundingClientRect();
                    l({
                      x: G.left - 6,
                      y: G.bottom + 3
                    });
                  },
                  get children() {
                    return w();
                  }
                }), _e(Dt, {
                  get when() {
                    return c();
                  },
                  children: B => _e(iSe, {
                    width: 180,
                    get position() {
                      return B();
                    },
                    onClose: () => {
                      u();
                    },
                    get sections() {
                      return E();
                    }
                  })
                })];
              }
            }), _e(Dt, {
              get when() {
                return e.primaryButton;
              },
              children: B => _e(Od, {
                get id() {
                  return B().id;
                },
                variant: "primary",
                get onClick() {
                  return B().onClick;
                },
                get class() {
                  return `h-fit composer-warning-button ${B().class || ""}`;
                },
                get style() {
                  return B().style;
                },
                get textStyle() {
                  return B().textStyle;
                },
                get hintText() {
                  return e.primaryButtonHintText;
                },
                get isLoading() {
                  return B().isLoading;
                },
                get "data-testid"() {
                  return B().testId;
                },
                get keybinding() {
                  return y(g());
                },
                get children() {
                  var G = Jsa();
                  return Fe(G, () => B().label), G;
                }
              })
            })];
          }
        })), Dn(B => {
          var G = ["composer-warning-popup-control-row", "flex gap-1.5", e.tertiaryButton ? "justify-between" : "justify-end", "items-center flex-row"].filter(Boolean).join(" "),
            j = `flex gap-1.5 items-center ${e.wrapButtons ? "flex-wrap" : ""}`;
          return G !== B.e && Ki(F, B.e = G), j !== B.t && Ki(H, B.t = j), B;
        }, {
          e: void 0,
          t: void 0
        }), F;
      }
    })];
  return [_e(Dt, {
    get when() {
      return r() === "modal";
    },
    get children() {
      return _e(VIe, {
        get closeModal() {
          return e.onDismiss ?? (() => {});
        },
        backOpacity: .3,
        xOpacity: .5,
        disableClickOff: !1,
        center: !0,
        get disableX() {
          return !e.onDismiss;
        },
        extras: {
          style: {
            width: "520px",
            "max-width": "90vw",
            padding: "0"
          }
        },
        interiorStyle: {
          padding: "12px"
        },
        get children() {
          var F = Z8y();
          F.addEventListener("keydown", L);
          var H = s;
          return typeof H == "function" ? ou(H, F) : s = F, Fe(F, O), F;
        }
      });
    }
  }), _e(Dt, {
    get when() {
      return r() === "inline";
    },
    get children() {
      return [Wr(() => Wr(() => !!e.showBackdrop)() && J8y()), (() => {
        var F = Q8y();
        return F.addEventListener("focusout", () => i(!1)), F.addEventListener("focusin", () => i(!0)), F.addEventListener("keydown", H => {
          n() && L(H);
        }), ou(H => {
          o = H ?? void 0;
        }, F), Fe(F, O), Dn(H => {
          var B = ["flex flex-col", "border-[var(--vscode-dropdown-border)] border border-solid absolute -left-px -right-px z-[11]", "p-3 rounded-lg shadow-md fade-in-fast", e.positionBottom && e.toolbarHeight === void 0 ? "bottom-full mb-1" : e.positionBottom ? "bottom-full" : "top-full mt-1", "composer-warning-popup"].join(" "),
            G = M();
          return B !== H.e && Ki(F, H.e = B), H.t = Oa(F, G, H.t), H;
        }, {
          e: void 0,
          t: void 0
        }), F;
      })()];
    }
  })];
}
I(), I(), Ve(), mi(), ti(), yi(), xae(), Zoe(), $N(), Phr(), _Ee(), v0(), ho(), I();
var t7y = new Set(["github.com", "gitlab.com", "bitbucket.org"]);
function hQp(e) {
  return t7y.has(e.toLowerCase());
}
function n7y(e) {
  const t = e.trim();
  if (t.length === 0 || t.startsWith("git@")) return;
  const i = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(t) ? t : `https://${t}`;
  return URL.parse(i) ?? void 0;
}
function i7y(e) {
  const t = /^git@([^:\s]+):([^/\s]+)\/([^\s]+)$/.exec(e.trim());
  if (!t) return !1;
  const n = t[1];
  return hQp(n);
}
function pQp(e) {
  const t = e.trim();
  if (t.length === 0) return !1;
  if (i7y(t)) return !0;
  const n = n7y(t);
  return !n || !hQp(n.hostname) ? !1 : n.pathname.split("/").map(r => r.trim()).filter(r => r.length > 0).length >= 2;
}
function r7y(e, t) {
  const n = e.trim();
  if (n.length === 0) return {
    kind: "first-party",
    query: ""
  };
  const i = t?.allowThirdPartyRepoParsing ?? !0;
  if (i && pQp(n)) return {
    kind: "github-url",
    repoUrl: n
  };
  const r = n.indexOf("@");
  if (i && r > 0) {
    const s = n.slice(0, r).trim(),
      o = n.slice(r + 1).trim();
    if (s.length > 0 && pQp(o)) return {
      kind: "named-github-url",
      pluginName: s,
      repoUrl: o
    };
  }
  return {
    kind: "first-party",
    query: n
  };
}
function s7y(e, t) {
  const n = t?.trim().toLowerCase();
  return n ? e.filter(i => {
    const r = i.name.trim().toLowerCase(),
      s = (i.displayName ?? "").trim().toLowerCase();
    return r === n || s === n;
  }) : e;
}
function o7y(e) {
  switch (e.kind) {
    case "first-party":
      return e.query;
    case "github-url":
      return "";
    case "named-github-url":
      return e.pluginName;
    default:
      return e;
  }
}
function a7y() {
  const e = window.getSelection();
  if (e && e.rangeCount > 0) {
    const t = e.getRangeAt(0),
      n = t.getBoundingClientRect();
    if (n.width === 0 && n.height === 0) {
      const i = t.startContainer.parentElement;
      if (i) {
        const r = i.getBoundingClientRect();
        return {
          x: r.left,
          yTop: r.top,
          yBottom: r.bottom
        };
      }
    }
    return {
      x: n.left,
      yTop: n.top,
      yBottom: n.bottom
    };
  }
  return {
    x: 0,
    yTop: 0,
    yBottom: 0
  };
}
function Qjn(e, t) {
  const n = t?.installedPlugins;
  if (e === "add") {
    const r = t?.allMarketplacePlugins;
    if (r === void 0) return;
    if (n === void 0) return r;
    const s = new Set(n.filter(o => o.sources.includes("user")).map(o => o.plugin.id));
    return r.filter(o => !s.has(o.id));
  }
  return n === void 0 ? void 0 : n.filter(r => r.sources.includes("user")).map(r => r.plugin);
}
function c7y(e) {
  const t = xr(),
    n = Dhr(t.cursorAuthenticationService),
    [i] = tIe(t.pluginsProviderService.pluginsCache),
    r = iI("import_3p_plugins"),
    [s, o] = $t(0);
  sn(() => {
    const ne = t.adminSettingsService.onDidChange(() => {
      o(oe => oe + 1);
    });
    Rn(() => ne.dispose());
  });
  const a = He(() => (s(), r() ? t.cursorAuthenticationService.getTeamId() ? t.adminSettingsService.getCached().allowThirdPartyPluginImports !== !1 : !0 : !1)),
    c = async (ne, oe, ce) => await t.pluginsProviderService.parseGitHubRepoForPlugins({
      gitUrl: ne,
      gitRef: ce,
      signal: oe,
      source: "plugin_search_menu"
    }),
    [l, u] = $t(yr(() => Qjn(e.action, i()) ?? [])),
    [h, p] = $t(yr(() => Qjn(e.action, i()) === void 0)),
    [g, f] = $t(yr(() => Qjn(e.action, i()) !== void 0)),
    [v, b] = $t(null),
    [y, w] = $t([]),
    [E, x] = $t(!1),
    [A, M] = $t(!1),
    [D, L] = $t(null),
    [O, F] = $t(new Map()),
    H = a7y(),
    B = He(() => r7y(e.searchQuery ?? "", {
      allowThirdPartyRepoParsing: a()
    })),
    G = He(() => {
      if (e.action !== "add") return !1;
      const ne = B();
      return ne.kind === "github-url" || ne.kind === "named-github-url";
    }),
    j = He(() => e.action === "add" ? o7y(B()) : e.searchQuery ?? ""),
    q = async () => {
      g() || (p(!0), f(!1));
      let ne = l(),
        oe = null;
      try {
        e.action === "add" ? await Promise.all([t.pluginsProviderService.refreshInstalledPlugins({
          useReplica: !0
        }), t.pluginsProviderService.refreshMarketplacePlugins(n)]) : await t.pluginsProviderService.refreshInstalledPlugins({
          useReplica: !0
        });
        const ce = Qjn(e.action, t.pluginsProviderService.pluginsCache.get());
        ce === void 0 ? oe = "Failed to load plugins" : ne = ce;
      } catch (ce) {
        t.composerLogService.error("Failed to fetch plugins:", ce), oe = "Failed to load plugins";
      } finally {
        bh(() => {
          u(ne), b(oe), p(!1), f(!0);
        });
      }
    };
  sn(() => {
    const ne = Qjn(e.action, i());
    ne === void 0 || g() || bh(() => {
      u(ne), b(null), p(!1), f(!0);
    });
  }), il(() => {
    q();
  }), sn(() => {
    if (!G()) {
      bh(() => {
        w([]), x(!1), M(!1), L(null), F(new Map());
      });
      return;
    }
    const ne = B();
    if (ne.kind !== "github-url" && ne.kind !== "named-github-url") return;
    const oe = ne.kind === "named-github-url" ? ne.pluginName : void 0,
      ce = new AbortController();
    let le = !1;
    const ue = window.setTimeout(() => {
      (async () => {
        bh(() => {
          x(!0), M(!1), L(null), w([]), F(new Map());
        });
        try {
          const de = await c(ne.repoUrl, ce.signal);
          if (le || ce.signal.aborted) return;
          const pe = s7y(de.plugins, oe),
            fe = new Map(),
            me = pe.map(Ce => {
              const ye = Mw_(Ce, de);
              return fe.set(ye.id, {
                entry: Ce,
                repoResult: de,
                pluginKey: ye.id
              }), ye;
            });
          bh(() => {
            w(me), F(fe), L(null), x(!1), M(!0);
          });
        } catch (de) {
          if (le || ce.signal.aborted) return;
          t.composerLogService.error("Failed to parse plugin repository:", de), bh(() => {
            w([]), F(new Map()), L("Failed to parse repository"), x(!1), M(!0);
          });
        }
      })();
    }, 350);
    Rn(() => {
      le = !0, window.clearTimeout(ue), ce.abort();
    });
  });
  const z = He(() => G() ? y() : l()),
    Y = He(() => G() ? E() : h()),
    Z = He(() => G() ? A() : g()),
    X = He(() => G() ? D() : v()),
    K = He(() => G() ? "Parsing repo..." : "Loading plugins..."),
    Q = ne => {
      const oe = O().get(ne.id),
        ce = oe ? `${ne.name}@${oe.repoResult.repositoryUrl}` : ne.name,
        le = e.action === "remove" ? LOy(i(), ne.id) : void 0,
        ue = Ejn(ne, {
          slashCommandValue: ce,
          installedSources: le,
          thirdPartySource: oe ? {
            repositoryUrl: oe.repoResult.repositoryUrl,
            gitRef: oe.repoResult.defaultBranch || oe.repoResult.commitSha,
            marketplaceName: oe.repoResult.marketplaceName,
            pluginKey: oe.pluginKey,
            gitPath: oe.entry.gitPath,
            parsedPlugin: F9t(oe.entry)
          } : void 0
        });
      e.composerDataHandle.setData("pluginFlowState", {
        step: "pending",
        action: e.action,
        selectedPlugin: ue
      }), e.onPluginSelected?.(ce);
    },
    te = () => {
      e.onClose();
    },
    ee = () => {
      t.instantiationService.invokeFunction(ne => {
        qNe(ne, {
          kind: "browse"
        });
      });
    };
  return _e(aj, {
    reactComponent: HTv,
    get reactProps() {
      return {
        action: e.action,
        anchor: e.commandAnchor ?? {
          x: H.x,
          yTop: H.yTop,
          yBottom: H.yBottom
        },
        error: X(),
        hasLoaded: Z(),
        isLoading: Y(),
        loadingText: K(),
        onBrowseMarketplace: ee,
        onClose: te,
        onSelectPlugin: Q,
        open: !0,
        placement: e.placement,
        plugins: z(),
        searchQuery: j()
      };
    },
    get portalRoot() {
      return t.portalElement;
    }
  });
}
I(), yi(), $u(), eo(), Cw(), uZt(), Zoe(), u7n(), di();
function l7y(e) {
  const t = ["user"];
  return e.hasWorkspaceFolder && t.push("project"), t;
}
function u7y(e) {
  return {
    step: "search",
    action: e,
    selectedPlugin: null
  };
}
function d7y(e) {
  return wup(e);
}
async function h7y({
  flowState: e,
  scope: t,
  variables: n,
  pluginsProviderService: i,
  cursorAuthenticationService: r,
  instantiationService: s,
  pluginComponents: o
}) {
  if (e.step !== "confirm" || !e.selectedPlugin) throw new Error("Plugin flow is not in confirm state");
  const a = e.action === "add";
  let c = 1;
  const l = e.selectedPlugin,
    u = o ?? d7y(l),
    h = await r.dashboardClient(),
    p = {
      headers: od(zn())
    };
  if (!a) {
    const f = l.installedSources;
    c = Array.isArray(f) && f.length > 0 ? f.length : 1;
  }
  let g = !1;
  if (a) {
    if (l.sourceType === "third-party" && l.thirdPartySource !== void 0) {
      const v = l.thirdPartySource;
      if (!v) throw new Error("Missing third-party plugin source metadata");
      await zz_({
        scope: t,
        source: {
          repositoryUrl: v.repositoryUrl,
          gitRef: v.gitRef,
          marketplaceName: v.marketplaceName,
          pluginKey: v.pluginKey,
          gitPath: v.gitPath,
          parsedPlugin: v.parsedPlugin
        },
        variables: n,
        pluginsProviderService: i,
        cursorAuthenticationService: r
      });
    } else if (t === "project") await i.installProjectPlugin({
      type: "first-party",
      key: l.name
    });else if (t === "team") {
      const v = r.getTeamId();
      if (!v) throw new Error("No team ID available");
      const b = await h.installTeamPlugin(new Sjt({
        pluginId: BigInt(l.id),
        teamId: v
      }), p);
      b.install?.plugin && (i.upsertInstalledPluginInCache({
        plugin: PF(b.install.plugin),
        sources: ["team"]
      }), g = !0);
    } else {
      const v = await h.installUserPlugin(new Ntt({
        pluginId: BigInt(l.id),
        variables: n ? rd.fromJson(n) : void 0
      }), p);
      v.install?.plugin && (i.upsertInstalledPluginInCache({
        plugin: PF(v.install.plugin),
        sources: ["user"]
      }), g = !0);
    }
  } else if (g = t !== "project", t === "project") await i.removeProjectPlugin(l.name);else if (t === "team") {
    const f = r.getTeamId();
    if (!f) throw new Error("No team ID available");
    await h.uninstallTeamPlugin(new kqi({
      pluginId: BigInt(l.id),
      teamId: f
    }), p), i.removeInstalledPluginSourceFromCache(l.id.toString(), "team");
  } else await h.uninstallUserPlugin(new Sqi({
    pluginId: BigInt(l.id)
  }), p), i.removeInstalledPluginSourceFromCache(l.id.toString(), "user");
  return t === "project" || !g ? jdr(i) : i.notifyPluginsChangedWithoutRefetch(), (u.hasMcpServers || u.hasSkillsOrRules || u.hasCommands || u.hasSubagents) && (await s.invokeFunction(f => NUo(f, u))), {
    removeActionScopeCountBefore: c
  };
}
I(), ti(), xy(), ho(), I(), xy();
var mQp = "cursor-voice-dictation",
  p7y = class {
    constructor(e) {
      this.editor = e, this.needsSeparator = !1;
    }
    commit(e, t) {
      this.editor.update(() => {
        const n = this.$resolveVoiceNode();
        n !== void 0 && _Hv("history-merge");
        const i = n ?? this.$appendVoiceNode(),
          r = this.needsSeparator && !/^\s/.test(e) ? " " : "";
        if (i.setTextContent(r + e), t === "final") {
          i.isUnmergeable() && i.toggleUnmergeable();
          const s = i.getTextContentSize();
          i.select(s, s);
        }
      }, {
        tag: mQp,
        discrete: !0
      }), t === "final" && this.reset();
    }
    reset() {
      this.voiceNodeKey = void 0, this.needsSeparator = !1;
    }
    $resolveVoiceNode() {
      if (this.voiceNodeKey === void 0) return;
      const e = BI(this.voiceNodeKey);
      return _l(e) && e.isAttached() ? e : void 0;
    }
    $appendVoiceNode() {
      const e = m7y();
      this.needsSeparator = /\S$/.test(e.getTextContent());
      const t = q_("");
      return t.toggleUnmergeable(), e.append(t), this.voiceNodeKey = t.getKey(), t;
    }
  };
function m7y() {
  const e = Qp(),
    t = e.getLastChild();
  if (Yc(t)) return t;
  const n = Lx();
  return e.append(n), n;
}
var g7y = e => {
    const [t] = Fb(),
      n = xr(),
      i = He(() => _ra(e.composerId, e.bubbleId)),
      r = new p7y(t);
    let s;
    Rn(() => {
      s !== void 0 && c() && n.voiceInputService.cancel(), r.reset();
    });
    const o = (...y) => yr(() => {
        const w = n.voiceInputService.getState();
        return y.includes(w.status) && w.ownerId === i();
      }),
      a = () => o("requesting_permission", "recording"),
      c = () => o("requesting_permission", "recording", "processing"),
      l = He(() => CKp(n.composerDataService, e.composerId, e.bubbleId)),
      u = He(() => {
        const y = n.composerDataService.allComposersData.selectedComposerIds;
        return !l() || !y.includes(e.composerId);
      }),
      h = y => {
        const w = y === "mic-open" ? a() : c();
        s === void 0 || !w || (r.reset(), n.voiceInputService.cancel());
      },
      p = n.voiceInputService.onTranscriptCommit(y => {
        s === void 0 || y.ownerId !== yr(i) || r.commit(y.text, y.kind);
      });
    Rn(() => p.dispose());
    const g = n.voiceInputService.onSubmitRequested(y => {
      if (s === void 0 || y.ownerId !== yr(i)) return;
      const w = t.getEditorState().read(() => Qp().getTextContent()),
        E = JSON.stringify(t.getEditorState());
      n.composerChatService.submitChatMaybeAbortCurrent(yr(() => e.composerId), w, {
        richText: E
      });
    });
    Rn(() => g.dispose());
    const f = n.voiceInputService.onStateChanged(y => {
      if (y.ownerId === yr(i) && (y.status === "requesting_permission" || y.status === "recording")) {
        s ??= t.getEditorState(), yr(u) && h("mic-open");
        return;
      }
      if (y.status !== "idle" && y.status !== "error" || s === void 0) return;
      const w = s;
      s = void 0, y.status === "error" && t.setEditorState(w), r.reset(), y.status === "idle" && yr(l) && t.focus();
    });
    Rn(() => f.dispose()), sn(() => {
      u() && h("mic-open");
    });
    const v = t.registerUpdateListener(({
      tags: y,
      dirtyElements: w,
      dirtyLeaves: E
    }) => {
      y.has(mQp) || y.has(Wjn) || (w.size > 0 || E.size > 0) && h("any");
    });
    Rn(() => v());
    const b = t.registerCommand(Q1e, () => c() ? (n.voiceInputService.cancel(), !0) : !1, uLe);
    return Rn(() => b()), [];
  },
  f7y = Et("<span>Try <!> "),
  rkr = Et("<div>"),
  gQp = Et("<div><div>"),
  v7y = Et("<div>Allow agent to see and interact with <!>?"),
  eoa = Et("<div class=composer-limit-hit-bubble-gap>"),
  _7y = Et("<div class=composer-input-edit-banner><span class=composer-input-edit-banner-text></span><button class=composer-input-edit-banner-cancel>"),
  b7y = Et("<span>"),
  y7y = Et("<span>Skip and Continue"),
  S7y = Et("<div><div class=composer-input-blur-wrapper>"),
  k7y = Et("<div class=composer-context-usage-tray-slot>");
function w7y(e) {
  return {
    id: e.uuid,
    name: e.filename,
    url: vYt(e.path, e.loadedAt)
  };
}
var fQp = () => ({
    onError(t) {
      throw t;
    },
    nodes: [Lrt, jQt]
  }),
  C7y = VI(w8y),
  T7y = VI(u2v),
  E7y = VI(v8y),
  I7y = !1;
function vQp(e) {
  const t = He(() => e.notification.suggestedMode === "plan"),
    n = He(() => e.notification.variant === "control"),
    i = He(() => t() ? Oe.todos : Oe.bug),
    r = He(() => t() ? "var(--cursor-text-yellow-primary, #e5c07b)" : "var(--cursor-text-red-primary, #e06c75)"),
    s = He(() => t() ? "Plan Mode" : "Debug Mode"),
    o = () => (() => {
      var a = f7y(),
        c = a.firstChild,
        l = c.nextSibling,
        u = l.nextSibling;
      return a.style.setProperty("display", "flex"), a.style.setProperty("align-items", "center"), a.style.setProperty("gap", "4px"), Fe(a, s, l), Fe(a, _e(gUy, {
        combo: "Shift+Tab"
      }), null), a;
    })();
  return _e(Dt, {
    get when() {
      return n();
    },
    get fallback() {
      return _e(Den, {
        ref(a) {
          var c = e.ref;
          typeof c == "function" ? c(a) : e.ref = a;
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
          return e.onClick;
        }
      });
    },
    get children() {
      return _e(Den, {
        ref(a) {
          var c = e.ref;
          typeof c == "function" ? c(a) : e.ref = a;
        },
        get description() {
          return o();
        },
        get onClick() {
          return e.onClick;
        }
      });
    }
  });
}
var x7y = new Set([jw.MCP, jw.NetworkAccess, jw.GitHubAuth]);