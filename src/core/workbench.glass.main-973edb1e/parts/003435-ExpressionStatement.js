Ae([la("ReviewChangesService.getResources")], jee.prototype, "getResources", null), Ae([la("ReviewChangesService.requestBackgroundComposerOptimizedDiffDetails")], jee.prototype, "requestBackgroundComposerOptimizedDiffDetails", null), Ae([la("ReviewChangesService.getBackgroundComposerOptimizedDiff")], jee.prototype, "getBackgroundComposerOptimizedDiff", null), Ae([la("ReviewChangesService.getResources_AllAgentChanges.fromBackgroundComposer")], jee.prototype, "getResources_AllAgentChangesFromBackgroundComposerDiff", null), Ae([la("ReviewChangesService.getResources_AllAgentChanges.fromConversationState")], jee.prototype, "getResources_AllAgentChangesFromConversationState", null), Ae([la("ReviewChangesService.getResources_AllAgentChangesFromWorktreeGitDiff")], jee.prototype, "getResources_AllAgentChangesFromWorktreeGitDiff", null), Ae([la("ReviewChangesService.getResources_AllAgentChanges")], jee.prototype, "getResources_AllAgentChanges", null), Ae([la("ReviewChangesService.getResources_PendingAgentChanges")], jee.prototype, "getResources_PendingAgentChanges", null), Ae([la("ReviewChangesService.getMultiDiffItemsForPr")], jee.prototype, "getResources_PR", null), Ae([la("ReviewChangesService.getPendingCount")], jee.prototype, "getPendingCount", null), Ae([la("ReviewChangesService.getMultiDiffItemsForWorkspace")], jee.prototype, "getMultiDiffItemsForWorkspace", null), Ae([la("ReviewChangesService.getMultiDiffItemsForWorkspaceFast")], jee.prototype, "getMultiDiffItemsForWorkspaceFast", null), Ae([la("ReviewChangesService.getMultiDiffItemsForGit")], jee.prototype, "getMultiDiffItemsForGit", null), Ae([la("ReviewChangesService.writePullRequestToDisk")], jee.prototype, "writePullRequestToDisk", null), Ae([la("ReviewChangesService.openOrUpdateReviewChangesEditor")], jee.prototype, "openOrUpdateReviewChangesEditor", null), jee = Ae([m9(0, FM), m9(1, Gbe), m9(2, bTt), m9(3, iMe), m9(4, _n), m9(5, no), m9(6, kr), m9(7, ob), m9(8, mr), m9(9, wa), m9(10, iKe), m9(11, yi), m9(12, $r), m9(13, oc), m9(14, vX), m9(15, Pr), m9(16, T2n), m9(17, Uae), m9(18, yd), m9(19, Vr), m9(20, BPn), m9(21, gX), m9(22, cs), m9(23, qh), m9(24, Ni)], jee), Cn(rMe, jee, 1), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(bJt, bJt.ID, "Review Changes Editor"), [new qp(ZV)]), Ui.as(Vv.EditorFactory).registerEditorSerializer(ZV.ID, fAs);
var ZWc = class extends at {
  constructor(t, e) {
    super(), this._register(t.registerEditor(`${Mt.reviewChanges}:**/**`, {
      id: ZV.ID,
      label: "Review Changes",
      priority: nw.builtin
    }, {}, {
      createEditorInput: ({
        resource: n
      }) => {
        const i = n.path;
        return {
          editor: e.createInstance(ZV, i, void 0, void 0)
        };
      }
    }));
  }
};
ZWc = Ae([F(0, NF), F(1, _n)], ZWc), Ui.as(gf.Workbench).registerWorkbenchContribution(ZWc, 3), us.registerCommand("deeplink.prReview.open", async (t, e) => {
  await t.get(oc).open(e, {
    allowContributedOpeners: !1,
    githubLinkTelemetrySource: "deeplink_pr_review"
  });
}), E(), Ve(), Yi(), Sn(), Lt(), ss(), Vi(), US(), kt(), To(), wr(), Q4(), ug(), sa(), hf(), cd(), M_(), LF(), $o(), bs(), Gu(), E(), vs(), Ve(), Yi(), Sn(), kt(), er(), jl(), BJ(), Ss(), BO(), E(), ut(), nx(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), vs(), Oa(), hu(), Rr(), na(), Sn(), boe(), Js(), Vi(), wg(), f1(), nu(), _Jt(), Vo(), qut(), E(), vs(), Ve(), Yi(), Sn(), kt(), er(), jl(), BJ(), Ss(), BO(), E(), ut(), nx(), E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Glt(), Lzo(), RW(), x0(), vs(), Rk(), Ve(), na(), Sn(), Js(), Jw(), mYt(), cC(), hgs(), BMn(), Vo(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), qn(), Ns(), CR(), Ve(), Xte(), uye(), Vo(), E(), E(), Vi(), wg(), f1(), nu(), _Jt();
var WeI = new pn("htmlFindWidgetFocused", !1),
  JWc = class extends CRt {
    constructor(t, e, n, i, r) {
      super({
        showCommonFindToggles: !0,
        checkImeCompletionState: t.checkImeCompletionState,
        enableSash: !0,
        showResultCount: !0,
        initialWidth: 419
      }, e, n, i, r), this._delegate = t, this._findWidgetFocused = WeI.bindTo(n), this._register(t.hasFindResult(s => {
        this.updateButtons(s), this.focusFindBox();
      })), this._register(t.onDidStopFind(() => {
        this.updateButtons(!1);
      }));
    }
    async _getResultCount() {
      return this._delegate.getResultCount();
    }
    find(t) {
      const e = this.inputValue;
      e && (this._delegate.find(e, t), this.updateResultCount());
    }
    hide(t = !0) {
      super.hide(t), this._delegate.stopFind(!0), this._delegate.focus();
    }
    _onInputChanged() {
      const t = this.inputValue;
      return t ? this._delegate.updateFind(t, {
        isRegex: this._getRegexValue(),
        isCaseSensitive: this._getCaseSensitiveValue(),
        isWholeWord: this._getWholeWordValue()
      }) : this._delegate.stopFind(!1), !1;
    }
    _onFocusTrackerFocus() {
      this._findWidgetFocused.set(!0);
    }
    _onFocusTrackerBlur() {
      this._findWidgetFocused.reset();
    }
    _onFindInputFocusTrackerFocus() {}
    _onFindInputFocusTrackerBlur() {}
    findFirst() {
      const t = this.inputValue;
      t && this._delegate.find(t, !1);
    }
    getSearchString() {
      return this.inputValue;
    }
    getSearchOptions() {
      return {
        isRegex: this._getRegexValue(),
        isCaseSensitive: this._getCaseSensitiveValue(),
        isWholeWord: this._getWholeWordValue()
      };
    }
  };
JWc = Ae([F(1, XN), F(2, Dr), F(3, iv), F(4, Nl)], JWc), E(), _i(), qt(), Ve(), ds(), Vi(), wg(), f1(), nu(), Vo(), HMn();
function GeI(t) {
  const e = as();
  let n, i;
  const r = new Pt(),
    [s, o] = Yt([]),
    [a, l] = Yt(-1),
    [c, u] = Yt(""),
    [d, h] = Yt({
      isRegex: !1,
      isCaseSensitive: !1,
      isWholeWord: !1
    }),
    p = new Ze(),
    f = new Ze();
  let g = null;
  const _ = () => ({
    hasFindResult: p.event,
    onDidStopFind: f.event,
    checkImeCompletionState: !0,
    find(j, $) {
      const H = s();
      if (H.length === 0) return;
      let W = a();
      $ ? W = W <= 0 ? H.length - 1 : W - 1 : W = W >= H.length - 1 ? 0 : W + 1, l(W), M(W), A();
    },
    updateFind(j, $) {
      u(j), h($), y(j, $);
    },
    stopFind(j) {
      P(), o([]), l(-1), u(""), g = null, f.fire();
    },
    focus() {
      t.containerRef()?.focus();
    },
    async getResultCount() {
      const j = s(),
        $ = a();
      if (j.length !== 0) return {
        resultIndex: $ >= 0 ? $ : 0,
        resultCount: j.length
      };
    }
  });
  function b() {
    const j = t.containerRef();
    return j ? XIl(j, t.contentSelectors) : {
      text: "",
      textNodes: []
    };
  }
  function y(j, $) {
    if (!j) {
      P(), o([]), l(-1), g = null, p.fire(!1);
      return;
    }
    g = b();
    const H = QMi(g.text, j, $);
    o(H), H.length > 0 ? (l(0), M(0), p.fire(!0)) : (l(-1), p.fire(!1)), A();
  }
  const S = new Set(),
    k = `
::highlight(html-find-all) {
	background-color: var(--cursor-bg-search-match) !important;
	color: inherit !important;
}
::highlight(html-find-current) {
	background-color: var(--cursor-bg-search-match-current) !important;
	color: inherit !important;
}
`;
  function w(j) {
    const $ = [],
      H = document.createTreeWalker(j, NodeFilter.SHOW_ELEMENT);
    let W;
    for (; W = H.nextNode();) {
      const z = W;
      z.shadowRoot && ($.push(z.shadowRoot), $.push(...w(z.shadowRoot)));
    }
    return $;
  }
  function T() {
    const j = t.containerRef();
    if (!j) return;
    const $ = w(j);
    for (const H of $) {
      if (H.querySelector("style[data-html-find-highlight]")) continue;
      const z = document.createElement("style");
      z.setAttribute("data-html-find-highlight", "true"), z.textContent = k, H.appendChild(z), S.add(z);
    }
  }
  function I() {
    for (const j of S) j.remove();
    S.clear();
  }
  function A() {
    P();
    const j = g?.textNodes ?? [],
      $ = s(),
      H = a();
    if (!($.length === 0 || j.length === 0) && (T(), "Highlight" in window && "highlights" in CSS)) try {
      const W = [],
        z = [];
      for (let K = 0; K < $.length; K++) {
        const G = $[K],
          Y = Z_s(G, j);
        Y && (K === H ? z.push(Y) : W.push(Y));
      }
      if (W.length > 0) {
        const K = new Highlight(...W);
        CSS.highlights.set("html-find-all", K);
      }
      if (z.length > 0) {
        const K = new Highlight(...z);
        CSS.highlights.set("html-find-current", K);
      }
    } catch (W) {
      console.warn("[HTMLFindWidgetHost] CSS Highlight API failed:", W);
    }
  }
  function P() {
    "highlights" in CSS && (CSS.highlights.delete("html-find-all"), CSS.highlights.delete("html-find-current")), I();
  }
  function M(j) {
    const $ = s();
    if (j < 0 || j >= $.length) return;
    const H = t.scrollableRef?.(),
      W = g?.textNodes ?? [],
      z = $[j];
    if (W.length !== 0) {
      for (const {
        node: K,
        start: G,
        end: Y
      } of W) if (z.start >= G && z.start < Y) {
        const Q = K.parentElement;
        if (!Q) break;
        if (H) {
          const X = t.containerRef();
          if (!X) break;
          const ee = X.querySelector(".monaco-scrollable-element > div");
          if (ee) {
            const te = ee.getBoundingClientRect(),
              ie = Q.getBoundingClientRect(),
              {
                scrollTop: re
              } = H.getCurrentScrollPosition(),
              se = ie.top - te.top + re,
              {
                height: oe,
                scrollHeight: le
              } = H.getScrollDimensions(),
              ce = se - oe / 2 + ie.height / 2,
              ae = Math.max(0, le - oe),
              de = Math.max(0, Math.min(ce, ae));
            H.setScrollPositionSmooth({
              scrollTop: de
            });
          }
        } else Q.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        break;
      }
    }
  }
  function N() {
    const j = t.containerRef();
    if (!j || n) return;
    i = document.createElement("div"), i.className = "html-find-widget-container";
    const $ = _(),
      H = e.instantiationService.invokeFunction(Y => Y.get(XN)),
      W = e.instantiationService.invokeFunction(Y => Y.get(Dr)),
      z = e.instantiationService.invokeFunction(Y => Y.get(iv)),
      K = e.instantiationService.invokeFunction(Y => Y.get(Nl));
    n = new JWc($, H, W, z, K);
    const G = j.firstChild;
    G ? j.insertBefore(i, G) : j.appendChild(i), i.appendChild(n.getDomNode());
  }
  function O() {
    P(), g = null, n && (n.dispose(), n = void 0), i && (i.remove(), i = void 0);
  }
  function U() {
    if (!n) return;
    const j = t.containerRef();
    if (!j) return;
    const $ = window.getSelection();
    let H;
    if ($ && $.rangeCount > 0) {
      const W = $.getRangeAt(0);
      !W.collapsed && j.contains(W.commonAncestorContainer) && (H = $.toString().trim(), H.includes(`
`) && (H = void 0));
    }
    if (n.isVisible()) H && (u(H), y(H, d())), n.reveal(H);else {
      n.reveal(H);
      const W = j.clientWidth ?? 0;
      n.layout(W);
    }
  }
  return jn(() => {
    const j = t.containerRef();
    if (j) {
      N();
      const $ = H => {
        (navigator.platform.toUpperCase().indexOf("MAC") >= 0 ? H.metaKey && H.key === "f" : H.ctrlKey && H.key === "f") && !H.shiftKey && !H.altKey && (H.preventDefault(), H.stopPropagation(), U()), H.key === "Escape" && n?.isVisible() && n.hide(), H.key === "Enter" && n?.isVisible() && (H.preventDefault(), H.stopPropagation(), n.find(H.shiftKey));
      };
      j.addEventListener("keydown", $, !0), Zn(() => {
        j.removeEventListener("keydown", $, !0);
      });
    }
  }), tu(() => {
    const $ = e.instantiationService.invokeFunction(H => H.get(sr)).onDidExecuteCommand(H => {
      if (H.commandId === "actions.find" && n) {
        const W = t.containerRef();
        if (!W) return;
        const z = W.closest(".editor-group-container.active"),
          K = W.closest(".editor-instance"),
          G = K && window.getComputedStyle(K).display !== "none";
        if (!z && !G) return;
        U();
      } else if (H.commandId === "editor.action.nextMatchFindAction" && n) {
        if (!t.containerRef()?.closest(".editor-group-container.active")) return;
        n.isVisible() && n.find(!1);
      } else if (H.commandId === "editor.action.previousMatchFindAction" && n) {
        if (!t.containerRef()?.closest(".editor-group-container.active")) return;
        n.isVisible() && n.find(!0);
      }
    });
    r.add($);
  }), Zn(() => {
    O(), r.dispose(), p.dispose(), f.dispose();
  }), null;
}
HMn(), o_(), XD(), qut(), E(), ut(), ut(), ut(), x0(), gu(), vs(), ba(), na(), Vo(), FF();
var qeI = Ct("<div class=agent-layout-multi-diff-ellipsis-button><div class=agent-layout-multi-diff-ellipsis-icon><span>");
function zeI(t) {
  const e = as(),
    {
      showHover: n,
      hideHover: i
    } = OF(800);
  let r = 0;
  const s = o => {
    o.preventDefault(), o.stopPropagation(), i();
    const a = t.diffViewMode(),
      l = t.onExpandStateChange,
      c = new rl("unified-diff-mode", "Unified View", void 0, !0, () => {
        e.reviewChangesService.setDiffViewMode(qse.Unified);
      });
    c.checked = a === qse.Unified;
    const u = new rl("split-diff-mode", "Split View", void 0, !0, () => {
      e.reviewChangesService.setDiffViewMode(qse.Split);
    });
    u.checked = a === qse.Split;
    const d = new rl("expand-all", "Expand All", void 0, !0, () => {
        r++, l({
          state: "expanded",
          trigger: r
        });
      }),
      h = new rl("collapse-all", "Collapse All", void 0, !0, () => {
        r++, l({
          state: "collapsed",
          trigger: r
        });
      }),
      p = [];
    t.additionalActions && t.additionalActions.length > 0 && (p.push(...t.additionalActions), p.push(new Qh())), p.push(c, u, new Qh(), d, h), e.contextMenuService.showContextMenu({
      getAnchor: () => ({
        x: o.clientX,
        y: o.clientY
      }),
      getActions: () => p
    });
  };
  return (() => {
    var o = qeI(),
      a = o.firstChild,
      l = a.firstChild;
    return a.addEventListener("mouseleave", () => i()), a.addEventListener("mouseenter", c => {
      n({
        target: c.currentTarget,
        content: "More options",
        appearance: {
          compact: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: $u.BELOW
        }
      });
    }), a.addEventListener("click", s), Wn(() => Lr(l, ni.asClassName(yt.ellipsisTwo))), o;
  })();
}
bpv(), Ppv(), eKl(), E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), na(), Sn(), Yi(), LC(), Vo(), BF(), o_(), qut(), Zhv(), E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), qkv(), Seg();
var VeI = Ct("<div>"),
  KeI = Ct("<button class=smart-review-panel__summary-more-button>"),
  YeI = Ct("<div class=smart-review-panel__summary-text><div class=smart-review-panel__summary-content>"),
  XeI = 300;
function QeI(t) {
  const [e, n] = Yt(!1),
    [i, r] = Yt(!1);
  let s;
  const o = u => u && (u = u.replace(/(&nbsp;|\s)*<a[^>]*cursor\.com[^>]*>[\s\S]*?<\/a>(&nbsp;|\s)*/gi, ""), u = Hkv(u), u = u.replace(/(---\s*\n*\s*)+/g, `---
`), u.trim()),
    a = () => t.content ? o(t.content) : "",
    l = () => t.maxHeight ?? XeI,
    c = () => {
      s && r(s.scrollHeight > l());
    };
  return tu(() => {
    setTimeout(c, 0);
    const u = new ResizeObserver(() => {
      c();
    });
    s && u.observe(s), Zn(() => {
      u.disconnect();
    });
  }), Ie(Bt, {
    get when() {
      return t.content;
    },
    get children() {
      var u = YeI(),
        d = u.firstChild,
        h = s;
      return typeof h == "function" ? td(h, d) : s = d, d.style.setProperty("overflow", "hidden"), d.style.setProperty("position", "relative"), je(d, Ie(VIl, {
        get content() {
          return a();
        },
        get isTrusted() {
          return t.isTrusted ?? !1;
        },
        supportThemeIcons: !0,
        supportHtml: !0
      }), null), je(d, Ie(Bt, {
        get when() {
          return Kr(() => !e())() && i();
        },
        get children() {
          var p = VeI();
          return p.style.setProperty("position", "absolute"), p.style.setProperty("bottom", "0"), p.style.setProperty("left", "0"), p.style.setProperty("right", "0"), p.style.setProperty("height", "40px"), p.style.setProperty("background", "linear-gradient(to top, var(--vscode-editor-background) 0%, transparent 100%)"), p.style.setProperty("pointer-events", "none"), p;
        }
      }), null), je(u, Ie(Bt, {
        get when() {
          return i();
        },
        get children() {
          var p = KeI();
          return p.addEventListener("click", () => n(!e())), je(p, () => e() ? "Less" : "More"), p;
        }
      }), null), Wn(p => (p = e() ? "none" : `${l()}px`) != null ? d.style.setProperty("max-height", p) : d.style.removeProperty("max-height")), u;
    }
  });
}
eKl(), zVl();
var ZeI = Ct("<div class=smart-review-panel__title-right-element>"),
  JeI = Ct("<span class=smart-review-panel__changes-file-count>\xB7"),
  etI = Ct("<div class=smart-review-panel__meta-section><span class=smart-review-panel__changes-label>Issues</span><div class=smart-review-panel__meta-section-content><span class=smart-review-panel__changes-file-count>"),
  ttI = Ct('<div class="smart-review-panel__meta-section smart-review-panel__deployments-section"><span class=smart-review-panel__changes-label>Deployments</span><div class=smart-review-panel__meta-section-content>'),
  ntI = Ct("<img>"),
  itI = Ct('<div class="smart-review-panel__author-avatar smart-review-panel__author-avatar--agent"><img alt=Agent>'),
  rtI = Ct('<div class="smart-review-panel__meta-section smart-review-panel__author-section"><span class=smart-review-panel__changes-label>Author</span><div class=smart-review-panel__meta-section-content><div class=smart-review-panel__author-avatars><div class=smart-review-panel__author-avatar></div></div><span class=smart-review-panel__author-username>'),
  stI = Ct('<div class=smart-review-panel__header><div class=smart-review-panel__title-section><div class=smart-review-panel__title-row><span class=smart-review-panel__title></span></div></div><div class=smart-review-panel__meta-row><div class="smart-review-panel__meta-section smart-review-panel__changes-section"><span class=smart-review-panel__changes-label>Changes</span><div class=smart-review-panel__meta-section-content><span class=smart-review-panel__changes-file-count></span><div class=smart-review-panel__lines-changed-container></div></div></div></div><div class=smart-review-panel__divider>'),
  otI = Ct("<div class=smart-review-panel__header-tabs-loading-spinner>"),
  atI = Ct("<div class=smart-review-panel__header-tabs-container><div class=smart-review-panel__header-tabs></div><div class=smart-review-panel__header-tabs-right>"),
  ltI = Ct('<span class="smart-review-panel__lines-changed added">+'),
  ctI = Ct('<span class="smart-review-panel__lines-changed removed">-'),
  utI = Ct("<span class=smart-review-panel__deployments-separator>\xB7"),
  dtI = Ct("<span class=smart-review-panel__deployment-link><span></span><i>"),
  htI = Ct("<span class=smart-review-panel__author-initials>"),
  ptI = Ct("<div class=smart-review-panel__header-tab role=button>"),
  mtI = Ct("<div>");
function ftI(t) {
  const e = t.trim().split(/\s+/);
  return e.length >= 2 ? (e[0][0] + e[e.length - 1][0]).toUpperCase() : t.substring(0, 2).toUpperCase();
}
var IIb = ys(void 0),
  xIb = ys(void 0),
  AIb = ys(void 0);
function gtI(t) {
  const e = as(),
    n = Hp(),
    i = ja(n, IIb),
    r = g => n.set(IIb, g),
    s = ja(n, xIb),
    o = g => n.set(xIb, g),
    a = ja(n, AIb),
    l = g => n.set(AIb, g),
    {
      linesAdded: c,
      linesRemoved: u
    } = Qhv(() => [...t.resources]);
  jn(() => {
    const g = t.resources.length;
    g > 0 && r(g);
  }), jn(() => {
    const g = c();
    g > 0 && o(g);
  }), jn(() => {
    const g = u();
    g > 0 && l(g);
  });
  const d = vt(() => {
      const g = t.resources.length,
        _ = i();
      return (t.isLoading ?? !1) && g === 0 && _ !== void 0 && _ > 0 ? _ : g;
    }),
    h = vt(() => {
      const g = c(),
        _ = s();
      return (t.isLoading ?? !1) && g === 0 && _ !== void 0 && _ > 0 && t.resources.length === 0 ? _ : g;
    }),
    p = vt(() => {
      const g = u(),
        _ = a();
      return (t.isLoading ?? !1) && g === 0 && _ !== void 0 && _ > 0 && t.resources.length === 0 ? _ : g;
    }),
    f = () => t.tabs !== void 0 && t.tabs.length > 0;
  return [(() => {
    var g = stI(),
      _ = g.firstChild,
      b = _.firstChild,
      y = b.firstChild,
      S = _.nextSibling,
      k = S.firstChild,
      w = k.firstChild,
      T = w.nextSibling,
      I = T.firstChild,
      A = I.nextSibling;
    return je(g, Ie(Bt, {
      get when() {
        return t.prStatus;
      },
      get children() {
        return Ie(vtI, {
          get status() {
            return t.prStatus;
          }
        });
      }
    }), _), je(y, () => t.title || "\xA0"), je(b, Ie(Bt, {
      get when() {
        return t.prUrl;
      },
      get children() {
        return Ie(Z_, {
          class: "smart-review-panel__external-link-icon",
          get codicon() {
            return yt.linkExternal;
          },
          hintText: "Open in GitHub",
          onClick: () => {
            e.analyticsService.trackEvent("pr_review.open_in_github_clicked"), t.onOpenUrl?.(t.prUrl);
          },
          size: 18
        });
      }
    }), null), je(b, Ie(Bt, {
      get when() {
        return t.rightTitleElement;
      },
      get children() {
        var P = ZeI();
        return je(P, () => t.rightTitleElement), P;
      }
    }), null), je(_, Ie(Bt, {
      get when() {
        return t.summary;
      },
      get children() {
        return Ie(QeI, {
          get content() {
            return t.summary;
          },
          get maxHeight() {
            return t.summaryMaxHeight;
          },
          get isTrusted() {
            return t.summaryIsTrusted;
          }
        });
      }
    }), null), je(I, (() => {
      var P = Kr(() => d() === 1);
      return () => P() ? "1 file" : `${d()} files`;
    })()), je(T, Ie(Bt, {
      get when() {
        return h() > 0 || p() > 0;
      },
      get children() {
        return JeI();
      }
    }), A), je(A, (() => {
      var P = Kr(() => h() > 0);
      return () => P() && (() => {
        var M = ltI(),
          N = M.firstChild;
        return je(M, h, null), M;
      })();
    })(), null), je(A, (() => {
      var P = Kr(() => p() > 0);
      return () => P() && (() => {
        var M = ctI(),
          N = M.firstChild;
        return je(M, p, null), M;
      })();
    })(), null), je(S, Ie(Bt, {
      get when() {
        return t.issuesCount !== void 0 && t.issuesCount > 0;
      },
      get children() {
        var P = etI(),
          M = P.firstChild,
          N = M.nextSibling,
          O = N.firstChild;
        return je(O, () => `${t.issuesCount} found`), P;
      }
    }), null), je(S, Ie(Bt, {
      get when() {
        return t.previewLinks && t.previewLinks.length > 0;
      },
      get children() {
        var P = ttI(),
          M = P.firstChild,
          N = M.nextSibling;
        return je(N, Ie(Nu, {
          get each() {
            return t.previewLinks;
          },
          children: (O, U) => [Ie(Bt, {
            get when() {
              return U() > 0;
            },
            get children() {
              return utI();
            }
          }), (() => {
            var j = dtI(),
              $ = j.firstChild,
              H = $.nextSibling;
            return j.addEventListener("click", () => {
              O.url.includes("github.com") ? e.openerService.open(st.parse(O.url), {
                openExternal: !0
              }) : (t.onOpenPreviewLink ?? t.onOpenUrl)?.(O.url);
            }), je($, () => O.name), Wn(() => Lr(H, ni.asClassName(yt.linkExternal))), j;
          })()]
        })), P;
      }
    }), null), je(S, Ie(Bt, {
      get when() {
        return t.authorInfo;
      },
      get children() {
        var P = rtI(),
          M = P.firstChild,
          N = M.nextSibling,
          O = N.firstChild,
          U = O.firstChild,
          j = O.nextSibling;
        return je(U, Ie(Bt, {
          get when() {
            return t.authorInfo.avatarUrl;
          },
          get fallback() {
            return (() => {
              var $ = htI();
              return je($, () => ftI(t.authorInfo.username)), $;
            })();
          },
          get children() {
            var $ = ntI();
            return Wn(H => {
              var W = t.authorInfo.avatarUrl,
                z = t.authorInfo.username;
              return W !== H.e && So($, "src", H.e = W), z !== H.t && So($, "alt", H.t = z), H;
            }, {
              e: void 0,
              t: void 0
            }), $;
          }
        })), je(O, Ie(Bt, {
          get when() {
            return t.authorInfo.hasAgentContribution;
          },
          get children() {
            var $ = itI(),
              H = $.firstChild;
            return Wn(() => So(H, "src", Gp.asBrowserUri("vs/workbench/services/ai/browser/media/cursor_blame_logo.svg").toString(!0))), $;
          }
        }), null), je(j, () => t.authorInfo.username, null), je(j, Ie(Bt, {
          get when() {
            return t.authorInfo.hasAgentContribution;
          },
          children: " & Agent"
        }), null), P;
      }
    }), null), je(S, Ie(Bt, {
      get when() {
        return t.additionalMetaSections;
      },
      get children() {
        return t.additionalMetaSections;
      }
    }), null), Wn(() => g.classList.toggle("smart-review-panel__header--no-tabs", !f())), g;
  })(), Ie(Bt, {
    get when() {
      return t.tabs && t.tabs.length > 0 || t.rightTabsElement;
    },
    get children() {
      var g = atI(),
        _ = g.firstChild,
        b = _.nextSibling;
      return je(_, Ie(Nu, {
        get each() {
          return t.tabs;
        },
        children: y => Ie(Bt, {
          get when() {
            return y.show === void 0 || y.show();
          },
          fallback: null,
          get children() {
            var S = ptI();
            return xM(S, "click", y.onClick), je(S, () => y.label), Wn(k => {
              var w = !!y.active,
                T = !y.active;
              return w !== k.e && S.classList.toggle("active", k.e = w), T !== k.t && S.classList.toggle("inactive", k.t = T), k;
            }, {
              e: void 0,
              t: void 0
            }), S;
          }
        })
      })), je(b, Ie(Bt, {
        get when() {
          return t.isLoading;
        },
        get children() {
          var y = otI();
          return je(y, Ie(MDe, {
            size: 16
          })), y;
        }
      }), null), je(b, Ie(Bt, {
        get when() {
          return t.rightTabsElement;
        },
        get children() {
          return t.rightTabsElement;
        }
      }), null), g;
    }
  })];
}
function vtI(t) {
  const e = vt(() => {
    switch (t.status) {
      case "open":
        return "Open";
      case "closed":
        return "Closed";
      case "draft":
        return "Draft";
      case "merged":
        return "Merged";
      default:
        return t.status, "";
    }
  });
  return (() => {
    var n = mtI();
    return je(n, e), Wn(() => Lr(n, `pr-status-header-indicator ${t.status}`)), n;
  })();
}
zVl();
var _tI = Ct("<div class=cursor-blame-tabs><button>All Changes</button><button> Chats"),
  btI = Ct("<div class=cursor-blame-section-header><div>"),
  ytI = Ct("<div class=cursor-blame-section-title>"),
  StI = Ct("<div class=agent-layout-multi-diff-error-container><span>"),
  ktI = Ct("<div class=agent-layout-multi-diff-loading-container>"),
  wtI = Ct('<div class="agent-layout-multi-diff-container agent-layout"tabindex=0><div class=review-pr-action-bar><div class=review-pr-action-bar-left></div><div class=review-pr-action-bar-right></div></div><div class=agent-layout-multi-diff-content-area>'),
  CtI = Ct("<div class=cursor-blame-section-header><div class=cursor-blame-section-title>"),
  RIb = ys(void 0),
  PIb = ys(void 0),
  MIb = ys(void 0),
  eGc = ys("files");