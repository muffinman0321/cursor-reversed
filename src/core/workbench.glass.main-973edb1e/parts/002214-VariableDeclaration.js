var $Jf,
  HJf,
  OIl = L({
    "AutoCollapseDivGroup.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qn(), Xn(), $Jf = Ct("<div><div>"), HJf = Ct("<div>");
    }
  }),
  gw0 = L({
    "ContextPillPreview.css"() {}
  }),
  WJf = L({
    "ContextPills.css"() {}
  }),
  GJf,
  FIl,
  vw0 = L({
    "ContextPills.js"() {
      "use strict";

      E(), WJf(), GJf = ["web", "link", "commit", "cursor", "nocontext", "recentFiles", "atSymbols", "mentionedFiles", "cursorRules", "cursorCommand", "attachedFile", "video", "*"], FIl = {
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
      };
    }
  }),
  q_s,
  qJf,
  zJf,
  VJf,
  KJf,
  YJf,
  XJf,
  QJf,
  ZJf,
  JJf,
  eeg,
  teg,
  _w0 = L({
    "ContextPillPreview.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qu(), vs(), na(), BT(), Vo(), EIl(), aw0(), hw0(), NJf(), mw0(), jJf(), OIl(), IM(), gw0(), vw0(), q_s = Ct("<div>"), qJf = Ct("<span>(Enter)"), zJf = Ct('<div><div class="codicon codicon-open-preview"></div>Open'), VJf = Ct("<span>(\u232B)"), KJf = Ct('<div><div class="codicon codicon-trash"></div>Remove'), YJf = Ct("<span>(Esc)"), XJf = Ct('<div><div class="codicon codicon-eye-closed"></div>Collapse'), QJf = Ct("<div class=context-pill-truncated-section><i></i><div class=context-pill-text-container><span class=context-pill-warning-text>Tree outline"), ZJf = Ct("<div><span><span></span>All files and folders"), JJf = Ct("<div><span><span>"), eeg = t => (() => {
        var e = q_s();
        return e.addEventListener("mouseleave", () => t.onMouseLeave?.()), e.addEventListener("mouseenter", () => t.onMouseEnter?.()), je(e, () => t.children), Wn(n => Ka(e, {
          "background-color": "var(--vscode-dropdown-background)",
          border: t.isHighlighted ? "1px solid var(--cursor-stroke-primary)" : "1px solid var(--cursor-stroke-secondary)",
          "border-radius": "6px",
          "box-shadow": "0 0 8px 2px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)",
          overflow: "hidden",
          ...t.style
        }, n)), e;
      })(), teg = t => {
        const e = as(),
          [n, i] = Yt(!1),
          [r, s] = Yt(),
          [o, a] = Yt(),
          l = vt(() => t.getContext?.()),
          [c, u] = Yt(void 0),
          [d, h] = Yt(void 0),
          [p, f] = Yt([]),
          g = 14;
        jn(() => {
          const T = d(),
            I = c(),
            A = t.pillProps?.data,
            P = t.pillProps?.type;
          if (!(!P && !I)) {
            if (!I && P) {
              u(P), h(A);
              return;
            }
            if (!P && I) {
              u(void 0), h(void 0);
              return;
            }
            (P !== I || rie(FIl[P]) && !fzt(FIl[P], A, T)) && (u(P), h(A));
          }
        }), jn(() => {
          if (c() === "folder" && d()) {
            const I = d().relativePath,
              A = e.labelService.getSeparator("file");
            f(I.split(A).filter(P => !!P.trim()));
          }
        });
        const _ = vt(() => {
          if (c() === "docs") {
            const {
                docId: T
              } = t.pillProps?.data ?? {},
              I = l()?.selectedDocs?.find(A => A.docId === T);
            return I || void 0;
          }
        });
        jn(() => {
          const T = t.pillProps?.data;
          c() === "composer" && (async () => {
            const I = await e.composerDataService.getComposerHandleById(T);
            I && a({
              name: I.data.name ?? "New Composer",
              summary: I.data.latestConversationSummary?.summary.summary ?? "No summary available"
            });
          })();
        }), jn(() => {
          const T = c(),
            I = s;
          (T === "diffToMain" || T === "diff" || T === "commit") && (async () => {
            let P = e.everythingProviderService.provider;
            if (P || (await e.gitContextService.waitForGitContextProvider(), P = e.everythingProviderService.provider), T === "diffToMain") {
              try {
                const M = await xfh(e.selectedContextService, DAe.DIFF_FROM_BRANCH_TO_MAIN);
                !M || M.diffs.length === 0 ? I(void 0) : I(M);
              } catch {
                I(void 0);
              }
              return;
            }
            if (T === "diff") {
              try {
                const M = await xfh(e.selectedContextService, DAe.DIFF_TO_HEAD);
                !M || M.diffs.length === 0 ? I(void 0) : I(M);
              } catch {
                I(void 0);
              }
              return;
            }
            if (T === "commit") {
              try {
                const M = await Lb1(e.selectedContextService, t.pillProps?.data);
                I(M);
              } catch {
                I(void 0);
              }
              return;
            }
          })();
        });
        const b = {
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
          y = {
            "font-size": "12px",
            color: "var(--vscode-input-placeholderForeground)"
          },
          S = ["currentFile", "code", "terminal", "terminalFile", "folder", "diffToMain", "diff", "commit", "image", "docs", "composer", "pr"],
          k = !1,
          w = vt(() => {
            const T = c();
            return T === "diffToMain" || T === "diff" || T === "commit" || T === "pr" ? !!r() : T === "composer" ? !!o() : !0;
          });
        return Ie(Bt, {
          get when() {
            return w() && (d() !== void 0 || t.pillProps?.showHoverBypassData) && c() && S.includes(c()) && !GJf.includes(c()) && t.pillProps;
          },
          children: T => Ie(eeg, {
            onMouseEnter: () => i(!0),
            onMouseLeave: () => i(!1),
            get style() {
              return {
                overflow: "hidden",
                position: "relative",
                ...t.style
              };
            },
            get isHighlighted() {
              return t.isHighlighted;
            },
            get children() {
              return [Ie(Bt, {
                get when() {
                  return Kr(() => !t.hideButtons)() && (n() || t.isHighlighted);
                },
                get children() {
                  return Ie(LIl, {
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
                      return [Ie(Bt, {
                        get when() {
                          return T().onClick;
                        },
                        get children() {
                          var I = zJf(),
                            A = I.firstChild,
                            P = A.nextSibling;
                          return xM(I, "click", T().onClick), je(I, Ie(Bt, {
                            get when() {
                              return t.isHighlighted && k;
                            },
                            get children() {
                              var M = qJf();
                              return M.style.setProperty("font-size", "0.9em"), M.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), M;
                            }
                          }), null), Wn(M => {
                            var N = b,
                              O = y;
                            return M.e = Ka(I, N, M.e), M.t = Ka(A, O, M.t), M;
                          }, {
                            e: void 0,
                            t: void 0
                          }), I;
                        }
                      }), Ie(Bt, {
                        get when() {
                          return T().onRemove;
                        },
                        get children() {
                          var I = KJf(),
                            A = I.firstChild,
                            P = A.nextSibling;
                          return I.addEventListener("click", () => T().onRemove?.()), je(I, Ie(Bt, {
                            get when() {
                              return t.isHighlighted && k;
                            },
                            get children() {
                              var M = VJf();
                              return M.style.setProperty("font-size", "0.9em"), M.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), M;
                            }
                          }), null), Wn(M => {
                            var N = b,
                              O = y;
                            return M.e = Ka(I, N, M.e), M.t = Ka(A, O, M.t), M;
                          }, {
                            e: void 0,
                            t: void 0
                          }), I;
                        }
                      }), (() => {
                        var I = XJf(),
                          A = I.firstChild,
                          P = A.nextSibling;
                        return xM(I, "click", t.hidePreview), je(I, Ie(Bt, {
                          get when() {
                            return t.isHighlighted && k;
                          },
                          get children() {
                            var M = YJf();
                            return M.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), M.style.setProperty("font-size", "0.9em"), M;
                          }
                        }), null), Wn(M => {
                          var N = b,
                            O = y;
                          return M.e = Ka(I, N, M.e), M.t = Ka(A, O, M.t), M;
                        }, {
                          e: void 0,
                          t: void 0
                        }), I;
                      })()];
                    }
                  });
                }
              }), Ie(o2, {
                get children() {
                  return [Ie(Up, {
                    get when() {
                      return Kr(() => c() === "docs")() && _();
                    },
                    children: I => Ie(PJf, {
                      get selection() {
                        return I();
                      },
                      get minHeight() {
                        return t.minHeight;
                      },
                      get maxHeight() {
                        return t.maxHeight;
                      }
                    })
                  }), Ie(Up, {
                    get when() {
                      return c() === "code" || c() === "terminal";
                    },
                    get children() {
                      return Ie(CIl, {
                        get selection() {
                          return d();
                        },
                        style: {
                          "border-radius": "4px"
                        },
                        get minLines() {
                          return t.minLines;
                        },
                        get maxLines() {
                          return t.maxLines;
                        },
                        get startExpanded() {
                          return t.startExpanded;
                        }
                      });
                    }
                  }), Ie(Up, {
                    get when() {
                      return c() === "file" || c() === "terminalFile";
                    },
                    get children() {
                      return Ie(pw0, {
                        get selection() {
                          return d();
                        },
                        style: {
                          "border-radius": "4px"
                        },
                        get minLines() {
                          return t.minLines;
                        },
                        get maxLines() {
                          return t.maxLines;
                        }
                      });
                    }
                  }), Ie(Up, {
                    get when() {
                      return Kr(() => c() === "diffToMain")() && r();
                    },
                    children: I => Ie(G_s, {
                      get removeSelection() {
                        return T().onRemove ?? (() => {});
                      },
                      get diff() {
                        return I();
                      },
                      style: {
                        "border-radius": "4px"
                      },
                      get minLines() {
                        return t.minLines;
                      },
                      get maxLines() {
                        return t.maxLines;
                      }
                    })
                  }), Ie(Up, {
                    get when() {
                      return Kr(() => c() === "diff")() && r();
                    },
                    children: I => Ie(G_s, {
                      get removeSelection() {
                        return T().onRemove ?? (() => {});
                      },
                      get diff() {
                        return I();
                      },
                      style: {
                        "border-radius": "4px"
                      },
                      get minLines() {
                        return t.minLines;
                      },
                      get maxLines() {
                        return t.maxLines;
                      }
                    })
                  }), Ie(Up, {
                    get when() {
                      return Kr(() => c() === "commit")() && r();
                    },
                    children: I => Ie(G_s, {
                      get removeSelection() {
                        return T().onRemove ?? (() => {});
                      },
                      get diff() {
                        return I();
                      },
                      style: {
                        "border-radius": "4px"
                      },
                      get minLines() {
                        return t.minLines;
                      },
                      get maxLines() {
                        return t.maxLines;
                      }
                    })
                  }), Ie(Up, {
                    get when() {
                      return Kr(() => c() === "pr")() && r();
                    },
                    children: I => Ie(G_s, {
                      get removeSelection() {
                        return T().onRemove ?? (() => {});
                      },
                      get diff() {
                        return I();
                      },
                      style: {
                        "border-radius": "4px"
                      },
                      get minLines() {
                        return t.minLines;
                      },
                      get maxLines() {
                        return t.maxLines;
                      }
                    })
                  }), Ie(Up, {
                    get when() {
                      return c() === "image";
                    },
                    get children() {
                      return Ie(LJf, {
                        get image() {
                          return d();
                        }
                      });
                    }
                  }), Ie(Up, {
                    get when() {
                      return Kr(() => c() === "composer")() && o();
                    },
                    children: I => Ie(CJf, {
                      get summary() {
                        return I();
                      },
                      style: {
                        "border-radius": "4px"
                      }
                    })
                  }), Ie(Up, {
                    get when() {
                      return c() === "folder";
                    },
                    get children() {
                      return [(() => {
                        var I = q_s();
                        return I.style.setProperty("display", "flex"), I.style.setProperty("flex-direction", "column"), I.style.setProperty("gap", "3px"), I.style.setProperty("position", "relative"), I.style.setProperty("overflow", "hidden"), I.style.setProperty("padding", "0.3rem 0.5rem"), je(I, Ie(Bt, {
                          get when() {
                            return p().length > 0;
                          },
                          get fallback() {
                            return (() => {
                              var A = ZJf(),
                                P = A.firstChild,
                                M = P.firstChild;
                              return A.style.setProperty("display", "flex"), A.style.setProperty("align-items", "center"), A.style.setProperty("overflow", "hidden"), A.style.setProperty("text-overflow", "ellipsis"), A.style.setProperty("white-space", "nowrap"), P.style.setProperty("display", "flex"), P.style.setProperty("align-items", "center"), P.style.setProperty("gap", "4px"), P.style.setProperty("font-size", "12px"), M.style.setProperty("font-size", "12px"), Wn(() => Lr(M, ni.asClassName(yt.folderTwo))), A;
                            })();
                          },
                          get children() {
                            return Ie(Nu, {
                              get each() {
                                return p();
                              },
                              children: (A, P) => (() => {
                                var M = JJf(),
                                  N = M.firstChild,
                                  O = N.firstChild;
                                return M.style.setProperty("display", "flex"), M.style.setProperty("align-items", "center"), M.style.setProperty("overflow", "hidden"), M.style.setProperty("text-overflow", "ellipsis"), M.style.setProperty("white-space", "nowrap"), je(M, Ie(Nu, {
                                  get each() {
                                    return Array(P());
                                  },
                                  children: U => (() => {
                                    var j = q_s();
                                    return j.style.setProperty("margin-left", "14px"), j.style.setProperty("border-left", "1px solid var(--vscode-commandCenter-inactiveBorder)"), j.style.setProperty("display", "inline-block"), j;
                                  })()
                                }), N), N.style.setProperty("display", "flex"), N.style.setProperty("align-items", "center"), N.style.setProperty("gap", "4px"), N.style.setProperty("overflow", "hidden"), N.style.setProperty("text-overflow", "ellipsis"), N.style.setProperty("white-space", "nowrap"), N.style.setProperty("font-size", "12px"), O.style.setProperty("font-size", "12px"), je(N, A, null), Wn(U => {
                                  var j = P() === p().length - 1 ? 1 : .5,
                                    $ = P() === p().length - 1 ? void 0 : "calc(100% - " + g * P() + "px)",
                                    H = ni.asClassName(yt.folderTwo);
                                  return j !== U.e && ((U.e = j) != null ? N.style.setProperty("opacity", j) : N.style.removeProperty("opacity")), $ !== U.t && ((U.t = $) != null ? N.style.setProperty("max-width", $) : N.style.removeProperty("max-width")), H !== U.a && Lr(O, U.a = H), U;
                                }, {
                                  e: void 0,
                                  t: void 0,
                                  a: void 0
                                }), M;
                              })()
                            });
                          }
                        })), I;
                      })(), (() => {
                        var I = QJf(),
                          A = I.firstChild;
                        return Wn(() => Lr(A, `${ni.asClassName(yt.info)} context-pill-info-icon`)), I;
                      })()];
                    }
                  })];
                }
              })];
            }
          })
        });
      };
    }
  }),
  neg = L({
    "ComposerUnifiedDropdown.css"() {}
  });
function BIl(t) {
  return t.toLowerCase().replace(/-/g, ".");
}
function bw0(t) {
  const e = new Set([t]),
    n = [t];
  for (; n.length > 0;) {
    const r = n.shift();
    for (const s of ieg) {
      if (!r.endsWith(s) || r.length <= s.length) continue;
      const o = r.slice(0, -s.length);
      e.has(o) || (e.add(o), n.push(o));
    }
  }
  const i = [...e];
  return i.sort((r, s) => s.length - r.length), i;
}
function yw0(t, e) {
  const n = bw0(t);
  for (const i of n) {
    const r = e.find(s => s.name === i || s.serverModelName === i);
    if (r) return r;
  }
  for (const i of n) {
    const r = BIl(i),
      s = e.filter(o => {
        const a = BIl(o.name),
          l = o.serverModelName ? BIl(o.serverModelName) : void 0;
        return a === r || l === r;
      });
    if (s.length === 1) return s[0];
  }
}
function Sw0({
  preferredModels: t,
  fallbackModels: e
}) {
  const n = [],
    i = new Map();
  for (const r of [t, e]) for (const s of r) {
    const o = i.get(s.name);
    if (o !== void 0) {
      const a = n[o],
        l = a.clientDisplayName !== void 0 && a.clientDisplayName !== a.name,
        c = s.clientDisplayName !== void 0 && s.clientDisplayName !== s.name;
      n[o] = {
        ...a,
        clientDisplayName: l || !c ? a.clientDisplayName : s.clientDisplayName,
        serverModelName: a.serverModelName ?? s.serverModelName
      };
      continue;
    }
    i.set(s.name, n.length), n.push(s);
  }
  return n;
}
function FMn(t, e, n) {
  if (t.includes(",")) {
    const r = t.split(",").map(a => a.trim()),
      s = [...new Set(r)];
    let o = "";
    for (const a of s) {
      const l = r.filter(u => u === a).length,
        c = FMn(a, e);
      o += l > 1 ? `${l}\xD7${c}` : c, a !== s[s.length - 1] && (o += ", ");
    }
    return o;
  }
  if (t === "default") return "Auto";
  const i = n ?? t;
  if (e) {
    const r = yw0(i, e);
    if (r?.clientDisplayName) return r.clientDisplayName;
  }
  return t === "gpt-3.5-turbo" ? "gpt-3.5" : i.replace("(MAX)", "").trim();
}
var ieg,
  z_s = L({
    "modelNameDisplayLookup.js"() {
      "use strict";

      E(), ieg = ["-high-thinking", "-xhigh-fast", "-high-fast", "-low-fast", "-thinking", "-text", "-fast", "-xhigh", "-high", "-low", "-medium"];
    }
  });
function V_s(t) {
  const e = as(),
    n = vt(() => {
      if (!t.modelDetails?.modelName) return "";
      const l = Sw0({
        preferredModels: e.aiSettingsService.getAvailableModelsWithStatus({
          specificModelField: "background-composer"
        }),
        fallbackModels: e.aiSettingsService.getAllPotentialModelsWithStatus()
      });
      return FMn(t.modelDetails.modelName, l, t.baseModelId);
    }),
    i = vt(() => t.modelDetails?.maxMode === !0),
    r = vt(() => t.modelDetails?.modelName ? e.modelConfigService.doesModelSupportThinking(t.modelDetails.modelName) : !1),
    s = yt.brain,
    o = {
      "font-size": "10px",
      "flex-shrink": 0,
      "vertical-align": "middle",
      position: "relative",
      top: "-1px",
      "margin-right": "1px",
      display: "inline-flex",
      "align-items": "center",
      "justify-content": "center",
      "align-self": "center"
    },
    a = {
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis",
      "line-height": "normal",
      "max-width": "100%",
      "font-size": "12px",
      color: "var(--cursor-text-secondary)"
    };
  return (() => {
    var l = seg();
    return je(l, Ie(Bt, {
      get when() {
        return r();
      },
      get fallback() {
        return (() => {
          var c = jIl(),
            u = c.firstChild;
          return c.style.setProperty("overflow", "hidden"), c.style.setProperty("text-overflow", "ellipsis"), c.style.setProperty("white-space", "nowrap"), c.style.setProperty("max-width", "100%"), c.style.setProperty("display", "flex"), c.style.setProperty("align-items", "baseline"), c.style.setProperty("gap", "2px"), je(u, n), je(c, Ie(Bt, {
            get when() {
              return i() && n() !== "Auto" && !t.hideMaxBadge;
            },
            get children() {
              return UIl();
            }
          }), null), Wn(d => Ka(u, {
            ...a
          }, d)), c;
        })();
      },
      get children() {
        var c = jIl(),
          u = c.firstChild;
        return c.style.setProperty("overflow", "hidden"), c.style.setProperty("display", "inline-flex"), c.style.setProperty("gap", "2px"), c.style.setProperty("align-items", "baseline"), je(c, Ie(Bt, {
          get when() {
            return !t.hideMaxBadge;
          },
          get children() {
            var d = reg();
            return Ka(d, o), Wn(() => Lr(d, `${ni.asClassName(s)}`)), d;
          }
        }), u), je(u, n), je(c, Ie(Bt, {
          get when() {
            return Kr(() => !!(i() && !t.hideMaxBadge))() && n() !== "Auto";
          },
          get children() {
            return UIl();
          }
        }), null), Wn(d => Ka(u, {
          ...a
        }, d)), c;
      }
    })), Wn(c => {
      var u = `model-name-display ${t.class || ""}`,
        d = {
          display: "inline-flex",
          "align-items": "baseline",
          gap: "2px",
          "min-width": 0,
          "max-width": "100%",
          overflow: "hidden",
          ...t.style
        };
      return u !== c.e && Lr(l, c.e = u), c.t = Ka(l, d, c.t), c;
    }, {
      e: void 0,
      t: void 0
    }), l;
  })();
}
var reg,
  UIl,
  jIl,
  seg,
  BMn = L({
    "ModelNameDisplay.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), na(), neg(), Vo(), z_s(), z_s(), reg = Ct("<span>"), UIl = Ct('<span class="max-badge !text-[9px]">MAX'), jIl = Ct("<div><span class=truncate-x>"), seg = Ct("<div>");
    }
  });
function kw0(t, e) {
  const n = e.toLowerCase(),
    i = t.toLowerCase();
  let r = 0;
  for (let s = 0; s < i.length; s++) if (i[s] === n[r] && r++, r === n.length) return !0;
  return !1;
}
function KMi(t, e, n = !0) {
  e = e.toLowerCase();
  const r = t.toLowerCase().split(" ").map(s => s === e ? 4 : e.startsWith(s) ? 3 : e.includes(s) ? 2 : kw0(e, s) ? 1 : 0);
  return n ? r.some(s => s === 0) ? 0 : Math.max(...r) : r.reduce((s, o) => s + o, 0) / r.length;
}
async function ww0(t, e) {
  return (await Promise.all(t.map(async i => {
    try {
      return (await e.fileService.exists(i.uri)) ? i : null;
    } catch (r) {
      return console.error(`Error checking file existence: ${r}`), null;
    }
  }))).filter(i => i !== null);
}
function Cw0(t, e) {
  let n = [];
  for (let i of e) {
    const r = t.workspaceContextService.asRelativePath(i);
    if (!r) continue;
    let s = r.split("/");
    for (let o = 1; o < s.length; o++) {
      const a = s.slice(0, o).join("/");
      a !== "/" && a !== "" && n.push(st.parse(a));
    }
  }
  return n = [...new Set(n.map(i => i.toString()))].map(i => st.parse(i)), n;
}
function oeg(t) {
  const e = t;
  return !!e.picks && e.additionalPicks instanceof Promise;
}
function UMn(t) {
  const e = t;
  return Array.isArray(e.items);
}
function K_s(t) {
  return (UMn(t) ? t.items : t).map(n => n.type === void 0 ? n.resource : void 0).filter(n => n !== void 0);
}
var Y_s,
  $Il = L({
    "utils.js"() {
      "use strict";

      E(), Sn(), Y_s = (t => (t[t.None = 0] = "None", t[t.NoncontiguousSubstring = 1] = "NoncontiguousSubstring", t[t.Substring = 2] = "Substring", t[t.StartsWith = 3] = "StartsWith", t[t.Exact = 4] = "Exact", t))(Y_s || {});
    }
  });
function jMn() {
  const t = as(),
    e = Hp(),
    n = o => {
      e.set(HIl, o);
    },
    i = () => {
      const o = t.themeService.getFileIconTheme();
      n(o.hasFileIcons);
    };
  i();
  const r = ja(e, HIl),
    s = t.themeService.onDidFileIconThemeChange(() => {
      i();
    });
  return Zn(() => s.dispose()), r;
}
var HIl,
  $Mn = L({
    "useIsUsingFileIconTheme.js"() {
      "use strict";

      E(), Fm(), _i(), Vo(), o_(), HIl = ys(!1);
    }
  });
function aeg(t) {
  const e = t.replace(/\\/g, "/"),
    n = e.startsWith("//"),
    i = e.replace(/\/{2,}/g, "/");
  return n ? `/${i}` : i;
}
function WIl(t) {
  const e = aeg(t);
  return e === "/" ? e : e.endsWith("/") ? e.slice(0, -1) : e;
}
function GIl(t, e, n) {
  const i = e?.gitWorktree?.worktreePath;
  if (!i) return !0;
  const r = WIl(i),
    s = t.scheme === Mt.file,
    o = t.scheme === Mt.vscodeRemote;
  if (!s && !o) return !0;
  const a = mlt(t, e, n),
    l = WIl(o ? a.path : a.fsPath);
  return l === r || l.startsWith(r + "/");
}
function leg({
  fsPath: t,
  worktreeRoot: e
}) {
  const n = WIl(e),
    r = aeg(t).replace(/\/$/, "");
  if (r === n) {
    const s = n.split("/");
    return s[s.length - 1] || n;
  }
  return r.startsWith(n + "/") ? r.slice(n.length + 1) : t;
}
var ceg = L({
  "mentionFileEligibility.js"() {
    "use strict";

    E(), Yi(), JCe();
  }
});
function X_s(t) {
  return qxi(t) ? Ukf(t) : SEt(t) ? AVk(t) : mRn(t) || zxi(t) || Vxi(t) ? Ukf(t) : Bkf(t);
}
function Tw0({
  file: t,
  score: e,
  deps: n,
  sizeBytes: i
}) {
  const r = n.composerData?.gitWorktree?.worktreePath,
    s = Ta(t);
  let o = s;
  s === "SKILL.md" && (o = X_s(t.fsPath));
  const a = r ? mlt(t, n.composerData, n.workspaceContextService) : t,
    l = Dc(a),
    c = r ? leg({
      fsPath: l.fsPath,
      worktreeRoot: r
    }) : n.workspaceContextService.asRelativePath(l);
  return new aT(o, () => n.isUsingFileIconTheme() ? Ie(AMe, {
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
    var u = ueg();
    return Wn(() => Lr(u, ni.asClassName(yt.file))), u;
  })(), ro.file, e, {
    uri: a
  }, void 0, c, void 0, void 0, i);
}
var ueg,
  Ew0 = L({
    "buildFileMentionOption.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), vs(), Rr(), na(), xw(), JCe(), ceg(), CVe(), UY(), ueg = Ct("<i>");
    }
  }),
  deg,
  heg,
  Iw0 = L({
    "cmdKDefinitionsMentionsHandler.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _W(), vs(), na(), ta(), UY(), deg = Ct("<i>"), heg = new aT("Definitions", () => (() => {
        var t = deg();
        return Wn(() => Lr(t, ni.asClassName(yt.symbolTypeParameter))), t;
      })(), {
        case: "simple_mentions_handler",
        contextIntent: () => ({
          uuid: xi(),
          type: rO.USER_ADDED,
          intent: {
            case: "cmdKDefinitions",
            value: {}
          }
        })
      }, 9.7);
    }
  }),
  peg,
  meg,
  xw0 = L({
    "chatHistoryMentionsHandler.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _W(), vs(), na(), ta(), UY(), peg = Ct("<i>"), meg = new aT("Chat", () => (() => {
        var t = peg();
        return Wn(() => Lr(t, ni.asClassName(yt.commentDiscussion))), t;
      })(), {
        case: "simple_mentions_handler",
        contextIntent: () => ({
          uuid: xi(),
          type: rO.USER_ADDED,
          intent: {
            case: "chatHistory",
            value: {}
          }
        })
      }, 9.7);
    }
  }),
  feg,
  Aw0 = L({
    "mentionsHandlerRegistry.js"() {
      "use strict";

      E(), Iw0(), xw0(), feg = {
        cmdKDefinitions: {
          typeaheadOption: heg
        },
        chatHistory: {
          typeaheadOption: meg
        }
      };
    }
  });
function geg(t, e, n) {
  const i = [e, ...n].map(r => KMi(t, r, !1));
  return Math.max(...i);
}