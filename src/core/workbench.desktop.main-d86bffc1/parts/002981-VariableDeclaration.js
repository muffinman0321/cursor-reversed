var oje = class extends T2e {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(oje.ID, e, oje.VIEW_STATE_PREFERENCE_KEY, i, n, l, t, a, c), this.contextKeyService = r, this.fileService = s, this.markdownEditorModeService = o, this.fileWatcher = this._register(new on()), this.globalMarkdownEditorActiveContextKey = Rct.bindTo(this.contextKeyService);
  }
  get scopedContextKeyService() {
    return this._scopedContextKeyService;
  }
  computeEditorViewState(e) {
    if (!this.markdownRendering) return;
    const t = this.markdownRendering.getViewState?.();
    if (t) return t;
  }
  tracksEditorViewState(e) {
    return e instanceof G8;
  }
  tracksDisposedEditorViewState() {
    return !0;
  }
  toEditorViewStateResource(e) {
    return e.resource;
  }
  createEditor(e) {
    this._scopedContextKeyService = this._register(this.contextKeyService.createScoped(e)), this.markdownEditorActiveContextKey = Rct.bindTo(this._scopedContextKeyService);
  }
  async setInput(e, t, n, i) {
    const r = this.loadEditorViewState(e, n);
    if (await super.setInput(e, t, n, i), this.markdownEditorModeService.getMode(e.resource) === Ez.RAW) {
      await this.editorService.replaceEditors([{
        editor: e,
        forceReplaceDirty: !0,
        replacement: {
          resource: e.resource,
          options: {
            ...t,
            override: yS.id
          }
        }
      }], this.group);
      return;
    }
    this.markdownRendering && this.markdownRendering.dispose();
    const o = this.getContainer();
    o && (o.tabIndex = 0, o.setAttribute("role", "document"), o.style.outline = "none", this.markdownRendering = kmk(o, this.instantiationService, e), this.setupFileWatcher(e.resource), this.markdownEditorActiveContextKey?.set(!0), this.globalMarkdownEditorActiveContextKey?.set(!0), r && this.markdownRendering.setViewState && this.markdownRendering.setViewState(r));
  }
  clearInput() {
    super.clearInput(), this.markdownRendering?.dispose(), this.markdownRendering = void 0, this.cleanupFileWatcher(), this.markdownEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1);
  }
  setupFileWatcher(e) {
    this.cleanupFileWatcher(), this.fileWatcher.value = this.fileService.onDidFilesChange(async t => {
      t.contains(e) && this.markdownRendering?.reload && (await this.markdownRendering.reload());
    });
  }
  cleanupFileWatcher() {
    this.fileWatcher.clear();
  }
  layout(e) {}
  focus() {
    super.focus();
    const e = this.getContainer();
    e && e.focus();
  }
  setEditorVisible(e) {
    super.setEditorVisible(e), this.markdownEditorActiveContextKey?.set(e), this.globalMarkdownEditorActiveContextKey?.set(e);
  }
  dispose() {
    this.markdownRendering?.dispose(), this.markdownRendering = void 0, this.cleanupFileWatcher(), this.markdownEditorActiveContextKey?.set(!1), this.globalMarkdownEditorActiveContextKey?.set(!1), super.dispose();
  }
};
oje.ID = "markdownEditor", oje.VIEW_STATE_PREFERENCE_KEY = "markdownEditorViewState", oje = re([C(1, Gr), C(2, _n), C(3, wt), C(4, Tn), C(5, Mi), C(6, xrt), C(7, hn), C(8, ys), C(9, Fv)], oje), Ycr(), wm(), Nc(), qx(), nt(), we(), ms(), Tu(), di(), Zcr(), tJh(), cEt(), I(), we(), nt(), Gc(), _0(), I(), Ve(), Ve(), Ve(), Ve(), ti(), ho(), cEt(), Zcr();
var Pmk = Et('<div class="breadcrumbs-extra-actions markdown-breadcrumb-controls"><div class=markdown-mode-tabs><button>Preview</button><button>');
function fDm(e) {
  const t = xr();
  let n;
  const i = c => t.markdownEditorModeService.getMode(c, {
      defaultWhenUnset: nJh(c)
    }),
    [r, s] = $t(Ez.RICH),
    o = () => e.uri && WUn(e.uri) ? "Source" : "Markdown",
    a = async c => {
      s(c), e.uri && (await t.markdownEditorModeService.switchEditorMode(e.uri, c));
    };
  return sn(() => {
    n = e.uri, s(n ? i(n) : Ez.RICH);
  }), il(() => {
    const c = t.markdownEditorModeService.onDidModeChange(l => {
      n && l.uri.toString() === n.toString() && s(l.mode);
    });
    Rn(() => {
      c.dispose();
    });
  }), (() => {
    var c = Pmk(),
      l = c.firstChild,
      u = l.firstChild,
      h = u.nextSibling;
    return u.addEventListener("click", () => void a(Ez.RICH)), h.addEventListener("click", () => void a(Ez.RAW)), Fe(h, o), Dn(p => {
      var g = `markdown-mode-tab ${r() === Ez.RICH ? "active" : ""}`,
        f = `markdown-mode-tab ${r() === Ez.RAW ? "active" : ""}`;
      return g !== p.e && Ki(u, p.e = g), f !== p.t && Ki(h, p.t = f), p;
    }, {
      e: void 0,
      t: void 0
    }), c;
  })();
}
Mn();
var vDm = vn("markdownBreadcrumbManager"),
  sZn = class extends Ee {
    constructor(e, t) {
      super(), this._instantiationService = e, this._editorGroupsService = t, this._groupStates = new Map(), this._register(this._editorGroupsService.onDidRemoveGroup(n => {
        this._forceCleanupState(n.id);
      }));
    }
    setupControls(e, t, n) {
      const i = t.toString();
      let r = this._groupStates.get(e);
      return r ? (r.pendingDisposalTimer !== void 0 && (clearTimeout(r.pendingDisposalTimer), r.pendingDisposalTimer = void 0), r.refCount++, r.renderDispose.dispose(), r.renderDispose = IS(() => fDm({
        uri: t
      }), r.container, this._instantiationService), r.currentUri = i, this._attachToMountTarget(r, n)) : (r = this._createState(t, n), this._groupStates.set(e, r)), en(() => {
        const s = this._groupStates.get(e);
        s && (s.refCount--, s.refCount <= 0 && this._scheduleCleanup(e));
      });
    }
    forceCleanup(e) {
      this._forceCleanupState(e);
    }
    _createState(e, t) {
      const n = document.createElement("div");
      n.setAttribute("data-markdown-breadcrumb-controls", "true");
      const i = this._ensureRowContainer(t, n),
        r = IS(() => fDm({
          uri: e
        }), n, this._instantiationService);
      return i && this._scrollBreadcrumbsToEnd(i), {
        container: n,
        rowContainer: i,
        renderDispose: r,
        currentUri: e.toString(),
        pendingDisposalTimer: void 0,
        refCount: 1
      };
    }
    _ensureRowContainer(e, t) {
      const n = e.querySelector(".breadcrumbs-control");
      let i = e.querySelector(".breadcrumbs-row");
      return i ? n && n.parentElement !== i && i.appendChild(n) : (i = document.createElement("div"), i.className = "breadcrumbs-row", n && n.parentElement ? (n.parentElement.insertBefore(i, n), i.appendChild(n)) : e.appendChild(i)), t.parentElement !== i && i.appendChild(t), i;
    }
    _attachToMountTarget(e, t) {
      e.rowContainer = this._ensureRowContainer(t, e.container), e.rowContainer && this._scrollBreadcrumbsToEnd(e.rowContainer);
    }
    _scrollBreadcrumbsToEnd(e) {
      try {
        const t = e.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
        if (t) {
          const n = t.ownerDocument.defaultView;
          n && n.requestAnimationFrame(() => {
            n.requestAnimationFrame(() => {
              t.scrollLeft = t.scrollWidth;
            });
          });
        }
      } catch {}
    }
    _scheduleCleanup(e) {
      const t = this._groupStates.get(e);
      t && (t.pendingDisposalTimer !== void 0 && clearTimeout(t.pendingDisposalTimer), t.pendingDisposalTimer = setTimeout(() => {
        const n = this._groupStates.get(e);
        n && n.refCount <= 0 && this._forceCleanupState(e);
      }, sZn.DISPOSAL_DELAY_MS));
    }
    _forceCleanupState(e) {
      const t = this._groupStates.get(e);
      t && (t.pendingDisposalTimer !== void 0 && (clearTimeout(t.pendingDisposalTimer), t.pendingDisposalTimer = void 0), t.renderDispose.dispose(), t.container.parentElement && t.container.remove(), this._groupStates.delete(e));
    }
    dispose() {
      for (const e of this._groupStates.keys()) this._forceCleanupState(e);
      super.dispose();
    }
  };
sZn.DISPOSAL_DELAY_MS = 150, sZn = re([C(0, wt), C(1, ys)], sZn), un(vDm, sZn, 1), I(), Jt(), we(), Gc(), ms(), Tu(), di(), Zcr();
var oZn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._editorGroupsService = e, this._breadcrumbManager = t, this._pathService = n, this._workspaceContextService = i, this._groupStates = new Map(), this._groupListeners = this._register(new fo()), this._register(this._editorGroupsService.onDidAddGroup(r => {
      this._registerGroup(r);
    })), this._register(this._editorGroupsService.onDidRemoveGroup(r => {
      this._cleanupGroup(r.id);
    }));
    for (const r of this._editorGroupsService.groups) this._registerGroup(r);
  }
  _registerGroup(e) {
    const t = new We();
    t.add(e.onDidActiveEditorChange(() => {
      this._onGroupEditorChanged(e.id);
    })), this._groupListeners.set(e.id, t), this._onGroupEditorChanged(e.id);
  }
  _onGroupEditorChanged(e) {
    const t = this._editorGroupsService.getGroup(e);
    if (!t) return;
    const i = t.activeEditor?.resource;
    if (!i || !tW_(i, this._pathService.userHome({
      preferLocal: !0
    }), this._workspaceContextService.getWorkspace().folders.map(a => a.uri))) {
      this._cleanupGroupState(e);
      return;
    }
    const r = t.element;
    if (!r || !this._findMountTarget(r)) return;
    let o = this._groupStates.get(e);
    o || (o = {
      managerDispose: void 0,
      observerStore: void 0,
      titleEl: void 0,
      currentUri: void 0
    }, this._groupStates.set(e, o)), this._setupObserver(e, i, r), this._updateControls(e, i, r);
  }
  _findMountTarget(e) {
    const t = e.querySelector(".title"),
      n = e.querySelector(".label-container"),
      i = e.querySelector(".breadcrumbs-below-tabs"),
      r = t?.classList.contains("breadcrumbs") ?? !1,
      s = i?.querySelector(".breadcrumbs-control"),
      o = s && !s.classList.contains("hidden");
    if (r && n) return {
      target: n,
      inline: !0
    };
    if (o && i) return {
      target: i,
      inline: !1
    };
  }
  _setupObserver(e, t, n) {
    const i = this._groupStates.get(e);
    if (!i) return;
    i.observerStore?.dispose();
    const r = new We();
    i.observerStore = r;
    const s = n.querySelector(".title"),
      o = n.querySelector(".breadcrumbs-below-tabs");
    i.titleEl = s ?? void 0;
    const a = () => this._updateControls(e, t, n);
    s && r.add(EU.observe(s, r, {
      attributes: !0,
      attributeFilter: ["class"]
    })(a)), o && r.add(EU.observe(o, r, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["class"]
    })(a));
  }
  _updateControls(e, t, n) {
    const i = this._groupStates.get(e);
    if (!i) return;
    const r = this._findMountTarget(n),
      s = i.currentUri !== t.toString();
    r ? (i.titleEl?.classList.contains("breadcrumbs") && !i.titleEl.classList.contains("has-markdown-controls") && i.titleEl.classList.add("has-markdown-controls"), (!i.managerDispose || s) && (i.managerDispose?.dispose(), i.managerDispose = this._breadcrumbManager.setupControls(e, t, r.target), i.currentUri = t.toString())) : (i.titleEl?.classList.contains("has-markdown-controls") && i.titleEl.classList.remove("has-markdown-controls"), i.managerDispose?.dispose(), i.managerDispose = void 0);
  }
  _cleanupGroupState(e) {
    const t = this._groupStates.get(e);
    t && (t.managerDispose?.dispose(), t.managerDispose = void 0, t.observerStore?.dispose(), t.observerStore = void 0, t.currentUri = void 0, t.titleEl?.classList.contains("has-markdown-controls") && t.titleEl.classList.remove("has-markdown-controls"), this._groupStates.delete(e));
  }
  _cleanupGroup(e) {
    this._cleanupGroupState(e), this._groupListeners.deleteAndDispose(e);
  }
  dispose() {
    for (const e of this._groupStates.keys()) this._cleanupGroupState(e);
    super.dispose();
  }
};
oZn.ID = "markdownEditor.breadcrumbContribution", oZn = re([C(0, ys), C(1, vDm), C(2, ql), C(3, ei)], oZn), ls(oZn.ID, oZn, ds.AfterRestored), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(oje, oje.ID, "Markdown Editor"), [new uc(G8)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(sje, sje.ID, "Mermaid Editor"), [new uc(b2e)]), yn.as(Bh.EditorFactory).registerEditorSerializer(G8.TypeID, XQh), yn.as(Bh.EditorFactory).registerEditorSerializer(p5o, ZQh);
var aZn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.editorResolverService = e, this.instantiationService = t, this.pathService = n, this.workspaceContextService = i, this._editorRegistrations = this._register(new We()), this._registerEditorPatterns();
  }
  _registerEditorPatterns() {
    const e = ({
        resource: s,
        options: o
      }) => ({
        editor: this.instantiationService.createInstance(G8, s),
        options: o
      }),
      t = ({
        resource: s,
        options: o
      }) => ({
        editor: this.instantiationService.createInstance(b2e, s),
        options: o
      }),
      n = {
        singlePerResource: !0,
        canSupportResource: s => QQh(s, this.pathService.userHome({
          preferLocal: !0
        }), this.workspaceContextService.getWorkspace().folders.map(o => o.uri))
      },
      i = {
        id: G8.EditorID,
        label: "Markdown Editor",
        priority: _b.default
      },
      r = {
        id: b2e.EditorID,
        label: "Mermaid Editor",
        priority: _b.default
      };
    this._editorRegistrations.add(this.editorResolverService.registerEditor("file:/**/*.md", i, n, {
      createEditorInput: e
    })), this._editorRegistrations.add(this.editorResolverService.registerEditor("vscode-userdata:/**/*.md", i, n, {
      createEditorInput: e
    }));
    for (const s of ["file:/**/*.mmd", "file:/**/*.mermaid", "vscode-userdata:/**/*.mmd", "vscode-userdata:/**/*.mermaid"]) this._editorRegistrations.add(this.editorResolverService.registerEditor(s, r, {
      singlePerResource: !0,
      canSupportResource: o => WUn(o)
    }, {
      createEditorInput: t
    }));
  }
};
aZn.ID = "markdownEditor.resolverContribution", aZn = re([C(0, Vx), C(1, wt), C(2, ql), C(3, ei)], aZn), ls(aZn.ID, aZn, ds.BlockRestore), Dmk(), I(), pr(), wm(), W0(), Nc(), XBo(), I(), Jt(), nt(), Vn(), us(), BA(), XBo(), I(), Ve(), _0(), I(), Ve(), Ve(), ti(), Ui(), Qt(), v0(), ho();
import { createElement as Lmk } from "./react-runtime/react/esm-index-production.js";
S2(), I(), mi();
import { useCallback as _Dm, useEffect as EIr, useMemo as bDm, useRef as G1a, useState as yDm } from "./react-runtime/react/esm-index-production.js";
I(), mi(), C6();
import { useCallback as bxe, useEffect as SDm, useRef as IIr, useState as kDm } from "./react-runtime/react/esm-index-production.js";
import { jsx as aie, jsxs as j1a, Fragment as Nmk } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Omk(e) {
  try {
    return new URL(e).searchParams.get("shareId") ?? void 0;
  } catch {
    return;
  }
}
var xIr = {
    kind: "private"
  },
  Fmk = {
    kind: "loading"
  },
  Bmk = {
    kind: "unknown"
  };
function wDm(e, t) {
  return e && t !== void 0 ? Fmk : xIr;
}
function Umk(e, t, n, i) {
  const [r, s] = kDm({
      canvasPath: e,
      enabled: n,
      state: wDm(n, e)
    }),
    o = IIr(void 0),
    a = r.canvasPath === e && r.enabled === n ? r.state : wDm(n, e),
    c = bxe(f => {
      s({
        canvasPath: e,
        enabled: n,
        state: f
      });
    }, [e, n]),
    l = bxe(() => {
      o.current?.abort(), o.current = void 0;
    }, []),
    u = bxe(async () => {
      if (!n || e === void 0) {
        l();
        const v = xIr;
        return c(v), v;
      }
      l();
      const f = new AbortController();
      o.current = f;
      try {
        const v = await t.lookupShareForCanvas(e),
          b = v === void 0 || v.visibility === "private" ? xIr : {
            kind: "published",
            shareId: v.shareId,
            shareUrl: v.shareUrl,
            updatedAt: v.updatedAt
          };
        return f.signal.aborted || c(b), b;
      } catch {
        const v = Bmk;
        return f.signal.aborted || c(v), v;
      } finally {
        o.current === f && (o.current = void 0);
      }
    }, [e, t, l, n, c]);
  SDm(() => {
    if (!(!n || e === void 0)) return u(), () => l();
  }, [e, l, n, u]);
  const h = IIr(e);
  SDm(() => {
    if (!i) return;
    const f = h.current !== e;
    h.current = e, a.kind === "published" ? i(a.shareUrl) : (a.kind === "private" || f) && i(void 0);
  }, [e, i, a]);
  const p = bxe(f => {
      const v = Omk(f);
      return v === void 0 ? !1 : (l(), c({
        kind: "published",
        shareId: v,
        shareUrl: f,
        updatedAt: new Date().toISOString()
      }), !0);
    }, [l, c]),
    g = bxe(() => {
      l(), c(xIr);
    }, [l, c]);
  return {
    state: a,
    refresh: u,
    applyPublishedShare: p,
    applyDelete: g
  };
}
function $mk(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "Last synced recently" : `Last synced ${E5(t, !0, !0)}`;
}
function Hmk({
  canvasPath: e,
  state: t,
  onShareCanvas: n,
  onDeleteShare: i,
  onCopyShareLink: r,
  onRefreshState: s,
  onApplyPublishedShare: o,
  onApplyDelete: a,
  disabledReason: c
}) {
  const [l, u] = kDm(!1),
    h = IIr(void 0),
    p = IIr(null),
    g = c !== void 0,
    f = c ?? (t.kind === "unknown" ? "Could not load sharing status" : void 0),
    v = bxe(L => {
      if (!L) {
        h.current?.abort(), h.current = void 0, u(!1);
        return;
      }
      if (c !== void 0) return;
      if (t.kind !== "loading" && t.kind !== "unknown") {
        u(!0);
        return;
      }
      if (s === void 0) {
        u(!0);
        return;
      }
      h.current?.abort();
      const O = new AbortController();
      h.current = O, u(!0), (async () => {
        const F = await s();
        O.signal.aborted || (F === void 0 || F.kind === "loading" || F.kind === "unknown") && u(!1);
      })();
    }, [c, s, t.kind]),
    b = bxe(async ({
      copyToClipboard: L
    }) => {
      if (!(!n || p.current !== null)) {
        p.current = "publish";
        try {
          const O = await n(e, {
            copyToClipboard: L
          });
          if (O === void 0) return;
          (o?.(O) ?? !1) || (await s?.());
        } catch {} finally {
          p.current === "publish" && (p.current = null);
        }
      }
    }, [e, o, s, n]),
    y = bxe(() => void b({
      copyToClipboard: !0
    }), [b]),
    w = bxe(() => void b({
      copyToClipboard: !1
    }), [b]),
    E = t.kind === "published" ? t.shareId : void 0,
    x = t.kind === "published" ? t.shareUrl : void 0,
    A = bxe(async () => {
      if (!(!i || E === void 0 || p.current !== null)) {
        p.current = "delete";
        try {
          await i(E), a?.();
        } catch {} finally {
          p.current === "delete" && (p.current = null);
        }
      }
    }, [a, i, E]),
    M = bxe(async () => {
      if (!(!r || x === void 0)) try {
        await r(x);
      } catch {}
    }, [r, x]),
    D = t.kind === "published" ? "Published" : "Publish";
  return j1a(Pi, {
    onOpenChange: v,
    open: l,
    children: [aie(Pi.Trigger, {
      disabled: g,
      children: aie(Sr, {
        "aria-label": "Share canvas",
        className: "canvas-share-menu__trigger",
        disabled: g,
        size: "md",
        title: f,
        tone: "secondary",
        variant: "outline",
        leadingIcon: "link",
        trailingIcon: "chevron-down",
        children: aie("span", {
          children: D
        })
      })
    }), aie(Pi.Content, {
      "aria-label": "Canvas sharing",
      minWidth: 260,
      children: t.kind === "published" ? j1a(Nmk, {
        children: [aie(Pi.Section, {
          children: aie(Pi.Item, {
            disabled: !0,
            children: $mk(t.updatedAt)
          })
        }), j1a(Pi.Section, {
          children: [aie(Pi.Item, {
            leading: aie(ki, {
              name: "refresh"
            }),
            onSelect: w,
            children: "Sync"
          }), aie(Pi.Item, {
            leading: aie(ki, {
              name: "lock"
            }),
            onSelect: A,
            children: "Unpublish"
          }), aie(Pi.Item, {
            leading: aie(ki, {
              name: "copy"
            }),
            onSelect: M,
            children: "Copy link"
          })]
        })]
      }) : aie(Pi.Section, {
        children: aie(Pi.Item, {
          description: "All team members can view",
          leading: aie(ki, {
            name: "share"
          }),
          onSelect: y,
          children: "Publish"
        })
      })
    })]
  });
}
Qt(), S2(), I(), mi(), S2();
import { useId as Wmk, useState as Gmk } from "./react-runtime/react/esm-index-production.js";
import { jsx as Mme, jsxs as AIr } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jmk({
  active: e,
  canDeleteEntry: t,
  dragData: n,
  entry: i,
  onDeleteCanvas: r,
  onOpenCanvas: s
}) {
  const o = i.origin === "cloud",
    a = AIr(Jde.Row, {
      active: e,
      children: [AIr(Jde.RowButton, {
        "aria-label": i.name,
        onClick: c => s(i.file.path, c),
        children: [Mme(Jde.RowLeading, {
          icon: "brush"
        }), Mme(Jde.RowTitle, {
          grow: o,
          children: i.name
        }), o ? Mme(ki, {
          "aria-hidden": "true",
          color: "tertiary",
          name: "cloud",
          size: 14
        }) : void 0]
      }), r && (t?.(i) ?? !0) && Mme(Jde.RowActions, {
        "data-no-drag": "",
        children: Mme(rp, {
          "aria-label": `Delete ${i.name}`,
          icon: "trash",
          onClick: () => {
            r(i).catch(() => {});
          },
          size: "sm"
        })
      })]
    });
  return n ? Mme(Vmk, {
    data: n,
    children: a
  }) : a;
}
function Vmk({
  children: e,
  data: t
}) {
  const n = Wmk(),
    {
      ref: i
    } = iNs({
      id: `canvas-list-${n}`,
      data: t
    });
  return Mme("div", {
    ref: i,
    children: e
  });
}
function qmk({
  activeCanvasPath: e,
  entries: t,
  onOpenCanvas: n,
  onCreateCanvas: i,
  onDeleteCanvas: r,
  canDeleteEntry: s,
  isCanvasVisuallyActive: o,
  getCanvasDragData: a
}) {
  const [c, l] = Gmk(!1);
  return Mme(Jde, {
    "aria-label": "Canvas list",
    background: "transparent",
    children: Mme(Jde.Scroll, {
      children: AIr(Jde.CollapsibleGroup, {
        collapsed: c,
        label: "Recent",
        onCollapsedChange: l,
        children: [t.map(u => Mme(jmk, {
          active: e !== void 0 && Rvt(u.file.path, e) || o?.(u.file.path) === !0,
          canDeleteEntry: s,
          dragData: a?.(u),
          entry: u,
          onDeleteCanvas: r,
          onOpenCanvas: n
        }, u.file.resource.toString())), i && Mme(Jde.Row, {
          children: AIr(Jde.RowButton, {
            onSelect: i,
            children: [Mme(Jde.RowLeading, {
              icon: "add"
            }), Mme(Jde.RowTitle, {
              children: "Create new canvas"
            })]
          })
        })]
      })
    })
  });
}
I(), Ocr();
import { useCallback as RIr, useSyncExternalStore as CDm } from "./react-runtime/react/esm-index-production.js";
function zmk({
  canvasService: e,
  enabled: t = !0
}) {
  const n = RIr(r => {
      if (!t || e === void 0) return () => {};
      const s = e.onDidChangeCanvasIndex(r);
      return () => s.dispose();
    }, [e, t]),
    i = RIr(() => e === void 0 ? g2e : e.getCanvasIndexSnapshot(), [e]);
  return CDm(n, i, i);
}
function Kmk({
  canvasService: e,
  enabled: t = !0
}) {
  const n = RIr(r => {
      if (!t || e === void 0) return () => {};
      const s = e.onDidChangeUserCanvasIndex(r);
      return () => s.dispose();
    }, [e, t]),
    i = RIr(() => e === void 0 ? g2e : e.getUserCanvasIndexSnapshot(), [e]);
  return CDm(n, i, i);
}
I(), mi(), S2();
import { useCallback as irn, useEffect as aje, useMemo as Ymk, useRef as Mct, useState as rrn } from "./react-runtime/react/esm-index-production.js";
I();
import { useEffect as Xmk, useRef as Zmk } from "./react-runtime/react/esm-index-production.js";
function Qmk({
  managerRef: e,
  containerRef: t,
  hostKey: n
}) {
  const i = Zmk(n);
  Xmk(() => {
    if (i.current === n) return;
    i.current = n;
    const r = e.current,
      s = t.current;
    !r || !s || s.offsetWidth === 0 && s.offsetHeight === 0 || r.attachToContainer(s).catch(() => {});
  }, [n, e, t]);
}
ii(), P2e(), I(), P2e(), $ep();
import { useCallback as V1a, useMemo as Jmk } from "./react-runtime/react/esm-index-production.js";
function srn(e, t) {
  switch (t) {
    case "zoomIn":
      {
        const n = Dlr(e.getZoomLevel());
        e.setZoomLevel(Plr(Fep(n)));
        break;
      }
    case "zoomOut":
      {
        const n = Dlr(e.getZoomLevel());
        e.setZoomLevel(Plr(Bep(n)));
        break;
      }
    case "resetZoom":
      e.resetZoom();
      break;
    default:
      return t;
  }
}
function egk(e) {
  const t = Jmk(() => e?.tabState.map(a => a?.zoomLevel ?? 0), [e]),
    n = Lpe(() => t) ?? 0,
    i = Dlr(n),
    r = V1a(() => {
      e && srn(e, "zoomIn");
    }, [e]),
    s = V1a(() => {
      e && srn(e, "zoomOut");
    }, [e]),
    o = V1a(() => {
      e && srn(e, "resetZoom");
    }, [e]);
  return {
    percent: i,
    canZoomIn: i < b9o,
    canZoomOut: i > _9o,
    isDefault: i === 100,
    zoomIn: r,
    zoomOut: s,
    resetZoom: o
  };
}
function TDm(e, t) {
  const n = e.current,
    i = Promise.all([...(n ? [n] : []), ...t]).then(() => {});
  return e.current = i, i.then(() => {
    e.current === i && (e.current = null);
  }), i;
}
function q1a(e, t, n, i, r) {
  i.current?.dispose(), i.current = null;
  const s = [],
    o = t.current;
  o && (t.current = null, s.push(e.destroyView(o.viewId).catch(() => {})));
  const a = n.current;
  return a && (n.current = null, s.push(a.dispose().catch(() => {}))), TDm(r, s);
}
function EDm(e, t, n, i, r, s) {
  n.current?.dispose(), n.current = null, e.current = null, t.current?.dispose(), t.current = null, i(null), r(!1), s();
}
function tgk({
  canvasPath: e,
  canvasPreviewKind: t,
  canvasService: n,
  browserViewStore: i,
  isActive: r,
  onWebviewFocus: s,
  ownerAgentId: o,
  viewMode: a,
  contentHostKey: c
}) {
  const l = Mct(null),
    u = Mct(null),
    h = Mct(null),
    p = Mct(void 0),
    g = Mct(null),
    f = Mct(null),
    v = pu(s),
    b = Mct(!1),
    y = pu(a),
    [w, E] = rrn(!1),
    [x, A] = rrn(!1),
    [M, D] = rrn(!1),
    [L, O] = rrn(0),
    [F, H] = rrn(null),
    [B, G] = rrn(null),
    j = irn(() => {
      O(z => z + 1);
    }, []);
  aje(() => () => {
    q1a(i, u, h, g, f);
  }, [i]), aje(() => {
    const z = h.current;
    if (!z) return;
    const Y = Q => {
        Q.canvasId === z.canvasId && H({
          message: Q.error,
          kind: Q.errorKind
        });
      },
      Z = n.onCanvasError(Y),
      X = n.onCanvasErrorCleared(Q => {
        Q === z.canvasId && H(null);
      }),
      K = n.getCanvasError(z.canvasId);
    return K && Y(K), () => {
      Z.dispose(), X.dispose();
    };
  }, [n, x]), aje(() => {
    const z = u.current;
    if (!z) return;
    const Y = z.onIpcMessage(({
      channel: Z,
      args: X
    }) => {
      if (Z !== "keyboard-shortcut") return;
      const {
        shortcut: K
      } = X[0];
      switch (K) {
        case "zoom-in":
          srn(z, "zoomIn");
          break;
        case "zoom-out":
          srn(z, "zoomOut");
          break;
        case "zoom-reset":
          srn(z, "resetZoom");
          break;
      }
    });
    return () => Y.dispose();
  }, [x]), aje(() => {
    if (!e || !r) return;
    const z = l.current;
    if (!z) return;
    const Y = u.current;
    if (Y) {
      const ce = h.current,
        le = ce && Nul(ce.canvasId, o),
        ue = p.current === e;
      if (Y.viewId === le && ue) {
        Y.isAttachedToContainer() || Y.attachToContainer(z).catch(() => {
          p.current = void 0, EDm(u, h, g, G, A, () => O(de => de + 1));
        });
        return;
      }
      G(null), A(!1), H(null), p.current = void 0, q1a(i, u, h, g, f);
    }
    if (b.current) return;
    const Z = f.current;
    let X = !1,
      K = !1,
      Q = null,
      te = null,
      ee = null;
    b.current = !0, E(!0), D(!1);
    const ne = () => {
        if (X) throw new Ml();
      },
      oe = async () => {
        if (ee) {
          const {
            created: ce,
            manager: le,
            releaseClaim: ue
          } = ee;
          ee = null, ce ? await i.destroyView(le.viewId).catch(() => {}) : await le.detachFromContainer(z).catch(() => {}), ue();
        }
        te && (te.dispose().catch(() => {}), te = null);
      };
    return (async () => {
      await Z, ne();
      const ce = await n.acquireSession(e, {
        kind: t
      });
      if (te = ce ?? null, ne(), !ce) {
        D(!0), E(!1);
        return;
      }
      const le = Nul(ce.canvasId, o),
        ue = i.acquireOwnedView(le, o);
      if (!ue) {
        await oe(), D(!0), E(!1);
        return;
      }
      ee = ue;
      const de = ue.manager;
      await de.attachToContainer(z), ne(), de.getTabState() || (await de.createBrowserView()), ne(), (!de.getURL() || de.getURL() !== ce.url) && de.navigate(ce.url), h.current = ce, p.current = e, te = null, ee = null, u.current = de, G(le), g.current?.dispose(), g.current = de.onDidFocus(() => {
        v.current?.();
      }), de.setPaneVisible(y.current === "rendered"), E(!1), A(!0);
    })().catch(async () => {
      await oe(), X || (D(!0), E(!1));
    }).finally(() => {
      K = !0, Q?.(), X || (b.current = !1);
    }), () => {
      X = !0, b.current = !1, !K && TDm(f, [new Promise(ce => {
        Q = ce;
      })]);
    };
  }, [e, t, r, n, i, o, L]), Qmk({
    managerRef: u,
    containerRef: l,
    hostKey: c
  }), aje(() => {
    e || (G(null), p.current = void 0, q1a(i, u, h, g, f), A(!1), D(!1), E(!1), H(null));
  }, [i, e]), aje(() => {
    const z = i.onDidDestroyView(Y => {
      h.current && Y === u.current?.viewId && (p.current = void 0, EDm(u, h, g, G, A, () => O(X => X + 1)));
    });
    return () => z.dispose();
  }, [i]);
  const q = r && a === "rendered";
  return aje(() => {
    const z = u.current;
    z && z.setPaneVisible(q);
  }, [q, x]), aje(() => {
    const z = u.current;
    !z || !q || z.focus();
  }, [q]), {
    containerRef: l,
    managerRef: u,
    browserId: B,
    isLoading: w,
    hasSession: x,
    setupFailed: M,
    retry: j,
    errorState: F
  };
}
function ngk(e) {
  const t = Ymk(() => e?.findState.map(l => l.visible), [e]),
    n = Lpe(() => t) ?? !1,
    i = Mct(null),
    r = irn(l => {
      i.current = l, l?.focusAndSelect();
    }, []);
  aje(() => {
    if (!e) return;
    const l = e.onIpcMessage(({
      channel: u,
      args: h
    }) => {
      if (u !== "keyboard-shortcut") return;
      const {
        shortcut: p
      } = h[0];
      p === "find-in-page" && (e.showFind(), i.current?.focusAndSelect());
    });
    return () => l.dispose();
  }, [e]);
  const s = irn(() => {
      e?.hideFind();
    }, [e]),
    o = irn(() => {
      e?.findNext(), i.current?.focusAndSelect();
    }, [e]),
    a = irn(() => {
      e?.findPrevious(), i.current?.focusAndSelect();
    }, [e]),
    c = irn(l => {
      e?.updateFindQuery(l);
    }, [e]);
  return {
    visible: n,
    attachFindBar: r,
    hide: s,
    findNext: o,
    findPrevious: a,
    updateQuery: c
  };
}
I(), mi(), gn(), Ct(), we();
import { useCallback as MIr, useRef as igk, useSyncExternalStore as rgk } from "./react-runtime/react/esm-index-production.js";
import { jsx as yxe, jsxs as IDm } from "./react-runtime/react/esm-jsx-runtime-production.js";
var sgk = 200,
  ogk = class extends Ee {
    constructor(e) {
      super(), this.hideTimer = this._register(new on()), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.over = {
        guest: e.isPointerOver(),
        chip: !1
      }, this.visible = this.over.guest, this._register(e.onDidChangePointerOver(t => this.setOver("guest", t)));
    }
    isVisible() {
      return this.visible;
    }
    setOver(e, t) {
      this.over[e] = t, this.over.guest || this.over.chip ? (this.hideTimer.clear(), this.setVisible(!0)) : this.hideTimer.value = nl(() => this.setVisible(!1), sgk);
    }
    setVisible(e) {
      this.visible !== e && (this.visible = e, this._onDidChange.fire());
    }
  };
function agk(e) {
  const t = igk(null),
    n = MIr(s => {
      const o = new ogk(e);
      t.current = o;
      const a = o.onDidChange(s);
      return () => {
        a.dispose(), o.dispose(), t.current = null;
      };
    }, [e]),
    i = MIr(() => t.current?.isVisible() ?? e.isPointerOver(), [e]);
  return {
    visible: rgk(n, i),
    handleChipPointerEnter: MIr(() => t.current?.setOver("chip", !0), []),
    handleChipPointerLeave: MIr(() => t.current?.setOver("chip", !1), [])
  };
}
function cgk({
  manager: e,
  zoom: t,
  shortcuts: n
}) {
  const {
      visible: i,
      handleChipPointerEnter: r,
      handleChipPointerLeave: s
    } = agk(e),
    {
      zoomIn: o,
      zoomOut: a,
      resetZoom: c
    } = t;
  return IDm("div", {
    "aria-label": "Canvas zoom",
    className: "canvas-zoom-overlay",
    "data-visible": i || void 0,
    onPointerEnter: r,
    onPointerLeave: s,
    role: "group",
    children: [yxe(Zh, {
      content: yxe(cy, {
        shortcut: n?.zoomOut,
        title: "Zoom out"
      }),
      placement: "top",
      children: yxe(rp, {
        "aria-label": "Zoom out",
        disabled: !t.canZoomOut,
        icon: "magnifying-glass-minus",
        iconSize: "base",
        onClick: a,
        size: "md"
      })
    }), yxe(Zh, {
      content: yxe(cy, {
        shortcut: n?.resetZoom,
        title: "Reset zoom"
      }),
      placement: "top",
      children: yxe(Sr, {
        "aria-label": "Reset zoom",
        className: "canvas-zoom-overlay__level",
        disabled: t.isDefault,
        onClick: c,
        size: "md",
        tone: "secondary",
        variant: "ghost",
        children: IDm("span", {
          className: "canvas-zoom-overlay__level-label",
          children: [yxe("span", {
            className: "canvas-zoom-overlay__level-value",
            children: `${t.percent}%`
          }), yxe("span", {
            "aria-hidden": !0,
            className: "canvas-zoom-overlay__level-reset",
            children: "Reset"
          })]
        })
      })
    }), yxe(Zh, {
      content: yxe(cy, {
        shortcut: n?.zoomIn,
        title: "Zoom in"
      }),
      placement: "top",
      children: yxe(rp, {
        "aria-label": "Zoom in",
        disabled: !t.canZoomIn,
        icon: "magnifying-glass-plus",
        iconSize: "base",
        onClick: o,
        size: "md"
      })
    })]
  });
}
I(), mi(), P2e();
import { c as lgk } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { forwardRef as ugk, useImperativeHandle as dgk, useRef as hgk } from "./react-runtime/react/esm-index-production.js";
import { jsx as xDm } from "./react-runtime/react/esm-jsx-runtime-production.js";