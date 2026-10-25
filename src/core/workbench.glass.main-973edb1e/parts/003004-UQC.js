function UQC(t) {
  return (() => {
    var e = Cw_(),
      n = e.firstChild,
      i = n.firstChild,
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = o.nextSibling,
      l = i.nextSibling;
    return e.style.setProperty("background-color", "var(--vscode-editor-background)"), e.style.setProperty("border", "1px solid var(--vscode-widget-border)"), e.style.setProperty("border-radius", "8px"), e.style.setProperty("overflow", "hidden"), n.style.setProperty("width", "100%"), n.style.setProperty("border-collapse", "collapse"), n.style.setProperty("font-size", "13px"), r.style.setProperty("background-color", "var(--vscode-sideBar-background)"), s.style.setProperty("padding", "10px 12px"), s.style.setProperty("text-align", "left"), s.style.setProperty("font-weight", "600"), s.style.setProperty("color", "var(--vscode-foreground)"), s.style.setProperty("border-bottom", "1px solid var(--vscode-widget-border)"), o.style.setProperty("padding", "10px 12px"), o.style.setProperty("text-align", "left"), o.style.setProperty("font-weight", "600"), o.style.setProperty("color", "var(--vscode-foreground)"), o.style.setProperty("border-bottom", "1px solid var(--vscode-widget-border)"), a.style.setProperty("padding", "10px 12px"), a.style.setProperty("text-align", "left"), a.style.setProperty("font-weight", "600"), a.style.setProperty("color", "var(--vscode-foreground)"), a.style.setProperty("border-bottom", "1px solid var(--vscode-widget-border)"), je(l, Ie(Nu, {
      get each() {
        return t.artifacts;
      },
      children: (c, u) => (() => {
        var d = Tw_(),
          h = d.firstChild,
          p = h.nextSibling,
          f = p.nextSibling;
        return h.style.setProperty("padding", "8px 12px"), h.style.setProperty("font-family", "var(--vscode-editor-font-family)"), h.style.setProperty("color", "var(--vscode-foreground)"), je(h, () => c.absolutePath), p.style.setProperty("padding", "8px 12px"), p.style.setProperty("color", "var(--vscode-descriptionForeground)"), je(p, () => Vzg(c.sizeBytes)), f.style.setProperty("padding", "8px 12px"), f.style.setProperty("color", "var(--vscode-descriptionForeground)"), je(f, () => Zz0(c.updatedAtUnixMs)), Wn(g => {
          var _ = u() % 2 === 0 ? "transparent" : "var(--vscode-list-hoverBackground)",
            b = u() < t.artifacts.length - 1 ? "1px solid var(--vscode-widget-border)" : "none",
            y = u() < t.artifacts.length - 1 ? "1px solid var(--vscode-widget-border)" : "none",
            S = u() < t.artifacts.length - 1 ? "1px solid var(--vscode-widget-border)" : "none";
          return _ !== g.e && ((g.e = _) != null ? d.style.setProperty("background-color", _) : d.style.removeProperty("background-color")), b !== g.t && ((g.t = b) != null ? h.style.setProperty("border-bottom", b) : h.style.removeProperty("border-bottom")), y !== g.a && ((g.a = y) != null ? p.style.setProperty("border-bottom", y) : p.style.removeProperty("border-bottom")), S !== g.o && ((g.o = S) != null ? f.style.setProperty("border-bottom", S) : f.style.removeProperty("border-bottom")), g;
        }, {
          e: void 0,
          t: void 0,
          a: void 0,
          o: void 0
        }), d;
      })()
    })), e;
  })();
}
var Cw_,
  Tw_,
  jQC = L({
    "ArtifactsTable.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), vut(), Cw_ = Ct("<div><table><thead><tr><th>Path</th><th>Size</th><th>Updated</th></tr></thead><tbody>"), Tw_ = Ct("<tr><td></td><td></td><td>");
    }
  });
function $QC() {
  const t = as(),
    e = Hp();
  e.set(c7s, ""), e.set(u7s, null), e.set(d7s, !1), e.set(h7s, null);
  const n = ja(e, c7s),
    i = g => e.set(c7s, g),
    r = ja(e, u7s),
    s = g => e.set(u7s, g),
    [o, a] = Yt([]),
    l = ja(e, d7s),
    c = g => e.set(d7s, g),
    u = ja(e, h7s),
    d = g => e.set(h7s, g),
    h = async g => {
      const _ = g.trim();
      if (!_) {
        d("Please enter a bcId");
        return;
      }
      c(!0), d(null), a([]);
      try {
        const y = await (await t.aiService.backgroundComposerClient()).listBackgroundComposerArtifacts({
          bcId: _
        });
        a(y.artifacts), s(_);
      } catch (b) {
        d(b instanceof Error ? b.message : "Failed to fetch artifacts"), s(null);
      } finally {
        c(!1);
      }
    },
    p = g => {
      g.preventDefault(), h(n());
    },
    f = g => {
      g.key === "Enter" && (g.preventDefault(), h(n()));
    };
  return Ie(gk, {
    title: "Background Composer Artifacts",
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
        var g = Ew_(),
          _ = g.firstChild,
          b = _.nextSibling;
        return g.style.setProperty("margin-bottom", "8px"), _.style.setProperty("margin", "0 0 8px 0"), _.style.setProperty("font-size", "18px"), _.style.setProperty("font-weight", "600"), _.style.setProperty("color", "var(--vscode-foreground)"), b.style.setProperty("margin", "0"), b.style.setProperty("opacity", "0.7"), b.style.setProperty("font-size", "13px"), b.style.setProperty("color", "var(--vscode-descriptionForeground)"), g;
      })(), (() => {
        var g = Iw_(),
          _ = g.firstChild;
        return g.addEventListener("submit", p), g.style.setProperty("display", "flex"), g.style.setProperty("gap", "8px"), g.style.setProperty("align-items", "center"), _.addEventListener("keydown", f), _.addEventListener("input", b => i(b.currentTarget.value)), _.style.setProperty("flex", "1"), _.style.setProperty("padding", "8px 12px"), _.style.setProperty("background-color", "var(--vscode-input-background)"), _.style.setProperty("color", "var(--vscode-input-foreground)"), _.style.setProperty("border", "1px solid var(--vscode-input-border)"), _.style.setProperty("border-radius", "4px"), _.style.setProperty("font-size", "13px"), _.style.setProperty("font-family", "var(--vscode-editor-font-family)"), _.style.setProperty("box-sizing", "border-box"), je(g, Ie(dl, {
          onClick: () => h(n()),
          variant: "primary",
          get disabled() {
            return l() || !n().trim();
          },
          get children() {
            return l() ? "Loading..." : "Fetch Artifacts";
          }
        }), null), Wn(() => _.value = n()), g;
      })(), Ie(Bt, {
        get when() {
          return u();
        },
        get children() {
          var g = xw_(),
            _ = g.firstChild,
            b = _.firstChild;
          return g.style.setProperty("padding", "12px 16px"), g.style.setProperty("background-color", "var(--vscode-inputValidation-errorBackground)"), g.style.setProperty("border", "1px solid var(--vscode-inputValidation-errorBorder)"), g.style.setProperty("border-radius", "4px"), _.style.setProperty("margin", "0"), _.style.setProperty("font-size", "13px"), _.style.setProperty("color", "var(--vscode-errorForeground)"), je(_, u, null), g;
        }
      }), Ie(Bt, {
        get when() {
          return r();
        },
        get children() {
          var g = Aw_(),
            _ = g.firstChild,
            b = _.nextSibling,
            y = b.nextSibling;
          return g.style.setProperty("padding", "8px 12px"), g.style.setProperty("background-color", "var(--vscode-textBlockQuote-background)"), g.style.setProperty("border-left", "3px solid var(--vscode-textBlockQuote-border)"), g.style.setProperty("font-size", "13px"), g.style.setProperty("color", "var(--vscode-foreground)"), y.style.setProperty("font-family", "var(--vscode-editor-font-family)"), y.style.setProperty("background-color", "var(--vscode-textCodeBlock-background)"), y.style.setProperty("padding", "2px 6px"), y.style.setProperty("border-radius", "3px"), je(y, r), g;
        }
      }), Ie(Bt, {
        get when() {
          return l();
        },
        get children() {
          var g = Rw_(),
            _ = g.firstChild,
            b = _.nextSibling;
          return g.style.setProperty("text-align", "center"), g.style.setProperty("padding", "32px"), g.style.setProperty("color", "var(--vscode-descriptionForeground)"), _.style.setProperty("display", "inline-block"), _.style.setProperty("width", "24px"), _.style.setProperty("height", "24px"), _.style.setProperty("border", "3px solid var(--vscode-descriptionForeground)"), _.style.setProperty("border-top-color", "transparent"), _.style.setProperty("border-radius", "50%"), _.style.setProperty("animation", "artifact-spin 1s linear infinite"), _.style.setProperty("margin-bottom", "8px"), b.style.setProperty("margin", "0"), b.style.setProperty("font-size", "13px"), g;
        }
      }), Ie(Bt, {
        get when() {
          return Kr(() => !!(!l() && !u() && r()))() && o().length === 0;
        },
        get children() {
          var g = Pw_(),
            _ = g.firstChild;
          return g.style.setProperty("text-align", "center"), g.style.setProperty("padding", "32px"), g.style.setProperty("color", "var(--vscode-descriptionForeground)"), _.style.setProperty("margin", "0"), _.style.setProperty("font-size", "13px"), g;
        }
      }), Ie(Bt, {
        get when() {
          return Kr(() => !l() && !u())() && o().length > 0;
        },
        get children() {
          var g = Mw_(),
            _ = g.firstChild,
            b = _.firstChild,
            y = b.nextSibling,
            S = y.nextSibling,
            k = _.nextSibling,
            w = k.nextSibling,
            T = w.nextSibling;
          return g.style.setProperty("margin-top", "8px"), _.style.setProperty("margin", "0 0 12px 0"), _.style.setProperty("font-size", "14px"), _.style.setProperty("font-weight", "600"), _.style.setProperty("color", "var(--vscode-foreground)"), je(_, () => o().length, y), k.style.setProperty("margin-bottom", "24px"), je(k, Ie(UQC, {
            get artifacts() {
              return o();
            }
          })), w.style.setProperty("margin", "0 0 12px 0"), w.style.setProperty("font-size", "14px"), w.style.setProperty("font-weight", "600"), w.style.setProperty("color", "var(--vscode-foreground)"), T.style.setProperty("display", "flex"), T.style.setProperty("flex-direction", "column"), T.style.setProperty("gap", "16px"), je(T, Ie(Nu, {
            get each() {
              return o();
            },
            children: I => Ie(FQC, {
              artifact: I,
              get bcId() {
                return r();
              }
            })
          })), g;
        }
      }), (() => {
        var g = Dw_();
        return je(g, ww_), g;
      })()];
    }
  });
}
var Ew_,
  Iw_,
  xw_,
  Aw_,
  Rw_,
  Pw_,
  Mw_,
  Dw_,
  c7s,
  u7s,
  d7s,
  h7s,
  HQC = L({
    "BackgroundComposerArtifactsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), BQC(), jQC(), Vo(), W1(), o_(), vk(), Ew_ = Ct("<div><h2>Background Composer Artifacts Preview</h2><p>Enter a Background Composer ID (bcId) to view its artifacts. Supports image, video, and text file previews."), Iw_ = Ct('<form><input type=text placeholder="Enter bcId (e.g., abc123-def456-...)">'), xw_ = Ct("<div><p>Error: "), Aw_ = Ct("<div><strong>bcId:</strong> <code>"), Rw_ = Ct("<div><div></div><p>Loading artifacts..."), Pw_ = Ct("<div><p>No artifacts found"), Mw_ = Ct("<div><h3>Artifacts (<!>)</h3><div></div><h3>Artifact Previews</h3><div>"), Dw_ = Ct("<style>"), c7s = ys(""), u7s = ys(null), d7s = ys(!1), h7s = ys(null);
    }
  }),
  Nw_ = L({
    "badge.css"() {}
  });
import { jsx as I7e, jsxs as WQC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function wht({
  size: t = "medium",
  text: e,
  type: n = "default"
}) {
  return I7e("span", {
    className: `cursor-badge cursor-badge-${n} cursor-badge-${t}`,
    children: e
  });
}
function GQC() {
  return I7e(Tnn, {
    children: WQC("div", {
      style: {
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        alignItems: "center"
      },
      children: [I7e(wht, {
        text: "Default"
      }), I7e(wht, {
        text: "Primary",
        type: "primary"
      }), I7e(wht, {
        text: "Success",
        type: "success"
      }), I7e(wht, {
        text: "Warning",
        type: "warning"
      }), I7e(wht, {
        text: "Danger",
        type: "danger"
      }), I7e(wht, {
        text: "Subtle",
        type: "subtle"
      }), I7e(wht, {
        size: "small",
        text: "Small"
      }), I7e(wht, {
        size: "medium",
        text: "Medium"
      }), I7e(wht, {
        size: "large",
        text: "Large"
      })]
    })
  });
}
var qQC = L({
  "badgesSection.react.js"() {
    "use strict";

    E(), Nw_(), i7s();
  }
});
function zQC() {
  const t = as(),
    e = Hp();
  e.set(p7s, ""), e.set(m7s, !1), e.set(f7s, null);
  const n = ja(e, p7s),
    i = d => e.set(p7s, d),
    r = ja(e, m7s),
    s = d => e.set(m7s, d),
    [o, a] = Yt([]),
    l = ja(e, f7s),
    c = d => e.set(f7s, d),
    u = async () => {
      const d = n();
      if (!d) {
        c("Please enter a branch name");
        return;
      }
      s(!0), c(null);
      try {
        const p = await t.gitContextService?.getBranchPullRequests(d);
        p && p.length > 0 ? a(p) : (a([]), c(`No pull requests found for branch: ${d}`));
      } catch (h) {
        console.error("Error fetching pull requests:", h), c("Failed to fetch pull requests. Please try again.");
      } finally {
        s(!1);
      }
    };
  return Ie(gk, {
    title: "Branch Pull Requests",
    get children() {
      var d = Fw_(),
        h = d.firstChild,
        p = h.firstChild;
      return p.addEventListener("input", f => i(f.currentTarget.value)), je(h, Ie(dl, {
        variant: "primary",
        onClick: u,
        get isLoading() {
          return r();
        },
        get disabled() {
          return r() || !n();
        },
        children: "Fetch PRs"
      }), null), je(d, Ie(Bt, {
        get when() {
          return l();
        },
        get children() {
          var f = Lw_();
          return je(f, l), f;
        }
      }), null), je(d, Ie(Bt, {
        get when() {
          return o().length > 0;
        },
        get children() {
          var f = Ow_();
          return f.style.setProperty("max-height", "200px"), je(f, Ie(Nu, {
            get each() {
              return o();
            },
            children: g => (() => {
              var _ = Bw_(),
                b = _.firstChild,
                y = b.firstChild,
                S = b.nextSibling;
              return je(b, () => g.number, null), je(S, () => g.title), je(_, (() => {
                var k = Kr(() => !!g.url);
                return () => k() && (() => {
                  var w = Uw_();
                  return Wn(() => So(w, "href", g.url)), w;
                })();
              })(), null), _;
            })()
          })), f;
        }
      }), null), Wn(() => p.value = n()), d;
    }
  });
}
var Lw_,
  Ow_,
  Fw_,
  Bw_,
  Uw_,
  p7s,
  m7s,
  f7s,
  VQC = L({
    "BranchPullRequestsSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), W1(), o_(), vk(), Lw_ = Ct('<div class="text-[var(--vscode-errorForeground)] text-sm mt-1">'), Ow_ = Ct('<div class="flex flex-col gap-1 overflow-y-auto">'), Fw_ = Ct('<div class="flex flex-col gap-2 w-full"><div class="flex gap-2 items-center"><input type=text placeholder="Enter branch name"class="flex-1 px-2 py-1 rounded border border-solid border-[var(--vscode-input-border)] bg-[var(--vscode-input-background)] text-[var(--vscode-input-foreground)]">'), Bw_ = Ct('<div class="flex items-center gap-2 p-2 rounded bg-[var(--vscode-editor-background)] text-base"><span class=font-medium>#</span><span class=text-subtle>'), Uw_ = Ct('<a class="ml-auto text-[var(--vscode-textLink-foreground)]"target=_blank rel="noopener noreferrer">View'), p7s = ys(""), m7s = ys(!1), f7s = ys(null);
    }
  }),
  KQC = L({
    "BrowserToolsSection.css"() {}
  });
function qwc(t) {
  return t < 50 ? "var(--vscode-testing-iconPassed)" : t < 100 ? "var(--vscode-editorWarning-foreground)" : "var(--vscode-testing-iconFailed)";
}
function g7s(t) {
  return `${Math.round(t)}ms`;
}
function YQC(t) {
  return Math.ceil(t.length / 4);
}