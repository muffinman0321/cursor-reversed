var uMS = Et("<div data-cloud-page-older-shell-wheel>");
function dMS(e) {
  const t = lMS(e);
  return _e(knS, {
    get autoRunConfig() {
      return t.autoRunConfig;
    },
    get messageContext() {
      return t.messageContext;
    },
    get children() {
      var n = uMS(),
        i = t.assignScrollableContainer;
      return typeof i == "function" ? ou(i, n) : t.assignScrollableContainer = n, MA(n, "keydown", t.handleKeyDown), Fe(n, _e(bnS, {
        get session() {
          return t.session;
        },
        get portalRoot() {
          return t.vsContext.portalElement;
        },
        style: {
          position: "absolute",
          inset: "0px",
          height: "100%",
          width: "100%"
        }
      })), Dn(r => {
        var s = `composer-messages-container${t.currentComposer().createdFromBackgroundAgent?.bcId ? " cloud-no-entry-animations" : ""}`,
          o = t.reactTranscriptRows.planePresentationInputs().useProjectWorkGrouping ? "" : void 0,
          a = {
            ...(e.textMessageInset !== void 0 ? {
              "--conversation-text-inset": `${e.textMessageInset}px`
            } : {}),
            ...(e.blockMessageInset !== void 0 ? {
              "--conversation-block-inset": `${e.blockMessageInset}px`
            } : {}),
            "flex-grow": 1,
            "min-height": "0px",
            height: "100%",
            position: "relative",
            outline: "none"
          };
        return s !== r.e && Ki(n, r.e = s), o !== r.t && Bs(n, "data-project-send-message-layout", r.t = o), r.a = Oa(n, a, r.a), r;
      }, {
        e: void 0,
        t: void 0,
        a: void 0
      }), n;
    }
  });
}
I();
function hMS() {
  const e = new Map();
  return {
    forIdentity: t => ({
      get: () => e.get(t),
      set: n => {
        e.set(t, n);
      }
    })
  };
}
function Cpm(e) {
  const t = [];
  if (e === void 0) return t;
  for (let n = 0, i = e.length; n < i; n++) t.push(e[n]);
  return t;
}
function pMS(e, t, n, i, r) {
  const s = e?.composerDataHandle;
  return !s?.composerId || t === s.composerId ? !0 : i(t) || r(t) || n === s.composerId;
}
function mMS(e) {
  const t = gk(uat),
    {
      composerDataHandle: n,
      currentComposer: i
    } = $Ie(() => e.composerDataHandle()),
    r = PY(() => Cpm(t()?.composerDataHandle.data.subComposerIds), (l, u) => u.includes(l)),
    s = PY(() => Cpm(t()?.composerDataHandle.data.subagentComposerIds), (l, u) => u.includes(l)),
    o = hMS(),
    a = () => e.scrollRestoreStore ?? o,
    c = He(l => {
      const u = i(),
        h = n();
      let p;
      switch (e.identityScope) {
        case "ambient-agent":
          {
            const g = t();
            if (!pMS(g, u.composerId, u.subagentInfo?.parentComposerId, r, s)) return l;
            const f = e.stableConversationId ?? g?.stableId ?? u.composerId,
              v = g?.composerDataHandle.composerId;
            p = v === void 0 || u.composerId === v ? f : JSON.stringify(["ambient-child", f, u.composerId]);
            break;
          }
        case "handle":
          p = h.composerId;
          break;
      }
      return l?.composerDataHandle === h && l.concreteComposerId === u.composerId && l.identityKey === p ? l : {
        composerDataHandle: h,
        concreteComposerId: u.composerId,
        identityKey: p
      };
    });
  return _e(Dt, {
    get when() {
      return c();
    },
    keyed: !0,
    children: l => _e(dMS, Fk(e, {
      composerDataHandle: () => l.composerDataHandle,
      virtualizationIdentity: () => l,
      get scrollRestore() {
        return a().forIdentity(l.identityKey);
      }
    }))
  });
}
qm(), uu(), Si(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Jt(), Si(), Ar(), Yy(), I(), Ve(), ti(), Jt(), Kft(), we(), pN(), Tg(), Rp(), ho(), Yy(), oNe(), I(), ti(), Rp(), qjt();
function gMS(e) {
  const t = () => {
      const r = e.backgroundComposerData();
      return !!(r && (r.status === yo.CREATING || !r.status || !r.isLoaded));
    },
    n = Wim({
      bcId: () => e.bcId?.() ?? e.backgroundComposerData()?.bcId,
      enabled: t
    });
  return He(() => {
    const r = e.backgroundComposerData();
    if (r) {
      if (t()) {
        const s = n()?.currentSetupPhase;
        return s ? Nmo(s) : "Setting up environment";
      }
      switch (r.status) {
        case yo.RUNNING:
          return "Running";
        case yo.ERROR:
      }
      if (r.status === yo.FINISHED) return "Finished";
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), bL(), iIt();
var Tpm = Et("<span class=highlight>"),
  Lha = Et("<span>"),
  fMS = Et('<div class="agent-tab-dot-indicator unread">'),
  vMS = Et("<span><span class=agent-tab-name-text>"),
  Epm = Et('<span title="Git Branch">'),
  _MS = Et('<span title="Background Agent">'),
  bMS = Et('<span title="Agent in Worktree">'),
  yMS = Et("<span class=agent-tab-timestamp>"),
  SMS = Et("<span class=agent-tab-timestamp-right>"),
  kMS = Et("<span><span> "),
  wMS = Et("<div class=agent-tab-row-secondary>"),
  CMS = Et("<div>"),
  TMS = Et("<div><div><div class=agent-tab-row-main>"),
  EMS = Et("<input type=text class=agent-tab-rename-input>"),
  IMS = Et("<div class=agent-tab-actions>"),
  xMS = Et("<span class=truncate>");
function AMS(e) {
  const [t, n] = $t(!1),
    [i, r] = $t(!1),
    [s, o] = $t(""),
    a = He(() => e.isCompact || e.isBranchView || !1);
  let c, l;
  const u = (O, F) => {
      if (!F || F.length === 0) return [{
        text: O,
        isHighlight: !1
      }];
      const H = [];
      let B = 0;
      const G = [...F].sort((j, q) => j.start - q.start);
      for (const j of G) j.start > B && H.push({
        text: O.substring(B, j.start),
        isHighlight: !1
      }), H.push({
        text: O.substring(j.start, j.end),
        isHighlight: !0
      }), B = j.end;
      return B < O.length && H.push({
        text: O.substring(B),
        isHighlight: !1
      }), H;
    },
    h = He(() => {
      const O = e.name,
        F = u(O, e.searchNameMatches);
      return _e(Nm, {
        each: F,
        children: H => _e(Dt, {
          get when() {
            return H.isHighlight;
          },
          get fallback() {
            return H.text;
          },
          get children() {
            var B = Tpm();
            return Fe(B, () => H.text), B;
          }
        })
      });
    }),
    p = () => e.isRenaming ?? i(),
    g = () => e.renameValue ?? s(),
    f = O => {
      const H = Date.now() - O,
        B = Math.floor(H / 1e3);
      if (B < 60) return "Now";
      const G = Math.floor(B / 60);
      if (G < 60) return `${G}m`;
      const j = Math.floor(G / 60);
      return j < 24 ? `${j}h` : `${Math.floor(j / 24)}d`;
    },
    v = () => e.timestamp ? f(e.timestamp) : "",
    b = () => (e.addedLines ?? 0) > 0 || (e.removedLines ?? 0) > 0 || (e.filesChangedCount ?? 0) > 0,
    y = () => {
      if (!e.lastUserPromptTimestamp || !e.finishedAt) return;
      const F = (e.finishedAt - e.lastUserPromptTimestamp) / 1e3;
      if (F < 0 || F > 3600) return;
      if (F < 60) {
        const G = parseFloat(F.toFixed(1));
        return G === 0 ? void 0 : `Finished in ${G}s`;
      }
      const H = F / 60,
        B = parseFloat(H.toFixed(1));
      if (B !== 0) return `Finished in ${B}m`;
    },
    w = () => {
      if (e.modelsTotal && e.modelsTotal > 1) return e.isGenerating && e.modelsCompleted !== void 0 ? `${e.modelsCompleted} of ${e.modelsTotal} agents completed` : `${e.modelsTotal} agents`;
      if (e.isGenerating) return e.currentAction ? e.currentAction : e.subtitle ? e.subtitle : "Generating...";
      if (b()) return "files-with-diff";
      if (e.isDraft) return e.subtitle;
      const O = y();
      return O || (e.emptyState ?? "No Files");
    },
    E = He(() => {
      const O = w();
      if (!O || O === "files-with-diff") return null;
      const F = u(O, e.searchSubtitleMatches);
      return _e(Nm, {
        each: F,
        children: H => _e(Dt, {
          get when() {
            return H.isHighlight;
          },
          get fallback() {
            return H.text;
          },
          get children() {
            var B = Tpm();
            return Fe(B, () => H.text), B;
          }
        })
      });
    });
  sn(() => {
    e.isRenaming !== void 0 && r(e.isRenaming);
  }), sn(() => {
    e.renameValue !== void 0 && o(e.renameValue);
  }), sn(() => {
    p() || o(e.name);
  }), sn(() => {
    p() && c && requestAnimationFrame(() => {
      c?.focus(), c?.select();
    });
  });
  const x = O => {
      o(O), e.onRenameValueChange?.(O);
    },
    A = () => {
      r(!0), o(e.name), e.onStartRename?.();
    },
    M = () => {
      r(!1), e.onFinishRename?.();
    },
    D = () => {
      r(!1), e.onCancelRename?.();
    },
    L = O => {
      O.key === "Enter" ? (O.preventDefault(), M()) : O.key === "Escape" && (O.preventDefault(), D());
    };
  return (() => {
    var O = TMS(),
      F = O.firstChild,
      H = F.firstChild;
    return O.addEventListener("mouseleave", B => {
      n(!1), e.onMouseLeave?.(B);
    }), O.addEventListener("mouseenter", B => {
      n(!0), e.onMouseEnter?.(B);
    }), O.addEventListener("auxclick", B => {
      B.button === 1 && !p() && (B.preventDefault(), B.stopPropagation(), e.onAuxClick?.(B));
    }), O.addEventListener("contextmenu", B => {
      p() || (B.preventDefault(), B.stopPropagation(), e.onContextMenu?.(B));
    }), O.addEventListener("dblclick", B => {
      !p() && !e.isBranchView && (B.preventDefault(), B.stopPropagation(), A());
    }), O.addEventListener("click", B => {
      p() || e.onClick?.(B);
    }), ou(B => {
      e.dragRef && e.dragRef(B);
    }, O), Fe(H, _e(Dt, {
      get when() {
        return !p();
      },
      get fallback() {
        return (() => {
          var B = EMS();
          B.addEventListener("mousedown", j => j.stopPropagation()), B.addEventListener("click", j => j.stopPropagation()), B.addEventListener("blur", M), B.addEventListener("keydown", L), B.addEventListener("input", j => x(j.currentTarget.value));
          var G = c;
          return typeof G == "function" ? ou(G, B) : c = B, Dn(() => B.value = g()), B;
        })();
      },
      get children() {
        var B = vMS(),
          G = B.firstChild;
        Fe(B, _e(Dt, {
          get when() {
            return e.isBranchView;
          },
          get children() {
            var q = Lha();
            return q.addEventListener("click", z => {
              z.stopPropagation(), z.preventDefault(), e.onToggleExpanded?.();
            }), q.style.setProperty("color", "color-mix(in srgb, var(--cursor-text-primary) 40%, var(--vscode-panelTitle-activeForeground))"), q.style.setProperty("opacity", "0.7"), q.style.setProperty("font-size", "12px"), q.style.setProperty("line-height", "18px"), q.style.setProperty("display", "flex"), q.style.setProperty("justify-content", "center"), q.style.setProperty("align-items", "center"), q.style.setProperty("transform-origin", "50% 50%"), q.style.setProperty("transition", "transform 0.15s ease-in-out"), q.style.setProperty("flex-shrink", "0"), q.style.setProperty("margin", "0px 2px 0px -3px"), q.style.setProperty("cursor", "pointer"), Dn(z => {
              var Y = Ft.asClassName(Oe.chevronRight),
                Z = e.isExpanded?.() ? "rotate(90deg)" : "rotate(0deg)";
              return Y !== z.e && Ki(q, z.e = Y), Z !== z.t && ((z.t = Z) != null ? q.style.setProperty("transform", Z) : q.style.removeProperty("transform")), z;
            }, {
              e: void 0,
              t: void 0
            }), q;
          }
        }), G);
        var j = l;
        return typeof j == "function" ? ou(j, G) : l = G, Fe(G, h), Fe(B, _e(Dt, {
          get when() {
            return e.isUnread;
          },
          get children() {
            return fMS();
          }
        }), null), Fe(B, _e(Dt, {
          get when() {
            return e.showSubcomposerIcon;
          },
          get children() {
            var q = Lha();
            return Dn(z => {
              var Y = `${Ft.asClassName(Oe.layers)} agent-tab-subcomposer`,
                Z = e.showSubcomposerIcon;
              return Y !== z.e && Ki(q, z.e = Y), Z !== z.t && Bs(q, "title", z.t = Z), z;
            }, {
              e: void 0,
              t: void 0
            }), q;
          }
        }), null), Dn(() => Ki(B, `agent-tab-name ${e.isArchived ? "archived" : ""} ${t() && a() && !p() ? "agent-tab-name-small-hover" : ""}`)), B;
      }
    }), null), Fe(H, _e(Dt, {
      get when() {
        return !p();
      },
      get children() {
        return _e(Dt, {
          get when() {
            return !t();
          },
          get fallback() {
            return (() => {
              var B = IMS();
              return Fe(B, _e(Dt, {
                get when() {
                  return e.isBranchView;
                },
                get children() {
                  var G = Epm();
                  return Dn(() => Ki(G, `${Ft.asClassName(Oe.gitBranch)} agent-tab-plan`)), G;
                }
              }), null), Fe(B, _e(Dt, {
                get when() {
                  return e.onMoreActions;
                },
                get children() {
                  return _e(bv, {
                    class: "agent-tab-action-button",
                    get codicon() {
                      return Oe.ellipsisTwo;
                    },
                    iconClass: "!text-[14px]",
                    hintText: "More actions",
                    onClick: G => {
                      G.stopPropagation(), G.preventDefault(), e.onMoreActions?.(G);
                    }
                  });
                }
              }), null), Fe(B, _e(Dt, {
                get when() {
                  return e.isDraft && e.onDelete;
                },
                get children() {
                  return _e(bv, {
                    class: "agent-tab-action-button",
                    get codicon() {
                      return Oe.trash;
                    },
                    iconClass: "!text-[13px]",
                    hintText: "Delete",
                    onClick: G => {
                      G.stopPropagation(), G.preventDefault(), e.onDelete?.(G);
                    }
                  });
                }
              }), null), Fe(B, _e(Dt, {
                get when() {
                  return !e.isDraft;
                },
                get children() {
                  return _e(Dt, {
                    get when() {
                      return e.isArchived;
                    },
                    get fallback() {
                      return _e(Dt, {
                        get when() {
                          return e.onArchive;
                        },
                        get children() {
                          return _e(bv, {
                            class: "agent-tab-action-button",
                            get codicon() {
                              return Oe.archive;
                            },
                            iconClass: "!text-[13px]",
                            hintText: "Archive",
                            onClick: G => {
                              G.stopPropagation(), G.preventDefault(), e.onArchive?.(G);
                            }
                          });
                        }
                      });
                    },
                    get children() {
                      return _e(Dt, {
                        get when() {
                          return e.onRestore;
                        },
                        get children() {
                          return _e(bv, {
                            class: "agent-tab-action-button",
                            get codicon() {
                              return Oe.refresh;
                            },
                            iconClass: "!text-[13px]",
                            hintText: "Restore",
                            onClick: G => {
                              G.stopPropagation(), G.preventDefault(), e.onRestore?.(G);
                            }
                          });
                        }
                      });
                    }
                  });
                }
              }), null), B;
            })();
          },
          get children() {
            var B = SMS();
            return Fe(B, _e(Dt, {
              get when() {
                return e.isBranchView;
              },
              get children() {
                var G = Epm();
                return Dn(() => Ki(G, `${Ft.asClassName(Oe.gitBranch)} agent-tab-plan`)), G;
              }
            }), null), Fe(B, _e(Dt, {
              get when() {
                return e.showCloudIcon;
              },
              get children() {
                var G = _MS();
                return Dn(() => Ki(G, `${Ft.asClassName(Oe.cloudTwo)} agent-tab-cloud`)), G;
              }
            }), null), Fe(B, _e(Dt, {
              get when() {
                return e.showWorktreeIcon;
              },
              get children() {
                var G = bMS();
                return Dn(() => Ki(G, `${Ft.asClassName(Oe.gitBranch)} agent-tab-worktree`)), G;
              }
            }), null), Fe(B, _e(Dt, {
              get when() {
                return e.showPlanIcon;
              },
              get children() {
                var G = Lha();
                return Dn(j => {
                  var q = `${Ft.asClassName(Oe.todos)} agent-tab-plan`,
                    z = e.showPlanIcon;
                  return q !== j.e && Ki(G, j.e = q), z !== j.t && Bs(G, "title", j.t = z), j;
                }, {
                  e: void 0,
                  t: void 0
                }), G;
              }
            }), null), Fe(B, _e(Dt, {
              get when() {
                return v() && e.isGenerating !== !0;
              },
              get children() {
                var G = yMS();
                return Fe(G, v), G;
              }
            }), null), B;
          }
        });
      }
    }), null), Fe(F, _e(Dt, {
      get when() {
        return !a();
      },
      get children() {
        var B = wMS();
        return Fe(B, _e(Dt, {
          get when() {
            return e.isGenerating;
          },
          get children() {
            return _e(Sst, {
              spinSpeed: "very-fast",
              size: 14,
              style: {
                "flex-shrink": "0"
              }
            });
          }
        }), null), Fe(B, _e(Dt, {
          get when() {
            return w() === "files-with-diff";
          },
          get fallback() {
            return _e(Dt, {
              get when() {
                return w();
              },
              get children() {
                var G = xMS();
                return Fe(G, E), G;
              }
            });
          },
          get children() {
            var G = kMS(),
              j = G.firstChild,
              q = j.firstChild;
            return G.style.setProperty("display", "flex"), G.style.setProperty("align-items", "center"), G.style.setProperty("gap", "4px"), Fe(j, () => e.filesChangedCount ?? 0, q), Fe(j, () => (e.filesChangedCount ?? 0) === 1 ? "File" : "Files", null), Fe(G, _e(loa, {
              get added() {
                return e.addedLines ?? 0;
              },
              get removed() {
                return e.removedLines ?? 0;
              },
              lints: 0,
              get variant() {
                return e.diffVariant;
              }
            }), null), G;
          }
        }), null), B;
      }
    }), null), Fe(O, _e(Dt, {
      get when() {
        return e.showStatusBadge && e.statusBadgeText;
      },
      get children() {
        var B = CMS();
        return B.style.setProperty("position", "absolute"), B.style.setProperty("bottom", "4px"), B.style.setProperty("right", "4px"), B.style.setProperty("font-size", "9px"), B.style.setProperty("line-height", "1"), B.style.setProperty("padding", "2px 4px"), B.style.setProperty("border-radius", "3px"), B.style.setProperty("color", "var(--vscode-editor-background)"), B.style.setProperty("font-weight", "bold"), B.style.setProperty("z-index", "10"), B.style.setProperty("pointer-events", "none"), B.style.setProperty("opacity", "0.85"), Fe(B, () => e.statusBadgeText), Dn(G => (G = e.statusBadgeColor ?? "var(--vscode-descriptionForeground)") != null ? B.style.setProperty("background-color", G) : B.style.removeProperty("background-color")), B;
      }
    }), null), Dn(B => {
      var G = e.id,
        j = `agent-tab ${e.isInBackgroundSection ? "bg-mode" : ""} ${a() ? "compact" : ""}`,
        q = !!(e.isArchived ?? !1),
        z = !!(e.isHighlighted ?? !1),
        Y = e.isSelected,
        Z = e.isHighlighted,
        X = e.isInNavigationMode,
        K = e.isUnread,
        Q = e.isNewlyCreated,
        te = p(),
        ee = a(),
        ne = e.hideIcon,
        oe = {
          ...(e.visualizeLoaded && e.isLoaded ? {
            outline: "2px solid var(--vscode-charts-green)",
            "outline-offset": "-2px"
          } : {})
        },
        ce = `agent-tab-content ${p() ? "agent-tab-content-renaming" : ""}`;
      return G !== B.e && Bs(O, "id", B.e = G), j !== B.t && Ki(O, B.t = j), q !== B.a && O.classList.toggle("archived", B.a = q), z !== B.o && O.classList.toggle("agent-tab-highlighted", B.o = z), Y !== B.i && Bs(O, "data-selected", B.i = Y), Z !== B.n && Bs(O, "data-highlighted", B.n = Z), X !== B.s && Bs(O, "data-in-navigation-mode", B.s = X), K !== B.h && Bs(O, "data-unread", B.h = K), Q !== B.r && Bs(O, "data-newly-created", B.r = Q), te !== B.d && Bs(O, "data-renaming", B.d = te), ee !== B.l && Bs(O, "data-compact", B.l = ee), ne !== B.u && Bs(O, "data-hide-icon", B.u = ne), B.c = Oa(O, oe, B.c), ce !== B.w && Ki(F, B.w = ce), B;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0,
      s: void 0,
      h: void 0,
      r: void 0,
      d: void 0,
      l: void 0,
      u: void 0,
      c: void 0,
      w: void 0
    }), O;
  })();
}
I(), zo(), Tg(), Aet(), CC(), sd();
function Nha(e, t) {
  const n = new Set([t.composerId, xet(t)]),
    i = Rh(e, "pinnedComposers"),
    r = i.get(),
    s = r.filter(o => !n.has(o));
  s.length !== r.length && i.set(s, void 0), i.dispose();
}
async function FCr(e, t) {
  e.composerDataService.allComposersData.allComposers.length > 1 ? await e.composerService.deleteComposer(t.composerId) : await e.composerService.resetComposer(t.composerId);
}
function Ttn(e, t, n) {
  const r = !!t.createdFromBackgroundAgent?.bcId,
    s = xet(t),
    o = Rh(e.storageService, "pinnedComposers"),
    a = o.get(),
    c = z$i(a, t);
  o.dispose();
  const u = e.inlineDiffService.inlineDiffs.nonReactive().filter(f => f.composerMetadata?.composerId === t.composerId),
    h = e.composerDataService.getComposerDataIfLoaded(t.composerId),
    p = !t.createdFromBackgroundAgent?.bcId && u.length > 0 && h?.status !== "generating",
    g = [];
  if (g.push({
    id: c ? "unpin-composer" : "pin-composer",
    label: c ? "Unpin" : "Pin",
    enabled: !0,
    class: "",
    tooltip: c ? "Unpin from sidebar" : "Pin to sidebar",
    run: async () => {
      if (c) {
        Nha(e.storageService, t);
        return;
      }
      e.composerViewsService.pinComposerToSidebar(s);
    }
  }), r || g.push({
    id: "duplicate-composer",
    label: "Fork Chat",
    enabled: !0,
    class: "",
    tooltip: "Fork this chat",
    run: async () => {
      await e.commandService.executeCommand(kWt, {
        composerId: t.composerId,
        targetGroupId: n?.targetGroup?.id
      });
    }
  }), g.push({
    id: "open-in-new-tab",
    label: "Open in New Tab",
    enabled: !0,
    class: "",
    tooltip: "Open chat in a new tab",
    run: async () => {
      await e.agentLayoutService.openComposer({
        type: "local",
        id: t.composerId,
        openInNewTab: !0,
        targetGroup: n?.targetGroup
      });
    }
  }), g.push(new Jc()), p && (g.push({
    id: "keep-all-changes",
    label: "Keep All",
    enabled: !0,
    class: "",
    tooltip: "Keep all pending changes",
    run: async () => {
      for (const f of u) e.inlineDiffService.acceptDiff(f.id);
      await s7e(e);
    }
  }), g.push({
    id: "undo-all-changes",
    label: "Undo All",
    enabled: !0,
    class: "",
    tooltip: "Undo all pending changes",
    run: async () => {
      for (const f of u) e.inlineDiffService.rejectDiff(f.id);
    }
  }), g.push(new Jc())), !t.isProject) try {
    t.hasUnreadMessages ? (g.push({
      id: "mark-as-read",
      label: "Mark as Read",
      enabled: !0,
      class: "",
      tooltip: "Mark chat as read",
      run: async () => {
        try {
          e.composerDataService.setAllComposersData("allComposers", v => v.composerId === t.composerId, {
            hasUnreadMessages: !1
          });
          const f = e.composerDataService.getHandleIfLoaded(t.composerId);
          f && e.composerDataService.updateComposerData(f, {
            hasUnreadMessages: !1
          });
        } catch (f) {
          console.error("Failed to mark composer as read", f);
        }
      }
    }), g.push(new Jc())) : (g.push({
      id: "mark-as-unread",
      label: "Mark as Unread",
      enabled: !0,
      class: "",
      tooltip: "Mark chat as unread",
      run: async () => {
        try {
          e.composerDataService.setAllComposersData("allComposers", v => v.composerId === t.composerId, {
            hasUnreadMessages: !0
          });
          const f = e.composerDataService.getHandleIfLoaded(t.composerId);
          f && e.composerDataService.updateComposerData(f, {
            hasUnreadMessages: !0
          });
        } catch (f) {
          console.error("Failed to mark composer as unread", f);
        }
      }
    }), g.push(new Jc()));
  } catch (f) {
    console.error("Failed to evaluate mark-as-unread/mark-as-read visibility", f);
  }
  return g.push({
    id: "delete-composer",
    label: "Delete",
    enabled: !0,
    class: "",
    tooltip: "Delete chat",
    run: async () => {
      await FCr(e, t);
    }
  }, {
    id: "rename-composer",
    label: "Rename",
    enabled: !0,
    class: "",
    tooltip: "Rename chat",
    run: async () => {
      const f = t.createdFromBackgroundAgent?.bcId;
      if (f) {
        const v = e.quickInputService.createInputBox();
        v.placeholder = "Enter new name", v.value = t.name || "New Cloud Agent", v.show();
        const b = async () => {
            try {
              const E = v.value.trim();
              E && (await e.backgroundComposerService.renameBackgroundComposer(f, E));
            } finally {
              v.hide();
            }
          },
          y = v.onDidAccept(b),
          w = v.onDidHide(() => {
            y.dispose(), w.dispose(), v.dispose();
          });
      } else {
        const b = ((await e.quickInputService.input({
          prompt: "Enter new name",
          value: t.name || ""
        })) ?? "").trim();
        if (!b) return;
        await e.composerService.renameComposer(t.composerId, b);
      }
    }
  }), g;
}