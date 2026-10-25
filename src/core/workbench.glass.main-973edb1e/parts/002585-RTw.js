async function RTw(t, e, n) {
  const i = ATw(t),
    r = [];
  let s = 0;
  for (; s < i.length;) {
    if (n.isCancellationRequested) return {
      matches: [],
      truncated: !1,
      cancelled: !0
    };
    const o = i[s].scope,
      a = [];
    for (; s < i.length && i[s].scope === o && a.length < Aeg;) a.push(i[s]), s++;
    const l = await o.peekTextSegments(a.map(u => u.unit), n);
    if (n.isCancellationRequested) return {
      matches: [],
      truncated: !1,
      cancelled: !0
    };
    const c = new Map();
    for (const u of l) {
      let d = c.get(u.rowKey);
      d === void 0 && (d = new Map(), c.set(u.rowKey, d));
      let h = d.get(u.bubbleId);
      h === void 0 && (h = [], d.set(u.bubbleId, h)), h.push(u);
    }
    for (const u of a) {
      const d = c.get(u.unit.rowKey)?.get(u.bubbleId);
      if (d === void 0) continue;
      const h = new Map();
      for (const p of d) {
        const f = h.get(p.target) ?? 0,
          g = kXt - r.length,
          _ = QMi(p.text, e.value, e.options, g);
        for (const b of _) r.push({
          scopeId: o.scopeId,
          composerId: o.composerId,
          rowKey: u.unit.rowKey,
          bubbleId: u.bubbleId,
          expansion: u.unit.expansion,
          target: p.target,
          start: b.start,
          end: b.end,
          ordinalInTarget: f + b.matchIndex,
          globalOrdinal: r.length,
          matchText: b.matchText
        });
        if (h.set(p.target, f + _.length), r.length >= kXt) return {
          matches: r,
          truncated: !0,
          cancelled: !1
        };
      }
    }
  }
  return {
    matches: r,
    truncated: !1,
    cancelled: !1
  };
}
function PTw(t) {
  const e = new Pt(),
    n = e.add(new Ze()),
    i = e.add(new Ze()),
    r = e.add(new Ze()),
    s = e.add(new Ze()),
    o = e.add(new OI(sSv));
  let a = 0,
    l = 0,
    c,
    u,
    d,
    h,
    p,
    f = !1;
  const g = () => {
      h?.cancel(), h?.dispose(), h = void 0;
    },
    _ = () => {
      p?.cancel(), p?.dispose(), p = void 0;
    },
    b = A => {
      c = A, t.registry.setSearchActive(A !== void 0);
    },
    y = A => !f && l === A,
    S = (A, P) => {
      const M = A.matches[P];
      if (M === void 0) return !1;
      const N = t.registry.getScope(M.scopeId);
      if (N === void 0) return !1;
      _(), l++;
      const O = l,
        U = new Al();
      return p = U, N.reveal(M, U.token, A.query).then(j => {
        !j.ok || U.token.isCancellationRequested || !y(O) || r.fire({
          generation: a,
          navigationToken: O,
          query: A.query,
          match: M,
          reveal: j
        });
      }).catch(Sr), !0;
    },
    k = (A, P) => {
      if (f) return;
      if (A.value.length === 0) {
        I();
        return;
      }
      a++, P || l++, g(), P || (_(), u = void 0, d = void 0);
      const M = {
        value: A.value,
        options: {
          isRegex: A.options.isRegex,
          isCaseSensitive: A.options.isCaseSensitive,
          isWholeWord: A.options.isWholeWord
        }
      };
      b(M);
      const N = a;
      P && u !== void 0 && (u = {
        ...u,
        generation: N,
        query: M
      }), n.fire(), o.trigger(async () => {
        if (f || a !== N) return;
        const O = new Al();
        h = O;
        try {
          const U = await RTw(t.registry, M, O.token);
          if (U.cancelled || O.token.isCancellationRequested || f || a !== N) return;
          const j = d,
            $ = j === void 0 ? -1 : U.matches.findIndex(z => ITw(z, j)),
            H = U.matches.length === 0 ? -1 : $ >= 0 ? $ : 0,
            W = {
              generation: N,
              query: M,
              matches: U.matches,
              currentIndex: H,
              truncated: U.truncated
            };
          u = W, d = W.matches[H], i.fire(W), P && H < 0 ? _() : H >= 0 && (!P || $ < 0) && S(W, H);
        } finally {
          h === O && (h = void 0), O.dispose();
        }
      }).catch(Sr);
    },
    w = A => {
      k(A, !1);
    },
    T = A => {
      const P = u;
      if (P === void 0 || P.matches.length === 0) return;
      const M = A === "previous" ? P.currentIndex <= 0 ? P.matches.length - 1 : P.currentIndex - 1 : P.currentIndex >= P.matches.length - 1 ? 0 : P.currentIndex + 1,
        N = {
          ...P,
          currentIndex: M
        },
        O = N.matches[M];
      O === void 0 || t.registry.getScope(O.scopeId) === void 0 || (u = N, d = O, i.fire(N), S(N, M));
    },
    I = () => {
      f || (a++, l++, g(), _(), o.cancel(), b(void 0), u = void 0, d = void 0, s.fire());
    };
  return e.add(t.registry.onDidChangeScopes(() => {
    c !== void 0 && k(c, !0);
  })), {
    onDidStartSearch: n.event,
    onDidChangeSnapshot: i.event,
    onDidRevealMatch: r.event,
    onDidStopFind: s.event,
    startSearch: w,
    navigate: T,
    stop: I,
    async getResultCount() {
      const A = u;
      if (!(A === void 0 || A.matches.length === 0)) return {
        resultIndex: Math.max(A.currentIndex, 0),
        resultCount: A.matches.length
      };
    },
    getSnapshot() {
      return u;
    },
    dispose() {
      f || (g(), _(), b(void 0), f = !0, e.dispose());
    }
  };
}
var sSv,
  MTw = L({
    "composerTranscriptFindEngine.js"() {
      "use strict";

      E(), fo(), Xn(), bi(), qt(), Ve(), HMn(), wXt(), sSv = 75;
    }
  });
function DTw(t) {
  const e = t.ownerDocument?.defaultView;
  return e != null && t instanceof e.Element;
}
function NTw(t, e) {
  const n = Qr(t);
  for (let i = t.parentElement; i !== null; i = i.parentElement) {
    const r = n.getComputedStyle(i),
      s = EQl.has(r.overflowY) && i.scrollHeight > i.clientHeight,
      o = EQl.has(r.overflowX) && i.scrollWidth > i.clientWidth;
    if (!s && !o) continue;
    const a = e.getBoundingClientRect(),
      l = a.height > 0 ? a : t.getBoundingClientRect(),
      c = i.getBoundingClientRect();
    s && (i.scrollTop += l.top - c.top - (i.clientHeight - l.height) / 2), o && (i.scrollLeft += l.left - c.left - (i.clientWidth - l.width) / 2);
  }
}
function LTw(t, e) {
  const n = DTw(e.startContainer) ? e.startContainer : e.startContainer.parentElement,
    i = n?.closest(".virtualized-composer-messages-scroll-container");
  if (!i) {
    n && NTw(n, e);
    return;
  }
  if (!t.contains(i)) return;
  const r = i.getBoundingClientRect(),
    s = e.getBoundingClientRect(),
    o = s.height > 0 ? s : n?.getBoundingClientRect();
  if (!o) return;
  const l = o.top - r.top + i.scrollTop - i.clientHeight / 2 + o.height / 2,
    c = Math.max(0, i.scrollHeight - i.clientHeight),
    u = Math.max(0, Math.min(l, c));
  if (MX0(i, u)) return i;
}
function OTw(t, e) {
  return t.scopeId === e.scopeId && t.bubbleId === e.bubbleId && t.target === e.target && t.ordinalInTarget === e.ordinalInTarget;
}
function oSv({
  registry: t,
  getContainer: e,
  highlightKeys: n = CQl
}) {
  const i = new Pt(),
    r = i.add(PTw({
      registry: t
    })),
    s = i.add(new Ze()),
    o = i.add(new Ze());
  let a,
    l,
    c,
    u = JRs,
    d = !1,
    h,
    p,
    f;
  const g = H => {
      p !== H && (f?.(), f = TTw(H, n), p = f !== void 0 ? H : void 0);
    },
    _ = () => {
      f?.(), f = void 0, p = void 0;
    },
    b = H => {
      d || (u = H, o.fire(H));
    },
    y = ({
      resultIndex: H,
      resultCount: W,
      truncated: z
    }) => {
      b({
        ...u,
        resultIndex: H,
        resultCount: W,
        truncated: z,
        resultPending: !1
      });
    },
    S = () => {
      const H = e(),
        W = H !== void 0 ? Qr(H) : h;
      if (W === void 0 || !("highlights" in W.CSS)) {
        h = void 0;
        return;
      }
      W.CSS.highlights.delete(n.all), W.CSS.highlights.delete(n.current), H === void 0 && (h = void 0);
    },
    k = (H, W) => {
      const z = e();
      if (z === void 0) return;
      const K = Qr(z);
      !("Highlight" in K) || !("highlights" in K.CSS) || (h = K, g(K.document), H.length > 0 && K.CSS.highlights.set(n.all, new K.Highlight(...H)), W.length > 0 && K.CSS.highlights.set(n.current, new K.Highlight(...W)));
    },
    w = H => {
      d || s.fire(H);
    },
    T = (H, W) => {
      if (S(), H.matches.length === 0) return null;
      const z = new Map();
      for (let Q = 0; Q < H.matches.length; Q++) {
        const X = H.matches[Q];
        let ee = z.get(X.scopeId);
        ee === void 0 && (ee = new Map(), z.set(X.scopeId, ee));
        let te = ee.get(X.bubbleId);
        te === void 0 && (te = new Map(), ee.set(X.bubbleId, te));
        let ie = te.get(X.target);
        ie === void 0 && (ie = [], te.set(X.target, ie)), ie.push({
          match: X,
          index: Q
        });
      }
      const K = [],
        G = [];
      let Y = null;
      for (const [Q, X] of z) {
        const ee = t.getScope(Q)?.getMountedTargets();
        if (ee !== void 0) for (const [te, ie] of X) {
          const re = ee.elementsByBubbleId.get(te);
          if (re !== void 0) for (const [se, oe] of ie) {
            const ce = W !== void 0 && W.match.scopeId === Q && W.match.bubbleId === te && W.match.target === se && W !== void 0 ? {
              domSnapshot: W.reveal.domSnapshot
            } : Ieg(re, se);
            if (ce === void 0) continue;
            const ae = oe.reduce((ue, pe) => Math.max(ue, pe.match.ordinalInTarget), 0),
              de = QMi(ce.domSnapshot.text, H.query.value, H.query.options, ae + 1);
            for (const ue of oe) {
              const pe = de[ue.match.ordinalInTarget];
              if (pe === void 0) continue;
              const me = Z_s(pe, ce.domSnapshot.textNodes);
              me !== null && (ue.index === H.currentIndex ? (Y = me, G.push(me)) : K.push(me));
            }
          }
        }
      }
      return k(K, G), Y;
    },
    I = () => {
      S();
      const H = c;
      if (H === void 0 || H.matches.length === 0) return null;
      const W = [],
        z = [];
      let K = null;
      for (let G = 0; G < H.matches.length; G++) {
        const Y = Z_s(H.matches[G], H.domSnapshot.textNodes);
        Y !== null && (G === H.currentIndex ? (K = Y, z.push(Y)) : W.push(Y));
      }
      return k(W, z), K;
    },
    A = H => {
      const W = e();
      H !== null && W !== void 0 && LTw(W, H);
    },
    P = (H, W) => {
      const z = e(),
        K = z === void 0 ? {
          text: "",
          textNodes: []
        } : XIl(z, aSv, lSv),
        G = QMi(K.text, H.value, H.options, kXt);
      c = {
        query: H,
        domSnapshot: K,
        matches: G,
        currentIndex: G.length === 0 ? -1 : Math.max(0, Math.min(W ?? 0, G.length - 1))
      }, y({
        resultIndex: c.currentIndex,
        resultCount: G.length,
        truncated: G.length >= kXt
      }), w(G.length > 0);
      const Y = I();
      W === void 0 && A(Y);
    },
    M = (H, W) => {
      if (d) return;
      if (t.getScopes().length === 0) {
        l === "transcript" && r.stop(), l = "dom", P(H, W);
        return;
      }
      c = void 0, l = "transcript", u.resultCount === 0 && !u.resultPending && b({
        ...u,
        resultPending: !0
      }), r.startSearch(H);
    },
    N = H => {
      const W = c;
      if (W === void 0 || W.matches.length === 0) return;
      const z = H ? W.currentIndex <= 0 ? W.matches.length - 1 : W.currentIndex - 1 : W.currentIndex >= W.matches.length - 1 ? 0 : W.currentIndex + 1;
      c = {
        ...W,
        currentIndex: z
      }, y({
        resultIndex: z,
        resultCount: W.matches.length,
        truncated: W.matches.length >= kXt
      }), A(I());
    };
  i.add(r.onDidStartSearch(() => {
    l === "transcript" && a !== void 0 && u.query === a.value && u.resultCount > 0 || (b({
      ...u,
      resultIndex: -1,
      resultCount: 0,
      truncated: !1
    }), l === "transcript" && (S(), w(!1)));
  })), i.add(r.onDidStopFind(() => {
    y({
      resultIndex: -1,
      resultCount: 0,
      truncated: !1
    }), S();
  })), i.add(r.onDidChangeSnapshot(H => {
    l === "transcript" && (y({
      resultIndex: H.currentIndex,
      resultCount: H.matches.length,
      truncated: H.truncated
    }), w(H.matches.length > 0), T(H));
  })), i.add(r.onDidRevealMatch(H => {
    if (l !== "transcript") return;
    const W = r.getSnapshot();
    W === void 0 || W.generation !== H.generation || W.matches[W.currentIndex] === void 0 || !OTw(W.matches[W.currentIndex], H.match) || A(T(W, H));
  })), i.add(t.onDidChangeScopes(() => {
    if (d || a === void 0) return;
    const H = t.getScopes().length > 0;
    (H && l === "dom" || !H && l === "transcript") && M(a);
  }));
  const O = () => {
      a = void 0, l = void 0, c = void 0, r.stop();
    },
    U = (H, W) => {
      if (!d) {
        if (b({
          ...u,
          query: H,
          options: W,
          resultIndex: -1,
          resultCount: 0,
          truncated: !1,
          resultPending: H.length > 0
        }), H.length === 0) {
          O();
          return;
        }
        a = {
          value: H,
          options: W
        }, M(a);
      }
    },
    j = H => {
      d || (l === "dom" ? N(H) : r.navigate(H ? "previous" : "next"));
    };
  return {
    controller: {
      onDidChangeSnapshot: o.event,
      getSnapshot() {
        return u;
      },
      reveal() {
        d || (b({
          ...u,
          visible: !0,
          focusRequest: u.focusRequest + 1
        }), u.query.length > 0 && a === void 0 && (a = {
          value: u.query,
          options: u.options
        }, M(a)));
      },
      hide(H = !0) {
        if (d) return;
        const W = u.visible;
        b({
          ...u,
          visible: !1
        }), O(), W && H && e()?.focus();
      },
      setQuery(H) {
        U(H, u.options);
      },
      setOptions(H) {
        U(u.query, H);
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
    updateQuery: U,
    stopSearch: O,
    refreshSearch() {
      if (d) return;
      const H = a,
        W = l === "dom" ? c?.currentIndex : void 0;
      r.stop(), c = void 0, l = void 0, S(), H !== void 0 && M(H, W);
    },
    getResultCount() {
      if (l === "dom") {
        const H = c;
        return Promise.resolve(H === void 0 || H.matches.length === 0 ? void 0 : {
          resultIndex: Math.max(H.currentIndex, 0),
          resultCount: H.matches.length
        });
      }
      return l === "transcript" ? r.getResultCount() : Promise.resolve(void 0);
    },
    dispose() {
      d || (d = !0, O(), S(), _(), i.dispose());
    }
  };
}
var JRs,
  aSv,
  lSv,
  EQl,
  cSv = L({
    "composerFindController.js"() {
      "use strict";

      E(), qn(), qt(), Ve(), HMn(), FYg(), ETw(), MTw(), wXt(), JRs = Object.freeze({
        visible: !1,
        focusRequest: 0,
        query: "",
        options: Object.freeze({
          isRegex: !1,
          isCaseSensitive: !1,
          isWholeWord: !1
        }),
        resultIndex: -1,
        resultCount: 0,
        truncated: !1,
        resultPending: !1
      }), aSv = ".composer-messages-container, .composer-messages, .conversation-container, [data-composer-messages]", lSv = `.composer-messages-standalone-sidecar-host, [${Meg}]`, EQl = new Set(["auto", "scroll"]);
    }
  }),
  e2s,
  FTw = L({
    "composerFindWidget.js"() {
      "use strict";

      E(), Vi(), wg(), f1(), nu(), _Jt(), F4(), wXt(), e2s = class extends CRt {
        constructor(t, e, n, i, r) {
          super({
            showCommonFindToggles: !0,
            checkImeCompletionState: t.checkImeCompletionState,
            enableSash: !0,
            showResultCount: !0,
            matchesLimit: kXt,
            initialWidth: 419
          }, e, n, i, r), this._delegate = t, this._findWidgetFocused = PTt.bindTo(n), this._register(t.hasFindResult(s => {
            this.updateButtons(s), this.focusFindBox();
          })), this._register(t.onDidStopFind(() => {
            this.updateButtons(!1);
          }));
        }
        async _getResultCount() {
          return await this._delegate.getResultCount();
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
      }, e2s = Ae([F(1, XN), F(2, Dr), F(3, iv), F(4, Nl)], e2s);
    }
  }),
  BTw = L({
    "composerFindWidget.css"() {}
  });
function UTw(t) {
  const e = as(),
    n = Zw0(),
    i = new Pt(),
    r = oSv({
      registry: n,
      getContainer: t.containerRef
    });
  let s, o;
  const a = {
      hasFindResult: r.onDidChangeHasResult,
      onDidStopFind: r.onDidStopFind,
      checkImeCompletionState: !0,
      find(d, h) {
        h ? r.controller.findPrevious() : r.controller.findNext();
      },
      updateFind(d, h) {
        r.updateQuery(d, h);
      },
      stopFind() {
        r.stopSearch();
      },
      focus() {
        t.containerRef()?.focus();
      },
      getResultCount() {
        return r.getResultCount();
      }
    },
    l = {
      ...r.controller,
      reveal() {
        s?.reveal(), s?.layout(t.containerRef()?.clientWidth ?? 0);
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
    c = () => {
      const d = t.containerRef();
      d === void 0 || s !== void 0 || (o = d.ownerDocument.createElement("div"), o.className = "composer-find-widget-container", s = e.instantiationService.createInstance(e2s, a), d.insertBefore(o, d.firstChild), o.appendChild(s.getDomNode()));
    };
  i.add(r.controller.onDidChangeSnapshot(() => {
    s?.updateResultCount();
  }));
  let u;
  return jn(() => {
    const d = t.containerRef(),
      h = t.composerId();
    d === void 0 || h.length === 0 || (c(), u !== void 0 && u !== h && r.refreshSearch(), u = h);
  }), tu(() => {
    const d = e.composerViewsService;
    i.add(d.onRevealFindWidget(h => {
      h.composerId === t.composerId() && s && l.reveal();
    })), i.add(d.onHideFindWidget(h => {
      h.composerId === t.composerId() && l.hide();
    })), i.add(d.onFindNext(h => {
      h.composerId === t.composerId() && l.findNext();
    })), i.add(d.onFindPrevious(h => {
      h.composerId === t.composerId() && l.findPrevious();
    }));
  }), Zn(() => {
    i.dispose(), s?.dispose(), s = void 0, o?.remove(), o = void 0, r.dispose();
  }), null;
}
var jTw = L({
  "ComposerFindWidgetHost.js"() {
    "use strict";

    E(), _i(), Ve(), Vo(), cSv(), nbs(), FTw(), BTw();
  }
});
function $Tw(t) {
  return t ? t.data.hasLoaded ? "loaded" : "loading" : "missing";
}
function HTw(t) {
  if (t.handle) return !1;
  switch (t.lookupState) {
    case "pending":
    case "loaded":
      return !1;
    case "missing":
      return !0;
    case "loading":
      return !t.isReferenced();
  }
}
var WTw = L({
  "composerPaneLoadState.js"() {
    "use strict";

    E();
  }
});
function GTw(t) {
  const e = t.plugin.displayName || t.plugin.name;
  return Ie(FV, {
    class: "fade-in-fast",
    reactComponent: gHk,
    get reactProps() {
      return {
        frame: "standalone",
        plugin: {
          displayName: e,
          logoUrl: t.plugin.logoUrl,
          publisher: t.plugin.publisher
        },
        pluginDisplayName: e,
        onDetailsClick: t.onDetailsClick,
        onTryInChat: () => t.onTryInChat(t.plugin),
        tryInChatKbs: vr ? "\u2318\u23CE" : "Ctrl+\u23CE"
      };
    }
  });
}
var qTw = L({
    "ComposerPluginInstalledCard.js"() {
      "use strict";

      E(), ut(), lp(), Ri(), Pw();
    }
  }),
  zTw = L({
    "GlassSubagentBreadcrumb.css"() {}
  });
function VTw(t) {
  const e = as(),
    n = vt(() => {
      const o = t.composerId(),
        a = t.selectedConversationComposerId();
      return a === o ? [] : [o, a];
    }),
    i = vt(() => e.workbenchEnvironmentService.isGlass && !t.isStandaloneComposer() && n().length > 1),
    r = o => o === t.composerId() ? t.currentComposer().name ?? e.composerDataService.getComposerTitle(o) : e.composerDataService.getComposerTitle(o),
    s = o => {
      if (o === t.composerId()) {
        t.updateCurrentComposer({
          selectedSubComposerId: void 0
        }), t.setSelectedConversationComposerId(t.composerId());
        return;
      }
      t.updateCurrentComposer({
        selectedSubComposerId: o
      }), t.setSelectedConversationComposerId(o);
    };
  return Ie(Bt, {
    get when() {
      return i();
    },
    get children() {
      var o = uSv();
      return je(o, Ie(Nu, {
        get each() {
          return n();
        },
        children: (a, l) => [Ie(hSv, {
          variant: "ghost",
          size: "sm",
          align: "left",
          onClick: () => s(a),
          get title() {
            return r(a);
          },
          get class() {
            return `glass-subagent-breadcrumb__button ${a === t.selectedConversationComposerId() ? "glass-subagent-breadcrumb__button--selected" : "glass-subagent-breadcrumb__button--unselected"}`;
          },
          get children() {
            return r(a);
          }
        }), Ie(Bt, {
          get when() {
            return l() < n().length - 1;
          },
          get children() {
            return Ie(dSv, {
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
      })), Wn(a => (a = t.sharedBorder()) != null ? o.style.setProperty("--glass-subagent-breadcrumb-border-bottom", a) : o.style.removeProperty("--glass-subagent-breadcrumb-border-bottom")), o;
    }
  });
}
var uSv,
  dSv,
  hSv,
  KTw = L({
    "GlassSubagentBreadcrumb.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Rt(), _i(), Pw(), Vo(), zTw(), uSv = Ct("<div class=glass-subagent-breadcrumb>"), dSv = tx($t), hSv = tx(Fn);
    }
  }),
  YTw = L({
    "InlineAgentTabs.css"() {}
  });
function IQl(t) {
  const e = t;
  let n,
    i,
    r,
    s,
    o,
    a,
    l = !1,
    c = !1,
    u = !1;
  const d = () => e.shouldAttach !== !1,
    h = w => {
      u !== w && (u = w, e.onReadyChange?.(w));
    },
    p = () => {
      c || !n || (c = !0, queueMicrotask(() => {
        if (c = !1, !!n) {
          if (!d()) {
            h(!1);
            return;
          }
          k();
        }
      }));
    },
    f = () => {
      r !== void 0 && (window.clearInterval(r), r = void 0);
    },
    g = () => {
      o && a && o.removeEventListener("scroll", a), s && (s.classList.remove(t2s), s.classList.remove(DOn), s.classList.remove(xQl)), s = void 0, o = void 0, a = void 0;
    },
    _ = () => {
      if (!s || !o) return;
      const w = Math.max(0, o.scrollWidth - o.clientWidth),
        T = w > 1,
        I = s.classList.contains(DOn),
        A = T && (I ? o.scrollLeft < w - 1 : o.scrollLeft > 1);
      s.classList.toggle(t2s, A);
    },
    b = w => {
      const {
          composite: T,
          scrollElement: I
        } = w,
        A = T.querySelector(":scope > .auxiliary-bar-title-sidebar-toggle");
      if (!A) {
        T.classList.remove(DOn);
        return;
      }
      const P = A.getBoundingClientRect(),
        M = I.getBoundingClientRect(),
        N = P.left >= M.right;
      T.classList.toggle(DOn, N);
    },
    y = () => {
      if (!n || !Qut(n) || !jF) {
        g();
        return;
      }
      const w = jF.composite,
        T = w.querySelector(".composite-bar");
      if (!T) {
        g();
        return;
      }
      const I = !0;
      if (w.classList.toggle(xQl, I), !I) {
        w.classList.remove(t2s), w.classList.remove(DOn);
        return;
      }
      if (s === w && o === T && a) {
        b({
          composite: w,
          scrollElement: T
        }), _();
        return;
      }
      g(), s = w, o = T, a = () => _(), o.addEventListener("scroll", a, {
        passive: !0
      }), b({
        composite: w,
        scrollElement: T
      }), _();
    },
    S = () => {
      f(), n && (l = !1, r = window.setInterval(() => {
        const w = n,
          T = jF,
          I = Qut(w),
          A = T?.composite,
          P = !!A && w.contains(A),
          M = !!A && LOn(A),
          N = I && P && M;
        !N && l && (p(), h(!1)), N && y(), l = N;
      }, 250));
    },
    k = () => {
      if (!d()) {
        h(!1);
        return;
      }
      if (!n) return;
      if (MQl(n)) {
        i !== void 0 && (window.clearInterval(i), i = void 0), PQl(n), RQl(), y(), S(), h(!0);
        return;
      }
      h(!1), i === void 0 && (i = window.setInterval(() => {
        if (n) {
          if (!d()) {
            h(!1);
            return;
          }
          MQl(n) && i !== void 0 && (window.clearInterval(i), i = void 0, n && (PQl(n), RQl(), y(), S()), h(!0));
        }
      }, 100));
    };
  return jn(() => {
    const w = d();
    if (!n) {
      w || h(!1);
      return;
    }
    if (w) {
      k();
      return;
    }
    f(), g(), BFi(n), n2s(n), Qut(n) && r2s(n), h(!1);
  }), Zn(() => {
    i !== void 0 && (window.clearInterval(i), i = void 0), f(), g(), n && (Qut(n) && (BFi(n), n2s(n)), Qut(n) && r2s(n)), h(!1);
  }), (() => {
    var w = mSv(),
      T = w.firstChild,
      I = T.firstChild;
    return je(T, Ie(Bt, {
      get when() {
        return e.projectName;
      },
      get children() {
        var A = pSv();
        return je(A, () => e.projectName), A;
      }
    }), I), td(A => {
      n = A, k();
    }, I), w;
  })();
}
var pSv,
  mSv,
  fSv,
  gSv,
  t2s,
  DOn,
  xQl,
  jF,
  NOn,
  FFi,
  vSv,
  LOn,
  AQl,
  RQl,
  _Sv,
  Qut,
  n2s,
  BFi,
  i2s,
  PQl,
  bSv,
  MQl,
  DQl,
  ySv,
  NQl,
  SSv,
  r2s,
  XTw = L({
    "InlineAgentTabs.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), YTw(), pSv = Ct("<div class=inline-agent-tabs__project-title>"), mSv = Ct('<div class="inline-agent-tabs inline-agent-tabs--header-host part auxiliarybar auxiliary-bar-show-agent-tabs"><div class="title inline-agent-tabs__title auxiliary-bar-title--agent-mode"><div class=inline-agent-tabs__slot>'), fSv = ".monaco-workbench .part.auxiliarybar > .title .composite-bar-container", gSv = "inlineAgentTabsHostChanged", t2s = "inline-agent-tabs-scrolled", DOn = "inline-agent-tabs-toggle-right", xQl = "inline-agent-tabs-gradient-enabled", vSv = typeof ResizeObserver < "u", LOn = t => {
        if (!t) return !1;
        const e = t.ownerDocument;
        return !!(t.isConnected && e && e.contains(t));
      }, AQl = t => {
        const e = t ?? jF?.composite;
        if (!e) return;
        const n = e.querySelector(".composite-bar") ?? e;
        LOn(n) && n.dispatchEvent(new CustomEvent(gSv, {
          bubbles: !0
        }));
      }, RQl = () => {
        if (!jF) return;
        jF.composite.querySelectorAll(".composite-bar-action-tab .remove-button").forEach(n => {
          n.style.opacity = "0", n.style.pointerEvents = "none";
        });
      }, _Sv = t => {
        const e = t.getBoundingClientRect().width;
        if (Number.isFinite(e) && e > 0) return e;
        const n = t.parentElement;
        if (n) {
          const i = n.getBoundingClientRect().width;
          if (Number.isFinite(i) && i > 0) return i;
        }
        if (jF) {
          const i = jF.parent.getBoundingClientRect().width;
          if (Number.isFinite(i) && i > 0) return i;
        }
        return e;
      }, Qut = t => !!(jF && t && jF.host === t), n2s = t => {
        if (!jF || t && jF.host !== t) return;
        const e = jF.composite;
        e.style.removeProperty("width"), e.style.removeProperty("maxWidth"), e.style.removeProperty("minWidth");
      }, BFi = t => {
        NOn && (t && FFi && t !== FFi || (NOn.disconnect(), NOn = void 0, FFi = void 0));
      }, i2s = t => {
        if (!Qut(t)) return;
        const e = jF.composite,
          n = _Sv(t);
        if (!Number.isFinite(n) || n <= 0) {
          e.style.removeProperty("width"), e.style.removeProperty("maxWidth"), e.style.removeProperty("minWidth"), AQl();
          return;
        }
        e.style.width = `${n}px`, e.style.maxWidth = "100%", e.style.minWidth = "0px", AQl();
      }, PQl = t => {
        if (Qut(t)) {
          if (n2s(t), !vSv) {
            i2s(t);
            return;
          }
          (!NOn || FFi !== t) && (BFi(), NOn = new ResizeObserver(() => {
            if (!Qut(t)) {
              BFi(t);
              return;
            }
            i2s(t);
          }), FFi = t, NOn.observe(t)), i2s(t);
        }
      }, bSv = () => {
        const t = document.querySelectorAll(fSv);
        for (let e = t.length - 1; e >= 0; e--) {
          const n = t[e];
          if (n.querySelector(".monaco-action-bar .action-item")) return n;
        }
        return t.length > 0 ? t[t.length - 1] : null;
      }, MQl = t => {
        if (!LOn(t)) return !1;
        if (jF) if (!LOn(jF.composite)) r2s(void 0);else return jF.host === t || (t.appendChild(jF.composite), jF.host = t), !0;
        const e = bSv();
        if (!e) return !1;
        const n = e.parentElement;
        if (!n) return !1;
        const i = document.createElement("div");
        return i.className = "inline-agent-tabs__placeholder", n.insertBefore(i, e), t.appendChild(e), jF = {
          host: t,
          placeholder: i,
          parent: n,
          composite: e
        }, NQl(!0), !0;
      }, DQl = () => document.querySelector(".monaco-workbench .part.auxiliarybar > .title"), ySv = "inline-agent-tabs-detached", NQl = t => {
        const e = DQl();
        e && e.classList.toggle(ySv, t);
      }, SSv = () => {
        if (!jF) return !1;
        const t = document.querySelector(".monaco-workbench .part.auxiliarybar > .title");
        if (!t) return !1;
        const e = t.querySelectorAll(".composite-bar-container");
        for (const n of e) if (n !== jF.composite) return !0;
        return !1;
      }, r2s = (t, e) => {
        if (!jF || t && jF.host !== t) return;
        const {
            placeholder: n,
            parent: i,
            composite: r
          } = jF,
          s = e?.restore !== !1,
          o = SSv(),
          a = r.querySelector(".composite-bar"),
          l = a && a.children.length > 0;
        if (s && !o && l) {
          const c = n.parentElement,
            u = c ?? i ?? DQl();
          u ? c ? u.replaceChild(r, n) : (u.appendChild(r), n.remove()) : (i.appendChild(r), n.remove());
        } else n.remove(), LOn(r) && r.remove(), NQl(!1);
        jF = void 0;
      };
    }
  });
function QTw(t) {
  const {
    value: e,
    isLoading: n
  } = MVl({
    cacheKey: "git:isGithubRepo",
    fetchValue: async () => (t.hasGitContextProvider() || (await t.waitForGitContextProvider()), await t.isGithubRepo()),
    defaultValue: !1
  });
  return {
    isGithubRepo: e,
    isLoading: n
  };
}
var ZTw = L({
  "useCachedIsGithubRepo.js"() {
    "use strict";

    E(), DVl();
  }
});
function kSv(t) {
  return t.length === 0 ? [] : t.split(/\r\n|\r|\n/);
}
function JTw(t, e) {
  const n = kSv(t),
    i = kSv(e);
  if (n.length === 0) return {
    added: i.length,
    removed: 0
  };
  if (i.length === 0) return {
    added: 0,
    removed: n.length
  };
  const r = lpe.getDefault().computeDiff(n, i, {
    ignoreTrimWhitespace: !1,
    maxComputationTimeMs: 1e3,
    computeMoves: !1
  });
  let s = 0,
    o = 0;
  for (const a of r.changes) {
    const l = a.original.length,
      c = a.modified.length;
    l === 0 && c > 0 ? s += c : l > 0 && c === 0 ? o += l : l > 0 && c > 0 && (o += l, s += c);
  }
  return {
    added: s,
    removed: o
  };
}
function eEw(t) {
  if (!t || t.length === 0) return {
    added: 0,
    removed: 0
  };
  let e = 0,
    n = 0;
  for (const i of t) {
    const r = JTw(i.originalContent ?? "", i.newContent ?? "");
    e += r.added, n += r.removed;
  }
  return {
    added: e,
    removed: n
  };
}
function tEw(t) {
  const e = t.gitWorktree?.branchName ?? t.reservedWorktree?.branchName ?? "",
    n = t.totalLinesAdded ?? 0,
    i = t.totalLinesRemoved ?? 0;
  if (!(t.applied === !0 && !t.gitWorktree) || n > 0 || i > 0) return {
    branchName: e,
    added: n,
    removed: i
  };
  const s = eEw(t.appliedDiffs);
  return {
    branchName: e,
    added: s.added,
    removed: s.removed
  };
}
function nEw(t) {
  return t.gitWorktree || t.reservedWorktree ? !0 : t.applied !== !0 ? !1 : (t.totalLinesAdded ?? 0) > 0 || (t.totalLinesRemoved ?? 0) > 0 ? !0 : (t.appliedDiffs?.length ?? 0) > 0;
}