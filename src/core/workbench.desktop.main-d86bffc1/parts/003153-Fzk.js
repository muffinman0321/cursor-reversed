function Fzk() {
  const e = xr(),
    {
      showHover: t,
      hideHover: n
    } = SB(100),
    i = Ug();
  i.set(iFa, yr(() => mBn(e.updateService.state)));
  const r = $a(i, nFa),
    s = f => i.set(nFa, f),
    o = $a(i, iFa),
    a = f => i.set(iFa, f),
    c = e.updateService.onStateChange(f => {
      a(mBn(f));
    });
  Rn(() => {
    c.dispose();
  });
  const l = He(() => o() !== void 0),
    u = _Et("ide_update_ux_exp", "variant", () => l()),
    h = He(() => l() && u() === "sidebar");
  sn(() => {
    if (!r()) return;
    const f = e.lifecycleService.onShutdownVeto(() => s(!1)),
      v = e.lifecycleService.onBeforeShutdownError(() => s(!1));
    Rn(() => {
      f.dispose(), v.dispose();
    });
  });
  let p = !1;
  Rn(() => {
    p = !0;
    const f = i.get(Fei);
    f !== void 0 && (clearTimeout(f), i.set(Fei, void 0));
  });
  const g = f => {
    f.stopPropagation(), f.preventDefault(), !r() && (i.set(Ozk, {
      armRestartTimer: () => setTimeout(() => {
        p || (i.set(Fei, void 0), e.commandService.executeCommand(MRa, "agent_sidebar").then(v => {
          v === "restartSkipped" && !p && s(!1);
        }).catch(() => {
          p || s(!1);
        }));
      }, Nzk)
    }), n());
  };
  return _e(Dt, {
    get when() {
      return h();
    },
    get children() {
      var f = Mzk(),
        v = f.firstChild;
      return f.addEventListener("click", g), f.addEventListener("mouseleave", () => n()), f.addEventListener("mouseenter", b => {
        t({
          target: b.currentTarget,
          content: r() ? Lzk : Pzk(o()),
          appearance: {
            compact: !0,
            showPointer: !0
          },
          position: {
            hoverPosition: Al.ABOVE
          }
        });
      }), Fe(f, _e(Dt, {
        get when() {
          return r();
        },
        get children() {
          return Rzk();
        }
      }), v), Fe(v, () => r() ? q7m : V7m), Dn(b => {
        var y = r() ? "true" : "false",
          w = r() ? q7m : V7m,
          E = r() ? "true" : "false";
        return y !== b.e && Bs(f, "data-installing", b.e = y), w !== b.t && Bs(f, "aria-label", b.t = w), E !== b.a && Bs(f, "aria-busy", b.a = E), b;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), f;
    }
  });
}
var Bzk = Et("<span class=agent-sidebar-footer-private-inference role=img data-private-inference-indicator>"),
  Uzk = Et("<img alt>"),
  $zk = Et("<span class=agent-sidebar-footer-avatar-badge>"),
  Hzk = Et("<div class=agent-sidebar-footer-avatar-slot><div class=agent-sidebar-footer-avatar>"),
  Wzk = Et("<span class=agent-sidebar-footer-avatar-initials>"),
  Gzk = Et("<span class=agent-sidebar-footer-name>"),
  jzk = Et('<div class=agent-sidebar-footer-plan-row><span class="agent-sidebar-footer-plan agent-sidebar-footer-plan--with-adornment">'),
  Vzk = Et("<div class=agent-sidebar-footer-text>"),
  qzk = Et('<div class=agent-sidebar-footer-skeletons><span class="agent-sidebar-footer-skeleton agent-sidebar-footer-skeleton--name"></span><span class="agent-sidebar-footer-skeleton agent-sidebar-footer-skeleton--plan">'),
  zzk = Et("<span class=agent-sidebar-footer-plan>"),
  Kzk = Et("<div class=agent-sidebar-footer>"),
  Yzk = "Cursor",
  z7m = k(4745, null);
function Xzk() {
  const e = xr(),
    t = xjn(),
    n = e.reactiveStorageService,
    i = e.cursorAuthenticationService,
    [r, s] = $t(hpr),
    [o, a] = $t(!1),
    [c, l] = $t(n.applicationUserPersistentStorage.isEnterprise ?? !1);
  return sn(() => {
    const h = n.onChangeEffectManuallyDisposed({
      deps: [() => n.applicationUserPersistentStorage.isEnterprise],
      onChange: () => {
        l(n.applicationUserPersistentStorage.isEnterprise ?? !1);
      }
    });
    Rn(() => h.dispose());
  }), sn(() => {
    if (!t.signedIn()) {
      s(hpr), a(!1);
      return;
    }
    let h = !1;
    a(!0), (async () => {
      const p = await P_p(i);
      h || (s(p), a(!1));
    })(), Rn(() => {
      h = !0;
    });
  }), He(() => {
    const h = r(),
      p = t.displayEmail().trim(),
      g = h.displayName.length > 0 ? h.displayName : p.length > 0 ? p : Yzk,
      f = rsm({
        membershipType: t.membershipType(),
        subscriptionStatus: t.subscriptionStatus(),
        isEnterpriseTeam: c(),
        teamName: h.teamName
      });
    return {
      signedIn: t.signedIn(),
      displayName: g,
      planLabel: f,
      profilePictureUrl: h.pictureUrl,
      initials: Btb(g),
      isProfilePending: t.signedIn() && o()
    };
  });
}
function K7m() {
  const {
    showHover: e,
    hideHover: t
  } = SB(100);
  return (() => {
    var n = Bzk();
    return n.addEventListener("mouseleave", () => t()), n.addEventListener("mouseenter", i => e({
      target: i.currentTarget,
      content: z7m,
      appearance: {
        compact: !0,
        showPointer: !0
      },
      position: {
        hoverPosition: Al.ABOVE
      }
    })), Bs(n, "aria-label", z7m), Fe(n, _e(jje, {
      name: "lock",
      variant: "outline",
      size: 12
    })), n;
  })();
}
function Zzk(e) {
  const [t, n] = $t(!1);
  sn(() => {
    e.src, n(!1);
  });
  const i = () => !!e.src && !t();
  return (() => {
    var r = Hzk(),
      s = r.firstChild;
    return Fe(s, _e(Dt, {
      get when() {
        return i();
      },
      get fallback() {
        return (() => {
          var o = Wzk();
          return Fe(o, () => e.initials), o;
        })();
      },
      get children() {
        var o = Uzk();
        return o.addEventListener("error", () => n(!0)), Dn(() => Bs(o, "src", e.src)), o;
      }
    })), Fe(r, _e(Dt, {
      get when() {
        return e.badge;
      },
      get children() {
        var o = $zk();
        return Fe(o, () => e.badge), o;
      }
    }), null), Dn(() => Bs(s, "data-pending", e.isPending ? "true" : void 0)), r;
  })();
}
function Qzk(e) {
  const t = () => e.privateInferenceEnabled && !e.account.isProfilePending,
    n = () => e.privateInferenceEnabled && !t();
  return [_e(Zzk, {
    get src() {
      return e.account.profilePictureUrl;
    },
    get initials() {
      return e.account.initials;
    },
    get isPending() {
      return e.account.isProfilePending;
    },
    get badge() {
      return Wr(() => !!n())() ? _e(K7m, {}) : void 0;
    }
  }), (() => {
    var i = Vzk();
    return Fe(i, _e(Dt, {
      get when() {
        return !e.account.isProfilePending;
      },
      get fallback() {
        return qzk();
      },
      get children() {
        return [(() => {
          var r = Gzk();
          return Fe(r, () => e.account.displayName), r;
        })(), _e(Dt, {
          get when() {
            return t();
          },
          get fallback() {
            return (() => {
              var r = zzk();
              return Fe(r, () => e.account.planLabel), r;
            })();
          },
          get children() {
            var r = jzk(),
              s = r.firstChild;
            return Fe(s, () => e.account.planLabel), Fe(r, _e(K7m, {}), null), r;
          }
        })];
      }
    })), i;
  })()];
}
function Jzk(e) {
  const t = xr(),
    n = Xzk(),
    i = t.privateInferenceEnablementService.enablement === "enabled";
  return (() => {
    var r = Kzk();
    return Bs(r, "data-private-inference", i ? "true" : void 0), Fe(r, _e(Dt, {
      get when() {
        return n().signedIn;
      },
      get children() {
        return [_e(Qzk, {
          get account() {
            return n();
          },
          privateInferenceEnabled: i
        }), _e(Fzk, {})];
      }
    }), null), Fe(r, _e(aj, {
      reactComponent: Szk,
      get reactProps() {
        return {
          selectedValues: e.environmentFilterValues(),
          onToggleValue: e.onToggleEnvironmentValue
        };
      },
      get portalRoot() {
        return t.portalElement;
      },
      style: {
        display: "flex",
        "margin-left": "auto"
      }
    }), null), r;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Rb(), m9(), Tg(), ho(), gKt(), bL(), wae(), kB();
var eKk = Et("<div class=agent-sidebar-header-top-row>"),
  tKk = Et("<div class=agent-sidebar-header><div class=agent-sidebar-header-actions>");
function nKk() {
  const e = xr();
  return _e(yDt, {
    name: "Search",
    get icon() {
      return _e(jje, {
        name: "magnifying-glass",
        size: 14
      });
    },
    onClick: () => {
      e.quickInputService.quickAccess.show(u1r);
    }
  });
}
function iKk() {
  const e = xr(),
    t = UN(goe);
  return _e(yDt, {
    name: "New Agent",
    get icon() {
      return _e(jje, {
        name: "agent",
        size: 14
      });
    },
    get shortcutLabel() {
      return t();
    },
    onClick: () => {
      e.commandService.executeCommand(goe, {
        view: e.composerViewsService.getDefaultLocation(),
        source: "sidebar"
      });
    }
  });
}
function rKk(e) {
  const t = xr();
  return _e(yDt, {
    name: "Automations",
    get icon() {
      return _e(jje, {
        name: "robot",
        size: 14,
        class: "agent-sidebar-automations-icon"
      });
    },
    get trailingIcon() {
      return Wr(() => !!e.opensEditorTab())() ? void 0 : _e(jje, {
        name: "arrow-right-up",
        size: 12,
        class: "agent-sidebar-outlink-icon"
      });
    },
    onClick: () => {
      if (e.opensEditorTab()) {
        t.commandService.executeCommand(t8m);
        return;
      }
      t.commandService.executeCommand(hae, {
        agentsWindowOpenSource: "ide_agents_sidebar",
        startupHandoff: !1,
        deeplinkUrl: "cursor://anysphere.cursor-deeplink/automations"
      });
    }
  });
}
function sKk() {
  const e = xr();
  return _e(yDt, {
    name: "Customize",
    get icon() {
      return _e(jje, {
        name: "extensions",
        size: 14
      });
    },
    onClick: () => {
      e.commandService.executeCommand(H6n, {
        source: "agent_layout_browse_button"
      });
    }
  });
}
function oKk(e) {
  const t = xr(),
    n = UN(fyr),
    {
      showHover: i,
      hideHover: r
    } = SB(300),
    s = He(() => {
      const c = n();
      return c ? `Toggle Agents Side Bar (${c})` : "Toggle Agents Side Bar";
    }),
    o = () => e.agentsSidebarOnLeft() ? wWe : CWe;
  return _e(bv, {
    class: "agent-sidebar-toggle-unified-button",
    get codicon() {
      return o();
    },
    size: 24,
    onClick: () => {
      t.commandService.executeCommand(yOe, {
        triggered_by: "mouse"
      });
    },
    onMouseEnter: c => (i({
      content: s(),
      target: c.currentTarget,
      appearance: {
        compact: !0
      },
      position: {
        hoverPosition: Al.BELOW
      }
    }), !0),
    onMouseLeave: () => (r(), !0)
  });
}
function aKk(e) {
  return (() => {
    var t = tKk(),
      n = t.firstChild;
    return Fe(t, _e(Dt, {
      get when() {
        return e.showHeaderLeadingControls();
      },
      get children() {
        var i = eKk();
        return Fe(i, _e(oKk, {
          get agentsSidebarOnLeft() {
            return e.agentsSidebarOnLeft;
          }
        })), Dn(() => i.classList.toggle("sidebar-on-right", !e.agentsSidebarOnLeft())), i;
      }
    }), n), Fe(n, _e(iKk, {}), null), Fe(n, _e(nKk, {}), null), Fe(n, _e(Dt, {
      get when() {
        return e.automationsEntrypointEnabled();
      },
      get children() {
        return _e(rKk, {
          get opensEditorTab() {
            return e.automationsOpensEditorTab;
          }
        });
      }
    }), null), Fe(n, _e(sKk, {}), null), t;
  })();
}
I(), Ve(), qC(), Kep();
function cKk(e) {
  switch (e.kind) {
    case "composer":
      return `composer:${e.composer.composerId}`;
    case "backgroundAgent":
      return `backgroundAgent:${e.bc.bcId}`;
    default:
      return eN(e);
  }
}
function lKk(e, t) {
  const n = e();
  switch (n.kind) {
    case "composer":
      return t.renderComposer(() => {
        const i = e();
        if (i.kind !== "composer") throw new Error("Keyed composer row changed item kind");
        return i;
      });
    case "backgroundAgent":
      return t.renderBackgroundAgent(() => {
        const i = e();
        if (i.kind !== "backgroundAgent") throw new Error("Keyed background agent row changed item kind");
        return i;
      });
    default:
      return eN(n);
  }
}
function uKk(e) {
  return _e(w9o, {
    get each() {
      return e.items;
    },
    by: cKk,
    children: t => lKk(t, e)
  });
}
function dKk(e) {
  return _e(w9o, {
    get each() {
      return e.sections;
    },
    by: t => t.key,
    get children() {
      return e.renderSection;
    }
  });
}
Aet(), I();
function hKk({
  backgroundComposerIds: e,
  archiveBackgroundComposer: t,
  batchSize: n = 5,
  scheduleNextBatch: i = queueMicrotask
}) {
  if (e.length === 0) return;
  if (!Number.isInteger(n) || n < 1) throw new RangeError("batchSize must be a positive integer");
  const r = s => {
    const o = Math.min(s + n, e.length);
    for (let a = s; a < o; a++) t(e[a]);
    o < e.length && i(() => r(o));
  };
  r(0);
}
function pKk({
  candidates: e,
  beforeTimestamp: t,
  storedPinnedIds: n
}) {
  const i = new Set(),
    r = new Set();
  for (const s of e) s.updatedAt >= t || s.isArchived || n.has(s.id) || n.has(s.pinKey) || (s.kind === "local" ? (i.add(s.id), s.linkedBackgroundComposerId && r.add(s.linkedBackgroundComposerId)) : r.add(s.id));
  return {
    localComposerIds: i,
    backgroundComposerIds: r
  };
}
var mKk = Et("<i>"),
  gKk = Et("<div>"),
  fKk = Et("<div class=agent-sidebar-section-chevron>"),
  vKk = Et("<span>"),
  _Kk = Et("<div><span class=agent-sidebar-section-title-text>"),
  bKk = Et("<div class=agent-sidebar-section-spinner>"),
  yKk = Et("<div class=agent-sidebar-section-refresh-spinner>"),
  SKk = Et("<span class=agent-sidebar-cell-environment-hint role=img>"),
  Y7m = Et("<span class=agent-sidebar-cell-caption>"),
  kKk = Et("<div class=agent-sidebar-list>"),
  wKk = Et("<div class=agent-sidebar-section>"),
  CKk = Et("<div class=agent-sidebar-sections>"),
  TKk = Et("<div class=agent-sidebar tabindex=0><div class=agent-sidebar-body>");
function EKk(e) {
  return (() => {
    var t = mKk();
    return Dn(() => Ki(t, `${Ft.asClassName(e.icon)} ${e.class ?? ""}`)), t;
  })();
}
function Vje(e) {
  const {
    showHover: t,
    hideHover: n
  } = eQ({
    delay: 300,
    additionalClasses: ["chat-hover-tooltip"]
  });
  return (() => {
    var i = gKk();
    return i.addEventListener("mouseleave", () => {
      e.hintText && n();
    }), i.addEventListener("mouseenter", r => {
      e.hintText && t(r, e.hintText);
    }), i.addEventListener("click", r => e.onClick?.(r)), i.addEventListener("mousedown", r => e.onMouseDown?.(r)), Fe(i, _e(jje, {
      get name() {
        return e.name;
      },
      get variant() {
        return e.variant;
      },
      get size() {
        return (e.size ?? 16) - 4;
      }
    })), Dn(r => {
      var s = `agent-sidebar-cell-action-button agent-sidebar-cursor-icon-button ${e.class ?? ""}`,
        o = `${e.size ?? 16}px`,
        a = `${e.size ?? 16}px`;
      return s !== r.e && Ki(i, r.e = s), o !== r.t && ((r.t = o) != null ? i.style.setProperty("width", o) : i.style.removeProperty("width")), a !== r.a && ((r.a = a) != null ? i.style.setProperty("height", a) : i.style.removeProperty("height")), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), i;
  })();
}
async function X7m(e) {
  const {
    title: t,
    detail: n,
    confirmLabel: i
  } = zqk();
  return (await e.openDialog({
    title: t,
    message: n,
    primaryButton: {
      id: "archive",
      label: i
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    },
    dialogIcon: Oe.warning
  })) === "archive";
}
function IKk(e) {
  const t = () => e.onToggle !== void 0,
    [n, i] = $t(!1);
  let r;
  const s = a => {
      a.stopPropagation(), e.onRefresh?.();
    },
    o = a => {
      a.stopPropagation(), n() ? (r && (clearTimeout(r), r = void 0), i(!1), e.onClear?.()) : (i(!0), r = setTimeout(() => {
        i(!1), r = void 0;
      }, 3e3));
    };
  return Rn(() => {
    r && clearTimeout(r);
  }), (() => {
    var a = _Kk(),
      c = a.firstChild;
    return a.addEventListener("click", () => e.onToggle?.()), Fe(c, () => e.title), Fe(a, _e(Dt, {
      get when() {
        return t();
      },
      get children() {
        return _e(Dt, {
          get when() {
            return !e.isLoading;
          },
          get fallback() {
            return (() => {
              var l = bKk();
              return Fe(l, _e(Sst, {
                size: 12
              })), l;
            })();
          },
          get children() {
            var l = fKk();
            return Fe(l, _e(jje, {
              name: "chevron-down-small",
              size: 16
            })), Dn(u => (u = e.isCollapsed ? "rotate(-90deg)" : void 0) != null ? l.style.setProperty("transform", u) : l.style.removeProperty("transform")), l;
          }
        });
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return e.onRefresh;
      },
      get children() {
        return _e(Dt, {
          get when() {
            return !e.isRefreshing;
          },
          get fallback() {
            return (() => {
              var l = yKk();
              return Fe(l, _e(Sst, {
                size: 12
              })), l;
            })();
          },
          get children() {
            return _e(bv, {
              class: "agent-sidebar-section-refresh-button",
              get codicon() {
                return Oe.refresh;
              },
              iconClass: "!text-[12px]",
              hintText: "Refresh",
              size: 16,
              onClick: s
            });
          }
        });
      }
    }), null), Fe(a, _e(Dt, {
      get when() {
        return e.onClear;
      },
      get children() {
        var l = vKk();
        return l.addEventListener("click", o), Fe(l, () => n() ? "Confirm" : "Archive All"), Dn(() => Ki(l, `agent-sidebar-section-clear-button ${n() ? "confirming" : ""}`)), l;
      }
    }), null), Dn(() => Ki(a, `agent-sidebar-section-title ${t() ? "collapsible" : ""}`)), a;
  })();
}
var xKk = VI(lzk),
  Z7m = VI(mzk);
function Q7m(e) {
  return (() => {
    var t = SKk();
    return Fe(t, _e(jje, {
      get name() {
        return e.environment === "cloud" ? "cloud" : "fork";
      },
      size: 12
    })), Dn(() => Bs(t, "aria-label", e.environment === "cloud" ? "Cloud Agent" : "Worktree")), t;
  })();
}
function AKk(e, t) {
  const n = xr(),
    i = mFo(n.backgroundWorkService),
    r = o => ({
      backgroundWorkService: n.backgroundWorkService,
      composerId: o,
      experimentService: n.experimentService
    }),
    s = He(() => {
      i();
      const o = e().composerId,
        a = n.composerDataService.getComposerDataIfLoadedReactive(o);
      return a === void 0 ? void 0 : qor(a, r(o));
    });
  return He(() => {
    const o = s();
    if (o !== void 0) return o;
    i();
    const a = e();
    return P6_({
      ...r(a.composerId),
      header: a,
      isArchived: t()
    });
  });
}
function J7m(e) {
  return e !== void 0 && e.isKilled !== !0 && mT(e.status);
}
function RKk(e) {
  const t = xr(),
    n = gk(rFa),
    [i, r] = $t(!1),
    [s, o] = $t(""),
    [a, c] = $t(!1);
  let l;
  const u = He(() => {
      const ce = e.composer.createdFromBackgroundAgent?.bcId;
      if (ce) return t.backgroundComposerDataService.data.backgroundComposers.find(le => le.bcId === ce);
    }),
    h = He(() => !!e.composer.createdFromBackgroundAgent?.bcId),
    p = He(() => e.composer.isWorktree === !0),
    g = AKk(() => e.composer, () => e.isArchived === !0),
    f = He(() => {
      if (e.isDraft === !0) return "draft";
      const ce = u();
      return ce?.status === void 0 ? g() : _Vh({
        run: ce,
        composerDerivedStatus: g()
      });
    }),
    v = He(() => f() === "in_progress"),
    b = He(() => {
      const ce = e.composer.lastUpdatedAt ?? e.composer.createdAt;
      return ce ? i$m(ce, n()) : "";
    }),
    y = He(() => e.isDraft ? `Draft: ${e.composer.subtitle || ""}` : e.composer.name || "New Agent"),
    w = SA.getInstance(),
    E = new We();
  let x = null;
  const A = ce => {
    E.clear(), E.add(new BW(ce, {
      onDragStart: le => {
        if (w.setData([new ame(e.composer.composerId)], ame.prototype), le.dataTransfer) {
          le.dataTransfer.effectAllowed = "copyMove";
          const ue = ce.cloneNode(!0);
          ue.classList.add("agent-sidebar-cell-drag-image"), ue.style.width = `${ce.offsetWidth}px`, ce.parentElement?.appendChild(ue), le.dataTransfer.setDragImage(ue, 0, 0), x = ue;
        }
      },
      onDragEnd: () => {
        w.clearData(ame.prototype), x && (x.remove(), x = null);
      }
    }));
  };
  Rn(() => {
    E.dispose(), x && (x.remove(), x = null);
  }), sn(() => {
    i() || o(e.composer.name || "");
  }), sn(() => {
    if (i() && l) {
      const ce = BF(() => {
        l?.focus(), l?.select();
      });
      Rn(() => {
        ce.dispose();
      });
    }
  });
  const M = () => {
      o(e.composer.name || ""), r(!0);
    },
    D = async () => {
      c(!0);
      const ce = s().trim(),
        le = e.composer.name;
      if (ce && ce !== le) try {
        await t.composerService.renameComposer(e.composer.composerId, ce);
      } catch (ue) {
        console.error("Failed to rename composer:", ue), t.notificationService.error("Failed to rename composer");
      }
      r(!1), c(!1);
    },
    L = () => {
      c(!0), r(!1), requestAnimationFrame(() => {
        c(!1);
      });
    },
    O = ce => {
      ce.key === "Enter" ? (ce.preventDefault(), D()) : ce.key === "Escape" && (ce.preventDefault(), L());
    },
    F = He(() => h() ? "cloud" : p() ? "worktree" : void 0),
    H = He(() => {
      const ce = F();
      return ce === void 0 ? void 0 : _e(Q7m, {
        environment: ce
      });
    }),
    B = () => {
      const le = Ttn(t, e.composer).map(ue => ue.id === "rename-composer" ? {
        ...ue,
        run: () => {
          M();
        }
      } : ue);
      return e.onArchiveEarlier && le.push({
        id: "archive-earlier",
        label: "Archive Prior Chats",
        enabled: !0,
        class: "",
        tooltip: "Archive all chats older than this one",
        run: () => {
          e.onArchiveEarlier?.();
        }
      }), le;
    },
    G = ce => {
      ce.preventDefault(), ce.stopPropagation(), t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ce.clientX,
          y: ce.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => B(),
        domForShadowRoot: _C().body
      });
    },
    j = ce => {
      ce.stopPropagation(), ce.preventDefault(), t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ce.clientX,
          y: ce.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => B(),
        domForShadowRoot: _C().body
      });
    },
    q = async ce => {
      if (ce.stopPropagation(), ce.preventDefault(), (v() || J7m(u())) && !(await X7m(t.prettyDialogService))) return;
      const le = e.composer.composerId,
        ue = Date.now(),
        de = t.agentLayoutService.getActiveComposer(),
        pe = de?.type === "foreground" && de.id === le,
        fe = e.nextItem;
      t.composerService.cancelChat(le), Nha(t.storageService, e.composer), t.composerDataService.setAllComposersData("allComposers", it => it.composerId === le, {
        isArchived: !0,
        lastUpdatedAt: ue
      });
      const me = t.agentLayoutService.getActiveComposer(),
        Ce = me?.type === "foreground" ? me.id : void 0,
        ye = Ce ? !!t.composerDataService.allComposersData.allComposers?.find(it => it.composerId === Ce)?.isArchived : !1,
        ke = pe || ye,
        Ne = (!pe && ye && Ce && e.getNextItemForComposerId ? e.getNextItemForComposerId(Ce) : void 0) ?? fe,
        Ke = Ne?.type === "local" ? !t.composerDataService.allComposersData.allComposers?.find(it => it.composerId === Ne.id)?.isArchived : !1,
        qe = Ne?.type === "background" ? !t.backgroundComposerDataService.data.backgroundComposers.find(it => it.bcId === Ne.id)?.isArchived : !1,
        je = Ne && (Ke || qe) ? Ne : void 0;
      ke && (je ? t.agentLayoutService.openComposer({
        type: je.type,
        id: je.id
      }) : t.agentLayoutService.createNewComposer({
        source: "sidebar"
      }));
    },
    z = ce => {
      ce.stopPropagation(), ce.preventDefault();
      const le = e.composer.composerId,
        ue = Date.now();
      t.composerDataService.setAllComposersData("allComposers", de => de.composerId === le, {
        isArchived: !1,
        lastUpdatedAt: ue
      });
    },
    Y = He(() => !e.isArchived && !o7(e.composer) && !e.composer.isBestOfNSubcomposer),
    Z = ce => {
      ce.preventDefault(), ce.stopPropagation();
    },
    X = ce => {
      ce.stopPropagation(), ce.preventDefault(), Ttn(t, e.composer).find(ue => ue.id === "pin-composer" || ue.id === "unpin-composer")?.run();
    },
    K = ce => {
      ce.stopPropagation(), ce.preventDefault(), FCr(t, e.composer);
    },
    Q = He(() => [_e(xKk, {
      get agentId() {
        return e.composer.composerId;
      },
      get isOnScreen() {
        return e.isSelected === !0;
      },
      class: "agent-sidebar-cell-voice-chip",
      style: {
        display: "contents"
      },
      deferStandaloneInitialRenderUntilMount: !0
    }), _e(Dt, {
      get when() {
        return b();
      },
      get children() {
        var ce = Y7m();
        return Fe(ce, b), ce;
      }
    })]),
    te = He(() => {
      if (Y()) return _e(Vje, {
        name: "pin",
        get variant() {
          return e.isPinned ? "filled" : "outline";
        },
        get hintText() {
          return e.isPinned ? "Unpin" : "Pin";
        },
        size: 16,
        class: "agent-sidebar-cell-pin-hover-icon",
        onMouseDown: Z,
        onClick: X
      });
    }),
    ee = [_e(Dt, {
      get when() {
        return e.isDraft;
      },
      get children() {
        return _e(Vje, {
          name: "trash",
          hintText: "Delete",
          size: 16,
          onMouseDown: Z,
          onClick: K
        });
      }
    }), _e(Dt, {
      get when() {
        return !e.isDraft && !e.isArchived;
      },
      get children() {
        return _e(Vje, {
          name: "archive",
          hintText: "Archive",
          size: 16,
          onMouseDown: Z,
          onClick: q
        });
      }
    }), _e(Dt, {
      get when() {
        return e.isArchived;
      },
      get children() {
        return _e(Vje, {
          name: "refresh",
          hintText: "Restore",
          size: 16,
          onMouseDown: Z,
          onClick: z
        });
      }
    }), _e(Vje, {
      name: "more",
      hintText: "More actions",
      size: 16,
      onMouseDown: Z,
      onClick: j
    })];
  return _e(yDt, {
    get name() {
      return y();
    },
    get icon() {
      return _e(Z7m, {
        get status() {
          return f();
        },
        get isArchived() {
          return e.isArchived === !0;
        },
        get hasUnreadMessages() {
          return e.composer.hasUnreadMessages === !0;
        },
        get syncAnimationInstanceKey() {
          return e.composer.composerId;
        }
      });
    },
    get hoverIcon() {
      return Wr(() => !!i())() ? void 0 : te();
    },
    get isSelected() {
      return e.isSelected;
    },
    get isHighlighted() {
      return e.isHighlighted;
    },
    get isTertiary() {
      return e.isDraft && !e.isSelected;
    },
    get trailingIcon() {
      return Wr(() => !!i())() ? void 0 : H();
    },
    get trailingContent() {
      return Wr(() => !!i())() ? void 0 : Q();
    },
    get showTrailingContentAtRest() {
      return Wr(() => !!e.showUpdatedAt)() && !i();
    },
    get hoverActions() {
      return i() ? void 0 : ee;
    },
    get isRenaming() {
      return i();
    },
    get renameValue() {
      return s();
    },
    onRenameValueChange: o,
    onRenameKeyDown: O,
    onRenameBlur: () => {
      a() || D();
    },
    setRenameInputRef: ce => {
      l = ce;
    },
    onClick: ce => {
      e.isSelected || (t.analyticsService.trackEvent("unified_sidebar.agent_clicked"), e.onClick?.(ce));
    },
    onDblClick: M,
    onContextMenu: G,
    onMouseEnter: () => {
      t.composerDataService.preloadComposerHandle(e.composer.composerId);
    },
    dragRef: A
  });
}
function MKk(e) {
  const t = xr(),
    n = gk(rFa),
    i = He(() => {
      const M = e.bc.updatedAt ?? e.bc.createdAt;
      return M ? i$m(M, n()) : "";
    }),
    r = He(() => e.bc.name || sNe),
    s = SA.getInstance(),
    o = new We();
  let a = null;
  const c = M => {
    o.clear(), o.add(new BW(M, {
      onDragStart: D => {
        if (s.setData([new IOe(e.bc.bcId)], IOe.prototype), D.dataTransfer) {
          D.dataTransfer.effectAllowed = "copyMove";
          const L = M.cloneNode(!0);
          L.classList.add("agent-sidebar-cell-drag-image"), L.style.width = `${M.offsetWidth}px`, M.parentElement?.appendChild(L), D.dataTransfer.setDragImage(L, 0, 0), a = L;
        }
      },
      onDragEnd: () => {
        s.clearData(IOe.prototype), a && (a.remove(), a = null);
      }
    }));
  };
  Rn(() => {
    o.dispose(), a && (a.remove(), a = null);
  });
  const l = He(() => _Vh({
      run: e.bc,
      composerDerivedStatus: void 0
    })),
    u = He(() => !!e.bc.isArchived),
    h = He(() => _e(Dt, {
      get when() {
        return i();
      },
      get children() {
        var M = Y7m();
        return Fe(M, i), M;
      }
    })),
    p = M => {
      t.analyticsService.trackEvent("unified_sidebar.agent_clicked"), e.onClick?.(M);
    },
    g = () => {
      if (e.isPinned) {
        t.composerViewsService.unpinComposerEditor(e.bc.bcId);
        return;
      }
      t.composerViewsService.pinComposerToSidebar(e.bc.bcId);
    },
    f = M => {
      M.preventDefault(), M.stopPropagation();
      const D = [];
      e.bc.isArchived || D.push({
        id: "pin",
        label: e.isPinned ? "Unpin" : "Pin",
        tooltip: e.isPinned ? "Unpin from sidebar" : "Pin to sidebar",
        class: void 0,
        enabled: !0,
        run: g
      }), D.push({
        id: "archive",
        label: e.bc.isArchived ? "Restore" : "Archive",
        tooltip: "",
        class: void 0,
        enabled: !0,
        run: () => {
          e.bc.isArchived ? e.onRestore?.() : e.onArchive?.();
        }
      }, {
        id: "archive-earlier",
        label: "Archive Prior Chats",
        tooltip: "Archive all chats older than this one",
        class: void 0,
        enabled: !0,
        run: () => {
          e.onArchiveEarlier?.();
        }
      }), t.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: M.clientX,
          y: M.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => D,
        domForShadowRoot: _C().body
      });
    },
    v = M => {
      M.stopPropagation(), M.preventDefault(), f(M);
    },
    b = M => {
      M.stopPropagation(), M.preventDefault(), e.onArchive?.();
    },
    y = M => {
      M.stopPropagation(), M.preventDefault(), e.onRestore?.();
    },
    w = M => {
      M.preventDefault(), M.stopPropagation();
    },
    E = M => {
      M.stopPropagation(), M.preventDefault(), g();
    },
    x = He(() => {
      if (!u()) return _e(Vje, {
        name: "pin",
        get variant() {
          return e.isPinned ? "filled" : "outline";
        },
        get hintText() {
          return e.isPinned ? "Unpin" : "Pin";
        },
        size: 16,
        class: "agent-sidebar-cell-pin-hover-icon",
        onMouseDown: w,
        onClick: E
      });
    }),
    A = [_e(Dt, {
      get when() {
        return !e.bc.isArchived;
      },
      get fallback() {
        return _e(Vje, {
          name: "refresh",
          hintText: "Restore",
          size: 16,
          onMouseDown: w,
          onClick: y
        });
      },
      get children() {
        return _e(Vje, {
          name: "archive",
          hintText: "Archive",
          size: 16,
          onMouseDown: w,
          onClick: b
        });
      }
    }), _e(Vje, {
      name: "more",
      hintText: "More actions",
      size: 16,
      onMouseDown: w,
      onClick: v
    })];
  return _e(yDt, {
    get name() {
      return r();
    },
    get icon() {
      return _e(Z7m, {
        get status() {
          return l();
        },
        get isArchived() {
          return u();
        },
        get hasUnreadMessages() {
          return e.bc.isUnread === !0;
        },
        get syncAnimationInstanceKey() {
          return e.bc.bcId;
        }
      });
    },
    get hoverIcon() {
      return x();
    },
    isSelected: !1,
    get isHighlighted() {
      return e.isHighlighted;
    },
    get trailingIcon() {
      return _e(Q7m, {
        environment: "cloud"
      });
    },
    get trailingContent() {
      return h();
    },
    get showTrailingContentAtRest() {
      return e.showUpdatedAt;
    },
    hoverActions: A,
    onClick: p,
    onContextMenu: f,
    dragRef: c
  });
}
var rFa = pR(() => Date.now());
function DKk(e) {
  const [t, n] = $t(H7m(e)),
    i = new We();
  return i.add(dzk(e, i)(() => n(H7m(e)))), Rn(() => i.dispose()), t;
}
var e$m = pR(() => !0),
  t$m = pR({
    highlightedComposerId: () => {},
    highlightedBackgroundAgentId: () => {},
    highlightedMoreSectionKey: () => {},
    isInNavigationMode: () => !1
  }),
  n$m = pR({
    openLocalComposer: async () => {},
    openBackgroundComposer: async () => {}
  });
function i$m(e, t) {
  const n = t - e,
    i = Math.floor(n / 1e3);
  if (i < 60) return "1m";
  const r = Math.floor(i / 60);
  if (r < 60) return `${r}m`;
  const s = Math.floor(r / 60);
  return s < 24 ? `${s}h` : `${Math.floor(s / 24)}d`;
}
var r$m = pR({
    handleArchiveEarlierThan: () => {},
    getNextItemForId: () => {}
  }),
  s$m = pR({
    isCollapsed: () => !1,
    setCollapsed: () => {},
    getLimit: () => Non,
    expandMore: () => {}
  });