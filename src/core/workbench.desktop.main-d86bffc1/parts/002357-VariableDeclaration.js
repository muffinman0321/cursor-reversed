var PRb = class {
    constructor(e, t, n, i) {
      this.tokenTypeIndex = e, this.tokenModifierSet = t, this.languageId = n, this.metadata = i, this.next = null;
    }
  },
  kLp = class tPt {
    constructor() {
      this._elementsCount = 0, this._currentLengthIndex = 0, this._currentLength = tPt._SIZES[this._currentLengthIndex], this._growCount = Math.round(this._currentLengthIndex + 1 < tPt._SIZES.length ? 2 / 3 * this._currentLength : 0), this._elements = [], tPt._nullOutEntries(this._elements, this._currentLength);
    }
    static _nullOutEntries(t, n) {
      for (let i = 0; i < n; i++) t[i] = null;
    }
    _hash2(t, n) {
      return (t << 5) - t + n | 0;
    }
    _hashFunc(t, n, i) {
      return this._hash2(this._hash2(t, n), i) % this._currentLength;
    }
    get(t, n, i) {
      const r = this._hashFunc(t, n, i);
      let s = this._elements[r];
      for (; s;) {
        if (s.tokenTypeIndex === t && s.tokenModifierSet === n && s.languageId === i) return s;
        s = s.next;
      }
      return null;
    }
    add(t, n, i, r) {
      if (this._elementsCount++, this._growCount !== 0 && this._elementsCount >= this._growCount) {
        const s = this._elements;
        this._currentLengthIndex++, this._currentLength = tPt._SIZES[this._currentLengthIndex], this._growCount = Math.round(this._currentLengthIndex + 1 < tPt._SIZES.length ? 2 / 3 * this._currentLength : 0), this._elements = [], tPt._nullOutEntries(this._elements, this._currentLength);
        for (const o of s) {
          let a = o;
          for (; a;) {
            const c = a.next;
            a.next = null, this._add(a), a = c;
          }
        }
      }
      this._add(new PRb(t, n, i, r));
    }
    _add(t) {
      const n = this._hashFunc(t.tokenTypeIndex, t.tokenModifierSet, t.languageId);
      t.next = this._elements[n], this._elements[n] = t;
    }
  };
kLp._SIZES = [3, 7, 13, 31, 61, 127, 251, 509, 1021, 2039, 4093, 8191, 16381, 32749, 65521, 131071, 262139, 524287, 1048573, 2097143];
var LRb = kLp;
I(), Lr(), ii(), Qt(), Gl(), wi(), Ir(), I(), Fo(), qn();
function wLp(e) {
  for (let t = 0, n = e.length; t < n; t += 4) {
    const i = e[t + 0],
      r = e[t + 1],
      s = e[t + 2],
      o = e[t + 3];
    e[t + 0] = o, e[t + 1] = s, e[t + 2] = r, e[t + 3] = i;
  }
}
function NRb(e) {
  const t = new Uint8Array(e.buffer, e.byteOffset, e.length * 4);
  return hts() || wLp(t), Ai.wrap(t);
}
function ORb(e) {
  const t = e.buffer;
  if (hts() || wLp(t), t.byteOffset % 4 === 0) return new Uint32Array(t.buffer, t.byteOffset, t.length / 4);
  {
    const n = new Uint8Array(t.byteLength);
    return n.set(t), new Uint32Array(n.buffer, n.byteOffset, n.length / 4);
  }
}
function CLp(e) {
  const t = new Uint32Array(FRb(e));
  let n = 0;
  if (t[n++] = e.id, e.type === "full") t[n++] = 1, t[n++] = e.data.length, t.set(e.data, n), n += e.data.length;else {
    t[n++] = 2, t[n++] = e.deltas.length;
    for (const i of e.deltas) t[n++] = i.start, t[n++] = i.deleteCount, i.data ? (t[n++] = i.data.length, t.set(i.data, n), n += i.data.length) : t[n++] = 0;
  }
  return NRb(t);
}
function FRb(e) {
  let t = 0;
  if (t += 2, e.type === "full") t += 1 + e.data.length;else {
    t += 1, t += 3 * e.deltas.length;
    for (const n of e.deltas) n.data && (t += n.data.length);
  }
  return t;
}
function TLp(e) {
  const t = ORb(e);
  let n = 0;
  const i = t[n++];
  if (t[n++] === 1) {
    const a = t[n++],
      c = t.subarray(n, n + a);
    return n += a, {
      id: i,
      type: "full",
      data: c
    };
  }
  const s = t[n++],
    o = [];
  for (let a = 0; a < s; a++) {
    const c = t[n++],
      l = t[n++],
      u = t[n++];
    let h;
    u > 0 && (h = t.subarray(n, n + u), n += u), o[a] = {
      start: c,
      deleteCount: l,
      data: h
    };
  }
  return {
    id: i,
    type: "delta",
    deltas: o
  };
}
rr(), Ih();
function cfr(e) {
  return e && !!e.data;
}
function ELp(e) {
  return e && Array.isArray(e.edits);
}
var BRb = class {
  constructor(e, t, n) {
    this.provider = e, this.tokens = t, this.error = n;
  }
};
function ILp(e, t) {
  return e.has(t);
}
function URb(e, t) {
  const n = e.orderedGroups(t);
  return n.length > 0 ? n[0] : [];
}
async function xLp(e, t, n, i, r) {
  const s = URb(e, t),
    o = await Promise.all(s.map(async a => {
      let c,
        l = null;
      try {
        c = await a.provideDocumentSemanticTokens(t, a === n ? i : null, r);
      } catch (u) {
        l = u, c = null;
      }
      return (!c || !cfr(c) && !ELp(c)) && (c = null), new BRb(a, c, l);
    }));
  for (const a of o) {
    if (a.error) throw a.error;
    if (a.tokens) return a;
  }
  return o.length > 0 ? o[0] : null;
}
function $Rb(e, t) {
  const n = e.orderedGroups(t);
  return n.length > 0 ? n[0] : null;
}
var HRb = class {
  constructor(e, t) {
    this.provider = e, this.tokens = t;
  }
};
function WRb(e, t) {
  return e.has(t);
}
function ALp(e, t) {
  const n = e.orderedGroups(t);
  return n.length > 0 ? n[0] : [];
}
async function rKo(e, t, n, i) {
  const r = ALp(e, t),
    s = await Promise.all(r.map(async o => {
      let a;
      try {
        a = await o.provideDocumentRangeSemanticTokens(t, n, i);
      } catch (c) {
        s1(c), a = null;
      }
      return (!a || !cfr(a)) && (a = null), new HRb(o, a);
    }));
  for (const o of s) if (o.tokens) return o;
  return s.length > 0 ? s[0] : null;
}
xi.registerCommand("_provideDocumentSemanticTokensLegend", async (e, ...t) => {
  const [n] = t;
  Pm(n instanceof Ae);
  const i = e.get(yc).getModel(n);
  if (!i) return;
  const {
      documentSemanticTokensProvider: r
    } = e.get(sl),
    s = $Rb(r, i);
  return s ? s[0].getLegend() : e.get(Wn).executeCommand("_provideDocumentRangeSemanticTokensLegend", n);
}), xi.registerCommand("_provideDocumentSemanticTokens", async (e, ...t) => {
  const [n] = t;
  Pm(n instanceof Ae);
  const i = e.get(yc).getModel(n);
  if (!i) return;
  const {
    documentSemanticTokensProvider: r
  } = e.get(sl);
  if (!ILp(r, i)) return e.get(Wn).executeCommand("_provideDocumentRangeSemanticTokens", n, i.getFullModelRange());
  const s = await xLp(r, i, null, null, ur.None);
  if (!s) return;
  const {
    provider: o,
    tokens: a
  } = s;
  if (!a || !cfr(a)) return;
  const c = CLp({
    id: 0,
    type: "full",
    data: a.data
  });
  return a.resultId && o.releaseDocumentSemanticTokens(a.resultId), c;
}), xi.registerCommand("_provideDocumentRangeSemanticTokensLegend", async (e, ...t) => {
  const [n, i] = t;
  Pm(n instanceof Ae);
  const r = e.get(yc).getModel(n);
  if (!r) return;
  const {
      documentRangeSemanticTokensProvider: s
    } = e.get(sl),
    o = ALp(s, r);
  if (o.length === 0) return;
  if (o.length === 1) return o[0].getLegend();
  if (!i || !_t.isIRange(i)) return console.warn("provideDocumentRangeSemanticTokensLegend might be out-of-sync with provideDocumentRangeSemanticTokens unless a range argument is passed in"), o[0].getLegend();
  const a = await rKo(s, r, _t.lift(i), ur.None);
  if (a) return a.provider.getLegend();
}), xi.registerCommand("_provideDocumentRangeSemanticTokens", async (e, ...t) => {
  const [n, i] = t;
  Pm(n instanceof Ae), Pm(_t.isIRange(i));
  const r = e.get(yc).getModel(n);
  if (!r) return;
  const {
      documentRangeSemanticTokensProvider: s
    } = e.get(sl),
    o = await rKo(s, r, _t.lift(i), ur.None);
  if (!(!o || !o.tokens)) return CLp({
    id: 0,
    type: "full",
    data: o.tokens.data
  });
}), Tve(), sR(), Ih(), I(), nt();
var lfr = vn("semanticTokensStylingService");
lc(), I();
var ufr = "editor.semanticHighlighting";
function dfr(e, t, n) {
  const i = n.getValue(ufr, {
    overrideIdentifier: e.getLanguageId(),
    resource: e.uri
  })?.enabled;
  return typeof i == "boolean" ? i : t.getColorTheme().semanticHighlighting;
}
var sKo = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._watchers = new $c(), this._providerChangeListeners = this._register(new We());
    const o = s.documentSemanticTokensProvider,
      a = h => {
        this._watchers.get(h.uri)?.dispose(), this._watchers.set(h.uri, new pIe(h, e, n, r, s));
      },
      c = (h, p) => {
        p.dispose(), this._watchers.delete(h.uri);
      },
      l = () => {
        for (const h of t.getModels()) {
          const p = this._watchers.get(h.uri);
          dfr(h, n, i) ? p || a(h) : p && c(h, p);
        }
      },
      u = () => {
        this._providerChangeListeners.clear();
        for (const h of o.allNoModel()) typeof h.onDidChange == "function" && this._providerChangeListeners.add(h.onDidChange(() => {
          for (const p of this._watchers.values()) p.handleProviderDidChange(h);
        }));
      };
    t.getModels().forEach(h => {
      dfr(h, n, i) && a(h);
    }), this._register(t.onModelAdded(h => {
      dfr(h, n, i) && a(h);
    })), this._register(t.onModelRemoved(h => {
      const p = this._watchers.get(h.uri);
      p && c(h, p);
    })), this._register(i.onDidChangeConfiguration(h => {
      h.affectsConfiguration(ufr) && l();
    })), this._register(n.onDidColorThemeChange(l)), u(), this._register(o.onDidChange(() => {
      u();
      for (const h of this._watchers.values()) h.handleRegistryChange();
    }));
  }
  dispose() {
    Oo(this._watchers.values()), this._watchers.clear(), super.dispose();
  }
};
sKo = re([C(0, lfr), C(1, yc), C(2, Gr), C(3, qt), C(4, Cee), C(5, sl)], sKo);
var pIe = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._semanticTokensStylingService = t, this._relevantProviders = new Set(), this._isDisposed = !1, this._model = e, this._provider = r.documentSemanticTokensProvider, this._debounceInformation = i.for(this._provider, "DocumentSemanticTokens", {
      min: pIe.REQUEST_MIN_DELAY,
      max: pIe.REQUEST_MAX_DELAY
    }), this._fetchDocumentSemanticTokens = this._register(new sc(() => this._fetchDocumentSemanticTokensNow(), pIe.REQUEST_MIN_DELAY)), this._currentDocumentResponse = null, this._currentDocumentRequestCancellationTokenSource = null, this._providersChangedDuringRequest = !1, this._updateRelevantProviders(), this._register(this._model.onDidChangeContent(() => {
      this._fetchDocumentSemanticTokens.isScheduled() || this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
    })), this._register(this._model.onDidChangeAttached(() => {
      this._fetchDocumentSemanticTokens.isScheduled() || this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
    })), this._register(this._model.onDidChangeLanguage(() => {
      this._currentDocumentResponse && (this._currentDocumentResponse.dispose(), this._currentDocumentResponse = null), this._currentDocumentRequestCancellationTokenSource && (this._currentDocumentRequestCancellationTokenSource.cancel(), this._currentDocumentRequestCancellationTokenSource = null), this._setDocumentSemanticTokens(null, null, null, []), this._updateRelevantProviders(), this._fetchDocumentSemanticTokens.schedule(0);
    })), this._register(n.onDidColorThemeChange(s => {
      this._setDocumentSemanticTokens(null, null, null, []), this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
    })), this._fetchDocumentSemanticTokens.schedule(0);
  }
  handleRegistryChange() {
    this._updateRelevantProviders(), this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
  }
  handleProviderDidChange(e) {
    if (this._relevantProviders.has(e)) {
      if (this._currentDocumentRequestCancellationTokenSource) {
        this._providersChangedDuringRequest = !0;
        return;
      }
      this._fetchDocumentSemanticTokens.schedule(0);
    }
  }
  _updateRelevantProviders() {
    this._relevantProviders = new Set(this._provider.all(this._model));
  }
  dispose() {
    this._currentDocumentResponse && (this._currentDocumentResponse.dispose(), this._currentDocumentResponse = null), this._currentDocumentRequestCancellationTokenSource && (this._currentDocumentRequestCancellationTokenSource.cancel(), this._currentDocumentRequestCancellationTokenSource = null), this._setDocumentSemanticTokens(null, null, null, []), this._isDisposed = !0, super.dispose();
  }
  _fetchDocumentSemanticTokensNow() {
    if (this._currentDocumentRequestCancellationTokenSource) return;
    if (!ILp(this._provider, this._model)) {
      this._currentDocumentResponse && this._model.tokenization.setSemanticTokens(null, !1);
      return;
    }
    if (!this._model.isAttachedToEditor()) return;
    const e = new So(),
      t = this._currentDocumentResponse ? this._currentDocumentResponse.provider : null,
      n = this._currentDocumentResponse && this._currentDocumentResponse.resultId || null,
      i = xLp(this._provider, this._model, t, n, e.token);
    this._currentDocumentRequestCancellationTokenSource = e, this._providersChangedDuringRequest = !1;
    const r = [],
      s = this._model.onDidChangeContent(a => {
        r.push(a);
      }),
      o = new Dk(!1);
    i.then(a => {
      if (this._debounceInformation.update(this._model, o.elapsed()), this._currentDocumentRequestCancellationTokenSource = null, s.dispose(), !a) this._setDocumentSemanticTokens(null, null, null, r);else {
        const {
            provider: c,
            tokens: l
          } = a,
          u = this._semanticTokensStylingService.getStyling(c);
        this._setDocumentSemanticTokens(c, l || null, u, r);
      }
    }, a => {
      a && (Ia(a) || typeof a.message == "string" && a.message.indexOf("busy") !== -1) || Vr(a), this._currentDocumentRequestCancellationTokenSource = null, s.dispose(), (r.length > 0 || this._providersChangedDuringRequest) && (this._fetchDocumentSemanticTokens.isScheduled() || this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model)));
    });
  }
  static _copy(e, t, n, i, r) {
    r = Math.min(r, n.length - i, e.length - t);
    for (let s = 0; s < r; s++) n[i + s] = e[t + s];
  }
  _setDocumentSemanticTokens(e, t, n, i) {
    const r = this._currentDocumentResponse,
      s = () => {
        (i.length > 0 || this._providersChangedDuringRequest) && !this._fetchDocumentSemanticTokens.isScheduled() && this._fetchDocumentSemanticTokens.schedule(this._debounceInformation.get(this._model));
      };
    if (this._currentDocumentResponse && (this._currentDocumentResponse.dispose(), this._currentDocumentResponse = null), this._isDisposed) {
      e && t && e.releaseDocumentSemanticTokens(t.resultId);
      return;
    }
    if (!e || !n) {
      this._model.tokenization.setSemanticTokens(null, !1);
      return;
    }
    if (!t) {
      this._model.tokenization.setSemanticTokens(null, !0), s();
      return;
    }
    if (ELp(t)) {
      if (!r) {
        this._model.tokenization.setSemanticTokens(null, !0);
        return;
      }
      if (t.edits.length === 0) t = {
        resultId: t.resultId,
        data: r.data
      };else {
        let o = 0;
        for (const h of t.edits) o += (h.data ? h.data.length : 0) - h.deleteCount;
        const a = r.data,
          c = new Uint32Array(a.length + o);
        let l = a.length,
          u = c.length;
        for (let h = t.edits.length - 1; h >= 0; h--) {
          const p = t.edits[h];
          if (p.start > a.length) {
            n.warnInvalidEditStart(r.resultId, t.resultId, h, p.start, a.length), this._model.tokenization.setSemanticTokens(null, !0);
            return;
          }
          const g = l - (p.start + p.deleteCount);
          g > 0 && (pIe._copy(a, l - g, c, u - g, g), u -= g), p.data && (pIe._copy(p.data, 0, c, u - p.data.length, p.data.length), u -= p.data.length), l = p.start;
        }
        l > 0 && pIe._copy(a, 0, c, 0, l), t = {
          resultId: t.resultId,
          data: c
        };
      }
    }
    if (cfr(t)) {
      this._currentDocumentResponse = new GRb(e, t.resultId, t.data);
      const o = SLp(t, n, this._model.getLanguageId());
      if (i.length > 0) for (const a of i) for (const c of o) for (const l of a.changes) c.applyEdit(l.range, l.text);
      this._model.tokenization.setSemanticTokens(o, !0);
    } else this._model.tokenization.setSemanticTokens(null, !0);
    s();
  }
};
pIe.REQUEST_MIN_DELAY = 300, pIe.REQUEST_MAX_DELAY = 2e3, pIe = re([C(1, lfr), C(2, Gr), C(3, Cee), C(4, sl)], pIe);
var GRb = class {
  constructor(e, t, n) {
    this.provider = e, this.resultId = t, this.data = n;
  }
  dispose() {
    this.provider.releaseDocumentSemanticTokens(this.resultId);
  }
};
aHn(sKo), I(), gn(), we(), Cc(), Sn(), us(), Tve(), sR(), Ih();
var BIt = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this._semanticTokensStylingService = t, this._themeService = n, this._configurationService = i, this._editor = e, this._provider = s.documentRangeSemanticTokensProvider, this._debounceInformation = r.for(this._provider, "DocumentRangeSemanticTokens", {
      min: 100,
      max: 500
    }), this._tokenizeViewport = this._register(new sc(() => this._tokenizeViewportNow(), 100)), this._outstandingRequests = [];
    const o = () => {
      this._editor.hasModel() && this._tokenizeViewport.schedule(this._debounceInformation.get(this._editor.getModel()));
    };
    this._register(this._editor.onDidScrollChange(() => {
      o();
    })), this._register(this._editor.onDidChangeModel(() => {
      this._cancelAll(), o();
    })), this._register(this._editor.onDidChangeModelContent(a => {
      this._cancelAll(), o();
    })), this._register(this._provider.onDidChange(() => {
      this._cancelAll(), o();
    })), this._register(this._configurationService.onDidChangeConfiguration(a => {
      a.affectsConfiguration(ufr) && (this._cancelAll(), o());
    })), this._register(this._themeService.onDidColorThemeChange(() => {
      this._cancelAll(), o();
    })), o();
  }
  static get(e) {
    return e.getContribution(BIt.ID);
  }
  _cancelAll() {
    for (const e of this._outstandingRequests) e.cancel();
    this._outstandingRequests = [];
  }
  _removeOutstandingRequest(e) {
    for (let t = 0, n = this._outstandingRequests.length; t < n; t++) if (this._outstandingRequests[t] === e) {
      this._outstandingRequests.splice(t, 1);
      return;
    }
  }
  _tokenizeViewportNow() {
    if (!this._editor.hasModel()) return;
    const e = this._editor.getModel();
    if (e.tokenization.hasCompleteSemanticTokens()) return;
    if (!dfr(e, this._themeService, this._configurationService)) {
      e.tokenization.hasSomeSemanticTokens() && e.tokenization.setSemanticTokens(null, !1);
      return;
    }
    if (!WRb(this._provider, e)) {
      e.tokenization.hasSomeSemanticTokens() && e.tokenization.setSemanticTokens(null, !1);
      return;
    }
    const t = this._editor.getVisibleRangesPlusViewportAboveBelow();
    this._outstandingRequests = this._outstandingRequests.concat(t.map(n => this._requestRange(e, n)));
  }
  _requestRange(e, t) {
    const n = e.getVersionId(),
      i = Vb(s => Promise.resolve(rKo(this._provider, e, t, s))),
      r = new Dk(!1);
    return i.then(s => {
      if (this._debounceInformation.update(e, r.elapsed()), !s || !s.tokens || e.isDisposed() || e.getVersionId() !== n) return;
      const {
          provider: o,
          tokens: a
        } = s,
        c = this._semanticTokensStylingService.getStyling(o);
      e.tokenization.setPartialSemanticTokens(t, SLp(a, c, e.getLanguageId()));
    }).then(() => this._removeOutstandingRequest(i), () => this._removeOutstandingRequest(i)), i;
  }
};
BIt.ID = "editor.contrib.viewportSemanticTokens", BIt = re([C(1, lfr), C(2, Gr), C(3, qt), C(4, Cee), C(5, sl)], BIt), vp(BIt.ID, BIt, 1), I(), br(), Lr(), ii(), Hr(), we(), Cc(), ya(), rr(), vf(), wd(), I(), jy(), Ls(), rr();
var jRb = class {
  constructor(e = !0) {
    this.selectSubwords = e;
  }
  provideSelectionRanges(e, t) {
    const n = [];
    for (const i of t) {
      const r = [];
      n.push(r), this.selectSubwords && this._addInWordRanges(r, e, i), this._addWordRanges(r, e, i), this._addWhitespaceLine(r, e, i), r.push({
        range: e.getFullModelRange()
      });
    }
    return n;
  }
  _addInWordRanges(e, t, n) {
    const i = t.getWordAtPosition(n);
    if (!i) return;
    const {
        word: r,
        startColumn: s
      } = i,
      o = n.column - s;
    let a = o,
      c = o,
      l = 0;
    for (; a >= 0; a--) {
      const u = r.charCodeAt(a);
      if (a !== o && (u === Cn.Underline || u === Cn.Dash)) break;
      if (HKe(u) && $fe(l)) break;
      l = u;
    }
    for (a += 1; c < r.length; c++) {
      const u = r.charCodeAt(c);
      if ($fe(u) && HKe(l)) break;
      if (u === Cn.Underline || u === Cn.Dash) break;
      l = u;
    }
    a < c && e.push({
      range: new _t(n.lineNumber, s + a, n.lineNumber, s + c)
    });
  }
  _addWordRanges(e, t, n) {
    const i = t.getWordAtPosition(n);
    i && e.push({
      range: new _t(n.lineNumber, i.startColumn, n.lineNumber, i.endColumn)
    });
  }
  _addWhitespaceLine(e, t, n) {
    t.getLineLength(n.lineNumber) > 0 && t.getLineFirstNonWhitespaceColumn(n.lineNumber) === 0 && t.getLineLastNonWhitespaceColumn(n.lineNumber) === 0 && e.push({
      range: new _t(n.lineNumber, 1, n.lineNumber, t.getLineMaxColumn(n.lineNumber))
    });
  }
};
ut(), ni(), wi(), Ih(), jl(), Ir(), Qt();
var VRb = class SQm {
    constructor(t, n) {
      this.index = t, this.ranges = n;
    }
    mov(t) {
      const n = this.index + (t ? 1 : -1);
      if (n < 0 || n >= this.ranges.length) return this;
      const i = new SQm(n, this.ranges);
      return i.ranges[n].equalsRange(this.ranges[this.index]) ? i.mov(t) : i;
    }
  },
  UIt = class extends Ee {
    constructor(e, t) {
      super(), this._editor = e, this._languageFeaturesService = t, this._selectionListener = this._register(new on()), this._ignoreSelection = !1;
    }
    static get(e) {
      return e.getContribution(UIt.ID);
    }
    async run(e) {
      if (!this._editor.hasModel()) return;
      const t = this._editor.getSelections(),
        n = this._editor.getModel();
      if (this._state || (await MLp(this._languageFeaturesService.selectionRangeProvider, n, t.map(r => r.getPosition()), this._editor.getOption(118), ur.None).then(r => {
        if (!(!iy(r) || r.length !== t.length) && !(!this._editor.hasModel() || !nh(this._editor.getSelections(), t, (s, o) => s.equalsSelection(o)))) {
          for (let s = 0; s < r.length; s++) r[s] = r[s].filter(o => o.containsPosition(t[s].getStartPosition()) && o.containsPosition(t[s].getEndPosition())), r[s].unshift(t[s]);
          this._state = r.map(s => new VRb(0, s)), this._selectionListener.value = this._editor.onDidChangeCursorPosition(() => {
            this._ignoreSelection || (this._selectionListener.clear(), this._state = void 0);
          });
        }
      })), !this._state) return;
      this._state = this._state.map(r => r.mov(e));
      const i = this._state.map(r => Ja.fromPositions(r.ranges[r.index].getStartPosition(), r.ranges[r.index].getEndPosition()));
      this._ignoreSelection = !0;
      try {
        this._editor.setSelections(i);
      } finally {
        this._ignoreSelection = !1;
      }
    }
  };
UIt.ID = "editor.contrib.smartSelectController", UIt = re([C(1, sl)], UIt);
var RLp = class extends Ka {
    constructor(e, t) {
      super(t), this._forward = e;
    }
    async run(e, t) {
      const n = UIt.get(t);
      n && (await n.run(this._forward));
    }
  },
  qRb = class extends RLp {
    constructor() {
      super(!0, {
        id: "editor.action.smartSelect.expand",
        label: De(1534, "Expand Selection"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.Shift | Me.Alt | ve.RightArrow,
          mac: {
            primary: Me.CtrlCmd | Me.WinCtrl | Me.Shift | ve.RightArrow,
            secondary: [Me.WinCtrl | Me.Shift | ve.RightArrow]
          },
          weight: 100
        },
        menuOpts: {
          menuId: Le.MenubarSelectionMenu,
          group: "1_basic",
          title: k(1532, null),
          order: 2
        }
      });
    }
  };
xi.registerCommandAlias("editor.action.smartSelect.grow", "editor.action.smartSelect.expand");
var zRb = class extends RLp {
  constructor() {
    super(!1, {
      id: "editor.action.smartSelect.shrink",
      label: De(1535, "Shrink Selection"),
      precondition: void 0,
      kbOpts: {
        kbExpr: mn.editorTextFocus,
        primary: Me.Shift | Me.Alt | ve.LeftArrow,
        mac: {
          primary: Me.CtrlCmd | Me.WinCtrl | Me.Shift | ve.LeftArrow,
          secondary: [Me.WinCtrl | Me.Shift | ve.LeftArrow]
        },
        weight: 100
      },
      menuOpts: {
        menuId: Le.MenubarSelectionMenu,
        group: "1_basic",
        title: k(1533, null),
        order: 3
      }
    });
  }
};
vp(UIt.ID, UIt, 4), vo(qRb), vo(zRb);
async function MLp(e, t, n, i, r) {
  const s = e.all(t).concat(new jRb(i.selectSubwords));
  s.length === 1 && s.unshift(new FDp());
  const o = [],
    a = [];
  for (const c of s) o.push(Promise.resolve(c.provideSelectionRanges(t, n, r)).then(l => {
    if (iy(l) && l.length === n.length) for (let u = 0; u < n.length; u++) {
      a[u] || (a[u] = []);
      for (const h of l[u]) _t.isIRange(h.range) && _t.containsPosition(h.range, n[u]) && a[u].push(_t.lift(h.range));
    }
  }, s1));
  return await Promise.all(o), a.map(c => {
    if (c.length === 0) return [];
    c.sort((p, g) => Yn.isBefore(p.getStartPosition(), g.getStartPosition()) ? 1 : Yn.isBefore(g.getStartPosition(), p.getStartPosition()) || Yn.isBefore(p.getEndPosition(), g.getEndPosition()) ? -1 : Yn.isBefore(g.getEndPosition(), p.getEndPosition()) ? 1 : 0);
    const l = [];
    let u;
    for (const p of c) (!u || _t.containsRange(p, u) && !_t.equalsRange(p, u)) && (l.push(p), u = p);
    if (!i.selectLeadingAndTrailingWhitespace) return l;
    const h = [l[0]];
    for (let p = 1; p < l.length; p++) {
      const g = l[p - 1],
        f = l[p];
      if (f.startLineNumber !== g.startLineNumber || f.endLineNumber !== g.endLineNumber) {
        const v = new _t(g.startLineNumber, t.getLineFirstNonWhitespaceColumn(g.startLineNumber), g.endLineNumber, t.getLineLastNonWhitespaceColumn(g.endLineNumber));
        v.containsRange(g) && !v.equalsRange(g) && f.containsRange(v) && !f.equalsRange(v) && h.push(v);
        const b = new _t(g.startLineNumber, 1, g.endLineNumber, t.getLineMaxColumn(g.endLineNumber));
        b.containsRange(g) && !b.equalsRange(v) && f.containsRange(b) && !f.equalsRange(b) && h.push(b);
      }
      h.push(f);
    }
    return h;
  });
}
xi.registerCommand("_executeSelectionRangeProvider", async function (e, ...t) {
  const [n, i] = t;
  Pm(Ae.isUri(n));
  const r = e.get(sl).selectionRangeProvider,
    s = await e.get(wc).createModelReference(n);
  try {
    return MLp(r, s.object.textEditorModel, i, {
      selectLeadingAndTrailingWhitespace: !0,
      selectSubwords: !0
    }, ur.None);
  } finally {
    s.dispose();
  }
}), I(), Cc(), I(), Hr(), Cc(), ut(), Uu(), ni(), Sn(), dn(), wd();
var KRb = class extends bx {
    constructor() {
      super({
        id: "editor.action.toggleStickyScroll",
        title: {
          ...De(1582, "Toggle Editor Sticky Scroll"),
          mnemonicTitle: k(1578, null)
        },
        metadata: {
          description: De(1583, "Toggle/enable the editor sticky scroll which shows the nested scopes at the top of the viewport")
        },
        category: Kn.View,
        toggled: {
          condition: he.equals("config.editor.stickyScroll.enabled", !0),
          title: k(1579, null),
          mnemonicTitle: k(1580, null)
        },
        menu: [{
          id: Le.CommandPalette
        }, {
          id: Le.MenubarAppearanceMenu,
          group: "4_editor",
          order: 3
        }, {
          id: Le.StickyScrollContext
        }]
      });
    }
    async runEditorCommand(e, t) {
      const n = e.get(qt),
        i = !n.getValue("editor.stickyScroll.enabled"),
        r = Oae.get(t)?.isFocused();
      n.updateValue("editor.stickyScroll.enabled", i), r && t.focus();
    }
  },
  hfr = 100,
  YRb = class extends bx {
    constructor() {
      super({
        id: "editor.action.focusStickyScroll",
        title: {
          ...De(1584, "Focus Editor Sticky Scroll"),
          mnemonicTitle: k(1581, null)
        },
        precondition: he.and(he.has("config.editor.stickyScroll.enabled"), mn.stickyScrollVisible),
        menu: [{
          id: Le.CommandPalette
        }]
      });
    }
    runEditorCommand(e, t) {
      Oae.get(t)?.focus();
    }
  },
  XRb = class extends bx {
    constructor() {
      super({
        id: "editor.action.selectNextStickyScrollLine",
        title: De(1585, "Select the next editor sticky scroll line"),
        precondition: mn.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: hfr,
          primary: ve.DownArrow
        }
      });
    }
    runEditorCommand(e, t) {
      Oae.get(t)?.focusNext();
    }
  },
  ZRb = class extends bx {
    constructor() {
      super({
        id: "editor.action.selectPreviousStickyScrollLine",
        title: De(1586, "Select the previous sticky scroll line"),
        precondition: mn.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: hfr,
          primary: ve.UpArrow
        }
      });
    }
    runEditorCommand(e, t) {
      Oae.get(t)?.focusPrevious();
    }
  },
  QRb = class extends bx {
    constructor() {
      super({
        id: "editor.action.goToFocusedStickyScrollLine",
        title: De(1587, "Go to the focused sticky scroll line"),
        precondition: mn.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: hfr,
          primary: ve.Enter
        }
      });
    }
    runEditorCommand(e, t) {
      Oae.get(t)?.goToFocused();
    }
  },
  JRb = class extends bx {
    constructor() {
      super({
        id: "editor.action.selectEditor",
        title: De(1588, "Select Editor"),
        precondition: mn.stickyScrollFocused.isEqualTo(!0),
        keybinding: {
          weight: hfr,
          primary: ve.Escape
        }
      });
    }
    runEditorCommand(e, t) {
      Oae.get(t)?.selectEditor();
    }
  };
ni(), vp(Oae.ID, Oae, 1), Ye(KRb), Ye(YRb), Ye(ZRb), Ye(XRb), Ye(QRb), Ye(JRb), I(), Lr(), Ky(), Ag(), we(), kd(), rr(), Ih(), Lp(), fv(), cgt();
var eMb = class {
    constructor(e, t, n, i, r, s, o) {
      this.range = e, this.insertText = t, this.filterText = n, this.additionalTextEdits = i, this.command = r, this.action = s, this.completion = o;
    }
  },
  oKo = class extends tyi {
    constructor(e, t, n, i, r, s) {
      super(r.disposable), this.model = e, this.line = t, this.word = n, this.completionModel = i, this._suggestMemoryService = s;
    }
    canBeReused(e, t, n) {
      return this.model === e && this.line === t && this.word.word.length > 0 && this.word.startColumn === n.startColumn && this.word.endColumn < n.endColumn && this.completionModel.getIncompleteProvider().size === 0;
    }
    get items() {
      const e = [],
        {
          items: t
        } = this.completionModel,
        n = this._suggestMemoryService.select(this.model, {
          lineNumber: this.line,
          column: this.word.endColumn + this.completionModel.lineContext.characterCountDelta
        }, t),
        i = ba.slice(t, n),
        r = ba.slice(t, 0, n);
      let s = 5;
      for (const o of ba.concat(i, r)) {
        if (o.score === LV.Default) continue;
        const a = new _t(o.editStart.lineNumber, o.editStart.column, o.editInsertEnd.lineNumber, o.editInsertEnd.column + this.completionModel.lineContext.characterCountDelta),
          c = o.completion.insertTextRules && o.completion.insertTextRules & 4 ? {
            snippet: o.completion.insertText
          } : o.completion.insertText;
        e.push(new eMb(a, c, o.filterTextLow ?? o.labelLow, o.completion.additionalTextEdits, o.completion.command, o.completion.action, o)), s-- >= 0 && o.resolve(ur.None);
      }
      return e;
    }
  };
oKo = re([C(5, Vgr)], oKo);
var aKo = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._languageFeatureService = e, this._clipboardService = t, this._suggestMemoryService = n, this._editorService = i, this._store.add(e.inlineCompletionsProvider.register("*", this));
  }
  async provideInlineCompletions(e, t, n, i) {
    if (n.selectedSuggestionInfo) return;
    let r;
    for (const p of this._editorService.listCodeEditors()) if (p.getModel() === e) {
      r = p;
      break;
    }
    if (!r) return;
    const s = r.getOption(94);
    if (EQt.isAllOff(s)) return;
    e.tokenization.tokenizeIfCheap(t.lineNumber);
    const o = e.tokenization.getLineTokens(t.lineNumber),
      a = o.getStandardTokenType(o.findTokenIndexAtOffset(Math.max(t.column - 1 - 1, 0)));
    if (EQt.valueFor(s, a) !== "inline") return;
    let c = e.getWordAtPosition(t),
      l;
    if (c?.word || (l = this._getTriggerCharacterInfo(e, t)), !c?.word && !l || (c || (c = e.getWordUntilPosition(t)), c.endColumn !== t.column)) return;
    let u;
    const h = e.getValueInRange(new _t(t.lineNumber, 1, t.lineNumber, t.column));
    if (!l && this._lastResult?.canBeReused(e, t.lineNumber, c)) {
      const p = new UDp(h, t.column - this._lastResult.word.endColumn);
      this._lastResult.completionModel.lineContext = p, this._lastResult.acquire(), u = this._lastResult;
    } else {
      const p = await Vfe(GT("suggest.provideSuggestionItems"), async () => await Bgr(this._languageFeatureService.completionProvider, e, t, new Ogr(void 0, vHn.createSuggestFilter(r).itemKind, l?.providers), l && {
        triggerKind: 1,
        triggerCharacter: l.ch
      }, i));
      let g;
      p.needsClipboard && (g = await this._clipboardService.readText());
      const f = new $Dp(p.items, t.column, new UDp(h, 0), BDp.None, r.getOption(123), r.getOption(117), {
        boostFullMatch: !1,
        firstMatchCanBeWeak: !1
      }, g);
      u = new oKo(e, t.lineNumber, c, f, p, this._suggestMemoryService);
    }
    return this._lastResult = u, u;
  }
  handleItemDidShow(e, t) {
    t.completion.resolve(ur.None);
  }
  freeInlineCompletions(e) {
    e.release();
  }
  _getTriggerCharacterInfo(e, t) {
    const n = e.getValueInRange(_t.fromPositions({
        lineNumber: t.lineNumber,
        column: t.column - 1
      }, t)),
      i = new Set();
    for (const r of this._languageFeatureService.completionProvider.all(e)) r.triggerCharacters?.includes(n) && i.add(r);
    if (i.size !== 0) return {
      providers: i,
      ch: n
    };
  }
};
aKo = re([C(0, sl), C(1, Fu), C(2, Vgr), C(3, ic)], aKo), aHn(aKo), I(), sR(), Cc(), ut();
var tMb = class extends Ka {
  constructor() {
    super({
      id: "editor.action.forceRetokenize",
      label: De(1666, "Developer: Force Retokenize"),
      precondition: void 0
    });
  }
  run(e, t) {
    if (!t.hasModel()) return;
    const n = t.getModel();
    n.tokenization.resetTokenization();
    const i = new Dk();
    n.tokenization.forceTokenization(n.getLineCount()), i.stop(), console.log(`tokenization took ${i.elapsed()}`);
  }
};
vo(tMb), I(), gS(), Hr(), Qyn(), ut(), ni();
var DLp = class kQm extends vt {
  constructor() {
    super({
      id: kQm.ID,
      title: De(1664, "Toggle Tab Key Moves Focus"),
      precondition: void 0,
      keybinding: {
        primary: Me.CtrlCmd | ve.KeyM,
        mac: {
          primary: Me.WinCtrl | Me.Shift | ve.KeyM
        },
        weight: 100
      },
      metadata: {
        description: De(1665, "Determines whether the tab key moves focus around the workbench or inserts the tab character in the current editor. This is also called tab trapping, tab navigation, or tab focus mode.")
      },
      f1: !0
    });
  }
  run() {
    const n = !t0e.getTabFocusMode();
    t0e.setTabFocusMode(n), Gy(k(n ? 1662 : 1663, null));
  }
};
DLp.ID = "editor.action.toggleTabFocusMode";
var PLp = DLp;
Ye(PLp), I(), gn(), jy(), Si(), kg(), we(), qn(), Ls(), Cc(), d1(), Av(), I(), rr(), Y9e(), Ls(), qC(), gMe();