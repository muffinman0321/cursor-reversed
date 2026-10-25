var h_E = Xa("extensions-warning-message", yt.warning, D(1667, null)),
  z8n = class extends at {
    constructor(t, e, n, i) {
      super(), this._editor = t, this._editorWorkerService = e, this._workspaceTrustService = n, this._highlighter = null, this._bannerClosed = !1, this._updateState = r => {
        if (r && r.hasMore) {
          if (this._bannerClosed) return;
          const s = Math.max(r.ambiguousCharacterCount, r.nonBasicAsciiCharacterCount, r.invisibleCharacterCount);
          let o;
          if (r.nonBasicAsciiCharacterCount >= s) o = {
            message: D(1668, null),
            command: new f9c()
          };else if (r.ambiguousCharacterCount >= s) o = {
            message: D(1669, null),
            command: new Nqi()
          };else if (r.invisibleCharacterCount >= s) o = {
            message: D(1670, null),
            command: new m9c()
          };else throw new Error("Unreachable");
          this._bannerController.show({
            id: "unicodeHighlightBanner",
            message: o.message,
            icon: h_E,
            actions: [{
              label: o.command.shortLabel,
              href: `command:${o.command.desc.id}`
            }],
            onClose: () => {
              this._bannerClosed = !0;
            }
          });
        } else this._bannerController.hide();
      }, this._bannerController = this._register(i.createInstance(a9c, t)), this._register(this._editor.onDidChangeModel(() => {
        this._bannerClosed = !1, this._updateHighlighter();
      })), this._options = t.getOption(130), this._register(n.onDidChangeTrust(r => {
        this._updateHighlighter();
      })), this._register(t.onDidChangeConfiguration(r => {
        r.hasChanged(130) && (this._options = t.getOption(130), this._updateHighlighter());
      })), this._updateHighlighter();
    }
    dispose() {
      this._highlighter && (this._highlighter.dispose(), this._highlighter = null), super.dispose();
    }
    _updateHighlighter() {
      if (this._updateState(null), this._highlighter && (this._highlighter.dispose(), this._highlighter = null), !this._editor.hasModel()) return;
      const t = p_E(this._workspaceTrustService.isWorkspaceTrusted(), this._options);
      if ([t.nonBasicASCII, t.ambiguousCharacters, t.invisibleCharacters].every(n => n === !1)) return;
      const e = {
        nonBasicASCII: t.nonBasicASCII,
        ambiguousCharacters: t.ambiguousCharacters,
        invisibleCharacters: t.invisibleCharacters,
        includeComments: t.includeComments,
        includeStrings: t.includeStrings,
        allowedCodePoints: Object.keys(t.allowedCharacters).map(n => n.codePointAt(0)),
        allowedLocales: Object.keys(t.allowedLocales).map(n => n === "_os" ? new Intl.NumberFormat().resolvedOptions().locale : n === "_vscode" ? oM : n)
      };
      this._editorWorkerService.canComputeUnicodeHighlights(this._editor.getModel().uri) ? this._highlighter = new c9c(this._editor, e, this._updateState, this._editorWorkerService) : this._highlighter = new m_E(this._editor, e, this._updateState);
    }
    getDecorationInfo(t) {
      return this._highlighter ? this._highlighter.getDecorationInfo(t) : null;
    }
  };
z8n.ID = "editor.contrib.unicodeHighlighter", z8n = Ae([F(1, CD), F(2, NM), F(3, _n)], z8n);
function p_E(t, e) {
  return {
    nonBasicASCII: e.nonBasicASCII === lhe ? !t : e.nonBasicASCII,
    ambiguousCharacters: e.ambiguousCharacters,
    invisibleCharacters: e.invisibleCharacters,
    includeComments: e.includeComments === lhe ? !t : e.includeComments,
    includeStrings: e.includeStrings === lhe ? !t : e.includeStrings,
    allowedCharacters: e.allowedCharacters,
    allowedLocales: e.allowedLocales
  };
}
var c9c = class extends at {
  constructor(t, e, n, i) {
    super(), this._editor = t, this._options = e, this._updateState = n, this._editorWorkerService = i, this._model = this._editor.getModel(), this._decorations = this._editor.createDecorationsCollection(), this._updateSoon = this._register(new Wu(() => this._update(), 250)), this._register(this._editor.onDidChangeModelContent(() => {
      this._updateSoon.schedule();
    })), this._updateSoon.schedule();
  }
  dispose() {
    this._decorations.clear(), super.dispose();
  }
  _update() {
    if (this._model.isDisposed()) return;
    if (!this._model.mightContainNonBasicASCII()) {
      this._decorations.clear();
      return;
    }
    const t = this._model.getVersionId();
    this._editorWorkerService.computedUnicodeHighlights(this._model.uri, this._options).then(e => {
      if (this._model.isDisposed() || this._model.getVersionId() !== t) return;
      this._updateState(e);
      const n = [];
      if (!e.hasMore) for (const i of e.ranges) n.push({
        range: i,
        options: dpb.instance.getDecorationFromOptions(this._options)
      });
      this._decorations.set(n);
    });
  }
  getDecorationInfo(t) {
    if (!this._decorations.has(t)) return null;
    const e = this._editor.getModel();
    if (!rQo(e, t)) return null;
    const n = e.getValueInRange(t.range);
    return {
      reason: upb(n, this._options),
      inComment: sQo(e, t),
      inString: oQo(e, t)
    };
  }
};
c9c = Ae([F(3, CD)], c9c);
var m_E = class extends at {
    constructor(t, e, n) {
      super(), this._editor = t, this._options = e, this._updateState = n, this._model = this._editor.getModel(), this._decorations = this._editor.createDecorationsCollection(), this._updateSoon = this._register(new Wu(() => this._update(), 250)), this._register(this._editor.onDidLayoutChange(() => {
        this._updateSoon.schedule();
      })), this._register(this._editor.onDidScrollChange(() => {
        this._updateSoon.schedule();
      })), this._register(this._editor.onDidChangeHiddenAreas(() => {
        this._updateSoon.schedule();
      })), this._register(this._editor.onDidChangeModelContent(() => {
        this._updateSoon.schedule();
      })), this._updateSoon.schedule();
    }
    dispose() {
      this._decorations.clear(), super.dispose();
    }
    _update() {
      if (this._model.isDisposed()) return;
      if (!this._model.mightContainNonBasicASCII()) {
        this._decorations.clear();
        return;
      }
      const t = this._editor.getVisibleRanges(),
        e = [],
        n = {
          ranges: [],
          ambiguousCharacterCount: 0,
          invisibleCharacterCount: 0,
          nonBasicAsciiCharacterCount: 0,
          hasMore: !1
        };
      for (const i of t) {
        const r = o9c.computeUnicodeHighlights(this._model, this._options, i);
        for (const s of r.ranges) n.ranges.push(s);
        n.ambiguousCharacterCount += n.ambiguousCharacterCount, n.invisibleCharacterCount += n.invisibleCharacterCount, n.nonBasicAsciiCharacterCount += n.nonBasicAsciiCharacterCount, n.hasMore = n.hasMore || r.hasMore;
      }
      if (!n.hasMore) for (const i of n.ranges) e.push({
        range: i,
        options: dpb.instance.getDecorationFromOptions(this._options)
      });
      this._updateState(n), this._decorations.set(e);
    }
    getDecorationInfo(t) {
      if (!this._decorations.has(t)) return null;
      const e = this._editor.getModel(),
        n = e.getValueInRange(t.range);
      return rQo(e, t) ? {
        reason: upb(n, this._options),
        inComment: sQo(e, t),
        inString: oQo(e, t)
      } : null;
    }
  },
  cpb = D(1671, null),
  u9c = class {
    constructor(t, e, n) {
      this._editor = t, this._languageService = e, this._openerService = n, this.hoverOrdinal = 5;
    }
    computeSync(t, e) {
      if (!this._editor.hasModel() || t.type !== 1) return [];
      const n = this._editor.getModel(),
        i = this._editor.getContribution(z8n.ID);
      if (!i) return [];
      const r = [],
        s = new Set();
      let o = 300;
      for (const a of e) {
        const l = i.getDecorationInfo(a);
        if (!l) continue;
        const u = n.getValueInRange(a.range).codePointAt(0),
          d = h9c(u);
        let h;
        switch (l.reason.kind) {
          case 0:
            {
              J4t(l.reason.confusableWith) ? h = D(1672, null, d, h9c(l.reason.confusableWith.codePointAt(0))) : h = D(1673, null, d, h9c(l.reason.confusableWith.codePointAt(0)));
              break;
            }
          case 1:
            h = D(1674, null, d);
            break;
          case 2:
            h = D(1675, null, d);
            break;
        }
        if (s.has(h)) continue;
        s.add(h);
        const p = {
            codePoint: u,
            reason: l.reason,
            inComment: l.inComment,
            inString: l.inString
          },
          f = D(1676, null),
          g = `command:${_pb.ID}?${encodeURIComponent(JSON.stringify(p))}`,
          _ = new zg("", !0).appendMarkdown(h).appendText(" ").appendLink(g, f, cpb);
        r.push(new x0e(this, a.range, [_], !1, o++));
      }
      return r;
    }
    renderHoverParts(t, e) {
      return k_1(t, e, this._editor, this._languageService, this._openerService);
    }
    getAccessibleContent(t) {
      return t.contents.map(e => e.value).join(`
`);
    }
  };
u9c = Ae([F(1, Dh), F(2, oc)], u9c);
function d9c(t) {
  return `U+${t.toString(16).padStart(4, "0")}`;
}
function h9c(t) {
  let e = `\`${d9c(t)}\``;
  return jpn.isInvisibleCharacter(t) || (e += ` "${`${f_E(t)}`}"`), e;
}
function f_E(t) {
  return t === li.BackTick ? "`` ` ``" : "`" + String.fromCodePoint(t) + "`";
}
function upb(t, e) {
  return o9c.computeUnicodeHighlightReason(t, e);
}
var p9c = class {
  constructor() {
    this.map = new Map();
  }
  getDecorationFromOptions(e) {
    return this.getDecoration(!e.includeComments, !e.includeStrings);
  }
  getDecoration(e, n) {
    const i = `${e}${n}`;
    let r = this.map.get(i);
    return r || (r = eg.createDynamic({
      description: "unicode-highlight",
      stickiness: 1,
      className: "unicode-highlight",
      showIfCollapsed: !0,
      overviewRuler: null,
      minimap: null,
      hideInCommentTokens: e,
      hideInStringTokens: n
    }), this.map.set(i, r)), r;
  }
};
p9c.instance = new p9c();
var dpb = p9c,
  hpb = class extends xu {
    constructor() {
      super({
        id: Nqi.ID,
        label: xt(1685, "Disable highlighting of characters in comments"),
        precondition: void 0
      }), this.shortLabel = D(1677, null);
    }
    async run(t, e, n) {
      const i = t?.get(fi);
      i && this.runAction(i);
    }
    async runAction(t) {
      await t.updateValue(Qte.includeComments, !1, 2);
    }
  };
hpb.ID = "editor.action.unicodeHighlight.disableHighlightingInComments";
var ppb = class extends xu {
  constructor() {
    super({
      id: Nqi.ID,
      label: xt(1686, "Disable highlighting of characters in strings"),
      precondition: void 0
    }), this.shortLabel = D(1678, null);
  }
  async run(t, e, n) {
    const i = t?.get(fi);
    i && this.runAction(i);
  }
  async runAction(t) {
    await t.updateValue(Qte.includeStrings, !1, 2);
  }
};
ppb.ID = "editor.action.unicodeHighlight.disableHighlightingInStrings";
var mpb = class Xpy extends ln {
  constructor() {
    super({
      id: Xpy.ID,
      title: xt(1687, "Disable highlighting of ambiguous characters"),
      precondition: void 0,
      f1: !1
    }), this.shortLabel = D(1679, null);
  }
  async run(e, n, i) {
    const r = e?.get(fi);
    r && this.runAction(r);
  }
  async runAction(e) {
    await e.updateValue(Qte.ambiguousCharacters, !1, 2);
  }
};
mpb.ID = "editor.action.unicodeHighlight.disableHighlightingOfAmbiguousCharacters";
var Nqi = mpb,
  fpb = class Qpy extends ln {
    constructor() {
      super({
        id: Qpy.ID,
        title: xt(1688, "Disable highlighting of invisible characters"),
        precondition: void 0,
        f1: !1
      }), this.shortLabel = D(1680, null);
    }
    async run(e, n, i) {
      const r = e?.get(fi);
      r && this.runAction(r);
    }
    async runAction(e) {
      await e.updateValue(Qte.invisibleCharacters, !1, 2);
    }
  };
fpb.ID = "editor.action.unicodeHighlight.disableHighlightingOfInvisibleCharacters";
var m9c = fpb,
  gpb = class Zpy extends ln {
    constructor() {
      super({
        id: Zpy.ID,
        title: xt(1689, "Disable highlighting of non basic ASCII characters"),
        precondition: void 0,
        f1: !1
      }), this.shortLabel = D(1681, null);
    }
    async run(e, n, i) {
      const r = e?.get(fi);
      r && this.runAction(r);
    }
    async runAction(e) {
      await e.updateValue(Qte.nonBasicASCII, !1, 2);
    }
  };
gpb.ID = "editor.action.unicodeHighlight.disableHighlightingOfNonBasicAsciiCharacters";
var f9c = gpb,
  vpb = class Jpy extends ln {
    constructor() {
      super({
        id: Jpy.ID,
        title: xt(1690, "Show Exclude Options"),
        precondition: void 0,
        f1: !1
      });
    }
    async run(e, n) {
      const {
          codePoint: i,
          reason: r,
          inString: s,
          inComment: o
        } = n,
        a = String.fromCodePoint(i),
        l = e.get(Pl),
        c = e.get(fi);
      function u(f) {
        return jpn.isInvisibleCharacter(f) ? D(1682, null, d9c(f)) : D(1683, null, `${d9c(f)} "${a}"`);
      }
      const d = [];
      if (r.kind === 0) for (const f of r.notAmbiguousInLocales) d.push({
        label: D(1684, null, f),
        run: async () => {
          v_E(c, [f]);
        }
      });
      if (d.push({
        label: u(i),
        run: () => g_E(c, [i])
      }), o) {
        const f = new hpb();
        d.push({
          label: f.label,
          run: async () => f.runAction(c)
        });
      } else if (s) {
        const f = new ppb();
        d.push({
          label: f.label,
          run: async () => f.runAction(c)
        });
      }
      function h(f) {
        return typeof f.desc.title == "string" ? f.desc.title : f.desc.title.value;
      }
      if (r.kind === 0) {
        const f = new Nqi();
        d.push({
          label: h(f),
          run: async () => f.runAction(c)
        });
      } else if (r.kind === 1) {
        const f = new m9c();
        d.push({
          label: h(f),
          run: async () => f.runAction(c)
        });
      } else if (r.kind === 2) {
        const f = new f9c();
        d.push({
          label: h(f),
          run: async () => f.runAction(c)
        });
      } else __E(r);
      const p = await l.pick(d, {
        title: cpb
      });
      p && (await p.run());
    }
  };
vpb.ID = "editor.action.unicodeHighlight.showExcludeOptions";
var _pb = vpb;
async function g_E(t, e) {
  const n = t.getValue(Qte.allowedCharacters);
  let i;
  typeof n == "object" && n ? i = n : i = {};
  for (const r of e) i[String.fromCodePoint(r)] = !0;
  await t.updateValue(Qte.allowedCharacters, i, 2);
}
async function v_E(t, e) {
  const n = t.inspect(Qte.allowedLocales).user?.value;
  let i;
  typeof n == "object" && n ? i = Object.assign({}, n) : i = {};
  for (const r of e) i[r] = !0;
  await t.updateValue(Qte.allowedLocales, i, 2);
}
function __E(t) {
  throw new Error(`Unexpected value: ${t}`);
}
Ht(Nqi), Ht(m9c), Ht(f9c), Ht(_pb), nv(z8n.ID, z8n, 1), rSt.register(u9c), E(), Ve(), Rr(), Fd(), lf(), Lt(), _d();
var bpb = "ignoreUnusualLineTerminators";
function b_E(t, e, n) {
  t.setModelProperty(e.uri, bpb, n);
}
function y_E(t, e) {
  return t.getModelProperty(e.uri, bpb);
}
var Lqi = class extends at {
  constructor(t, e, n) {
    super(), this._editor = t, this._dialogService = e, this._codeEditorService = n, this._isPresentingDialog = !1, this._config = this._editor.getOption(131), this._register(this._editor.onDidChangeConfiguration(i => {
      i.hasChanged(131) && (this._config = this._editor.getOption(131), this._checkForUnusualLineTerminators());
    })), this._register(this._editor.onDidChangeModel(() => {
      this._checkForUnusualLineTerminators();
    })), this._register(this._editor.onDidChangeModelContent(i => {
      i.isUndoing || this._checkForUnusualLineTerminators();
    })), this._checkForUnusualLineTerminators();
  }
  async _checkForUnusualLineTerminators() {
    if (this._config === "off" || !this._editor.hasModel()) return;
    const t = this._editor.getModel();
    if (!t.mightContainUnusualLineTerminators() || y_E(this._codeEditorService, t) === !0 || this._editor.getOption(96)) return;
    if (this._config === "auto") {
      t.removeUnusualLineTerminators(this._editor.getSelections());
      return;
    }
    if (this._isPresentingDialog) return;
    let n;
    try {
      this._isPresentingDialog = !0, n = await this._dialogService.confirm({
        title: D(1691, null),
        message: D(1692, null),
        detail: D(1693, null, Ta(t.uri)),
        primaryButton: D(1694, null),
        cancelButton: D(1695, null)
      });
    } finally {
      this._isPresentingDialog = !1;
    }
    if (!n.confirmed) {
      b_E(this._codeEditorService, t, !0);
      return;
    }
    t.removeUnusualLineTerminators(this._editor.getSelections());
  }
};
Lqi.ID = "editor.contrib.unusualLineTerminatorsDetector", Lqi = Ae([F(1, ud), F(2, Xu)], Lqi), nv(Lqi.ID, Lqi, 1), E(), Lt(), gD(), Xn(), fo(), bi(), Oa(), Ve(), hu(), Yi(), Rr(), ur(), Vi(), Xi(), A0(), Fd(), lf(), Js(), hf(), E(), WB(), Gl();
function nzs(t, e, n, i, r, s) {
  if (Array.isArray(t)) {
    let o = 0;
    for (const a of t) {
      const l = nzs(a, e, n, i, r, s);
      if (l === 10) return l;
      l > o && (o = l);
    }
    return o;
  } else {
    if (typeof t == "string") return i ? t === "*" ? 5 : t === n ? 10 : 0 : 0;
    if (t) {
      const {
        language: o,
        pattern: a,
        scheme: l,
        hasAccessToAllModels: c,
        notebookType: u
      } = t;
      if (!i && !c) return 0;
      u && r && (e = r);
      let d = 0;
      if (l) if (l === e.scheme) d = 10;else if (l === "*") d = 5;else return 0;
      if (o) if (o === n) d = 10;else if (o === "*") d = Math.max(d, 5);else return 0;
      if (u) if (u === s) d = 10;else if (u === "*" && s !== void 0) d = Math.max(d, 5);else return 0;
      if (a) {
        let h;
        if (typeof a == "string" ? h = a : h = {
          ...a,
          base: qN(a.base)
        }, h === e.fsPath || f$(h, e.fsPath)) d = 10;else return 0;
      }
      return d;
    } else return 0;
  }
}
Jw(), Bf(), Pm(), E(), T7t(), Bf(), Ey(), Ve(), hu();
var ypb = class {
    constructor() {
      this.selector = {
        language: "*"
      };
    }
    provideDocumentHighlights(t, e, n) {
      const i = [],
        r = t.getWordAtPosition({
          lineNumber: e.lineNumber,
          column: e.column
        });
      return r ? t.isDisposed() ? void 0 : t.findMatches(r.word, !0, !1, !0, pai, !1).map(o => ({
        range: o.range,
        kind: R_n.Text
      })) : Promise.resolve(i);
    }
    provideMultiDocumentHighlights(t, e, n, i) {
      const r = new od(),
        s = t.getWordAtPosition({
          lineNumber: e.lineNumber,
          column: e.column
        });
      if (!s) return Promise.resolve(r);
      for (const o of [t, ...n]) {
        if (o.isDisposed()) continue;
        const l = o.findMatches(s.word, !0, !1, !0, pai, !1).map(c => ({
          range: c.range,
          kind: R_n.Text
        }));
        l && r.set(o.uri, l);
      }
      return r;
    }
  },
  g9c = class extends at {
    constructor(t) {
      super(), this._register(t.documentHighlightProvider.register("*", new ypb())), this._register(t.multiDocumentHighlightProvider.register("*", new ypb()));
    }
  };
g9c = Ae([F(0, Dd)], g9c);
var v9c = new pn("hasWordHighlights", !1);
function Spb(t, e, n, i) {
  const r = t.ordered(e);
  return iDo(r.map(s => () => Promise.resolve(s.provideDocumentHighlights(e, n, i)).then(void 0, aP)), s => s != null).then(s => {
    if (s) {
      const o = new od();
      return o.set(e.uri, s), o;
    }
    return new od();
  });
}
function S_E(t, e, n, i, r) {
  const s = t.ordered(e);
  return iDo(s.map(o => () => {
    const a = r.filter(l => cHe(l)).filter(l => nzs(o.selector, l.uri, l.getLanguageId(), !0, void 0, void 0) > 0);
    return Promise.resolve(o.provideMultiDocumentHighlights(e, n, a, i)).then(void 0, aP);
  }), o => o != null);
}
var kpb = class {
    constructor(t, e, n) {
      this._model = t, this._selection = e, this._wordSeparators = n, this._wordRange = this._getCurrentWordRange(t, e), this._result = null;
    }
    get result() {
      return this._result || (this._result = XE(t => this._compute(this._model, this._selection, this._wordSeparators, t))), this._result;
    }
    _getCurrentWordRange(t, e) {
      const n = t.getWordAtPosition(e.getPosition());
      return n ? new zt(e.startLineNumber, n.startColumn, e.startLineNumber, n.endColumn) : null;
    }
    isValid(t, e, n) {
      const i = e.startLineNumber,
        r = e.startColumn,
        s = e.endColumn,
        o = this._getCurrentWordRange(t, e);
      let a = !!(this._wordRange && this._wordRange.equalsRange(o));
      for (let l = 0, c = n.length; !a && l < c; l++) {
        const u = n.getRange(l);
        u && u.startLineNumber === i && u.startColumn <= r && u.endColumn >= s && (a = !0);
      }
      return a;
    }
    cancel() {
      this.result.cancel();
    }
  },
  k_E = class extends kpb {
    constructor(t, e, n, i) {
      super(t, e, n), this._providers = i;
    }
    _compute(t, e, n, i) {
      return Spb(this._providers, t, e.getPosition(), i).then(r => r || new od());
    }
  },
  w_E = class extends kpb {
    constructor(t, e, n, i, r) {
      super(t, e, n), this._providers = i, this._otherModels = r;
    }
    _compute(t, e, n, i) {
      return S_E(this._providers, t, e.getPosition(), i, this._otherModels).then(r => r || new od());
    }
  };
function C_E(t, e, n, i) {
  return new k_E(e, n, i, t);
}
function T_E(t, e, n, i, r) {
  return new w_E(e, n, i, t, r);
}
ihe("_executeDocumentHighlights", async (t, e, n) => {
  const i = t.get(Dd);
  return (await Spb(i.documentHighlightProvider, e, n, Qs.None))?.get(e.uri);
});
var jP = class {
  constructor(t, e, n, i, r, s, o, a) {
    this.toUnhook = new Pt(), this.workerRequestTokenId = 0, this.workerRequestCompleted = !1, this.workerRequestValue = new od(), this.lastCursorPositionChangeTime = 0, this.renderDecorationsTimer = -1, this.runDelayer = this.toUnhook.add(new OI(25)), this.editor = t, this.providers = e, this.multiDocumentProviders = n, this.codeEditorService = s, this.textModelService = r, this.configurationService = o, this.logService = a, this._hasWordHighlights = v9c.bindTo(i), this._ignorePositionChangeEvent = !1, this.occurrencesHighlightEnablement = this.editor.getOption(82), this.occurrencesHighlightDelay = this.configurationService.getValue("editor.occurrencesHighlightDelay"), this.model = this.editor.getModel(), this.toUnhook.add(t.onDidChangeCursorPosition(l => {
      t.getModel().uri.toString() === "output:anysphere.cursor-always-local.Cursor%20Tab" && l.source !== "mouse" || this._ignorePositionChangeEvent || this.occurrencesHighlightEnablement !== "off" && this.runDelayer.trigger(() => {
        this._onPositionChanged(l);
      });
    })), this.toUnhook.add(t.onDidFocusEditorText(l => {
      this.occurrencesHighlightEnablement !== "off" && (this.workerRequest || this.runDelayer.trigger(() => {
        this._run();
      }));
    })), this.toUnhook.add(t.onDidChangeModelContent(l => {
      Ake(this.model.uri, "output") || this._stopAll();
    })), this.toUnhook.add(t.onDidChangeModel(l => {
      !l.newModelUrl && l.oldModelUrl ? this._stopSingular() : jP.query && this._run();
    })), this.toUnhook.add(t.onDidChangeConfiguration(l => {
      const c = this.editor.getOption(82);
      if (this.occurrencesHighlightEnablement !== c) switch (this.occurrencesHighlightEnablement = c, c) {
        case "off":
          this._stopAll();
          break;
        case "singleFile":
          this._stopAll(jP.query?.modelInfo?.modelURI);
          break;
        case "multiFile":
          jP.query && this._run(!0);
          break;
        default:
          console.warn("Unknown occurrencesHighlight setting value:", c);
          break;
      }
    })), this.toUnhook.add(this.configurationService.onDidChangeConfiguration(l => {
      if (l.affectsConfiguration("editor.occurrencesHighlightDelay")) {
        const c = o.getValue("editor.occurrencesHighlightDelay");
        this.occurrencesHighlightDelay !== c && (this.occurrencesHighlightDelay = c);
      }
    })), this.toUnhook.add(t.onDidBlurEditorWidget(() => {
      const l = this.codeEditorService.getFocusedCodeEditor();
      l ? l.getModel()?.uri.scheme === Mt.vscodeNotebookCell && this.editor.getModel()?.uri.scheme !== Mt.vscodeNotebookCell && this._stopAll() : this._stopAll();
    })), this.decorations = this.editor.createDecorationsCollection(), this.workerRequestTokenId = 0, this.workerRequest = null, this.workerRequestCompleted = !1, this.lastCursorPositionChangeTime = 0, this.renderDecorationsTimer = -1, jP.query && this._run();
  }
  hasDecorations() {
    return this.decorations.length > 0;
  }
  restore(t) {
    this.occurrencesHighlightEnablement !== "off" && (this.runDelayer.cancel(), this.runDelayer.trigger(() => {
      this._run(!1, t);
    }));
  }
  trigger() {
    this.runDelayer.cancel(), this._run(!1, 0);
  }
  stop() {
    this.occurrencesHighlightEnablement !== "off" && this._stopAll();
  }
  _getSortedHighlights() {
    return this.decorations.getRanges().sort(zt.compareRangesUsingStarts);
  }
  moveNext() {
    const t = this._getSortedHighlights(),
      n = (t.findIndex(r => r.containsPosition(this.editor.getPosition())) + 1) % t.length,
      i = t[n];
    try {
      this._ignorePositionChangeEvent = !0, this.editor.setPosition(i.getStartPosition()), this.editor.revealRangeInCenterIfOutsideViewport(i);
      const r = this._getWord();
      if (r) {
        const s = this.editor.getModel().getLineContent(i.startLineNumber);
        R8(`${s}, ${n + 1} of ${t.length} for '${r.word}'`);
      }
    } finally {
      this._ignorePositionChangeEvent = !1;
    }
  }
  moveBack() {
    const t = this._getSortedHighlights(),
      n = (t.findIndex(r => r.containsPosition(this.editor.getPosition())) - 1 + t.length) % t.length,
      i = t[n];
    try {
      this._ignorePositionChangeEvent = !0, this.editor.setPosition(i.getStartPosition()), this.editor.revealRangeInCenterIfOutsideViewport(i);
      const r = this._getWord();
      if (r) {
        const s = this.editor.getModel().getLineContent(i.startLineNumber);
        R8(`${s}, ${n + 1} of ${t.length} for '${r.word}'`);
      }
    } finally {
      this._ignorePositionChangeEvent = !1;
    }
  }
  _removeSingleDecorations() {
    if (!this.editor.hasModel()) return;
    const t = jP.storedDecorationIDs.get(this.editor.getModel().uri);
    t && (this.editor.removeDecorations(t), jP.storedDecorationIDs.delete(this.editor.getModel().uri), this.decorations.length > 0 && (this.decorations.clear(), this._hasWordHighlights.set(!1)));
  }
  _removeAllDecorations(t) {
    const e = this.codeEditorService.listCodeEditors(),
      n = [];
    for (const i of e) {
      if (!i.hasModel() || Xc(i.getModel().uri, t)) continue;
      const r = jP.storedDecorationIDs.get(i.getModel().uri);
      if (!r) continue;
      i.removeDecorations(r), n.push(i.getModel().uri);
      const s = QXe.get(i);
      s?.wordHighlighter && s.wordHighlighter.decorations.length > 0 && (s.wordHighlighter.decorations.clear(), s.wordHighlighter.workerRequest = null, s.wordHighlighter._hasWordHighlights.set(!1));
    }
    for (const i of n) jP.storedDecorationIDs.delete(i);
  }
  _stopSingular() {
    this._removeSingleDecorations(), this.editor.hasTextFocus() && (this.editor.getModel()?.uri.scheme !== Mt.vscodeNotebookCell && jP.query?.modelInfo?.modelURI.scheme !== Mt.vscodeNotebookCell ? (jP.query = null, this._run()) : jP.query?.modelInfo && (jP.query.modelInfo = null)), this.renderDecorationsTimer !== -1 && (clearTimeout(this.renderDecorationsTimer), this.renderDecorationsTimer = -1), this.workerRequest !== null && (this.workerRequest.cancel(), this.workerRequest = null), this.workerRequestCompleted || (this.workerRequestTokenId++, this.workerRequestCompleted = !0);
  }
  _stopAll(t) {
    this._removeAllDecorations(t), this.renderDecorationsTimer !== -1 && (clearTimeout(this.renderDecorationsTimer), this.renderDecorationsTimer = -1), this.workerRequest !== null && (this.workerRequest.cancel(), this.workerRequest = null), this.workerRequestCompleted || (this.workerRequestTokenId++, this.workerRequestCompleted = !0);
  }
  _onPositionChanged(t) {
    if (this.occurrencesHighlightEnablement === "off") {
      this._stopAll();
      return;
    }
    if (t.source !== "api" && t.reason !== 3) {
      this._stopAll();
      return;
    }
    this._run();
  }
  _getWord() {
    const t = this.editor.getSelection(),
      e = t.startLineNumber,
      n = t.startColumn;
    return this.model.isDisposed() ? null : this.model.getWordAtPosition({
      lineNumber: e,
      column: n
    });
  }
  getOtherModelsToHighlight(t) {
    if (!t) return [];
    if (t.uri.scheme === Mt.vscodeNotebookCell) {
      const r = [],
        s = this.codeEditorService.listCodeEditors();
      for (const o of s) {
        const a = o.getModel();
        a && a !== t && a.uri.scheme === Mt.vscodeNotebookCell && r.push(a);
      }
      return r;
    }
    const n = [],
      i = this.codeEditorService.listCodeEditors();
    for (const r of i) {
      if (!Gj(r)) continue;
      const s = r.getModel();
      s && t === s.modified && n.push(s.modified);
    }
    if (n.length) return n;
    if (this.occurrencesHighlightEnablement === "singleFile") return [];
    for (const r of i) {
      const s = r.getModel();
      s && s !== t && n.push(s);
    }
    return n;
  }
  async _run(t, e) {
    if (this.editor.hasTextFocus()) {
      const i = this.editor.getSelection();
      if (!i || i.startLineNumber !== i.endLineNumber) {
        jP.query = null, this._stopAll();
        return;
      }
      const r = i.startColumn,
        s = i.endColumn,
        o = this._getWord();
      if (!o || o.startColumn > r || o.endColumn < s) {
        jP.query = null, this._stopAll();
        return;
      }
      jP.query = {
        modelInfo: {
          modelURI: this.model.uri,
          selection: i
        }
      };
    } else if (!jP.query) {
      this._stopAll();
      return;
    }
    if (this.lastCursorPositionChangeTime = new Date().getTime(), Xc(this.editor.getModel().uri, jP.query.modelInfo?.modelURI)) {
      if (!t) {
        const o = this.decorations.getRanges();
        for (const a of o) if (a.containsPosition(this.editor.getPosition())) return;
      }
      this._stopAll(t ? this.model.uri : void 0);
      const i = ++this.workerRequestTokenId;
      this.workerRequestCompleted = !1;
      const r = this.getOtherModelsToHighlight(this.editor.getModel());
      if (!jP.query || !jP.query.modelInfo) return;
      const s = await this._tryCreateQueryModelReference(jP.query.modelInfo.modelURI);
      if (!s) return;
      try {
        this.workerRequest = this.computeWithModel(s.object.textEditorModel, jP.query.modelInfo.selection, r), this.workerRequest?.result.then(o => {
          i === this.workerRequestTokenId && (this.workerRequestCompleted = !0, this.workerRequestValue = o || [], this._beginRenderDecorations(e ?? this.occurrencesHighlightDelay));
        }, Sr);
      } catch (o) {
        this.logService.error("Unexpected error during occurrence request. Log: ", o);
      } finally {
        s.dispose();
      }
    } else if (this.model.uri.scheme === Mt.vscodeNotebookCell) {
      const i = ++this.workerRequestTokenId;
      if (this.workerRequestCompleted = !1, !jP.query || !jP.query.modelInfo) return;
      const r = await this._tryCreateQueryModelReference(jP.query.modelInfo.modelURI);
      if (!r) return;
      try {
        this.workerRequest = this.computeWithModel(r.object.textEditorModel, jP.query.modelInfo.selection, [this.model]), this.workerRequest?.result.then(s => {
          i === this.workerRequestTokenId && (this.workerRequestCompleted = !0, this.workerRequestValue = s || [], this._beginRenderDecorations(e ?? this.occurrencesHighlightDelay));
        }, Sr);
      } catch (s) {
        this.logService.error("Unexpected error during occurrence request. Log: ", s);
      } finally {
        r.dispose();
      }
    }
  }
  async _tryCreateQueryModelReference(t) {
    try {
      return await this.textModelService.createModelReference(t);
    } catch (e) {
      this.logService.trace("[wordHighlighter] could not resolve query model", t.toString(), e);
      return;
    }
  }
  computeWithModel(t, e, n) {
    return n.length ? T_E(this.multiDocumentProviders, t, e, this.editor.getOption(136), n) : C_E(this.providers, t, e, this.editor.getOption(136));
  }
  _beginRenderDecorations(t) {
    const e = new Date().getTime(),
      n = this.lastCursorPositionChangeTime + t;
    e >= n ? (this.renderDecorationsTimer = -1, this.renderDecorations()) : this.renderDecorationsTimer = setTimeout(() => {
      this.renderDecorations();
    }, n - e);
  }
  renderDecorations() {
    this.renderDecorationsTimer = -1;
    const t = this.codeEditorService.listCodeEditors();
    for (const e of t) {
      const n = QXe.get(e);
      if (!n) continue;
      const i = [],
        r = e.getModel()?.uri;
      if (r && this.workerRequestValue.has(r)) {
        const s = jP.storedDecorationIDs.get(r),
          o = this.workerRequestValue.get(r);
        if (o) for (const l of o) l.range && i.push({
          range: l.range,
          options: wvE(l.kind)
        });
        let a = [];
        e.changeDecorations(l => {
          a = l.deltaDecorations(s ?? [], i);
        }), jP.storedDecorationIDs = jP.storedDecorationIDs.set(r, a), i.length > 0 && (n.wordHighlighter?.decorations.set(i), n.wordHighlighter?._hasWordHighlights.set(!0));
      }
    }
    this.workerRequest = null;
  }
  dispose() {
    this._stopSingular(), this.toUnhook.dispose();
  }
};
jP.storedDecorationIDs = new od(), jP.query = null, jP = Ae([F(4, zh), F(5, Xu), F(6, fi), F(7, Ni)], jP);
var QXe = class extends at {
  static get(t) {
    return t.getContribution(QXe.ID);
  }
  constructor(t, e, n, i, r, s, o) {
    super(), this._wordHighlighter = null;
    const a = () => {
      t.hasModel() && !t.getModel().isTooLargeForTokenization() && t.getModel().uri.scheme !== Mt.accessibleView && (this._wordHighlighter = new jP(t, n.documentHighlightProvider, n.multiDocumentHighlightProvider, e, r, i, s, o));
    };
    this._register(t.onDidChangeModel(l => {
      this._wordHighlighter && (!l.newModelUrl && l.oldModelUrl?.scheme !== Mt.vscodeNotebookCell && this.wordHighlighter?.stop(), this._wordHighlighter.dispose(), this._wordHighlighter = null), a();
    })), a();
  }
  get wordHighlighter() {
    return this._wordHighlighter;
  }
  saveViewState() {
    return !!(this._wordHighlighter && this._wordHighlighter.hasDecorations());
  }
  moveNext() {
    this._wordHighlighter?.moveNext();
  }
  moveBack() {
    this._wordHighlighter?.moveBack();
  }
  restoreViewState(t) {
    this._wordHighlighter && t && this._wordHighlighter.restore(250);
  }
  stopHighlighting() {
    this._wordHighlighter?.stop();
  }
  dispose() {
    this._wordHighlighter && (this._wordHighlighter.dispose(), this._wordHighlighter = null), super.dispose();
  }
};
QXe.ID = "editor.contrib.wordHighlighter", QXe = Ae([F(1, Dr), F(2, Dd), F(3, Xu), F(4, zh), F(5, fi), F(6, Ni)], QXe);