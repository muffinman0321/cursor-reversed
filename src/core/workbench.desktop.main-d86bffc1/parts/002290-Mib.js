function Mib(e) {
  const t = xr(),
    n = Ug();
  let i;
  const r = $a(n, zHo),
    s = B => n.set(zHo, B),
    o = $a(n, KHo),
    a = B => n.set(KHo, B),
    c = $a(n, YHo),
    l = B => n.set(YHo, B);
  let u;
  const h = B => {
      a(B), e.onFileListRef?.(B), u && u.setMultiDiffRef(B);
    },
    p = B => {
      l(B);
    },
    g = new on();
  Rn(() => {
    g.dispose();
  });
  const f = B => {
    B ? (o()?.expandAllGroups(), g.value = BF(() => {
      o()?.expandAll(), c()?.expandAll();
    }, void 0, rn)) : (o()?.collapseAll(), o()?.collapseAllGroups(), c()?.collapseAll()), e.onExpandCollapseAll?.(B);
  };
  n.set(Ipr, yr(() => e.defaultGroupingMode ?? "files"));
  const v = $a(n, Ipr),
    b = B => n.set(Ipr, B),
    y = B => {
      b(B), e.onGroupingModeChange?.(B);
    },
    w = He(() => e.showGroupBySelector && e.resourceGroups ? v() === "conversation" ? "grouped" : "flat" : e.listType ?? "flat"),
    E = He(() => w() === "grouped" && !!e.resourceGroups && e.resourceGroups.length > 0),
    x = He(() => E() && !!e.secondarySectionResources && e.secondarySectionResources.length > 0),
    A = new cve({
      forceIntegerValues: !0,
      smoothScrollDuration: 0,
      scheduleAtNextAnimationFrame: B => E_(Ii(i), B)
    }),
    [M] = tIe(t.reviewChangesService.effectiveDiffViewMode),
    D = He(() => `cursor-diff-${M()}`);
  Rn(() => {
    A.dispose();
  });
  const L = () => {
      e.onScroll?.();
    },
    O = He(() => e.showGroupBySelector && !!e.resourceGroups?.length || E()),
    F = He(() => e.showGroupBySelector && v() === "files" ? "Files" : e.groupedSectionTitle),
    H = () => {
      const B = () => !!e.showGroupBySelector && !!e.resourceGroups?.length;
      return (() => {
        var G = gSp(),
          j = G.firstChild;
        return Fe(G, _e(Dt, {
          get when() {
            return B();
          },
          get fallback() {
            return _e(Dt, {
              get when() {
                return Wr(() => !!O())() && F();
              },
              get children() {
                var q = fSp();
                return Fe(q, F), q;
              }
            });
          },
          get children() {
            var q = mSp(),
              z = q.firstChild,
              Y = z.nextSibling,
              Z = Y.firstChild;
            return z.addEventListener("click", () => y("files")), Y.addEventListener("click", () => y("conversation")), Fe(Y, () => e.conversationCount ?? e.resourceGroups?.length ?? 0, Z), Dn(X => {
              var K = `cursor-blame-tab ${v() === "files" ? "active" : ""}`,
                Q = `cursor-blame-tab ${v() === "conversation" ? "active" : ""}`;
              return K !== X.e && Ki(z, X.e = K), Q !== X.t && Ki(Y, X.t = Q), X;
            }, {
              e: void 0,
              t: void 0
            }), q;
          }
        }), j), j.style.setProperty("margin-left", "auto"), j.style.setProperty("display", "flex"), j.style.setProperty("align-items", "center"), j.style.setProperty("gap", "8px"), Fe(j, _e(fib, {
          diffViewMode: M,
          onExpandStateChange: q => {
            f(q.state === "expanded");
          },
          get additionalActions() {
            return e.ellipsisAdditionalActions;
          }
        })), G;
      })();
    };
  return (() => {
    var B = bSp(),
      G = B.firstChild,
      j = G.firstChild,
      q = j.nextSibling,
      z = G.nextSibling;
    return ou(Y => {
      i = Y, e.containerRef?.(Y);
    }, B), Fe(B, _e(Dt, {
      get when() {
        return e.mountedEditors;
      },
      get fallback() {
        return _e(pib, {
          containerRef: () => i,
          scrollableRef: () => A,
          contentSelectors: ".app-layout-multi-diff-root"
        });
      },
      get children() {
        return _e(Dbp, {
          containerRef: () => i,
          get mountedEditors() {
            return e.mountedEditors;
          },
          get multiDiffRef() {
            return o();
          },
          onWidgetCreated: Y => {
            u = Y;
            const Z = o();
            Z && Y.setMultiDiffRef(Z), e.onFindWidgetCreated?.(Y);
          }
        });
      }
    }), G), Fe(j, () => e.actionBarLeft()), Fe(q, () => e.actionBarRight?.()), Fe(z, _e(Dt, {
      get when() {
        return e.error;
      },
      get children() {
        var Y = vSp(),
          Z = Y.firstChild;
        return Fe(Z, () => e.error), Y;
      }
    }), null), Fe(z, _e(Dt, {
      get when() {
        return !e.error && e.isLoading;
      },
      get children() {
        var Y = _Sp();
        return Fe(Y, _e(Sst, {
          size: 20
        })), Y;
      }
    }), null), Fe(z, _e(Dt, {
      get when() {
        return !e.error && !e.isLoading;
      },
      get children() {
        return _e(Dt, {
          get when() {
            return D();
          },
          keyed: !0,
          get children() {
            return _e(V8, {
              disableAutoSizing: !0,
              scrollingDirection: "vertical",
              scrollable: A,
              style: {
                height: "100%",
                "overflow-x": "clip"
              },
              nonReactiveElementOptions: {
                useShadows: !1,
                mouseWheelSmoothScroll: !1
              },
              childStyle: {
                padding: "0px 32px",
                overflowX: "clip"
              },
              innerContainerClass: "app-layout-multi-diff-root external-scroll",
              setInnerContainerRef: s,
              onScroll: L,
              get children() {
                return [_e(xib, {
                  get title() {
                    return e.title;
                  },
                  get summary() {
                    return e.summary;
                  },
                  get summaryMaxHeight() {
                    return e.summaryMaxHeight;
                  },
                  get summaryIsTrusted() {
                    return e.summaryIsTrusted;
                  },
                  get resources() {
                    return e.resources;
                  },
                  get prStatus() {
                    return e.status;
                  },
                  get authorInfo() {
                    return e.authorInfo;
                  },
                  get tabs() {
                    return e.tabs;
                  },
                  get isLoading() {
                    return e.isLoading;
                  },
                  get prUrl() {
                    return e.prUrl;
                  },
                  get rightTitleElement() {
                    return e.rightTitleElement;
                  },
                  get rightTabsElement() {
                    return e.rightTabsElement;
                  },
                  get additionalMetaSections() {
                    return e.additionalMetaSections;
                  },
                  get onOpenUrl() {
                    return e.onOpenUrl;
                  },
                  get onOpenPreviewLink() {
                    return e.onOpenPreviewLink;
                  }
                }), _e(Dt, {
                  get when() {
                    return e.showAlternateView && e.alternateView;
                  },
                  get fallback() {
                    return _e(Dt, {
                      get when() {
                        return !e.hideFileList;
                      },
                      get fallback() {
                        return _e(Dt, {
                          get when() {
                            return e.beforeFilesContent;
                          },
                          get children() {
                            return e.beforeFilesContent();
                          }
                        });
                      },
                      get children() {
                        return [_e(Dt, {
                          get when() {
                            return e.beforeFilesContent;
                          },
                          get children() {
                            return e.beforeFilesContent();
                          }
                        }), Wr(() => H()), _e(Dt, {
                          get when() {
                            return E();
                          },
                          get fallback() {
                            return _e(vpr, {
                              listType: "flat",
                              get resources() {
                                return e.resources;
                              },
                              emptyMessage: "No changes",
                              getShowKeep: () => !1,
                              getShowUndo: () => !1,
                              get diffViewMode() {
                                return M();
                              },
                              scrollable: A,
                              containerRef: r,
                              get defaultCollapsed() {
                                return e.defaultCollapsed;
                              },
                              get onDiffEditorMount() {
                                return e.onDiffEditorMount;
                              },
                              get onDiffEditorUnmount() {
                                return e.onDiffEditorUnmount;
                              },
                              readonly: !0,
                              showGlyphMargin: !0,
                              ref: h,
                              get skipComposerContext() {
                                return e.skipComposerContext;
                              }
                            });
                          },
                          get children() {
                            return _e(vpr, {
                              listType: "grouped",
                              get groups() {
                                return e.resourceGroups.map(Y => ({
                                  title: Y.title,
                                  description: Y.description,
                                  resources: [...Y.resources]
                                }));
                              },
                              emptyMessage: "No changes",
                              getShowKeep: () => !1,
                              getShowUndo: () => !1,
                              get diffViewMode() {
                                return M();
                              },
                              scrollable: A,
                              containerRef: r,
                              get defaultCollapsed() {
                                return e.defaultCollapsed;
                              },
                              get onDiffEditorMount() {
                                return e.onDiffEditorMount;
                              },
                              get onDiffEditorUnmount() {
                                return e.onDiffEditorUnmount;
                              },
                              readonly: !0,
                              showGlyphMargin: !0,
                              ref: h,
                              get skipComposerContext() {
                                return e.skipComposerContext;
                              }
                            });
                          }
                        }), _e(Dt, {
                          get when() {
                            return x();
                          },
                          get children() {
                            return [_e(Dt, {
                              get when() {
                                return e.secondarySectionTitle;
                              },
                              get children() {
                                var Y = ySp(),
                                  Z = Y.firstChild;
                                return Fe(Z, () => e.secondarySectionTitle), Y;
                              }
                            }), _e(vpr, {
                              listType: "flat",
                              get resources() {
                                return e.secondarySectionResources;
                              },
                              emptyMessage: "No changes",
                              getShowKeep: () => !1,
                              getShowUndo: () => !1,
                              get diffViewMode() {
                                return M();
                              },
                              scrollable: A,
                              containerRef: r,
                              defaultCollapsed: !0,
                              get onDiffEditorMount() {
                                return e.onDiffEditorMount;
                              },
                              get onDiffEditorUnmount() {
                                return e.onDiffEditorUnmount;
                              },
                              readonly: !0,
                              showGlyphMargin: !0,
                              ref: p,
                              get skipComposerContext() {
                                return e.skipComposerContext;
                              }
                            })];
                          }
                        })];
                      }
                    });
                  },
                  get children() {
                    return e.alternateView();
                  }
                }), _e(Dt, {
                  get when() {
                    return e.afterFilesContent;
                  },
                  get children() {
                    return e.afterFilesContent();
                  }
                })];
              }
            });
          }
        });
      }
    }), null), B;
  })();
}
var mSp,
  gSp,
  fSp,
  vSp,
  _Sp,
  bSp,
  ySp,
  zHo,
  KHo,
  YHo,
  Ipr,
  Dib = W({
    "CursorDiffPane.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Jt(), ro(), JZ(), we(), A5(), xae(), ho(), gib(), b_(), SH(), iIt(), WHo(), vib(), Cbp(), Obp(), kHo(), Rib(), mHo(), mSp = Et("<div class=cursor-blame-tabs><button>All Changes</button><button> Chats"), gSp = Et("<div class=cursor-blame-section-header><div>"), fSp = Et("<div class=cursor-blame-section-title>"), vSp = Et("<div class=agent-layout-multi-diff-error-container><span>"), _Sp = Et("<div class=agent-layout-multi-diff-loading-container>"), bSp = Et('<div class="agent-layout-multi-diff-container agent-layout"tabindex=0><div class=review-pr-action-bar><div class=review-pr-action-bar-left></div><div class=review-pr-action-bar-right></div></div><div class=agent-layout-multi-diff-content-area>'), ySp = Et("<div class=cursor-blame-section-header><div class=cursor-blame-section-title>"), zHo = To(void 0), KHo = To(void 0), YHo = To(void 0), Ipr = To("files");
    }
  });
function XHo(e) {
  return !e || e === ESp;
}
function SSp(e) {
  const t = e.inspect("cursor.blame.hoverDelay"),
    n = t.workspaceFolderValue ?? t.workspaceValue ?? t.userRemoteValue ?? t.userLocalValue ?? t.userValue;
  if (n !== void 0) return n;
  const i = e.getValue("editor.hover.delay") ?? 300;
  return Math.max(i, 500);
}
function Pib(e) {
  if (!e) return e;
  let t = e.replace(/!\[([^\[\]]*(?:\[[^\]]*\][^\[\]]*)*)\]\(([^\)]+)\)/g, (n, i, r) => `[${i && i.trim() ? i.trim() : "View image"}](${r})`);
  return t = t.replace(/<picture[^>]*>[\s\S]*?<source[^>]*srcset=["']([^"']+)["'][^>]*>[\s\S]*?<\/picture>/gi, (n, i) => `[View image](${i.split(/[\s,]/)[0]})`), t = t.replace(/<picture[^>]*>[\s\S]*?<img[^>]*src=["']([^"']+)["'][^>]*>[\s\S]*?<\/picture>/gi, (n, i) => `[View image](${i})`), t = t.replace(/<img[^>]*src=["']([^"']+)["'][^>]*alt=["']([^"']*)["'][^>]*\/?>/gi, (n, i, r) => `[${r && r.trim() ? r.trim() : "View image"}](${i})`), t = t.replace(/<img[^>]*alt=["']([^"']*)["'][^>]*src=["']([^"']+)["'][^>]*\/?>/gi, (n, i, r) => `[${i && i.trim() ? i.trim() : "View image"}](${r})`), t = t.replace(/<img[^>]*src=["']([^"']+)["'][^>]*\/?>/gi, (n, i) => `[View image](${i})`), t;
}
function kSp(e) {
  if (e.includes("github")) try {
    let t = e;
    t.match(/^[^@]+@[^:]+:/) ? t = t.replace(/^[^@]+@([^:]+):/, "https://$1/") : t.startsWith("ssh://") && (t = t.replace(/^ssh:\/\/[^@]+@([^/:]+)(:\d+)?\//, "https://$1/"));
    const n = new URL(t);
    return n.hostname.includes("github") ? n.hostname : void 0;
  } catch {
    const t = e.match(/(?:https?:\/\/|ssh:\/\/)?(?:[^@]+@)?([^/:]+)/),
      n = t ? t[1] : void 0;
    return n && n.includes("github") ? n : void 0;
  }
}
function Lib(e, t) {
  const n = kSp(e);
  if (!n) return;
  const i = fcr(e);
  if (i) return `https://${n}/${i}/commit/${t}`;
}
function YdC(e) {
  return e;
}
function xpr(e) {
  if (e) return e.scheme === ft.file ? e.fsPath : e.path;
}
async function Nib(e, t) {
  if (e.scheme !== ft.file && e.scheme !== ft.vscodeRemote) return;
  const n = xpr(fl(e));
  if (n !== void 0) try {
    return await t(n);
  } catch {
    return;
  }
}
function Oib(e) {
  const t = wSp({
    repoRoot: e.repoRoot,
    fileUri: e.fileUri,
    workspaceRelativePath: e.workspaceRelativePath
  });
  return {
    cwd: t?.cwd ?? xpr(e.workspaceFolderUri) ?? "",
    path: t?.path ?? ""
  };
}
function wSp(e) {
  const t = Bib(e.repoRoot, e.fileUri),
    n = t && !t.startsWith("..") ? t : e.workspaceRelativePath;
  if (n) return {
    path: n.replace(/\\/g, "/").replace(/^\//, ""),
    cwd: Fib(e.repoRoot, e.fileUri)
  };
}
function Fib(e, t) {
  if (e !== void 0) return t.scheme !== ft.file ? e.replace(/\\/g, "/") : e;
}
function Bib(e, t) {
  if (e) {
    if (t.scheme === ft.vscodeRemote) {
      const n = e.replace(/\\/g, "/").replace(/\/+$/, ""),
        i = t.path,
        r = `${n}/`;
      return i.startsWith(r) ? i.slice(r.length) : void 0;
    }
    return VO(Ae.file(e), t);
  }
}
var CSp,
  TSp,
  Apr,
  Uib,
  $ib,
  Hib,
  ESp,
  Rpr = W({
    "cursorBlameUtils.js"() {
      "use strict";

      I(), hi(), Ui(), Qt(), brt(), CSp = 60, TSp = CSp * 60, Apr = TSp * 24, Uib = Apr * 7, $ib = Apr * 30, Hib = Apr * 365, ESp = "0000000000000000000000000000000000000000";
    }
  }),
  Wib = W({
    "cursorBlamePane.css"() {}
  });
function Gib(e) {
  const t = [],
    n = [];
  let i = 1,
    r = 1;
  for (const a of e) {
    let c = a.newStart,
      l = a.oldStart;
    for (const u of a.changes) (u.type === "add" || u.type === "normal") && (t.push({
      editorLine: i,
      absoluteFileLine: c
    }), i++, c++), (u.type === "del" || u.type === "normal") && (n.push({
      editorLine: r,
      absoluteFileLine: l
    }), r++, l++);
  }
  const s = new Map();
  for (const a of t) s.set(a.absoluteFileLine, a.editorLine);
  const o = new Map();
  for (const a of n) o.set(a.absoluteFileLine, a.editorLine);
  return {
    absoluteToEditor: s,
    absoluteToOriginalEditor: o
  };
}
function ISp(e, t) {
  const n = t.absoluteToEditor.get(e.start),
    i = t.absoluteToEditor.get(e.end);
  if (n !== void 0 && i !== void 0) return {
    start: n,
    end: i
  };
  let r, s;
  for (let o = e.start; o <= e.end; o++) {
    const a = t.absoluteToEditor.get(o);
    a !== void 0 && (r === void 0 && (r = a), s = a);
  }
  if (r !== void 0 && s !== void 0) return {
    start: r,
    end: s
  };
}
function jib(e, t, n) {
  const i = document.createElement("div");
  i.className = "contribution-tooltip";
  const r = document.createElement("div");
  r.className = "contribution-tooltip__dot-container";
  const s = document.createElement("div");
  s.className = `contribution-tooltip__dot ${n}`, r.appendChild(s);
  const o = document.createElement("div");
  o.className = "contribution-tooltip__body";
  const a = document.createElement("span");
  a.className = "contribution-tooltip__label", a.textContent = e;
  const c = document.createElement("span");
  return c.className = "contribution-tooltip__percent", c.textContent = `${t.toFixed(0)}%`, o.appendChild(a), o.appendChild(c), i.appendChild(r), i.appendChild(o), i;
}
function Vib(e) {
  const [t, n] = $t(null),
    {
      showHover: i,
      hideHover: r
    } = SB(0),
    s = He(() => {
      if (!e.stats) return [];
      const p = e.stats,
        g = [];
      Math.floor(p.humanPercent) >= 1 && g.push({
        type: "human",
        percent: p.humanPercent,
        label: "human",
        displayLabel: e.author || "Human"
      }), Math.floor(p.tabPercent) >= 1 && g.push({
        type: "tab",
        percent: p.tabPercent,
        label: "tab",
        displayLabel: "Tab"
      });
      const f = [...p.agentByModel].sort((y, w) => w.percent - y.percent);
      f.slice(0, 3).filter(y => y.percent >= 1).forEach((y, w) => {
        const E = IXt(y.model === "unknown" ? "Agent" : y.model, e.availableModels);
        g.push({
          type: "model",
          percent: y.percent,
          label: `model-${w}`,
          displayLabel: E,
          modelIndex: w,
          model: y.model
        });
      });
      const b = f.slice(3).reduce((y, w) => y + w.percent, 0);
      return b >= 1 && g.push({
        type: "other",
        percent: b,
        label: "other",
        displayLabel: "Other"
      }), g.sort((y, w) => w.percent - y.percent).slice(0, 5);
    }),
    o = He(() => {
      const g = s().reduce((f, v) => f + v.percent, 0);
      return g > 0 ? 100 / g : 1;
    }),
    a = p => p.type === "human" ? "human" : p.type === "other" ? "other" : p.type === "tab" ? "tab" : {
      model: p.model,
      index: p.modelIndex
    },
    c = p => {
      const g = t();
      return g === null ? !1 : p === "tab" || p === "human" || p === "other" ? g === p : typeof g == "object" && typeof p == "object" ? g.model === p.model && g.index === p.index : !1;
    },
    l = p => p.type === "human" ? "human" : p.type === "tab" ? "tab" : p.type === "other" ? "other" : `model-${p.modelIndex}`,
    u = (p, g, f) => {
      n(f);
      const v = l(g),
        b = jib(g.displayLabel, g.percent, v),
        y = p.currentTarget;
      i({
        content: b,
        target: y,
        appearance: {
          compact: !0,
          showPointer: !1
        },
        additionalClasses: ["contribution-tooltip-container"],
        position: {
          hoverPosition: 2
        }
      });
    },
    h = () => {
      n(null), r();
    };
  return _e(Dt, {
    get when() {
      return !e.isLoading && e.stats;
    },
    keyed: !0,
    children: p => (() => {
      var g = xSp(),
        f = g.firstChild,
        v = f.nextSibling,
        b = v.firstChild;
      return b.addEventListener("mouseleave", h), Fe(b, _e(Nm, {
        get each() {
          return s();
        },
        children: y => {
          const w = a(y);
          return (() => {
            var E = ASp();
            return E.addEventListener("mouseenter", x => u(x, y, w)), Dn(x => {
              var A = `smart-review-panel__agent-segment ${y.label} ${t() !== null && !c(w) ? "dimmed" : ""}`,
                M = `${y.percent * o()}%`;
              return A !== x.e && Ki(E, x.e = A), M !== x.t && ((x.t = M) != null ? E.style.setProperty("width", M) : E.style.removeProperty("width")), x;
            }, {
              e: void 0,
              t: void 0
            }), E;
          })();
        }
      })), g;
    })()
  });
}
function qib(e, t, n, i) {
  const r = t.filter(c => c.operationType !== "deletion"),
    s = t.filter(c => c.operationType === "deletion"),
    o = [],
    a = [];
  for (const c of e) {
    let l = c.newStart,
      u = c.oldStart;
    for (const h of c.changes) {
      const p = h.content.substring(1);
      h.type === "normal" ? (o.push(p), a.push(p), l++, u++) : h.type === "add" ? (r.some(f => l >= f.start && l <= f.end) ? a.push(p) : n || (o.push(p), a.push(p)), l++) : h.type === "del" && (s.some(f => u >= f.start && u <= f.end) ? o.push(p) : i || (o.push(p), a.push(p)), u++);
    }
  }
  return {
    filteredOriginal: n || o.length === 0 ? "" : o.join(`
`) + `
`,
    filteredModified: i || a.length === 0 ? "" : a.join(`
`) + `
`
  };
}
function zib(e, t, n) {
  if (!e || !e.rangeAnnotations) return [];
  const i = new Map();
  for (const r of e.rangeAnnotations) for (const s of r.groups) if (s.conversationId === t && s.ranges.length > 0) {
    const o = r.filePath,
      a = o.replace(/^\//, "").replace(/\\/g, "/"),
      c = n.get(a) || Array.from(n.entries()).find(([u]) => a.endsWith(u) || u.endsWith(a))?.[1];
    let l = i.get(o);
    l || (l = {
      filePath: o,
      ranges: []
    }, i.set(o, l));
    for (const u of s.ranges) {
      let h, p;
      if (c) {
        const g = s.operationType === "deletion" ? c.absoluteToOriginalEditor : c.absoluteToEditor;
        if (h = g.get(u.start), p = g.get(u.end), h === void 0) for (let f = u.start; f >= 1; f--) {
          const v = g.get(f);
          if (v !== void 0) {
            h = v;
            break;
          }
        }
        if (p === void 0) for (let f = u.end; f >= u.start; f--) {
          const v = g.get(f);
          if (v !== void 0) {
            p = v;
            break;
          }
        }
      }
      l.ranges.push({
        start: u.start,
        end: u.end,
        operationType: s.operationType,
        editorStart: h,
        editorEnd: p
      });
    }
  }
  return Array.from(i.values());
}
function Kib(e) {
  return !!(e.title || e.tldr || e.overview || e.summaryBullets.length > 0);
}
function Yib(e) {
  return e.title ? e.title.toLowerCase().includes("tab request") : !1;
}
function Xib(e, t) {
  if (!e || !e.rangeAnnotations) return 0;
  let n = 0;
  for (const i of e.rangeAnnotations) for (const r of i.groups) if (r.conversationId === t) for (const s of r.ranges) n += s.end - s.start + 1;
  return n;
}