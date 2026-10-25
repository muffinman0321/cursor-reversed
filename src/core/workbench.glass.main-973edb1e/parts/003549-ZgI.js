function ZgI(t) {
  const e = as(),
    {
      showHover: n,
      hideHover: i
    } = OF(300),
    r = Z4(zAs, {
      useDefaultKeybindingEvenIfNotActive: !0
    }),
    s = vt(() => t.showCloudBuild === !0),
    [o, a, l] = tye(),
    [c, u] = Yt(void 0),
    d = () => (r() ?? gbe("\u23CE")).replace(/\u23CE$/, "\u21E7\u23CE"),
    h = vt(() => e.workspaceContextService.getWorkspace().folders.length > 1),
    p = vt(() => h()),
    f = () => h() ? "Disabled in multi-root workspaces" : "",
    g = vt(() => {
      const k = t.selectedBranch || "main",
        w = (() => {
          var I = VgI(),
            A = I.firstChild;
          return I.addEventListener("click", P => {
            P.stopPropagation(), t.onBranchClick?.();
          }), I.style.setProperty("color", "var(--vscode-descriptionForeground)"), I.style.setProperty("padding-top", "4px"), I.style.setProperty("padding-bottom", "2px"), I.style.setProperty("margin-left", "2px"), je(I, Ie(Bt, {
            get when() {
              return !t.branchPickerLoading;
            },
            get fallback() {
              return (() => {
                var P = KgI(),
                  M = P.firstChild;
                return je(P, Ie(xTe, {
                  small: !0
                }), M), M.style.setProperty("opacity", "0.7"), P;
              })();
            },
            get children() {
              return [Ie(Bt, {
                get when() {
                  return t.branchHasLocalChanges;
                },
                get children() {
                  var P = BDb();
                  return P.style.setProperty("width", "6px"), P.style.setProperty("height", "6px"), P.style.setProperty("border-radius", "50%"), P.style.setProperty("background", "var(--cursor-text-yellow-primary)"), P.style.setProperty("flex-shrink", "0"), P;
                }
              }), (() => {
                var P = BDb();
                return P.style.setProperty("overflow", "hidden"), P.style.setProperty("text-overflow", "ellipsis"), P.style.setProperty("white-space", "nowrap"), P.style.setProperty("max-width", "130px"), P.style.setProperty("display", "inline-block"), je(P, k), P;
              })()];
            }
          }), A), A.style.setProperty("font-size", "9px"), A.style.setProperty("flex-shrink", "0"), A.style.setProperty("opacity", "0.8"), I;
        })(),
        T = p() ? void 0 : w;
      return [{
        type: "items",
        items: QgI({
          cloudModeActive: t.cloudModeActive,
          cloudBuildEnabled: s(),
          cloudBuildDisabled: p(),
          cloudDescription: T,
          cloudDisabledReason: f(),
          onCloudModeChange: t.onCloudModeChange,
          onClick: t.onClick,
          onClose: l,
          onHideHover: i,
          onShowHover: n,
          showParallelBuild: t.showParallelBuild,
          parallelBuildUsesMultitask: t.parallelBuildUsesMultitask,
          shortcutLabel: r() ?? gbe("\u23CE"),
          backgroundShortcutLabel: d()
        })
      }];
    }),
    _ = vt(() => {
      const k = g()[0];
      return k?.type === "items" ? k.items : [];
    }),
    b = k => {
      const T = k.currentTarget.getBoundingClientRect();
      a({
        x: T.right + 1,
        y: T.bottom + 3
      }), t.onDropdownClick?.();
    },
    y = () => {
      l(), u(void 0);
    };
  jn(() => {
    const k = !!o(),
      w = t.planBuildStatus;
    k && w === JI.ACTIVE && y();
  });
  const S = vt(() => s() || t.showParallelBuild === !0);
  return jn(() => {
    if (!t.shouldListenForArrowKeys || !S()) return;
    const k = w => {
      if (!(e.contextKeyService.getContextKeyValue("composerFocused") ?? !1)) return;
      const I = e.window.document.activeElement;
      if (I?.closest(".monaco-workbench .part.editor")) {
        const A = I.closest('[id^="workbench.editor"]');
        if (A && !A.querySelector(".composer-bar")) return;
      }
      if (w.key === "ArrowDown" || w.key === "ArrowUp") {
        if (o()) {
          w.preventDefault(), w.stopPropagation();
          const A = c() ?? 0,
            P = _().length;
          w.key === "ArrowDown" ? u((A + 1) % P) : w.key === "ArrowUp" && u((A - 1 + P) % P);
        } else {
          w.preventDefault(), w.stopPropagation();
          const A = e.window.document.querySelectorAll(".composer-bar, .composer-view-pane");
          let P = null;
          for (const M of A) if (P = M.querySelector(".plan-build-button"), P) break;
          if (P) {
            const M = P.getBoundingClientRect();
            a({
              x: M.right,
              y: M.bottom + 3
            });
            const N = _().length;
            u(w.key === "ArrowDown" ? 0 : N - 1);
          }
        }
      } else if (w.key === "Enter" && o()) {
        w.preventDefault(), w.stopPropagation();
        const A = c() ?? 0;
        _()[A]?.onClick?.(), l();
      } else w.key === "Escape" && o() && (w.preventDefault(), w.stopPropagation(), l());
    };
    e.window.addEventListener("keydown", k), Zn(() => {
      e.window.removeEventListener("keydown", k);
    });
  }), [Ie(Bt, {
    get when() {
      return S();
    },
    get fallback() {
      return (() => {
        var k = UDb();
        return xM(k, "mouseleave", i), k.addEventListener("mouseenter", w => n({
          content: `Build plan (${r() ?? gbe("\u23CE")})`,
          target: w.currentTarget
        })), je(k, Ie(dl, {
          variant: "primary",
          get disabled() {
            return t.disabled;
          },
          get class() {
            return t.class;
          },
          onClick: () => t.onClick("agent"),
          get children() {
            return [Kr(() => t.planBuildStatus === JI.ACTIVE ? "Building" : "Build"), Ie(Bt, {
              get when() {
                return t.planBuildStatus === JI.ACTIVE;
              },
              get fallback() {
                return (() => {
                  var w = jDb();
                  return je(w, () => " " + (r() ?? gbe("\u23CE"))), w;
                })();
              },
              get children() {
                return [" ", Ie(xMi, {})];
              }
            })];
          }
        })), k;
      })();
    },
    get children() {
      var k = UDb();
      return xM(k, "mouseleave", i), k.addEventListener("mouseenter", w => n({
        content: t.cloudModeActive ? "Build in Cloud selected - configure below" : `Build plan (${r() ?? gbe("\u23CE")})`,
        target: w.currentTarget
      })), je(k, Ie(dl, {
        variant: "primary",
        get disabled() {
          return t.disabled;
        },
        get class() {
          return `${t.class} rounded-r-none`;
        },
        onClick: () => t.onClick(t.cloudModeActive ? "background" : "agent"),
        style: {
          "border-right": "1px solid color-mix(in srgb, var(--vscode-button-separator) 30%, transparent)"
        },
        get codicon() {
          return t.cloudModeActive ? yt.cloud : void 0;
        },
        get children() {
          return [Kr(() => t.planBuildStatus === JI.ACTIVE ? "Building" : t.cloudModeActive ? "Build in Cloud" : "Build"), Ie(Bt, {
            get when() {
              return t.planBuildStatus === JI.ACTIVE;
            },
            get fallback() {
              return Ie(Bt, {
                get when() {
                  return !t.cloudModeActive;
                },
                get children() {
                  var w = jDb();
                  return je(w, () => " " + (r() ?? gbe("\u23CE"))), w;
                }
              });
            },
            get children() {
              return [" ", Ie(xMi, {})];
            }
          })];
        }
      }), null), je(k, Ie(dl, {
        variant: "primary",
        get disabled() {
          return t.disabled;
        },
        get class() {
          return `${t.class} rounded-l-none !px-[2px] !gap-[1px]`;
        },
        onClick: b,
        get codicon() {
          return yt.chevronDown;
        },
        iconClass: "!text-[16px]",
        iconStyle: {
          color: "var(--vscode-editor-background)"
        }
      }), null), k;
    }
  }), Ie(Bt, {
    get when() {
      return o();
    },
    children: k => Ie(RMe, {
      get class() {
        return `plan-build-dropdown-menu ${t.dropdownMenuClass ?? ""}`;
      },
      anchor: "top-right",
      get position() {
        return k();
      },
      width: 220,
      maxHeight: 200,
      get sections() {
        return g();
      },
      get selectedIndex() {
        return c();
      },
      onClose: y,
      preventClickOutsideClose: () => !!t.showBranchSelector
    })
  })];
}
FF(), nye(), AF(), aMi();
var JgI = Ct("<div>"),
  evI = Ct('<div class="breadcrumbs-extra-actions plan-breadcrumb-controls"><div class="flex items-center cursor-default"><div></div><div class="plan-breadcrumb-ellipsis-button ml-2 shrink-0">'),
  tvI = Ct('<span class="plan-breadcrumb-built-indicator ml-1">Built<span class="codicon codicon-check-two">');
function $Db(t) {
  const e = as(),
    {
      showHover: n,
      hideHover: i
    } = OF(300),
    r = qgI(() => t.uri),
    s = zgI(() => t.uri),
    [o, a] = Yt(TTe.RICH),
    [l, c, u] = tye(),
    [d, h] = Yt(),
    p = vt(() => s()?.createdBy ?? null),
    f = vt(() => {
      const M = p();
      if (M) try {
        const O = e.composerDataService.getHandleIfLoadedReactive(M);
        if (O?.data.hasLoaded) return O;
      } catch {}
      const N = e.composerDataService.selectedComposerHandle;
      return N?.data.hasLoaded ? N : void 0;
    }),
    g = vt(() => {
      const M = p();
      if (!M) return !1;
      try {
        return !!e.composerDataService.getHandleIfLoadedReactive(M)?.data?.createdFromBackgroundAgent?.bcId;
      } catch {
        return !1;
      }
    }),
    _ = vt(() => !g()),
    b = vt(() => {
      const M = p(),
        N = f();
      return N !== void 0 && (M === null || N.data.composerId === M) ? KAs(N) : !0;
    }),
    [y, S] = Yt(!1);
  jn(() => {
    const M = t.uri;
    if (!M) {
      S(!1);
      return;
    }
    S(e.composerPlanService.isPlanBeingStreamed(M));
    const N = M.toString(),
      O = e.composerPlanService.onDidPlanStreamingStateChange(U => {
        U.toString() === N && S(e.composerPlanService.isPlanBeingStreamed(M));
      });
    Zn(() => O.dispose());
  });
  const k = vt(() => {
      const M = t.uri;
      if (!M) return !1;
      const N = fbe(e.pathService.userHome({
        preferLocal: !0
      }));
      return !(Iu.isEqualOrParent(M, N) && M.path.toLowerCase().endsWith(".plan.md")) && M.path.toLowerCase().includes("/.cursor/plans/");
    }),
    w = async M => {
      a(M), t.uri && (await e.planEditorModeService.switchEditorMode(t.uri, M));
    },
    T = async M => {
      if (!t.uri) return;
      const N = {
          unifiedMode: M ?? "agent"
        },
        O = p(),
        U = f(),
        $ = U !== void 0 && (O === null || U.data.composerId === O) ? U : O ? await e.composerDataService.getComposerHandleById(O) : U;
      if ($) {
        M === "multitask" && (await Rgv({
          composerDataHandle: $,
          submitChatMaybeAbortCurrent: (W, z, K) => e.composerChatService.submitChatMaybeAbortCurrent(W, z, K),
          submitEventCtx: {
            entry: "click",
            source: "unknown"
          }
        }));
        const H = e.composerPlanService.getMostRecentPlanBubbleId($);
        await e.composerPlanService.acceptPlan($, t.uri, H, "manual", N), await e.composerViewsService.showAndFocus($.data.composerId, {
          focusMainInputBox: !0
        });
        return;
      }
      await e.composerPlanService.acceptPlanByUri(t.uri, N);
    },
    I = M => {
      const N = g() ? "background" : M;
      T(N === "background" ? "background" : N === "multitask" ? "multitask" : void 0);
    },
    A = async () => {
      const M = t.uri;
      if (!M) return;
      const N = e.workspaceContextService.getWorkspace().folders[0]?.uri;
      N && (await e.composerPlanService.movePlanToWorkspace(M, N));
    },
    P = vt(() => {
      const M = [{
        type: "items",
        title: "Editor Mode",
        items: [{
          id: "rich",
          title: "Preview",
          showType: o() === TTe.RICH ? "check" : void 0,
          onClick: () => {
            w(TTe.RICH), u();
          }
        }, {
          id: "raw",
          title: "Markdown",
          showType: o() === TTe.RAW ? "check" : void 0,
          onClick: () => {
            w(TTe.RAW), u();
          }
        }]
      }];
      return !k() && !y() && (M.push({
        type: "divider"
      }), M.push({
        type: "items",
        items: [{
          id: "save-to-workspace",
          title: "Save to Workspace",
          onClick: () => {
            A(), u();
          }
        }]
      })), M;
    });
  return tu(() => {
    t.uri && a(e.planEditorModeService.getMode(t.uri));
  }), jn(() => {
    t.uri && a(e.planEditorModeService.getMode(t.uri));
  }), tu(() => {
    const M = N => {
      N.detail?.uri === t.uri?.toString() && I("agent");
    };
    window.addEventListener("markdownPlanEditor:acceptPlan", M), Zn(() => window.removeEventListener("markdownPlanEditor:acceptPlan", M));
  }), (() => {
    var M = evI(),
      N = M.firstChild,
      O = N.firstChild,
      U = O.nextSibling;
    return xM(O, "mouseleave", i), O.addEventListener("mouseenter", j => n({
      content: "Model used to build this plan",
      target: j.currentTarget
    })), je(O, Ie(GgI, {
      composerDataHandle: f
    })), je(N, Ie(Bt, {
      get when() {
        return r() !== JI.COMPLETE;
      },
      get fallback() {
        return tvI();
      },
      get children() {
        var j = JgI();
        return je(j, Ie(ZgI, {
          get disabled() {
            return y() || r() === JI.ACTIVE;
          },
          get showParallelBuild() {
            return _();
          },
          get parallelBuildUsesMultitask() {
            return b();
          },
          class: "breadcrumbs-action-btn ml-1",
          onClick: $ => {
            I($);
          },
          get planBuildStatus() {
            return r();
          },
          shouldListenForArrowKeys: !1,
          dropdownMenuClass: "plan-build-dropdown-breadcrumb"
        })), j;
      }
    }), U), xM(U, "mouseleave", i), U.addEventListener("mouseenter", j => n({
      content: "More options",
      target: j.currentTarget
    })), td(h, U), je(U, Ie(Z_, {
      get codicon() {
        return yt.ellipsis;
      },
      size: 16,
      onClick: () => {
        const j = d();
        if (j) {
          const $ = j.getBoundingClientRect();
          c({
            x: $.right + 3,
            y: $.bottom + 3
          });
        }
      },
      iconClass: "!text-[13px] !text-[var(--vscode-breadcrumb-foreground)]"
    })), je(N, Ie(Bt, {
      get when() {
        return l();
      },
      children: j => Ie(RMe, {
        get sections() {
          return P();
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
    }), null), M;
  })();
}
Un();
var HDb = Qn("planBreadcrumbManager"),
  BYi = class extends at {
    constructor(t, e) {
      super(), this._instantiationService = t, this._editorGroupsService = e, this._groupStates = new Map(), this._register(this._editorGroupsService.onDidRemoveGroup(n => {
        this._forceCleanupState(n.id);
      }));
    }
    setupControls(t, e, n, i) {
      const r = e.toString();
      let s = this._groupStates.get(t);
      return s ? (s.pendingDisposalTimer !== void 0 && (clearTimeout(s.pendingDisposalTimer), s.pendingDisposalTimer = void 0), s.refCount++, s.currentUri !== r && (s.renderDispose.dispose(), s.renderDispose = mC(() => $Db({
        uri: e,
        input: i
      }), s.container, this._instantiationService), s.currentUri = r), s.currentInput = i, this._attachToMountTarget(s, n)) : (s = this._createState(e, n, i), this._groupStates.set(t, s)), On(() => {
        const o = this._groupStates.get(t);
        o && (o.refCount--, o.refCount <= 0 && this._scheduleCleanup(t));
      });
    }
    forceCleanup(t) {
      this._forceCleanupState(t);
    }
    _createState(t, e, n) {
      const i = document.createElement("div");
      i.setAttribute("data-plan-breadcrumb-controls", "true");
      const r = this._ensureRowContainer(e, i),
        s = mC(() => $Db({
          uri: t,
          input: n
        }), i, this._instantiationService);
      return r && this._scrollBreadcrumbsToEnd(r), {
        container: i,
        rowContainer: r,
        renderDispose: s,
        currentUri: t.toString(),
        currentInput: n,
        pendingDisposalTimer: void 0,
        refCount: 1
      };
    }
    _ensureRowContainer(t, e) {
      const n = t.querySelector(".breadcrumbs-control");
      let i = t.querySelector(".breadcrumbs-row");
      return i ? n && n.parentElement !== i && i.appendChild(n) : (i = document.createElement("div"), i.className = "breadcrumbs-row", n && n.parentElement ? (n.parentElement.insertBefore(i, n), i.appendChild(n)) : t.appendChild(i)), e.parentElement !== i && i.appendChild(e), i;
    }
    _attachToMountTarget(t, e) {
      t.rowContainer = this._ensureRowContainer(e, t.container), t.rowContainer && this._scrollBreadcrumbsToEnd(t.rowContainer);
    }
    _scrollBreadcrumbsToEnd(t) {
      try {
        const e = t.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
        if (e) {
          const n = e.ownerDocument.defaultView;
          n && n.requestAnimationFrame(() => {
            n.requestAnimationFrame(() => {
              e.scrollLeft = e.scrollWidth;
            });
          });
        }
      } catch {}
    }
    _scheduleCleanup(t) {
      const e = this._groupStates.get(t);
      e && (e.pendingDisposalTimer !== void 0 && clearTimeout(e.pendingDisposalTimer), e.pendingDisposalTimer = setTimeout(() => {
        const n = this._groupStates.get(t);
        n && n.refCount <= 0 && this._forceCleanupState(t);
      }, BYi.DISPOSAL_DELAY_MS));
    }
    _forceCleanupState(t) {
      const e = this._groupStates.get(t);
      e && (e.pendingDisposalTimer !== void 0 && (clearTimeout(e.pendingDisposalTimer), e.pendingDisposalTimer = void 0), e.renderDispose.dispose(), e.container.parentElement && e.container.remove(), this._groupStates.delete(t));
    }
    dispose() {
      for (const t of this._groupStates.keys()) this._forceCleanupState(t);
      super.dispose();
    }
  };
BYi.DISPOSAL_DELAY_MS = 150, BYi = Ae([F(0, _n), F(1, wa)], BYi), Cn(HDb, BYi, 1), E(), qn(), Ve(), sh(), BB(), Nd(), sMi(), sa();
var UYi = class extends at {
  constructor(t, e, n) {
    super(), this._editorGroupsService = t, this._breadcrumbManager = n, this._groupStates = new Map(), this._groupListeners = this._register(new ua()), this._userPlansDir = fbe(e.userHome({
      preferLocal: !0
    })), this._register(this._editorGroupsService.onDidAddGroup(i => {
      this._registerGroup(i);
    })), this._register(this._editorGroupsService.onDidRemoveGroup(i => {
      this._cleanupGroup(i.id);
    }));
    for (const i of this._editorGroupsService.groups) this._registerGroup(i);
  }
  _registerGroup(t) {
    const e = new Pt();
    e.add(t.onDidActiveEditorChange(() => {
      this._onGroupEditorChanged(t.id);
    })), this._groupListeners.set(t.id, e), this._onGroupEditorChanged(t.id);
  }
  _onGroupEditorChanged(t) {
    const e = this._editorGroupsService.getGroup(t);
    if (!e) return;
    const n = e.activeEditor,
      i = n?.resource;
    if (!i || !hX(i, this._userPlansDir)) {
      this._cleanupGroupState(t);
      return;
    }
    const r = n instanceof N$ ? n : void 0,
      s = e.element;
    if (!s || !this._findMountTarget(s)) return;
    let a = this._groupStates.get(t);
    a || (a = {
      managerDispose: void 0,
      observerStore: void 0,
      titleEl: void 0,
      currentUri: void 0
    }, this._groupStates.set(t, a)), this._setupObserver(t, i, r, s), this._updateControls(t, i, r, s);
  }
  _findMountTarget(t) {
    const e = t.querySelector(".title"),
      n = t.querySelector(".label-container"),
      i = t.querySelector(".breadcrumbs-below-tabs"),
      r = e?.classList.contains("breadcrumbs") ?? !1,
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
  _setupObserver(t, e, n, i) {
    const r = this._groupStates.get(t);
    if (!r) return;
    r.observerStore?.dispose();
    const s = new Pt();
    r.observerStore = s;
    const o = i.querySelector(".title"),
      a = i.querySelector(".breadcrumbs-below-tabs");
    r.titleEl = o ?? void 0;
    const l = () => this._updateControls(t, e, n, i);
    o && s.add(aoe.observe(o, s, {
      attributes: !0,
      attributeFilter: ["class"]
    })(l)), a && s.add(aoe.observe(a, s, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["class"]
    })(l));
  }
  _updateControls(t, e, n, i) {
    const r = this._groupStates.get(t);
    if (!r) return;
    const s = this._findMountTarget(i),
      o = r.currentUri !== e.toString();
    s ? (r.titleEl?.classList.contains("breadcrumbs") && !r.titleEl.classList.contains("has-plan-controls") && r.titleEl.classList.add("has-plan-controls"), (!r.managerDispose || o) && (r.managerDispose?.dispose(), r.managerDispose = this._breadcrumbManager.setupControls(t, e, s.target, n), r.currentUri = e.toString())) : (r.titleEl?.classList.contains("has-plan-controls") && r.titleEl.classList.remove("has-plan-controls"), r.managerDispose?.dispose(), r.managerDispose = void 0);
  }
  _cleanupGroupState(t) {
    const e = this._groupStates.get(t);
    e && (e.managerDispose?.dispose(), e.managerDispose = void 0, e.observerStore?.dispose(), e.observerStore = void 0, e.currentUri = void 0, e.titleEl?.classList.contains("has-plan-controls") && e.titleEl.classList.remove("has-plan-controls"), this._groupStates.delete(t));
  }
  _cleanupGroup(t) {
    this._cleanupGroupState(t), this._groupListeners.deleteAndDispose(t);
  }
  dispose() {
    for (const t of this._groupStates.keys()) this._cleanupGroupState(t);
    super.dispose();
  }
};
UYi.ID = "markdownPlanEditor.breadcrumbContribution", UYi = Ae([F(0, wa), F(1, yd), F(2, HDb)], UYi), Wo(UYi.ID, UYi, Ho.AfterRestored), aMi(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(Dme, Dme.ID, "Markdown Plan Editor"), [new qp(N$)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(N$.TypeID, cVf);
var jYi = class extends at {
  constructor(t, e, n) {
    super();
    const i = fbe(n.userHome({
        preferLocal: !0
      })),
      r = e.createInstance(VKc);
    this._register(r);
    const s = ({
        resource: l,
        options: c
      }) => ({
        editor: e.createInstance(N$, l),
        options: c
      }),
      o = {
        singlePerResource: !0,
        canSupportResource: l => hX(l, i)
      },
      a = {
        id: N$.EditorID,
        label: "Markdown Plan Editor",
        priority: nw.exclusive
      };
    this._register(t.registerEditor("file:/**/*.plan.md", a, o, {
      createEditorInput: s
    })), this._register(t.registerEditor("vscode-userdata:/**/*.plan.md", a, o, {
      createEditorInput: s
    })), this._register(t.registerEditor("**/.cursor/plans/**/*.plan.md", a, o, {
      createEditorInput: s
    }));
  }
};
jYi.ID = "markdownPlanEditor.resolverContribution", jYi = Ae([F(0, NF), F(1, _n), F(2, yd)], jYi), Wo(jYi.ID, jYi, Ho.BlockRestore), m1w(), E(), To(), Q4(), rMn(), E(), RXt(), jl(), rMn(), er(), kt(), cd(), Nd(), sPv(), Vi(), E(), ss(), Oa(), Vi(), $o(), rMn(), E(), Ve(), Vi(), fs(), kt(), er(), jl(), mT(), RXt(), cd(), Nd(), $o(), Qlt(), ovs(), E(), fs(), Ep(), aPv(), Qlt(), P3n();
import { useCallback as KKc, useEffect as WDb, useState as nvI } from "./react-runtime/react/esm-index-production.js";
import { jsx as ivI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function rvI({
  input: t,
  fileService: e,
  initialViewState: n,
  modelService: i,
  onReloadReady: r,
  onViewStateChange: s,
  onViewSource: o
}) {
  const [a, l] = nvI(void 0),
    c = KKc(async () => {
      const h = i.getModel(t.resource);
      return h ? h.getValue() : (await e.readFile(t.resource)).value.toString();
    }, [e, t.resource, i]);
  WDb(() => {
    let h = !1;
    return (async () => {
      try {
        const p = await c();
        h || l(p);
      } catch {
        h || l("");
      }
    })(), () => {
      h = !0;
    };
  }, [c]);
  const u = KKc(async () => {
    try {
      l(await c());
    } catch {
      l("");
    }
  }, [c]);
  WDb(() => {
    r(u);
  }, [r, u]);
  const d = KKc(h => {
    s({
      transform: h
    });
  }, [s]);
  return a === void 0 ? null : ivI(oPv, {
    content: a,
    initialTransform: n?.transform,
    onTransformChange: d,
    onViewSource: o
  });
}
var svI = (t, e, n, i) => {
    const r = [];
    let s = i;
    const o = e.invokeFunction(p => p.get(Vr)),
      a = e.invokeFunction(p => p.get(ld)),
      l = e.invokeFunction(p => p.get(Xlt));
    return {
      ...R3n(rvI, {
        input: n,
        fileService: o,
        initialViewState: i,
        modelService: a,
        onReloadReady: p => {
          r.length = 0, r.push(p);
        },
        onViewStateChange: p => {
          s = p;
        },
        onViewSource: () => {
          l.switchEditorMode(n.resource, D2.RAW);
        }
      }, t),
      focus: () => {
        t.focus();
      },
      reload: async () => {
        for (const p of r) await p();
      },
      getViewState: () => s
    };
  },
  lmt = class extends AVe {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(lmt.ID, t, lmt.VIEW_STATE_PREFERENCE_KEY, i, n, c, e, a, l), this.contextKeyService = r, this.fileService = s, this.markdownEditorModeService = o, this.fileWatcher = this._register(new ei()), this.globalMarkdownEditorActiveContextKey = eNt.bindTo(this.contextKeyService);
    }
    get scopedContextKeyService() {
      return this._scopedContextKeyService;
    }
    computeEditorViewState(t) {
      return this.mermaidRendering?.getViewState?.();
    }
    tracksEditorViewState(t) {
      return t instanceof yVe;
    }
    tracksDisposedEditorViewState() {
      return !0;
    }
    toEditorViewStateResource(t) {
      return t.resource;
    }
    createEditor(t) {
      this._scopedContextKeyService = this._register(this.contextKeyService.createScoped(t)), this.mermaidEditorActiveContextKey = eNt.bindTo(this._scopedContextKeyService);
    }
    async setInput(t, e, n, i) {
      const r = this.loadEditorViewState(t, n);
      if (await super.setInput(t, e, n, i), this.markdownEditorModeService.getMode(t.resource) === D2.RAW) {
        await this.editorService.replaceEditors([{
          editor: t,
          forceReplaceDirty: !0,
          replacement: {
            resource: t.resource,
            options: {
              ...e,
              override: lT.id
            }
          }
        }], this.group);
        return;
      }
      this.mermaidRendering?.dispose();
      const o = this.getContainer();
      o && (o.tabIndex = 0, o.setAttribute("role", "document"), o.style.outline = "none", this.mermaidRendering = svI(o, this.instantiationService, t, r), this.setupFileWatcher(t.resource), this.mermaidEditorActiveContextKey?.set(!0), this.globalMarkdownEditorActiveContextKey?.set(!0));
    }
    clearInput() {
      super.clearInput(), this.mermaidRendering?.dispose(), this.mermaidRendering = void 0, this.fileWatcher.clear(), this.mermaidEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1);
    }
    setupFileWatcher(t) {
      this.fileWatcher.value = this.fileService.onDidFilesChange(async e => {
        e.contains(t) && (await this.mermaidRendering?.reload?.());
      });
    }
    layout(t) {}
    focus() {
      super.focus(), this.getContainer()?.focus();
    }
    setEditorVisible(t) {
      super.setEditorVisible(t), this.mermaidEditorActiveContextKey?.set(t), this.globalMarkdownEditorActiveContextKey?.set(t);
    }
    dispose() {
      this.mermaidRendering?.dispose(), this.mermaidRendering = void 0, this.fileWatcher.clear(), this.mermaidEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1), super.dispose();
    }
  };
lmt.ID = "mermaidEditor", lmt.VIEW_STATE_PREFERENCE_KEY = "mermaidEditorViewState", lmt = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, Dr), F(5, Vr), F(6, Xlt), F(7, mr), F(8, wa), F(9, ew)], lmt), ovs(), Lt(), ug(), Qlt();
var eNt = new pn("markdownEditorActive", !1),
  ovI = "markdownEditor.toggleMode",
  YKc = "markdownEditor.editMarkdown";
function GDb(t) {
  const e = t.activeEditorPane;
  if (e instanceof cmt) {
    const n = e.input;
    if (n instanceof OG) return n.resource;
  }
  if (e instanceof lmt) {
    const n = e.input;
    if (n instanceof yVe) return n.resource;
  }
}
function avI() {
  Ht(class extends ln {
    constructor() {
      super({
        id: ovI,
        title: xt(7558, "Toggle Editor Mode"),
        category: xt(7559, "Markdown Editor"),
        precondition: ft.has(eNt.key),
        keybinding: {
          weight: 600,
          primary: dt.CtrlCmd | dt.Shift | Xe.KeyV
        },
        f1: !0
      });
    }
    async run(e) {
      const n = e.get(mr),
        i = e.get(Xlt),
        r = GDb(n);
      if (r) {
        const o = i.getMode(r) === D2.RICH ? D2.RAW : D2.RICH;
        await i.switchEditorMode(r, o);
      }
    }
  }), Ht(class extends ln {
    constructor() {
      super({
        id: YKc,
        title: xt(7560, "Edit Markdown"),
        category: xt(7561, "Markdown Editor"),
        precondition: ft.has(eNt.key),
        f1: !0
      });
    }
    async run(e) {
      const n = e.get(mr),
        i = e.get(Xlt),
        r = GDb(n);
      r && (await i.switchEditorMode(r, D2.RAW));
    }
  }), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: YKc,
      title: D(7556, null)
    },
    group: "2_edit",
    order: 10,
    when: ft.and(eNt, Ih.Extension.isEqualTo(".md"))
  }), Gi.appendMenuItem(Nt.EditorTitleContext, {
    command: {
      id: YKc,
      title: D(7557, null)
    },
    group: "2_edit",
    order: 11,
    when: ft.and(eNt, ft.or(Ih.Extension.isEqualTo(".mmd"), Ih.Extension.isEqualTo(".mermaid")))
  });
}
fs(), Qlt(), $o(), mT(), Ve();
var cmt = class extends AVe {
  constructor(t, e, n, i, r, s, o, a, l, c) {
    super(cmt.ID, t, cmt.VIEW_STATE_PREFERENCE_KEY, i, n, c, e, a, l), this.contextKeyService = r, this.fileService = s, this.markdownEditorModeService = o, this.fileWatcher = this._register(new ei()), this.globalMarkdownEditorActiveContextKey = eNt.bindTo(this.contextKeyService);
  }
  get scopedContextKeyService() {
    return this._scopedContextKeyService;
  }
  computeEditorViewState(t) {
    if (!this.markdownRendering) return;
    const e = this.markdownRendering.getViewState?.();
    if (e) return e;
  }
  tracksEditorViewState(t) {
    return t instanceof OG;
  }
  tracksDisposedEditorViewState() {
    return !0;
  }
  toEditorViewStateResource(t) {
    return t.resource;
  }
  createEditor(t) {
    this._scopedContextKeyService = this._register(this.contextKeyService.createScoped(t)), this.markdownEditorActiveContextKey = eNt.bindTo(this._scopedContextKeyService);
  }
  async setInput(t, e, n, i) {
    const r = this.loadEditorViewState(t, n);
    if (await super.setInput(t, e, n, i), this.markdownEditorModeService.getMode(t.resource) === D2.RAW) {
      await this.editorService.replaceEditors([{
        editor: t,
        forceReplaceDirty: !0,
        replacement: {
          resource: t.resource,
          options: {
            ...e,
            override: lT.id
          }
        }
      }], this.group);
      return;
    }
    this.markdownRendering && this.markdownRendering.dispose();
    const o = this.getContainer();
    o && (o.tabIndex = 0, o.setAttribute("role", "document"), o.style.outline = "none", this.markdownRendering = mnc(o, this.instantiationService, t), this.setupFileWatcher(t.resource), this.markdownEditorActiveContextKey?.set(!0), this.globalMarkdownEditorActiveContextKey?.set(!0), r && this.markdownRendering.setViewState && this.markdownRendering.setViewState(r));
  }
  clearInput() {
    super.clearInput(), this.markdownRendering?.dispose(), this.markdownRendering = void 0, this.cleanupFileWatcher(), this.markdownEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1);
  }
  setupFileWatcher(t) {
    this.cleanupFileWatcher(), this.fileWatcher.value = this.fileService.onDidFilesChange(async e => {
      e.contains(t) && this.markdownRendering?.reload && (await this.markdownRendering.reload());
    });
  }
  cleanupFileWatcher() {
    this.fileWatcher.clear();
  }
  layout(t) {}
  focus() {
    super.focus();
    const t = this.getContainer();
    t && t.focus();
  }
  setEditorVisible(t) {
    super.setEditorVisible(t), this.markdownEditorActiveContextKey?.set(t), this.globalMarkdownEditorActiveContextKey?.set(t);
  }
  dispose() {
    this.markdownRendering?.dispose(), this.markdownRendering = void 0, this.cleanupFileWatcher(), this.markdownEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1), super.dispose();
  }
};
cmt.ID = "markdownEditor", cmt.VIEW_STATE_PREFERENCE_KEY = "markdownEditorViewState", cmt = Ae([F(1, Ul), F(2, yi), F(3, _n), F(4, Dr), F(5, Vr), F(6, Xlt), F(7, mr), F(8, wa), F(9, ew)], cmt), ovs(), US(), cd(), LF(), kt(), Ve(), sa(), sh(), wr(), sXt(), rMi(), Qlt(), E(), Ve(), kt(), Nd(), nx(), E(), ut(), ut(), ut(), ut(), _i(), Vo(), Qlt(), sXt();
var lvI = Ct('<div class="breadcrumbs-extra-actions markdown-breadcrumb-controls"><div class=markdown-mode-tabs><button>Preview</button><button>');
function qDb(t) {
  const e = as();
  let n;
  const i = l => e.markdownEditorModeService.getMode(l, {
      defaultWhenUnset: lVf(l)
    }),
    [r, s] = Yt(D2.RICH),
    o = () => t.uri && rXt(t.uri) ? "Source" : "Markdown",
    a = async l => {
      s(l), t.uri && (await e.markdownEditorModeService.switchEditorMode(t.uri, l));
    };
  return jn(() => {
    n = t.uri, s(n ? i(n) : D2.RICH);
  }), tu(() => {
    const l = e.markdownEditorModeService.onDidModeChange(c => {
      n && c.uri.toString() === n.toString() && s(c.mode);
    });
    Zn(() => {
      l.dispose();
    });
  }), (() => {
    var l = lvI(),
      c = l.firstChild,
      u = c.firstChild,
      d = u.nextSibling;
    return u.addEventListener("click", () => void a(D2.RICH)), d.addEventListener("click", () => void a(D2.RAW)), je(d, o), Wn(h => {
      var p = `markdown-mode-tab ${r() === D2.RICH ? "active" : ""}`,
        f = `markdown-mode-tab ${r() === D2.RAW ? "active" : ""}`;
      return p !== h.e && Lr(u, h.e = p), f !== h.t && Lr(d, h.t = f), h;
    }, {
      e: void 0,
      t: void 0
    }), l;
  })();
}
Un();