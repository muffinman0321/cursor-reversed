function Suk(e) {
  const t = xr(),
    [n, i] = $t(NF.NONE),
    r = async () => {
      const s = e();
      if (!s) {
        i(NF.NONE);
        return;
      }
      try {
        const o = await t.composerPlanService.getPlanBuildStatus(s);
        i(o);
      } catch (o) {
        t.composerLogService.error("[usePlanBuildStatus] Failed to fetch status:", o), i(NF.NONE);
      }
    };
  return sn(xv(e, () => {
    r();
  }, {
    defer: !1
  })), sn(() => {
    const s = e();
    if (!s) return;
    const o = uMm(s),
      a = t.composerPlanService.onDidPlanUpdate(({
        planId: c,
        uri: l
      }) => {
        Xda({
          trackedUri: s,
          trackedPlanId: o,
          changedUri: l,
          changedPlanId: c
        }) && r();
      });
    Rn(() => a.dispose());
  }), n;
}
function kuk(e) {
  const t = xr(),
    [n, i] = $t(),
    r = async () => {
      const s = e();
      if (!s) {
        i(void 0);
        return;
      }
      try {
        const o = await t.composerPlanService.getRegistryEntry(s);
        i(o);
      } catch (o) {
        t.composerLogService.error("[usePlanRegistryEntry] Failed to fetch entry:", o), i(void 0);
      }
    };
  return sn(xv(e, () => {
    r();
  }, {
    defer: !1
  })), sn(() => {
    const s = e();
    if (!s) return;
    const o = uMm(s),
      a = t.composerPlanService.onDidPlanUpdate(({
        planId: c,
        uri: l
      }) => {
        Xda({
          trackedUri: s,
          trackedPlanId: o,
          changedUri: l,
          changedPlanId: c
        }) && r();
      });
    Rn(() => a.dispose());
  }), n;
}
wF(), ho(), bL(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), ZG(), CC(), ho(), wae(), kB(), S2e(), Sae(), Jw();
var dMm = Et('<div class="flex-1 text-right text-[9px] opacity-60 leading-[150%]">'),
  hMm = Et("<span>"),
  wuk = Et('<span class="flex items-center gap-1 cursor-pointer"><span class="codicon codicon-chevron-down">'),
  Cuk = Et('<span class="flex items-center gap-1"><span>Loading\u2026'),
  pMm = Et('<span class="flex items-center plan-build-button">'),
  mMm = Et("<span class=opacity-60>"),
  Tuk = "Parallelize Build with Multitask Mode.",
  Euk = "Execute the plan across parallel subagents.",
  Iuk = e => {
    const t = [{
      title: "Build Locally",
      subTitle: "Default",
      icon: Oe.laptop,
      id: "build-local",
      showType: e.cloudModeActive ? void 0 : "check",
      onClick: () => {
        e.onCloudModeChange?.(!1), e.onClick("agent"), e.onClose();
      },
      rightMostJSX: (() => {
        var n = dMm();
        return n.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), n.style.setProperty("font-feature-settings", '"cv05" on'), Fe(n, () => e.shortcutLabel), n;
      })()
    }];
    return e.cloudBuildEnabled && t.push({
      title: "Build in Cloud",
      description: e.cloudDescription,
      icon: Oe.cloud,
      id: "build-background",
      isDisabled: e.cloudBuildDisabled,
      showType: e.cloudModeActive ? "check" : void 0,
      onClick: () => {
        e.cloudBuildDisabled || (e.onCloudModeChange?.(!0), e.onClick("background"), e.onClose());
      },
      onBlur: e.cloudBuildDisabled ? e.onHideHover : void 0,
      onMouseEnter: e.cloudBuildDisabled ? n => {
        e.onShowHover({
          content: e.cloudDisabledReason,
          target: n.currentTarget
        });
      } : void 0,
      onMouseLeave: e.cloudBuildDisabled ? e.onHideHover : void 0,
      rightMostJSX: (() => {
        var n = dMm();
        return n.style.setProperty("color", "var(--composer-unified-context-menu-stateful-color)"), n.style.setProperty("font-feature-settings", '"cv05" on'), Fe(n, () => e.cloudBuildDisabled ? "" : e.backgroundShortcutLabel), n;
      })()
    }), e.showParallelBuild && t.push({
      title: "Build in Parallel",
      icon: Oe.circles,
      id: "build-parallel",
      onClick: () => {
        e.onHideHover(), e.onCloudModeChange?.(!1), e.onClick("multitask"), e.onClose();
      },
      onBlur: e.onHideHover,
      onMouseEnter: n => {
        e.onShowHover({
          content: e.parallelBuildUsesMultitask === !1 ? Euk : Tuk,
          target: n.currentTarget
        });
      },
      onMouseLeave: e.onHideHover
    }), t;
  };
function xuk(e) {
  const t = xr(),
    {
      showHover: n,
      hideHover: i
    } = SB(300),
    r = UN(Yda, {
      useDefaultKeybindingEvenIfNotActive: !0
    }),
    s = He(() => e.showCloudBuild === !0),
    [o, a, c] = yae(),
    [l, u] = $t(void 0),
    h = () => (r() ?? Noe("\u23CE")).replace(/\u23CE$/, "\u21E7\u23CE"),
    p = He(() => t.workspaceContextService.getWorkspace().folders.length > 1),
    g = He(() => p()),
    f = () => p() ? "Disabled in multi-root workspaces" : "",
    v = He(() => {
      const x = e.selectedBranch || "main",
        A = (() => {
          var D = wuk(),
            L = D.firstChild;
          return D.addEventListener("click", O => {
            O.stopPropagation(), e.onBranchClick?.();
          }), D.style.setProperty("color", "var(--vscode-descriptionForeground)"), D.style.setProperty("padding-top", "4px"), D.style.setProperty("padding-bottom", "2px"), D.style.setProperty("margin-left", "2px"), Fe(D, _e(Dt, {
            get when() {
              return !e.branchPickerLoading;
            },
            get fallback() {
              return (() => {
                var O = Cuk(),
                  F = O.firstChild;
                return Fe(O, _e(Mye, {
                  small: !0
                }), F), F.style.setProperty("opacity", "0.7"), O;
              })();
            },
            get children() {
              return [_e(Dt, {
                get when() {
                  return e.branchHasLocalChanges;
                },
                get children() {
                  var O = hMm();
                  return O.style.setProperty("width", "6px"), O.style.setProperty("height", "6px"), O.style.setProperty("border-radius", "50%"), O.style.setProperty("background", "var(--cursor-text-yellow-primary)"), O.style.setProperty("flex-shrink", "0"), O;
                }
              }), (() => {
                var O = hMm();
                return O.style.setProperty("overflow", "hidden"), O.style.setProperty("text-overflow", "ellipsis"), O.style.setProperty("white-space", "nowrap"), O.style.setProperty("max-width", "130px"), O.style.setProperty("display", "inline-block"), Fe(O, x), O;
              })()];
            }
          }), L), L.style.setProperty("font-size", "9px"), L.style.setProperty("flex-shrink", "0"), L.style.setProperty("opacity", "0.8"), D;
        })(),
        M = g() ? void 0 : A;
      return [{
        type: "items",
        items: Iuk({
          cloudModeActive: e.cloudModeActive,
          cloudBuildEnabled: s(),
          cloudBuildDisabled: g(),
          cloudDescription: M,
          cloudDisabledReason: f(),
          onCloudModeChange: e.onCloudModeChange,
          onClick: e.onClick,
          onClose: c,
          onHideHover: i,
          onShowHover: n,
          showParallelBuild: e.showParallelBuild,
          parallelBuildUsesMultitask: e.parallelBuildUsesMultitask,
          shortcutLabel: r() ?? Noe("\u23CE"),
          backgroundShortcutLabel: h()
        })
      }];
    }),
    b = He(() => {
      const x = v()[0];
      return x?.type === "items" ? x.items : [];
    }),
    y = x => {
      const M = x.currentTarget.getBoundingClientRect();
      a({
        x: M.right + 1,
        y: M.bottom + 3
      }), e.onDropdownClick?.();
    },
    w = () => {
      c(), u(void 0);
    };
  sn(() => {
    const x = !!o(),
      A = e.planBuildStatus;
    x && A === NF.ACTIVE && w();
  });
  const E = He(() => s() || e.showParallelBuild === !0);
  return sn(() => {
    if (!e.shouldListenForArrowKeys || !E()) return;
    const x = A => {
      if (!(t.contextKeyService.getContextKeyValue("composerFocused") ?? !1)) return;
      const D = t.window.document.activeElement;
      if (D?.closest(".monaco-workbench .part.editor")) {
        const L = D.closest('[id^="workbench.editor"]');
        if (L && !L.querySelector(".composer-bar")) return;
      }
      if (A.key === "ArrowDown" || A.key === "ArrowUp") {
        if (o()) {
          A.preventDefault(), A.stopPropagation();
          const L = l() ?? 0,
            O = b().length;
          A.key === "ArrowDown" ? u((L + 1) % O) : A.key === "ArrowUp" && u((L - 1 + O) % O);
        } else {
          A.preventDefault(), A.stopPropagation();
          const L = t.window.document.querySelectorAll(".composer-bar, .composer-view-pane");
          let O = null;
          for (const F of L) if (O = F.querySelector(".plan-build-button"), O) break;
          if (O) {
            const F = O.getBoundingClientRect();
            a({
              x: F.right,
              y: F.bottom + 3
            });
            const H = b().length;
            u(A.key === "ArrowDown" ? 0 : H - 1);
          }
        }
      } else if (A.key === "Enter" && o()) {
        A.preventDefault(), A.stopPropagation();
        const L = l() ?? 0;
        b()[L]?.onClick?.(), c();
      } else A.key === "Escape" && o() && (A.preventDefault(), A.stopPropagation(), c());
    };
    t.window.addEventListener("keydown", x), Rn(() => {
      t.window.removeEventListener("keydown", x);
    });
  }), [_e(Dt, {
    get when() {
      return E();
    },
    get fallback() {
      return (() => {
        var x = pMm();
        return MA(x, "mouseleave", i), x.addEventListener("mouseenter", A => n({
          content: `Build plan (${r() ?? Noe("\u23CE")})`,
          target: A.currentTarget
        })), Fe(x, _e(Od, {
          variant: "primary",
          get disabled() {
            return e.disabled;
          },
          get class() {
            return e.class;
          },
          onClick: () => e.onClick("agent"),
          get children() {
            return [Wr(() => e.planBuildStatus === NF.ACTIVE ? "Building" : "Build"), _e(Dt, {
              get when() {
                return e.planBuildStatus === NF.ACTIVE;
              },
              get fallback() {
                return (() => {
                  var A = mMm();
                  return Fe(A, () => " " + (r() ?? Noe("\u23CE"))), A;
                })();
              },
              get children() {
                return [" ", _e(eur, {})];
              }
            })];
          }
        })), x;
      })();
    },
    get children() {
      var x = pMm();
      return MA(x, "mouseleave", i), x.addEventListener("mouseenter", A => n({
        content: e.cloudModeActive ? "Build in Cloud selected - configure below" : `Build plan (${r() ?? Noe("\u23CE")})`,
        target: A.currentTarget
      })), Fe(x, _e(Od, {
        variant: "primary",
        get disabled() {
          return e.disabled;
        },
        get class() {
          return `${e.class} rounded-r-none`;
        },
        onClick: () => e.onClick(e.cloudModeActive ? "background" : "agent"),
        style: {
          "border-right": "1px solid color-mix(in srgb, var(--vscode-button-separator) 30%, transparent)"
        },
        get codicon() {
          return e.cloudModeActive ? Oe.cloud : void 0;
        },
        get children() {
          return [Wr(() => e.planBuildStatus === NF.ACTIVE ? "Building" : e.cloudModeActive ? "Build in Cloud" : "Build"), _e(Dt, {
            get when() {
              return e.planBuildStatus === NF.ACTIVE;
            },
            get fallback() {
              return _e(Dt, {
                get when() {
                  return !e.cloudModeActive;
                },
                get children() {
                  var A = mMm();
                  return Fe(A, () => " " + (r() ?? Noe("\u23CE"))), A;
                }
              });
            },
            get children() {
              return [" ", _e(eur, {})];
            }
          })];
        }
      }), null), Fe(x, _e(Od, {
        variant: "primary",
        get disabled() {
          return e.disabled;
        },
        get class() {
          return `${e.class} rounded-l-none !px-[2px] !gap-[1px]`;
        },
        onClick: y,
        get codicon() {
          return Oe.chevronDown;
        },
        iconClass: "!text-[16px]",
        iconStyle: {
          color: "var(--vscode-editor-background)"
        }
      }), null), x;
    }
  }), _e(Dt, {
    get when() {
      return o();
    },
    children: x => _e(iSe, {
      get class() {
        return `plan-build-dropdown-menu ${e.dropdownMenuClass ?? ""}`;
      },
      anchor: "top-right",
      get position() {
        return x();
      },
      width: 220,
      maxHeight: 200,
      get sections() {
        return v();
      },
      get selectedIndex() {
        return l();
      },
      onClose: w,
      preventClickOutsideClose: () => !!e.showBranchSelector
    })
  })];
}
kB(), Sae(), ZG(), VUn();
var Auk = Et("<div>"),
  Ruk = Et('<div class="breadcrumbs-extra-actions plan-breadcrumb-controls"><div class="flex items-center cursor-default"><div></div><div class="plan-breadcrumb-ellipsis-button ml-2 shrink-0">'),
  Muk = Et('<span class="plan-breadcrumb-built-indicator ml-1">Built<span class="codicon codicon-check-two">');
function gMm(e) {
  const t = xr(),
    {
      showHover: n,
      hideHover: i
    } = SB(300),
    r = Suk(() => e.uri),
    s = kuk(() => e.uri),
    [o, a] = $t(Cpe.RICH),
    [c, l, u] = yae(),
    [h, p] = $t(),
    g = He(() => s()?.createdBy ?? null),
    f = He(() => {
      const F = g();
      if (F) try {
        const B = t.composerDataService.getHandleIfLoadedReactive(F);
        if (B?.data.hasLoaded) return B;
      } catch {}
      const H = t.composerDataService.selectedComposerHandle;
      return H?.data.hasLoaded ? H : void 0;
    }),
    v = He(() => {
      const F = g();
      if (!F) return !1;
      try {
        return !!t.composerDataService.getHandleIfLoadedReactive(F)?.data?.createdFromBackgroundAgent?.bcId;
      } catch {
        return !1;
      }
    }),
    b = He(() => !v()),
    y = He(() => {
      const F = g(),
        H = f();
      return H !== void 0 && (F === null || H.data.composerId === F) ? mhm(H) : !0;
    }),
    [w, E] = $t(!1);
  sn(() => {
    const F = e.uri;
    if (!F) {
      E(!1);
      return;
    }
    E(t.composerPlanService.isPlanBeingStreamed(F));
    const H = F.toString(),
      B = t.composerPlanService.onDidPlanStreamingStateChange(G => {
        G.toString() === H && E(t.composerPlanService.isPlanBeingStreamed(F));
      });
    Rn(() => B.dispose());
  });
  const x = He(() => {
      const F = e.uri;
      if (!F) return !1;
      const H = Loe(t.pathService.userHome({
        preferLocal: !0
      }));
      return !(Sl.isEqualOrParent(F, H) && F.path.toLowerCase().endsWith(".plan.md")) && F.path.toLowerCase().includes("/.cursor/plans/");
    }),
    A = async F => {
      a(F), e.uri && (await t.planEditorModeService.switchEditorMode(e.uri, F));
    },
    M = async F => {
      if (!e.uri) return;
      const H = {
          unifiedMode: F ?? "agent"
        },
        B = g(),
        G = f(),
        q = G !== void 0 && (B === null || G.data.composerId === B) ? G : B ? await t.composerDataService.getComposerHandleById(B) : G;
      if (q) {
        F === "multitask" && (await ghm({
          composerDataHandle: q,
          submitChatMaybeAbortCurrent: (Y, Z, X) => t.composerChatService.submitChatMaybeAbortCurrent(Y, Z, X),
          submitEventCtx: {
            entry: "click",
            source: "unknown"
          }
        }));
        const z = t.composerPlanService.getMostRecentPlanBubbleId(q);
        await t.composerPlanService.acceptPlan(q, e.uri, z, "manual", H), await t.composerViewsService.showAndFocus(q.data.composerId, {
          focusMainInputBox: !0
        });
        return;
      }
      await t.composerPlanService.acceptPlanByUri(e.uri, H);
    },
    D = F => {
      const H = v() ? "background" : F;
      M(H === "background" ? "background" : H === "multitask" ? "multitask" : void 0);
    },
    L = async () => {
      const F = e.uri;
      if (!F) return;
      const H = t.workspaceContextService.getWorkspace().folders[0]?.uri;
      H && (await t.composerPlanService.movePlanToWorkspace(F, H));
    },
    O = He(() => {
      const F = [{
        type: "items",
        title: "Editor Mode",
        items: [{
          id: "rich",
          title: "Preview",
          showType: o() === Cpe.RICH ? "check" : void 0,
          onClick: () => {
            A(Cpe.RICH), u();
          }
        }, {
          id: "raw",
          title: "Markdown",
          showType: o() === Cpe.RAW ? "check" : void 0,
          onClick: () => {
            A(Cpe.RAW), u();
          }
        }]
      }];
      return !x() && !w() && (F.push({
        type: "divider"
      }), F.push({
        type: "items",
        items: [{
          id: "save-to-workspace",
          title: "Save to Workspace",
          onClick: () => {
            L(), u();
          }
        }]
      })), F;
    });
  return il(() => {
    e.uri && a(t.planEditorModeService.getMode(e.uri));
  }), sn(() => {
    e.uri && a(t.planEditorModeService.getMode(e.uri));
  }), il(() => {
    const F = H => {
      H.detail?.uri === e.uri?.toString() && D("agent");
    };
    window.addEventListener("markdownPlanEditor:acceptPlan", F), Rn(() => window.removeEventListener("markdownPlanEditor:acceptPlan", F));
  }), (() => {
    var F = Ruk(),
      H = F.firstChild,
      B = H.firstChild,
      G = B.nextSibling;
    return MA(B, "mouseleave", i), B.addEventListener("mouseenter", j => n({
      content: "Model used to build this plan",
      target: j.currentTarget
    })), Fe(B, _e(yuk, {
      composerDataHandle: f
    })), Fe(H, _e(Dt, {
      get when() {
        return r() !== NF.COMPLETE;
      },
      get fallback() {
        return Muk();
      },
      get children() {
        var j = Auk();
        return Fe(j, _e(xuk, {
          get disabled() {
            return w() || r() === NF.ACTIVE;
          },
          get showParallelBuild() {
            return b();
          },
          get parallelBuildUsesMultitask() {
            return y();
          },
          class: "breadcrumbs-action-btn ml-1",
          onClick: q => {
            D(q);
          },
          get planBuildStatus() {
            return r();
          },
          shouldListenForArrowKeys: !1,
          dropdownMenuClass: "plan-build-dropdown-breadcrumb"
        })), j;
      }
    }), G), MA(G, "mouseleave", i), G.addEventListener("mouseenter", j => n({
      content: "More options",
      target: j.currentTarget
    })), ou(p, G), Fe(G, _e(bv, {
      get codicon() {
        return Oe.ellipsis;
      },
      size: 16,
      onClick: () => {
        const j = h();
        if (j) {
          const q = j.getBoundingClientRect();
          l({
            x: q.right + 3,
            y: q.bottom + 3
          });
        }
      },
      iconClass: "!text-[13px] !text-[var(--vscode-breadcrumb-foreground)]"
    })), Fe(H, _e(Dt, {
      get when() {
        return c();
      },
      children: j => _e(iSe, {
        get sections() {
          return O();
        },
        get position() {
          return j();
        },
        onClose: u,
        anchor: "top-left",
        width: "fit-content",
        nonBlockingDirection: "vertical",
        shouldMountInPortal: !0
      })
    }), null), F;
  })();
}
Mn();
var fMm = vn("planBreadcrumbManager"),
  VXn = class extends Ee {
    constructor(e, t) {
      super(), this._instantiationService = e, this._editorGroupsService = t, this._groupStates = new Map(), this._register(this._editorGroupsService.onDidRemoveGroup(n => {
        this._forceCleanupState(n.id);
      }));
    }
    setupControls(e, t, n, i) {
      const r = t.toString();
      let s = this._groupStates.get(e);
      return s ? (s.pendingDisposalTimer !== void 0 && (clearTimeout(s.pendingDisposalTimer), s.pendingDisposalTimer = void 0), s.refCount++, s.currentUri !== r && (s.renderDispose.dispose(), s.renderDispose = IS(() => gMm({
        uri: t,
        input: i
      }), s.container, this._instantiationService), s.currentUri = r), s.currentInput = i, this._attachToMountTarget(s, n)) : (s = this._createState(t, n, i), this._groupStates.set(e, s)), en(() => {
        const o = this._groupStates.get(e);
        o && (o.refCount--, o.refCount <= 0 && this._scheduleCleanup(e));
      });
    }
    forceCleanup(e) {
      this._forceCleanupState(e);
    }
    _createState(e, t, n) {
      const i = document.createElement("div");
      i.setAttribute("data-plan-breadcrumb-controls", "true");
      const r = this._ensureRowContainer(t, i),
        s = IS(() => gMm({
          uri: e,
          input: n
        }), i, this._instantiationService);
      return r && this._scrollBreadcrumbsToEnd(r), {
        container: i,
        rowContainer: r,
        renderDispose: s,
        currentUri: e.toString(),
        currentInput: n,
        pendingDisposalTimer: void 0,
        refCount: 1
      };
    }
    _ensureRowContainer(e, t) {
      const n = e.querySelector(".breadcrumbs-control");
      let i = e.querySelector(".breadcrumbs-row");
      return i ? n && n.parentElement !== i && i.appendChild(n) : (i = document.createElement("div"), i.className = "breadcrumbs-row", n && n.parentElement ? (n.parentElement.insertBefore(i, n), i.appendChild(n)) : e.appendChild(i)), t.parentElement !== i && i.appendChild(t), i;
    }
    _attachToMountTarget(e, t) {
      e.rowContainer = this._ensureRowContainer(t, e.container), e.rowContainer && this._scrollBreadcrumbsToEnd(e.rowContainer);
    }
    _scrollBreadcrumbsToEnd(e) {
      try {
        const t = e.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
        if (t) {
          const n = t.ownerDocument.defaultView;
          n && n.requestAnimationFrame(() => {
            n.requestAnimationFrame(() => {
              t.scrollLeft = t.scrollWidth;
            });
          });
        }
      } catch {}
    }
    _scheduleCleanup(e) {
      const t = this._groupStates.get(e);
      t && (t.pendingDisposalTimer !== void 0 && clearTimeout(t.pendingDisposalTimer), t.pendingDisposalTimer = setTimeout(() => {
        const n = this._groupStates.get(e);
        n && n.refCount <= 0 && this._forceCleanupState(e);
      }, VXn.DISPOSAL_DELAY_MS));
    }
    _forceCleanupState(e) {
      const t = this._groupStates.get(e);
      t && (t.pendingDisposalTimer !== void 0 && (clearTimeout(t.pendingDisposalTimer), t.pendingDisposalTimer = void 0), t.renderDispose.dispose(), t.container.parentElement && t.container.remove(), this._groupStates.delete(e));
    }
    dispose() {
      for (const e of this._groupStates.keys()) this._forceCleanupState(e);
      super.dispose();
    }
  };
VXn.DISPOSAL_DELAY_MS = 150, VXn = re([C(0, wt), C(1, ys)], VXn), un(fMm, VXn, 1), I(), Jt(), we(), Tu(), wF(), Gc(), GUn(), ms();
var qXn = class extends Ee {
  constructor(e, t, n) {
    super(), this._editorGroupsService = e, this._breadcrumbManager = n, this._groupStates = new Map(), this._groupListeners = this._register(new fo()), this._userPlansDir = Loe(t.userHome({
      preferLocal: !0
    })), this._register(this._editorGroupsService.onDidAddGroup(i => {
      this._registerGroup(i);
    })), this._register(this._editorGroupsService.onDidRemoveGroup(i => {
      this._cleanupGroup(i.id);
    }));
    for (const i of this._editorGroupsService.groups) this._registerGroup(i);
  }
  _registerGroup(e) {
    const t = new We();
    t.add(e.onDidActiveEditorChange(() => {
      this._onGroupEditorChanged(e.id);
    })), this._groupListeners.set(e.id, t), this._onGroupEditorChanged(e.id);
  }
  _onGroupEditorChanged(e) {
    const t = this._editorGroupsService.getGroup(e);
    if (!t) return;
    const n = t.activeEditor,
      i = n?.resource;
    if (!i || !jq(i, this._userPlansDir)) {
      this._cleanupGroupState(e);
      return;
    }
    const r = n instanceof _9 ? n : void 0,
      s = t.element;
    if (!s || !this._findMountTarget(s)) return;
    let a = this._groupStates.get(e);
    a || (a = {
      managerDispose: void 0,
      observerStore: void 0,
      titleEl: void 0,
      currentUri: void 0
    }, this._groupStates.set(e, a)), this._setupObserver(e, i, r, s), this._updateControls(e, i, r, s);
  }
  _findMountTarget(e) {
    const t = e.querySelector(".title"),
      n = e.querySelector(".label-container"),
      i = e.querySelector(".breadcrumbs-below-tabs"),
      r = t?.classList.contains("breadcrumbs") ?? !1,
      s = i?.querySelector(".breadcrumbs-control"),
      o = s && !s.classList.contains("hidden");
    if (r && n) return {
      target: n,
      inline: !0
    };
    if (o && i) return {
      target: i,
      inline: !1
    };
  }
  _setupObserver(e, t, n, i) {
    const r = this._groupStates.get(e);
    if (!r) return;
    r.observerStore?.dispose();
    const s = new We();
    r.observerStore = s;
    const o = i.querySelector(".title"),
      a = i.querySelector(".breadcrumbs-below-tabs");
    r.titleEl = o ?? void 0;
    const c = () => this._updateControls(e, t, n, i);
    o && s.add(EU.observe(o, s, {
      attributes: !0,
      attributeFilter: ["class"]
    })(c)), a && s.add(EU.observe(a, s, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["class"]
    })(c));
  }
  _updateControls(e, t, n, i) {
    const r = this._groupStates.get(e);
    if (!r) return;
    const s = this._findMountTarget(i),
      o = r.currentUri !== t.toString();
    s ? (r.titleEl?.classList.contains("breadcrumbs") && !r.titleEl.classList.contains("has-plan-controls") && r.titleEl.classList.add("has-plan-controls"), (!r.managerDispose || o) && (r.managerDispose?.dispose(), r.managerDispose = this._breadcrumbManager.setupControls(e, t, s.target, n), r.currentUri = t.toString())) : (r.titleEl?.classList.contains("has-plan-controls") && r.titleEl.classList.remove("has-plan-controls"), r.managerDispose?.dispose(), r.managerDispose = void 0);
  }
  _cleanupGroupState(e) {
    const t = this._groupStates.get(e);
    t && (t.managerDispose?.dispose(), t.managerDispose = void 0, t.observerStore?.dispose(), t.observerStore = void 0, t.currentUri = void 0, t.titleEl?.classList.contains("has-plan-controls") && t.titleEl.classList.remove("has-plan-controls"), this._groupStates.delete(e));
  }
  _cleanupGroup(e) {
    this._cleanupGroupState(e), this._groupListeners.deleteAndDispose(e);
  }
  dispose() {
    for (const e of this._groupStates.keys()) this._cleanupGroupState(e);
    super.dispose();
  }
};
qXn.ID = "markdownPlanEditor.breadcrumbContribution", qXn = re([C(0, ys), C(1, ql), C(2, fMm)], qXn), ls(qXn.ID, qXn, ds.AfterRestored), VUn(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(dce, dce.ID, "Markdown Plan Editor"), [new uc(_9)]), yn.as(Bh.EditorFactory).registerEditorSerializer(_9.TypeID, iJh);
var zXn = class extends Ee {
  constructor(e, t, n) {
    super();
    const i = Loe(n.userHome({
        preferLocal: !0
      })),
      r = t.createInstance(S1a);
    this._register(r);
    const s = ({
        resource: c,
        options: l
      }) => ({
        editor: t.createInstance(_9, c),
        options: l
      }),
      o = {
        singlePerResource: !0,
        canSupportResource: c => jq(c, i)
      },
      a = {
        id: _9.EditorID,
        label: "Markdown Plan Editor",
        priority: _b.exclusive
      };
    this._register(e.registerEditor("file:/**/*.plan.md", a, o, {
      createEditorInput: s
    })), this._register(e.registerEditor("vscode-userdata:/**/*.plan.md", a, o, {
      createEditorInput: s
    })), this._register(e.registerEditor("**/.cursor/plans/**/*.plan.md", a, o, {
      createEditorInput: s
    }));
  }
};
zXn.ID = "markdownPlanEditor.resolverContribution", zXn = re([C(0, Vx), C(1, wt), C(2, ql)], zXn), ls(zXn.ID, zXn, ds.BlockRestore), SES(), I(), pr(), W0(), HUn(), I(), AEt(), us(), HUn(), Vn(), nt(), Nc(), Gc(), I(), mi(), Jt(), ii(), we();
import { useCallback as KXn, useEffect as Kin, useMemo as vMm, useRef as cIr, useState as _Mm, useSyncExternalStore as Duk } from "./react-runtime/react/esm-index-production.js";
I(), mi(), qn();
import { useCallback as Yin, useEffect as k1a, useMemo as Rme, useRef as ije, useState as bMm } from "./react-runtime/react/esm-index-production.js";
I(), mi(), I();
import yMm, { useMemo as lIr, useRef as w1a, useEffect as uIr, useState as Puk, useContext as Luk } from "./react-runtime/react/esm-index-production.js";
function C1a(e, t, n) {
  const i = e.slice();
  return i.splice(n < 0 ? i.length + n : n, 0, i.splice(t, 1)[0]), i;
}
function Nuk(e, t) {
  return e.reduce((n, i, r) => {
    const s = t.get(i);
    return s && (n[r] = s), n;
  }, Array(e.length));
}
function dIr(e) {
  return e !== null && e >= 0;
}
function Ouk(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function Fuk(e) {
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: e
  } : e;
}
var SMm = e => {
    let {
      rects: t,
      activeIndex: n,
      overIndex: i,
      index: r
    } = e;
    const s = C1a(t, i, n),
      o = t[r],
      a = s[r];
    return !a || !o ? null : {
      x: a.left - o.left,
      y: a.top - o.top,
      scaleX: a.width / o.width,
      scaleY: a.height / o.height
    };
  },
  kMm = "Sortable",
  wMm = yMm.createContext({
    activeIndex: -1,
    containerId: kMm,
    disableTransforms: !1,
    items: [],
    overIndex: -1,
    useDragOverlay: !1,
    sortedRects: [],
    strategy: SMm,
    disabled: {
      draggable: !1,
      droppable: !1
    }
  });
function Buk(e) {
  let {
    children: t,
    id: n,
    items: i,
    strategy: r = SMm,
    disabled: s = !1
  } = e;
  const {
      active: o,
      dragOverlay: a,
      droppableRects: c,
      over: l,
      measureDroppableContainers: u
    } = Fem(),
    h = dVn(kMm, n),
    p = a.rect !== null,
    g = lIr(() => i.map(M => typeof M == "object" && "id" in M ? M.id : M), [i]),
    f = o != null,
    v = o ? g.indexOf(o.id) : -1,
    b = l ? g.indexOf(l.id) : -1,
    y = w1a(g),
    w = !Ouk(g, y.current),
    E = b !== -1 && v === -1 || w,
    x = Fuk(s);
  YIe(() => {
    w && f && u(g);
  }, [w, g, f, u]), uIr(() => {
    y.current = g;
  }, [g]);
  const A = lIr(() => ({
    activeIndex: v,
    containerId: h,
    disabled: x,
    disableTransforms: E,
    items: g,
    overIndex: b,
    useDragOverlay: p,
    sortedRects: Nuk(g, c),
    strategy: r
  }), [v, h, x.draggable, x.droppable, E, g, b, c, p, r]);
  return yMm.createElement(wMm.Provider, {
    value: A
  }, t);
}
var Uuk = e => {
    let {
      id: t,
      items: n,
      activeIndex: i,
      overIndex: r
    } = e;
    return C1a(n, i, r).indexOf(t);
  },
  $uk = e => {
    let {
      containerId: t,
      isSorting: n,
      wasDragging: i,
      index: r,
      items: s,
      newIndex: o,
      previousItems: a,
      previousContainerId: c,
      transition: l
    } = e;
    return !l || !i || a !== s && r === o ? !1 : n ? !0 : o !== r && t === c;
  },
  Huk = {
    duration: 200,
    easing: "ease"
  },
  CMm = "transform",
  Wuk = yAt.Transition.toString({
    property: CMm,
    duration: 0,
    easing: "linear"
  }),
  Guk = {
    roleDescription: "sortable"
  };
function juk(e) {
  let {
    disabled: t,
    index: n,
    node: i,
    rect: r
  } = e;
  const [s, o] = Puk(null),
    a = w1a(n);
  return YIe(() => {
    if (!t && n !== a.current && i.current) {
      const c = r.current;
      if (c) {
        const l = qen(i.current, {
            ignoreTransform: !0
          }),
          u = {
            x: c.left - l.left,
            y: c.top - l.top,
            scaleX: c.width / l.width,
            scaleY: c.height / l.height
          };
        (u.x || u.y) && o(u);
      }
    }
    n !== a.current && (a.current = n);
  }, [t, n, i, r]), uIr(() => {
    s && o(null);
  }, [s]), s;
}
function Vuk(e) {
  let {
    animateLayoutChanges: t = $uk,
    attributes: n,
    disabled: i,
    data: r,
    getNewIndex: s = Uuk,
    id: o,
    strategy: a,
    resizeObserverConfig: c,
    transition: l = Huk
  } = e;
  const {
      items: u,
      containerId: h,
      activeIndex: p,
      disabled: g,
      disableTransforms: f,
      sortedRects: v,
      overIndex: b,
      useDragOverlay: y,
      strategy: w
    } = Luk(wMm),
    E = quk(i, g),
    x = u.indexOf(o),
    A = lIr(() => ({
      sortable: {
        containerId: h,
        index: x,
        items: u
      },
      ...r
    }), [h, r, x, u]),
    M = lIr(() => u.slice(u.indexOf(o)), [u, o]),
    {
      rect: D,
      node: L,
      isOver: O,
      setNodeRef: F
    } = Jqy({
      id: o,
      data: A,
      disabled: E.droppable,
      resizeObserverConfig: {
        updateMeasurementsFor: M,
        ...c
      }
    }),
    {
      active: H,
      activatorEvent: B,
      activeNodeRect: G,
      attributes: j,
      setNodeRef: q,
      listeners: z,
      isDragging: Y,
      over: Z,
      setActivatorNodeRef: X,
      transform: K
    } = Oem({
      id: o,
      data: A,
      attributes: {
        ...Guk,
        ...n
      },
      disabled: E.draggable
    }),
    Q = MVy(F, q),
    te = !!H,
    ee = te && !f && dIr(p) && dIr(b),
    ne = !y && Y,
    oe = ne && ee ? K : null,
    le = ee ? oe ?? (a ?? w)({
      rects: v,
      activeNodeRect: G,
      activeIndex: p,
      overIndex: b,
      index: x
    }) : null,
    ue = dIr(p) && dIr(b) ? s({
      id: o,
      items: u,
      activeIndex: p,
      overIndex: b
    }) : x,
    de = H?.id,
    pe = w1a({
      activeId: de,
      items: u,
      newIndex: ue,
      containerId: h
    }),
    fe = u !== pe.current.items,
    me = t({
      active: H,
      containerId: h,
      isDragging: Y,
      isSorting: te,
      id: o,
      index: x,
      items: u,
      newIndex: pe.current.newIndex,
      previousItems: pe.current.items,
      previousContainerId: pe.current.containerId,
      transition: l,
      wasDragging: pe.current.activeId != null
    }),
    Ce = juk({
      disabled: !me,
      index: x,
      node: L,
      rect: D
    });
  return uIr(() => {
    te && pe.current.newIndex !== ue && (pe.current.newIndex = ue), h !== pe.current.containerId && (pe.current.containerId = h), u !== pe.current.items && (pe.current.items = u);
  }, [te, ue, h, u]), uIr(() => {
    if (de === pe.current.activeId) return;
    if (de != null && pe.current.activeId == null) {
      pe.current.activeId = de;
      return;
    }
    const ke = setTimeout(() => {
      pe.current.activeId = de;
    }, 50);
    return () => clearTimeout(ke);
  }, [de]), {
    active: H,
    activeIndex: p,
    attributes: j,
    data: A,
    rect: D,
    index: x,
    newIndex: ue,
    items: u,
    isOver: O,
    isSorting: te,
    isDragging: Y,
    listeners: z,
    node: L,
    overIndex: b,
    over: Z,
    setNodeRef: Q,
    setActivatorNodeRef: X,
    setDroppableNodeRef: F,
    setDraggableNodeRef: q,
    transform: Ce ?? le,
    transition: ye()
  };
  function ye() {
    if (Ce || fe && pe.current.newIndex === x) return Wuk;
    if (!(ne && !Ikr(B) || !l) && (te || me)) return yAt.Transition.toString({
      ...l,
      property: CMm
    });
  }
}
function quk(e, t) {
  var n, i;
  return typeof e == "boolean" ? {
    draggable: e,
    droppable: !1
  } : {
    draggable: (n = e?.draggable) != null ? n : t.draggable,
    droppable: (i = e?.droppable) != null ? i : t.droppable
  };
}
var VAC = [GA.Down, GA.Right, GA.Up, GA.Left];
import zuk, { useCallback as _P, useEffect as hIr, useMemo as gMt, useRef as YXn, useState as kFe } from "./react-runtime/react/esm-index-production.js";
I();
var TMm = [{
    kind: "string",
    label: "Text",
    icon: "paragraph",
    empty: ""
  }, {
    kind: "number",
    label: "Number",
    icon: "binary",
    empty: 0
  }, {
    kind: "boolean",
    label: "Checkbox",
    icon: "check-square",
    empty: !1
  }, {
    kind: "stringArray",
    label: "Tags",
    icon: "tag",
    empty: []
  }, {
    kind: "date",
    label: "Date",
    icon: "calendar",
    empty: void 0
  }, {
    kind: "datetime",
    label: "Date with time",
    icon: "clock",
    empty: void 0
  }],
  Kuk = new Map(TMm.map(e => [e.kind, e]));
function XXn(e) {
  const t = Kuk.get(e);
  if (!t) throw new Error(`Unknown property kind: ${e}`);
  return t;
}
function EMm(e) {
  switch (e) {
    case "date":
    case "datetime":
      return new Date();
    case "stringArray":
      return [];
    default:
      return XXn(e).empty;
  }
}