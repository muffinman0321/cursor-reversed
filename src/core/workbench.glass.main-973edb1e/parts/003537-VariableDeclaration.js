var fMb = class R_u extends at {
  constructor(e, n, i, r, s, o, a, l, c, u, d, h, p = void 0) {
    super(), this.uri = e, this.handle = n, this._source = i, this._language = r, this._mime = s, this.cellKind = o, this.collapseState = u, this.transientOptions = d, this._languageService = h, this._languageDetectionService = p, this._onDidChangeTextModel = this._register(new Ze()), this.onDidChangeTextModel = this._onDidChangeTextModel.event, this._onDidChangeOutputs = this._register(new Ze()), this.onDidChangeOutputs = this._onDidChangeOutputs.event, this._onDidChangeOutputItems = this._register(new Ze()), this.onDidChangeOutputItems = this._onDidChangeOutputItems.event, this._onDidChangeContent = this._register(new Ze()), this.onDidChangeContent = this._onDidChangeContent.event, this._onDidChangeMetadata = this._register(new Ze()), this.onDidChangeMetadata = this._onDidChangeMetadata.event, this._onDidChangeInternalMetadata = this._register(new Ze()), this.onDidChangeInternalMetadata = this._onDidChangeInternalMetadata.event, this._onDidChangeLanguage = this._register(new Ze()), this.onDidChangeLanguage = this._onDidChangeLanguage.event, this._textBufferHash = null, this._hash = null, this._versionId = 1, this._alternativeId = 1, this._textModelDisposables = this._register(new Pt()), this._textModel = void 0, this.autoDetectLanguageThrottler = this._register(new lW(R_u.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY)), this._autoLanguageDetectionEnabled = !1, this._hasLanguageSetExplicitly = !1, this._outputs = a.map(f => new WXs(f)), this._metadata = l ?? {}, this._internalMetadata = c ?? {};
  }
  get outputs() {
    return this._outputs;
  }
  get metadata() {
    return this._metadata;
  }
  set metadata(e) {
    this._metadata = e, this._hash = null, this._onDidChangeMetadata.fire();
  }
  get internalMetadata() {
    return this._internalMetadata;
  }
  set internalMetadata(e) {
    const n = this._internalMetadata.lastRunSuccess !== e.lastRunSuccess;
    e = {
      ...e,
      runStartTimeAdjustment: zpI(this._internalMetadata, e)
    }, this._internalMetadata = e, this._hash = null, this._onDidChangeInternalMetadata.fire({
      lastRunSuccessChanged: n
    });
  }
  get language() {
    return this._language;
  }
  set language(e) {
    this._textModel && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(e) && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(this.language) || (this._hasLanguageSetExplicitly = !0, this._setLanguageInternal(e));
  }
  get mime() {
    return this._mime;
  }
  set mime(e) {
    this._mime !== e && (this._mime = e, this._hash = null, this._onDidChangeContent.fire("mime"));
  }
  get textBuffer() {
    return this._textBuffer ? this._textBuffer : (this._textBuffer = this._register(RAr(this._source, Jxr.LF).textBuffer), this._register(this._textBuffer.onDidChangeContent(() => {
      this._hash = null, this._textModel || this._onDidChangeContent.fire("content"), this.autoDetectLanguage();
    })), this._textBuffer);
  }
  get alternativeId() {
    return this._alternativeId;
  }
  get textModel() {
    return this._textModel;
  }
  set textModel(e) {
    this._textModel !== e && (this._textModelDisposables.clear(), this._textModel = e, this._textModel && (this.setRegisteredLanguage(this._languageService, this._textModel.getLanguageId(), this.language), this._textModelDisposables.add(this._textModel.onDidChangeLanguage(n => this.setRegisteredLanguage(this._languageService, n.newLanguage, this.language))), this._textModelDisposables.add(this._textModel.onWillDispose(() => this.textModel = void 0)), this._textModelDisposables.add(this._textModel.onDidChangeContent(n => {
      this._textModel && (this._versionId = this._textModel.getVersionId(), this._alternativeId = this._textModel.getAlternativeVersionId()), this._textBufferHash = null, this._onDidChangeContent.fire("content"), this._onDidChangeContent.fire({
        type: "model",
        event: n
      });
    })), this._textModel._overwriteVersionId(this._versionId), this._textModel._overwriteAlternativeVersionId(this._versionId), this._onDidChangeTextModel.fire()));
  }
  setRegisteredLanguage(e, n, i) {
    const r = n === oR || n === "jupyter";
    !e.isRegisteredLanguageId(i) && r ? this._onDidChangeLanguage.fire(i) : this.language = n;
  }
  get hasLanguageSetExplicitly() {
    return this._hasLanguageSetExplicitly;
  }
  enableAutoLanguageDetection() {
    this._autoLanguageDetectionEnabled = !0, this.autoDetectLanguage();
  }
  async autoDetectLanguage() {
    this._autoLanguageDetectionEnabled && this.autoDetectLanguageThrottler.trigger(() => this._doAutoDetectLanguage());
  }
  async _doAutoDetectLanguage() {
    if (this.hasLanguageSetExplicitly) return;
    const e = await this._languageDetectionService?.detectLanguage(this.uri);
    e && (this._textModel && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(e) && this._textModel.getLanguageId() === this._languageService.getLanguageIdByLanguageName(this.language) || this._setLanguageInternal(e));
  }
  _setLanguageInternal(e) {
    const n = this._languageService.getLanguageIdByLanguageName(e);
    if (n !== null) {
      if (this._textModel) {
        const i = this._languageService.createById(n);
        this._textModel.setLanguage(i.languageId);
      }
      this._language !== e && (this._language = e, this._hash = null, this._onDidChangeLanguage.fire(e), this._onDidChangeContent.fire("language"));
    }
  }
  resetTextBuffer(e) {
    this._textBuffer = e;
  }
  getValue() {
    const e = this.getFullModelRange();
    return this.textBuffer.getEOL() === `
` ? this.textBuffer.getValueInRange(e, r1t.LF) : this.textBuffer.getValueInRange(e, r1t.CRLF);
  }
  getTextBufferHash() {
    if (this._textBufferHash !== null) return this._textBufferHash;
    const e = new Bse(),
      n = this.textBuffer.createSnapshot(!1);
    let i;
    for (; i = n.read();) e.update(i);
    return this._textBufferHash = e.digest(), this._textBufferHash;
  }
  getHashValue() {
    return this._hash !== null ? this._hash : (this._hash = sR([sR(this.language), this.getTextBufferHash(), this._getPersisentMetadata(), this.transientOptions.transientOutputs ? [] : this._outputs.map(e => ({
      outputs: e.outputs.map(n => ({
        mime: n.mime,
        data: Array.from(n.data.buffer)
      })),
      metadata: e.metadata
    }))]), this._hash);
  }
  _getPersisentMetadata() {
    return GVc(this.transientOptions.transientCellMetadata, this.metadata, this.language);
  }
  getTextLength() {
    return this.textBuffer.getLength();
  }
  getFullModelRange() {
    const e = this.textBuffer.getLineCount();
    return new zt(1, 1, e, this.textBuffer.getLineLength(e) + 1);
  }
  spliceNotebookCellOutputs(e) {
    if (e.deleteCount > 0 && e.newOutputs.length > 0) {
      const n = Math.min(e.deleteCount, e.newOutputs.length);
      for (let r = 0; r < n; r++) {
        const s = this.outputs[e.start + r],
          o = e.newOutputs[r];
        this.replaceOutput(s.outputId, o);
      }
      this.outputs.splice(e.start + n, e.deleteCount - n, ...e.newOutputs.slice(n)).forEach(r => r.dispose()), this._onDidChangeOutputs.fire({
        start: e.start + n,
        deleteCount: e.deleteCount - n,
        newOutputs: e.newOutputs.slice(n)
      });
    } else this.outputs.splice(e.start, e.deleteCount, ...e.newOutputs).forEach(i => i.dispose()), this._onDidChangeOutputs.fire(e);
  }
  replaceOutput(e, n) {
    const i = this.outputs.findIndex(s => s.outputId === e);
    return i < 0 ? !1 : (this.outputs[i].replaceData({
      outputs: n.outputs,
      outputId: n.outputId,
      metadata: n.metadata
    }), n.dispose(), this._onDidChangeOutputItems.fire(), !0);
  }
  changeOutputItems(e, n, i) {
    const r = this.outputs.findIndex(o => o.outputId === e);
    if (r < 0) return !1;
    const s = this.outputs[r];
    return n ? s.appendData(i) : s.replaceData({
      outputId: e,
      outputs: i,
      metadata: s.metadata
    }), this._onDidChangeOutputItems.fire(), !0;
  }
  _outputNotEqualFastCheck(e, n) {
    if (e.length !== n.length) return !1;
    for (let i = 0; i < this.outputs.length; i++) {
      const r = e[i],
        s = n[i];
      if (r.outputs.length !== s.outputs.length) return !1;
      for (let o = 0; o < r.outputs.length; o++) if (r.outputs[o].mime !== s.outputs[o].mime || r.outputs[o].data.byteLength !== s.outputs[o].data.byteLength) return !1;
    }
    return !0;
  }
  equal(e) {
    return this.language !== e.language || this.outputs.length !== e.outputs.length || this.getTextLength() !== e.getTextLength() || !this.transientOptions.transientOutputs && !this._outputNotEqualFastCheck(this.outputs, e.outputs) ? !1 : this.getHashValue() === e.getHashValue();
  }
  fastEqual(e, n) {
    if (this.language !== e.language || this.mime !== e.mime || this.cellKind !== e.cellKind || !n && (this.internalMetadata?.executionOrder !== e.internalMetadata?.executionOrder || this.internalMetadata?.lastRunSuccess !== e.internalMetadata?.lastRunSuccess || this.internalMetadata?.runStartTime !== e.internalMetadata?.runStartTime || this.internalMetadata?.runStartTimeAdjustment !== e.internalMetadata?.runStartTimeAdjustment || this.internalMetadata?.runEndTime !== e.internalMetadata?.runEndTime)) return !1;
    if (this._textBuffer) {
      if (!R_u.linesAreEqual(this.textBuffer.getLinesContent(), e.source)) return !1;
    } else if (this._source !== e.source) return !1;
    return !0;
  }
  static linesAreEqual(e, n) {
    const i = C0(n);
    if (e.length !== i.length) return !1;
    for (let r = 0; r < e.length; r++) if (e[r] !== i[r]) return !1;
    return !0;
  }
  dispose() {
    Bc(this._outputs);
    const e = new _Ar([], "", `
`, !1, !1, !0, !0);
    e.dispose(), this._textBuffer = e, super.dispose();
  }
};
fMb.AUTO_DETECT_LANGUAGE_THROTTLE_DELAY = 600;
var gMb = fMb;
function zpI(t, e) {
  if (t.runStartTime !== e.runStartTime && typeof e.runStartTime == "number") {
    const n = Date.now() - e.runStartTime;
    return n < 0 ? Math.abs(n) : 0;
  } else return e.runStartTimeAdjustment;
}
function GVc(t, e, n, i) {
  let r = {};
  if (t) {
    const a = new Set([...Object.keys(e)]);
    for (const l of a) t[l] || (r[l] = e[l]);
  } else r = e;
  const s = {
    language: n,
    ...r
  };
  return n && (s.language = n), Qrs(i ? qVc(s) : s, {});
}
function qVc(t) {
  return Array.isArray(t) ? t.map(qVc) : t != null && typeof t == "object" && Object.keys(t).length > 0 ? Object.keys(t).sort().reduce((e, n) => (e[n] = qVc(t[n]), e), {}) : t;
}