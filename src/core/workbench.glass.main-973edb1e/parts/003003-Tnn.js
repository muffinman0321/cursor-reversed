function Tnn({
  children: t,
  className: e,
  style: n
}) {
  return IQC("div", {
    className: e,
    style: {
      display: "flex",
      flexDirection: "column",
      width: "100%",
      boxSizing: "border-box",
      alignItems: "flex-start",
      ...n
    },
    children: t
  });
}
var i7s = L({
  "gallerySection.react.js"() {
    "use strict";

    E();
  }
});
function gk(t) {
  return (() => {
    var e = Z0_();
    return je(e, () => t.children), Wn(n => {
      var i = {
          display: "flex",
          "flex-direction": "column",
          width: "100%",
          "box-sizing": "border-box",
          "align-items": "flex-start",
          ...t.style
        },
        r = [t.class].join(" ");
      return n.e = Ka(e, i, n.e), r !== n.t && Lr(e, n.t = r), n;
    }, {
      e: void 0,
      t: void 0
    }), e;
  })();
}
var Z0_,
  vk = L({
    "gallerySection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Z0_ = Ct("<div>");
    }
  }),
  J0_,
  ew_,
  xQC = L({
    "AnyrunSetupUISection.js"() {
      "use strict";

      E(), ut(), ut(), _i(), Yis(), Vo(), W1(), vk(), J0_ = Ct("<h3>Anyrun Setup UI"), ew_ = () => {
        const t = as();
        return tu(() => {
          t.commandService.executeCommand(Kis);
        }), Ie(gk, {
          title: "Anyrun Setup UI",
          class: "flex flex-col gap-2 !items-center justify-center w-full box-borders",
          get children() {
            return [J0_(), Ie(dl, {
              onClick: () => {
                t.commandService.executeCommand(Kis);
              },
              children: "Show Modal"
            })];
          }
        });
      };
    }
  });
function AQC() {
  const t = {
      isHighlighted: !1,
      isInNavigationMode: !1,
      onClick: () => {},
      onMouseEnter: () => {},
      onMouseLeave: () => {}
    },
    e = [{
      title: "Normal - Unselected",
      props: {
        id: "tab-1",
        name: "Refactor authentication system",
        isSelected: !1,
        timestamp: Date.now() - 1e3 * 60 * 5
      }
    }, {
      title: "Normal - Selected",
      props: {
        id: "tab-2",
        name: "Add user profile settings",
        isSelected: !0,
        timestamp: Date.now() - 1e3 * 60 * 30
      }
    }, {
      title: "Highlighted (navigation)",
      props: {
        id: "tab-3",
        name: "Fix database migration",
        isSelected: !1,
        isHighlighted: !0,
        isInNavigationMode: !0,
        timestamp: Date.now() - 1e3 * 60 * 60 * 2
      }
    }, {
      title: "With Unread Indicator",
      props: {
        id: "tab-4",
        name: "Implement OAuth integration",
        isSelected: !1,
        isUnread: !0,
        timestamp: Date.now() - 1e3 * 60 * 15
      }
    }, {
      title: "Draft State",
      props: {
        id: "tab-5",
        name: "Start new feature...",
        isSelected: !1,
        isDraft: !0,
        timestamp: Date.now() - 1e3 * 60
      }
    }, {
      title: "Archived",
      props: {
        id: "tab-6",
        name: "Old feature prototype",
        isSelected: !1,
        isArchived: !0,
        timestamp: Date.now() - 1e3 * 60 * 60 * 24 * 7
      }
    }, {
      title: "With Diff Stats (Medium)",
      props: {
        id: "tab-7",
        name: "Update authentication flow",
        isSelected: !1,
        showDiffStats: !0,
        addedLines: 245,
        removedLines: 128,
        filesChangedCount: 8,
        timestamp: Date.now() - 1e3 * 60 * 45
      }
    }, {
      title: "With Diff Stats (Small)",
      props: {
        id: "tab-8",
        name: "Fix typo in README",
        isSelected: !1,
        showDiffStats: !0,
        addedLines: 3,
        removedLines: 2,
        filesChangedCount: 1,
        timestamp: Date.now() - 1e3 * 60 * 10
      }
    }, {
      title: "With Diff Stats (Large)",
      props: {
        id: "tab-9",
        name: "Complete redesign of UI components",
        isSelected: !1,
        showDiffStats: !0,
        addedLines: 1247,
        removedLines: 856,
        filesChangedCount: 23,
        timestamp: Date.now() - 1e3 * 60 * 60 * 3
      }
    }, {
      title: "Cloud Agent",
      props: {
        id: "tab-10",
        name: "Migrate to new authentication system",
        isSelected: !1,
        showCloudIcon: !0,
        showDiffStats: !0,
        addedLines: 156,
        removedLines: 89,
        filesChangedCount: 12,
        timestamp: Date.now() - 1e3 * 60 * 90
      }
    }, {
      title: "Worktree Composer",
      props: {
        id: "tab-11",
        name: "Implement new feature branch",
        isSelected: !1,
        showWorktreeIcon: !0,
        showDiffStats: !0,
        addedLines: 342,
        removedLines: 128,
        filesChangedCount: 18,
        timestamp: Date.now() - 1e3 * 60 * 60
      }
    }, {
      title: "Best-of-N (3x)",
      props: {
        id: "tab-12",
        name: "Optimize database queries",
        isSelected: !1,
        showSubcomposerIcon: "3 models",
        modelCount: 3,
        showDiffStats: !0,
        addedLines: 89,
        removedLines: 45,
        filesChangedCount: 7,
        timestamp: Date.now() - 1e3 * 60 * 120
      }
    }, {
      title: "With Plan",
      props: {
        id: "tab-13",
        name: "Add payment processing",
        isSelected: !1,
        showPlanIcon: "Payment Integration Plan",
        showDiffStats: !0,
        addedLines: 523,
        removedLines: 12,
        filesChangedCount: 15,
        timestamp: Date.now() - 1e3 * 60 * 60 * 4
      }
    }, {
      title: "Generating (with action)",
      props: {
        id: "tab-14",
        name: "Refactoring user service",
        isSelected: !1,
        isGenerating: !0,
        currentAction: "Analyzing codebase...",
        timestamp: Date.now() - 1e3 * 30
      }
    }, {
      title: "All Icons Combined",
      props: {
        id: "tab-15",
        name: "Complex multi-agent refactor",
        isSelected: !1,
        showCloudIcon: !0,
        showWorktreeIcon: !0,
        showSubcomposerIcon: "3 models",
        modelCount: 3,
        showDiffStats: !0,
        addedLines: 456,
        removedLines: 234,
        filesChangedCount: 19,
        timestamp: Date.now() - 1e3 * 60 * 60 * 6
      }
    }];
  return Ie(gk, {
    style: {
      padding: "20px",
      gap: "32px"
    },
    get children() {
      var n = tw_(),
        i = n.firstChild,
        r = i.nextSibling,
        s = r.firstChild,
        o = s.nextSibling,
        a = r.nextSibling,
        l = a.firstChild,
        c = l.nextSibling,
        u = a.nextSibling,
        d = u.firstChild,
        h = d.nextSibling,
        p = u.nextSibling,
        f = p.firstChild,
        g = f.nextSibling,
        _ = g.firstChild,
        b = _.firstChild,
        y = b.nextSibling,
        S = _.nextSibling,
        k = S.firstChild,
        w = k.nextSibling;
      return o.style.setProperty("width", "300px"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "column"), o.style.setProperty("gap", "4px"), je(o, Ie(Nu, {
        each: e,
        children: T => (() => {
          var I = r7s(),
            A = I.firstChild;
          return je(A, () => T.title), je(I, Ie($Ke, p1(t, () => T.props, {
            isCompact: !1
          })), null), I;
        })()
      })), c.style.setProperty("width", "300px"), c.style.setProperty("display", "flex"), c.style.setProperty("flex-direction", "column"), c.style.setProperty("gap", "4px"), je(c, Ie(Nu, {
        each: e,
        children: T => (() => {
          var I = r7s(),
            A = I.firstChild;
          return je(A, () => T.title), je(I, Ie($Ke, p1(t, () => T.props, {
            isCompact: !0
          })), null), I;
        })()
      })), h.style.setProperty("width", "200px"), h.style.setProperty("display", "flex"), h.style.setProperty("flex-direction", "column"), h.style.setProperty("gap", "4px"), je(h, Ie(Nu, {
        get each() {
          return e.slice(0, 4);
        },
        children: T => (() => {
          var I = r7s(),
            A = I.firstChild;
          return je(A, () => T.title), je(I, Ie($Ke, p1(t, () => T.props, {
            isCompact: !0
          })), null), I;
        })()
      })), y.style.setProperty("width", "280px"), y.style.setProperty("display", "flex"), y.style.setProperty("flex-direction", "column"), y.style.setProperty("gap", "4px"), je(y, Ie($Ke, p1(t, {
        id: "matrix-1",
        name: "Example agent task",
        isSelected: !1,
        isCompact: !1,
        get timestamp() {
          return Date.now() - 1e3 * 60 * 5;
        }
      })), null), je(y, Ie($Ke, p1(t, {
        id: "matrix-2",
        name: "Example agent task",
        isSelected: !0,
        isCompact: !1,
        get timestamp() {
          return Date.now() - 1e3 * 60 * 5;
        }
      })), null), je(y, Ie($Ke, p1(t, {
        id: "matrix-3",
        name: "Example agent task",
        isSelected: !1,
        isHighlighted: !0,
        isInNavigationMode: !0,
        isCompact: !1,
        get timestamp() {
          return Date.now() - 1e3 * 60 * 5;
        }
      })), null), w.style.setProperty("width", "280px"), w.style.setProperty("display", "flex"), w.style.setProperty("flex-direction", "column"), w.style.setProperty("gap", "4px"), je(w, Ie($Ke, p1(t, {
        id: "matrix-compact-1",
        name: "Example agent task",
        isSelected: !1,
        isCompact: !0,
        get timestamp() {
          return Date.now() - 1e3 * 60 * 5;
        }
      })), null), je(w, Ie($Ke, p1(t, {
        id: "matrix-compact-2",
        name: "Example agent task",
        isSelected: !0,
        isCompact: !0,
        get timestamp() {
          return Date.now() - 1e3 * 60 * 5;
        }
      })), null), je(w, Ie($Ke, p1(t, {
        id: "matrix-compact-3",
        name: "Example agent task",
        isSelected: !1,
        isHighlighted: !0,
        isInNavigationMode: !0,
        isCompact: !0,
        get timestamp() {
          return Date.now() - 1e3 * 60 * 5;
        }
      })), null), n;
    }
  });
}
var tw_,
  r7s,
  RQC = L({
    "AgentTabsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), Gbv(), vk(), tw_ = Ct('<div class="flex flex-col gap-8 w-full"><div class="flex flex-col gap-4"><h1 class="text-[20px] font-bold">Agent Tabs Gallery</h1><p class="text-[14px] opacity-70">Visual reference for all agent tab variants and states</p></div><div class="flex flex-col gap-6"><h2 class="text-[16px] font-semibold">Full Width (2 lines)</h2><div></div></div><div class="flex flex-col gap-6"><h2 class="text-[16px] font-semibold">Compact Mode (1 line)</h2><div></div></div><div class="flex flex-col gap-6"><h2 class="text-[16px] font-semibold">Narrow Sidebar (200px)</h2><div></div></div><div class="flex flex-col gap-6"><h2 class="text-[16px] font-semibold">States Comparison Matrix</h2><div class="flex gap-8"><div class="flex flex-col gap-2"><div class="text-[12px] font-semibold mb-2">Full Width</div><div></div></div><div class="flex flex-col gap-2"><div class="text-[12px] font-semibold mb-2">Compact</div><div>'), r7s = Ct('<div class="flex flex-col gap-1"><div class="text-[11px] opacity-50 px-1">');
    }
  });
import { useCallback as nw_, useMemo as Hwc } from "./react-runtime/react/esm-index-production.js";
import { jsx as Wwc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function PQC({
  rawText: t,
  finished: e = !0,
  bcId: n,
  class: i,
  videoAnnotations: r,
  fetchBytesReactive: s,
  resolveUrlReactive: o,
  getBytesReactive: a,
  services: l,
  showLinkFavicons: c = !1,
  codeBlockWordWrap: u = !1,
  composerServices: d,
  rootStyle: h
}) {
  const p = nw_((y, S) => {
      l.viewImages(y.map(k => ({
        src: k.resolvedUrl,
        alt: k.alt,
        path: k.artifactPath
      })), S, {
        bcId: n
      });
    }, [n, l]),
    f = nw_((y, S, k) => {
      const w = r?.get(k),
        T = w ? L7a(w) : S,
        I = k.split(/[/\\]/).pop() || k;
      l.playVideo({
        videoUrl: y,
        chapters: T,
        annotation: w,
        title: I,
        bcId: n,
        absolutePath: k
      });
    }, [n, l, r]),
    g = Hwc(() => Rlf(t), [t]),
    _ = Hwc(() => G8l({
      resolveUrlReactive: o,
      fetchBytesReactive: s,
      getBytesReactive: a,
      onView: p,
      onPlay: f,
      copyToClipboard: d?.copyToClipboard,
      openPreview: l.openPreview
    }), [s, o, a, p, f, d?.copyToClipboard, l.openPreview]),
    b = Hwc(() => d ?? {
      goToDefinition: () => {},
      openFile: () => {},
      openExternal: () => {},
      applyEdit: () => {},
      openLink: () => {},
      tryOpenAsWorkspaceFile: () => {},
      copyToClipboard: () => {}
    }, [d]);
  return Wwc(q8l, {
    children: Wwc(eEs.Provider, {
      value: r,
      children: Wwc(zq0, {
        allowHtml: !0,
        class: i,
        codeBlockWordWrap: u,
        customComponents: _,
        finished: e,
        rawText: g,
        rootStyle: h,
        services: b,
        showLinkFavicons: c
      })
    })
  });
}
var MQC = L({
  "ArtifactMarkdownRenderer.react.js"() {
    "use strict";

    E(), lp(), Rt(), m6i(), fzg();
  }
});
function DQC(t) {
  const e = as(),
    n = vt(() => Alf(t.markdown)),
    i = vt(() => {
      const l = t.textSizeScale;
      if (l !== void 0) return {
        fontSize: `${l}em`,
        lineHeight: "1.5"
      };
    }),
    r = {
      resolveArtifactUrl: (l, c) => e.artifactCacheService.resolveArtifactUrl(l, c),
      ...vmv(e)
    },
    {
      resolveUrlReactive: s,
      fetchBytesReactive: o,
      getBytesReactive: a
    } = _mv(e, () => t.bcId);
  return Ie(iw_, {
    get bcId() {
      return t.bcId;
    },
    get class() {
      return t.class;
    },
    get codeBlockWordWrap() {
      return t.codeBlockWordWrap;
    },
    get composerServices() {
      return t.composerServices;
    },
    get finished() {
      return t.finished;
    },
    fetchBytesReactive: o,
    getBytesReactive: a,
    get rawText() {
      return n();
    },
    resolveUrlReactive: s,
    get rootStyle() {
      return i();
    },
    services: r,
    get showLinkFavicons() {
      return t.showLinkFavicons;
    },
    get videoAnnotations() {
      return t.videoAnnotations;
    }
  });
}
var iw_,
  NQC = L({
    "ArtifactMarkdownRenderer.js"() {
      "use strict";

      E(), ut(), _i(), lp(), MQC(), Pw(), Vo(), kmv(), iw_ = tx(PQC);
    }
  });
function LQC() {
  const t = Hp(),
    [e, n] = Yt(t.get(O9n));
  Zn(t.sub(O9n, () => n(t.get(O9n))));
  const i = g => t.set(O9n, g),
    [r, s] = Yt(t.get(F9n));
  Zn(t.sub(F9n, () => s(t.get(F9n))));
  const o = g => t.set(F9n, g),
    [a, l] = Yt(t.get(zji));
  Zn(t.sub(zji, () => l(t.get(zji))));
  const c = g => t.set(zji, g),
    [u, d] = Yt(t.get(B9n));
  Zn(t.sub(B9n, () => d(t.get(B9n))));
  const h = g => t.set(B9n, g),
    p = () => {
      t.set(mw_);
    },
    f = g => {
      g.key === "Enter" && (g.preventDefault(), p());
    };
  return Ie(gk, {
    title: "Artifact Markdown Renderer",
    style: {
      display: "flex",
      "flex-direction": "column",
      gap: "16px",
      padding: "16px",
      height: "100%",
      "box-sizing": "border-box",
      overflow: "auto"
    },
    get children() {
      return [(() => {
        var g = rw_(),
          _ = g.firstChild,
          b = _.nextSibling;
        return g.style.setProperty("margin-bottom", "8px"), _.style.setProperty("margin", "0 0 8px 0"), _.style.setProperty("font-size", "18px"), _.style.setProperty("font-weight", "600"), _.style.setProperty("color", "var(--vscode-foreground)"), b.style.setProperty("margin", "0"), b.style.setProperty("opacity", "0.7"), b.style.setProperty("font-size", "13px"), b.style.setProperty("color", "var(--vscode-descriptionForeground)"), g;
      })(), (() => {
        var g = sw_(),
          _ = g.firstChild;
        return g.style.setProperty("display", "flex"), g.style.setProperty("gap", "8px"), g.style.setProperty("align-items", "center"), g.style.setProperty("flex-wrap", "wrap"), _.addEventListener("keydown", f), _.addEventListener("input", b => i(b.currentTarget.value)), _.style.setProperty("flex", "1"), _.style.setProperty("min-width", "200px"), _.style.setProperty("padding", "8px 12px"), _.style.setProperty("background-color", "var(--vscode-input-background)"), _.style.setProperty("color", "var(--vscode-input-foreground)"), _.style.setProperty("border", "1px solid var(--vscode-input-border)"), _.style.setProperty("border-radius", "4px"), _.style.setProperty("font-size", "13px"), _.style.setProperty("font-family", "var(--vscode-editor-font-family)"), _.style.setProperty("box-sizing", "border-box"), je(g, Ie(dl, {
          onClick: p,
          variant: "primary",
          get disabled() {
            return !e().trim();
          },
          children: "Set bcId"
        }), null), je(g, Ie(dl, {
          onClick: () => h(!t.get(B9n)),
          variant: "secondary",
          get children() {
            return u() ? "Hide Comparison" : "Show Comparison";
          }
        }), null), Wn(() => _.value = e()), g;
      })(), Ie(Bt, {
        get when() {
          return r();
        },
        get children() {
          var g = ow_(),
            _ = g.firstChild,
            b = _.nextSibling,
            y = b.nextSibling;
          return g.style.setProperty("padding", "8px 12px"), g.style.setProperty("background-color", "var(--vscode-textBlockQuote-background)"), g.style.setProperty("border-left", "3px solid var(--vscode-textBlockQuote-border)"), g.style.setProperty("font-size", "13px"), g.style.setProperty("color", "var(--vscode-foreground)"), y.style.setProperty("font-family", "var(--vscode-editor-font-family)"), y.style.setProperty("background-color", "var(--vscode-textCodeBlock-background)"), y.style.setProperty("padding", "2px 6px"), y.style.setProperty("border-radius", "3px"), je(y, r), je(g, Ie(dl, {
            onClick: () => o(null),
            variant: "secondary",
            style: {
              "margin-left": "12px"
            },
            children: "Clear"
          }), null), g;
        }
      }), (() => {
        var g = aw_(),
          _ = g.firstChild,
          b = _.nextSibling,
          y = b.nextSibling;
        return g.style.setProperty("margin-top", "8px"), _.style.setProperty("margin", "0 0 8px 0"), _.style.setProperty("font-size", "14px"), _.style.setProperty("font-weight", "600"), _.style.setProperty("color", "var(--vscode-foreground)"), b.style.setProperty("display", "flex"), b.style.setProperty("gap", "8px"), b.style.setProperty("margin-bottom", "8px"), je(b, Ie(dl, {
          onClick: () => c(Gwc),
          variant: "secondary",
          children: "Load Sample with Artifacts"
        }), null), je(b, Ie(dl, {
          onClick: () => c(hw_),
          variant: "secondary",
          children: "Load Consecutive Images"
        }), null), je(b, Ie(dl, {
          onClick: () => c(pw_),
          variant: "secondary",
          children: "Load Plain Markdown"
        }), null), y.addEventListener("input", S => c(S.currentTarget.value)), y.style.setProperty("width", "100%"), y.style.setProperty("height", "200px"), y.style.setProperty("resize", "vertical"), y.style.setProperty("padding", "12px"), y.style.setProperty("background-color", "var(--vscode-input-background)"), y.style.setProperty("color", "var(--vscode-input-foreground)"), y.style.setProperty("border", "1px solid var(--vscode-input-border)"), y.style.setProperty("border-radius", "4px"), y.style.setProperty("font-family", "var(--vscode-editor-font-family)"), y.style.setProperty("font-size", "13px"), y.style.setProperty("box-sizing", "border-box"), Wn(() => y.value = a()), g;
      })(), (() => {
        var g = uw_(),
          _ = g.firstChild,
          b = _.firstChild,
          y = b.firstChild;
        return g.style.setProperty("display", "flex"), g.style.setProperty("gap", "16px"), g.style.setProperty("flex-wrap", "wrap"), g.style.setProperty("flex", "1"), g.style.setProperty("min-height", "300px"), _.style.setProperty("flex", "1"), _.style.setProperty("min-width", "300px"), _.style.setProperty("display", "flex"), _.style.setProperty("flex-direction", "column"), b.style.setProperty("margin", "0 0 8px 0"), b.style.setProperty("font-size", "14px"), b.style.setProperty("font-weight", "600"), b.style.setProperty("color", "var(--vscode-foreground)"), je(b, Ie(Bt, {
          get when() {
            return !r();
          },
          get children() {
            var S = lw_();
            return S.style.setProperty("font-weight", "normal"), S.style.setProperty("color", "var(--vscode-descriptionForeground)"), S.style.setProperty("margin-left", "8px"), S;
          }
        }), null), je(_, Ie(gI, {
          scrollingDirection: "vertical",
          style: {
            flex: "1",
            "background-color": "var(--vscode-editor-background)",
            border: "1px solid var(--vscode-widget-border)",
            "border-radius": "4px",
            padding: "16px"
          },
          get children() {
            return Ie(DQC, {
              get markdown() {
                return a();
              },
              get bcId() {
                return r() ?? "";
              },
              finished: !0
            });
          }
        }), null), je(g, Ie(Bt, {
          get when() {
            return u();
          },
          get children() {
            var S = cw_(),
              k = S.firstChild,
              w = k.firstChild,
              T = w.nextSibling;
            return S.style.setProperty("flex", "1"), S.style.setProperty("min-width", "300px"), S.style.setProperty("display", "flex"), S.style.setProperty("flex-direction", "column"), k.style.setProperty("margin", "0 0 8px 0"), k.style.setProperty("font-size", "14px"), k.style.setProperty("font-weight", "600"), k.style.setProperty("color", "var(--vscode-foreground)"), T.style.setProperty("font-weight", "normal"), T.style.setProperty("color", "var(--vscode-descriptionForeground)"), T.style.setProperty("margin-left", "8px"), je(S, Ie(gI, {
              scrollingDirection: "vertical",
              style: {
                flex: "1",
                "background-color": "var(--vscode-editor-background)",
                border: "1px solid var(--vscode-widget-border)",
                "border-radius": "4px",
                padding: "16px"
              },
              get children() {
                return Ie(dw_, {
                  get rawText() {
                    return a();
                  },
                  finished: !0
                });
              }
            }), null), S;
          }
        }), null), g;
      })()];
    }
  });
}
var rw_,
  sw_,
  ow_,
  aw_,
  lw_,
  cw_,
  uw_,
  dw_,
  Gwc,
  hw_,
  pw_,
  O9n,
  F9n,
  zji,
  B9n,
  mw_,
  OQC = L({
    "ArtifactMarkdownSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), Fm(), NQC(), Pw(), g9e(), W1(), XD(), vk(), rw_ = Ct("<div><h2>Artifact Markdown Renderer Test</h2><p>Tests rendering markdown with embedded artifact references (images and videos from /opt/cursor/artifacts/). Enter a bcId to test with real artifacts, or view the comparison without artifacts."), sw_ = Ct('<div><input type=text placeholder="Enter bcId (e.g., abc123-def456-...)">'), ow_ = Ct("<div><strong>Current bcId:</strong> <code>"), aw_ = Ct("<div><h3>Markdown Input</h3><div></div><textarea>"), lw_ = Ct("<span>(no bcId - artifacts will show as loading/error)"), cw_ = Ct("<div><h3>Regular Markdown Output<span>(for comparison)"), uw_ = Ct("<div><div><h3>ArtifactMarkdownRenderer Output"), dw_ = tx(PMe), Gwc = `# Agent Summary

The agent has completed the requested task. Here are the results:

- An *italic* sentence.
- A **bold** sentence.

## A Screenshot I took

Here is a screenshot, isn't it beautiful?
<img src="/opt/cursor/artifacts/logo.svg" alt="Generated Logo" />


Here I am trying to reference it as a file path:
![Logo as File Path](/opt/cursor/artifacts/logo.svg)

## A demo video

I used the screen recording feature to record a video of the agent working.

<video src="/opt/cursor/artifacts/spinning_cursor.mp4" controls></video>

The artifacts above demonstrate the agent's ability to generate visual content.
`, hw_ = `Evidence screenshots:

![Screenshot A](/opt/cursor/artifacts/gap_a_missing.png)
![Screenshot B](/opt/cursor/artifacts/gap_b_missing.png)
`, pw_ = `# Regular Markdown

This is a sample markdown document **without** any artifact references.

## Features

- Regular markdown rendering
- *Italic* and **bold** text
- Lists and headings

\`\`\`typescript
// Code blocks work too
const hello = "world";
console.log(hello);
\`\`\`

> This is a blockquote
`, O9n = ys(""), F9n = ys(null), zji = ys(Gwc), B9n = ys(!0), mw_ = ys(null, (t, e) => {
        const n = t(O9n).trim();
        n && e(F9n, n);
      });
    }
  });
function FQC(t) {
  const e = as(),
    n = Hp();
  n.set(s7s, {
    url: null,
    content: null,
    isLoading: !0,
    error: null
  }), n.set(o7s, t.initiallyExpanded ?? !0), n.set(a7s, null), n.set(l7s, null);
  const i = ja(n, s7s),
    r = w => n.set(s7s, w),
    s = ja(n, o7s),
    o = w => n.set(o7s, w),
    a = ja(n, a7s),
    l = w => n.set(a7s, w),
    c = ja(n, l7s),
    u = w => n.set(l7s, w),
    d = () => zzg(t.artifact.absolutePath),
    h = () => mLn(t.artifact.absolutePath),
    p = () => F8l(t.artifact.absolutePath),
    f = () => XTs(t.artifact.absolutePath),
    g = () => a6i(t.artifact.absolutePath),
    _ = () => Qz0(t.artifact.absolutePath);
  jn(() => {
    const w = t.bcId,
      T = t.artifact.absolutePath,
      I = p(),
      A = t.maxTextLines ?? 100;
    r({
      url: null,
      content: null,
      isLoading: !0,
      error: null
    }), l(null), u(null);
    const P = new AbortController();
    (async () => {
      try {
        const N = await e.artifactCacheService.resolveArtifactUrl(w, T, P.signal);
        if (P.signal.aborted) return;
        if (!I) {
          const O = N.onDidChange(U => {
            r(j => ({
              ...j,
              url: U
            })), l(null), u(null);
          });
          P.signal.addEventListener("abort", () => O.dispose());
        }
        if (I) try {
          const O = await fetch(N.url, {
            signal: P.signal
          });
          if (!O.ok) throw new Error(`HTTP error: ${O.status}`);
          const $ = (await O.text()).split(`
`).slice(0, A).join(`
`);
          if (P.signal.aborted) return;
          r({
            url: N.url,
            content: $,
            isLoading: !1,
            error: null
          });
        } catch (O) {
          if (P.signal.aborted) return;
          r({
            url: N.url,
            content: null,
            isLoading: !1,
            error: O instanceof Error ? O.message : "Failed to fetch text content"
          });
        } else r({
          url: N.url,
          content: null,
          isLoading: !1,
          error: null
        });
      } catch (N) {
        if (P.signal.aborted) return;
        r({
          url: null,
          content: null,
          isLoading: !1,
          error: N instanceof Error ? N.message : "Failed to fetch presigned URL"
        });
      }
    })(), Zn(() => {
      P.abort();
    });
  });
  const b = () => i().error ?? a() ?? c(),
    y = () => p() && i().content !== null,
    S = () => f() && i().url !== null,
    k = () => g() && i().url !== null;
  return (() => {
    var w = kw_(),
      T = w.firstChild,
      I = T.firstChild,
      A = I.firstChild,
      P = A.nextSibling,
      M = P.nextSibling,
      N = I.nextSibling,
      O = N.firstChild;
    return w.style.setProperty("width", "100%"), w.style.setProperty("background-color", "var(--vscode-editor-background)"), w.style.setProperty("border-radius", "8px"), w.style.setProperty("border", "1px solid var(--vscode-widget-border)"), w.style.setProperty("overflow", "hidden"), T.addEventListener("click", () => o(!s())), T.style.setProperty("display", "flex"), T.style.setProperty("align-items", "center"), T.style.setProperty("justify-content", "space-between"), T.style.setProperty("padding", "8px 12px"), T.style.setProperty("background-color", "var(--vscode-sideBar-background)"), T.style.setProperty("cursor", "pointer"), I.style.setProperty("display", "flex"), I.style.setProperty("align-items", "center"), I.style.setProperty("gap", "8px"), I.style.setProperty("min-width", "0"), I.style.setProperty("flex", "1"), A.style.setProperty("color", "var(--vscode-foreground)"), A.style.setProperty("opacity", "0.6"), A.style.setProperty("font-size", "12px"), A.style.setProperty("transition", "transform 0.2s"), P.style.setProperty("font-size", "13px"), P.style.setProperty("color", "var(--vscode-foreground)"), P.style.setProperty("white-space", "nowrap"), P.style.setProperty("overflow", "hidden"), P.style.setProperty("text-overflow", "ellipsis"), je(P, d), M.style.setProperty("font-size", "11px"), M.style.setProperty("color", "var(--vscode-descriptionForeground)"), M.style.setProperty("flex-shrink", "0"), je(M, () => Vzg(t.artifact.sizeBytes)), N.style.setProperty("font-size", "11px"), N.style.setProperty("color", "var(--vscode-descriptionForeground)"), N.style.setProperty("padding-left", "12px"), N.style.setProperty("white-space", "nowrap"), je(N, () => Jz0(t.artifact.absolutePath), O), je(N, (() => {
      var U = Kr(() => !!f());
      return () => U() ? "Image" : Kr(() => !!g())() ? "Video" : p() ? "Text" : "File";
    })(), null), je(w, Ie(Bt, {
      get when() {
        return s();
      },
      get children() {
        var U = Sw_();
        return U.style.setProperty("min-height", "50px"), je(U, Ie(Bt, {
          get when() {
            return !_();
          },
          get children() {
            var j = fw_(),
              $ = j.firstChild,
              H = $.nextSibling,
              W = H.nextSibling;
            return j.style.setProperty("padding", "16px"), j.style.setProperty("font-size", "13px"), j.style.setProperty("color", "var(--vscode-descriptionForeground)"), j.style.setProperty("font-style", "italic"), je(j, () => h() || "unknown", H), j;
          }
        }), null), je(U, Ie(Bt, {
          get when() {
            return _();
          },
          get children() {
            return [Ie(Bt, {
              get when() {
                return i().isLoading;
              },
              get children() {
                var j = gw_(),
                  $ = j.firstChild;
                return j.style.setProperty("padding", "16px"), j.style.setProperty("display", "flex"), j.style.setProperty("align-items", "center"), j.style.setProperty("gap", "8px"), j.style.setProperty("font-size", "13px"), j.style.setProperty("color", "var(--vscode-descriptionForeground)"), $.style.setProperty("width", "16px"), $.style.setProperty("height", "16px"), $.style.setProperty("border", "2px solid var(--vscode-descriptionForeground)"), $.style.setProperty("border-top-color", "transparent"), $.style.setProperty("border-radius", "50%"), $.style.setProperty("animation", "artifact-spin 1s linear infinite"), j;
              }
            }), Ie(Bt, {
              get when() {
                return Kr(() => !!b())() && !i().isLoading;
              },
              get children() {
                var j = vw_(),
                  $ = j.firstChild,
                  H = $.firstChild,
                  W = H.firstChild;
                return j.style.setProperty("padding", "16px"), $.style.setProperty("background-color", "var(--vscode-inputValidation-errorBackground)"), $.style.setProperty("border", "1px solid var(--vscode-inputValidation-errorBorder)"), $.style.setProperty("border-radius", "4px"), $.style.setProperty("padding", "8px 12px"), H.style.setProperty("margin", "0"), H.style.setProperty("font-size", "13px"), H.style.setProperty("color", "var(--vscode-errorForeground)"), je(H, b, null), j;
              }
            }), Ie(Bt, {
              get when() {
                return Kr(() => !i().isLoading && !b())() && (y() || S() || k());
              },
              get children() {
                return [Ie(Bt, {
                  get when() {
                    return Kr(() => !!y())() && i().content !== null;
                  },
                  get children() {
                    var j = _w_(),
                      $ = j.firstChild;
                    return j.style.setProperty("max-height", "400px"), j.style.setProperty("overflow", "auto"), j.style.setProperty("background-color", "var(--vscode-textCodeBlock-background)"), $.style.setProperty("margin", "0"), $.style.setProperty("padding", "12px"), $.style.setProperty("font-family", "var(--vscode-editor-font-family)"), $.style.setProperty("font-size", "12px"), $.style.setProperty("line-height", "1.5"), $.style.setProperty("color", "var(--vscode-editor-foreground)"), $.style.setProperty("white-space", "pre-wrap"), $.style.setProperty("word-break", "break-word"), je($, () => i().content), j;
                  }
                }), Ie(Bt, {
                  get when() {
                    return Kr(() => !!S())() && i().url !== null;
                  },
                  get children() {
                    var j = bw_(),
                      $ = j.firstChild;
                    return j.style.setProperty("background-color", "#ffffff"), j.style.setProperty("overflow", "hidden"), $.addEventListener("error", () => {
                      l("Error loading image, please try refreshing");
                    }), $.style.setProperty("width", "100%"), $.style.setProperty("height", "auto"), $.style.setProperty("display", "block"), Wn(H => {
                      var W = i().url ?? void 0,
                        z = d();
                      return W !== H.e && So($, "src", H.e = W), z !== H.t && So($, "alt", H.t = z), H;
                    }, {
                      e: void 0,
                      t: void 0
                    }), j;
                  }
                }), Ie(Bt, {
                  get when() {
                    return Kr(() => !!k())() && i().url !== null;
                  },
                  get children() {
                    var j = yw_(),
                      $ = j.firstChild;
                    return j.style.setProperty("background-color", "#000000"), j.style.setProperty("overflow", "hidden"), $.addEventListener("error", () => {
                      u("Error loading video, please try refreshing");
                    }), $.style.setProperty("width", "100%"), $.style.setProperty("height", "auto"), $.style.setProperty("display", "block"), Wn(() => So($, "src", i().url ?? void 0)), j;
                  }
                })];
              }
            })];
          }
        }), null), U;
      }
    }), null), Wn(U => {
      var j = s() ? "1px solid var(--vscode-widget-border)" : "none",
        $ = s() ? "rotate(90deg)" : "rotate(0deg)";
      return j !== U.e && ((U.e = j) != null ? T.style.setProperty("border-bottom", j) : T.style.removeProperty("border-bottom")), $ !== U.t && ((U.t = $) != null ? A.style.setProperty("transform", $) : A.style.removeProperty("transform")), U;
    }, {
      e: void 0,
      t: void 0
    }), w;
  })();
}
var fw_,
  gw_,
  vw_,
  _w_,
  bw_,
  yw_,
  Sw_,
  kw_,
  s7s,
  o7s,
  a7s,
  l7s,
  ww_,
  BQC = L({
    "ArtifactPreviewCard.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), o_(), vut(), fw_ = Ct("<div>No preview available (unsupported extension: <!>)"), gw_ = Ct("<div><div></div><span>Loading..."), vw_ = Ct("<div><div><p>Error: "), _w_ = Ct("<div><pre>"), bw_ = Ct("<div><img>"), yw_ = Ct("<div><video controls controlslist=nodownload>Your browser does not support the video tag."), Sw_ = Ct("<div>"), kw_ = Ct("<div><div><div><span>\u25B6</span><span></span><span></span></div><span> "), s7s = ys({
        url: null,
        content: null,
        isLoading: !0,
        error: null
      }), o7s = ys(!0), a7s = ys(null), l7s = ys(null), ww_ = `
	@keyframes artifact-spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}
`;
    }
  });