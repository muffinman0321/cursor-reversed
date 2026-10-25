var c5n,
  Coc,
  j4v,
  $4v,
  M3s,
  D3s,
  N3s = L({
    "private-worker-pool-grouping.js"() {
      "use strict";

      E(), Hu(), c5n = "default", Coc = "pool", j4v = 100, $4v = 50, M3s = 3e4, D3s = 15e3;
    }
  }),
  H4v,
  W4v,
  Toc,
  L3s,
  ozw = L({
    "glass-team-pool-list-service.js"() {
      "use strict";

      E(), ho(), Xn(), qt(), Ve(), Un(), kt(), jc(), N3s(), R3s(), Cu(), H4v = M3s, W4v = 5e3, Toc = gl("glassTeamPoolListService"), L3s = class extends at {
        constructor(t, e, n) {
          super(), this._aiService = t, this._privateWorkerGatingService = e, this._logService = n, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._snapshot = {
            destinations: [],
            hasLoaded: !1
          }, this._isFetching = !1, this._refreshRequestedWhileFetching = !1, this._register(this._privateWorkerGatingService.onDidChange(i => {
            if (i.selfHostedAvailable !== !0) {
              this._fetchAbortController?.abort(), this._fetchAbortController = void 0, this._lastSuccessMs = void 0, this._lastFailureMs = void 0, this._setSnapshot({
                destinations: [],
                hasLoaded: !1
              });
              return;
            }
            this.refreshIfStale();
          }));
        }
        dispose() {
          this._fetchAbortController?.abort(), this._fetchAbortController = void 0, super.dispose();
        }
        getSnapshot() {
          return this._snapshot;
        }
        async waitForInitialLoad() {
          if (this._store.isDisposed || this._snapshot.hasLoaded || this._privateWorkerGatingService.getSnapshot().selfHostedAvailable !== !0) return;
          this.refreshIfStale();
          const t = Date.now() + W4v;
          for (; !this._store.isDisposed && !this._snapshot.hasLoaded;) {
            const e = this._pendingFetch;
            if (e === void 0) return;
            const n = t - Date.now();
            if (n <= 0) return;
            await Xd(e, n);
          }
        }
        refreshIfStale() {
          if (this._store.isDisposed) return;
          if (this._isFetching) {
            this._refreshRequestedWhileFetching = !0;
            return;
          }
          if (this._privateWorkerGatingService.getSnapshot().selfHostedAvailable !== !0 || this._lastSuccessMs !== void 0 && Date.now() - this._lastSuccessMs < M3s || this._lastFailureMs !== void 0 && Date.now() - this._lastFailureMs < H4v) return;
          const t = new AbortController();
          this._fetchAbortController = t, this._isFetching = !0, this._pendingFetch = this._fetchDestinations(t.signal).then(e => {
            t.signal.aborted || this._store.isDisposed || (this._lastSuccessMs = Date.now(), this._lastFailureMs = void 0, this._setSnapshot({
              destinations: e,
              hasLoaded: !0
            }));
          }).catch(e => {
            !t.signal.aborted && !this._store.isDisposed && (this._lastFailureMs = Date.now(), this._logService.warn("[GlassTeamPoolListService] Team-pool discovery failed; retrying after cooldown.", e));
          }).finally(() => {
            this._fetchAbortController === t && (this._fetchAbortController = void 0), this._isFetching = !1, this._pendingFetch = void 0, this._refreshRequestedWhileFetching && !this._store.isDisposed && (this._refreshRequestedWhileFetching = !1, this.refreshIfStale());
          });
        }
        async _fetchDestinations(t) {
          const e = await this._aiService.backgroundComposerClient(),
            n = await U4v(e, {
              signal: t
            }),
            i = [];
          for (const r of B4v(n)) for (const s of r.pools) i.push({
            repoUrl: r.repoUrl,
            poolName: s.name
          });
          return i;
        }
        _setSnapshot(t) {
          this._snapshot.hasLoaded === t.hasLoaded && dm(this._snapshot.destinations, t.destinations, (e, n) => e.repoUrl === n.repoUrl && e.poolName === n.poolName) || (this._snapshot = t, this._onDidChange.fire(t));
        }
      }, L3s = Ae([F(0, Ql), F(1, uBi), F(2, Lc)], L3s), Cn(Toc, L3s, 1, 1);
    }
  });
function u5n(t) {
  try {
    const e = new URL(t);
    if (!G4v.test(e.hash)) e.hash = "";else {
      const n = e.hash.indexOf("#", 1);
      n !== -1 && (e.hash = e.hash.slice(0, n));
    }
    return e.href;
  } catch {
    return t;
  }
}
function azw(t, e) {
  return u5n(t) === u5n(e);
}
var G4v,
  O3s = L({
    "design-mode-page-url.js"() {
      "use strict";

      E(), G4v = /^#!?\//;
    }
  });
function Eoc() {
  return xi();
}
function q4v(t) {
  switch (t.kind) {
    case "element":
      return t.elements;
    case "region":
      return [t.region.anchor];
    case "text-edit":
      return [t.element];
  }
}
function z4v(t) {
  return {
    left: t.rect.left - t.anchor.rect.left,
    top: t.rect.top - t.anchor.rect.top,
    width: t.rect.width,
    height: t.rect.height
  };
}
function lzw(t, e) {
  const n = z4v(t);
  return {
    ...n,
    left: e.left + n.left,
    top: e.top + n.top
  };
}
function F3s(t) {
  const e = t.pageUrl === void 0 ? "" : u5n(t.pageUrl);
  return `${t.browserId} ${e}`;
}
function V4v(t, e) {
  return t.browserId === e.browserId && (t.pageUrl === void 0 || e.pageUrl === void 0 || F3s(t) === F3s(e));
}
function Ioc(t, e) {
  return Math.max(0, ...t.filter(n => V4v(n, e)).map(n => n.number)) + 1;
}
function xoc(t, e, n) {
  return {
    ...t,
    items: t.items.map(i => i.id === e ? n(i) : i)
  };
}
function czw(t, e) {
  switch (e.type) {
    case "add":
      {
        const n = Ioc(t.items, e.draft);
        return {
          items: [...t.items, {
            ...e.draft,
            number: n
          }]
        };
      }
    case "update":
      return xoc(t, e.id, n => ({
        ...n,
        comment: e.comment
      }));
    case "reframe-region":
      return xoc(t, e.id, n => n.kind === "region" ? {
        ...n,
        region: e.region,
        images: e.images
      } : n);
    case "set-region-markup":
      return xoc(t, e.id, n => n.kind === "region" ? {
        ...n,
        region: {
          ...n.region,
          markup: e.markup
        }
      } : n);
    case "remove":
      {
        const n = new Set(e.ids),
          i = t.items.filter(r => !n.has(r.id));
        return i.length === t.items.length ? t : i.length === 0 ? E2t : {
          ...t,
          items: i
        };
      }
    case "clear":
      return E2t;
    case "restore":
      {
        const n = new Set(t.items.map(o => o.id)),
          i = e.items.filter(o => !n.has(o.id));
        if (i.length === 0) return t;
        const r = [...i],
          s = [...i];
        for (const o of t.items) if (s.some(a => V4v(a, o))) {
          const a = {
            ...o,
            number: Ioc(r, o)
          };
          r.push(a), s.push(a);
        } else r.push(o);
        return {
          items: r
        };
      }
    case "append":
      {
        const n = new Set(t.items.map(r => r.id)),
          i = [...t.items];
        for (const r of e.items) n.has(r.id) || i.push({
          ...r,
          number: Ioc(i, r)
        });
        return i.length === t.items.length ? t : {
          items: i
        };
      }
  }
}
var E2t,
  d5n = L({
    "design-annotation-model.js"() {
      "use strict";

      E(), ta(), O3s(), E2t = {
        items: []
      };
    }
  });
function Een(t) {
  const e = t.currentTarget.getBoundingClientRect();
  return {
    x: t.clientX - e.left,
    y: t.clientY - e.top
  };
}
function K4v(t) {
  const {
    emulation: e
  } = t;
  return e !== void 0 ? e.scale * t.visualScale : Pof(t.zoomLevel);
}
function Y4v(t) {
  return K4v(t) / t.hostZoomFactor;
}
function X4v(t, e) {
  const n = K4v(Aoc(t, void 0));
  return {
    left: e.left * n,
    top: e.top * n,
    width: e.width * n,
    height: e.height * n
  };
}
function uzw(t, e) {
  return t.scale / e;
}
function Q4v(t) {
  return ea(e => {
    const n = t.deviceEmulation.read(e);
    return n ? {
      width: n.width,
      height: n.height,
      scale: uzw(n, Poc.read(e))
    } : void 0;
  });
}
function Aoc(t, e) {
  return {
    zoomLevel: e ? t.tabState.read(e)?.zoomLevel ?? 0 : t.getZoomLevel(),
    emulation: t.deviceEmulation.read(e),
    visualScale: t.guestVisualScale.read(e),
    hostZoomFactor: Poc.read(e)
  };
}
function B3s(t) {
  return 1 / h5n(t);
}
function h5n(t) {
  return Y4v(Aoc(t, void 0));
}
function Z4v(t) {
  return ea(e => 1 / Y4v(Aoc(t, e)));
}
function Roc(t, e) {
  return {
    point: {
      x: t.point.x * e,
      y: t.point.y * e
    },
    horizontalAlignment: t.horizontalAlignment,
    topEdge: t.topEdge === void 0 ? void 0 : t.topEdge * e
  };
}
function dzw(t) {
  return new Promise((e, n) => {
    const i = new Image();
    i.decoding = "async", i.onload = () => e(i), i.onerror = () => n(new Error("Failed to load frozen design annotation screenshot")), i.src = t;
  });
}
function hBi(t) {
  return {
    element: t.component || t.tagName.toLowerCase(),
    xpath: t.path,
    textContent: t.innerText,
    extra: JSON.stringify({
      id: t.id,
      className: t.className,
      uniqueId: t.uniqueId,
      attributes: t.attributes,
      rect: t.rect,
      styles: t.styles,
      componentStack: t.componentStack,
      framework: t.framework
    }),
    component: t.component,
    componentPropsJson: t.componentPropsJson
  };
}
var Poc,
  I2t = L({
    "design-mode-annotation-helpers.js"() {
      "use strict";

      E(), R_(), Ns(), Qc(), zB(), Poc = qv(GAe, () => E8(Ut));
    }
  });
function EU(t, e) {
  return J4v(t, [e]);
}
function J4v(t, e) {
  if (e.length === 0) return Promise.resolve();
  const n = e.map(i => `window.__cursorPickerCommand?.(${JSON.stringify(i)})`).join(";");
  return t.executeJavaScriptInIsolatedWorld(n).then(() => {});
}
function pBi(t, e) {
  return `window.__cursorPicker?.${t}(${e.map(n => JSON.stringify(n)).join(", ")})`;
}
var Sdt = L({
  "design-mode-picker-ipc.js"() {
    "use strict";

    E();
  }
});
function hzw(t) {
  return t.flatMap(e => e.kind === "text-edit" && e.text ? [{
    uid: e.element.uniqueId,
    ...e.text
  }] : []);
}
async function pzw(t, e) {
  await t.executeJavaScriptInIsolatedWorld(pBi("previewText", [e]));
}
function mzw(t) {
  const {
    before: e,
    after: n
  } = t;
  if (n.trim().length === 0 || n === e) return;
  const i = e9v({
    before: e,
    after: n
  }, t9v);
  return `change text to \u201C${i.after.replaceAll(`
`, "\u21B5")}\u201D (was \u201C${i.before.replaceAll(`
`, "\u21B5")}\u201D)`;
}
function fzw(t) {
  const e = t.tagName.toLowerCase();
  return t.component ? `${t.component} (${e})` : e;
}
function e9v(t, e) {
  const {
    before: n,
    after: i
  } = t;
  if (n.length <= e && i.length <= e) return {
    before: n,
    after: i
  };
  const r = Math.min(n.length, i.length);
  let s = 0;
  for (; s < r && n[s] === i[s];) s++;
  let o = 0;
  for (; o < r - s && n[n.length - 1 - o] === i[i.length - 1 - o];) o++;
  const a = (g, _) => {
      const b = g.charCodeAt(_);
      return b >= 55296 && b <= 56319;
    },
    l = (g, _) => {
      const b = g.charCodeAt(_);
      return b >= 56320 && b <= 57343;
    };
  s > 0 && a(n, s - 1) && s--, o > 0 && l(n, n.length - o) && o--;
  const c = Math.max(n.length, i.length) - s - o,
    u = Math.min(40, Math.floor(e / 6));
  let d, h, p;
  if (c <= e - 2 - 2 * u) {
    const g = e - 2 - c;
    h = Math.min(o, Math.floor(g / 2)), d = Math.min(s, g - h), h = Math.min(o, g - d), p = c;
  } else d = Math.min(s, u), h = Math.min(o, u), p = e - 3 - d - h;
  d > 0 && l(n, s - d) && d--, h > 0 && l(n, n.length - o + h) && h--;
  const f = g => {
    const _ = g.slice(s, g.length - o),
      b = p > 0 && l(_, p) ? p - 1 : p;
    return (s > d ? "\u2026" : "") + g.slice(s - d, s) + (_.length > p ? _.slice(0, b) + "\u2026" : _) + g.slice(g.length - o, g.length - o + h) + (o > h ? "\u2026" : "");
  };
  return {
    before: f(n),
    after: f(i)
  };
}
var t9v,
  U3s = L({
    "text-edit-annotation.js"() {
      "use strict";

      E(), Sdt(), t9v = 120;
    }
  });
function n9v(t) {
  switch (t.kind) {
    case "region":
      {
        const {
            width: e,
            height: n
          } = t.region.rect,
          i = `Screenshot region ${Math.round(e)} \xD7 ${Math.round(n)}`;
        return [{
          element: t.region.anchor,
          label: i,
          rawText: i
        }];
      }
    case "text-edit":
      {
        const {
          element: e
        } = t;
        return [{
          element: e,
          label: fzw(e)
        }, " text edit"];
      }
    case "element":
      return t.elements.flatMap((e, n) => {
        const i = e.innerText.replace(/\s+/g, " ").trim().slice(0, o9v),
          r = e.component || `<${e.tagName.toLowerCase()}>`;
        return [...(n === 0 ? [] : [" + "]), {
          element: e,
          label: r
        }, i ? ` \u2014 \u201C${i}\u201D` : ""];
      });
  }
}
function gzw(t) {
  return n9v(t).map(e => typeof e == "string" ? e : e.label).join("");
}
function j3s(t) {
  return {
    type: "text",
    text: t
  };
}
function $3s(t = []) {
  return {
    type: "paragraph",
    content: [...t]
  };
}
function vzw({
  element: t,
  label: e,
  rawText: n
}) {
  const i = $Ul(t, {
    hueIndex: S6i(t)
  });
  return {
    type: "mentionNode",
    attrs: {
      id: i.id,
      uuid: i.uuid,
      label: e,
      rawText: n ?? i.rawText,
      mentionType: i.mentionType,
      secondaryText: i.secondaryText,
      payload: i.payload
    }
  };
}
function _zw(t) {
  return n9v(t).flatMap(e => typeof e != "string" ? [vzw(e)] : e ? [j3s(e)] : []);
}
function bzw(t) {
  return t.tagName === "HTML" || t.tagName === "BODY";
}
function yzw(t) {
  if (t.kind === "region") {
    const {
      anchor: e
    } = t.region;
    return bzw(e) ? [] : [hBi(e)];
  }
  return q4v(t).map(hBi);
}
function Szw(t, e) {
  const n = _zw(t);
  return $3s([...(e ? [j3s(e)] : []), ...n, j3s(`: ${t.comment}`)]);
}
function kzw(t) {
  const e = new Map();
  for (const i of t) i.pageUrl !== void 0 && !e.has(i.browserId) && e.set(i.browserId, F3s(i));
  const n = new Map();
  for (const i of t) {
    const r = (i.pageUrl === void 0 ? e.get(i.browserId) : void 0) ?? F3s(i);
    n.set(r, [...(n.get(r) ?? []), i]);
  }
  return [...n.values()].map(i => {
    const r = i.find(s => s.pageUrl !== void 0)?.pageUrl;
    return {
      url: r === void 0 ? void 0 : u5n(r),
      annotations: i.sort((s, o) => s.number - o.number)
    };
  });
}
function wzw(t, e) {
  const n = kzw(t),
    i = n.flatMap(d => d.annotations),
    r = d => n.length > 1 ? [`On ${d.url ?? "a page with no address"}:`] : [],
    s = i.length === 1,
    o = d => s ? "" : `${d.number}. `,
    a = e.text.trim(),
    l = a ? [$3s(), ...(dbe(e.richText, a).content ?? [])] : [],
    c = n.flatMap((d, h) => [...(h > 0 ? [$3s()] : []), ...r(d).map(p => $3s([j3s(p)])), ...d.annotations.map(p => Szw(p, o(p)))]),
    u = i.flatMap(d => d.images);
  return {
    text: [xzm({
      type: "doc",
      content: c
    }), ...(a ? ["", a] : [])].join(`
`),
    richText: JSON.stringify({
      type: "doc",
      content: [...c, ...l]
    }),
    images: u.map(d => d.file),
    selectedImages: u.map(d => d.saved),
    uiElementSelections: i.flatMap(yzw)
  };
}
function i9v(t, e) {
  return {
    ...t,
    text: e.text,
    richText: e.richText,
    hasText: !0
  };
}
function Moc(t, e) {
  return t === void 0 ? e : {
    text: t.text,
    richText: t.richText,
    images: [...t.images, ...e.images],
    context: {
      ...e.context,
      selectedImages: [...t.selectedImages, ...(e.context.selectedImages ?? [])],
      uiElementSelections: [...t.uiElementSelections, ...(e.context.uiElementSelections ?? [])]
    }
  };
}
function r9v(t, e) {
  for (const n of t) n.type === "mentionNode" && typeof n.attrs?.id == "string" && e.push(n.attrs.id), r9v(n.content ?? [], e);
}
function Doc(t) {
  const e = lG(t);
  if (e === void 0) return;
  const n = [];
  return r9v(e.content, n), n.length === 0 ? void 0 : n.sort().join(" ");
}
function s9v(t, e, n) {
  return t === void 0 || e.some((i, r) => {
    const s = t[r];
    return s === void 0 || n(i) !== n(s);
  }) ? t : t.slice(e.length);
}
function Czw(t, e) {
  return {
    ...t,
    selectedImages: s9v(t.selectedImages, e.selectedImages, n => n.uuid),
    uiElementSelections: s9v(t.uiElementSelections, e.uiElementSelections, n => n.xpath)
  };
}
var o9v,
  mBi = L({
    "design-annotation-turn.js"() {
      "use strict";

      E(), Zie(), KI(), Sut(), I2t(), O3s(), d5n(), U3s(), o9v = 80;
    }
  }),
  a9v,
  l9v,
  H3s,
  Noc,
  c9v,
  cK,
  u9v,
  hee = L({
    "design-annotation-service.js"() {
      "use strict";

      E(), Xn(), bi(), qt(), Ve(), kt(), Bie(), d5n(), O3s(), mBi(), a9v = 5, l9v = 20, H3s = {
        kind: "submitted"
      }, Noc = {
        kind: "not-carried"
      }, c9v = {
        kind: "cancelled"
      }, cK = gl("glassDesignAnnotationService"), u9v = class extends at {
        constructor() {
          super(...arguments), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._onDidNotSendNote = this._register(new Ze()), this.onDidNotSendNote = this._onDidNotSendNote.event, this._onDidRequestReveal = this._register(new Ze()), this.onDidRequestReveal = this._onDidRequestReveal.event, this._queues = new Map(), this._browserPages = new Map(), this._closedBrowserTabs = new Set(), this._currentPageAnnotations = new Map(), this._sessions = new Map(), this._pendingAnnotations = new Set(), this._submitTargetStacks = new Map(), this._submitScopes = new Map(), this._revealTargets = [], this._sentTurns = new Map();
        }
        getQueue(t) {
          return this._queues.get(t) ?? E2t;
        }
        getCurrentPageAnnotations(t) {
          const e = this.getQueue(t),
            n = this._currentPageAnnotations.get(t);
          if (n?.queue === e) return n.annotations;
          const i = e.items.filter(s => this._isOnCurrentPage(s)),
            r = i.length === e.items.length ? e.items : i;
          return this._currentPageAnnotations.set(t, {
            queue: e,
            annotations: r
          }), r;
        }
        getActiveAnnotations(t) {
          return this.isAnnotating(t) ? this.getCurrentPageAnnotations(t) : E2t.items;
        }
        getAnnotationsToSend(t, e) {
          return e === void 0 ? this.getActiveAnnotations(t) : this.getCurrentPageAnnotations(t).filter(n => e.has(n.id));
        }
        clearCurrentPageAnnotations(t) {
          const e = this.getCurrentPageAnnotations(t).map(n => n.id);
          e.length > 0 && this.dispatch(t, {
            type: "remove",
            ids: e
          });
        }
        setBrowserPage({
          browserId: t,
          url: e
        }) {
          if (!e || this._closedBrowserTabs.has(t)) return;
          const n = u5n(e);
          this._browserPages.get(t) !== n && (this._browserPages.delete(t), this._browserPages.set(t, n), this._didChangeBrowserPage(t));
        }
        forgetBrowserTab(t) {
          this._closedBrowserTabs.add(t), this._browserPages.delete(t) && this._didChangeBrowserPage(t);
        }
        get browserPages() {
          return this._browserPages;
        }
        _didChangeBrowserPage(t) {
          for (const [e, n] of this._queues) n.items.some(i => i.browserId === t) && (this._currentPageAnnotations.delete(e), this._onDidChange.fire(e));
        }
        _isOnCurrentPage(t) {
          const e = this._browserPages.get(t.browserId);
          return t.pageUrl === void 0 || e === void 0 || u5n(t.pageUrl) === e;
        }
        isAnnotating(t) {
          for (const e of this._sessions.values()) if (e.agentId === t) return !0;
          return !1;
        }
        dispatch(t, e) {
          const n = this.getQueue(t),
            i = czw(n, e);
          i !== n && (i === E2t ? this._queues.delete(t) : this._queues.set(t, i), this._currentPageAnnotations.delete(t), this._onDidChange.fire(t));
        }
        clearQueues() {
          for (const t of [...this._queues.keys()]) this.dispatch(t, {
            type: "clear"
          });
          this._browserPages.clear();
        }
        countAnnotateUse() {}
        registerDesignModeSession({
          agentId: t,
          browserId: e,
          exit: n
        }) {
          const i = {
              agentId: t,
              exit: n
            },
            r = this._sessions.get(e);
          return this._sessions.set(e, i), r !== void 0 && r.agentId !== t && this._onDidChange.fire(r.agentId), this._onDidChange.fire(t), On(() => {
            this._sessions.get(e) === i && (this._sessions.delete(e), this._onDidChange.fire(i.agentId));
          });
        }
        getDesignModeSessionAgentId(t) {
          return this._sessions.get(t)?.agentId;
        }
        beginAnnotation(t) {
          const e = {
            agentId: t
          };
          this._pendingAnnotations.add(e);
          const n = () => {
            this._pendingAnnotations.delete(e);
          };
          return {
            add: i => (this.dispatch(e.agentId, {
              type: "add",
              draft: i
            }), this.countAnnotateUse(), e.agentId),
            dispose: n,
            [Symbol.dispose]: n
          };
        }
        exitDesignMode(t) {
          for (const e of [...this._sessions.values()]) e.agentId === t && e.exit();
        }
        async followDraftCreate({
          draftAgentId: t,
          submission: e,
          callbacks: n,
          create: i
        }) {
          e?.markSent();
          let r = t;
          const s = a => {
              this._rebindSentTurns(r, a.header.id), this.handOffDesignMode({
                fromAgentId: r,
                toAgentId: a.header.id
              }), r = a.header.id;
            },
            o = () => {
              this.handOffDesignMode({
                fromAgentId: r,
                toAgentId: t
              }), e?.restore();
            };
          try {
            const a = await i({
              onCreated: l => {
                s(l), n.onCreated?.(l);
              },
              onWorktreeSetupComplete: l => {
                s(l), n.onWorktreeSetupComplete?.(l);
              },
              onCreateFailed: l => {
                n.onCreateFailed?.(l), this.handOffDesignMode({
                  fromAgentId: l,
                  toAgentId: t
                });
              }
            });
            return a === void 0 && o(), a;
          } catch (a) {
            throw o(), a;
          }
        }
        handOffDesignMode({
          fromAgentId: t,
          toAgentId: e
        }) {
          if (t === e) return;
          const {
            items: n
          } = this.getQueue(t);
          n.length > 0 && (this.dispatch(t, {
            type: "clear"
          }), this.dispatch(e, {
            type: "append",
            items: n
          }));
          for (const r of this._pendingAnnotations) r.agentId === t && (r.agentId = e);
          let i = !1;
          for (const r of this._sessions.values()) r.agentId === t && (r.agentId = e, i = !0);
          i && (this._onDidChange.fire(t), this._onDidChange.fire(e));
        }
        handOffAbandonedAgent(t) {
          t.fromAgentId !== t.toAgentId && (this.handOffDesignMode(t), this._returnQueuedTurns(new Set([t.fromAgentId]), t.toAgentId, void 0));
        }
        revealAnnotation(t, e) {
          this._onDidRequestReveal.fire({
            agentId: t,
            id: e
          });
        }
        registerRevealTarget(t) {
          return this._revealTargets.push(t), this._onDidChange.fire(t.agentId), On(() => {
            this._revealTargets.splice(this._revealTargets.indexOf(t), 1), this._onDidChange.fire(t.agentId);
          });
        }
        canReveal(t, e) {
          return this._revealTargets.some(n => n.agentId === t && n.pinnedIds.has(e));
        }
        registerSubmitTarget(t, e, n = !0, i) {
          const r = this._submitTargetStacks.get(t) ?? [],
            s = {
              submit: e,
              ready: n,
              waitsFor: i
            };
          return r.push(s), this._submitTargetStacks.set(t, r), this._onDidChange.fire(t), {
            dispose: () => {
              const a = r.lastIndexOf(s);
              a !== -1 && (r.splice(a, 1), r.length === 0 && this._submitTargetStacks.delete(t), this._onDidChange.fire(t));
            },
            setReady: a => {
              s.ready === a || !r.includes(s) || (s.ready = a, this._onDidChange.fire(t));
            },
            setWaitsFor: a => {
              s.waitsFor = a;
            }
          };
        }
        canSubmit(t) {
          return this._submitTargetStacks.has(t);
        }
        canSendNow(t) {
          return this._submitTargetStacks.get(t)?.at(-1)?.ready === !0;
        }
        async requestScopedSubmit(t, e) {
          const n = this._submitTargetStacks.get(t)?.at(-1);
          if (!n?.ready) return {
            kind: "unavailable"
          };
          if (n.waitsFor !== void 0) return {
            kind: "waits",
            waitsFor: n.waitsFor
          };
          const i = new df();
          let r = !1;
          this._submitScopes.set(t, {
            only: e,
            onSent: () => void i.complete(),
            onCancelled: () => {
              r = !0;
            }
          });
          let s;
          try {
            s = n.submit();
          } finally {
            this._submitScopes.delete(t);
          }
          return i.isSettled ? H3s : s === void 0 ? Noc : Promise.race([i.p.then(() => H3s), s.then(() => r ? c9v : Noc, o => {
            if (!i.isSettled) throw o;
            return Sr(o), H3s;
          })]);
        }
        prepareSubmission(t, e, n) {
          return this._prepareSubmission(t, e, n, void 0);
        }
        prepareRequestedSubmission(t, e) {
          const n = this._submitScopes.get(t.header.id);
          return n && this._prepareSubmission(t, e, n.only, n);
        }
        _prepareSubmission(t, e, n, i) {
          const r = t.header.id,
            s = this.getAnnotationsToSend(r, n);
          if (s.length === 0) return;
          const o = wzw(s, e),
            a = new Set(s.map(d => d.id));
          let l;
          const c = () => {
              if (l === void 0) return;
              const d = l.key;
              if (t.getQueueItems().some(h => Doc(h.richText) === d)) {
                l.queued = !0;
                return;
              }
              l.delivered = !0, this._retireEarlierDeliveredTurns(l);
            },
            u = {
              turn: o,
              markSent: () => {
                const d = this.getQueue(r).items.filter(h => a.has(h.id));
                l = {
                  agentId: r,
                  agentIds: new Set([r]),
                  key: Doc(o.richText),
                  items: d,
                  typed: e,
                  turn: o,
                  returned: !1,
                  delivered: !1,
                  queued: !1
                }, this._recordSentTurn(l), this.dispatch(r, {
                  type: "remove",
                  ids: d.map(h => h.id)
                }), n === void 0 && this.getCurrentPageAnnotations(r).length === 0 && this.exitDesignMode(r), i?.onSent();
              },
              markCancelled: () => {
                i?.onCancelled();
              },
              restore: () => {
                l !== void 0 && this._returnToQueue(l, r);
              },
              send: async d => {
                u.markSent();
                try {
                  const h = await d();
                  return c(), h;
                } catch (h) {
                  throw u.restore(), h;
                }
              }
            };
          return u;
        }
        reportNoteNotSent(t) {
          this._onDidNotSendNote.fire(t);
        }
        holdsSentTurn(t) {
          return this._findSentTurn(t) !== void 0;
        }
        reclaimRejectedTurn(t) {
          if (HV(t.data) !== void 0) return !1;
          const e = this._findSentTurn(t.data.richText);
          return e === void 0 ? !1 : (t.setData({
            text: e.typed.text,
            richText: e.typed.richText ?? e.typed.text,
            context: Czw(t.data.context, e.turn)
          }), t.composerId !== e.agentId && this._returnQueuedTurns(e.agentIds, t.composerId, e), this._returnToQueue(e, t.composerId), !0);
        }
        _rebindSentTurns(t, e) {
          for (const n of this._sentTurns.values()) n.agentId === t && (n.agentId = e, n.agentIds.add(e));
        }
        _recordSentTurn(t) {
          if (t.key === void 0) return;
          this._sentTurns.set(t.key, t);
          const e = [...this._sentTurns].filter(([, n]) => n.agentId === t.agentId);
          for (const [n] of e.slice(0, -a9v)) this._sentTurns.delete(n);
          for (const n of [...this._sentTurns.keys()].slice(0, -l9v)) this._sentTurns.delete(n);
        }
        _retireEarlierDeliveredTurns(t) {
          if (!(t.key === void 0 || this._sentTurns.get(t.key) !== t)) for (const [e, n] of this._sentTurns) {
            if (n === t) return;
            n.agentId === t.agentId && n.delivered && this._sentTurns.delete(e);
          }
        }
        _findSentTurn(t) {
          if (this._sentTurns.size === 0) return;
          const e = Doc(t);
          return e === void 0 ? void 0 : this._sentTurns.get(e);
        }
        _returnQueuedTurns(t, e, n) {
          for (const i of [...this._sentTurns.values()].reverse()) {
            if (i === n) return;
            t.has(i.agentId) && i.queued && !i.delivered && this._returnToQueue(i, e);
          }
        }
        _returnToQueue(t, e) {
          t.returned || t.key === void 0 || this._sentTurns.get(t.key) !== t || (t.returned = !0, this.dispatch(e, {
            type: "restore",
            items: t.items
          }));
        }
      };
    }
  });
function Ien(t) {
  return t.header.source === "cloud" && (t.backgroundComposerData?.source === Ll.ENVIRONMENT_SETUP_WEB || t.backgroundComposerData?.source === Ll.ENVIRONMENT_SETUP_GLASS || t.backgroundComposerData?.source === Ll.ENVIRONMENT_SETUP_ONBOARDING_AUTO);
}
function Tzw(t) {
  if (!W3s.has(t)) {
    W3s.add(t);
    for (const e of [...G3s]) e();
  }
}
function d9v(t) {
  return W3s.has(t);
}
function Ezw(t) {
  return G3s.add(t), () => {
    G3s.delete(t);
  };
}
var W3s,
  G3s,
  x2t = L({
    "environment-setup-tab-eligibility.js"() {
      "use strict";

      E(), Hu(), W3s = new Set(), G3s = new Set();
    }
  });
function h9v(t, e = !1) {
  return t !== void 0 && (t.header.source !== "cloud" || e);
}
function p9v(t) {
  return t === void 0 || !Ien(t);
}
var Loc = L({
  "agent-app-availability.js"() {
    "use strict";

    E(), x2t();
  }
});
function Izw(t) {
  return m9v[t];
}
var pee,
  pEe,
  m9v,
  xen = L({
    "glass-editor-panel-app-registry.js"() {
      "use strict";

      E(), l_(), rx(), pee = {
        appId: "project",
        tabId: GMe,
        tabKind: Ot.Context,
        label: "Project",
        icon: "board-kanban",
        closable: !0
      }, pEe = {
        appId: "mainBotTasks",
        tabId: HRl,
        tabKind: Ot.MainBotTasks,
        label: "Tasks",
        icon: "list-checks",
        closable: !0
      }, m9v = {
        project: pee,
        mainBotTasks: pEe
      };
    }
  }),
  f9v,
  xzw = L({
    "main-bot-tasks-tab-content.schema.js"() {
      "use strict";

      E(), f9v = {};
    }
  }),
  Ooc,
  g9v = L({
    "diff-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), Ooc = {
        initialFilterScope: Ge.enum(["lastTurn", "uncommitted", "allChanges", "unstaged", "staged", "branch"]).optional(),
        initialFilterScopeRequestId: Ge.number().optional(),
        presentationRequest: Ge.discriminatedUnion("filterScope", [Ge.object({
          requestId: Ge.number(),
          filterScope: Ge.literal("lastTurn"),
          filePath: Ge.string().optional()
        }), Ge.object({
          requestId: Ge.number(),
          filterScope: Ge.enum(["uncommitted", "allChanges", "unstaged", "staged", "branch"])
        })]).optional()
      };
    }
  }),
  v9v,
  Azw = L({
    "agent-changes-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), g9v(), v9v = {
        bcId: Ge.string(),
        label: Ge.string().optional(),
        ownerAgentId: Ge.string().optional(),
        initialFilterScope: Ge.enum(["lastTurn", "uncommitted", "allChanges", "unstaged", "staged", "branch"]).optional(),
        initialFilterScopeRequestId: Ge.number().optional(),
        presentationRequest: Ooc.presentationRequest
      };
    }
  }),
  _9v,
  Rzw = L({
    "agent-chat-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), _9v = {
        agentId: Ge.string(),
        ownerAgentId: Ge.string().optional()
      };
    }
  });
import { createContext as Pzw, useContext as b9v } from "./react-runtime/react/esm-index-production.js";
function kdt() {
  return b9v(q3s);
}
function cre() {
  const t = b9v(q3s);
  if (!t) throw new Error("useAgentRepositoryService must be used within an AgentRepositoryServiceProvider");
  return t;
}
var q3s,
  z3s,
  CL = L({
    "use-agent-repository-service.react.js"() {
      "use strict";

      E(), q3s = Pzw(void 0), z3s = q3s.Provider;
    }
  });
import { c as Mzw } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as Dzw } from "./react-runtime/react/esm-index-production.js";
import { jsx as Nzw } from "./react-runtime/react/esm-jsx-runtime-production.js";
var y9v,
  S9v,
  Lzw = L({
    "agent-chat-tab-icon.react.js"() {
      "use strict";

      E(), lp(), Rt(), Bh(), CL(), kd(), Yn(), Fb(), Kie(), y9v = {
        icon: {
          kmuXW: "glass-2lah0s",
          $$css: !0
        }
      }, S9v = Dzw(function (e) {
        const n = Mzw(9),
          {
            tab: i
          } = e,
          r = Qe(tg),
          s = cre(),
          o = typeof i.props.agentId == "string" ? i.props.agentId : void 0,
          a = o ? s.getAgentHeader(o) : void 0,
          l = Gm(a?.projectAppearance),
          c = Gm(a?.projectIcon);
        let u, d;
        if (a && jf(a)) {
          let f;
          if (n[0] !== l || n[1] !== c) {
            const g = LCe({
              appearance: l,
              generatedIcon: c
            });
            u = g.icon, f = mos(g.colorId), n[0] = l, n[1] = c, n[2] = f, n[3] = u;
          } else f = n[2], u = n[3];
          d = f;
        } else u = (a ? gKe({
          header: a,
          isRemote: !!N0(r, a.environment.value),
          workspaceMetadataService: r
        }) : void 0)?.icon ?? "laptop";
        let h;
        n[4] !== d ? (h = d === void 0 ? void 0 : {
          color: d
        }, n[4] = d, n[5] = h) : h = n[5];
        let p;
        return n[6] !== u || n[7] !== h ? (p = Nzw($t, {
          name: u,
          rootStyle: y9v.icon,
          size: "base",
          style: h
        }), n[6] = u, n[7] = h, n[8] = p) : p = n[8], p;
      });
    }
  }),
  k9v,
  Ozw = L({
    "agent-context-tab-content.schema.js"() {
      "use strict";

      E(), Ng(), k9v = {
        agentId: Ge.string(),
        label: Ge.string().optional(),
        ownerAgentId: Ge.string().optional()
      };
    }
  });
function Fzw(t, e) {
  return e ? "code" : t ?? "code";
}