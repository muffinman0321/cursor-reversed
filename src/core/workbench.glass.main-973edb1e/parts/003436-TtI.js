function TtI(t) {
  const e = as(),
    n = Hp();
  let i;
  const r = ja(n, RIb),
    s = O => n.set(RIb, O),
    o = ja(n, PIb),
    a = O => n.set(PIb, O),
    l = ja(n, MIb),
    c = O => n.set(MIb, O);
  let u;
  const d = O => {
      a(O), t.onFileListRef?.(O), u && u.setMultiDiffRef(O);
    },
    h = O => {
      c(O);
    },
    p = new ei();
  Zn(() => {
    p.dispose();
  });
  const f = O => {
    O ? (o()?.expandAllGroups(), p.value = H1(() => {
      o()?.expandAll(), l()?.expandAll();
    }, void 0, Ut)) : (o()?.collapseAll(), o()?.collapseAllGroups(), l()?.collapseAll()), t.onExpandCollapseAll?.(O);
  };
  n.set(eGc, ws(() => t.defaultGroupingMode ?? "files"));
  const g = ja(n, eGc),
    _ = O => n.set(eGc, O),
    b = O => {
      _(O), t.onGroupingModeChange?.(O);
    },
    y = vt(() => t.showGroupBySelector && t.resourceGroups ? g() === "conversation" ? "grouped" : "flat" : t.listType ?? "flat"),
    S = vt(() => y() === "grouped" && !!t.resourceGroups && t.resourceGroups.length > 0),
    k = vt(() => S() && !!t.secondarySectionResources && t.secondarySectionResources.length > 0),
    w = new S6e({
      forceIntegerValues: !0,
      smoothScrollDuration: 0,
      scheduleAtNextAnimationFrame: O => sT(Qr(i), O)
    }),
    [T] = UVe(e.reviewChangesService.effectiveDiffViewMode),
    I = vt(() => `cursor-diff-${T()}`);
  Zn(() => {
    w.dispose();
  });
  const A = () => {
      t.onScroll?.();
    },
    P = vt(() => t.showGroupBySelector && !!t.resourceGroups?.length || S()),
    M = vt(() => t.showGroupBySelector && g() === "files" ? "Files" : t.groupedSectionTitle),
    N = () => {
      const O = () => !!t.showGroupBySelector && !!t.resourceGroups?.length;
      return (() => {
        var U = btI(),
          j = U.firstChild;
        return je(U, Ie(Bt, {
          get when() {
            return O();
          },
          get fallback() {
            return Ie(Bt, {
              get when() {
                return Kr(() => !!P())() && M();
              },
              get children() {
                var $ = ytI();
                return je($, M), $;
              }
            });
          },
          get children() {
            var $ = _tI(),
              H = $.firstChild,
              W = H.nextSibling,
              z = W.firstChild;
            return H.addEventListener("click", () => b("files")), W.addEventListener("click", () => b("conversation")), je(W, () => t.conversationCount ?? t.resourceGroups?.length ?? 0, z), Wn(K => {
              var G = `cursor-blame-tab ${g() === "files" ? "active" : ""}`,
                Y = `cursor-blame-tab ${g() === "conversation" ? "active" : ""}`;
              return G !== K.e && Lr(H, K.e = G), Y !== K.t && Lr(W, K.t = Y), K;
            }, {
              e: void 0,
              t: void 0
            }), $;
          }
        }), j), j.style.setProperty("margin-left", "auto"), j.style.setProperty("display", "flex"), j.style.setProperty("align-items", "center"), j.style.setProperty("gap", "8px"), je(j, Ie(zeI, {
          diffViewMode: T,
          onExpandStateChange: $ => {
            f($.state === "expanded");
          },
          get additionalActions() {
            return t.ellipsisAdditionalActions;
          }
        })), U;
      })();
    };
  return (() => {
    var O = wtI(),
      U = O.firstChild,
      j = U.firstChild,
      $ = j.nextSibling,
      H = U.nextSibling;
    return td(W => {
      i = W, t.containerRef?.(W);
    }, O), je(O, Ie(Bt, {
      get when() {
        return t.mountedEditors;
      },
      get fallback() {
        return Ie(GeI, {
          containerRef: () => i,
          scrollableRef: () => w,
          contentSelectors: ".app-layout-multi-diff-root"
        });
      },
      get children() {
        return Ie(Ipv, {
          containerRef: () => i,
          get mountedEditors() {
            return t.mountedEditors;
          },
          get multiDiffRef() {
            return o();
          },
          onWidgetCreated: W => {
            u = W;
            const z = o();
            z && W.setMultiDiffRef(z), t.onFindWidgetCreated?.(W);
          }
        });
      }
    }), U), je(j, () => t.actionBarLeft()), je($, () => t.actionBarRight?.()), je(H, Ie(Bt, {
      get when() {
        return t.error;
      },
      get children() {
        var W = StI(),
          z = W.firstChild;
        return je(z, () => t.error), W;
      }
    }), null), je(H, Ie(Bt, {
      get when() {
        return !t.error && t.isLoading;
      },
      get children() {
        var W = ktI();
        return je(W, Ie(MDe, {
          size: 20
        })), W;
      }
    }), null), je(H, Ie(Bt, {
      get when() {
        return !t.error && !t.isLoading;
      },
      get children() {
        return Ie(Bt, {
          get when() {
            return I();
          },
          keyed: !0,
          get children() {
            return Ie(gI, {
              disableAutoSizing: !0,
              scrollingDirection: "vertical",
              scrollable: w,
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
              onScroll: A,
              get children() {
                return [Ie(gtI, {
                  get title() {
                    return t.title;
                  },
                  get summary() {
                    return t.summary;
                  },
                  get summaryMaxHeight() {
                    return t.summaryMaxHeight;
                  },
                  get summaryIsTrusted() {
                    return t.summaryIsTrusted;
                  },
                  get resources() {
                    return t.resources;
                  },
                  get prStatus() {
                    return t.status;
                  },
                  get authorInfo() {
                    return t.authorInfo;
                  },
                  get tabs() {
                    return t.tabs;
                  },
                  get isLoading() {
                    return t.isLoading;
                  },
                  get prUrl() {
                    return t.prUrl;
                  },
                  get rightTitleElement() {
                    return t.rightTitleElement;
                  },
                  get rightTabsElement() {
                    return t.rightTabsElement;
                  },
                  get additionalMetaSections() {
                    return t.additionalMetaSections;
                  },
                  get onOpenUrl() {
                    return t.onOpenUrl;
                  },
                  get onOpenPreviewLink() {
                    return t.onOpenPreviewLink;
                  }
                }), Ie(Bt, {
                  get when() {
                    return t.showAlternateView && t.alternateView;
                  },
                  get fallback() {
                    return Ie(Bt, {
                      get when() {
                        return !t.hideFileList;
                      },
                      get fallback() {
                        return Ie(Bt, {
                          get when() {
                            return t.beforeFilesContent;
                          },
                          get children() {
                            return t.beforeFilesContent();
                          }
                        });
                      },
                      get children() {
                        return [Ie(Bt, {
                          get when() {
                            return t.beforeFilesContent;
                          },
                          get children() {
                            return t.beforeFilesContent();
                          }
                        }), Kr(() => N()), Ie(Bt, {
                          get when() {
                            return S();
                          },
                          get fallback() {
                            return Ie(pAs, {
                              listType: "flat",
                              get resources() {
                                return t.resources;
                              },
                              emptyMessage: "No changes",
                              getShowKeep: () => !1,
                              getShowUndo: () => !1,
                              get diffViewMode() {
                                return T();
                              },
                              scrollable: w,
                              containerRef: r,
                              get defaultCollapsed() {
                                return t.defaultCollapsed;
                              },
                              get onDiffEditorMount() {
                                return t.onDiffEditorMount;
                              },
                              get onDiffEditorUnmount() {
                                return t.onDiffEditorUnmount;
                              },
                              readonly: !0,
                              showGlyphMargin: !0,
                              ref: d,
                              get skipComposerContext() {
                                return t.skipComposerContext;
                              }
                            });
                          },
                          get children() {
                            return Ie(pAs, {
                              listType: "grouped",
                              get groups() {
                                return t.resourceGroups.map(W => ({
                                  title: W.title,
                                  description: W.description,
                                  resources: [...W.resources]
                                }));
                              },
                              emptyMessage: "No changes",
                              getShowKeep: () => !1,
                              getShowUndo: () => !1,
                              get diffViewMode() {
                                return T();
                              },
                              scrollable: w,
                              containerRef: r,
                              get defaultCollapsed() {
                                return t.defaultCollapsed;
                              },
                              get onDiffEditorMount() {
                                return t.onDiffEditorMount;
                              },
                              get onDiffEditorUnmount() {
                                return t.onDiffEditorUnmount;
                              },
                              readonly: !0,
                              showGlyphMargin: !0,
                              ref: d,
                              get skipComposerContext() {
                                return t.skipComposerContext;
                              }
                            });
                          }
                        }), Ie(Bt, {
                          get when() {
                            return k();
                          },
                          get children() {
                            return [Ie(Bt, {
                              get when() {
                                return t.secondarySectionTitle;
                              },
                              get children() {
                                var W = CtI(),
                                  z = W.firstChild;
                                return je(z, () => t.secondarySectionTitle), W;
                              }
                            }), Ie(pAs, {
                              listType: "flat",
                              get resources() {
                                return t.secondarySectionResources;
                              },
                              emptyMessage: "No changes",
                              getShowKeep: () => !1,
                              getShowUndo: () => !1,
                              get diffViewMode() {
                                return T();
                              },
                              scrollable: w,
                              containerRef: r,
                              defaultCollapsed: !0,
                              get onDiffEditorMount() {
                                return t.onDiffEditorMount;
                              },
                              get onDiffEditorUnmount() {
                                return t.onDiffEditorUnmount;
                              },
                              readonly: !0,
                              showGlyphMargin: !0,
                              ref: h,
                              get skipComposerContext() {
                                return t.skipComposerContext;
                              }
                            })];
                          }
                        })];
                      }
                    });
                  },
                  get children() {
                    return t.alternateView();
                  }
                }), Ie(Bt, {
                  get when() {
                    return t.afterFilesContent;
                  },
                  get children() {
                    return t.afterFilesContent();
                  }
                })];
              }
            });
          }
        });
      }
    }), null), O;
  })();
}
uFi(), Uhv(), BF(), FF(), E(), Yi(), Rr(), Sn(), Glt();
var EtI = 60,
  ItI = EtI * 60,
  tGc = ItI * 24,
  vHR = tGc * 7,
  _HR = tGc * 30,
  bHR = tGc * 365,
  xtI = "0000000000000000000000000000000000000000";
function nGc(t) {
  return !t || t === xtI;
}
function DIb(t) {
  const e = t.inspect("cursor.blame.hoverDelay"),
    n = e.workspaceFolderValue ?? e.workspaceValue ?? e.userRemoteValue ?? e.userLocalValue ?? e.userValue;
  if (n !== void 0) return n;
  const i = t.getValue("editor.hover.delay") ?? 300;
  return Math.max(i, 500);
}
function AtI(t) {
  if (!t) return t;
  let e = t.replace(/!\[([^\[\]]*(?:\[[^\]]*\][^\[\]]*)*)\]\(([^\)]+)\)/g, (n, i, r) => `[${i && i.trim() ? i.trim() : "View image"}](${r})`);
  return e = e.replace(/<picture[^>]*>[\s\S]*?<source[^>]*srcset=["']([^"']+)["'][^>]*>[\s\S]*?<\/picture>/gi, (n, i) => `[View image](${i.split(/[\s,]/)[0]})`), e = e.replace(/<picture[^>]*>[\s\S]*?<img[^>]*src=["']([^"']+)["'][^>]*>[\s\S]*?<\/picture>/gi, (n, i) => `[View image](${i})`), e = e.replace(/<img[^>]*src=["']([^"']+)["'][^>]*alt=["']([^"']*)["'][^>]*\/?>/gi, (n, i, r) => `[${r && r.trim() ? r.trim() : "View image"}](${i})`), e = e.replace(/<img[^>]*alt=["']([^"']*)["'][^>]*src=["']([^"']+)["'][^>]*\/?>/gi, (n, i, r) => `[${i && i.trim() ? i.trim() : "View image"}](${r})`), e = e.replace(/<img[^>]*src=["']([^"']+)["'][^>]*\/?>/gi, (n, i) => `[View image](${i})`), e;
}
function NIb(t) {
  if (t.includes("github")) try {
    let e = t;
    e.match(/^[^@]+@[^:]+:/) ? e = e.replace(/^[^@]+@([^:]+):/, "https://$1/") : e.startsWith("ssh://") && (e = e.replace(/^ssh:\/\/[^@]+@([^/:]+)(:\d+)?\//, "https://$1/"));
    const n = new URL(e);
    return n.hostname.includes("github") ? n.hostname : void 0;
  } catch {
    const e = t.match(/(?:https?:\/\/|ssh:\/\/)?(?:[^@]+@)?([^/:]+)/),
      n = e ? e[1] : void 0;
    return n && n.includes("github") ? n : void 0;
  }
}
function RtI(t, e) {
  const n = NIb(t);
  if (!n) return;
  const i = HPi(t);
  if (i) return `https://${n}/${i}/commit/${e}`;
}
function yHR(t) {
  return t;
}
function LIb(t) {
  if (t) return t.scheme === Mt.file ? t.fsPath : t.path;
}
async function PtI(t, e) {
  if (t.scheme !== Mt.file && t.scheme !== Mt.vscodeRemote) return;
  const n = LIb(Dc(t));
  if (n !== void 0) try {
    return await e(n);
  } catch {
    return;
  }
}
function MtI(t) {
  const e = OIb({
    repoRoot: t.repoRoot,
    fileUri: t.fileUri,
    workspaceRelativePath: t.workspaceRelativePath
  });
  return {
    cwd: e?.cwd ?? LIb(t.workspaceFolderUri) ?? "",
    path: e?.path ?? ""
  };
}
function OIb(t) {
  const e = NtI(t.repoRoot, t.fileUri),
    n = e && !e.startsWith("..") ? e : t.workspaceRelativePath;
  if (n) return {
    path: n.replace(/\\/g, "/").replace(/^\//, ""),
    cwd: DtI(t.repoRoot, t.fileUri)
  };
}
function DtI(t, e) {
  if (t !== void 0) return e.scheme !== Mt.file ? t.replace(/\\/g, "/") : t;
}
function NtI(t, e) {
  if (t) {
    if (e.scheme === Mt.vscodeRemote) {
      const n = t.replace(/\\/g, "/").replace(/\/+$/, ""),
        i = e.path,
        r = `${n}/`;
      return i.startsWith(r) ? i.slice(r.length) : void 0;
    }
    return hD(st.file(t), e);
  }
}
var LtI = Ct('<div class="smart-review-panel__meta-section smart-review-panel__agent-contribution-section"><span class=smart-review-panel__changes-label>Contributions</span><div class="smart-review-panel__meta-section-content smart-review-panel__agent-content"><div class=smart-review-panel__agent-bar>'),
  OtI = Ct("<div>"),
  FtI = Ct("<div class=cursor-blame-large-commit-banner><span></span><span>Large commit (<!> files). Diffs load when expanded."),
  BtI = Ct("<div class=review-pr-branch-name-container><span class=review-pr-commit-ref><span></span><span>"),
  UtI = Ct("<button class=cursor-blame-open-github-button><span>Open in GitHub</span><span>");
function jtI(t) {
  const e = [],
    n = [];
  let i = 1,
    r = 1;
  for (const a of t) {
    let l = a.newStart,
      c = a.oldStart;
    for (const u of a.changes) (u.type === "add" || u.type === "normal") && (e.push({
      editorLine: i,
      absoluteFileLine: l
    }), i++, l++), (u.type === "del" || u.type === "normal") && (n.push({
      editorLine: r,
      absoluteFileLine: c
    }), r++, c++);
  }
  const s = new Map();
  for (const a of e) s.set(a.absoluteFileLine, a.editorLine);
  const o = new Map();
  for (const a of n) o.set(a.absoluteFileLine, a.editorLine);
  return {
    absoluteToEditor: s,
    absoluteToOriginalEditor: o
  };
}
function FIb(t, e) {
  const n = e.absoluteToEditor.get(t.start),
    i = e.absoluteToEditor.get(t.end);
  if (n !== void 0 && i !== void 0) return {
    start: n,
    end: i
  };
  let r, s;
  for (let o = t.start; o <= t.end; o++) {
    const a = e.absoluteToEditor.get(o);
    a !== void 0 && (r === void 0 && (r = a), s = a);
  }
  if (r !== void 0 && s !== void 0) return {
    start: r,
    end: s
  };
}
function $tI(t, e, n) {
  const i = document.createElement("div");
  i.className = "contribution-tooltip";
  const r = document.createElement("div");
  r.className = "contribution-tooltip__dot-container";
  const s = document.createElement("div");
  s.className = `contribution-tooltip__dot ${n}`, r.appendChild(s);
  const o = document.createElement("div");
  o.className = "contribution-tooltip__body";
  const a = document.createElement("span");
  a.className = "contribution-tooltip__label", a.textContent = t;
  const l = document.createElement("span");
  return l.className = "contribution-tooltip__percent", l.textContent = `${e.toFixed(0)}%`, o.appendChild(a), o.appendChild(l), i.appendChild(r), i.appendChild(o), i;
}
function HtI(t) {
  const [e, n] = Yt(null),
    {
      showHover: i,
      hideHover: r
    } = OF(0),
    s = vt(() => {
      if (!t.stats) return [];
      const h = t.stats,
        p = [];
      Math.floor(h.humanPercent) >= 1 && p.push({
        type: "human",
        percent: h.humanPercent,
        label: "human",
        displayLabel: t.author || "Human"
      }), Math.floor(h.tabPercent) >= 1 && p.push({
        type: "tab",
        percent: h.tabPercent,
        label: "tab",
        displayLabel: "Tab"
      });
      const f = [...h.agentByModel].sort((b, y) => y.percent - b.percent);
      f.slice(0, 3).filter(b => b.percent >= 1).forEach((b, y) => {
        const S = FMn(b.model === "unknown" ? "Agent" : b.model, t.availableModels);
        p.push({
          type: "model",
          percent: b.percent,
          label: `model-${y}`,
          displayLabel: S,
          modelIndex: y,
          model: b.model
        });
      });
      const _ = f.slice(3).reduce((b, y) => b + y.percent, 0);
      return _ >= 1 && p.push({
        type: "other",
        percent: _,
        label: "other",
        displayLabel: "Other"
      }), p.sort((b, y) => y.percent - b.percent).slice(0, 5);
    }),
    o = vt(() => {
      const p = s().reduce((f, g) => f + g.percent, 0);
      return p > 0 ? 100 / p : 1;
    }),
    a = h => h.type === "human" ? "human" : h.type === "other" ? "other" : h.type === "tab" ? "tab" : {
      model: h.model,
      index: h.modelIndex
    },
    l = h => {
      const p = e();
      return p === null ? !1 : h === "tab" || h === "human" || h === "other" ? p === h : typeof p == "object" && typeof h == "object" ? p.model === h.model && p.index === h.index : !1;
    },
    c = h => h.type === "human" ? "human" : h.type === "tab" ? "tab" : h.type === "other" ? "other" : `model-${h.modelIndex}`,
    u = (h, p, f) => {
      n(f);
      const g = c(p),
        _ = $tI(p.displayLabel, p.percent, g),
        b = h.currentTarget;
      i({
        content: _,
        target: b,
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
    d = () => {
      n(null), r();
    };
  return Ie(Bt, {
    get when() {
      return !t.isLoading && t.stats;
    },
    keyed: !0,
    children: h => (() => {
      var p = LtI(),
        f = p.firstChild,
        g = f.nextSibling,
        _ = g.firstChild;
      return _.addEventListener("mouseleave", d), je(_, Ie(Nu, {
        get each() {
          return s();
        },
        children: b => {
          const y = a(b);
          return (() => {
            var S = OtI();
            return S.addEventListener("mouseenter", k => u(k, b, y)), Wn(k => {
              var w = `smart-review-panel__agent-segment ${b.label} ${e() !== null && !l(y) ? "dimmed" : ""}`,
                T = `${b.percent * o()}%`;
              return w !== k.e && Lr(S, k.e = w), T !== k.t && ((k.t = T) != null ? S.style.setProperty("width", T) : S.style.removeProperty("width")), k;
            }, {
              e: void 0,
              t: void 0
            }), S;
          })();
        }
      })), p;
    })()
  });
}
function WtI(t, e, n, i) {
  const r = e.filter(l => l.operationType !== "deletion"),
    s = e.filter(l => l.operationType === "deletion"),
    o = [],
    a = [];
  for (const l of t) {
    let c = l.newStart,
      u = l.oldStart;
    for (const d of l.changes) {
      const h = d.content.substring(1);
      d.type === "normal" ? (o.push(h), a.push(h), c++, u++) : d.type === "add" ? (r.some(f => c >= f.start && c <= f.end) ? a.push(h) : n || (o.push(h), a.push(h)), c++) : d.type === "del" && (s.some(f => u >= f.start && u <= f.end) ? o.push(h) : i || (o.push(h), a.push(h)), u++);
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
function GtI(t, e, n) {
  if (!t || !t.rangeAnnotations) return [];
  const i = new Map();
  for (const r of t.rangeAnnotations) for (const s of r.groups) if (s.conversationId === e && s.ranges.length > 0) {
    const o = r.filePath,
      a = o.replace(/^\//, "").replace(/\\/g, "/"),
      l = n.get(a) || Array.from(n.entries()).find(([u]) => a.endsWith(u) || u.endsWith(a))?.[1];
    let c = i.get(o);
    c || (c = {
      filePath: o,
      ranges: []
    }, i.set(o, c));
    for (const u of s.ranges) {
      let d, h;
      if (l) {
        const p = s.operationType === "deletion" ? l.absoluteToOriginalEditor : l.absoluteToEditor;
        if (d = p.get(u.start), h = p.get(u.end), d === void 0) for (let f = u.start; f >= 1; f--) {
          const g = p.get(f);
          if (g !== void 0) {
            d = g;
            break;
          }
        }
        if (h === void 0) for (let f = u.end; f >= u.start; f--) {
          const g = p.get(f);
          if (g !== void 0) {
            h = g;
            break;
          }
        }
      }
      c.ranges.push({
        start: u.start,
        end: u.end,
        operationType: s.operationType,
        editorStart: d,
        editorEnd: h
      });
    }
  }
  return Array.from(i.values());
}
var qtI = 3,
  Usn = new Map(),
  ztI = t => {
    const e = Usn.get(t);
    if (e) return Usn.delete(t), Usn.set(t, e), e;
  },
  VtI = (t, e) => {
    if (Usn.set(t, e), Usn.size > qtI) {
      const n = Usn.keys().next();
      n.done || Usn.delete(n.value);
    }
  };
function KtI(t) {
  return !!(t.title || t.tldr || t.overview || t.summaryBullets.length > 0);
}
function YtI(t) {
  return t.title ? t.title.toLowerCase().includes("tab request") : !1;
}
function XtI(t, e) {
  if (!t || !t.rangeAnnotations) return 0;
  let n = 0;
  for (const i of t.rangeAnnotations) for (const r of i.groups) if (r.conversationId === e) for (const s of r.ranges) n += s.end - s.start + 1;
  return n;
}