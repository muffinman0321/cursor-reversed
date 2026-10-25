var gxm = class {
    constructor(e, t) {
      this.column = e, this.text = t;
    }
  },
  QGe = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.notebookEditor = e, this.notebookKernelService = t, this.notebookExecutionStateService = n, this.languageFeaturesService = i, this.configurationService = r, this.debugService = s, this.cellDecorationIds = new Map(), this.cellContentListeners = new $c(), this.currentCancellationTokenSources = new $c(), this._register(this.notebookExecutionStateService.onDidChangeExecution(async o => {
        this.configurationService.getValue(Kr.notebookInlineValues) !== "off" && o.type === Wz.cell && (await this.updateInlineVariables(o));
      })), this._register(It.runAndSubscribe(this.configurationService.onDidChangeConfiguration, o => {
        (!o || o.affectsConfiguration(Kr.notebookInlineValues)) && this.configurationService.getValue(Kr.notebookInlineValues) === "off" && this.clearNotebookInlineDecorations();
      }));
    }
    async updateInlineVariables(e) {
      if (e.changed) return;
      const t = this.notebookEditor.getCellByHandle(e.cellHandle);
      if (!t) return;
      const n = this.currentCancellationTokenSources.get(t.uri);
      n && n.cancel(), this.currentCancellationTokenSources.set(t.uri, new So());
      const i = this.currentCancellationTokenSources.get(t.uri).token;
      if (this.debugService.state !== 0) {
        this._clearNotebookInlineDecorations();
        return;
      }
      if (!this.notebookEditor.textModel?.uri || !xc(this.notebookEditor.textModel.uri, e.notebook)) return;
      const r = await t.resolveTextModel();
      if (!r) return;
      const s = this.configurationService.getValue(Kr.notebookInlineValues),
        o = this.languageFeaturesService.inlineValuesProvider.has(r);
      if (s === "off" || s === "auto" && !o) return;
      this.clearCellInlineDecorations(t);
      const a = [];
      if (o) {
        const c = r.getLineCount(),
          l = r.getLineMaxColumn(c),
          u = {
            frameId: 0,
            stoppedLocation: new _t(c, l, c, l)
          },
          h = this.languageFeaturesService.inlineValuesProvider.ordered(r).reverse(),
          p = new Map(),
          g = new _t(1, 1, c, l),
          f = h.flatMap(v => Promise.resolve(v.provideInlineValues(r, g, u, i)).then(async b => {
            if (!b) return;
            const y = this.notebookEditor.textModel;
            if (!y) return;
            const w = this.notebookKernelService.getMatchingKernel(y),
              E = [];
            if (b.some(x => x.type === "variable")) {
              if (!this.notebookEditor.hasModel()) return;
              const x = w.selected?.provideVariables(e.notebook, void 0, "named", 0, i);
              if (x) for await (const A of x) E.push(A);
            }
            for (const x of b) {
              let A;
              switch (x.type) {
                case "text":
                  A = x.text;
                  break;
                case "variable":
                  {
                    const M = x.variableName;
                    if (!M) continue;
                    const D = E.find(L => L.name === M)?.value;
                    if (!D) continue;
                    A = GO("{0} = {1}", M, D);
                    break;
                  }
                case "expression":
                  continue;
              }
              if (A) {
                const M = x.range.startLineNumber;
                let D = p.get(M);
                D || (D = [], p.set(M, D)), D.some(L => L.text === A) || D.push(new gxm(x.range.startColumn, A));
              }
            }
          }, b => {
            s1(b);
          }));
        await Promise.all(f), p.forEach((v, b) => {
          if (v.length > 0) {
            v.sort((x, A) => x.column - A.column);
            const y = v.map(x => x.text).join(", "),
              w = t.layoutInfo.editorWidth,
              E = t.layoutInfo.fontInfo;
            if (E && t.textModel) {
              const x = Math.floor((w - 50) / E.typicalHalfwidthCharacterWidth),
                A = t.textModel.getLineLength(b),
                M = Math.max(0, x - A);
              a.push(...win(b, y, "nb", void 0, M));
            } else a.push(...win(b, y, "nb"));
          }
        });
      } else if (s === "on") {
        if (!this.notebookEditor.hasModel()) return;
        const l = this.notebookKernelService.getMatchingKernel(this.notebookEditor.textModel)?.selected?.provideVariables(e.notebook, void 0, "named", 0, i);
        if (!l) return;
        const u = [];
        for await (const E of l) u.push(E);
        const h = u.map(E => E.name),
          p = t.textModel;
        if (!p || p.getLineCount() > QGe.MAX_CELL_LINES) return;
        const g = [],
          f = new Set(),
          v = this.getFunctionRanges(p),
          b = this.getCommentedRanges(p),
          y = [...v, ...b],
          w = new Map();
        for (const E of h) {
          if (f.has(E)) continue;
          const x = new RegExp(`\\b${E}\\b(?!\\w)`, "g");
          let A = null,
            M = !1;
          const D = p.getValue().split(`
`);
          for (let L = D.length - 1; L >= 0; L--) {
            const O = D[L];
            let F;
            for (; (F = x.exec(O)) !== null;) {
              const H = F.index,
                B = new Yn(L + 1, H + 1);
              if (!this.isPositionInRanges(B, y)) {
                A = {
                  line: L + 1,
                  column: H + 1
                }, M = !0;
                break;
              }
            }
            if (M) break;
          }
          if (A) {
            const L = E + " = " + u.find(F => F.name === E)?.value;
            let O = w.get(A.line);
            O || (O = [], w.set(A.line, O)), O.some(F => F.text === L) || O.push(new gxm(A.column, L));
          }
          f.add(E);
        }
        w.forEach((E, x) => {
          if (E.length > 0) {
            E.sort((L, O) => L.column - O.column);
            const A = E.map(L => L.text).join(", "),
              M = t.layoutInfo.editorWidth,
              D = t.layoutInfo.fontInfo;
            if (D && t.textModel) {
              const L = Math.floor((M - 50) / D.typicalHalfwidthCharacterWidth),
                O = t.textModel.getLineLength(x),
                F = Math.max(0, L - O);
              g.push(...win(x, A, "nb", void 0, F));
            } else g.push(...win(x, A, "nb"));
          }
        }), g.length > 0 && (this.updateCellInlineDecorations(t, g), this.initCellContentListener(t));
      }
    }
    getFunctionRanges(e) {
      return e.getLanguageId() === "python" ? this.getPythonFunctionRanges(e.getValue()) : this.getBracedFunctionRanges(e.getValue());
    }
    getPythonFunctionRanges(e) {
      const t = [],
        n = e.split(`
`);
      let i = -1,
        r = !1,
        s = -1;
      const o = /^(\s*)(async\s+)?(?:def\s+\w+|class\s+\w+)\s*\([^)]*\)\s*:/;
      for (let a = 0; a < n.length; a++) {
        const c = n[a],
          l = c.match(o);
        if (l) {
          r && l[1].length <= s && (t.push(new _t(i + 1, 1, a, c.length + 1)), r = !1), r || (r = !0, i = a, s = l[1].length);
          continue;
        }
        if (r) {
          if (c.trim() === "") continue;
          (c.match(/^\s*/)?.[0].length ?? 0) <= s && (t.push(new _t(i + 1, 1, a, c.length + 1)), r = !1, s = -1);
        }
      }
      return r && t.push(new _t(i + 1, 1, n.length, n[n.length - 1].length + 1)), t;
    }
    getBracedFunctionRanges(e) {
      const t = [],
        n = e.split(`
`);
      let i = 0,
        r = -1,
        s = !1;
      const o = /\b(?:function\s+\w+|(?:async\s+)?(?:\w+\s*=\s*)?\([^)]*\)\s*=>|class\s+\w+|(?:public|private|protected|static)?\s*\w+\s*\([^)]*\)\s*{)/;
      for (let a = 0; a < n.length; a++) {
        const c = n[a];
        for (const l of c) l === "{" ? (!s && o.test(c) && (s = !0, r = a), i++) : l === "}" && (i--, i === 0 && s && (t.push(new _t(r + 1, 1, a + 1, c.length + 1)), s = !1));
      }
      return t;
    }
    getCommentedRanges(e) {
      return this._getCommentedRanges(e);
    }
    _getCommentedRanges(e) {
      try {
        return this.getCommentedRangesByAccurateTokenization(e);
      } catch {
        return this.getCommentedRangesByManualParsing(e);
      }
    }
    getCommentedRangesByAccurateTokenization(e) {
      const t = [],
        n = e.getLineCount();
      if (n > QGe.MAX_CELL_LINES) return t;
      for (let i = 1; i <= n; i++) {
        e.tokenization.hasAccurateTokensForLine(i) || e.tokenization.forceTokenization(i);
        const r = e.tokenization.getLineTokens(i);
        if (r.getCount() === 0) continue;
        let s;
        for (let o = 0; o < r.getCount(); o++) {
          const a = r.getStandardTokenType(o);
          if (a === 1 || a === 2 || a === 3) {
            s === void 0 && (s = r.getStartOffset(o));
            const c = r.getEndOffset(o),
              l = o === r.getCount() - 1,
              u = !l && r.getStandardTokenType(o + 1) !== a;
            (l || u) && (t.push(new _t(i, s + 1, i, c + 1)), s = void 0);
          } else s = void 0;
        }
      }
      return t;
    }
    getCommentedRangesByManualParsing(e) {
      const t = [],
        n = e.getValue().split(`
`),
        i = e.getLanguageId(),
        r = i === "python" ? "#" : i === "javascript" || i === "typescript" ? "//" : null,
        s = i === "javascript" || i === "typescript" ? {
          start: "/*",
          end: "*/"
        } : null;
      let o = !1,
        a = -1,
        c = -1;
      for (let l = 0; l < n.length; l++) {
        const u = n[l];
        if (u.trim().length !== 0) {
          if (s) {
            if (!o) {
              const p = u.indexOf(s.start);
              p !== -1 && (o = !0, a = l, c = p);
            }
            if (o) {
              const p = u.indexOf(s.end);
              p !== -1 && (t.push(new _t(a + 1, c + 1, l + 1, p + s.end.length + 1)), o = !1);
              continue;
            }
          }
          if (!o && r && u.trimLeft().startsWith(r)) {
            const p = u.indexOf(r);
            t.push(new _t(l + 1, p + 1, l + 1, u.length + 1));
          }
        }
      }
      return o && t.push(new _t(a + 1, c + 1, n.length, n[n.length - 1].length + 1)), t;
    }
    isPositionInRanges(e, t) {
      return t.some(n => n.containsPosition(e));
    }
    updateCellInlineDecorations(e, t) {
      const n = this.cellDecorationIds.get(e) ?? [];
      this.cellDecorationIds.set(e, e.deltaModelDecorations(n, t));
    }
    initCellContentListener(e) {
      const t = e.textModel;
      t && this.cellContentListeners.set(e.uri, t.onDidChangeContent(() => {
        this.clearCellInlineDecorations(e);
      }));
    }
    clearCellInlineDecorations(e) {
      const t = this.cellDecorationIds.get(e) ?? [];
      t && (e.deltaModelDecorations(t, []), this.cellDecorationIds.delete(e));
      const n = this.cellContentListeners.get(e.uri);
      n && (n.dispose(), this.cellContentListeners.delete(e.uri));
    }
    _clearNotebookInlineDecorations() {
      this.cellDecorationIds.forEach((e, t) => {
        this.clearCellInlineDecorations(t);
      });
    }
    clearNotebookInlineDecorations() {
      this._clearNotebookInlineDecorations();
    }
    dispose() {
      super.dispose(), this._clearNotebookInlineDecorations(), this.currentCancellationTokenSources.forEach(e => e.cancel()), this.currentCancellationTokenSources.clear(), this.cellContentListeners.forEach(e => e.dispose()), this.cellContentListeners.clear();
    }
  };
QGe.id = "notebook.inlineVariablesController", QGe.MAX_CELL_LINES = 5e3, QGe = re([C(1, ZF), C(2, ET), C(3, sl), C(4, qt), C(5, nu)], QGe), Tj(QGe.id, QGe), Ye(class extends Y4 {
  constructor() {
    super({
      id: "notebook.clearAllInlineValues",
      title: k(7958, null)
    });
  }
  runWithContext(t, n) {
    return n.notebookEditor.getContribution(QGe.id).clearNotebookInlineDecorations(), Promise.resolve();
  }
}), I(), Jt(), we(), nt(), Kg(), _0(), I(), Ve(), Ve(), Ve(), Ve(), ti(), MN(), X$e(), xae(), dB(), ho(), Jw(), wae(), dd();
var drk = Et("<span>+"),
  hrk = Et("<span>-"),
  prk = Et("<span class=breadcrumbs-change-counter>"),
  mrk = Et('<div class=breadcrumbs-extra-actions><div class="flex items-center gap-1.5">');
function grk(e) {
  const t = xr(),
    [n] = tIe(t.diffChangeSourceRegistry.descriptorsObservable),
    i = UN(_Xt),
    [r, s] = $t(t.composerDataService.selectedComposerId);
  sn(() => {
    const p = t.composerDataService.onDidChangeLastFocusedComposerId(() => {
      s(t.composerDataService.selectedComposerId);
    });
    Rn(() => p.dispose());
  });
  const o = He(() => {
      const p = e.notebookUri,
        v = n().filter(w => !(w.metadata?.source !== Lte || t.composerDataService.isWorktreeComposer(w.metadata?.composerId) || QLe(w.uri) || w.metadata?.hideDecorations)).filter(w => {
          const E = vm.parse(w.uri);
          return E ? E.notebook.toString() === p.toString() : w.uri.toString() === p.toString();
        });
      if (v.length === 0) return v;
      const b = r();
      if (b && v.some(E => E.metadata?.composerId === b)) return v.filter(E => E.metadata?.composerId === b);
      const y = new Set(v.map(w => w.metadata?.composerId).filter(w => !!w));
      if (y.size === 1) {
        const w = [...y][0];
        return v.filter(E => E.metadata?.composerId === w);
      }
      return v;
    }),
    a = He(() => {
      const p = o();
      if (p.length === 0) return !1;
      const g = p[0]?.metadata?.composerId;
      return t.composerDataService.isWorktreeComposer(g);
    }),
    c = He(() => {
      let p = 0,
        g = 0;
      for (const f of o()) for (const v of f.changes ?? []) p += v.addedRange.endLineNumberExclusive - v.addedRange.startLineNumber, g += v.removedLinesOriginalRange.endLineNumberExclusive - v.removedLinesOriginalRange.startLineNumber;
      return {
        added: p,
        removed: g
      };
    }),
    l = He(() => o().length > 0),
    u = async () => {
      const p = o();
      if (p.length !== 0) for (let g = 0; g < p.length; g++) await t.diffChangeSourceRegistry.accept(p[g].id, {
        dontBreakConsolidation: g > 0
      });
    },
    h = async () => {
      const p = o();
      if (p.length !== 0) for (let g = 0; g < p.length; g++) await t.diffChangeSourceRegistry.reject(p[g].id, {
        dontBreakConsolidation: g > 0
      });
    };
  return _e(Dt, {
    get when() {
      return l();
    },
    get children() {
      var p = mrk(),
        g = p.firstChild;
      return Fe(g, _e(Dt, {
        get when() {
          return c().added > 0 || c().removed > 0;
        },
        get children() {
          var f = prk();
          return f.style.setProperty("cursor", "default"), Fe(f, _e(Dt, {
            get when() {
              return c().added > 0;
            },
            get children() {
              var v = drk(),
                b = v.firstChild;
              return v.style.setProperty("color", "var(--vscode-gitDecoration-addedResourceForeground)"), Fe(v, () => c().added, null), v;
            }
          }), null), Fe(f, _e(Dt, {
            get when() {
              return Wr(() => c().added > 0)() && c().removed > 0;
            },
            children: " "
          }), null), Fe(f, _e(Dt, {
            get when() {
              return c().removed > 0;
            },
            get children() {
              var v = hrk(),
                b = v.firstChild;
              return v.style.setProperty("color", "var(--vscode-gitDecoration-deletedResourceForeground)"), Fe(v, () => c().removed, null), v;
            }
          }), null), f;
        }
      }), null), Fe(g, _e(Dt, {
        get when() {
          return !a();
        },
        get children() {
          return [_e(Od, {
            variant: "outline",
            onMouseDown: () => void h(),
            class: "breadcrumbs-action-btn",
            children: "Undo Notebook"
          }), _e(Od, {
            variant: "primary",
            onMouseDown: () => void u(),
            get keybinding() {
              return i();
            },
            class: "breadcrumbs-action-btn",
            children: "Keep Notebook"
          })];
        }
      }), null), p;
    }
  });
}
Gc(), $i();
var dXn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._notebookEditor = e, this._instantiationService = t, this._editorGroupsService = n, this._editorService = i, this._renderDisposable = this._register(new on()), this._observerStore = this._register(new We()), this._observerSetup = !1, this._register(this._notebookEditor.onDidChangeLayout(() => {
      this._update();
    })), this._register(this._notebookEditor.onDidChangeModel(() => {
      this._update();
    })), this._register(this._editorService.onDidActiveEditorChange(() => {
      this._update();
    })), this._update();
  }
  _findGroupElement() {
    for (const e of this._editorGroupsService.groups) {
      const t = e.activeEditorPane;
      if (t && zv(t) === this._notebookEditor) return e.element;
    }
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
  _update() {
    const e = this._findGroupElement();
    if (!e) {
      this._unmount();
      return;
    }
    this._setupObserver(e), this._updateControls(e);
  }
  _setupObserver(e) {
    if (this._observerSetup) return;
    this._observerSetup = !0;
    const t = e.querySelector(".title"),
      n = e.querySelector(".breadcrumbs-below-tabs"),
      i = () => this._updateControls(e);
    t && this._observerStore.add(EU.observe(t, this._observerStore, {
      attributes: !0,
      attributeFilter: ["class"]
    })(i)), n && this._observerStore.add(EU.observe(n, this._observerStore, {
      subtree: !0,
      attributes: !0,
      attributeFilter: ["class"]
    })(i));
  }
  _updateControls(e) {
    const t = this._findMountTarget(e);
    t ? this._ensureMounted(t.target) : this._unmount();
  }
  _ensureMounted(e) {
    const t = this._notebookEditor.textModel?.uri;
    if (!t) {
      this._unmount();
      return;
    }
    this._container || (this._container = document.createElement("div"), this._container.setAttribute("data-notebook-breadcrumb-review-controls", "true")), this._rowContainer = this._ensureRowContainer(e) ?? void 0, this._renderDisposable.value = IS(() => grk({
      notebookUri: t
    }), this._container, this._instantiationService), this._scrollBreadcrumbsToEnd();
  }
  _ensureRowContainer(e) {
    if (!this._container) return null;
    const t = e.querySelector(".breadcrumbs-control");
    let n = e.querySelector(".breadcrumbs-row");
    return n ? t && t.parentElement !== n && n.appendChild(t) : (n = document.createElement("div"), n.className = "breadcrumbs-row", t && t.parentElement ? (t.parentElement.insertBefore(n, t), n.appendChild(t)) : e.appendChild(n)), this._container.parentElement !== n && n.appendChild(this._container), n;
  }
  _scrollBreadcrumbsToEnd() {
    if (this._rowContainer) try {
      const e = this._rowContainer.querySelector(".breadcrumbs-control.relative-path .monaco-breadcrumbs");
      if (e) {
        const t = e.ownerDocument.defaultView;
        t && t.requestAnimationFrame(() => {
          t.requestAnimationFrame(() => {
            e.scrollLeft = e.scrollWidth;
          });
        });
      }
    } catch {}
  }
  _unmount() {
    this._renderDisposable.clear(), this._container?.parentElement && this._container.remove();
  }
  dispose() {
    this._unmount(), this._container = void 0, this._rowContainer = void 0, super.dispose();
  }
};
dXn.id = "notebook.breadcrumbReview", dXn = re([C(1, wt), C(2, ys), C(3, hn)], dXn), Tj(dXn.id, dXn), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(KRt, KRt.ID, "Notebook Editor"), [new uc(BC)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(VGe, VGe.ID, "Notebook Diff Editor"), [new uc(wme)]), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(Znn, Znn.ID, "Notebook Diff Editor"), [new uc(Jya)]), TB.register(new Iek()), TB.register(new Cek()), un(LH, jtk, 1), un(VTr, wwa, 1), un(ZF, Sct, 1), un(Got, bct, 1), un(E_r, bwa, 1), un(Tna, kwa, 1), un(Vtk, Swa, 1), un(Ska, kka, 1), un(mEm, _ka, 1);
var frk = yn.as(Mu.Workbench);
frk.registerWorkbenchContribution(vwa, 4);
var wCa = class {
  constructor(e) {
    this._configurationService = e;
  }
  canSerialize() {
    return !0;
  }
  serialize(e) {
    return Pm(e instanceof wme), JSON.stringify({
      resource: e.resource,
      originalResource: e.original.resource,
      name: e.getName(),
      originalName: e.original.getName(),
      textDiffName: e.getName(),
      viewType: e.viewType
    });
  }
  deserialize(e, t) {
    const n = CY(t);
    if (!n) return;
    const {
      resource: i,
      originalResource: r,
      name: s,
      viewType: o
    } = n;
    if (!(!n || !Ae.isUri(i) || !Ae.isUri(r) || typeof s != "string" || typeof o != "string")) return this._configurationService.getValue("notebook.experimental.enableNewDiffEditor") ? Jya.create(e, i, s, void 0, r, o) : wme.create(e, i, s, void 0, r, o);
  }
  static canResolveBackup(e, t) {
    return !1;
  }
};
wCa = re([C(0, qt)], wCa);
var vrk = class {
  canSerialize(e) {
    return e.typeId === BC.ID;
  }
  serialize(e) {
    Pm(e instanceof BC);
    const t = {
      resource: e.resource,
      preferredResource: e.preferredResource,
      viewType: e.viewType,
      options: e.options
    };
    return JSON.stringify(t);
  }
  deserialize(e, t) {
    const n = CY(t);
    if (!n) return;
    const {
      resource: i,
      preferredResource: r,
      viewType: s,
      options: o
    } = n;
    return !n || !Ae.isUri(i) || typeof s != "string" ? void 0 : BC.getOrCreate(e, i, r, s, o);
  }
};
yn.as(Bh.EditorFactory).registerEditorSerializer(BC.ID, vrk), yn.as(Bh.EditorFactory).registerEditorSerializer(wme.ID, wCa);
var hXn = class {
  constructor(e, t, n) {
    this._editorService = e, this._notebookEditorModelService = t, this._disposables = new We(), this._disposables.add(It.debounce(this._notebookEditorModelService.onDidChangeDirty, (i, r) => i ? [...i, r] : [r], 100)(this._openMissingDirtyNotebookEditors, this)), this._disposables.add(t.onWillFailWithConflict(i => {
      for (const r of n.groups) {
        const s = r.editors.filter(a => a instanceof BC && a.viewType !== i.viewType && xc(a.resource, i.resource)),
          o = r.closeEditors(s);
        i.waitUntil(o);
      }
    }));
  }
  dispose() {
    this._disposables.dispose();
  }
  _openMissingDirtyNotebookEditors(e) {
    const t = [];
    for (const n of e) n.isDirty() && !this._editorService.isOpened({
      resource: n.resource,
      typeId: BC.ID,
      editorId: n.viewType
    }) && o1(n.resource) !== ".interactive" && t.push({
      resource: n.resource,
      options: {
        inactive: !0,
        preserveFocus: !0,
        pinned: !0,
        override: n.viewType
      }
    });
    t.length > 0 && this._editorService.openEditors(t);
  }
};
hXn.ID = "workbench.contrib.notebookEditorManager", hXn = re([C(0, hn), C(1, XG), C(2, ys)], hXn);
var pXn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._instantiationService = e, this._workingCopyEditorService = t, this._extensionService = n, this._notebookService = i, this._installHandler();
  }
  async handles(e) {
    const t = this.handlesSync(e);
    return t ? this._notebookService.canResolve(t) : !1;
  }
  handlesSync(e) {
    const t = this._getViewType(e);
    if (!(!t || t === "interactive")) return t;
  }
  isOpen(e, t) {
    return this.handlesSync(e) ? t instanceof BC && t.viewType === this._getViewType(e) && xc(e.resource, t.resource) : !1;
  }
  createEditor(e) {
    return BC.getOrCreate(this._instantiationService, e.resource, void 0, this._getViewType(e));
  }
  async _installHandler() {
    await this._extensionService.whenInstalledExtensionsRegistered(), this._register(this._workingCopyEditorService.registerHandler(this));
  }
  _getViewType(e) {
    const t = JVt.parse(e.typeId);
    if (t && t.viewType === t.notebookType) return t?.viewType;
  }
};
pXn.ID = "workbench.contrib.simpleNotebookWorkingCopyEditorHandler", pXn = re([C(0, wt), C(1, ome), C(2, Ua), C(3, P_)], pXn), ls(hXn.ID, hXn, ds.BlockRestore), ls(pXn.ID, pXn, ds.BlockRestore), I(), Mn(), D1t(), I(), ut(), Lr(), Ct(), we(), dn(), Xn(), Ul(), gn(), D1t(), ap(), Sn(), mc();
var _rk = Iw.registerExtensionPoint({
    extensionPoint: "speechProviders",
    jsonSchema: {
      description: k(9725, null),
      type: "array",
      items: {
        additionalProperties: !1,
        type: "object",
        defaultSnippets: [{
          body: {
            name: "",
            description: ""
          }
        }],
        required: ["name"],
        properties: {
          name: {
            description: k(9726, null),
            type: "string"
          },
          description: {
            description: k(9727, null),
            type: "string"
          }
        }
      }
    }
  }),
  CCa = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.logService = e, this.hostService = n, this.telemetryService = i, this.configurationService = r, this.extensionService = s, this._onDidChangeHasSpeechProvider = this._register(new be()), this.onDidChangeHasSpeechProvider = this._onDidChangeHasSpeechProvider.event, this.providers = new Map(), this.providerDescriptors = new Map(), this._onDidStartSpeechToTextSession = this._register(new be()), this.onDidStartSpeechToTextSession = this._onDidStartSpeechToTextSession.event, this._onDidEndSpeechToTextSession = this._register(new be()), this.onDidEndSpeechToTextSession = this._onDidEndSpeechToTextSession.event, this.activeSpeechToTextSessions = 0, this._onDidStartTextToSpeechSession = this._register(new be()), this.onDidStartTextToSpeechSession = this._onDidStartTextToSpeechSession.event, this._onDidEndTextToSpeechSession = this._register(new be()), this.onDidEndTextToSpeechSession = this._onDidEndTextToSpeechSession.event, this.activeTextToSpeechSessions = 0, this._onDidStartKeywordRecognition = this._register(new be()), this.onDidStartKeywordRecognition = this._onDidStartKeywordRecognition.event, this._onDidEndKeywordRecognition = this._register(new be()), this.onDidEndKeywordRecognition = this._onDidEndKeywordRecognition.event, this.activeKeywordRecognitionSessions = 0, this.hasSpeechProviderContext = wAo.bindTo(t), this.textToSpeechInProgress = FRh.bindTo(t), this.speechToTextInProgress = CAo.bindTo(t), this.handleAndRegisterSpeechExtensions();
    }
    get hasSpeechProvider() {
      return this.providerDescriptors.size > 0 || this.providers.size > 0;
    }
    handleAndRegisterSpeechExtensions() {
      this._register(_rk.setHandler((e, t) => {
        const n = this.hasSpeechProvider;
        for (const i of t.removed) for (const r of i.value) this.providerDescriptors.delete(r.name);
        for (const i of t.added) for (const r of i.value) this.providerDescriptors.set(r.name, r);
        n !== this.hasSpeechProvider && this.handleHasSpeechProviderChange();
      }));
    }
    registerSpeechProvider(e, t) {
      if (this.providers.has(e)) throw new Error(`Speech provider with identifier ${e} is already registered.`);
      const n = this.hasSpeechProvider;
      return this.providers.set(e, t), n !== this.hasSpeechProvider && this.handleHasSpeechProviderChange(), en(() => {
        const i = this.hasSpeechProvider;
        this.providers.delete(e), i !== this.hasSpeechProvider && this.handleHasSpeechProviderChange();
      });
    }
    handleHasSpeechProviderChange() {
      this.hasSpeechProviderContext.set(this.hasSpeechProvider), this._onDidChangeHasSpeechProvider.fire();
    }
    get hasActiveSpeechToTextSession() {
      return this.activeSpeechToTextSessions > 0;
    }
    async createSpeechToTextSession(e, t = "speech") {
      const n = await this.getProvider(),
        i = kAo(this.configurationService.getValue(TAo)),
        r = n.createSpeechToTextSession(e, typeof i == "string" ? {
          language: i
        } : void 0),
        s = Date.now();
      let o = !1,
        a = !1,
        c = 0;
      const l = new We(),
        u = () => {
          this.activeSpeechToTextSessions = Math.max(0, this.activeSpeechToTextSessions - 1), this.hasActiveSpeechToTextSession || this.speechToTextInProgress.reset(), this._onDidEndSpeechToTextSession.fire(), l.dispose();
        };
      return l.add(e.onCancellationRequested(() => u())), e.isCancellationRequested && u(), l.add(r.onDidChange(h => {
        switch (h.status) {
          case cEe.Started:
            this.activeSpeechToTextSessions++, this.speechToTextInProgress.set(!0), this._onDidStartSpeechToTextSession.fire();
            break;
          case cEe.Recognizing:
            o = !0;
            break;
          case cEe.Recognized:
            typeof h.text == "string" && (c += h.text.length);
            break;
          case cEe.Stopped:
            u();
            break;
          case cEe.Error:
            this.logService.error(`Speech provider error in speech to text session: ${h.text}`), a = !0;
            break;
        }
      })), r;
    }
    async getProvider() {
      await this.extensionService.activateByEvent("onSpeech");
      const e = Array.from(this.providers.values()).at(0);
      if (e) this.providers.size > 1 && this.logService.warn(`Multiple speech providers registered. Picking first one: ${e.metadata.displayName}`);else throw new Error("No Speech provider is registered.");
      return e;
    }
    get hasActiveTextToSpeechSession() {
      return this.activeTextToSpeechSessions > 0;
    }
    async createTextToSpeechSession(e, t = "speech") {
      const n = await this.getProvider(),
        i = kAo(this.configurationService.getValue(TAo)),
        r = n.createTextToSpeechSession(e, typeof i == "string" ? {
          language: i
        } : void 0),
        s = Date.now();
      let o = !1;
      const a = new We(),
        c = l => {
          this.activeTextToSpeechSessions = Math.max(0, this.activeTextToSpeechSessions - 1), this.hasActiveTextToSpeechSession || this.textToSpeechInProgress.reset(), this._onDidEndTextToSpeechSession.fire(), l && a.dispose();
        };
      return a.add(e.onCancellationRequested(() => c(!0))), e.isCancellationRequested && c(!0), a.add(r.onDidChange(l => {
        switch (l.status) {
          case Dzt.Started:
            this.activeTextToSpeechSessions++, this.textToSpeechInProgress.set(!0), this._onDidStartTextToSpeechSession.fire();
            break;
          case Dzt.Stopped:
            c(!1);
            break;
          case Dzt.Error:
            this.logService.error(`Speech provider error in text to speech session: ${l.text}`), o = !0;
            break;
        }
      })), r;
    }
    get hasActiveKeywordRecognition() {
      return this.activeKeywordRecognitionSessions > 0;
    }
    async recognizeKeyword(e) {
      const t = new $p(),
        n = new We();
      n.add(e.onCancellationRequested(() => {
        n.dispose(), t.complete(rnr.Canceled);
      }));
      const i = n.add(new We());
      let r;
      const s = () => {
        i.clear();
        const a = new So(e);
        i.add(en(() => a.dispose(!0)));
        const c = r = this.doRecognizeKeyword(a.token).then(l => {
          c === r && t.complete(l);
        }, l => {
          c === r && t.error(l);
        });
      };
      n.add(this.hostService.onDidChangeFocus(a => {
        !a && r ? (i.clear(), r = void 0) : r || s();
      })), this.hostService.hasFocus && s();
      let o;
      try {
        o = await t.p;
      } finally {
        n.dispose();
      }
      return o;
    }
    async doRecognizeKeyword(e) {
      const n = (await this.getProvider()).createKeywordRecognitionSession(e);
      this.activeKeywordRecognitionSessions++, this._onDidStartKeywordRecognition.fire();
      const i = new We(),
        r = () => {
          this.activeKeywordRecognitionSessions = Math.max(0, this.activeKeywordRecognitionSessions - 1), this._onDidEndKeywordRecognition.fire(), i.dispose();
        };
      i.add(e.onCancellationRequested(() => r())), e.isCancellationRequested && r(), i.add(n.onDidChange(s => {
        s.status === rnr.Stopped && r();
      }));
      try {
        return (await It.toPromise(n.onDidChange)).status;
      } finally {
        r();
      }
    }
  };
CCa = re([C(0, Gn), C(1, Tn), C(2, ec), C(3, jh), C(4, qt), C(5, Ua)], CCa), un(Mzt, CCa, 0), I(), Mn(), I(), we(), hi(), Ya(), Ui(), Ir(), Qt(), ut(), nt(), xu(), Xa(), di(), jr(), QS(), Mp();
var brk = vn("IMcpConfigPathsService"),
  TCa = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._environmentService = i;
      const o = e.getWorkspace().configuration,
        a = [{
          id: "usrlocal",
          key: "userLocalValue",
          target: 3,
          label: k(7671, null, t.nameShort),
          scope: 0,
          order: 200,
          uri: s.userSettingsResource,
          section: [eta]
        }, o && {
          id: "workspace",
          key: "workspaceValue",
          target: 5,
          label: _o(o),
          scope: 1,
          order: 100,
          remoteAuthority: i.remoteAuthority,
          uri: o,
          section: ["settings", eta]
        }, ...e.getWorkspace().folders.map(c => this._fromWorkspaceFolder(c))];
      this._paths = Qo("mcpConfigPaths", a.filter(Pl)), r.getEnvironment().then(c => {
        const l = i.remoteAuthority ? n.getHostLabel(ft.vscodeRemote, i.remoteAuthority) : "Remote";
        this._paths.set([...this.paths.get(), {
          id: "usrremote",
          key: "userRemoteValue",
          target: 4,
          label: l,
          scope: 0,
          order: 150,
          uri: c?.settingsPath,
          remoteAuthority: i.remoteAuthority,
          section: [eta]
        }], void 0);
      }), this._register(e.onDidChangeWorkspaceFolders(c => {
        const l = this._paths.get().slice();
        for (const u of c.added) l.push(this._fromWorkspaceFolder(u));
        for (const u of c.removed) {
          const h = l.findIndex(p => p.workspaceFolder === u);
          h !== -1 && l.splice(h, 1);
        }
        this._paths.set(l, void 0);
      }));
    }
    get paths() {
      return this._paths;
    }
    _fromWorkspaceFolder(e) {
      return {
        id: `wf${e.index}`,
        key: "workspaceFolderValue",
        target: 6,
        label: `${e.name}/.vscode/mcp.json`,
        scope: 1,
        remoteAuthority: this._environmentService.remoteAuthority,
        order: 0,
        uri: Ae.joinPath(e.uri, $Xt, "../mcp.json"),
        workspaceFolder: e
      };
    }
  };
TCa = re([C(0, ei), C(1, Ko), C(2, pc), C(3, nr), C(4, Jd), C(5, sg)], TCa), I(), Ct(), t_(), kg(), zC(), we(), Ya(), Ui(), ut(), jc(), nt(), tr(), I(), Jre(), we(), p9e(), d9e(), Vn();
function yrk(e) {
  return (t, n, i) => new ECa(e, t, n, i);
}
var ECa = class extends aYe {
  constructor(e, t, n, i) {
    e.defaultValue && typeof e.defaultValue == "object" && (e.toStorage ??= a => JSON.stringify(a), e.fromStorage ??= a => JSON.parse(a));
    let r = e.defaultValue;
    const s = i.get(e.key, t);
    if (s !== void 0 && e.fromStorage) try {
      r = e.fromStorage(s);
    } catch {
      r = e.defaultValue;
    }
    super(new zO(void 0, `storage/${e.key}`, void 0), r, kV), this._store = new We(), this._didChange = !1;
    const o = i.onDidChangeValue(t, e.key, this._store);
    this._store.add(o(a => {
      a.external && a.key === e.key && !this._didChange && this.set(e.defaultValue, void 0);
    })), this._store.add(i.onWillSaveState(() => {
      if (this._didChange) {
        this._didChange = !1;
        const a = this.get();
        e.toStorage ? i.store(e.key, e.toStorage(a), t, n) : i.store(e.key, String(a), t, n);
      }
    }));
  }
  _setValue(e) {
    super._setValue(e), this._didChange = !0;
  }
  dispose() {
    this._store.dispose();
  }
};
ECa = re([C(3, _n)], ECa), Xa(), Vn(), OC(), tj(), TTt(), $i(), I(), gn(), Fo(), zC(), we(), Ir(), Xn(), Vn();