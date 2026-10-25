bNt.AllowedTeamIdConfigKey = "cursorAuth.allowedTeamId", bNt.AUTH_DEBUG_OUTPUT_CHANNEL_ID = "cursorAuthDebug", bNt = Ae([F(0, yi), F(1, cs), F(2, ia), F(3, Fv), F(4, oc), F(5, Tbe), F(6, Ni), F(7, Ov), F(8, $D), F(9, _n), F(10, jqe), F(11, _c), F(12, x8c), F(13, Vr), F(14, yd), F(15, kr), F(16, RA), F(17, ob), F(18, fi), F(19, Y_), F(20, KT), F(21, Mh), F(22, $r), F(23, S3t), F(24, Ec), F(25, zT), F(26, W4b)], bNt), Cn(ts, bNt, 1, 1);
var VDI = class extends ln {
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
  run(t, e = !0) {
    t.get(ts).refreshAccessToken(e);
  }
};
Ht(VDI);
var KDI = class extends ln {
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
  async run(t) {
    const e = t.get(ts),
      n = t.get(KT);
    e.toggleAuthDebug(), await n.showChannel(e.getAuthDebugOutputChannelId());
  }
};
Ht(KDI), To(), Lt(), Jf();
var YDI = Ui.as(_p.Configuration);
YDI.registerConfiguration({
  id: "cursorAuth",
  order: 20,
  title: D(12341, null),
  type: "object",
  properties: {
    "cursorAuth.allowedTeamId": {
      type: "string",
      default: "",
      description: D(12342, null),
      policy: {
        name: "AllowedTeamId",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.signInEnforcement": {
      type: "boolean",
      default: !1,
      description: D(12343, null),
      policy: {
        name: "SignInEnforcement",
        minimumVersion: "1.99",
        defaultValue: !1
      }
    },
    "cursorAuth.allowedOrganizationIds": {
      type: "string",
      default: "",
      description: D(12344, null),
      policy: {
        name: "AllowedOrganizationIds",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.allowedTeamIds": {
      type: "string",
      default: "",
      description: D(12345, null),
      policy: {
        name: "AllowedTeamIds",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.allowedLoginEmails": {
      type: "string",
      default: "",
      description: D(12346, null),
      policy: {
        name: "AllowedLoginEmails",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.allowedLoginDomains": {
      type: "string",
      default: "",
      description: D(12347, null),
      policy: {
        name: "AllowedLoginDomains",
        minimumVersion: "1.99",
        defaultValue: ""
      }
    },
    "cursorAuth.xaiIdentity.enabled": {
      type: "boolean",
      default: !1,
      description: D(12348, null),
      policy: {
        name: "XaiIdentityEnabled",
        minimumVersion: "1.99",
        defaultValue: !1
      }
    }
  }
}), E(), To(), Q4(), cd(), US(), E(), mT(), kt(), er(), jl(), RXt(), cd(), BO(), Nd(), $o(), Sn(), Pm(), Ep(), E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), vs(), Ve(), Rr(), na(), Sn(), kc(), nx(), o_(), XD(), sxt(), U4(), n1t(), IMi();
var XDI = Ct("<div>No changes found"),
  V4b = Ct("<div>"),
  QDI = Ct("<div> - "),
  ZDI = Ct("<div><div><div><span></span><div></div><div>"),
  JDI = Ct("<div class=cursor-ai-contains-simple-code-block>"),
  e3I = class extends at {
    constructor(t, e) {
      super(), this._element = t, this.instantiationService = e, this._uris = [], this._register(r3I(this._element, this, this.instantiationService));
    }
    layout() {}
    getURIs() {
      return this._uris;
    }
    setURIs(t) {
      this._uris = t;
    }
    getActiveControl() {}
    getEditorType() {
      return G7t.InlineMultiDiffEditor;
    }
    getPosition() {
      return null;
    }
    getSelection() {
      return null;
    }
  },
  Mtu = ys([]),
  t3I = ys(t => t(Mtu).filter(e => e.metadata?.source === wbe).sort((e, n) => (e.metadata?.createdAt ?? 0) - (n.metadata?.createdAt ?? 0))),
  Dtu = ys([]),
  Ntu = ys(new Map()),
  Ltu = ys([]);
function n3I() {
  const t = as();
  let e;
  const n = Hp();
  n.set(Mtu, []), n.set(Dtu, []), n.set(Ntu, new Map()), n.set(Ltu, []);
  const i = h => n.set(Mtu, h);
  tu(() => {
    i([...t.diffChangeSourceRegistry.getDescriptors()]);
    const h = t.diffChangeSourceRegistry.onDidChange(() => {
      i([...t.diffChangeSourceRegistry.getDescriptors()]);
    });
    Zn(() => h.dispose());
  });
  const r = ja(n, t3I),
    s = ja(n, Dtu),
    o = h => n.set(Dtu, h),
    a = ja(n, Ntu),
    l = h => n.set(Ntu, h),
    c = ja(n, Ltu),
    u = h => n.set(Ltu, h),
    d = h => `${h.uri.toString()}-${h.changes[0].addedRange.startLineNumber}`;
  return jn(() => {
    const h = new Map();
    for (const p of r()) {
      const f = [],
        g = [...p.changes].sort((S, k) => S.addedRange.startLineNumber - k.addedRange.startLineNumber),
        _ = 15;
      let b = [],
        y;
      for (let S = 0; S < g.length; S++) {
        const k = g[S],
          w = b.at(-1);
        Iu.isEqual(y, p.uri) && w !== void 0 && w.addedRange.endLineNumberExclusive + _ >= k.addedRange.startLineNumber ? b.push(k) : (b.length > 0 && f.push(b), b = [k], y = p.uri);
      }
      y !== void 0 && b.length > 0 && f.push(b);
      for (const S of f) {
        const k = {
          inlineDiffId: p.id,
          uri: p.uri,
          changes: S,
          startLineNumber: (S.at(0)?.addedRange.startLineNumber ?? 1) + p.currentRange.startLineNumber,
          endLineNumberExclusive: (S.at(-1)?.addedRange.endLineNumberExclusive ?? 1) + p.currentRange.startLineNumber
        };
        h.set(d(k), k);
      }
    }
    l(h), u(Array.from(h.keys()));
  }), Ie(gI, {
    scrollingDirection: "vertical",
    style: {
      width: "100%",
      height: "100%"
    },
    ref(h) {
      var p = e;
      typeof p == "function" ? p(h) : e = h;
    },
    get children() {
      return Ie(Nu, {
        get each() {
          return c();
        },
        get fallback() {
          return XDI();
        },
        children: h => Ie(Bt, {
          get when() {
            return a().has(h);
          },
          get children() {
            var p = ZDI(),
              f = p.firstChild,
              g = f.firstChild,
              _ = g.firstChild,
              b = _.nextSibling,
              y = b.nextSibling;
            return f.addEventListener("click", () => {
              o(S => S.includes(h) ? S.filter(k => k !== h) : [...S, h]);
            }), f.style.setProperty("display", "flex"), f.style.setProperty("margin-bottom", "4px"), f.style.setProperty("cursor", "pointer"), f.style.setProperty("flex-direction", "row"), f.style.setProperty("align-items", "center"), f.style.setProperty("justify-content", "space-between"), f.style.setProperty("background-color", "var(--vscode-peekViewTitle-background)"), f.style.setProperty("height", "40px"), f.style.setProperty("font-size", "1.2em"), f.style.setProperty("border", "1px solid var(--border-color)"), g.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), g.style.setProperty("display", "flex"), _.style.setProperty("margin-left", "10px"), b.style.setProperty("cursor", "pointer"), b.style.setProperty("margin-left", "5px"), je(b, () => Ta(a().get(h)?.uri ?? st.file(""))), y.style.setProperty("opacity", "0.5"), y.style.setProperty("margin-left", "5px"), y.style.setProperty("flex-shrink", "1"), y.style.setProperty("min-width", "0"), y.style.setProperty("font-size", "0.8em"), y.style.setProperty("display", "flex"), je(y, Ie(gI, {
              scrollingDirection: "horizontal",
              style: {
                width: "100%",
                "white-space": "nowrap"
              },
              get children() {
                return t.workspaceContextService.asRelativePath(a().get(h)?.uri ?? st.file(""));
              }
            })), je(f, Ie(Bt, {
              get when() {
                return s().includes(h);
              },
              get children() {
                return [(() => {
                  var S = V4b();
                  return S.style.setProperty("flex-grow", "1"), S;
                })(), (() => {
                  var S = QDI(),
                    k = S.firstChild;
                  return S.style.setProperty("color", "var(--vscode-input-placeholderForeground)"), S.style.setProperty("display", "flex"), S.style.setProperty("font-size", "0.8em"), S.style.setProperty("margin-right", "5px"), je(S, () => a().get(h)?.startLineNumber ?? 1, k), je(S, () => (a().get(h)?.endLineNumberExclusive ?? 1) - 1, null), S;
                })()];
              }
            }), null), je(p, Ie(Bt, {
              get when() {
                return Kr(() => !s().includes(h))() && a().has(h);
              },
              get children() {
                return Ie(i3I, {
                  get changes() {
                    return a().get(h);
                  }
                });
              }
            }), null), Wn(() => Lr(_, s().includes(h) ? ni.asClassName(yt.chevronRight) : ni.asClassName(yt.chevronDown))), p;
          }
        })
      });
    }
  });
}
var Otu = ys(1),
  Ftu = ys(1),
  Btu = ys(1),
  W$n = ys([]),
  i3I = t => {
    const e = as(),
      n = Pbt(() => (() => {
        var k = V4b();
        return k.style.setProperty("width", "100%"), k.style.setProperty("height", "100%"), k.style.setProperty("box-sizing", "border-box"), k;
      })())(),
      i = Ole.getEditorOptions(e.configurationService);
    i.lineNumbers = "on", i.lineDecorationsWidth = 10, i.glyphMargin = !0, i.scrollbar && (i.scrollbar.vertical = "hidden", i.scrollbar.horizontal = "auto", i.scrollbar.handleMouseWheel = !0, i.scrollbar.alwaysConsumeMouseWheel = !1, i.scrollbar.horizontalScrollbarSize = 10, i.scrollbar.ignoreVerticalScrolling = !0);
    const r = e.instantiationService.createInstance(Ole, n, i, {}),
      s = e.instantiationService.createInstance(J4, r);
    s.setShowPartialAcceptRejectWidgets(!1);
    const o = Hp();
    o.set(Otu, 1), o.set(Ftu, 1), o.set(Btu, 1), o.set(W$n, []);
    const a = ja(o, Otu),
      l = k => o.set(Otu, k),
      c = ja(o, Ftu),
      u = k => o.set(Ftu, k),
      d = ja(o, Btu),
      h = k => o.set(Btu, k);
    let p = r.getLayoutInfo().width;
    const f = r.onDidLayoutChange(k => {
      k.width !== p && (h(g(a(), c())), p = k.width);
    });
    jn(() => {
      h(g(a(), c()));
    });
    const g = (k, w) => t.changes === void 0 ? 0 : w - k + s.getRemovedNumLinesInRange(t.changes.inlineDiffId, {
      startLineNumber: k,
      startColumn: 1,
      endLineNumber: w,
      endColumn: 1
    });
    let _ = !1;
    const b = () => {
      for (const w of o.get(W$n)) clearTimeout(w);
      const k = [];
      for (let w = 0; w < 10; w++) {
        const T = setTimeout(() => {
          o.set(W$n, o.get(W$n).filter(I => I !== T)), h(g(a(), c()));
        }, w * 100);
        k.push(T);
      }
      o.set(W$n, k);
    };
    let y;
    tu(async () => {
      y && y.dispose();
      const k = t.changes,
        w = await e.textModelService.createModelReference(k.uri);
      if (_) {
        w.dispose();
        return;
      }
      if (y = w, !(k === void 0 || k.uri === void 0)) try {
        r.setModel(w.object.textEditorModel);
        const T = Math.max((k.startLineNumber ?? 1) - 5, 1),
          I = Math.min((k.endLineNumberExclusive ?? 1) + 5, r.getModel()?.getLineCount() ?? 1);
        l(T), u(I), r.revealLine(T, d2.Immediate), r.revealLine(I, d2.Immediate), r.revealLine(T, d2.Immediate), b();
      } catch (T) {
        console.error(T);
      } finally {}
    }), jn(() => {
      const k = Math.max((t.changes.startLineNumber ?? 1) - 5, 1),
        w = Math.min((t.changes.endLineNumberExclusive ?? 1) + 5, r.getModel()?.getLineCount() ?? 1);
      l(k), u(w), r.revealLine(k, d2.Immediate), r.revealLine(w, d2.Immediate), r.revealLine(k, d2.Immediate), b();
    });
    const S = async (k, w) => {
      e.openerService && e.openerService.open(PZ(st.from(k), {
        startLineNumber: w,
        startColumn: 1,
        endLineNumber: w,
        endColumn: 1
      }));
    };
    return r.onMouseDown(k => {
      k.event.preventDefault(), k.event.stopPropagation(), S(t.changes.uri, a());
    }), r.onMouseWheel(() => {}), Zn(() => {
      _ = !0;
      for (const k of o.get(W$n)) clearTimeout(k);
      n.remove(), r?.dispose(), y?.dispose(), s.dispose(), f.dispose();
    }), (() => {
      var k = JDI();
      return je(k, n), Wn(w => (w = `${(d() + 2) * 18}px`) != null ? k.style.setProperty("height", w) : k.style.removeProperty("height")), k;
    })();
  };
function r3I(t, e, n) {
  return mC(() => Ie(n3I, {}), t, n);
}
var G$n = class extends AVe {
  constructor(t, e, n, i, r, s, o) {
    super(G$n.ID, t, "inlineMultiDiffEditor", e, i, o, n, r, s), this._inlineMultiDiffEditorWidget = void 0;
  }
  createEditor(t) {
    this._inlineMultiDiffEditorWidget = this._register(new e3I(t, this.instantiationService));
  }
  async setInput(t, e, n, i) {
    await super.setInput(t, e, n, i);
    const r = [...t.uris];
    this._inlineMultiDiffEditorWidget?.setURIs(r);
  }
  async clearInput() {
    await super.clearInput(), this._inlineMultiDiffEditorWidget?.setURIs([]);
  }
  layout(t) {
    this._inlineMultiDiffEditorWidget?.layout();
  }
  getControl() {
    return this._inlineMultiDiffEditorWidget?.getActiveControl();
  }
  computeEditorViewState(t) {
    return {
      scrollState: {
        top: 0,
        left: 0
      }
    };
  }
  tracksEditorViewState(t) {
    return t instanceof yNt;
  }
  toEditorViewStateResource(t) {
    return t.resource;
  }
};
G$n.ID = "inlineMultiDiffEditor", G$n = Ae([F(1, _n), F(2, Ul), F(3, yi), F(4, mr), F(5, wa), F(6, ew)], G$n);
var yNt = class extends MA {
  constructor(t, e, n, i, r, s, o) {
    super(), this.label = t, this.uris = e, this._textModelService = i, this._textResourceConfigurationService = r, this._instantiationService = s, this._modelService = o, this.id = n || new Date().getMilliseconds().toString() + Math.random().toString();
  }
  get resource() {
    return st.parse(`inline-multi-diff-editor:${this.id}`);
  }
  get capabilities() {
    return 2;
  }
  get typeId() {
    return yNt.ID;
  }
  getName() {
    return this.label ?? "Multi File Edits";
  }
  get editorId() {
    return lT.id;
  }
  setLanguageId(t, e) {}
};
yNt.ID = "workbench.input.inlineMultiDiffEditor", yNt = Ae([F(3, zh), F(4, ew), F(5, _n), F(6, ld)], yNt), LF(), kt(), Ve(), sa(), Ui.as(Vv.EditorPane).registerEditorPane(YD.create(G$n, G$n.ID, "Multi File Edits"), [new qp(yNt)]);
var Utu = class extends at {
  constructor(t, e) {
    super(), this._register(t.registerEditor("*", {
      id: lT.id,
      label: lT.displayName,
      detail: lT.providerDisplayName,
      priority: nw.builtin
    }, {}, {
      createInlineMultiDiffEditorInput: n => ({
        editor: e.createInstance(yNt, n.label, n.resources, void 0)
      })
    }));
  }
};
Utu = Ae([F(0, NF), F(1, _n)], Utu);
var s3I = class {
  canSerialize(t) {
    return !1;
  }
  serialize(t) {}
  deserialize(t, e) {}
};
Ui.as(gf.Workbench).registerWorkbenchContribution(Utu, 3), Ui.as(Vv.EditorFactory).registerEditorSerializer(yNt.ID, s3I), E(), Ve(), A0(), Lt(), To(), sa(), $o(), fL(), hxt(), Xn(), Vp(), nu(), ss(), Gs(), Vi(), Oa(), hf(), Yi(), ur();
var jtu = "editor.detectLanguage",
  AQi = class {
    constructor(t, e, n, i, r, s) {
      this._languageDetectionService = t, this._statusBarService = e, this._configurationService = n, this._editorService = i, this._languageService = r, this._keybindingService = s, this._disposables = new Pt(), this._delayer = new lW(1e3), this._renderDisposables = new Pt(), i.onDidActiveEditorChange(() => this._update(!0), this, this._disposables), this._update(!1);
    }
    dispose() {
      this._disposables.dispose(), this._delayer.dispose(), this._combinedEntry?.dispose(), this._renderDisposables.dispose();
    }
    _update(t) {
      t && (this._combinedEntry?.dispose(), this._combinedEntry = void 0), this._delayer.trigger(() => this._doUpdate());
    }
    async _doUpdate() {
      const t = hO(this._editorService.activeTextEditorControl);
      this._renderDisposables.clear(), t?.onDidChangeModelLanguage(() => this._update(!0), this, this._renderDisposables), t?.onDidChangeModelContent(() => this._update(!1), this, this._renderDisposables);
      const e = t?.getModel(),
        n = e?.uri,
        i = e?.getLanguageId(),
        r = this._configurationService.getValue("workbench.editor.languageDetectionHints");
      if (!(typeof r == "object" && r?.untitledEditors) || n?.scheme !== Mt.untitled || !i || !n) this._combinedEntry?.dispose(), this._combinedEntry = void 0;else {
        const a = await this._languageDetectionService.detectLanguage(n),
          l = {
            jsonc: "json"
          },
          c = e.getLanguageId();
        if (a && a !== c && l[c] !== a) {
          const u = this._languageService.getLanguageName(a) || a;
          let d = D(7449, null, u);
          const p = this._keybindingService.lookupKeybinding(jtu)?.getLabel();
          p && (d += ` (${p})`);
          const f = {
            name: D(7450, null),
            ariaLabel: D(7451, null, a),
            tooltip: d,
            command: jtu,
            text: "$(lightbulb-autofix)"
          };
          this._combinedEntry ? this._combinedEntry.update(f) : this._combinedEntry = this._statusBarService.addEntry(f, AQi._id, 1, {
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
AQi._id = "status.languageDetectionStatus", AQi = Ae([F(0, RVe), F(1, zD), F(2, fi), F(3, mr), F(4, Dh), F(5, Nl)], AQi), Ui.as(gf.Workbench).registerWorkbenchContribution(AQi, 3, {
  disableInGlass: !0
}), Ht(class extends ln {
  constructor() {
    super({
      id: jtu,
      title: xt(7453, "Detect Language from Content"),
      f1: !0,
      precondition: ft.and(DpI.toNegated(), ui.editorTextFocus),
      keybinding: {
        primary: Xe.KeyD | dt.Alt | dt.Shift,
        weight: 200
      }
    });
  }
  async run(t) {
    const e = t.get(mr),
      n = t.get(RVe),
      i = hO(e.activeTextEditorControl),
      r = t.get($r),
      s = i?.getModel()?.uri;
    if (s) {
      const o = await n.detectLanguage(s);
      o ? i.getModel()?.setLanguage(o, kbs) : r.warn(D(7452, null));
    }
  }
}), E(), Ve(), Lt(), ss(), ds(), ur(), Vi(), US(), To(), er(), sa(), E(), rb(), Lt(), ss(), _d(), SMe();
var o3I = class extends ln {
  constructor() {
    super({
      id: "_signOutOfAccount",
      title: D(4824, null),
      f1: !1
    });
  }
  async run(t, {
    providerId: e,
    accountLabel: n
  }) {
    const i = t.get(Ple),
      r = t.get(esn),
      s = t.get(bUn),
      o = t.get(ud);
    if (!e || !n) throw new Error("Invalid arguments. Expected: { providerId: string; accountLabel: string }");
    const l = (await i.getSessions(e)).filter(d => d.account.label === n),
      c = r.readAccountUsages(e, n),
      {
        confirmed: u
      } = await o.confirm({
        type: Wa.Info,
        message: c.length ? D(4825, null, n, c.map(d => d.extensionName).join(`
`)) : D(4826, null, n),
        primaryButton: D(4827, null)
      });
    if (u) {
      const d = l.map(h => i.removeSession(e, h.id));
      await Promise.all(d), r.removeAccountUsage(e, n), s.removeAllowedExtensions(e, n);
    }
  }
};
SMe(), _le(), E(), vs(), xY(), Ve(), na(), Lt(), ss(), ds(), _d(), kt(), au(), Gu(), SMe(), id();
var a3I = class extends ln {
    constructor() {
      super({
        id: "_manageTrustedExtensionsForAccount",
        title: xt(4822, "Manage Trusted Extensions For Account"),
        category: xt(4823, "Accounts"),
        f1: !0
      });
    }
    run(t, e) {
      return t.get(_n).createInstance($tu).run(e);
    }
  },
  $tu = class {
    constructor(t, e, n, i, r, s, o, a) {
      this._productService = t, this._extensionService = e, this._dialogService = n, this._quickInputService = i, this._authenticationService = r, this._authenticationUsageService = s, this._authenticationAccessService = o, this._commandService = a;
    }
    async run(t) {
      const {
        providerId: e,
        accountLabel: n
      } = await this._resolveProviderAndAccountLabel(t?.providerId, t?.accountLabel);
      if (!e || !n) return;
      const i = await this._getItems(e, n);
      if (!i.length) return;
      const r = new Pt(),
        s = this._createQuickPick(r, e, n);
      s.items = i, s.selectedItems = i.filter(o => o.type !== "separator" && !!o.picked), s.show();
    }
    async _resolveProviderAndAccountLabel(t, e) {
      if (!t || !e) {
        const n = new Array();
        for (const r of this._authenticationService.getProviderIds()) {
          const s = this._authenticationService.getProvider(r).label,
            o = await this._authenticationService.getSessions(r),
            a = new Set();
          for (const l of o) a.has(l.account.label) || (a.add(l.account.label), n.push({
            providerId: r,
            providerLabel: s,
            accountLabel: l.account.label
          }));
        }
        const i = await this._quickInputService.pick(n.map(r => ({
          providerId: r.providerId,
          label: r.accountLabel,
          description: r.providerLabel
        })), {
          placeHolder: D(4812, null),
          matchOnDescription: !0
        });
        if (i) t = i.providerId, e = i.label;else return {
          providerId: void 0,
          accountLabel: void 0
        };
      }
      return {
        providerId: t,
        accountLabel: e
      };
    }
    async _getItems(t, e) {
      let n = this._authenticationAccessService.readAllowedExtensions(t, e);
      n = (await Promise.all(n.map(d => this._extensionService.getExtension(d.id)))).map((d, h) => d ? n[h] : void 0).filter(d => !!d);
      const r = this._productService.trustedExtensionAuthAccess,
        s = Array.isArray(r) ? r : typeof r == "object" ? r[t] ?? [] : [];
      for (const d of s) {
        const h = n.find(p => p.id === d);
        if (h) h.allowed = !0, h.trusted = !0;else {
          const p = await this._extensionService.getExtension(d);
          p && n.push({
            id: d,
            name: p.displayName || p.name,
            allowed: !0,
            trusted: !0
          });
        }
      }
      if (!n.length) return this._dialogService.info(D(4813, null)), [];
      const o = this._authenticationUsageService.readAccountUsages(t, e),
        a = [],
        l = [];
      for (const d of n) {
        const h = o.find(p => d.id === p.extensionId);
        d.lastUsed = h?.lastUsed, d.trusted ? a.push(d) : l.push(d);
      }
      const c = (d, h) => (h.lastUsed || 0) - (d.lastUsed || 0);
      return [...l.sort(c).map(this._toQuickPickItem), {
        type: "separator",
        label: D(4814, null)
      }, ...a.sort(c).map(this._toQuickPickItem)];
    }
    _toQuickPickItem(t) {
      const e = t.lastUsed,
        n = e ? D(4815, null, IY(e, !0)) : D(4816, null);
      let i, r;
      return t.trusted && (i = D(4817, null), r = !0), {
        label: t.name,
        extension: t,
        description: n,
        tooltip: i,
        disabled: r,
        buttons: [{
          tooltip: D(4818, null),
          iconClass: ni.asClassName(yt.settingsGear)
        }],
        picked: t.allowed === void 0 || t.allowed
      };
    }
    _createQuickPick(t, e, n) {
      const i = t.add(this._quickInputService.createQuickPick({
        useSeparators: !0
      }));
      return i.canSelectMany = !0, i.customButton = !0, i.customLabel = D(4819, null), i.title = D(4820, null), i.placeholder = D(4821, null), t.add(i.onDidAccept(() => {
        const r = i.items.filter(o => o.type !== "separator").map(o => o.extension),
          s = new Set(i.selectedItems.map(o => o.extension));
        r.forEach(o => {
          o.allowed = s.has(o);
        }), this._authenticationAccessService.updateAllowedExtensions(e, n, r), i.hide();
      })), t.add(i.onDidHide(() => {
        t.dispose();
      })), t.add(i.onDidCustom(() => {
        i.hide();
      })), t.add(i.onDidTriggerItemButton(r => this._commandService.executeCommand("_manageAccountPreferencesForExtension", r.item.extension.id, e))), i;
    }
  };
$tu = Ae([F(0, _c), F(1, nd), F(2, ud), F(3, Pl), F(4, Ple), F(5, esn), F(6, bUn), F(7, sr)], $tu), E(), qt(), Ve(), Lt(), ss(), _d(), M0(), kt(), Xi(), Gu(), SMe(), id();
var l3I = class extends ln {
    constructor() {
      super({
        id: "_manageAccountPreferencesForExtension",
        title: xt(4810, "Manage Extension Account Preferences"),
        category: xt(4811, "Accounts"),
        f1: !1
      });
    }
    run(t, e, n) {
      return t.get(_n).createInstance(Htu).run(e, n);
    }
  },
  Htu = class {
    constructor(t, e, n, i, r, s, o) {
      this._authenticationService = t, this._quickInputService = e, this._dialogService = n, this._authenticationUsageService = i, this._authenticationExtensionsService = r, this._extensionService = s, this._logService = o;
    }
    async run(t, e) {
      if (!t) return;
      const n = await this._extensionService.getExtension(t);
      if (!n) throw new Error(`No extension with id ${t}`);
      const i = new Array(),
        r = new Map();
      if (e) i.push(e), r.set(e, await this._authenticationService.getAccounts(e));else for (const h of this._authenticationService.getProviderIds()) {
        if (h.startsWith(Wwl)) continue;
        const p = await this._authenticationService.getAccounts(h);
        for (const f of p) if (this._authenticationUsageService.readAccountUsages(h, f.label).find(_ => am.equals(_.extensionId, t))) {
          i.push(h), r.set(h, p);
          break;
        }
      }
      let s = i[0];
      if (i.length > 1 && (s = (await this._quickInputService.pick(i.map(p => ({
        label: this._authenticationService.getProvider(p).label,
        id: p
      })), {
        placeHolder: D(4802, null),
        title: D(4803, null)
      }))?.id), !s) {
        await this._dialogService.info(D(4804, null));
        return;
      }
      const o = this._authenticationExtensionsService.getAccountPreference(t, s),
        a = r.get(s),
        l = this._getItems(a, s, o),
        c = this._authenticationService.getProvider(s);
      if (c.supportsMultipleAccounts) {
        const h = a.flatMap(p => this._authenticationUsageService.readAccountUsages(s, p.label).find(f => am.equals(f.extensionId, t))).filter(p => !!p).sort((p, f) => f.lastUsed - p.lastUsed)?.[0]?.scopes;
        h && (l.push({
          type: "separator"
        }), l.push({
          providerId: s,
          scopes: h,
          label: D(4805, null)
        }));
      }
      const u = new Pt(),
        d = this._createQuickPick(u, t, n.displayName ?? n.name, c.label);
      if (l.length === 0) {
        u.add(this._handleNoAccounts(d));
        return;
      }
      d.items = l, d.show();
    }
    _createQuickPick(t, e, n, i) {
      const r = t.add(this._quickInputService.createQuickPick({
        useSeparators: !0
      }));
      return t.add(r.onDidHide(() => {
        t.dispose();
      })), r.placeholder = D(4806, null, n, i), r.title = D(4807, null, n), r.sortByLabel = !1, t.add(r.onDidAccept(async () => {
        r.hide(), await this._accept(e, r.selectedItems);
      })), r;
    }
    _getItems(t, e, n) {
      return t.map(i => n === i.label ? {
        label: i.label,
        account: i,
        providerId: e,
        description: D(4808, null),
        picked: !0
      } : {
        label: i.label,
        account: i,
        providerId: e
      });
    }
    _handleNoAccounts(t) {
      return t.validationMessage = D(4809, null), t.buttons = [this._quickInputService.backButton], t.show(), sn.filter(t.onDidTriggerButton, e => e === this._quickInputService.backButton)(() => this.run());
    }
    async _accept(t, e) {
      for (const n of e) {
        let i;
        if (n.account) i = n.account;else try {
          i = (await this._authenticationService.createSession(n.providerId, n.scopes)).account;
        } catch (o) {
          this._logService.error(o);
          continue;
        }
        const r = n.providerId;
        this._authenticationExtensionsService.getAccountPreference(t, r) !== i.label && this._authenticationExtensionsService.updateAccountPreference(t, r, i);
      }
    }
  };
Htu = Ae([F(0, Ple), F(1, Pl), F(2, ud), F(3, esn), F(4, igs), F(5, nd), F(6, Ni)], Htu), Xi(), zx();
function K4b(t) {
  return t === "stable" || t === "prerelease" || t === "dev" || t === "dogfood";
}
var c3I = us.registerCommand("workbench.getCodeExchangeProxyEndpoints", function (t, e) {
    return t.get(wX).options?.codeExchangeProxyEndpoints;
  }),
  u3I = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.authentication;
    }
    render(t) {
      const e = t.contributes?.authentication || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(4828, null), D(4829, null)],
        i = e.sort((r, s) => r.label.localeCompare(s.label)).map(r => [r.label, r.id]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  },
  d3I = Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
    id: "authentication",
    label: D(4830, null),
    access: {
      canToggle: !1
    },
    renderer: new qp(u3I)
  }),
  RQi = class extends at {
    constructor(t) {
      super(), this._authenticationService = t, this._placeholderMenuItem = this._register(new ei()), this._placeholderMenuItem.value = Gi.appendMenuItem(Nt.AccountsContext, {
        command: {
          id: "noAuthenticationProviders",
          title: D(4831, null),
          precondition: ft.false()
        }
      }), this._register(c3I), this._register(d3I), t.getProviderIds().length && this._clearPlaceholderMenuItem(), this._registerHandlers(), this._registerActions();
    }
    _registerHandlers() {
      this._register(this._authenticationService.onDidRegisterAuthenticationProvider(t => {
        this._clearPlaceholderMenuItem();
      })), this._register(this._authenticationService.onDidUnregisterAuthenticationProvider(t => {
        this._authenticationService.getProviderIds().length || (this._placeholderMenuItem.value = Gi.appendMenuItem(Nt.AccountsContext, {
          command: {
            id: "noAuthenticationProviders",
            title: D(4832, null),
            precondition: ft.false()
          }
        }));
      }));
    }
    _registerActions() {
      this._register(Ht(o3I)), this._register(Ht(a3I)), this._register(Ht(l3I));
    }
    _clearPlaceholderMenuItem() {
      this._placeholderMenuItem.clear();
    }
  };
RQi.ID = "workbench.contrib.authentication", RQi = Ae([F(0, Ple)], RQi);
var PQi = class {
  constructor(t) {
    this._authenticationUsageService = t, this._initializeExtensionUsageCache();
  }
  async _initializeExtensionUsageCache() {
    await this._authenticationUsageService.initializeExtensionUsageCache();
  }
};
PQi.ID = "workbench.contrib.authenticationUsage", PQi = Ae([F(0, esn)], PQi);
var $Qe = class extends at {
  constructor(t, e, n) {
    super(), this._logService = t, this._configurationService = e, this._storageService = n, this._migrateLegacyReleaseTrack().catch(i => {
      this._logService.error("Glass early preview: failed to migrate legacy release track", i);
    });
  }
  async _migrateLegacyReleaseTrack() {
    const t = this._storageService.get($Qe.STORAGE_KEY_PREVIOUS_RELEASE_TRACK, -1);
    if (t === void 0) return;
    const e = this._configurationService.getValue("update.releaseTrack") ?? "stable";
    if (e === "dev" && K4b(t) && t !== "dev") {
      const n = t === "prerelease" ? "dev" : t;
      n !== e && (this._logService.info(`Glass early preview: restoring release track="${n}"`), await this._configurationService.updateValue("update.releaseTrack", n));
    } else K4b(t) || this._logService.warn(`Glass early preview: ignoring invalid stored release track="${t}"`);
    this._storageService.remove(qMf, -1), this._storageService.remove($Qe.STORAGE_KEY_PREVIOUS_RELEASE_TRACK, -1), this._storageService.remove($Qe.STORAGE_KEY_RELEASE_TRACK_FROZEN, -1);
  }
};
$Qe.ID = "workbench.contrib.glassEarlyPreview", $Qe.STORAGE_KEY_PREVIOUS_RELEASE_TRACK = "cursor.glass.previousReleaseTrack", $Qe.STORAGE_KEY_RELEASE_TRACK_FROZEN = "cursor.glass.releaseTrackFrozen", $Qe = Ae([F(0, Ni), F(1, fi), F(2, yi)], $Qe), Wo(RQi.ID, RQi, Ho.AfterRestored), Wo(PQi.ID, PQi, Ho.Eventually), Wo($Qe.ID, $Qe, Ho.Eventually), E(), Jf(), To(), sa(), E(), qt(), zve(), Ve(), Bf(), Lt(), Jf(), nu(), To();