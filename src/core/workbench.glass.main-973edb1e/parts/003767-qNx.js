function qNx(t) {
  const e = () => t.privateInferenceEnabled && !t.account.isProfilePending,
    n = () => t.privateInferenceEnabled && !e();
  return [Ie(GNx, {
    get src() {
      return t.account.profilePictureUrl;
    },
    get initials() {
      return t.account.initials;
    },
    get isPending() {
      return t.account.isProfilePending;
    },
    get badge() {
      return Kr(() => !!n())() ? Ie(Ley, {}) : void 0;
    }
  }), (() => {
    var i = BNx();
    return je(i, Ie(Bt, {
      get when() {
        return !t.account.isProfilePending;
      },
      get fallback() {
        return UNx();
      },
      get children() {
        return [(() => {
          var r = ONx();
          return je(r, () => t.account.displayName), r;
        })(), Ie(Bt, {
          get when() {
            return e();
          },
          get fallback() {
            return (() => {
              var r = jNx();
              return je(r, () => t.account.planLabel), r;
            })();
          },
          get children() {
            var r = FNx(),
              s = r.firstChild;
            return je(s, () => t.account.planLabel), je(r, Ie(Ley, {}), null), r;
          }
        })];
      }
    })), i;
  })()];
}
function zNx(t) {
  const e = as(),
    n = WNx(),
    i = e.privateInferenceEnablementService.enablement === "enabled";
  return (() => {
    var r = $Nx();
    return So(r, "data-private-inference", i ? "true" : void 0), je(r, Ie(Bt, {
      get when() {
        return n().signedIn;
      },
      get children() {
        return [Ie(qNx, {
          get account() {
            return n();
          },
          privateInferenceEnabled: i
        }), Ie(RNx, {})];
      }
    }), null), je(r, Ie(FV, {
      reactComponent: mNx,
      get reactProps() {
        return {
          selectedValues: t.environmentFilterValues(),
          onToggleValue: t.onToggleEnvironmentValue
        };
      },
      get portalRoot() {
        return e.portalElement;
      },
      style: {
        display: "flex",
        "margin-left": "auto"
      }
    }), null), r;
  })();
}
E(), ut(), ut(), ut(), ut(), ut(), _i(), x0(), yNi(), l3n(), zx(), Bg(), Vo(), Vze(), BF(), ITe(), FF(), E();
var VNx = "chat:",
  KNx = Ct("<div class=agent-sidebar-header-top-row>"),
  YNx = Ct("<div class=agent-sidebar-header><div class=agent-sidebar-header-actions>");
function XNx() {
  const t = as();
  return Ie(Aan, {
    name: "Search",
    get icon() {
      return Ie(ift, {
        name: "magnifying-glass",
        size: 14
      });
    },
    onClick: () => {
      t.quickInputService.quickAccess.show(VNx);
    }
  });
}
function QNx() {
  const t = as(),
    e = Z4(Z_e);
  return Ie(Aan, {
    name: "New Agent",
    get icon() {
      return Ie(ift, {
        name: "agent",
        size: 14
      });
    },
    get shortcutLabel() {
      return e();
    },
    onClick: () => {
      t.commandService.executeCommand(Z_e, {
        view: t.composerViewsService.getDefaultLocation(),
        source: "sidebar"
      });
    }
  });
}
function ZNx(t) {
  const e = as();
  return Ie(Aan, {
    name: "Automations",
    get icon() {
      return Ie(ift, {
        name: "robot",
        size: 14,
        class: "agent-sidebar-automations-icon"
      });
    },
    get trailingIcon() {
      return Kr(() => !!t.opensEditorTab())() ? void 0 : Ie(ift, {
        name: "arrow-right-up",
        size: 12,
        class: "agent-sidebar-outlink-icon"
      });
    },
    onClick: () => {
      if (t.opensEditorTab()) {
        e.commandService.executeCommand(nNx);
        return;
      }
      e.commandService.executeCommand(ime, {
        agentsWindowOpenSource: "ide_agents_sidebar",
        startupHandoff: !1,
        deeplinkUrl: "cursor://anysphere.cursor-deeplink/automations"
      });
    }
  });
}
function JNx() {
  const t = as();
  return Ie(Aan, {
    name: "Customize",
    get icon() {
      return Ie(ift, {
        name: "extensions",
        size: 14
      });
    },
    onClick: () => {
      t.commandService.executeCommand(RRi, {
        source: "agent_layout_browse_button"
      });
    }
  });
}
function eLx(t) {
  const e = as(),
    n = Z4(hNi),
    {
      showHover: i,
      hideHover: r
    } = OF(300),
    s = vt(() => {
      const l = n();
      return l ? `Toggle Agents Side Bar (${l})` : "Toggle Agents Side Bar";
    }),
    o = () => t.agentsSidebarOnLeft() ? tKe : nKe;
  return Ie(Z_, {
    class: "agent-sidebar-toggle-unified-button",
    get codicon() {
      return o();
    },
    size: 24,
    onClick: () => {
      e.commandService.executeCommand(V9e, {
        triggered_by: "mouse"
      });
    },
    onMouseEnter: l => (i({
      content: s(),
      target: l.currentTarget,
      appearance: {
        compact: !0
      },
      position: {
        hoverPosition: $u.BELOW
      }
    }), !0),
    onMouseLeave: () => (r(), !0)
  });
}
function tLx(t) {
  return (() => {
    var e = YNx(),
      n = e.firstChild;
    return je(e, Ie(Bt, {
      get when() {
        return t.showHeaderLeadingControls();
      },
      get children() {
        var i = KNx();
        return je(i, Ie(eLx, {
          get agentsSidebarOnLeft() {
            return t.agentsSidebarOnLeft;
          }
        })), Wn(() => i.classList.toggle("sidebar-on-right", !t.agentsSidebarOnLeft())), i;
      }
    }), n), je(n, Ie(QNx, {}), null), je(n, Ie(XNx, {}), null), je(n, Ie(Bt, {
      get when() {
        return t.automationsEntrypointEnabled();
      },
      get children() {
        return Ie(ZNx, {
          get opensEditorTab() {
            return t.automationsOpensEditorTab;
          }
        });
      }
    }), null), je(n, Ie(JNx, {}), null), e;
  })();
}
E(), ut(), gE(), QKf();
function nLx(t) {
  switch (t.kind) {
    case "composer":
      return `composer:${t.composer.composerId}`;
    case "backgroundAgent":
      return `backgroundAgent:${t.bc.bcId}`;
    default:
      return QL(t);
  }
}
function iLx(t, e) {
  const n = t();
  switch (n.kind) {
    case "composer":
      return e.renderComposer(() => {
        const i = t();
        if (i.kind !== "composer") throw new Error("Keyed composer row changed item kind");
        return i;
      });
    case "backgroundAgent":
      return e.renderBackgroundAgent(() => {
        const i = t();
        if (i.kind !== "backgroundAgent") throw new Error("Keyed background agent row changed item kind");
        return i;
      });
    default:
      return QL(n);
  }
}
function rLx(t) {
  return Ie(tEl, {
    get each() {
      return t.items;
    },
    by: nLx,
    children: e => iLx(e, t)
  });
}
function sLx(t) {
  return Ie(tEl, {
    get each() {
      return t.sections;
    },
    by: e => e.key,
    get children() {
      return t.renderSection;
    }
  });
}
TFe(), IRs(), E();
function oLx({
  backgroundComposerIds: t,
  archiveBackgroundComposer: e,
  batchSize: n = 5,
  scheduleNextBatch: i = queueMicrotask
}) {
  if (t.length === 0) return;
  if (!Number.isInteger(n) || n < 1) throw new RangeError("batchSize must be a positive integer");
  const r = s => {
    const o = Math.min(s + n, t.length);
    for (let a = s; a < o; a++) e(t[a]);
    o < t.length && i(() => r(o));
  };
  r(0);
}
function aLx({
  candidates: t,
  beforeTimestamp: e,
  storedPinnedIds: n
}) {
  const i = new Set(),
    r = new Set();
  for (const s of t) s.updatedAt >= e || s.isArchived || n.has(s.id) || n.has(s.pinKey) || (s.kind === "local" ? (i.add(s.id), s.linkedBackgroundComposerId && r.add(s.linkedBackgroundComposerId)) : r.add(s.id));
  return {
    localComposerIds: i,
    backgroundComposerIds: r
  };
}
var lLx = Ct("<i>"),
  cLx = Ct("<div>"),
  uLx = Ct("<div class=agent-sidebar-section-chevron>"),
  dLx = Ct("<span>"),
  hLx = Ct("<div><span class=agent-sidebar-section-title-text>"),
  pLx = Ct("<div class=agent-sidebar-section-spinner>"),
  mLx = Ct("<div class=agent-sidebar-section-refresh-spinner>"),
  fLx = Ct("<span class=agent-sidebar-cell-environment-hint role=img>"),
  Oey = Ct("<span class=agent-sidebar-cell-caption>"),
  gLx = Ct("<div class=agent-sidebar-list>"),
  vLx = Ct("<div class=agent-sidebar-section>"),
  _Lx = Ct("<div class=agent-sidebar-sections>"),
  bLx = Ct("<div class=agent-sidebar tabindex=0><div class=agent-sidebar-body>");
function yLx(t) {
  return (() => {
    var e = lLx();
    return Wn(() => Lr(e, `${ni.asClassName(t.icon)} ${t.class ?? ""}`)), e;
  })();
}
function rft(t) {
  const {
    showHover: e,
    hideHover: n
  } = Nle({
    delay: 300,
    additionalClasses: ["chat-hover-tooltip"]
  });
  return (() => {
    var i = cLx();
    return i.addEventListener("mouseleave", () => {
      t.hintText && n();
    }), i.addEventListener("mouseenter", r => {
      t.hintText && e(r, t.hintText);
    }), i.addEventListener("click", r => t.onClick?.(r)), i.addEventListener("mousedown", r => t.onMouseDown?.(r)), je(i, Ie(ift, {
      get name() {
        return t.name;
      },
      get variant() {
        return t.variant;
      },
      get size() {
        return (t.size ?? 16) - 4;
      }
    })), Wn(r => {
      var s = `agent-sidebar-cell-action-button agent-sidebar-cursor-icon-button ${t.class ?? ""}`,
        o = `${t.size ?? 16}px`,
        a = `${t.size ?? 16}px`;
      return s !== r.e && Lr(i, r.e = s), o !== r.t && ((r.t = o) != null ? i.style.setProperty("width", o) : i.style.removeProperty("width")), a !== r.a && ((r.a = a) != null ? i.style.setProperty("height", a) : i.style.removeProperty("height")), r;
    }, {
      e: void 0,
      t: void 0,
      a: void 0
    }), i;
  })();
}
async function Fey(t) {
  const {
    title: e,
    detail: n,
    confirmLabel: i
  } = J6v();
  return (await t.openDialog({
    title: e,
    message: n,
    primaryButton: {
      id: "archive",
      label: i
    },
    cancelButton: {
      id: "cancel",
      label: "Cancel"
    },
    dialogIcon: yt.warning
  })) === "archive";
}
function SLx(t) {
  const e = () => t.onToggle !== void 0,
    [n, i] = Yt(!1);
  let r;
  const s = a => {
      a.stopPropagation(), t.onRefresh?.();
    },
    o = a => {
      a.stopPropagation(), n() ? (r && (clearTimeout(r), r = void 0), i(!1), t.onClear?.()) : (i(!0), r = setTimeout(() => {
        i(!1), r = void 0;
      }, 3e3));
    };
  return Zn(() => {
    r && clearTimeout(r);
  }), (() => {
    var a = hLx(),
      l = a.firstChild;
    return a.addEventListener("click", () => t.onToggle?.()), je(l, () => t.title), je(a, Ie(Bt, {
      get when() {
        return e();
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return !t.isLoading;
          },
          get fallback() {
            return (() => {
              var c = pLx();
              return je(c, Ie(MDe, {
                size: 12
              })), c;
            })();
          },
          get children() {
            var c = uLx();
            return je(c, Ie(ift, {
              name: "chevron-down-small",
              size: 16
            })), Wn(u => (u = t.isCollapsed ? "rotate(-90deg)" : void 0) != null ? c.style.setProperty("transform", u) : c.style.removeProperty("transform")), c;
          }
        });
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return t.onRefresh;
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return !t.isRefreshing;
          },
          get fallback() {
            return (() => {
              var c = mLx();
              return je(c, Ie(MDe, {
                size: 12
              })), c;
            })();
          },
          get children() {
            return Ie(Z_, {
              class: "agent-sidebar-section-refresh-button",
              get codicon() {
                return yt.refresh;
              },
              iconClass: "!text-[12px]",
              hintText: "Refresh",
              size: 16,
              onClick: s
            });
          }
        });
      }
    }), null), je(a, Ie(Bt, {
      get when() {
        return t.onClear;
      },
      get children() {
        var c = dLx();
        return c.addEventListener("click", o), je(c, () => n() ? "Confirm" : "Archive All"), Wn(() => Lr(c, `agent-sidebar-section-clear-button ${n() ? "confirming" : ""}`)), c;
      }
    }), null), Wn(() => Lr(a, `agent-sidebar-section-title ${e() ? "collapsible" : ""}`)), a;
  })();
}
var kLx = tx(rNx),
  Bey = tx(Tac);
function Uey(t) {
  return (() => {
    var e = fLx();
    return je(e, Ie(ift, {
      get name() {
        return t.environment === "cloud" ? "cloud" : "fork";
      },
      size: 12
    })), Wn(() => So(e, "aria-label", t.environment === "cloud" ? "Cloud Agent" : "Worktree")), e;
  })();
}
function wLx(t, e) {
  const n = as(),
    i = Qms(n.backgroundWorkService),
    r = o => ({
      backgroundWorkService: n.backgroundWorkService,
      composerId: o,
      experimentService: n.experimentService
    }),
    s = vt(() => {
      i();
      const o = t().composerId,
        a = n.composerDataService.getComposerDataIfLoadedReactive(o);
      return a === void 0 ? void 0 : nPi(a, r(o));
    });
  return vt(() => {
    const o = s();
    if (o !== void 0) return o;
    i();
    const a = t();
    return oUf({
      ...r(a.composerId),
      header: a,
      isArchived: e()
    });
  });
}
function jey(t) {
  return t !== void 0 && t.isKilled !== !0 && DA(t.status);
}
function CLx(t) {
  const e = as(),
    n = DT(puu),
    [i, r] = Yt(!1),
    [s, o] = Yt(""),
    [a, l] = Yt(!1);
  let c;
  const u = vt(() => {
      const ie = t.composer.createdFromBackgroundAgent?.bcId;
      if (ie) return e.backgroundComposerDataService.data.backgroundComposers.find(re => re.bcId === ie);
    }),
    d = vt(() => !!t.composer.createdFromBackgroundAgent?.bcId),
    h = vt(() => t.composer.isWorktree === !0),
    p = wLx(() => t.composer, () => t.isArchived === !0),
    f = vt(() => {
      if (t.isDraft === !0) return "draft";
      const ie = u();
      return ie?.status === void 0 ? p() : lUf({
        run: ie,
        composerDerivedStatus: p()
      });
    }),
    g = vt(() => f() === "in_progress"),
    _ = vt(() => {
      const ie = t.composer.lastUpdatedAt ?? t.composer.createdAt;
      return ie ? Gey(ie, n()) : "";
    }),
    b = vt(() => t.isDraft ? `Draft: ${t.composer.subtitle || ""}` : t.composer.name || "New Agent"),
    y = TD.getInstance(),
    S = new Pt();
  let k = null;
  const w = ie => {
    S.clear(), S.add(new loe(ie, {
      onDragStart: re => {
        if (y.setData([new wye(t.composer.composerId)], wye.prototype), re.dataTransfer) {
          re.dataTransfer.effectAllowed = "copyMove";
          const se = ie.cloneNode(!0);
          se.classList.add("agent-sidebar-cell-drag-image"), se.style.width = `${ie.offsetWidth}px`, ie.parentElement?.appendChild(se), re.dataTransfer.setDragImage(se, 0, 0), k = se;
        }
      },
      onDragEnd: () => {
        y.clearData(wye.prototype), k && (k.remove(), k = null);
      }
    }));
  };
  Zn(() => {
    S.dispose(), k && (k.remove(), k = null);
  }), jn(() => {
    i() || o(t.composer.name || "");
  }), jn(() => {
    if (i() && c) {
      const ie = H1(() => {
        c?.focus(), c?.select();
      });
      Zn(() => {
        ie.dispose();
      });
    }
  });
  const T = () => {
      o(t.composer.name || ""), r(!0);
    },
    I = async () => {
      l(!0);
      const ie = s().trim(),
        re = t.composer.name;
      if (ie && ie !== re) try {
        await e.composerService.renameComposer(t.composer.composerId, ie);
      } catch (se) {
        console.error("Failed to rename composer:", se), e.notificationService.error("Failed to rename composer");
      }
      r(!1), l(!1);
    },
    A = () => {
      l(!0), r(!1), requestAnimationFrame(() => {
        l(!1);
      });
    },
    P = ie => {
      ie.key === "Enter" ? (ie.preventDefault(), I()) : ie.key === "Escape" && (ie.preventDefault(), A());
    },
    M = vt(() => d() ? "cloud" : h() ? "worktree" : void 0),
    N = vt(() => {
      const ie = M();
      return ie === void 0 ? void 0 : Ie(Uey, {
        environment: ie
      });
    }),
    O = () => {
      const re = ROn(e, t.composer).map(se => se.id === "rename-composer" ? {
        ...se,
        run: () => {
          T();
        }
      } : se);
      return t.onArchiveEarlier && re.push({
        id: "archive-earlier",
        label: "Archive Prior Chats",
        enabled: !0,
        class: "",
        tooltip: "Archive all chats older than this one",
        run: () => {
          t.onArchiveEarlier?.();
        }
      }), re;
    },
    U = ie => {
      ie.preventDefault(), ie.stopPropagation(), e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ie.clientX,
          y: ie.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => O(),
        domForShadowRoot: bE().body
      });
    },
    j = ie => {
      ie.stopPropagation(), ie.preventDefault(), e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: ie.clientX,
          y: ie.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => O(),
        domForShadowRoot: bE().body
      });
    },
    $ = async ie => {
      if (ie.stopPropagation(), ie.preventDefault(), (g() || jey(u())) && !(await Fey(e.prettyDialogService))) return;
      const re = t.composer.composerId,
        se = Date.now(),
        oe = e.agentLayoutService.getActiveComposer(),
        le = oe?.type === "foreground" && oe.id === re,
        ce = t.nextItem;
      e.composerService.cancelChat(re), MXl(e.storageService, t.composer), e.composerDataService.setAllComposersData("allComposers", Ee => Ee.composerId === re, {
        isArchived: !0,
        lastUpdatedAt: se
      });
      const ae = e.agentLayoutService.getActiveComposer(),
        de = ae?.type === "foreground" ? ae.id : void 0,
        ue = de ? !!e.composerDataService.allComposersData.allComposers?.find(Ee => Ee.composerId === de)?.isArchived : !1,
        pe = le || ue,
        fe = (!le && ue && de && t.getNextItemForComposerId ? t.getNextItemForComposerId(de) : void 0) ?? ce,
        be = fe?.type === "local" ? !e.composerDataService.allComposersData.allComposers?.find(Ee => Ee.composerId === fe.id)?.isArchived : !1,
        ge = fe?.type === "background" ? !e.backgroundComposerDataService.data.backgroundComposers.find(Ee => Ee.bcId === fe.id)?.isArchived : !1,
        _e = fe && (be || ge) ? fe : void 0;
      pe && (_e ? e.agentLayoutService.openComposer({
        type: _e.type,
        id: _e.id
      }) : e.agentLayoutService.createNewComposer({
        source: "sidebar"
      }));
    },
    H = ie => {
      ie.stopPropagation(), ie.preventDefault();
      const re = t.composer.composerId,
        se = Date.now();
      e.composerDataService.setAllComposersData("allComposers", oe => oe.composerId === re, {
        isArchived: !1,
        lastUpdatedAt: se
      });
    },
    W = vt(() => !t.isArchived && !qV(t.composer) && !t.composer.isBestOfNSubcomposer),
    z = ie => {
      ie.preventDefault(), ie.stopPropagation();
    },
    K = ie => {
      ie.stopPropagation(), ie.preventDefault(), ROn(e, t.composer).find(se => se.id === "pin-composer" || se.id === "unpin-composer")?.run();
    },
    G = ie => {
      ie.stopPropagation(), ie.preventDefault(), ERs(e, t.composer);
    },
    Y = vt(() => [Ie(kLx, {
      get agentId() {
        return t.composer.composerId;
      },
      get isOnScreen() {
        return t.isSelected === !0;
      },
      class: "agent-sidebar-cell-voice-chip",
      style: {
        display: "contents"
      },
      deferStandaloneInitialRenderUntilMount: !0
    }), Ie(Bt, {
      get when() {
        return _();
      },
      get children() {
        var ie = Oey();
        return je(ie, _), ie;
      }
    })]),
    Q = vt(() => {
      if (W()) return Ie(rft, {
        name: "pin",
        get variant() {
          return t.isPinned ? "filled" : "outline";
        },
        get hintText() {
          return t.isPinned ? "Unpin" : "Pin";
        },
        size: 16,
        class: "agent-sidebar-cell-pin-hover-icon",
        onMouseDown: z,
        onClick: K
      });
    }),
    X = [Ie(Bt, {
      get when() {
        return t.isDraft;
      },
      get children() {
        return Ie(rft, {
          name: "trash",
          hintText: "Delete",
          size: 16,
          onMouseDown: z,
          onClick: G
        });
      }
    }), Ie(Bt, {
      get when() {
        return !t.isDraft && !t.isArchived;
      },
      get children() {
        return Ie(rft, {
          name: "archive",
          hintText: "Archive",
          size: 16,
          onMouseDown: z,
          onClick: $
        });
      }
    }), Ie(Bt, {
      get when() {
        return t.isArchived;
      },
      get children() {
        return Ie(rft, {
          name: "refresh",
          hintText: "Restore",
          size: 16,
          onMouseDown: z,
          onClick: H
        });
      }
    }), Ie(rft, {
      name: "more",
      hintText: "More actions",
      size: 16,
      onMouseDown: z,
      onClick: j
    })];
  return Ie(Aan, {
    get name() {
      return b();
    },
    get icon() {
      return Ie(Bey, {
        get status() {
          return f();
        },
        get isArchived() {
          return t.isArchived === !0;
        },
        get hasUnreadMessages() {
          return t.composer.hasUnreadMessages === !0;
        },
        get syncAnimationInstanceKey() {
          return t.composer.composerId;
        }
      });
    },
    get hoverIcon() {
      return Kr(() => !!i())() ? void 0 : Q();
    },
    get isSelected() {
      return t.isSelected;
    },
    get isHighlighted() {
      return t.isHighlighted;
    },
    get isTertiary() {
      return t.isDraft && !t.isSelected;
    },
    get trailingIcon() {
      return Kr(() => !!i())() ? void 0 : N();
    },
    get trailingContent() {
      return Kr(() => !!i())() ? void 0 : Y();
    },
    get showTrailingContentAtRest() {
      return Kr(() => !!t.showUpdatedAt)() && !i();
    },
    get hoverActions() {
      return i() ? void 0 : X;
    },
    get isRenaming() {
      return i();
    },
    get renameValue() {
      return s();
    },
    onRenameValueChange: o,
    onRenameKeyDown: P,
    onRenameBlur: () => {
      a() || I();
    },
    setRenameInputRef: ie => {
      c = ie;
    },
    onClick: ie => {
      t.isSelected || (e.analyticsService.trackEvent("unified_sidebar.agent_clicked"), t.onClick?.(ie));
    },
    onDblClick: T,
    onContextMenu: U,
    onMouseEnter: () => {
      e.composerDataService.preloadComposerHandle(t.composer.composerId);
    },
    dragRef: w
  });
}
function TLx(t) {
  const e = as(),
    n = DT(puu),
    i = vt(() => {
      const T = t.bc.updatedAt ?? t.bc.createdAt;
      return T ? Gey(T, n()) : "";
    }),
    r = vt(() => t.bc.name || Xqe),
    s = TD.getInstance(),
    o = new Pt();
  let a = null;
  const l = T => {
    o.clear(), o.add(new loe(T, {
      onDragStart: I => {
        if (s.setData([new X9e(t.bc.bcId)], X9e.prototype), I.dataTransfer) {
          I.dataTransfer.effectAllowed = "copyMove";
          const A = T.cloneNode(!0);
          A.classList.add("agent-sidebar-cell-drag-image"), A.style.width = `${T.offsetWidth}px`, T.parentElement?.appendChild(A), I.dataTransfer.setDragImage(A, 0, 0), a = A;
        }
      },
      onDragEnd: () => {
        s.clearData(X9e.prototype), a && (a.remove(), a = null);
      }
    }));
  };
  Zn(() => {
    o.dispose(), a && (a.remove(), a = null);
  });
  const c = vt(() => lUf({
      run: t.bc,
      composerDerivedStatus: void 0
    })),
    u = vt(() => !!t.bc.isArchived),
    d = vt(() => Ie(Bt, {
      get when() {
        return i();
      },
      get children() {
        var T = Oey();
        return je(T, i), T;
      }
    })),
    h = T => {
      e.analyticsService.trackEvent("unified_sidebar.agent_clicked"), t.onClick?.(T);
    },
    p = () => {
      if (t.isPinned) {
        e.composerViewsService.unpinComposerEditor(t.bc.bcId);
        return;
      }
      e.composerViewsService.pinComposerToSidebar(t.bc.bcId);
    },
    f = T => {
      T.preventDefault(), T.stopPropagation();
      const I = [];
      t.bc.isArchived || I.push({
        id: "pin",
        label: t.isPinned ? "Unpin" : "Pin",
        tooltip: t.isPinned ? "Unpin from sidebar" : "Pin to sidebar",
        class: void 0,
        enabled: !0,
        run: p
      }), I.push({
        id: "archive",
        label: t.bc.isArchived ? "Restore" : "Archive",
        tooltip: "",
        class: void 0,
        enabled: !0,
        run: () => {
          t.bc.isArchived ? t.onRestore?.() : t.onArchive?.();
        }
      }, {
        id: "archive-earlier",
        label: "Archive Prior Chats",
        tooltip: "Archive all chats older than this one",
        class: void 0,
        enabled: !0,
        run: () => {
          t.onArchiveEarlier?.();
        }
      }), e.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: T.clientX,
          y: T.clientY + 4,
          width: 0,
          height: 0
        }),
        getActions: () => I,
        domForShadowRoot: bE().body
      });
    },
    g = T => {
      T.stopPropagation(), T.preventDefault(), f(T);
    },
    _ = T => {
      T.stopPropagation(), T.preventDefault(), t.onArchive?.();
    },
    b = T => {
      T.stopPropagation(), T.preventDefault(), t.onRestore?.();
    },
    y = T => {
      T.preventDefault(), T.stopPropagation();
    },
    S = T => {
      T.stopPropagation(), T.preventDefault(), p();
    },
    k = vt(() => {
      if (!u()) return Ie(rft, {
        name: "pin",
        get variant() {
          return t.isPinned ? "filled" : "outline";
        },
        get hintText() {
          return t.isPinned ? "Unpin" : "Pin";
        },
        size: 16,
        class: "agent-sidebar-cell-pin-hover-icon",
        onMouseDown: y,
        onClick: S
      });
    }),
    w = [Ie(Bt, {
      get when() {
        return !t.bc.isArchived;
      },
      get fallback() {
        return Ie(rft, {
          name: "refresh",
          hintText: "Restore",
          size: 16,
          onMouseDown: y,
          onClick: b
        });
      },
      get children() {
        return Ie(rft, {
          name: "archive",
          hintText: "Archive",
          size: 16,
          onMouseDown: y,
          onClick: _
        });
      }
    }), Ie(rft, {
      name: "more",
      hintText: "More actions",
      size: 16,
      onMouseDown: y,
      onClick: g
    })];
  return Ie(Aan, {
    get name() {
      return r();
    },
    get icon() {
      return Ie(Bey, {
        get status() {
          return c();
        },
        get isArchived() {
          return u();
        },
        get hasUnreadMessages() {
          return t.bc.isUnread === !0;
        },
        get syncAnimationInstanceKey() {
          return t.bc.bcId;
        }
      });
    },
    get hoverIcon() {
      return k();
    },
    isSelected: !1,
    get isHighlighted() {
      return t.isHighlighted;
    },
    get trailingIcon() {
      return Ie(Uey, {
        environment: "cloud"
      });
    },
    get trailingContent() {
      return d();
    },
    get showTrailingContentAtRest() {
      return t.showUpdatedAt;
    },
    hoverActions: w,
    onClick: h,
    onContextMenu: f,
    dragRef: l
  });
}
var puu = L3(() => Date.now());
function ELx(t) {
  const [e, n] = Yt(Aey(t)),
    i = new Pt();
  return i.add(oNx(t, i)(() => n(Aey(t)))), Zn(() => i.dispose()), e;
}
var $ey = L3(() => !0),
  Hey = L3({
    highlightedComposerId: () => {},
    highlightedBackgroundAgentId: () => {},
    highlightedMoreSectionKey: () => {},
    isInNavigationMode: () => !1
  }),
  Wey = L3({
    openLocalComposer: async () => {},
    openBackgroundComposer: async () => {}
  });
function Gey(t, e) {
  const n = e - t,
    i = Math.floor(n / 1e3);
  if (i < 60) return "1m";
  const r = Math.floor(i / 60);
  if (r < 60) return `${r}m`;
  const s = Math.floor(r / 60);
  return s < 24 ? `${s}h` : `${Math.floor(s / 24)}d`;
}
var qey = L3({
    handleArchiveEarlierThan: () => {},
    getNextItemForId: () => {}
  }),
  zey = L3({
    isCollapsed: () => !1,
    setCollapsed: () => {},
    getLimit: () => yWn,
    expandMore: () => {}
  });
function ILx(t) {
  const e = as(),
    n = DT($ey),
    i = DT(Hey),
    r = DT(Wey),
    s = DT(qey),
    o = DT(zey),
    a = vt(() => e.composerDataService.selectedComposerId),
    l = () => o.isCollapsed(t.section().key),
    c = k => {
      o.setCollapsed(t.section().key, k);
    },
    u = vt(() => o.getLimit(t.section().key)),
    d = vt(() => t.section().items.slice(0, u())),
    h = vt(() => t.section().items.length > u()),
    p = () => i.isInNavigationMode() ? i.highlightedMoreSectionKey() === t.section().key : !1,
    f = Wse(() => n() ? a() : void 0),
    g = k => i.isInNavigationMode() ? i.highlightedComposerId() === k : !1,
    _ = k => i.isInNavigationMode() ? i.highlightedBackgroundAgentId() === k : !1,
    b = k => {
      r.openLocalComposer(k);
    },
    y = k => {
      r.openBackgroundComposer(k);
    },
    S = async k => {
      if (jey(k) && !(await Fey(e.prettyDialogService))) return;
      const w = e.agentLayoutService.getActiveComposer(),
        T = w?.type === "background" && w.id === k.bcId,
        I = s.getNextItemForId("backgroundAgent", k.bcId);
      e.agentLayoutService.archiveOrUnarchiveBackgroundComposer(k.bcId, !0, !1), T && (I ? e.agentLayoutService.openComposer({
        type: I.type,
        id: I.id
      }) : e.agentLayoutService.createNewComposer({
        source: "sidebar"
      }));
    };
  return Ie(Bt, {
    get when() {
      return t.section().items.length > 0;
    },
    get children() {
      var k = vLx();
      return je(k, Ie(SLx, {
        get title() {
          return t.section().label;
        },
        get isCollapsed() {
          return l();
        },
        onToggle: () => c(w => !w)
      }), null), je(k, Ie(Bt, {
        get when() {
          return !l();
        },
        get children() {
          var w = gLx();
          return je(w, Ie(rLx, {
            get items() {
              return d();
            },
            renderBackgroundAgent: T => Ie(TLx, {
              get bc() {
                return T().bc;
              },
              get isPinned() {
                return t.section().key === "pinned";
              },
              get isHighlighted() {
                return _(T().bc.bcId);
              },
              get showUpdatedAt() {
                return t.showUpdatedAt;
              },
              onClick: () => y(T().bc.bcId),
              onArchive: () => void S(T().bc),
              onRestore: () => {
                e.agentLayoutService.archiveOrUnarchiveBackgroundComposer(T().bc.bcId, !1, !1);
              },
              onArchiveEarlier: () => s.handleArchiveEarlierThan(T().timestamp)
            }),
            renderComposer: T => Ie(CLx, {
              get composer() {
                return T().composer;
              },
              get isDraft() {
                return T().composer.isDraft;
              },
              get isPinned() {
                return t.section().key === "pinned";
              },
              get isArchived() {
                return t.section().key === "archived";
              },
              get isSelected() {
                return f(T().composer.composerId);
              },
              get isHighlighted() {
                return g(T().composer.composerId);
              },
              get showUpdatedAt() {
                return t.showUpdatedAt;
              },
              get nextItem() {
                return s.getNextItemForId("composer", T().composer.composerId);
              },
              getNextItemForComposerId: I => s.getNextItemForId("composer", I),
              onClick: () => b(T().composer.composerId),
              onArchiveEarlier: () => s.handleArchiveEarlierThan(T().timestamp)
            })
          }), null), je(w, Ie(Bt, {
            get when() {
              return h();
            },
            get children() {
              return Ie(Aan, {
                name: "More",
                get icon() {
                  return Ie(yLx, {
                    get icon() {
                      return yt.ellipsis;
                    }
                  });
                },
                isTertiary: !0,
                get isHighlighted() {
                  return p();
                },
                onClick: () => o.expandMore(t.section().key)
              });
            }
          }), null), w;
        }
      }), null), k;
    }
  });
}
var SWn = ys({}),
  xLx = ys(null, (t, e, n, i) => {
    const r = t(SWn);
    Object.is(r[n], i) || e(SWn, {
      ...r,
      [n]: i
    });
  }),
  der = ys([]),
  ALx = ys(null, (t, e, n) => {
    const i = t(der);
    i.length === n.length && n.every((r, s) => i[s] === r) || e(der, n);
  });