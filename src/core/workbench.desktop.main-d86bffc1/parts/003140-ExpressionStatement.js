Slt.AllowedTeamIdConfigKey = "cursorAuth.allowedTeamId", Slt.AUTH_DEBUG_OUTPUT_CHANNEL_ID = "cursorAuthDebug", Slt = re([C(0, _n), C(1, nr), C(2, Co), C(3, D1), C(4, zs), C(5, Hoe), C(6, Gn), C(7, jh), C(8, l0), C(9, wt), C(10, YLe), C(11, Ko), C(12, hJo), C(13, Mi), C(14, ql), C(15, ei), C(16, iE), C(17, Gk), C(18, qt), C(19, m1), C(20, Vk), C(21, yp), C(22, pi), C(23, Mxt), C(24, ec), C(25, A1), C(26, S8m)], Slt), un(Xs, Slt, 1, 1);
var tjk = class extends vt {
  constructor() {
    super({
      id: "cursorAuth.triggerTokenRefresh",
      title: {
        value: "Trigger Token Refresh",
        original: "Trigger Token Refresh"
      },
      f1: !0
    });
  }
  run(e, t = !0) {
    e.get(Xs).refreshAccessToken(t);
  }
};
Ye(tjk);
var njk = class extends vt {
  constructor() {
    super({
      id: "cursorAuth.toggleAuthDebug",
      title: {
        value: "Developer: Toggle Auth Debugging",
        original: "Developer: Toggle Auth Debugging"
      },
      f1: !0
    });
  }
  async run(e) {
    const t = e.get(Xs),
      n = e.get(Vk);
    t.toggleAuthDebug(), await n.showChannel(t.getAuthDebugOutputChannelId());
  }
};
Ye(njk), pr(), ut(), _h();
var ijk = yn.as(gu.Configuration);
ijk.registerConfiguration({
  id: "cursorAuth",
  order: 20,
  title: k(12341, null),
  type: "object",
  properties: {
    "cursorAuth.allowedTeamId": {
      type: "string",
      default: "",
      description: k(12342, null),
      policy: {
        name: "AllowedTeamId",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.signInEnforcement": {
      type: "boolean",
      default: !1,
      description: k(12343, null),
      policy: {
        name: "SignInEnforcement",
        minimumVersion: "1.99",
        defaultValue: !1
      }
    },
    "cursorAuth.allowedOrganizationIds": {
      type: "string",
      default: "",
      description: k(12344, null),
      policy: {
        name: "AllowedOrganizationIds",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.allowedTeamIds": {
      type: "string",
      default: "",
      description: k(12345, null),
      policy: {
        name: "AllowedTeamIds",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.allowedLoginEmails": {
      type: "string",
      default: "",
      description: k(12346, null),
      policy: {
        name: "AllowedLoginEmails",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.allowedLoginDomains": {
      type: "string",
      default: "",
      description: k(12347, null),
      policy: {
        name: "AllowedLoginDomains",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.xaiIdentity.enabled": {
      type: "boolean",
      default: !1,
      description: k(12348, null),
      policy: {
        name: "XaiIdentityEnabled",
        minimumVersion: "1.99",
        defaultValue: !1
      }
    }
  }
}), I(), pr(), W0(), Nc(), wm(), I(), L_(), nt(), Vn(), us(), AEt(), Nc(), Bx(), Gc(), $i(), Qt(), jl(), Gl(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), we(), Ui(), Ar(), Qt(), lo(), _0(), b_(), SH(), MN(), zCe(), h8n();
var rjk = Et("<div>No changes found"),
  T8m = Et("<div>"),
  sjk = Et("<div> - "),
  ojk = Et("<div><div><div><span></span><div></div><div>"),
  ajk = Et("<div class=cursor-ai-contains-simple-code-block>"),
  cjk = class extends Ee {
    constructor(e, t) {
      super(), this._element = e, this.instantiationService = t, this._uris = [], this._register(hjk(this._element, this, this.instantiationService));
    }
    layout() {}
    getURIs() {
      return this._uris;
    }
    setURIs(e) {
      this._uris = e;
    }
    getActiveControl() {}
    getEditorType() {
      return DYe.InlineMultiDiffEditor;
    }
    getPosition() {
      return null;
    }
    getSelection() {
      return null;
    }
  },
  M2a = To([]),
  ljk = To(e => e(M2a).filter(t => t.metadata?.source === Lte).sort((t, n) => (t.metadata?.createdAt ?? 0) - (n.metadata?.createdAt ?? 0))),
  D2a = To([]),
  P2a = To(new Map()),
  L2a = To([]);
function ujk() {
  const e = xr();
  let t;
  const n = Ug();
  n.set(M2a, []), n.set(D2a, []), n.set(P2a, new Map()), n.set(L2a, []);
  const i = p => n.set(M2a, p);
  il(() => {
    i([...e.diffChangeSourceRegistry.getDescriptors()]);
    const p = e.diffChangeSourceRegistry.onDidChange(() => {
      i([...e.diffChangeSourceRegistry.getDescriptors()]);
    });
    Rn(() => p.dispose());
  });
  const r = $a(n, ljk),
    s = $a(n, D2a),
    o = p => n.set(D2a, p),
    a = $a(n, P2a),
    c = p => n.set(P2a, p),
    l = $a(n, L2a),
    u = p => n.set(L2a, p),
    h = p => `${p.uri.toString()}-${p.changes[0].addedRange.startLineNumber}`;
  return sn(() => {
    const p = new Map();
    for (const g of r()) {
      const f = [],
        v = [...g.changes].sort((E, x) => E.addedRange.startLineNumber - x.addedRange.startLineNumber),
        b = 15;
      let y = [],
        w;
      for (let E = 0; E < v.length; E++) {
        const x = v[E],
          A = y.at(-1);
        Sl.isEqual(w, g.uri) && A !== void 0 && A.addedRange.endLineNumberExclusive + b >= x.addedRange.startLineNumber ? y.push(x) : (y.length > 0 && f.push(y), y = [x], w = g.uri);
      }
      w !== void 0 && y.length > 0 && f.push(y);
      for (const E of f) {
        const x = {
          inlineDiffId: g.id,
          uri: g.uri,
          changes: E,
          startLineNumber: (E.at(0)?.addedRange.startLineNumber ?? 1) + g.currentRange.startLineNumber,
          endLineNumberExclusive: (E.at(-1)?.addedRange.endLineNumberExclusive ?? 1) + g.currentRange.startLineNumber
        };
        p.set(h(x), x);
      }
    }
    c(p), u(Array.from(p.keys()));
  }), _e(V8, {
    scrollingDirection: "vertical",
    style: {
      width: "100%",
      height: "100%"
    },
    ref(p) {
      var g = t;
      typeof g == "function" ? g(p) : t = p;
    },
    get children() {
      return _e(Nm, {
        get each() {
          return l();
        },
        get fallback() {
          return rjk();
        },
        children: p => _e(Dt, {
          get when() {
            return a().has(p);
          },
          get children() {
            var g = ojk(),
              f = g.firstChild,
              v = f.firstChild,
              b = v.firstChild,
              y = b.nextSibling,
              w = y.nextSibling;
            return f.addEventListener("click", () => {
              o(E => E.includes(p) ? E.filter(x => x !== p) : [...E, p]);
            }), f.style.setProperty("display", "flex"), f.style.setProperty("margin-bottom", "4px"), f.style.setProperty("cursor", "pointer"), f.style.setProperty("flex-direction", "row"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "space-between"), f.style.setProperty("background-color", "var(--vscode-peekViewTitle-background)"), f.style.setProperty("height", "40px"), f.style.setProperty("font-size", "1.2em"), f.style.setProperty("border", "1px solid var(--border-color)"), v.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), v.style.setProperty("display", "flex"), b.style.setProperty("margin-left", "10px"), y.style.setProperty("cursor", "pointer"), y.style.setProperty("margin-left", "5px"), Fe(y, () => _o(a().get(p)?.uri ?? Ae.file(""))), w.style.setProperty("opacity", "0.5"), w.style.setProperty("margin-left", "5px"), w.style.setProperty("flex-shrink", "1"), w.style.setProperty("min-width", "0"), w.style.setProperty("font-size", "0.8em"), w.style.setProperty("display", "flex"), Fe(w, _e(V8, {
              scrollingDirection: "horizontal",
              style: {
                width: "100%",
                "white-space": "nowrap"
              },
              get children() {
                return e.workspaceContextService.asRelativePath(a().get(p)?.uri ?? Ae.file(""));
              }
            })), Fe(f, _e(Dt, {
              get when() {
                return s().includes(p);
              },
              get children() {
                return [(() => {
                  var E = T8m();
                  return E.style.setProperty("flex-grow", "1"), E;
                })(), (() => {
                  var E = sjk(),
                    x = E.firstChild;
                  return E.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), E.style.setProperty("display", "flex"), E.style.setProperty("font-size", "0.8em"), E.style.setProperty("margin-right", "5px"), Fe(E, () => a().get(p)?.startLineNumber ?? 1, x), Fe(E, () => (a().get(p)?.endLineNumberExclusive ?? 1) - 1, null), E;
                })()];
              }
            }), null), Fe(g, _e(Dt, {
              get when() {
                return Wr(() => !s().includes(p))() && a().has(p);
              },
              get children() {
                return _e(djk, {
                  get changes() {
                    return a().get(p);
                  }
                });
              }
            }), null), Dn(() => Ki(b, s().includes(p) ? Ft.asClassName(Oe.chevronRight) : Ft.asClassName(Oe.chevronDown))), g;
          }
        })
      });
    }
  });
}
var N2a = To(1),
  O2a = To(1),
  F2a = To(1),
  bon = To([]),
  djk = e => {
    const t = xr(),
      n = YYe(() => (() => {
        var x = T8m();
        return x.style.setProperty("width", "100%"), x.style.setProperty("height", "100%"), x.style.setProperty("box-sizing", "border-box"), x;
      })())(),
      i = Kpe.getEditorOptions(t.configurationService);
    i.lineNumbers = "on", i.lineDecorationsWidth = 10, i.glyphMargin = !0, i.scrollbar && (i.scrollbar.vertical = "hidden", i.scrollbar.horizontal = "auto", i.scrollbar.handleMouseWheel = !0, i.scrollbar.alwaysConsumeMouseWheel = !1, i.scrollbar.horizontalScrollbarSize = 10, i.scrollbar.ignoreVerticalScrolling = !0);
    const r = t.instantiationService.createInstance(Kpe, n, i, {}),
      s = t.instantiationService.createInstance(z2, r);
    s.setShowPartialAcceptRejectWidgets(!1);
    const o = Ug();
    o.set(N2a, 1), o.set(O2a, 1), o.set(F2a, 1), o.set(bon, []);
    const a = $a(o, N2a),
      c = x => o.set(N2a, x),
      l = $a(o, O2a),
      u = x => o.set(O2a, x),
      h = $a(o, F2a),
      p = x => o.set(F2a, x);
    let g = r.getLayoutInfo().width;
    const f = r.onDidLayoutChange(x => {
      x.width !== g && (p(v(a(), l())), g = x.width);
    });
    sn(() => {
      p(v(a(), l()));
    });
    const v = (x, A) => e.changes === void 0 ? 0 : A - x + s.getRemovedNumLinesInRange(e.changes.inlineDiffId, {
      startLineNumber: x,
      startColumn: 1,
      endLineNumber: A,
      endColumn: 1
    });
    let b = !1;
    const y = () => {
      for (const A of o.get(bon)) clearTimeout(A);
      const x = [];
      for (let A = 0; A < 10; A++) {
        const M = setTimeout(() => {
          o.set(bon, o.get(bon).filter(D => D !== M)), p(v(a(), l()));
        }, A * 100);
        x.push(M);
      }
      o.set(bon, x);
    };
    let w;
    il(async () => {
      w && w.dispose();
      const x = e.changes,
        A = await t.textModelService.createModelReference(x.uri);
      if (b) {
        A.dispose();
        return;
      }
      if (w = A, !(x === void 0 || x.uri === void 0)) try {
        r.setModel(A.object.textEditorModel);
        const M = Math.max((x.startLineNumber ?? 1) - 5, 1),
          D = Math.min((x.endLineNumberExclusive ?? 1) + 5, r.getModel()?.getLineCount() ?? 1);
        c(M), u(D), r.revealLine(M, KT.Immediate), r.revealLine(D, KT.Immediate), r.revealLine(M, KT.Immediate), y();
      } catch (M) {
        console.error(M);
      } finally {}
    }), sn(() => {
      const x = Math.max((e.changes.startLineNumber ?? 1) - 5, 1),
        A = Math.min((e.changes.endLineNumberExclusive ?? 1) + 5, r.getModel()?.getLineCount() ?? 1);
      c(x), u(A), r.revealLine(x, KT.Immediate), r.revealLine(A, KT.Immediate), r.revealLine(x, KT.Immediate), y();
    });
    const E = async (x, A) => {
      t.openerService && t.openerService.open(q3(Ae.from(x), {
        startLineNumber: A,
        startColumn: 1,
        endLineNumber: A,
        endColumn: 1
      }));
    };
    return r.onMouseDown(x => {
      x.event.preventDefault(), x.event.stopPropagation(), E(e.changes.uri, a());
    }), r.onMouseWheel(() => {}), Rn(() => {
      b = !0;
      for (const x of o.get(bon)) clearTimeout(x);
      n.remove(), r?.dispose(), w?.dispose(), s.dispose(), f.dispose();
    }), (() => {
      var x = ajk();
      return Fe(x, n), Dn(A => (A = `${(h() + 2) * 18}px`) != null ? x.style.setProperty("height", A) : x.style.removeProperty("height")), x;
    })();
  };
function hjk(e, t, n) {
  return IS(() => _e(ujk, {}), e, n);
}
var yon = class extends T2e {
  constructor(e, t, n, i, r, s, o) {
    super(yon.ID, e, "inlineMultiDiffEditor", t, i, o, n, r, s), this._inlineMultiDiffEditorWidget = void 0;
  }
  createEditor(e) {
    this._inlineMultiDiffEditorWidget = this._register(new cjk(e, this.instantiationService));
  }
  async setInput(e, t, n, i) {
    await super.setInput(e, t, n, i);
    const r = [...e.uris];
    this._inlineMultiDiffEditorWidget?.setURIs(r);
  }
  async clearInput() {
    await super.clearInput(), this._inlineMultiDiffEditorWidget?.setURIs([]);
  }
  layout(e) {
    this._inlineMultiDiffEditorWidget?.layout();
  }
  getControl() {
    return this._inlineMultiDiffEditorWidget?.getActiveControl();
  }
  computeEditorViewState(e) {
    return {
      scrollState: {
        top: 0,
        left: 0
      }
    };
  }
  tracksEditorViewState(e) {
    return e instanceof klt;
  }
  toEditorViewStateResource(e) {
    return e.resource;
  }
};
yon.ID = "inlineMultiDiffEditor", yon = re([C(1, wt), C(2, Gr), C(3, _n), C(4, hn), C(5, ys), C(6, Fv)], yon);
var klt = class extends p0 {
  constructor(e, t, n, i, r, s, o) {
    super(), this.label = e, this.uris = t, this._textModelService = i, this._textResourceConfigurationService = r, this._instantiationService = s, this._modelService = o, this.id = n || new Date().getMilliseconds().toString() + Math.random().toString();
  }
  get resource() {
    return Ae.parse(`inline-multi-diff-editor:${this.id}`);
  }
  get capabilities() {
    return 2;
  }
  get typeId() {
    return klt.ID;
  }
  getName() {
    return this.label ?? "Multi File Edits";
  }
  get editorId() {
    return yS.id;
  }
  setLanguageId(e, t) {}
};
klt.ID = "workbench.input.inlineMultiDiffEditor", klt = re([C(3, wc), C(4, Fv), C(5, wt), C(6, yc)], klt), qx(), nt(), we(), ms(), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(yon, yon.ID, "Multi File Edits"), [new uc(klt)]);
var B2a = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.registerEditor("*", {
      id: yS.id,
      label: yS.displayName,
      detail: yS.providerDisplayName,
      priority: _b.builtin
    }, {}, {
      createInlineMultiDiffEditorInput: n => ({
        editor: t.createInstance(klt, n.label, n.resources, void 0)
      })
    }));
  }
};
B2a = re([C(0, Vx), C(1, wt)], B2a);
var pjk = class {
  canSerialize(e) {
    return !1;
  }
  serialize(e) {}
  deserialize(e, t) {}
};
yn.as(Mu.Workbench).registerWorkbenchContribution(B2a, 3), yn.as(Bh.EditorFactory).registerEditorSerializer(klt.ID, pjk), I(), we(), Dv(), ut(), pr(), ms(), $i(), M1(), E2e(), gn(), El(), ao(), ni(), tr(), dn(), Hr(), wd(), hi(), Sn();
var U2a = "editor.detectLanguage",
  iei = class {
    constructor(e, t, n, i, r, s) {
      this._languageDetectionService = e, this._statusBarService = t, this._configurationService = n, this._editorService = i, this._languageService = r, this._keybindingService = s, this._disposables = new We(), this._delayer = new qO(1e3), this._renderDisposables = new We(), i.onDidActiveEditorChange(() => this._update(!0), this, this._disposables), this._update(!1);
    }
    dispose() {
      this._disposables.dispose(), this._delayer.dispose(), this._combinedEntry?.dispose(), this._renderDisposables.dispose();
    }
    _update(e) {
      e && (this._combinedEntry?.dispose(), this._combinedEntry = void 0), this._delayer.trigger(() => this._doUpdate());
    }
    async _doUpdate() {
      const e = iF(this._editorService.activeTextEditorControl);
      this._renderDisposables.clear(), e?.onDidChangeModelLanguage(() => this._update(!0), this, this._renderDisposables), e?.onDidChangeModelContent(() => this._update(!1), this, this._renderDisposables);
      const t = e?.getModel(),
        n = t?.uri,
        i = t?.getLanguageId(),
        r = this._configurationService.getValue("workbench.editor.languageDetectionHints");
      if (!(typeof r == "object" && r?.untitledEditors) || n?.scheme !== ft.untitled || !i || !n) this._combinedEntry?.dispose(), this._combinedEntry = void 0;else {
        const a = await this._languageDetectionService.detectLanguage(n),
          c = {
            jsonc: "json"
          },
          l = t.getLanguageId();
        if (a && a !== l && c[l] !== a) {
          const u = this._languageService.getLanguageName(a) || a;
          let h = k(7449, null, u);
          const g = this._keybindingService.lookupKeybinding(U2a)?.getLabel();
          g && (h += ` (${g})`);
          const f = {
            name: k(7450, null),
            ariaLabel: k(7451, null, a),
            tooltip: h,
            command: U2a,
            text: "$(lightbulb-autofix)"
          };
          this._combinedEntry ? this._combinedEntry.update(f) : this._combinedEntry = this._statusBarService.addEntry(f, iei._id, 1, {
            location: {
              id: "status.editor.mode",
              priority: 100.1
            },
            alignment: 1,
            compact: !0
          });
        } else this._combinedEntry?.dispose(), this._combinedEntry = void 0;
      }
    }
  };
iei._id = "status.languageDetectionStatus", iei = re([C(0, Ape), C(1, CS), C(2, qt), C(3, hn), C(4, gc), C(5, Yr)], iei), yn.as(Mu.Workbench).registerWorkbenchContribution(iei, 3, {
  disableInGlass: !0
}), Ye(class extends vt {
  constructor() {
    super({
      id: U2a,
      title: De(7453, "Detect Language from Content"),
      f1: !0,
      precondition: he.and(Zx.toNegated(), mn.editorTextFocus),
      keybinding: {
        primary: ve.KeyD | Me.Alt | Me.Shift,
        weight: 200
      }
    });
  }
  async run(e) {
    const t = e.get(hn),
      n = e.get(Ape),
      i = iF(t.activeTextEditorControl),
      r = e.get(pi),
      s = i?.getModel()?.uri;
    if (s) {
      const o = await n.detectLanguage(s);
      o ? i.getModel()?.setLanguage(o, Eur) : r.warn(k(7452, null));
    }
  }
}), I(), ms(), ni(), I(), Jt(), NE(), we(), Zp(), Dv(), ut(), Ar(), $i(), M1(), lo(), kg(), tg(), zo(), Si(), Vn(), br(), Qt(), ni(), Uu(), Gc(), yu(), Ct(), Ls();
var E8m = class {
    constructor(e, t) {
      this.combined = e, this.dedicated = t;
    }
    isEqual(e) {
      return nh(this.combined, e.combined) && nh(this.dedicated, e.dedicated);
    }
  },
  $2a = class {
    constructor(e, t) {
      this._storageService = e, this._key = t;
    }
    get value() {
      return this._storageService.getNumber(this._key, 0, 0);
    }
    increment() {
      const e = this.value + 1;
      return this._storageService.store(this._key, e, 0, 1), e;
    }
  };
$2a = re([C(0, _n)], $2a);
var rei = class extends Ee {
  constructor(e) {
    super(), this.editorGroupService = e;
    for (const t of e.parts) this.createLanguageStatus(t);
    this._register(e.onDidCreateAuxiliaryEditorPart(t => this.createLanguageStatus(t)));
  }
  createLanguageStatus(e) {
    const t = new We();
    It.once(e.onWillDispose)(() => t.dispose());
    const n = this.editorGroupService.getScopedInstantiationService(e);
    t.add(n.createInstance(gie));
  }
};
rei.Id = "status.languageStatus", rei = re([C(0, ys)], rei);
var gie = class {
  constructor(e, t, n, i, r, s) {
    this._languageStatusService = e, this._statusBarService = t, this._editorService = n, this._hoverService = i, this._openerService = r, this._storageService = s, this._disposables = new We(), this._dedicated = new Set(), this._dedicatedEntries = new Map(), this._renderDisposables = new We(), this._combinedEntryTooltip = document.createElement("div"), s.onDidChangeValue(0, gie._keyDedicatedItems, this._disposables)(this._handleStorageChange, this, this._disposables), this._restoreState(), this._interactionCounter = new $2a(s, "languageStatus.interactCount"), e.onDidChange(this._update, this, this._disposables), n.onDidActiveEditorChange(this._update, this, this._disposables), this._update(), t.onDidChangeEntryVisibility(o => {
      !o.visible && this._dedicated.has(o.id) && (this._dedicated.delete(o.id), this._update(), this._storeState());
    }, void 0, this._disposables);
  }
  dispose() {
    this._disposables.dispose(), this._combinedEntry?.dispose(), Oo(this._dedicatedEntries.values()), this._renderDisposables.dispose();
  }
  _handleStorageChange() {
    this._restoreState(), this._update();
  }
  _restoreState() {
    const e = this._storageService.get(gie._keyDedicatedItems, 0, "[]");
    try {
      const t = JSON.parse(e);
      this._dedicated = new Set(t);
    } catch {
      this._dedicated.clear();
    }
  }
  _storeState() {
    if (this._dedicated.size === 0) this._storageService.remove(gie._keyDedicatedItems, 0);else {
      const e = JSON.stringify(Array.from(this._dedicated.keys()));
      this._storageService.store(gie._keyDedicatedItems, e, 0, 0);
    }
  }
  _createViewModel(e) {
    if (!e?.hasModel()) return new E8m([], []);
    const t = this._languageStatusService.getLanguageStatus(e.getModel()),
      n = [],
      i = [];
    for (const r of t) this._dedicated.has(r.id) && i.push(r), n.push(r);
    return new E8m(n, i);
  }
  _update() {
    const e = iF(this._editorService.activeTextEditorControl),
      t = this._createViewModel(e);
    if (this._model?.isEqual(t)) return;
    if (this._renderDisposables.clear(), this._model = t, e?.onDidChangeModelLanguage(this._update, this, this._renderDisposables), t.combined.length === 0) this._combinedEntry?.dispose(), this._combinedEntry = void 0;else {
      const [i] = t.combined,
        r = i.severity >= Ws.Warning,
        s = gie._severityToComboCodicon(i.severity);
      let o = !1;
      const a = [];
      for (const g of t.combined) {
        const f = t.dedicated.includes(g);
        this._renderStatus(this._combinedEntryTooltip, g, r, f, this._renderDisposables), a.push(gie._accessibilityInformation(g).label), o = o || !f && g.busy;
      }
      const c = {
        name: k(7454, null),
        ariaLabel: k(7455, null, a.join(", next: ")),
        tooltip: this._combinedEntryTooltip,
        command: tzt,
        text: o ? "$(loading~spin)" : s
      };
      this._combinedEntry ? this._combinedEntry.update(c) : this._combinedEntry = this._statusBarService.addEntry(c, gie._id, 1, {
        location: {
          id: "status.editor.mode",
          priority: 100.1
        },
        alignment: 0,
        compact: !0
      });
      const l = this._interactionCounter.value >= 3,
        u = Ii(e?.getContainerDomNode()),
        h = u.document.querySelector(".monaco-workbench .statusbar DIV#status\\.languageStatus A>SPAN.codicon"),
        p = u.document.querySelector(".monaco-workbench .statusbar DIV#status\\.languageStatus");
      if (cu(h) && p) {
        const g = "wiggle",
          f = "flash";
        o ? (h.classList.remove(g), p.classList.remove(f)) : (h.classList.toggle(g, r || !l), this._renderDisposables.add(Yt(h, "animationend", v => h.classList.remove(g))), p.classList.toggle(f, r), this._renderDisposables.add(Yt(p, "animationend", v => p.classList.remove(f))));
      }
      if (!l) {
        const g = u.document.querySelector(".monaco-workbench .context-view");
        if (cu(g)) {
          const f = new We();
          f.add(EU.observe(g, f, {
            childList: !0,
            subtree: !0
          })(() => {
            u.document.contains(this._combinedEntryTooltip) && (this._interactionCounter.increment(), f.dispose());
          })), this._renderDisposables.add(f);
        }
      }
    }
    const n = new Map();
    for (const i of t.dedicated) {
      const r = gie._asStatusbarEntry(i);
      let s = this._dedicatedEntries.get(i.id);
      s ? (s.update(r), this._dedicatedEntries.delete(i.id)) : s = this._statusBarService.addEntry(r, i.id, 1, {
        location: {
          id: "status.editor.mode",
          priority: 100.1
        },
        alignment: 1
      }), n.set(i.id, s);
    }
    Oo(this._dedicatedEntries.values()), this._dedicatedEntries = n;
  }
  _renderStatus(e, t, n, i, r) {
    const s = document.createElement("div");
    s.classList.add("hover-language-status"), e.appendChild(s), r.add(en(() => s.remove()));
    const o = document.createElement("div");
    o.classList.add("severity", `sev${t.severity}`), o.classList.toggle("show", n);
    const a = gie._severityToSingleCodicon(t.severity);
    Ze(o, ...bS(a)), s.appendChild(o);
    const c = document.createElement("div");
    c.classList.add("element"), s.appendChild(c);
    const l = document.createElement("div");
    l.classList.add("left"), c.appendChild(l);
    const u = document.createElement("span");
    u.classList.add("label");
    const h = typeof t.label == "string" ? t.label : t.label.value;
    Ze(u, ...bS(I8m(h, t.busy))), l.appendChild(u);
    const p = document.createElement("span");
    p.classList.add("detail"), this._renderTextPlus(p, t.detail, r), l.appendChild(p);
    const g = document.createElement("div");
    g.classList.add("right"), c.appendChild(g);
    const {
      command: f
    } = t;
    f && r.add(new Bae(g, {
      label: f.title,
      title: f.tooltip,
      href: Ae.from({
        scheme: "command",
        path: f.id,
        query: f.arguments && JSON.stringify(f.arguments)
      }).toString()
    }, {
      hoverDelegate: Y5t
    }, this._hoverService, this._openerService));
    const v = new pm(g, {
        hoverDelegate: Y5t
      }),
      b = k(i ? 7456 : 7457, null);
    v.setAriaLabel(b), r.add(v);
    let y;
    return i ? y = new dr("unpin", b, Ft.asClassName(Oe.pinned), !0, () => {
      this._dedicated.delete(t.id), this._statusBarService.updateEntryVisibility(t.id, !1), this._update(), this._storeState();
    }) : y = new dr("pin", b, Ft.asClassName(Oe.pin), !0, () => {
      this._dedicated.add(t.id), this._statusBarService.updateEntryVisibility(t.id, !0), this._update(), this._storeState();
    }), v.push(y, {
      icon: !0,
      label: !1
    }), r.add(y), s;
  }
  static _severityToComboCodicon(e) {
    switch (e) {
      case Ws.Error:
        return "$(bracket-error)";
      case Ws.Warning:
        return "$(bracket-dot)";
      default:
        return "$(bracket)";
    }
  }
  static _severityToSingleCodicon(e) {
    switch (e) {
      case Ws.Error:
        return "$(error)";
      case Ws.Warning:
        return "$(info)";
      default:
        return "$(check)";
    }
  }
  _renderTextPlus(e, t, n) {
    for (const i of DIe(t).nodes) if (typeof i == "string") {
      const r = bS(i);
      Ze(e, ...r);
    } else n.add(new Bae(e, i, void 0, this._hoverService, this._openerService));
  }
  static _accessibilityInformation(e) {
    if (e.accessibilityInfo) return e.accessibilityInfo;
    const t = typeof e.label == "string" ? e.label : e.label.value;
    return e.detail ? {
      label: k(7458, null, t, e.detail)
    } : {
      label: k(7459, null, t)
    };
  }
  static _asStatusbarEntry(e) {
    let t;
    e.severity === Ws.Warning ? t = "warning" : e.severity === Ws.Error && (t = "error");
    const n = typeof e.label == "string" ? e.label : e.label.shortValue;
    return {
      name: k(7460, null, e.name),
      text: I8m(n, e.busy),
      ariaLabel: gie._accessibilityInformation(e).label,
      role: e.accessibilityInfo?.role,
      tooltip: e.command?.tooltip || new Lc(e.detail, {
        isTrusted: !0,
        supportThemeIcons: !0
      }),
      kind: t,
      command: e.command
    };
  }
};
gie._id = "status.languageStatus", gie._keyDedicatedItems = "languageStatus.dedicated", gie = re([C(0, gJt), C(1, CS), C(2, hn), C(3, _a), C(4, zs), C(5, _n)], gie);
var mjk = class extends vt {
  constructor() {
    super({
      id: "editor.inlayHints.Reset",
      title: De(7461, "Reset Language Status Interaction Counter"),
      category: Kn.View,
      f1: !0
    });
  }
  run(e) {
    e.get(_n).remove("languageStatus.interactCount", 0);
  }
};
function I8m(e, t) {
  return H4g([e !== "" && e, t && "$(loading~spin)"], "\xA0\xA0");
}
ls(rei.Id, rei, ds.AfterRestored), Ye(mjk), I(), we(), ut(), ni(), wi(), Sn(), dn(), wm(), pr(), Vn(), ms(), I(), Zp(), ut(), ni(), jc(), vpe();
var gjk = class extends vt {
  constructor() {
    super({
      id: "_signOutOfAccount",
      title: k(4824, null),
      f1: !1
    });
  }
  async run(e, {
    providerId: t,
    accountLabel: n
  }) {
    const i = e.get(Cz),
      r = e.get(Eot),
      s = e.get(kJt),
      o = e.get(Mc);
    if (!t || !n) throw new Error("Invalid arguments. Expected: { providerId: string; accountLabel: string }");
    const c = (await i.getSessions(t)).filter(h => h.account.label === n),
      l = r.readAccountUsages(t, n),
      {
        confirmed: u
      } = await o.confirm({
        type: Ws.Info,
        message: l.length ? k(4825, null, n, l.map(h => h.extensionName).join(`
`)) : k(4826, null, n),
        primaryButton: k(4827, null)
      });
    if (u) {
      const h = c.map(p => i.removeSession(t, p.id));
      await Promise.all(h), r.removeAccountUsage(t, n), s.removeAllowedExtensions(t, n);
    }
  }
};
vpe(), $Z(), I(), Si(), C6(), we(), Ar(), ut(), ni(), wi(), jc(), nt(), Xa(), tc(), vpe(), mc();
var fjk = class extends vt {
    constructor() {
      super({
        id: "_manageTrustedExtensionsForAccount",
        title: De(4822, "Manage Trusted Extensions For Account"),
        category: De(4823, "Accounts"),
        f1: !0
      });
    }
    run(e, t) {
      return e.get(wt).createInstance(H2a).run(t);
    }
  },
  H2a = class {
    constructor(e, t, n, i, r, s, o, a) {
      this._productService = e, this._extensionService = t, this._dialogService = n, this._quickInputService = i, this._authenticationService = r, this._authenticationUsageService = s, this._authenticationAccessService = o, this._commandService = a;
    }
    async run(e) {
      const {
        providerId: t,
        accountLabel: n
      } = await this._resolveProviderAndAccountLabel(e?.providerId, e?.accountLabel);
      if (!t || !n) return;
      const i = await this._getItems(t, n);
      if (!i.length) return;
      const r = new We(),
        s = this._createQuickPick(r, t, n);
      s.items = i, s.selectedItems = i.filter(o => o.type !== "separator" && !!o.picked), s.show();
    }
    async _resolveProviderAndAccountLabel(e, t) {
      if (!e || !t) {
        const n = new Array();
        for (const r of this._authenticationService.getProviderIds()) {
          const s = this._authenticationService.getProvider(r).label,
            o = await this._authenticationService.getSessions(r),
            a = new Set();
          for (const c of o) a.has(c.account.label) || (a.add(c.account.label), n.push({
            providerId: r,
            providerLabel: s,
            accountLabel: c.account.label
          }));
        }
        const i = await this._quickInputService.pick(n.map(r => ({
          providerId: r.providerId,
          label: r.accountLabel,
          description: r.providerLabel
        })), {
          placeHolder: k(4812, null),
          matchOnDescription: !0
        });
        if (i) e = i.providerId, t = i.label;else return {
          providerId: void 0,
          accountLabel: void 0
        };
      }
      return {
        providerId: e,
        accountLabel: t
      };
    }
    async _getItems(e, t) {
      let n = this._authenticationAccessService.readAllowedExtensions(e, t);
      n = (await Promise.all(n.map(h => this._extensionService.getExtension(h.id)))).map((h, p) => h ? n[p] : void 0).filter(h => !!h);
      const r = this._productService.trustedExtensionAuthAccess,
        s = Array.isArray(r) ? r : typeof r == "object" ? r[e] ?? [] : [];
      for (const h of s) {
        const p = n.find(g => g.id === h);
        if (p) p.allowed = !0, p.trusted = !0;else {
          const g = await this._extensionService.getExtension(h);
          g && n.push({
            id: h,
            name: g.displayName || g.name,
            allowed: !0,
            trusted: !0
          });
        }
      }
      if (!n.length) return this._dialogService.info(k(4813, null)), [];
      const o = this._authenticationUsageService.readAccountUsages(e, t),
        a = [],
        c = [];
      for (const h of n) {
        const p = o.find(g => h.id === g.extensionId);
        h.lastUsed = p?.lastUsed, h.trusted ? a.push(h) : c.push(h);
      }
      const l = (h, p) => (p.lastUsed || 0) - (h.lastUsed || 0);
      return [...c.sort(l).map(this._toQuickPickItem), {
        type: "separator",
        label: k(4814, null)
      }, ...a.sort(l).map(this._toQuickPickItem)];
    }
    _toQuickPickItem(e) {
      const t = e.lastUsed,
        n = t ? k(4815, null, E5(t, !0)) : k(4816, null);
      let i, r;
      return e.trusted && (i = k(4817, null), r = !0), {
        label: e.name,
        extension: e,
        description: n,
        tooltip: i,
        disabled: r,
        buttons: [{
          tooltip: k(4818, null),
          iconClass: Ft.asClassName(Oe.settingsGear)
        }],
        picked: e.allowed === void 0 || e.allowed
      };
    }
    _createQuickPick(e, t, n) {
      const i = e.add(this._quickInputService.createQuickPick({
        useSeparators: !0
      }));
      return i.canSelectMany = !0, i.customButton = !0, i.customLabel = k(4819, null), i.title = k(4820, null), i.placeholder = k(4821, null), e.add(i.onDidAccept(() => {
        const r = i.items.filter(o => o.type !== "separator").map(o => o.extension),
          s = new Set(i.selectedItems.map(o => o.extension));
        r.forEach(o => {
          o.allowed = s.has(o);
        }), this._authenticationAccessService.updateAllowedExtensions(t, n, r), i.hide();
      })), e.add(i.onDidHide(() => {
        e.dispose();
      })), e.add(i.onDidCustom(() => {
        i.hide();
      })), e.add(i.onDidTriggerItemButton(r => this._commandService.executeCommand("_manageAccountPreferencesForExtension", r.item.extension.id, t))), i;
    }
  };
H2a = re([C(0, Ko), C(1, Ua), C(2, Mc), C(3, Vs), C(4, Cz), C(5, Eot), C(6, kJt), C(7, Wn)], H2a), I(), Ct(), we(), ut(), ni(), jc(), V_(), nt(), Xn(), tc(), vpe(), mc();