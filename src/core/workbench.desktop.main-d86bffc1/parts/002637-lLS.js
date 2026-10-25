function lLS({
  registry: e,
  getContainer: t,
  highlightKeys: n = wmm
}) {
  const i = new We(),
    r = i.add(tLS({
      registry: e
    })),
    s = i.add(new be()),
    o = i.add(new be());
  let a,
    c,
    l,
    u = nLS,
    h = !1,
    p,
    g,
    f;
  const v = z => {
      g !== z && (f?.(), f = YPS(z, n), g = f !== void 0 ? z : void 0);
    },
    b = () => {
      f?.(), f = void 0, g = void 0;
    },
    y = z => {
      h || (u = z, o.fire(z));
    },
    w = ({
      resultIndex: z,
      resultCount: Y,
      truncated: Z
    }) => {
      y({
        ...u,
        resultIndex: z,
        resultCount: Y,
        truncated: Z,
        resultPending: !1
      });
    },
    E = () => {
      const z = t(),
        Y = z !== void 0 ? Ii(z) : p;
      if (Y === void 0 || !("highlights" in Y.CSS)) {
        p = void 0;
        return;
      }
      Y.CSS.highlights.delete(n.all), Y.CSS.highlights.delete(n.current), z === void 0 && (p = void 0);
    },
    x = (z, Y) => {
      const Z = t();
      if (Z === void 0) return;
      const X = Ii(Z);
      !("Highlight" in X) || !("highlights" in X.CSS) || (p = X, v(X.document), z.length > 0 && X.CSS.highlights.set(n.all, new X.Highlight(...z)), Y.length > 0 && X.CSS.highlights.set(n.current, new X.Highlight(...Y)));
    },
    A = z => {
      h || s.fire(z);
    },
    M = (z, Y) => {
      if (E(), z.matches.length === 0) return null;
      const Z = new Map();
      for (let te = 0; te < z.matches.length; te++) {
        const ee = z.matches[te];
        let ne = Z.get(ee.scopeId);
        ne === void 0 && (ne = new Map(), Z.set(ee.scopeId, ne));
        let oe = ne.get(ee.bubbleId);
        oe === void 0 && (oe = new Map(), ne.set(ee.bubbleId, oe));
        let ce = oe.get(ee.target);
        ce === void 0 && (ce = [], oe.set(ee.target, ce)), ce.push({
          match: ee,
          index: te
        });
      }
      const X = [],
        K = [];
      let Q = null;
      for (const [te, ee] of Z) {
        const ne = e.getScope(te)?.getMountedTargets();
        if (ne !== void 0) for (const [oe, ce] of ee) {
          const le = ne.elementsByBubbleId.get(oe);
          if (le !== void 0) for (const [ue, de] of ce) {
            const fe = Y !== void 0 && Y.match.scopeId === te && Y.match.bubbleId === oe && Y.match.target === ue && Y !== void 0 ? {
              domSnapshot: Y.reveal.domSnapshot
            } : J2p(le, ue);
            if (fe === void 0) continue;
            const me = de.reduce((ye, ke) => Math.max(ye, ke.match.ordinalInTarget), 0),
              Ce = _8n(fe.domSnapshot.text, z.query.value, z.query.options, me + 1);
            for (const ye of de) {
              const ke = Ce[ye.match.ordinalInTarget];
              if (ke === void 0) continue;
              const Re = lur(ke, fe.domSnapshot.textNodes);
              Re !== null && (ye.index === z.currentIndex ? (Q = Re, K.push(Re)) : X.push(Re));
            }
          }
        }
      }
      return x(X, K), Q;
    },
    D = () => {
      E();
      const z = l;
      if (z === void 0 || z.matches.length === 0) return null;
      const Y = [],
        Z = [];
      let X = null;
      for (let K = 0; K < z.matches.length; K++) {
        const Q = lur(z.matches[K], z.domSnapshot.textNodes);
        Q !== null && (K === z.currentIndex ? (X = Q, Z.push(Q)) : Y.push(Q));
      }
      return x(Y, Z), X;
    },
    L = z => {
      const Y = t();
      z !== null && Y !== void 0 && aLS(Y, z);
    },
    O = (z, Y) => {
      const Z = t(),
        X = Z === void 0 ? {
          text: "",
          textNodes: []
        } : d6o(Z, iLS, rLS),
        K = _8n(X.text, z.value, z.options, WQt);
      l = {
        query: z,
        domSnapshot: X,
        matches: K,
        currentIndex: K.length === 0 ? -1 : Math.max(0, Math.min(Y ?? 0, K.length - 1))
      }, w({
        resultIndex: l.currentIndex,
        resultCount: K.length,
        truncated: K.length >= WQt
      }), A(K.length > 0);
      const Q = D();
      Y === void 0 && L(Q);
    },
    F = (z, Y) => {
      if (h) return;
      if (e.getScopes().length === 0) {
        c === "transcript" && r.stop(), c = "dom", O(z, Y);
        return;
      }
      l = void 0, c = "transcript", u.resultCount === 0 && !u.resultPending && y({
        ...u,
        resultPending: !0
      }), r.startSearch(z);
    },
    H = z => {
      const Y = l;
      if (Y === void 0 || Y.matches.length === 0) return;
      const Z = z ? Y.currentIndex <= 0 ? Y.matches.length - 1 : Y.currentIndex - 1 : Y.currentIndex >= Y.matches.length - 1 ? 0 : Y.currentIndex + 1;
      l = {
        ...Y,
        currentIndex: Z
      }, w({
        resultIndex: Z,
        resultCount: Y.matches.length,
        truncated: Y.matches.length >= WQt
      }), L(D());
    };
  i.add(r.onDidStartSearch(() => {
    c === "transcript" && a !== void 0 && u.query === a.value && u.resultCount > 0 || (y({
      ...u,
      resultIndex: -1,
      resultCount: 0,
      truncated: !1
    }), c === "transcript" && (E(), A(!1)));
  })), i.add(r.onDidStopFind(() => {
    w({
      resultIndex: -1,
      resultCount: 0,
      truncated: !1
    }), E();
  })), i.add(r.onDidChangeSnapshot(z => {
    c === "transcript" && (w({
      resultIndex: z.currentIndex,
      resultCount: z.matches.length,
      truncated: z.truncated
    }), A(z.matches.length > 0), M(z));
  })), i.add(r.onDidRevealMatch(z => {
    if (c !== "transcript") return;
    const Y = r.getSnapshot();
    Y === void 0 || Y.generation !== z.generation || Y.matches[Y.currentIndex] === void 0 || !cLS(Y.matches[Y.currentIndex], z.match) || L(M(Y, z));
  })), i.add(e.onDidChangeScopes(() => {
    if (h || a === void 0) return;
    const z = e.getScopes().length > 0;
    (z && c === "dom" || !z && c === "transcript") && F(a);
  }));
  const B = () => {
      a = void 0, c = void 0, l = void 0, r.stop();
    },
    G = (z, Y) => {
      if (!h) {
        if (y({
          ...u,
          query: z,
          options: Y,
          resultIndex: -1,
          resultCount: 0,
          truncated: !1,
          resultPending: z.length > 0
        }), z.length === 0) {
          B();
          return;
        }
        a = {
          value: z,
          options: Y
        }, F(a);
      }
    },
    j = z => {
      h || (c === "dom" ? H(z) : r.navigate(z ? "previous" : "next"));
    };
  return {
    controller: {
      onDidChangeSnapshot: o.event,
      getSnapshot() {
        return u;
      },
      reveal() {
        h || (y({
          ...u,
          visible: !0,
          focusRequest: u.focusRequest + 1
        }), u.query.length > 0 && a === void 0 && (a = {
          value: u.query,
          options: u.options
        }, F(a)));
      },
      hide(z = !0) {
        if (h) return;
        const Y = u.visible;
        y({
          ...u,
          visible: !1
        }), B(), Y && z && t()?.focus();
      },
      setQuery(z) {
        G(z, u.options);
      },
      setOptions(z) {
        G(u.query, z);
      },
      findNext() {
        j(!1);
      },
      findPrevious() {
        j(!0);
      }
    },
    onDidChangeHasResult: s.event,
    onDidStopFind: r.onDidStopFind,
    updateQuery: G,
    stopSearch: B,
    refreshSearch() {
      if (h) return;
      const z = a,
        Y = c === "dom" ? l?.currentIndex : void 0;
      r.stop(), l = void 0, c = void 0, E(), z !== void 0 && F(z, Y);
    },
    getResultCount() {
      if (c === "dom") {
        const z = l;
        return Promise.resolve(z === void 0 || z.matches.length === 0 ? void 0 : {
          resultIndex: Math.max(z.currentIndex, 0),
          resultCount: z.matches.length
        });
      }
      return c === "transcript" ? r.getResultCount() : Promise.resolve(void 0);
    },
    dispose() {
      h || (h = !0, B(), E(), b(), i.dispose());
    }
  };
}
I(), dn(), ka(), yu(), ao(), rIt(), T8();
var lpa = class extends kst {
  constructor(e, t, n, i, r) {
    super({
      showCommonFindToggles: !0,
      checkImeCompletionState: e.checkImeCompletionState,
      enableSash: !0,
      showResultCount: !0,
      matchesLimit: WQt,
      initialWidth: 419
    }, t, n, i, r), this._delegate = e, this._findWidgetFocused = knt.bindTo(n), this._register(e.hasFindResult(s => {
      this.updateButtons(s), this.focusFindBox();
    })), this._register(e.onDidStopFind(() => {
      this.updateButtons(!1);
    }));
  }
  async _getResultCount() {
    return await this._delegate.getResultCount();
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
};
lpa = re([C(1, Mv), C(2, Tn), C(3, _a), C(4, Yr)], lpa);
function uLS(e) {
  const t = xr(),
    n = fOb(),
    i = new We(),
    r = lLS({
      registry: n,
      getContainer: e.containerRef
    });
  let s, o;
  const a = {
      hasFindResult: r.onDidChangeHasResult,
      onDidStopFind: r.onDidStopFind,
      checkImeCompletionState: !0,
      find(h, p) {
        p ? r.controller.findPrevious() : r.controller.findNext();
      },
      updateFind(h, p) {
        r.updateQuery(h, p);
      },
      stopFind() {
        r.stopSearch();
      },
      focus() {
        e.containerRef()?.focus();
      },
      getResultCount() {
        return r.getResultCount();
      }
    },
    c = {
      ...r.controller,
      reveal() {
        s?.reveal(), s?.layout(e.containerRef()?.clientWidth ?? 0);
      },
      hide() {
        s?.hide();
      },
      findNext() {
        s?.find(!1);
      },
      findPrevious() {
        s?.find(!0);
      }
    },
    l = () => {
      const h = e.containerRef();
      h === void 0 || s !== void 0 || (o = h.ownerDocument.createElement("div"), o.className = "composer-find-widget-container", s = t.instantiationService.createInstance(lpa, a), h.insertBefore(o, h.firstChild), o.appendChild(s.getDomNode()));
    };
  i.add(r.controller.onDidChangeSnapshot(() => {
    s?.updateResultCount();
  }));
  let u;
  return sn(() => {
    const h = e.containerRef(),
      p = e.composerId();
    h === void 0 || p.length === 0 || (l(), u !== void 0 && u !== p && r.refreshSearch(), u = p);
  }), il(() => {
    const h = t.composerViewsService;
    i.add(h.onRevealFindWidget(p => {
      p.composerId === e.composerId() && s && c.reveal();
    })), i.add(h.onHideFindWidget(p => {
      p.composerId === e.composerId() && c.hide();
    })), i.add(h.onFindNext(p => {
      p.composerId === e.composerId() && c.findNext();
    })), i.add(h.onFindPrevious(p => {
      p.composerId === e.composerId() && c.findPrevious();
    }));
  }), Rn(() => {
    i.dispose(), s?.dispose(), s = void 0, o?.remove(), o = void 0, r.dispose();
  }), null;
}
I();
function dLS(e) {
  return e ? e.data.hasLoaded ? "loaded" : "loading" : "missing";
}
function hLS(e) {
  if (e.handle) return !1;
  switch (e.lookupState) {
    case "pending":
    case "loaded":
      return !1;
    case "missing":
      return !0;
    case "loading":
      return !e.isReferenced();
  }
}
I(), Ve(), a_(), qn(), v0();
function pLS(e) {
  const t = e.plugin.displayName || e.plugin.name;
  return _e(aj, {
    class: "fade-in-fast",
    reactComponent: A__,
    get reactProps() {
      return {
        frame: "standalone",
        plugin: {
          displayName: t,
          logoUrl: e.plugin.logoUrl,
          publisher: e.plugin.publisher
        },
        pluginDisplayName: t,
        onDetailsClick: e.onDetailsClick,
        onTryInChat: () => e.onTryInChat(e.plugin),
        tryInChatKbs: Di ? "\u2318\u23CE" : "Ctrl+\u23CE"
      };
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), mi(), ti(), v0(), ho();
var mLS = Et("<div class=glass-subagent-breadcrumb>"),
  gLS = VI(ki),
  fLS = VI(Sr);
function vLS(e) {
  const t = xr(),
    n = He(() => {
      const o = e.composerId(),
        a = e.selectedConversationComposerId();
      return a === o ? [] : [o, a];
    }),
    i = He(() => t.workbenchEnvironmentService.isGlass && !e.isStandaloneComposer() && n().length > 1),
    r = o => o === e.composerId() ? e.currentComposer().name ?? t.composerDataService.getComposerTitle(o) : t.composerDataService.getComposerTitle(o),
    s = o => {
      if (o === e.composerId()) {
        e.updateCurrentComposer({
          selectedSubComposerId: void 0
        }), e.setSelectedConversationComposerId(e.composerId());
        return;
      }
      e.updateCurrentComposer({
        selectedSubComposerId: o
      }), e.setSelectedConversationComposerId(o);
    };
  return _e(Dt, {
    get when() {
      return i();
    },
    get children() {
      var o = mLS();
      return Fe(o, _e(Nm, {
        get each() {
          return n();
        },
        children: (a, c) => [_e(fLS, {
          variant: "ghost",
          size: "sm",
          align: "left",
          onClick: () => s(a),
          get title() {
            return r(a);
          },
          get class() {
            return `glass-subagent-breadcrumb__button ${a === e.selectedConversationComposerId() ? "glass-subagent-breadcrumb__button--selected" : "glass-subagent-breadcrumb__button--unselected"}`;
          },
          get children() {
            return r(a);
          }
        }), _e(Dt, {
          get when() {
            return c() < n().length - 1;
          },
          get children() {
            return _e(gLS, {
              name: "chevron-right",
              size: 10,
              color: "tertiary",
              style: {
                opacity: .5,
                "flex-shrink": 0
              }
            });
          }
        })]
      })), Dn(a => (a = e.sharedBorder()) != null ? o.style.setProperty("--glass-subagent-breadcrumb-border-bottom", a) : o.style.removeProperty("--glass-subagent-breadcrumb-border-bottom")), o;
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), ti();
var _LS = Et("<div class=inline-agent-tabs__project-title>"),
  bLS = Et('<div class="inline-agent-tabs inline-agent-tabs--header-host part auxiliarybar auxiliary-bar-show-agent-tabs"><div class="title inline-agent-tabs__title auxiliary-bar-title--agent-mode"><div class=inline-agent-tabs__slot>'),
  yLS = ".monaco-workbench .part.auxiliarybar > .title .composite-bar-container",
  SLS = "inlineAgentTabsHostChanged",
  upa = "inline-agent-tabs-scrolled",
  Mqn = "inline-agent-tabs-toggle-right",
  Emm = "inline-agent-tabs-gradient-enabled",
  VN,
  Rtn,
  Dqn,
  kLS = typeof ResizeObserver < "u",
  Pqn = e => {
    if (!e) return !1;
    const t = e.ownerDocument;
    return !!(e.isConnected && t && t.contains(e));
  },
  Imm = e => {
    const t = e ?? VN?.composite;
    if (!t) return;
    const n = t.querySelector(".composite-bar") ?? t;
    Pqn(n) && n.dispatchEvent(new CustomEvent(SLS, {
      bubbles: !0
    }));
  },
  xmm = () => {
    if (!VN) return;
    VN.composite.querySelectorAll(".composite-bar-action-tab .remove-button").forEach(n => {
      n.style.opacity = "0", n.style.pointerEvents = "none";
    });
  },
  wLS = e => {
    const t = e.getBoundingClientRect().width;
    if (Number.isFinite(t) && t > 0) return t;
    const n = e.parentElement;
    if (n) {
      const i = n.getBoundingClientRect().width;
      if (Number.isFinite(i) && i > 0) return i;
    }
    if (VN) {
      const i = VN.parent.getBoundingClientRect().width;
      if (Number.isFinite(i) && i > 0) return i;
    }
    return t;
  },
  Oat = e => !!(VN && e && VN.host === e),
  dpa = e => {
    if (!VN || e && VN.host !== e) return;
    const t = VN.composite;
    t.style.removeProperty("width"), t.style.removeProperty("maxWidth"), t.style.removeProperty("minWidth");
  },
  GCr = e => {
    Rtn && (e && Dqn && e !== Dqn || (Rtn.disconnect(), Rtn = void 0, Dqn = void 0));
  },
  hpa = e => {
    if (!Oat(e)) return;
    const t = VN.composite,
      n = wLS(e);
    if (!Number.isFinite(n) || n <= 0) {
      t.style.removeProperty("width"), t.style.removeProperty("maxWidth"), t.style.removeProperty("minWidth"), Imm();
      return;
    }
    t.style.width = `${n}px`, t.style.maxWidth = "100%", t.style.minWidth = "0px", Imm();
  },
  Amm = e => {
    if (Oat(e)) {
      if (dpa(e), !kLS) {
        hpa(e);
        return;
      }
      (!Rtn || Dqn !== e) && (GCr(), Rtn = new ResizeObserver(() => {
        if (!Oat(e)) {
          GCr(e);
          return;
        }
        hpa(e);
      }), Dqn = e, Rtn.observe(e)), hpa(e);
    }
  },
  CLS = () => {
    const e = document.querySelectorAll(yLS);
    for (let t = e.length - 1; t >= 0; t--) {
      const n = e[t];
      if (n.querySelector(".monaco-action-bar .action-item")) return n;
    }
    return e.length > 0 ? e[e.length - 1] : null;
  },
  Rmm = e => {
    if (!Pqn(e)) return !1;
    if (VN) if (!Pqn(VN.composite)) ppa(void 0);else return VN.host === e || (e.appendChild(VN.composite), VN.host = e), !0;
    const t = CLS();
    if (!t) return !1;
    const n = t.parentElement;
    if (!n) return !1;
    const i = document.createElement("div");
    return i.className = "inline-agent-tabs__placeholder", n.insertBefore(i, t), e.appendChild(t), VN = {
      host: e,
      placeholder: i,
      parent: n,
      composite: t
    }, Dmm(!0), !0;
  },
  Mmm = () => document.querySelector(".monaco-workbench .part.auxiliarybar > .title"),
  TLS = "inline-agent-tabs-detached",
  Dmm = e => {
    const t = Mmm();
    t && t.classList.toggle(TLS, e);
  },
  ELS = () => {
    if (!VN) return !1;
    const e = document.querySelector(".monaco-workbench .part.auxiliarybar > .title");
    if (!e) return !1;
    const t = e.querySelectorAll(".composite-bar-container");
    for (const n of t) if (n !== VN.composite) return !0;
    return !1;
  },
  ppa = (e, t) => {
    if (!VN || e && VN.host !== e) return;
    const {
        placeholder: n,
        parent: i,
        composite: r
      } = VN,
      s = t?.restore !== !1,
      o = ELS(),
      a = r.querySelector(".composite-bar"),
      c = a && a.children.length > 0;
    if (s && !o && c) {
      const l = n.parentElement,
        u = l ?? i ?? Mmm();
      u ? l ? u.replaceChild(r, n) : (u.appendChild(r), n.remove()) : (i.appendChild(r), n.remove());
    } else n.remove(), Pqn(r) && r.remove(), Dmm(!1);
    VN = void 0;
  };
function mpa(e) {
  const t = e;
  let n,
    i,
    r,
    s,
    o,
    a,
    c = !1,
    l = !1,
    u = !1;
  const h = () => t.shouldAttach !== !1,
    p = A => {
      u !== A && (u = A, t.onReadyChange?.(A));
    },
    g = () => {
      l || !n || (l = !0, queueMicrotask(() => {
        if (l = !1, !!n) {
          if (!h()) {
            p(!1);
            return;
          }
          x();
        }
      }));
    },
    f = () => {
      r !== void 0 && (window.clearInterval(r), r = void 0);
    },
    v = () => {
      o && a && o.removeEventListener("scroll", a), s && (s.classList.remove(upa), s.classList.remove(Mqn), s.classList.remove(Emm)), s = void 0, o = void 0, a = void 0;
    },
    b = () => {
      if (!s || !o) return;
      const A = Math.max(0, o.scrollWidth - o.clientWidth),
        M = A > 1,
        D = s.classList.contains(Mqn),
        L = M && (D ? o.scrollLeft < A - 1 : o.scrollLeft > 1);
      s.classList.toggle(upa, L);
    },
    y = A => {
      const {
          composite: M,
          scrollElement: D
        } = A,
        L = M.querySelector(":scope > .auxiliary-bar-title-sidebar-toggle");
      if (!L) {
        M.classList.remove(Mqn);
        return;
      }
      const O = L.getBoundingClientRect(),
        F = D.getBoundingClientRect(),
        H = O.left >= F.right;
      M.classList.toggle(Mqn, H);
    },
    w = () => {
      if (!n || !Oat(n) || !VN) {
        v();
        return;
      }
      const A = VN.composite,
        M = A.querySelector(".composite-bar");
      if (!M) {
        v();
        return;
      }
      const D = !0;
      if (A.classList.toggle(Emm, D), !D) {
        A.classList.remove(upa), A.classList.remove(Mqn);
        return;
      }
      if (s === A && o === M && a) {
        y({
          composite: A,
          scrollElement: M
        }), b();
        return;
      }
      v(), s = A, o = M, a = () => b(), o.addEventListener("scroll", a, {
        passive: !0
      }), y({
        composite: A,
        scrollElement: M
      }), b();
    },
    E = () => {
      f(), n && (c = !1, r = window.setInterval(() => {
        const A = n,
          M = VN,
          D = Oat(A),
          L = M?.composite,
          O = !!L && A.contains(L),
          F = !!L && Pqn(L),
          H = D && O && F;
        !H && c && (g(), p(!1)), H && w(), c = H;
      }, 250));
    },
    x = () => {
      if (!h()) {
        p(!1);
        return;
      }
      if (!n) return;
      if (Rmm(n)) {
        i !== void 0 && (window.clearInterval(i), i = void 0), Amm(n), xmm(), w(), E(), p(!0);
        return;
      }
      p(!1), i === void 0 && (i = window.setInterval(() => {
        if (n) {
          if (!h()) {
            p(!1);
            return;
          }
          Rmm(n) && i !== void 0 && (window.clearInterval(i), i = void 0, n && (Amm(n), xmm(), w(), E()), p(!0));
        }
      }, 100));
    };
  return sn(() => {
    const A = h();
    if (!n) {
      A || p(!1);
      return;
    }
    if (A) {
      x();
      return;
    }
    f(), v(), GCr(n), dpa(n), Oat(n) && ppa(n), p(!1);
  }), Rn(() => {
    i !== void 0 && (window.clearInterval(i), i = void 0), f(), v(), n && (Oat(n) && (GCr(n), dpa(n)), Oat(n) && ppa(n)), p(!1);
  }), (() => {
    var A = bLS(),
      M = A.firstChild,
      D = M.firstChild;
    return Fe(M, _e(Dt, {
      get when() {
        return t.projectName;
      },
      get children() {
        var L = _LS();
        return Fe(L, () => t.projectName), L;
      }
    }), D), ou(L => {
      n = L, x();
    }, D), A;
  })();
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Jt(), Si(), rwt(), ho(), Jw(), bL(), b_(), I();
function ILS(e) {
  const {
    value: t,
    isLoading: n
  } = ada({
    cacheKey: "git:isGithubRepo",
    fetchValue: async () => (e.hasGitContextProvider() || (await e.waitForGitContextProvider()), await e.isGithubRepo()),
    defaultValue: !1
  });
  return {
    isGithubRepo: t,
    isLoading: n
  };
}
Su(), v8n(), S2e();
var Pmm = Et("<div>"),
  xLS = Et('<span class="inline-flex items-center">'),
  ALS = Et('<div class="flex items-center gap-2"><div class=worktree-composer-header__create-pr-button>');
function Lmm(e) {
  return e.length === 0 ? [] : e.split(/\r\n|\r|\n/);
}
function RLS(e, t) {
  const n = Lmm(e),
    i = Lmm(t);
  if (n.length === 0) return {
    added: i.length,
    removed: 0
  };
  if (i.length === 0) return {
    added: 0,
    removed: n.length
  };
  const r = pte.getDefault().computeDiff(n, i, {
    ignoreTrimWhitespace: !1,
    maxComputationTimeMs: 1e3,
    computeMoves: !1
  });
  let s = 0,
    o = 0;
  for (const a of r.changes) {
    const c = a.original.length,
      l = a.modified.length;
    c === 0 && l > 0 ? s += l : c > 0 && l === 0 ? o += c : c > 0 && l > 0 && (o += c, s += l);
  }
  return {
    added: s,
    removed: o
  };
}
function MLS(e) {
  if (!e || e.length === 0) return {
    added: 0,
    removed: 0
  };
  let t = 0,
    n = 0;
  for (const i of e) {
    const r = RLS(i.originalContent ?? "", i.newContent ?? "");
    t += r.added, n += r.removed;
  }
  return {
    added: t,
    removed: n
  };
}
function DLS(e) {
  const t = e.gitWorktree?.branchName ?? e.reservedWorktree?.branchName ?? "",
    n = e.totalLinesAdded ?? 0,
    i = e.totalLinesRemoved ?? 0;
  if (!(e.applied === !0 && !e.gitWorktree) || n > 0 || i > 0) return {
    branchName: t,
    added: n,
    removed: i
  };
  const s = MLS(e.appliedDiffs);
  return {
    branchName: t,
    added: s.added,
    removed: s.removed
  };
}
function PLS(e) {
  return e.gitWorktree || e.reservedWorktree ? !0 : e.applied !== !0 ? !1 : (e.totalLinesAdded ?? 0) > 0 || (e.totalLinesRemoved ?? 0) > 0 ? !0 : (e.appliedDiffs?.length ?? 0) > 0;
}
var gpa = To(!1),
  fpa = To(!1);
function LLS(e) {
  const t = xr(),
    {
      currentComposer: n
    } = $Ie(() => e.composerDataHandle),
    i = () => n(),
    r = Ug();
  r.set(gpa, !1), r.set(fpa, !1);
  const s = $a(r, gpa),
    o = q => r.set(gpa, q),
    a = He(() => {
      const q = i()?.name?.trim();
      return q || e.composerHeader?.name;
    }),
    c = LKp(() => i()?.subagentInfo?.parentComposerId),
    l = He(() => {
      const q = i();
      return q ? o7(q) : !1;
    }),
    {
      hasStagedChanges: u,
      isLoading: h
    } = rum(t.gitContextService),
    {
      isGithubRepo: p,
      isLoading: g
    } = ILS(t.gitContextService),
    f = He(() => !!i()?.gitWorktree && !i()?.gitWorktree?.branchName),
    v = He(() => {
      const q = i();
      return q ? DLS(q) : {
        branchName: "",
        added: 0,
        removed: 0
      };
    }),
    b = He(() => v().branchName),
    y = He(() => v().added),
    w = He(() => v().removed),
    E = He(() => !!i()?.gitWorktree),
    x = He(() => {
      const q = i();
      return q ? PLS(q) : !1;
    }),
    A = He(() => {
      if (!l()) return;
      const q = i()?.modelConfig;
      if (q) return new Cf({
        modelName: q.modelName,
        maxMode: q.maxMode
      });
    }),
    M = $a(r, fpa),
    D = q => r.set(fpa, q),
    L = () => {
      const q = i()?.subagentInfo?.parentComposerId;
      q && t.composerService.openComposer(q);
    },
    O = He(() => y() + w()),
    F = He(() => O() > 0),
    H = He(() => {
      const q = F(),
        z = u(),
        Y = p(),
        Z = h(),
        X = g(),
        K = !!i()?.createdFromBackgroundAgent?.bcId;
      return q && !Z && z && !X && Y && K;
    }),
    B = _mm({
      composerDataHandle: () => e.composerDataHandle
    }),
    G = He(() => e.titleOverride ? e.titleOverride : _e(kmm, {
      get title() {
        return a();
      },
      fallback: "New Agent",
      get hasWorktree() {
        return E();
      },
      get projectName() {
        return c();
      },
      onProjectClick: L,
      get isSpec() {
        return i()?.isSpec ?? !1;
      }
    })),
    j = He(() => !i()?.createdFromBackgroundAgent?.bcId && !i()?.isBestOfNParent && !l() && !x() && e.hideTitleContainer === !0);
  return _e(Dt, {
    get when() {
      return !j();
    },
    get children() {
      var q = Pmm();
      return Fe(q, _e(omm, {
        get title() {
          return G();
        },
        get titleVariant() {
          return e.titleVariant;
        },
        get timestamp() {
          return Wr(() => !!l())() ? new Date(i()?.lastUpdatedAt ?? i()?.createdAt ?? Date.now()) : void 0;
        },
        isWorktreeMode: !0,
        get branchName() {
          return b();
        },
        get diffStats() {
          return {
            totalAdded: y(),
            totalRemoved: w()
          };
        },
        get modelRightContent() {
          return Wr(() => !!A())() ? _e(o6o, {
            get modelDetails() {
              return A();
            },
            hideMaxBadge: !0
          }) : void 0;
        },
        get statusIndicator() {
          return Wr(() => !!f())() ? (() => {
            var z = xLS();
            return Fe(z, _e(Mye, {
              small: !0,
              speed: "medium"
            })), z;
          })() : void 0;
        },
        onCopyBranchName: () => {
          const z = b();
          z && t.clipboardService.writeText(z);
        },
        onMouseEnter: () => o(!0),
        onMouseLeave: () => o(!1),
        get hideTitleContainer() {
          return e.hideTitleContainer;
        },
        get hideMainRow() {
          return e.hideMainRow;
        },
        get hideTitleRow() {
          return l();
        },
        get titleFallbackContent() {
          return e.titleFallbackContent;
        },
        get titleRightContent() {
          return _e(Dt, {
            get when() {
              return H();
            },
            get children() {
              var z = ALS(),
                Y = z.firstChild;
              return Fe(Y, _e(Od, {
                variant: "outline",
                class: "!rounded-[6px] !h-[26px] !min-h-[26px]",
                onClick: () => {
                  if (M()) return;
                  const Z = i()?.composerId;
                  if (!Z) return;
                  const X = t.composerUtilsService.getBestOfNGroupId(Z),
                    K = i()?.initialBestOfNAgentRequestId;
                  t.analyticsService.trackEvent("composer.open_pr.click", {
                    composer_type: E() ? "worktree" : "non_worktree",
                    bestOfNSubmitId: X,
                    initialAgentRequestId: K
                  }), D(!0), (E() ? t.composerService.openWorktreePR(Z, a()) : t.composerService.openCurrentBranchPR(Z, a())).finally(() => D(!1));
                },
                get isLoading() {
                  return M();
                },
                children: "Create PR"
              })), z;
            }
          });
        },
        get optionsRight() {
          return Wr(() => !E())() ? void 0 : (() => {
            var z = Pmm();
            return Fe(z, _e(bv, {
              get codicon() {
                return Oe.ellipsisTwo;
              },
              iconClass: "!text-[14px]",
              onClick: Y => {
                Y.stopPropagation(), Y.preventDefault(), t.contextMenuService.showContextMenu({
                  getAnchor: () => Y.currentTarget,
                  getActions: B,
                  contextKeyService: t.contextKeyService,
                  domForShadowRoot: _C().body
                });
              },
              hintText: "More actions"
            })), Dn(Y => {
              var Z = s() ? "1" : "0",
                X = s() ? "auto" : "none";
              return Z !== Y.e && ((Y.e = Z) != null ? z.style.setProperty("opacity", Z) : z.style.removeProperty("opacity")), X !== Y.t && ((Y.t = X) != null ? z.style.setProperty("pointer-events", X) : z.style.removeProperty("pointer-events")), Y;
            }, {
              e: void 0,
              t: void 0
            }), z;
          })();
        }
      })), Dn(z => (z = l() ? "8px" : void 0) != null ? q.style.setProperty("padding-top", z) : q.style.removeProperty("padding-top")), q;
    }
  });
}
var NLS = Et("<div><span>Chat could not be loaded</span><span>The chat data may have been deleted or is unavailable"),
  _me = Et("<div>"),
  OLS = Et("<div class=inline-agent-tabs-container>"),
  FLS = Et("<div class=composer-sticky-title><div class=composer-sticky-title__text></div><div class=composer-sticky-title__actions>"),
  BLS = Et("<div><div>Composer</div><div>"),
  ULS = Et("<div><div>"),
  $LS = Et("<div class=inline-agent-tabs-empty-chat-container>"),
  HLS = Et('<div class=composer-cloud-transfer-card><span class="composer-cloud-transfer-icon codicon codicon-cloud"></span><div class=composer-cloud-transfer-content><div class=composer-cloud-transfer-title></div><div class=composer-cloud-transfer-subtitle></div></div><div class=composer-cloud-transfer-actions><button type=button class=composer-cloud-transfer-dismiss>Dismiss</button><button type=button class=composer-cloud-transfer-primary>Move'),
  WLS = Et("<div class=composer-cloud-transfer-git-selectors>"),
  GLS = Et("<div class=composer-cloud-transfer-status><div class=composer-cloud-transfer-status-spinner></div><span>Waiting for a safe stopping point before transferring\u2026"),
  jLS = Et("<div class=composer-cloud-transfer-error>"),
  VLS = Et('<div class=composer-cloud-transfer-card-expanded><div class=composer-cloud-transfer-expanded-header><div class=composer-cloud-transfer-expanded-title><span class="composer-cloud-transfer-icon codicon codicon-cloud"></span><span class=composer-cloud-transfer-title>Move to Cloud</span></div><button type=button class=composer-cloud-transfer-dismiss>Cancel</button></div><div class=composer-cloud-transfer-subtitle>Select the branch to continue from, then confirm to transfer this agent to the cloud.</div><div class=composer-cloud-transfer-expanded-actions><button type=button class=composer-cloud-transfer-primary>'),
  qLS = Et("<div class=composer-cloud-transfer-wrapper>"),
  zLS = Et("<span>Click to run Agent Review"),
  KLS = Et("<div tabindex=0>"),
  YLS = Et('<div class=fade-in-fast><div class=fade-in-fast><span class="text-foreground opacity-40 text-[11px] text-nowrap truncate">Start a new chat for better results.');
function XLS() {
  var e = typeof SuppressedError == "function" ? SuppressedError : function (r, s) {
      var o = Error();
      return o.name = "SuppressedError", o.error = r, o.suppressed = s, o;
    },
    t = {},
    n = [];
  function i(r, s) {
    if (s != null) {
      if (Object(s) !== s) throw new TypeError("using declarations can only be used with objects, functions, null, or undefined.");
      if (r) var o = s[Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose")];
      if (o === void 0 && (o = s[Symbol.dispose || Symbol.for("Symbol.dispose")], r)) var a = o;
      if (typeof o != "function") throw new TypeError("Object is not disposable.");
      a && (o = function () {
        try {
          a.call(s);
        } catch (c) {
          return Promise.reject(c);
        }
      }), n.push({
        v: s,
        d: o,
        a: r
      });
    } else r && n.push({
      d: s,
      a: r
    });
    return s;
  }
  return {
    e: t,
    u: i.bind(null, !1),
    a: i.bind(null, !0),
    d: function () {
      var r,
        s = this.e,
        o = 0;
      function a() {
        for (; r = n.pop();) try {
          if (!r.a && o === 1) return o = 0, n.push(r), Promise.resolve().then(a);
          if (r.d) {
            var l = r.d.call(r.v);
            if (r.a) return o |= 2, Promise.resolve(l).then(a, c);
          } else o |= 1;
        } catch (u) {
          return c(u);
        }
        if (o === 1) return s !== t ? Promise.reject(s) : Promise.resolve();
        if (s !== t) throw s;
      }
      function c(l) {
        return s = s !== t ? new e(l, s) : l, a();
      }
      return a();
    }
  };
}
var ZLS = "border-color 50ms ease-in-out",
  Nmm = ".aislash-editor-input";
function QLS({
  event: e,
  container: t,
  inputHostedByPane: n,
  focusInput: i
}) {
  if (!n || !t) return !1;
  const r = t.ownerDocument;
  return r.getSelection()?.toString() || t !== r.activeElement ? !1 : (i(), e.preventDefault(), !0);
}
function vpa(e, t, n, i, r) {
  const s = r.innerWidth - n - Gkt,
    o = r.innerHeight - i - Gkt;
  return {
    x: EKp(Gkt, e, s),
    y: EKp(Gkt, t, o)
  };
}