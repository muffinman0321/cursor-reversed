async function Pyp(e, t, n) {
  const i = n?.signal === void 0 ? void 0 : {
      signal: n.signal
    },
    r = await e.getGithubInstallations(new jVi({
      includeTeamOwnedRepos: n?.includeTeamOwnedRepos,
      gheApplication: t.gitEnterpriseUuid
    }), i);
  if (rib(t, r)) return {
    status: "access-lost",
    installation: t,
    connected: !1,
    repoResponses: []
  };
  try {
    wpr(t, r.installations);
    const s = n?.searchOnlyAboveRepoCount,
      o = s !== void 0 ? await lib(e, t, r.installations, s, n) : t.repositoryFetchMode === "all" ? await Myp(e, t, r.installations, n) : await cib(e, t, r.installations, n);
    return wpr(t, o), {
      status: "success",
      installation: t,
      connected: r.githubConnected,
      githubUsernames: t$n(t) ? r.githubUsernames : [],
      repoResponses: o
    };
  } catch (s) {
    if (s instanceof Tpr) return {
      status: "access-lost",
      installation: t,
      connected: !1,
      repoResponses: []
    };
    throw s;
  }
}
function $Ho(e) {
  const t = new Set();
  for (const n of e.repoResponses) n.hasMoreRepos === !0 && n.installationId !== void 0 && t.add(n.installationId);
  return [...t];
}
async function uib(e, t, n, i) {
  const r = e.getInstallationRepos;
  if (r === void 0) return [];
  const s = i?.signal === void 0 ? void 0 : {
      signal: i.signal
    },
    o = new pA(n$n);
  return (await Promise.all(t.flatMap(c => $Ho(c).map(l => o.queue(async () => {
    const u = new yOn({
      installationId: l,
      startPage: Cpr,
      pageSize: HHo,
      gheApplication: c.installation.gitEnterpriseUuid,
      search: n
    });
    if (!UZt(c.installation)) {
      const h = await r(u, s);
      return {
        installation: c.installation,
        repos: h.repos
      };
    }
    try {
      const h = await Dhe(p => r(u, {
        signal: p
      }), FHo(xyp, i?.signal));
      return {
        installation: c.installation,
        repos: h.repos
      };
    } catch (h) {
      if (i?.signal?.aborted) throw h;
      return i?.logService?.warn("cloud_environment_template", "Bitbucket Data Center repo search failed", Iyp(c.installation.id, h)), {
        installation: c.installation,
        repos: []
      };
    }
  }))))).filter(c => c.repos.length > 0);
}
async function Lyp(e, t) {
  const n = t?.bitbucketServerHosts === "list" ? eib(e) : Promise.resolve([]),
    i = await Jnb(e);
  if (t?.shouldAbort?.()) return {
    providers: i,
    results: [],
    partitions: t.previous ?? [],
    githubDotcomError: void 0,
    firstError: void 0
  };
  const [r, s] = await Promise.all([Promise.allSettled(i.map(l => Pyp(e, l, t))), dib(e, n, t)]),
    o = [...i, ...s.providers],
    a = [...r, ...s.results],
    c = t?.bitbucketServerHosts === "drop-restored" ? (t.previous ?? []).filter(l => !UZt(l.installation)) : t?.previous ?? [];
  return {
    providers: o,
    results: a,
    ...Qnb(o, a, c)
  };
}
async function dib(e, t, n) {
  const i = await t;
  if (i.length === 0 || n?.shouldAbort?.()) return {
    providers: [],
    results: []
  };
  const r = await Promise.allSettled(i.map(s => Dhe(o => Pyp(e, s, {
    ...n,
    signal: o
  }), FHo(BHo, n?.signal))));
  return {
    providers: i,
    results: r
  };
}
var n$n,
  Cpr,
  HHo,
  Nyp,
  Oyp,
  Fyp,
  i$n,
  Tpr,
  Byp = W({
    "scmProviderInstallations.js"() {
      "use strict";

      I(), Sc(), gn(), Ov(), $u(), Ayp(), n$n = 8, Cpr = 1, HHo = 100, Nyp = 200, Oyp = new Set(["rate-limited"]), Fyp = 20, i$n = [{
        id: "github.com",
        provider: "github",
        repositoryFetchMode: "paged"
      }, {
        id: "gitlab.com",
        provider: "gitlab",
        gitEnterpriseUuid: AEi,
        repositoryFetchMode: "all"
      }, {
        id: "bitbucket.org",
        provider: "bitbucket",
        gitEnterpriseUuid: REi,
        repositoryFetchMode: "all"
      }, {
        id: "dev.azure.com",
        provider: "azure-devops",
        gitEnterpriseUuid: kgs,
        repositoryFetchMode: "all"
      }], Tpr = class extends Error {};
    }
  }),
  Uyp,
  Epr,
  $yp = W({
    "htmlFindWidget.js"() {
      "use strict";

      I(), dn(), ka(), yu(), ao(), rIt(), Uyp = new Mt("htmlFindWidgetFocused", !1), Epr = class extends kst {
        constructor(e, t, n, i, r) {
          super({
            showCommonFindToggles: !0,
            checkImeCompletionState: e.checkImeCompletionState,
            enableSash: !0,
            showResultCount: !0,
            initialWidth: 419
          }, t, n, i, r), this._delegate = e, this._findWidgetFocused = Uyp.bindTo(n), this._register(e.hasFindResult(s => {
            this.updateButtons(s), this.focusFindBox();
          })), this._register(e.onDidStopFind(() => {
            this.updateButtons(!1);
          }));
        }
        async _getResultCount() {
          return this._delegate.getResultCount();
        }
        find(e) {
          const t = this.inputValue;
          t && (this._delegate.find(t, e), this.updateResultCount());
        }
        hide(e = !0) {
          super.hide(e), this._delegate.stopFind(!0), this._delegate.focus();
        }
        _onInputChanged() {
          const e = this.inputValue;
          return e ? this._delegate.updateFind(e, {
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
          const e = this.inputValue;
          e && this._delegate.find(e, !1);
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
      }, Epr = re([C(1, Mv), C(2, Tn), C(3, _a), C(4, Yr)], Epr);
    }
  }),
  hib = W({
    "htmlFindWidget.css"() {}
  });
function pib(e) {
  const t = xr();
  let n, i;
  const r = new We(),
    [s, o] = $t([]),
    [a, c] = $t(-1),
    [l, u] = $t(""),
    [h, p] = $t({
      isRegex: !1,
      isCaseSensitive: !1,
      isWholeWord: !1
    }),
    g = new be(),
    f = new be();
  let v = null;
  const b = () => ({
    hasFindResult: g.event,
    onDidStopFind: f.event,
    checkImeCompletionState: !0,
    find(j, q) {
      const z = s();
      if (z.length === 0) return;
      let Y = a();
      q ? Y = Y <= 0 ? z.length - 1 : Y - 1 : Y = Y >= z.length - 1 ? 0 : Y + 1, c(Y), F(Y), L();
    },
    updateFind(j, q) {
      u(j), p(q), w(j, q);
    },
    stopFind(j) {
      O(), o([]), c(-1), u(""), v = null, f.fire();
    },
    focus() {
      e.containerRef()?.focus();
    },
    async getResultCount() {
      const j = s(),
        q = a();
      if (j.length !== 0) return {
        resultIndex: q >= 0 ? q : 0,
        resultCount: j.length
      };
    }
  });
  function y() {
    const j = e.containerRef();
    return j ? d6o(j, e.contentSelectors) : {
      text: "",
      textNodes: []
    };
  }
  function w(j, q) {
    if (!j) {
      O(), o([]), c(-1), v = null, g.fire(!1);
      return;
    }
    v = y();
    const z = _8n(v.text, j, q);
    o(z), z.length > 0 ? (c(0), F(0), g.fire(!0)) : (c(-1), g.fire(!1)), L();
  }
  const E = new Set(),
    x = `
::highlight(html-find-all) {
	background-color: var(--cursor-bg-search-match) !important;
	color: inherit !important;
}
::highlight(html-find-current) {
	background-color: var(--cursor-bg-search-match-current) !important;
	color: inherit !important;
}
`;
  function A(j) {
    const q = [],
      z = document.createTreeWalker(j, NodeFilter.SHOW_ELEMENT);
    let Y;
    for (; Y = z.nextNode();) {
      const Z = Y;
      Z.shadowRoot && (q.push(Z.shadowRoot), q.push(...A(Z.shadowRoot)));
    }
    return q;
  }
  function M() {
    const j = e.containerRef();
    if (!j) return;
    const q = A(j);
    for (const z of q) {
      if (z.querySelector("style[data-html-find-highlight]")) continue;
      const Z = document.createElement("style");
      Z.setAttribute("data-html-find-highlight", "true"), Z.textContent = x, z.appendChild(Z), E.add(Z);
    }
  }
  function D() {
    for (const j of E) j.remove();
    E.clear();
  }
  function L() {
    O();
    const j = v?.textNodes ?? [],
      q = s(),
      z = a();
    if (!(q.length === 0 || j.length === 0) && (M(), "Highlight" in window && "highlights" in CSS)) try {
      const Y = [],
        Z = [];
      for (let X = 0; X < q.length; X++) {
        const K = q[X],
          Q = lur(K, j);
        Q && (X === z ? Z.push(Q) : Y.push(Q));
      }
      if (Y.length > 0) {
        const X = new Highlight(...Y);
        CSS.highlights.set("html-find-all", X);
      }
      if (Z.length > 0) {
        const X = new Highlight(...Z);
        CSS.highlights.set("html-find-current", X);
      }
    } catch (Y) {
      console.warn("[HTMLFindWidgetHost] CSS Highlight API failed:", Y);
    }
  }
  function O() {
    "highlights" in CSS && (CSS.highlights.delete("html-find-all"), CSS.highlights.delete("html-find-current")), D();
  }
  function F(j) {
    const q = s();
    if (j < 0 || j >= q.length) return;
    const z = e.scrollableRef?.(),
      Y = v?.textNodes ?? [],
      Z = q[j];
    if (Y.length !== 0) {
      for (const {
        node: X,
        start: K,
        end: Q
      } of Y) if (Z.start >= K && Z.start < Q) {
        const te = X.parentElement;
        if (!te) break;
        if (z) {
          const ee = e.containerRef();
          if (!ee) break;
          const ne = ee.querySelector(".monaco-scrollable-element > div");
          if (ne) {
            const oe = ne.getBoundingClientRect(),
              ce = te.getBoundingClientRect(),
              {
                scrollTop: le
              } = z.getCurrentScrollPosition(),
              ue = ce.top - oe.top + le,
              {
                height: de,
                scrollHeight: pe
              } = z.getScrollDimensions(),
              fe = ue - de / 2 + ce.height / 2,
              me = Math.max(0, pe - de),
              Ce = Math.max(0, Math.min(fe, me));
            z.setScrollPositionSmooth({
              scrollTop: Ce
            });
          }
        } else te.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
        break;
      }
    }
  }
  function H() {
    const j = e.containerRef();
    if (!j || n) return;
    i = document.createElement("div"), i.className = "html-find-widget-container";
    const q = b(),
      z = t.instantiationService.invokeFunction(Q => Q.get(Mv)),
      Y = t.instantiationService.invokeFunction(Q => Q.get(Tn)),
      Z = t.instantiationService.invokeFunction(Q => Q.get(_a)),
      X = t.instantiationService.invokeFunction(Q => Q.get(Yr));
    n = new Epr(q, z, Y, Z, X);
    const K = j.firstChild;
    K ? j.insertBefore(i, K) : j.appendChild(i), i.appendChild(n.getDomNode());
  }
  function B() {
    O(), v = null, n && (n.dispose(), n = void 0), i && (i.remove(), i = void 0);
  }
  function G() {
    if (!n) return;
    const j = e.containerRef();
    if (!j) return;
    const q = window.getSelection();
    let z;
    if (q && q.rangeCount > 0) {
      const Y = q.getRangeAt(0);
      !Y.collapsed && j.contains(Y.commonAncestorContainer) && (z = q.toString().trim(), z.includes(`
`) && (z = void 0));
    }
    if (n.isVisible()) z && (u(z), w(z, h())), n.reveal(z);else {
      n.reveal(z);
      const Y = j.clientWidth ?? 0;
      n.layout(Y);
    }
  }
  return sn(() => {
    const j = e.containerRef();
    if (j) {
      H();
      const q = z => {
        (navigator.platform.toUpperCase().indexOf("MAC") >= 0 ? z.metaKey && z.key === "f" : z.ctrlKey && z.key === "f") && !z.shiftKey && !z.altKey && (z.preventDefault(), z.stopPropagation(), G()), z.key === "Escape" && n?.isVisible() && n.hide(), z.key === "Enter" && n?.isVisible() && (z.preventDefault(), z.stopPropagation(), n.find(z.shiftKey));
      };
      j.addEventListener("keydown", q, !0), Rn(() => {
        j.removeEventListener("keydown", q, !0);
      });
    }
  }), il(() => {
    const q = t.instantiationService.invokeFunction(z => z.get(Wn)).onDidExecuteCommand(z => {
      if (z.commandId === "actions.find" && n) {
        const Y = e.containerRef();
        if (!Y) return;
        const Z = Y.closest(".editor-group-container.active"),
          X = Y.closest(".editor-instance"),
          K = X && window.getComputedStyle(X).display !== "none";
        if (!Z && !K) return;
        G();
      } else if (z.commandId === "editor.action.nextMatchFindAction" && n) {
        if (!e.containerRef()?.closest(".editor-group-container.active")) return;
        n.isVisible() && n.find(!1);
      } else if (z.commandId === "editor.action.previousMatchFindAction" && n) {
        if (!e.containerRef()?.closest(".editor-group-container.active")) return;
        n.isVisible() && n.find(!0);
      }
    });
    r.add(q);
  }), Rn(() => {
    B(), r.dispose(), g.dispose(), f.dispose();
  }), null;
}
var mib = W({
    "HTMLFindWidgetHost.js"() {
      "use strict";

      I(), ti(), Ct(), we(), wi(), dn(), ka(), yu(), ao(), ho(), $yp(), xXt(), hib();
    }
  }),
  gib = W({
    "index.js"() {
      "use strict";

      I(), $yp(), mib(), xXt();
    }
  }),
  WHo = W({
    "prReviewChangesPane.css"() {}
  });
function fib(e) {
  const t = xr(),
    {
      showHover: n,
      hideHover: i
    } = SB(800);
  let r = 0;
  const s = o => {
    o.preventDefault(), o.stopPropagation(), i();
    const a = e.diffViewMode(),
      c = e.onExpandStateChange,
      l = new dr("unified-diff-mode", "Unified View", void 0, !0, () => {
        t.reviewChangesService.setDiffViewMode(vY.Unified);
      });
    l.checked = a === vY.Unified;
    const u = new dr("split-diff-mode", "Split View", void 0, !0, () => {
      t.reviewChangesService.setDiffViewMode(vY.Split);
    });
    u.checked = a === vY.Split;
    const h = new dr("expand-all", "Expand All", void 0, !0, () => {
        r++, c({
          state: "expanded",
          trigger: r
        });
      }),
      p = new dr("collapse-all", "Collapse All", void 0, !0, () => {
        r++, c({
          state: "collapsed",
          trigger: r
        });
      }),
      g = [];
    e.additionalActions && e.additionalActions.length > 0 && (g.push(...e.additionalActions), g.push(new Jc())), g.push(l, u, new Jc(), h, p), t.contextMenuService.showContextMenu({
      getAnchor: () => ({
        x: o.clientX,
        y: o.clientY
      }),
      getActions: () => g
    });
  };
  return (() => {
    var o = Hyp(),
      a = o.firstChild,
      c = a.firstChild;
    return a.addEventListener("mouseleave", () => i()), a.addEventListener("mouseenter", l => {
      n({
        target: l.currentTarget,
        content: "More options",
        appearance: {
          compact: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: Al.BELOW
        }
      });
    }), a.addEventListener("click", s), Dn(() => Ki(c, Ft.asClassName(Oe.ellipsisTwo))), o;
  })();
}
var Hyp,
  vib = W({
    "ReviewChangesEllipsisMenu.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Rb(), zo(), Si(), xo(), Ar(), ho(), kB(), Hyp = Et("<div class=agent-layout-multi-diff-ellipsis-button><div class=agent-layout-multi-diff-ellipsis-icon><span>");
    }
  });
function Wyp(e) {
  return e.replace(/\r\n/g, `
`).replace(/\r/g, `
`);
}
function _ib(e) {
  const t = e.trimStart();
  if (!t.startsWith(">")) return e;
  const n = t.slice(1);
  return n.startsWith(" ") ? n.slice(1) : n;
}
function bib(e) {
  const t = e.trim();
  return /^-\s+\*\*[^*]+?\*\*:\s*$/.test(t);
}
function yib(e) {
  return e.trimStart().startsWith("- ");
}
function Sib(e) {
  return /^[ \t]{2,}-\s+/.test(e);
}
function kib(e) {
  return e.replace(/\s+$/, "");
}
function wib(e) {
  const n = Wyp(e).split(`
`),
    i = [];
  for (const l of n) {
    const u = l.replace(/\s+$/, "");
    if (u.trim() === "") {
      i.push(u);
      continue;
    }
    const h = u.trimStart();
    if (h.startsWith(">")) {
      i.push(u);
      continue;
    }
    const p = h;
    let g = i.length - 1;
    for (; g >= 0 && i[g].trim() === "";) g--;
    if (g < 0) {
      i.push(`> ${p}`);
      continue;
    }
    i[g] = `${i[g].replace(/\s+$/, "")} ${p}`;
  }
  const r = i.map(l => {
      const u = _ib(l);
      return l.trimStart().startsWith(">") && u.trim() === "" ? "" : u;
    }),
    s = r.findIndex(l => l.trim() !== "");
  if (s !== -1) {
    const u = r[s].trim().match(/^\[\!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s+(.*))?$/i);
    if (u) {
      const h = u[1].toUpperCase(),
        p = u[2]?.trim();
      r[s] = `**${GHo[h] ?? h}**`;
      const g = [""];
      p && g.push(p), r.splice(s + 1, 0, ...g);
    }
  }
  const o = [];
  let a = !1;
  for (const l of r) {
    const u = l.trim();
    if (u === "") {
      o.push("");
      continue;
    }
    if (bib(l)) {
      a = !0, o.push(u);
      continue;
    }
    if (yib(l)) {
      const h = kib(l);
      a && !Sib(h) ? o.push(`  ${h.trimStart()}`) : o.push(h);
      continue;
    }
    o.push(l.trimEnd());
  }
  return o.map(l => l.trim() === "" ? ">" : `> ${l}`).join(`
`).trim();
}
function Cib(e) {
  const t = e.split(`
`),
    n = [];
  let i = 0;
  for (; i < t.length;) {
    const r = t[i],
      s = r.trimStart();
    if (s.startsWith(">")) {
      const a = s.slice(1).trim().match(/^\[\!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\s+(.*))?$/i);
      if (a) {
        const c = a[1].toUpperCase(),
          l = a[2]?.trim();
        n.push(`> **${GHo[c] ?? c}**`), n.push(">"), l && n.push(`> ${l}`), i++;
        continue;
      }
    }
    n.push(r), i++;
  }
  return n.join(`
`);
}
function Gyp(e) {
  let t = Wyp(e),
    n = !1;
  for (;;) {
    const i = jyp.exec(t);
    if (!i || i.index === void 0) break;
    const r = i.index,
      s = r + i[0].length,
      o = t.slice(s),
      a = Vyp.exec(o);
    if (!a || a.index === void 0) {
      t = `${t.slice(0, r)}${t.slice(s)}`, n = !0;
      break;
    }
    const c = s + a.index,
      l = c + a[0].length,
      u = t.slice(s, c),
      h = wib(u);
    t = `${t.slice(0, r)}
${h}
${t.slice(l)}`;
  }
  return n || (t = Cib(t)), t;
}
var GHo,
  jyp,
  Vyp,
  qyp = W({
    "markdownUtils.js"() {
      "use strict";

      I(), GHo = {
        NOTE: "Note",
        TIP: "Tip",
        IMPORTANT: "Important",
        WARNING: "Warning",
        CAUTION: "Caution"
      }, jyp = /(?:<!--|&lt;!--)\s*CURSOR_SUMMARY\s*(?:-->|--&gt;)/i, Vyp = /(?:<!--|&lt;!--)\s*\/\s*CURSOR_SUMMARY\s*(?:-->|--&gt;)/i;
    }
  });
function Tib(e) {
  const [t, n] = $t(!1),
    [i, r] = $t(!1);
  let s;
  const o = u => u && (u = u.replace(/(&nbsp;|\s)*<a[^>]*cursor\.com[^>]*>[\s\S]*?<\/a>(&nbsp;|\s)*/gi, ""), u = Gyp(u), u = u.replace(/(---\s*\n*\s*)+/g, `---
`), u.trim()),
    a = () => e.content ? o(e.content) : "",
    c = () => e.maxHeight ?? Xyp,
    l = () => {
      s && r(s.scrollHeight > c());
    };
  return il(() => {
    setTimeout(l, 0);
    const u = new ResizeObserver(() => {
      l();
    });
    s && u.observe(s), Rn(() => {
      u.disconnect();
    });
  }), _e(Dt, {
    get when() {
      return e.content;
    },
    get children() {
      var u = Yyp(),
        h = u.firstChild,
        p = s;
      return typeof p == "function" ? ou(p, h) : s = h, h.style.setProperty("overflow", "hidden"), h.style.setProperty("position", "relative"), Fe(h, _e(u6o, {
        get content() {
          return a();
        },
        get isTrusted() {
          return e.isTrusted ?? !1;
        },
        supportThemeIcons: !0,
        supportHtml: !0
      }), null), Fe(h, _e(Dt, {
        get when() {
          return Wr(() => !t())() && i();
        },
        get children() {
          var g = zyp();
          return g.style.setProperty("position", "absolute"), g.style.setProperty("bottom", "0"), g.style.setProperty("left", "0"), g.style.setProperty("right", "0"), g.style.setProperty("height", "40px"), g.style.setProperty("background", "linear-gradient(to top, var(--vscode-editor-background) 0%, transparent 100%)"), g.style.setProperty("pointer-events", "none"), g;
        }
      }), null), Fe(u, _e(Dt, {
        get when() {
          return i();
        },
        get children() {
          var g = Kyp();
          return g.addEventListener("click", () => n(!t())), Fe(g, () => t() ? "Less" : "More"), g;
        }
      }), null), Dn(g => (g = t() ? "none" : `${c()}px`) != null ? h.style.setProperty("max-height", g) : h.style.removeProperty("max-height")), u;
    }
  });
}
var zyp,
  Kyp,
  Yyp,
  Xyp,
  Eib = W({
    "ReviewChangesMarkdownDescription.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), qyp(), tip(), WHo(), zyp = Et("<div>"), Kyp = Et("<button class=smart-review-panel__summary-more-button>"), Yyp = Et("<div class=smart-review-panel__summary-text><div class=smart-review-panel__summary-content>"), Xyp = 300;
    }
  });
function Iib(e) {
  const t = e.trim().split(/\s+/);
  return t.length >= 2 ? (t[0][0] + t[t.length - 1][0]).toUpperCase() : e.substring(0, 2).toUpperCase();
}
function xib(e) {
  const t = xr(),
    n = Ug(),
    i = $a(n, jHo),
    r = v => n.set(jHo, v),
    s = $a(n, VHo),
    o = v => n.set(VHo, v),
    a = $a(n, qHo),
    c = v => n.set(qHo, v),
    {
      linesAdded: l,
      linesRemoved: u
    } = nbp(() => [...e.resources]);
  sn(() => {
    const v = e.resources.length;
    v > 0 && r(v);
  }), sn(() => {
    const v = l();
    v > 0 && o(v);
  }), sn(() => {
    const v = u();
    v > 0 && c(v);
  });
  const h = He(() => {
      const v = e.resources.length,
        b = i();
      return (e.isLoading ?? !1) && v === 0 && b !== void 0 && b > 0 ? b : v;
    }),
    p = He(() => {
      const v = l(),
        b = s();
      return (e.isLoading ?? !1) && v === 0 && b !== void 0 && b > 0 && e.resources.length === 0 ? b : v;
    }),
    g = He(() => {
      const v = u(),
        b = a();
      return (e.isLoading ?? !1) && v === 0 && b !== void 0 && b > 0 && e.resources.length === 0 ? b : v;
    }),
    f = () => e.tabs !== void 0 && e.tabs.length > 0;
  return [(() => {
    var v = rSp(),
      b = v.firstChild,
      y = b.firstChild,
      w = y.firstChild,
      E = b.nextSibling,
      x = E.firstChild,
      A = x.firstChild,
      M = A.nextSibling,
      D = M.firstChild,
      L = D.nextSibling;
    return Fe(v, _e(Dt, {
      get when() {
        return e.prStatus;
      },
      get children() {
        return _e(Aib, {
          get status() {
            return e.prStatus;
          }
        });
      }
    }), b), Fe(w, () => e.title || "\xA0"), Fe(y, _e(Dt, {
      get when() {
        return e.prUrl;
      },
      get children() {
        return _e(bv, {
          class: "smart-review-panel__external-link-icon",
          get codicon() {
            return Oe.linkExternal;
          },
          hintText: "Open in GitHub",
          onClick: () => {
            t.analyticsService.trackEvent("pr_review.open_in_github_clicked"), e.onOpenUrl?.(e.prUrl);
          },
          size: 18
        });
      }
    }), null), Fe(y, _e(Dt, {
      get when() {
        return e.rightTitleElement;
      },
      get children() {
        var O = Zyp();
        return Fe(O, () => e.rightTitleElement), O;
      }
    }), null), Fe(b, _e(Dt, {
      get when() {
        return e.summary;
      },
      get children() {
        return _e(Tib, {
          get content() {
            return e.summary;
          },
          get maxHeight() {
            return e.summaryMaxHeight;
          },
          get isTrusted() {
            return e.summaryIsTrusted;
          }
        });
      }
    }), null), Fe(D, (() => {
      var O = Wr(() => h() === 1);
      return () => O() ? "1 file" : `${h()} files`;
    })()), Fe(M, _e(Dt, {
      get when() {
        return p() > 0 || g() > 0;
      },
      get children() {
        return Qyp();
      }
    }), L), Fe(L, (() => {
      var O = Wr(() => p() > 0);
      return () => O() && (() => {
        var F = aSp(),
          H = F.firstChild;
        return Fe(F, p, null), F;
      })();
    })(), null), Fe(L, (() => {
      var O = Wr(() => g() > 0);
      return () => O() && (() => {
        var F = cSp(),
          H = F.firstChild;
        return Fe(F, g, null), F;
      })();
    })(), null), Fe(E, _e(Dt, {
      get when() {
        return e.issuesCount !== void 0 && e.issuesCount > 0;
      },
      get children() {
        var O = Jyp(),
          F = O.firstChild,
          H = F.nextSibling,
          B = H.firstChild;
        return Fe(B, () => `${e.issuesCount} found`), O;
      }
    }), null), Fe(E, _e(Dt, {
      get when() {
        return e.previewLinks && e.previewLinks.length > 0;
      },
      get children() {
        var O = eSp(),
          F = O.firstChild,
          H = F.nextSibling;
        return Fe(H, _e(Nm, {
          get each() {
            return e.previewLinks;
          },
          children: (B, G) => [_e(Dt, {
            get when() {
              return G() > 0;
            },
            get children() {
              return lSp();
            }
          }), (() => {
            var j = uSp(),
              q = j.firstChild,
              z = q.nextSibling;
            return j.addEventListener("click", () => {
              B.url.includes("github.com") ? t.openerService.open(Ae.parse(B.url), {
                openExternal: !0
              }) : (e.onOpenPreviewLink ?? e.onOpenUrl)?.(B.url);
            }), Fe(q, () => B.name), Dn(() => Ki(z, Ft.asClassName(Oe.linkExternal))), j;
          })()]
        })), O;
      }
    }), null), Fe(E, _e(Dt, {
      get when() {
        return e.authorInfo;
      },
      get children() {
        var O = iSp(),
          F = O.firstChild,
          H = F.nextSibling,
          B = H.firstChild,
          G = B.firstChild,
          j = B.nextSibling;
        return Fe(G, _e(Dt, {
          get when() {
            return e.authorInfo.avatarUrl;
          },
          get fallback() {
            return (() => {
              var q = dSp();
              return Fe(q, () => Iib(e.authorInfo.username)), q;
            })();
          },
          get children() {
            var q = tSp();
            return Dn(z => {
              var Y = e.authorInfo.avatarUrl,
                Z = e.authorInfo.username;
              return Y !== z.e && Bs(q, "src", z.e = Y), Z !== z.t && Bs(q, "alt", z.t = Z), z;
            }, {
              e: void 0,
              t: void 0
            }), q;
          }
        })), Fe(B, _e(Dt, {
          get when() {
            return e.authorInfo.hasAgentContribution;
          },
          get children() {
            var q = nSp(),
              z = q.firstChild;
            return Dn(() => Bs(z, "src", $d.asBrowserUri("vs/workbench/services/ai/browser/media/cursor_blame_logo.svg").toString(!0))), q;
          }
        }), null), Fe(j, () => e.authorInfo.username, null), Fe(j, _e(Dt, {
          get when() {
            return e.authorInfo.hasAgentContribution;
          },
          children: " & Agent"
        }), null), O;
      }
    }), null), Fe(E, _e(Dt, {
      get when() {
        return e.additionalMetaSections;
      },
      get children() {
        return e.additionalMetaSections;
      }
    }), null), Dn(() => v.classList.toggle("smart-review-panel__header--no-tabs", !f())), v;
  })(), _e(Dt, {
    get when() {
      return e.tabs && e.tabs.length > 0 || e.rightTabsElement;
    },
    get children() {
      var v = oSp(),
        b = v.firstChild,
        y = b.nextSibling;
      return Fe(b, _e(Nm, {
        get each() {
          return e.tabs;
        },
        children: w => _e(Dt, {
          get when() {
            return w.show === void 0 || w.show();
          },
          fallback: null,
          get children() {
            var E = hSp();
            return MA(E, "click", w.onClick), Fe(E, () => w.label), Dn(x => {
              var A = !!w.active,
                M = !w.active;
              return A !== x.e && E.classList.toggle("active", x.e = A), M !== x.t && E.classList.toggle("inactive", x.t = M), x;
            }, {
              e: void 0,
              t: void 0
            }), E;
          }
        })
      })), Fe(y, _e(Dt, {
        get when() {
          return e.isLoading;
        },
        get children() {
          var w = sSp();
          return Fe(w, _e(Sst, {
            size: 16
          })), w;
        }
      }), null), Fe(y, _e(Dt, {
        get when() {
          return e.rightTabsElement;
        },
        get children() {
          return e.rightTabsElement;
        }
      }), null), v;
    }
  })];
}
function Aib(e) {
  const t = He(() => {
    switch (e.status) {
      case "open":
        return "Open";
      case "closed":
        return "Closed";
      case "draft":
        return "Draft";
      case "merged":
        return "Merged";
      default:
        return e.status, "";
    }
  });
  return (() => {
    var n = pSp();
    return Fe(n, t), Dn(() => Ki(n, `pr-status-header-indicator ${e.status}`)), n;
  })();
}
var Zyp,
  Qyp,
  Jyp,
  eSp,
  tSp,
  nSp,
  iSp,
  rSp,
  sSp,
  oSp,
  aSp,
  cSp,
  lSp,
  uSp,
  dSp,
  hSp,
  pSp,
  jHo,
  VHo,
  qHo,
  Rib = W({
    "ReviewChangesSummaryHeader.js"() {
      "use strict";

      I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Ar(), Qt(), hi(), CC(), ho(), bL(), b_(), iIt(), ibp(), Eib(), WHo(), kHo(), mHo(), Zyp = Et("<div class=smart-review-panel__title-right-element>"), Qyp = Et("<span class=smart-review-panel__changes-file-count>\xB7"), Jyp = Et("<div class=smart-review-panel__meta-section><span class=smart-review-panel__changes-label>Issues</span><div class=smart-review-panel__meta-section-content><span class=smart-review-panel__changes-file-count>"), eSp = Et('<div class="smart-review-panel__meta-section smart-review-panel__deployments-section"><span class=smart-review-panel__changes-label>Deployments</span><div class=smart-review-panel__meta-section-content>'), tSp = Et("<img>"), nSp = Et('<div class="smart-review-panel__author-avatar smart-review-panel__author-avatar--agent"><img alt=Agent>'), iSp = Et('<div class="smart-review-panel__meta-section smart-review-panel__author-section"><span class=smart-review-panel__changes-label>Author</span><div class=smart-review-panel__meta-section-content><div class=smart-review-panel__author-avatars><div class=smart-review-panel__author-avatar></div></div><span class=smart-review-panel__author-username>'), rSp = Et('<div class=smart-review-panel__header><div class=smart-review-panel__title-section><div class=smart-review-panel__title-row><span class=smart-review-panel__title></span></div></div><div class=smart-review-panel__meta-row><div class="smart-review-panel__meta-section smart-review-panel__changes-section"><span class=smart-review-panel__changes-label>Changes</span><div class=smart-review-panel__meta-section-content><span class=smart-review-panel__changes-file-count></span><div class=smart-review-panel__lines-changed-container></div></div></div></div><div class=smart-review-panel__divider>'), sSp = Et("<div class=smart-review-panel__header-tabs-loading-spinner>"), oSp = Et("<div class=smart-review-panel__header-tabs-container><div class=smart-review-panel__header-tabs></div><div class=smart-review-panel__header-tabs-right>"), aSp = Et('<span class="smart-review-panel__lines-changed added">+'), cSp = Et('<span class="smart-review-panel__lines-changed removed">-'), lSp = Et("<span class=smart-review-panel__deployments-separator>\xB7"), uSp = Et("<span class=smart-review-panel__deployment-link><span></span><i>"), dSp = Et("<span class=smart-review-panel__author-initials>"), hSp = Et("<div class=smart-review-panel__header-tab role=button>"), pSp = Et("<div>"), jHo = To(void 0), VHo = To(void 0), qHo = To(void 0);
    }
  });