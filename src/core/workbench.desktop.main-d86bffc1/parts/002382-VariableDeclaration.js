var _2b = ["web", "link", "commit", "cursor", "nocontext", "recentFiles", "atSymbols", "mentionedFiles", "cursorRules", "cursorCommand", "attachedFile", "video", "*"],
  V2p = {
    code: "selections",
    file: "fileSelections",
    folder: "folderSelections",
    docs: "selectedDocs",
    commit: "selectedCommits",
    pr: "selectedPullRequests",
    terminal: "terminalSelections",
    terminalFile: "terminalFiles",
    image: "selectedImages",
    attachedFile: "selectedDocuments",
    video: "selectedVideos",
    diff: "gitDiff",
    diffToMain: "gitDiffFromBranchToMain",
    link: "externalLinks",
    composer: "composers",
    cursorRules: "cursorRules",
    cursorCommand: "cursorCommands",
    "*": "diffHistory",
    ideEditorsState: "ideEditorsState",
    gitPRDiffSelections: "gitPRDiffSelections",
    uiElementSelections: "uiElementSelections",
    consoleLogs: "consoleLogs",
    subagent: "subagentSelections",
    browser: "browserSelections"
  },
  aYo = Et("<div>"),
  b2b = Et("<span>(Enter)"),
  y2b = Et('<div><div class="codicon codicon-open-preview"></div>Open'),
  S2b = Et("<span>(\u232B)"),
  k2b = Et('<div><div class="codicon codicon-trash"></div>Remove'),
  w2b = Et("<span>(Esc)"),
  C2b = Et('<div><div class="codicon codicon-eye-closed"></div>Collapse'),
  T2b = Et("<div class=context-pill-truncated-section><i></i><div class=context-pill-text-container><span class=context-pill-warning-text>Tree outline"),
  E2b = Et("<div><span><span></span>All files and folders"),
  I2b = Et("<div><span><span>"),
  x2b = e => (() => {
    var t = aYo();
    return t.addEventListener("mouseleave", () => e.onMouseLeave?.()), t.addEventListener("mouseenter", () => e.onMouseEnter?.()), Fe(t, () => e.children), Dn(n => Oa(t, {
      "background-color": "var(--vscode-dropdown-background)",
      border: e.isHighlighted ? "1px solid var(--cursor-stroke-primary)" : "1px solid var(--cursor-stroke-secondary)",
      "border-radius": "6px",
      "box-shadow": "0 0 8px 2px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)",
      overflow: "hidden",
      ...e.style
    }, n)), t;
  })(),
  A2b = e => {
    const t = xr(),
      [n, i] = $t(!1),
      [r, s] = $t(),
      [o, a] = $t(),
      c = He(() => e.getContext?.()),
      [l, u] = $t(void 0),
      [h, p] = $t(void 0),
      [g, f] = $t([]),
      v = 14;
    sn(() => {
      const M = h(),
        D = l(),
        L = e.pillProps?.data,
        O = e.pillProps?.type;
      if (!(!O && !D)) {
        if (!D && O) {
          u(O), p(L);
          return;
        }
        if (!O && D) {
          u(void 0), p(void 0);
          return;
        }
        (O !== D || Uq(V2p[O]) && !DCt(V2p[O], L, M)) && (u(O), p(L));
      }
    }), sn(() => {
      if (l() === "folder" && h()) {
        const D = h().relativePath,
          L = t.labelService.getSeparator("file");
        f(D.split(L).filter(O => !!O.trim()));
      }
    });
    const b = He(() => {
      if (l() === "docs") {
        const {
            docId: M
          } = e.pillProps?.data ?? {},
          D = c()?.selectedDocs?.find(L => L.docId === M);
        return D || void 0;
      }
    });
    sn(() => {
      const M = e.pillProps?.data;
      l() === "composer" && (async () => {
        const D = await t.composerDataService.getComposerHandleById(M);
        D && a({
          name: D.data.name ?? "New Composer",
          summary: D.data.latestConversationSummary?.summary.summary ?? "No summary available"
        });
      })();
    }), sn(() => {
      const M = l(),
        D = s;
      (M === "diffToMain" || M === "diff" || M === "commit") && (async () => {
        let O = t.everythingProviderService.provider;
        if (O || (await t.gitContextService.waitForGitContextProvider(), O = t.everythingProviderService.provider), M === "diffToMain") {
          try {
            const F = await adl(t.selectedContextService, Fve.DIFF_FROM_BRANCH_TO_MAIN);
            !F || F.diffs.length === 0 ? D(void 0) : D(F);
          } catch {
            D(void 0);
          }
          return;
        }
        if (M === "diff") {
          try {
            const F = await adl(t.selectedContextService, Fve.DIFF_TO_HEAD);
            !F || F.diffs.length === 0 ? D(void 0) : D(F);
          } catch {
            D(void 0);
          }
          return;
        }
        if (M === "commit") {
          try {
            const F = await OJg(t.selectedContextService, e.pillProps?.data);
            D(F);
          } catch {
            D(void 0);
          }
          return;
        }
      })();
    });
    const y = {
        display: "flex",
        "align-items": "center",
        "justify-content": "center",
        gap: "2px",
        padding: "1px 4px",
        "line-height": "125%",
        background: "var(--vscode-editor-background)",
        color: "var(--vscode-input-placeholderForeground)",
        border: "1px solid var(--vscode-list-inactiveSelectionBackground)",
        "border-radius": "2px",
        "font-size": "12px",
        cursor: "pointer",
        "white-space": "nowrap",
        transition: "background-color 0.2s",
        "font-weight": "400"
      },
      w = {
        "font-size": "12px",
        color: "var(--vscode-input-placeholderForeground)"
      },
      E = ["currentFile", "code", "terminal", "terminalFile", "folder", "diffToMain", "diff", "commit", "image", "docs", "composer", "pr"],
      x = !1,
      A = He(() => {
        const M = l();
        return M === "diffToMain" || M === "diff" || M === "commit" || M === "pr" ? !!r() : M === "composer" ? !!o() : !0;
      });
    return _e(Dt, {
      get when() {
        return A() && (h() !== void 0 || e.pillProps?.showHoverBypassData) && l() && E.includes(l()) && !_2b.includes(l()) && e.pillProps;
      },
      children: M => _e(x2b, {
        onMouseEnter: () => i(!0),
        onMouseLeave: () => i(!1),
        get style() {
          return {
            overflow: "hidden",
            position: "relative",
            ...e.style
          };
        },
        get isHighlighted() {
          return e.isHighlighted;
        },
        get children() {
          return [_e(Dt, {
            get when() {
              return Wr(() => !e.hideButtons)() && (n() || e.isHighlighted);
            },
            get children() {
              return _e(oYo, {
                outerContainerStyle: {
                  position: "absolute",
                  top: 0,
                  right: 0,
                  "max-width": "100%",
                  margin: "4px",
                  "z-index": 303,
                  display: "flex",
                  "justify-content": "right",
                  "flex-direction": "row"
                },
                forceGap: 4,
                get children() {
                  return [_e(Dt, {
                    get when() {
                      return M().onClick;
                    },
                    get children() {
                      var D = y2b(),
                        L = D.firstChild,
                        O = L.nextSibling;
                      return MA(D, "click", M().onClick), Fe(D, _e(Dt, {
                        get when() {
                          return e.isHighlighted && x;
                        },
                        get children() {
                          var F = b2b();
                          return F.style.setProperty("font-size", "0.9em"), F.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), F;
                        }
                      }), null), Dn(F => {
                        var H = y,
                          B = w;
                        return F.e = Oa(D, H, F.e), F.t = Oa(L, B, F.t), F;
                      }, {
                        e: void 0,
                        t: void 0
                      }), D;
                    }
                  }), _e(Dt, {
                    get when() {
                      return M().onRemove;
                    },
                    get children() {
                      var D = k2b(),
                        L = D.firstChild,
                        O = L.nextSibling;
                      return D.addEventListener("click", () => M().onRemove?.()), Fe(D, _e(Dt, {
                        get when() {
                          return e.isHighlighted && x;
                        },
                        get children() {
                          var F = S2b();
                          return F.style.setProperty("font-size", "0.9em"), F.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), F;
                        }
                      }), null), Dn(F => {
                        var H = y,
                          B = w;
                        return F.e = Oa(D, H, F.e), F.t = Oa(L, B, F.t), F;
                      }, {
                        e: void 0,
                        t: void 0
                      }), D;
                    }
                  }), (() => {
                    var D = C2b(),
                      L = D.firstChild,
                      O = L.nextSibling;
                    return MA(D, "click", e.hidePreview), Fe(D, _e(Dt, {
                      get when() {
                        return e.isHighlighted && x;
                      },
                      get children() {
                        var F = w2b();
                        return F.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), F.style.setProperty("font-size", "0.9em"), F;
                      }
                    }), null), Dn(F => {
                      var H = y,
                        B = w;
                      return F.e = Oa(D, H, F.e), F.t = Oa(L, B, F.t), F;
                    }, {
                      e: void 0,
                      t: void 0
                    }), D;
                  })()];
                }
              });
            }
          }), _e(XT, {
            get children() {
              return [_e(Gd, {
                get when() {
                  return Wr(() => l() === "docs")() && b();
                },
                children: D => _e(G2p, {
                  get selection() {
                    return D();
                  },
                  get minHeight() {
                    return e.minHeight;
                  },
                  get maxHeight() {
                    return e.maxHeight;
                  }
                })
              }), _e(Gd, {
                get when() {
                  return l() === "code" || l() === "terminal";
                },
                get children() {
                  return _e(QKo, {
                    get selection() {
                      return h();
                    },
                    style: {
                      "border-radius": "4px"
                    },
                    get minLines() {
                      return e.minLines;
                    },
                    get maxLines() {
                      return e.maxLines;
                    },
                    get startExpanded() {
                      return e.startExpanded;
                    }
                  });
                }
              }), _e(Gd, {
                get when() {
                  return l() === "file" || l() === "terminalFile";
                },
                get children() {
                  return _e(u2b, {
                    get selection() {
                      return h();
                    },
                    style: {
                      "border-radius": "4px"
                    },
                    get minLines() {
                      return e.minLines;
                    },
                    get maxLines() {
                      return e.maxLines;
                    }
                  });
                }
              }), _e(Gd, {
                get when() {
                  return Wr(() => l() === "diffToMain")() && r();
                },
                children: D => _e($fr, {
                  get removeSelection() {
                    return M().onRemove ?? (() => {});
                  },
                  get diff() {
                    return D();
                  },
                  style: {
                    "border-radius": "4px"
                  },
                  get minLines() {
                    return e.minLines;
                  },
                  get maxLines() {
                    return e.maxLines;
                  }
                })
              }), _e(Gd, {
                get when() {
                  return Wr(() => l() === "diff")() && r();
                },
                children: D => _e($fr, {
                  get removeSelection() {
                    return M().onRemove ?? (() => {});
                  },
                  get diff() {
                    return D();
                  },
                  style: {
                    "border-radius": "4px"
                  },
                  get minLines() {
                    return e.minLines;
                  },
                  get maxLines() {
                    return e.maxLines;
                  }
                })
              }), _e(Gd, {
                get when() {
                  return Wr(() => l() === "commit")() && r();
                },
                children: D => _e($fr, {
                  get removeSelection() {
                    return M().onRemove ?? (() => {});
                  },
                  get diff() {
                    return D();
                  },
                  style: {
                    "border-radius": "4px"
                  },
                  get minLines() {
                    return e.minLines;
                  },
                  get maxLines() {
                    return e.maxLines;
                  }
                })
              }), _e(Gd, {
                get when() {
                  return Wr(() => l() === "pr")() && r();
                },
                children: D => _e($fr, {
                  get removeSelection() {
                    return M().onRemove ?? (() => {});
                  },
                  get diff() {
                    return D();
                  },
                  style: {
                    "border-radius": "4px"
                  },
                  get minLines() {
                    return e.minLines;
                  },
                  get maxLines() {
                    return e.maxLines;
                  }
                })
              }), _e(Gd, {
                get when() {
                  return l() === "image";
                },
                get children() {
                  return _e(j2p, {
                    get image() {
                      return h();
                    }
                  });
                }
              }), _e(Gd, {
                get when() {
                  return Wr(() => l() === "composer")() && o();
                },
                children: D => _e(e2b, {
                  get summary() {
                    return D();
                  },
                  style: {
                    "border-radius": "4px"
                  }
                })
              }), _e(Gd, {
                get when() {
                  return l() === "folder";
                },
                get children() {
                  return [(() => {
                    var D = aYo();
                    return D.style.setProperty("display", "flex"), D.style.setProperty("flex-direction", "column"), D.style.setProperty("gap", "3px"), D.style.setProperty("position", "relative"), D.style.setProperty("overflow", "hidden"), D.style.setProperty("padding", "0.3rem 0.5rem"), Fe(D, _e(Dt, {
                      get when() {
                        return g().length > 0;
                      },
                      get fallback() {
                        return (() => {
                          var L = E2b(),
                            O = L.firstChild,
                            F = O.firstChild;
                          return L.style.setProperty("display", "flex"), L.style.setProperty("align-items", "center"), L.style.setProperty("overflow", "hidden"), L.style.setProperty("text-overflow", "ellipsis"), L.style.setProperty("white-space", "nowrap"), O.style.setProperty("display", "flex"), O.style.setProperty("align-items", "center"), O.style.setProperty("gap", "4px"), O.style.setProperty("font-size", "12px"), F.style.setProperty("font-size", "12px"), Dn(() => Ki(F, Ft.asClassName(Oe.folderTwo))), L;
                        })();
                      },
                      get children() {
                        return _e(Nm, {
                          get each() {
                            return g();
                          },
                          children: (L, O) => (() => {
                            var F = I2b(),
                              H = F.firstChild,
                              B = H.firstChild;
                            return F.style.setProperty("display", "flex"), F.style.setProperty("align-items", "center"), F.style.setProperty("overflow", "hidden"), F.style.setProperty("text-overflow", "ellipsis"), F.style.setProperty("white-space", "nowrap"), Fe(F, _e(Nm, {
                              get each() {
                                return Array(O());
                              },
                              children: G => (() => {
                                var j = aYo();
                                return j.style.setProperty("margin-left", "14px"), j.style.setProperty("border-left", "1px solid var(--vscode-commandCenter-inactiveBorder)"), j.style.setProperty("display", "inline-block"), j;
                              })()
                            }), H), H.style.setProperty("display", "flex"), H.style.setProperty("align-items", "center"), H.style.setProperty("gap", "4px"), H.style.setProperty("overflow", "hidden"), H.style.setProperty("text-overflow", "ellipsis"), H.style.setProperty("white-space", "nowrap"), H.style.setProperty("font-size", "12px"), B.style.setProperty("font-size", "12px"), Fe(H, L, null), Dn(G => {
                              var j = O() === g().length - 1 ? 1 : .5,
                                q = O() === g().length - 1 ? void 0 : "calc(100% - " + v * O() + "px)",
                                z = Ft.asClassName(Oe.folderTwo);
                              return j !== G.e && ((G.e = j) != null ? H.style.setProperty("opacity", j) : H.style.removeProperty("opacity")), q !== G.t && ((G.t = q) != null ? H.style.setProperty("max-width", q) : H.style.removeProperty("max-width")), z !== G.a && Ki(B, G.a = z), G;
                            }, {
                              e: void 0,
                              t: void 0,
                              a: void 0
                            }), F;
                          })()
                        });
                      }
                    })), D;
                  })(), (() => {
                    var D = T2b(),
                      L = D.firstChild;
                    return Dn(() => Ki(L, `${Ft.asClassName(Oe.info)} context-pill-info-icon`)), D;
                  })()];
                }
              })];
            }
          })];
        }
      })
    });
  };
iT(), ho(), qEe(), I(), Ve(), Ve(), Ve(), ti(), zy(), gn(), Lr(), Si(), Ube(), we(), lc(), hi(), qn(), Ui(), Ar(), Qt(), qp(), Zbe(), NC(), O$e(), UR(), pEe(), Eit(), jar(), v8n(), cae(), ho(), I(), Qt();
var cYo = (e => (e[e.None = 0] = "None", e[e.NoncontiguousSubstring = 1] = "NoncontiguousSubstring", e[e.Substring = 2] = "Substring", e[e.StartsWith = 3] = "StartsWith", e[e.Exact = 4] = "Exact", e))(cYo || {});
function R2b(e, t) {
  const n = t.toLowerCase(),
    i = e.toLowerCase();
  let r = 0;
  for (let s = 0; s < i.length; s++) if (i[s] === n[r] && r++, r === n.length) return !0;
  return !1;
}
function lYo(e, t, n = !0) {
  t = t.toLowerCase();
  const r = e.toLowerCase().split(" ").map(s => s === t ? 4 : t.startsWith(s) ? 3 : t.includes(s) ? 2 : R2b(t, s) ? 1 : 0);
  return n ? r.some(s => s === 0) ? 0 : Math.max(...r) : r.reduce((s, o) => s + o, 0) / r.length;
}
function M2b(e) {
  const t = e;
  return !!t.picks && t.additionalPicks instanceof Promise;
}
function HHn(e) {
  const t = e;
  return Array.isArray(t.items);
}
kEt(), I(), Ve(), Ve(), Ve(), Ve(), Si(), Ui(), Ar(), NC(), cae(), I(), hi(), cae();
function q2p(e) {
  const t = e.replace(/\\/g, "/"),
    n = t.startsWith("//"),
    i = t.replace(/\/{2,}/g, "/");
  return n ? `/${i}` : i;
}
function uYo(e) {
  const t = q2p(e);
  return t === "/" ? t : t.endsWith("/") ? t.slice(0, -1) : t;
}
function dYo(e, t, n) {
  const i = t?.gitWorktree?.worktreePath;
  if (!i) return !0;
  const r = uYo(i),
    s = e.scheme === ft.file,
    o = e.scheme === ft.vscodeRemote;
  if (!s && !o) return !0;
  const a = d$e(e, t, n),
    c = uYo(o ? a.path : a.fsPath);
  return c === r || c.startsWith(r + "/");
}
function z2p({
  fsPath: e,
  worktreeRoot: t
}) {
  const n = uYo(t),
    r = q2p(e).replace(/\/$/, "");
  if (r === n) {
    const s = n.split("/");
    return s[s.length - 1] || n;
  }
  return r.startsWith(n + "/") ? r.slice(n.length + 1) : e;
}
qEe(), VY();
var D2b = Et("<i>");
function Hfr(e) {
  return l9n(e) ? qIh(e) : yit(e) ? Jw_(e) : hzt(e) || u9n(e) || d9n(e) ? qIh(e) : VIh(e);
}
function P2b({
  file: e,
  score: t,
  deps: n,
  sizeBytes: i
}) {
  const r = n.composerData?.gitWorktree?.worktreePath,
    s = _o(e);
  let o = s;
  s === "SKILL.md" && (o = Hfr(e.fsPath));
  const a = r ? d$e(e, n.composerData, n.workspaceContextService) : e,
    c = fl(a),
    l = r ? z2p({
      fsPath: c.fsPath,
      worktreeRoot: r
    }) : n.workspaceContextService.asRelativePath(c);
  return new hw(o, () => n.isUsingFileIconTheme() ? _e(Epe, {
    height: 17,
    fileName: a,
    get workspaceContextService() {
      return n.workspaceContextService;
    },
    get modelService() {
      return n.modelService;
    },
    get languageService() {
      return n.languageService;
    },
    style: {
      "margin-left": "-2px"
    }
  }) : (() => {
    var u = D2b();
    return Dn(() => Ki(u, Ft.asClassName(Oe.file))), u;
  })(), Xr.file, t, {
    uri: a
  }, void 0, l, void 0, void 0, i);
}
I(), I(), Ve(), Ve(), Ve(), i4(), Si(), Ar(), eo(), VY();
var L2b = Et("<i>"),
  N2b = new hw("Definitions", () => (() => {
    var e = L2b();
    return Dn(() => Ki(e, Ft.asClassName(Oe.symbolTypeParameter))), e;
  })(), {
    case: "simple_mentions_handler",
    contextIntent: () => ({
      uuid: zn(),
      type: LR.USER_ADDED,
      intent: {
        case: "cmdKDefinitions",
        value: {}
      }
    })
  }, 9.7);
I(), Ve(), Ve(), Ve(), i4(), Si(), Ar(), eo(), VY();
var O2b = Et("<i>"),
  F2b = new hw("Chat", () => (() => {
    var e = O2b();
    return Dn(() => Ki(e, Ft.asClassName(Oe.commentDiscussion))), e;
  })(), {
    case: "simple_mentions_handler",
    contextIntent: () => ({
      uuid: zn(),
      type: LR.USER_ADDED,
      intent: {
        case: "chatHistory",
        value: {}
      }
    })
  }, 9.7),
  B2b = {
    cmdKDefinitions: {
      typeaheadOption: N2b
    },
    chatHistory: {
      typeaheadOption: F2b
    }
  };
VY();
var EB = Et("<i>"),
  U2b = ["node_modules", "__tests__", ".git", "dist", "out", "bin", "site-packages", "__pycache__"],
  $2b = new RegExp("(^|\\/)" + U2b.join("|") + "(\\/|$)"),
  K2p = /\.(png|jpg|jpeg|gif|tiff)$/i;
function Y2p(e, t, n) {
  const i = [t, ...n].map(r => lYo(e, r, !1));
  return Math.max(...i);
}
function H2b({
  queryString: e,
  justClickedIntoMenu: t,
  mode: n,
  props: i,
  vsContext: r
}) {
  const [s, o] = $t([]),
    [a, c] = $t(null),
    l = new We();
  let u = !0;
  il(() => {
    r.anythingQuickAccessProvider.initializeCaches();
  }), sn(xv(t, b => {
    b && r.anythingQuickAccessProvider.initializeCaches();
  })), Rn(() => {
    u = !1, l.dispose(), a()?.dispose();
  });
  const h = SEt(),
    p = b => {
      const w = !!i.composerDataHandle?.data.gitWorktree?.worktreePath,
        E = b.filter(A => A.scheme !== ft.file && A.scheme !== ft.vscodeRemote && A.scheme !== ft.cursorPlan ? !1 : w ? dYo(A, i.composerDataHandle?.data, r.workspaceContextService) : !NEe(A)),
        x = {
          composerData: i.composerDataHandle?.data,
          workspaceContextService: r.workspaceContextService,
          modelService: r.modelService,
          languageService: r.languageService,
          isUsingFileIconTheme: h
        };
      return E.map((A, M) => {
        let D = 9 + (b.length - M) / b.length;
        const L = _o(A);
        let O = L;
        L === "SKILL.md" && (O = Hfr(A.fsPath));
        const F = e();
        if (F) {
          const H = O.toLowerCase(),
            B = F.toLowerCase(),
            G = i.recentFiles.has(A.fsPath);
          (H.startsWith(B) || `/${H}`.startsWith(B)) && G ? D += 3 : H.includes(B) && G ? D += 2 : (H.startsWith(B) || `/${H}`.startsWith(B)) && (D += 1);
        }
        return P2b({
          file: A,
          score: D,
          deps: x
        });
      }).slice(0, Dvt);
    },
    g = (b, y, w) => {
      if (w.isCancellationRequested || !b) return [];
      const E = b.toLowerCase();
      if (E.includes("skill.md")) return [];
      try {
        const x = r.cursorRulesService.getAllRulesCached(),
          A = new Set(y.map(D => D.fsPath));
        return x.filter(D => {
          if (!l9n(D.fullPath) && !yit(D.fullPath) && !hzt(D.fullPath) && !u9n(D.fullPath) && !d9n(D.fullPath) || A.has(D.fullPath)) return !1;
          const L = Hfr(D.fullPath).toLowerCase();
          return L.includes(E) || E.includes(L) || L.startsWith(E);
        }).map(D => Ae.file(D.fullPath));
      } catch {
        return [];
      }
    },
    f = (b, y, w) => {
      if (w.isCancellationRequested || !b) return [];
      const E = b.toLowerCase();
      if (E.includes("skill.md")) return [];
      try {
        const x = r.cursorRulesService.getAllRulesCached(),
          A = new Set(y.map(D => D.fsPath));
        return x.filter(D => {
          if (!bit(D.fullPath) || !D.fullPath.endsWith("/SKILL.md") && !D.fullPath.endsWith("\\SKILL.md") || l9n(D.fullPath) || yit(D.fullPath) || hzt(D.fullPath) || u9n(D.fullPath) || d9n(D.fullPath) || A.has(D.fullPath)) return !1;
          const L = Hfr(D.fullPath).toLowerCase();
          return L.includes(E) || E.includes(L) || L.startsWith(E);
        }).map(D => Ae.file(D.fullPath));
      } catch {
        return [];
      }
    },
    v = async b => {
      const y = [],
        E = Date.now();
      try {
        const x = await Promise.race([r.gitContextService.getGitDiff(), new Promise(A => setTimeout(() => A(void 0), 2e3))]);
        x && x.length && y.push(...x.map(A => A.to ?? A.from).filter(A => !!A));
      } catch {}
      if (y.length === 0) try {
        const x = await Promise.race([r.gitContextService.getLastCommit(), new Promise(A => setTimeout(() => A(void 0), 2e3))]);
        x && x.length && y.push(...x.map(A => A.to ?? A.from).filter(A => !!A));
      } catch {}
      if (y.length < 10) try {
        let x = 1;
        const A = 5;
        for (; y.length < 10 && x < A && !b.isCancellationRequested && Date.now() - E < 3e3;) {
          try {
            const M = await Promise.race([r.gitContextService.getLastCommits(1, x), new Promise(D => setTimeout(() => D(void 0), 2e3))]);
            if (M && M.length > 0 && M[0]) {
              const D = await Promise.race([r.gitContextService.getFilenamesInCommit(x), new Promise(L => setTimeout(() => L(void 0), 2e3))]);
              if (D && D.length > 0) {
                for (const L of D) if (y.includes(L) || y.push(L), y.length >= 10) break;
              }
            } else break;
          } catch {
            break;
          }
          x++;
        }
      } catch {}
      return y.length > 0 ? y.slice(0, 10).map(x => {
        try {
          return r.workspaceContextService.resolveRelativePath(KTt(x));
        } catch {
          return;
        }
      }).filter(x => !!x) : [];
    };
  return sn(xv([t, e], async () => {
    const b = n();
    if (b !== Xr.none && b !== Xr.file && b !== Xr.files_and_folders) return;
    const y = e(),
      w = t();
    if (y === null && !w) {
      o([]);
      return;
    }
    const E = new So();
    a() && (a()?.cancel(), a()?.dispose()), c(E), l.clear();
    const x = E.token;
    let A = !1;
    try {
      const M = r.anythingQuickAccessProvider.doGetPicksPublic(y ?? "", {
        enableEditorSymbolSearch: !1,
        excludeSemanticSearch: !0,
        excludeCursorIgnore: !1,
        isFromComposer: !0
      }, l, x);
      if (M2b(M)) {
        if (!x.isCancellationRequested && (typeof M.mergeDelay == "number" && (await $l(M.mergeDelay)), !x.isCancellationRequested)) {
          let D;
          HHn(M.picks) ? D = M.picks.items : D = M.picks;
          let L = D.map(B => {
            if (B.type !== "separator") return B.resource;
          }).filter(B => B !== void 0);
          const O = g(y ?? "", L, x);
          O.length > 0 && (L = [...L, ...O]);
          const F = f(y ?? "", L, x);
          F.length > 0 && (L = [...L, ...F]);
          const H = p(L);
          H.length > 0 && !x.isCancellationRequested && u && (o(H), A = !0);
        }
        try {
          const D = await M.additionalPicks;
          if (!x.isCancellationRequested) {
            let L;
            HHn(D) ? L = D.items : L = D;
            let O;
            HHn(M.picks) ? O = M.picks.items : O = M.picks;
            const F = O.map(z => {
                if (z.type !== "separator") return z.resource;
              }).filter(z => z !== void 0),
              H = L.map(z => {
                if (z.type !== "separator") return z.resource;
              }).filter(z => z !== void 0);
            let B = [...F, ...H];
            const G = g(y ?? "", B, x);
            G.length > 0 && (B = [...B, ...G]);
            const j = f(y ?? "", B, x);
            j.length > 0 && (B = [...B, ...j]);
            const q = p(B);
            !x.isCancellationRequested && u && (o(q), A = !0);
          }
        } catch {}
      } else if (M instanceof Promise) {
        const D = await M;
        if (!x.isCancellationRequested) {
          let L;
          HHn(D) ? L = D.items : L = D;
          let O = L.map(G => {
            if (G.type !== "separator") return G.resource;
          }).filter(G => G !== void 0);
          const F = g(y ?? "", O, x);
          F.length > 0 && (O = [...O, ...F]);
          const H = f(y ?? "", O, x);
          H.length > 0 && (O = [...O, ...H]);
          const B = p(O);
          !x.isCancellationRequested && u && (o(B), A = !0);
        }
      } else {
        let D;
        HHn(M) ? D = M.items : D = M;
        let L = D.map(B => {
          if (B.type !== "separator") return B.resource;
        }).filter(B => B !== void 0);
        const O = g(y ?? "", L, x);
        O.length > 0 && (L = [...L, ...O]);
        const F = f(y ?? "", L, x);
        F.length > 0 && (L = [...L, ...F]);
        const H = p(L);
        !x.isCancellationRequested && u && (o(H), A = !0);
      }
      if (!A && !x.isCancellationRequested && u && r.gitContextService.hasGitContextProvider()) {
        const D = await v(x);
        if (!x.isCancellationRequested && D.length > 0 && u) {
          const L = p(D);
          o(L);
        }
      }
    } catch (M) {
      console.error("[useFileSearch] Error in file search:", M), !x.isCancellationRequested && u && o([]);
    }
  })), {
    fileOptions: s,
    setFileOptions: o
  };
}
function W2b(e, t) {
  let n = [];
  const i = e.workspaceContextService.getWorkspace().folders;
  for (const r of t) {
    const s = e.workspaceContextService.getWorkspaceFolder(r);
    if (!s) continue;
    let o = fl(r);
    const a = s.uri.path;
    for (; o.path.length >= a.length;) {
      n.push(o);
      const c = fl(o);
      if (c.path === o.path) break;
      o = c;
    }
  }
  return i.length === 1 && n.push(i[0].uri), n = [...new Set(n.map(r => r.toString()))].map(r => Ae.parse(r)), n;
}
function G2b({
  queryString: e,
  justClickedIntoMenu: t,
  mode: n,
  props: i,
  vsContext: r
}) {
  const [s, o] = $t([]),
    [a, c] = $t(null);
  return sn(xv([t, e], async () => {
    const l = n();
    if (l !== Xr.none && l !== Xr.folder && l !== Xr.files_and_folders) return;
    const u = e(),
      h = t();
    if (u === null && !h) {
      o([]);
      return;
    }
    const p = new So();
    a() && (a()?.cancel(), a()?.dispose()), c(p);
    const g = u ?? "",
      f = g === "/" || g === "\\",
      v = g.endsWith("/") || g.endsWith("\\");
    let b = KTt(g),
      y = BXh(b);
    Ho && (y = y.replaceAll("/", "\\"));
    let w = [];
    if (w = (await r.anythingQuickAccessProvider.getFilePicks(Xq(y), new $c(), p.token)).map(G => G.resource ?? Ae.parse("")), p.token.isCancellationRequested) return;
    const M = r.editorService.editors.map(G => G.resource).filter(G => G !== void 0);
    w = w.concat(M).filter(G => !r.cursorIgnoreService.shouldBlockUriFromReading(G));
    const D = i.composerDataHandle?.data.gitWorktree?.worktreePath,
      L = !!D;
    D && (w = w.filter(G => dYo(G, i.composerDataHandle?.data, r.workspaceContextService)));
    let O = W2b(r, w);
    D && (O = O.filter(G => dYo(G, i.composerDataHandle?.data, r.workspaceContextService)));
    const F = y.toLowerCase();
    O = O.filter(G => {
      let j = r.workspaceContextService.asRelativePath(G).toLowerCase();
      j === "" && (j = _o(G).toLowerCase());
      let q = [[0], [0]];
      for (let z = 0; z < j.length; z++) q[0].push(q[0][z]), q[1].push(Math.max(q[1][z], Math.min(F.length, q[0][z] + 1))), q[0][z] < F.length && j[z] === F[q[0][z]] && (q[0][z + 1] = q[0][z] + 1), q[1][z] < F.length && j[z] === F[q[1][z]] && (q[1][z + 1] = q[1][z] + 1);
      return q[1][j.length] >= F.length;
    });
    const H = O.map(G => {
      {
        let j = y.toLowerCase(),
          q = 9,
          z = r.workspaceContextService.asRelativePath(G).toLowerCase();
        const Y = z === "";
        if (f && Y) return {
          folder: G,
          score: 20
        };
        if (v && !Y) {
          let Z = z.replaceAll("\\", "/");
          const X = j.replaceAll("\\", "/");
          if (Z.startsWith("/") && (Z = Z.slice(1)), Z === X) return {
            folder: G,
            score: 25
          };
        }
        if (Y && (z = _o(G).toLowerCase()), G) {
          const Z = G.path.replaceAll("\\", "/"),
            X = _o(G).toLowerCase().replaceAll("\\", "/"),
            K = i.recentFiles.has(G.fsPath);
          if (G) {
            if (X.startsWith(j) && K) q = 12;else if (X.includes(j) && K) q = 11;else if (X.startsWith(j)) q = 10;else if (X.includes(j)) q = 9;else {
              const Q = lYo(j, X);
              if (Q > 0 && K) q = 8 + Q / 4;else if (Q > 0) q = 7 + Q / 4;else {
                const te = lYo(j, z);
                te > 0 && K ? q = 6 + te / 4 : te > 0 ? q = 5 + te / 4 : q = 4;
              }
            }
            $2b.test(Z) && (q = 3), K2p.test(Z) && (q = 1);
          }
        }
        return {
          folder: G,
          score: q
        };
      }
    });
    H.sort((G, j) => j.score - G.score);
    const B = H.map(G => {
      const {
          folder: j,
          score: q
        } = G,
        z = L ? d$e(j, i.composerDataHandle?.data, r.workspaceContextService) : j,
        Y = r.workspaceContextService.asRelativePath(z);
      let X = (L && D ? z2p({
        fsPath: z.fsPath,
        worktreeRoot: D
      }) : Y) || z.fsPath;
      X && !/[/\\]$/.test(X) && (X += X.includes("\\") ? "\\" : "/");
      const K = void 0,
        Q = _o(z);
      return new hw(Q, () => (() => {
        var te = EB();
        return Dn(() => Ki(te, Ft.asClassName(Oe.folderTwo))), te;
      })(), Xr.folder, q, {
        uri: z
      }, void 0, X, void 0, void 0, K);
    });
    o(B.slice(0, Dvt));
  })), {
    folderOptions: s,
    setFolderOptions: o
  };
}