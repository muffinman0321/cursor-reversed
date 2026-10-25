var XlI = class moo {
  constructor() {
    this.chunkCount = 0, this.chunkOccurrences = new Map(), this.documents = new Map();
  }
  calculateScores(e, n) {
    const i = this.computeEmbedding(e),
      r = new Map(),
      s = [];
    for (const [o, a] of this.documents) {
      if (n.isCancellationRequested) return [];
      for (const l of a.chunks) {
        const c = this.computeSimilarityScore(l, i, r);
        c > 0 && s.push({
          key: o,
          score: c
        });
      }
    }
    return s;
  }
  static termFrequencies(e) {
    return YlI(moo.splitTerms(e));
  }
  static *splitTerms(e) {
    const n = i => i.toLowerCase();
    for (const [i] of e.matchAll(/\b\p{Letter}[\p{Letter}\d]{2,}\b/gu)) {
      yield n(i);
      const r = i.replace(/([a-z])([A-Z])/g, "$1 $2").split(/\s+/g);
      if (r.length > 1) for (const s of r) s.length > 2 && /\p{Letter}{3,}/gu.test(s) && (yield n(s));
    }
  }
  updateDocuments(e) {
    for (const {
      key: n
    } of e) this.deleteDocument(n);
    for (const n of e) {
      const i = [];
      for (const r of n.textChunks) {
        const s = moo.termFrequencies(r);
        for (const o of s.keys()) this.chunkOccurrences.set(o, (this.chunkOccurrences.get(o) ?? 0) + 1);
        i.push({
          text: r,
          tf: s
        });
      }
      this.chunkCount += i.length, this.documents.set(n.key, {
        chunks: i
      });
    }
    return this;
  }
  deleteDocument(e) {
    const n = this.documents.get(e);
    if (n) {
      this.documents.delete(e), this.chunkCount -= n.chunks.length;
      for (const i of n.chunks) for (const r of i.tf.keys()) {
        const s = this.chunkOccurrences.get(r);
        if (typeof s == "number") {
          const o = s - 1;
          o <= 0 ? this.chunkOccurrences.delete(r) : this.chunkOccurrences.set(r, o);
        }
      }
    }
  }
  computeSimilarityScore(e, n, i) {
    let r = 0;
    for (const [s, o] of Object.entries(n)) {
      const a = e.tf.get(s);
      if (!a) continue;
      let l = i.get(s);
      typeof l != "number" && (l = this.computeIdf(s), i.set(s, l));
      const c = a * l;
      r += c * o;
    }
    return r;
  }
  computeEmbedding(e) {
    const n = moo.termFrequencies(e);
    return this.computeTfidf(n);
  }
  computeIdf(e) {
    const n = this.chunkOccurrences.get(e) ?? 0;
    return n > 0 ? Math.log((this.chunkCount + 1) / n) : 0;
  }
  computeTfidf(e) {
    const n = Object.create(null);
    for (const [i, r] of e) {
      const s = this.computeIdf(i);
      s > 0 && (n[i] = r * s);
    }
    return n;
  }
};
function QlI(t) {
  const e = t.slice(0);
  e.sort((i, r) => r.score - i.score);
  const n = e[0]?.score ?? 0;
  if (n > 0) for (const i of e) i.score /= n;
  return e;
}
Lt(), ds(), ur(), _d(), kt(), nu(), Xi(), cVt(), er();
var ZlI = ["Chat:", "Ask Github Copilot"],
  T2b = "Open Edit (Command K)",
  _Xs = "Cursor Settings",
  E2b = "Open VS Code Settings",
  bXs = ["Open Browser"],
  eNe = class extends lVt {
    constructor(t, e, n, i, r) {
      super(eNe.PREFIX, t), this.instantiationService = e, this.keybindingService = n, this.commandService = i, this.dialogService = r, this.options = t, this.commandsHistory = this._register(this.instantiationService.createInstance(nA));
    }
    async _getPicks(t, e, n) {
      const i = (await this.getCommandPicks(n)).filter(d => !ZlI.some(h => (d.commandAlias ?? "").startsWith(h)));
      if (n.isCancellationRequested) return [];
      const r = aZ(() => {
          const d = new XlI();
          d.updateDocuments(i.map(p => ({
            key: p.commandId,
            textChunks: [this.getTfIdfChunk(p)]
          })));
          const h = d.calculateScores(t, n);
          return QlI(h).filter(p => p.score > eNe.TFIDF_THRESHOLD).slice(0, eNe.TFIDF_MAX_RESULTS);
        }),
        s = [];
      for (const d of i) {
        const h = eNe.WORD_FILTER(t, d.label) ?? void 0,
          p = d.commandAlias ? eNe.WORD_FILTER(t, d.commandAlias) ?? void 0 : void 0;
        if (h || p) d.highlights = {
          label: h,
          detail: this.options.showAlias ? p : void 0
        }, s.push(d);else if (t === d.commandId) s.push(d);else if (t.length >= 3) {
          const f = r();
          if (n.isCancellationRequested) return [];
          const g = f.find(_ => _.key === d.commandId);
          g && (d.tfIdfScore = g.score, s.push(d));
        }
      }
      const o = new Map();
      for (const d of s) {
        const h = o.get(d.label);
        h ? (d.description = d.commandId, h.description = h.commandId) : o.set(d.label, d);
      }
      s.sort((d, h) => {
        if (d.tfIdfScore && h.tfIdfScore) return d.tfIdfScore === h.tfIdfScore ? d.label.localeCompare(h.label) : h.tfIdfScore - d.tfIdfScore;
        if (d.tfIdfScore) return 1;
        if (h.tfIdfScore) return -1;
        const p = this.commandsHistory.peek(d.commandId),
          f = this.commandsHistory.peek(h.commandId);
        if (p && f) return p > f ? -1 : 1;
        if (p) return -1;
        if (f) return 1;
        if (this.options.suggestedCommandIds) {
          const b = this.options.suggestedCommandIds.has(d.commandId),
            y = this.options.suggestedCommandIds.has(h.commandId);
          if (b && y) return 0;
          if (b) return -1;
          if (y) return 1;
        }
        const g = bXs.includes(d.label),
          _ = bXs.includes(h.label);
        return g && _ ? bXs.indexOf(d.label) - bXs.indexOf(h.label) : g ? -1 : _ ? 1 : d.label.localeCompare(h.label);
      });
      const a = [];
      let l = !1,
        c = !0,
        u = !!this.options.suggestedCommandIds;
      for (let d = 0; d < s.length; d++) {
        const h = s[d];
        d === 0 && this.commandsHistory.peek(h.commandId) && (a.push({
          type: "separator",
          label: D(2182, null)
        }), l = !0), c && h.tfIdfScore !== void 0 && (a.push({
          type: "separator",
          label: D(2183, null)
        }), c = !1), u && h.tfIdfScore === void 0 && !this.commandsHistory.peek(h.commandId) && this.options.suggestedCommandIds?.has(h.commandId) && (a.push({
          type: "separator",
          label: D(2184, null)
        }), l = !0, u = !1), l && h.tfIdfScore === void 0 && !this.commandsHistory.peek(h.commandId) && !this.options.suggestedCommandIds?.has(h.commandId) && (a.push({
          type: "separator",
          label: D(2185, null)
        }), l = !1), a.push(this.toCommandPick(h));
      }
      return this.hasAdditionalCommandPicks(t, n) ? {
        picks: a,
        additionalPicks: (async () => {
          const d = await this.getAdditionalCommandPicks(i, s, t, n);
          if (n.isCancellationRequested) return [];
          const h = d.map(p => this.toCommandPick(p));
          return c && h[0]?.type !== "separator" && h.unshift({
            type: "separator",
            label: D(2186, null)
          }), h;
        })()
      } : a;
    }
    toCommandPick(t) {
      if (t.type === "separator") return t;
      const e = this.keybindingService.lookupKeybinding(t.commandId),
        n = e ? D(2187, null, t.label, e.getAriaLabel()) : t.label;
      return {
        ...t,
        ariaLabel: n,
        detail: this.options.showAlias && t.commandAlias !== t.label ? t.commandAlias : void 0,
        keybinding: e,
        accept: async () => {
          this.commandsHistory.push(t.commandId);
          try {
            t.args?.length ? await this.commandService.executeCommand(t.commandId, ...t.args) : await this.commandService.executeCommand(t.commandId);
          } catch (i) {
            Ra(i) || this.dialogService.error(D(2188, null, t.label), Gg(i));
          }
        }
      };
    }
    getTfIdfChunk({
      label: t,
      commandAlias: e,
      commandDescription: n
    }) {
      let i = t;
      return e && e !== t && (i += ` - ${e}`), n && n.value !== t && (i += ` - ${n.value === n.original ? n.value : `${n.value} (${n.original})`}`), i;
    }
  };
eNe.PREFIX = ">", eNe.TFIDF_THRESHOLD = .5, eNe.TFIDF_MAX_RESULTS = 5, eNe.WORD_FILTER = abn(L1t, N1t, RRr), eNe = Ae([F(1, _n), F(2, Nl), F(3, sr), F(4, ud)], eNe);
var nA = class extends at {
  constructor(t, e, n) {
    super(), this.storageService = t, this.configurationService = e, this.logService = n, this.configuredCommandsHistoryLength = 0, this.updateConfiguration(), this.load(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.configurationService.onDidChangeConfiguration(t => this.updateConfiguration(t))), this._register(this.storageService.onWillSaveState(t => {
      t.reason === uve.SHUTDOWN && this.saveState();
    }));
  }
  updateConfiguration(t) {
    t && !t.affectsConfiguration("workbench.commandPalette.history") || (this.configuredCommandsHistoryLength = nA.getConfiguredCommandHistoryLength(this.configurationService), nA.cache && nA.cache.limit !== this.configuredCommandsHistoryLength && (nA.cache.limit = this.configuredCommandsHistoryLength, nA.hasChanges = !0));
  }
  load() {
    const t = this.storageService.get(nA.PREF_KEY_CACHE, 0);
    let e;
    if (t) try {
      e = JSON.parse(t);
    } catch (i) {
      this.logService.error(`[CommandsHistory] invalid data: ${i}`);
    }
    const n = nA.cache = new Mv(this.configuredCommandsHistoryLength, 1);
    if (e) {
      let i;
      e.usesLRU ? i = e.entries : i = e.entries.sort((r, s) => r.value - s.value), i.forEach(r => n.set(r.key, r.value));
    }
    nA.counter = this.storageService.getNumber(nA.PREF_KEY_COUNTER, 0, nA.counter);
  }
  push(t) {
    nA.cache && (nA.cache.set(t, nA.counter++), nA.hasChanges = !0);
  }
  peek(t) {
    return nA.cache?.peek(t);
  }
  saveState() {
    if (!nA.cache || !nA.hasChanges) return;
    const t = {
      usesLRU: !0,
      entries: []
    };
    nA.cache.forEach((e, n) => t.entries.push({
      key: n,
      value: e
    })), this.storageService.store(nA.PREF_KEY_CACHE, JSON.stringify(t), 0, 0), this.storageService.store(nA.PREF_KEY_COUNTER, nA.counter, 0, 0), nA.hasChanges = !1;
  }
  static getConfiguredCommandHistoryLength(t) {
    const n = t.getValue().workbench?.commandPalette?.history;
    return typeof n == "number" ? n : nA.DEFAULT_COMMANDS_HISTORY_LENGTH;
  }
  static clearHistory(t, e) {
    const n = nA.getConfiguredCommandHistoryLength(t);
    nA.cache = new Mv(n), nA.counter = 1, nA.hasChanges = !0;
  }
};
nA.DEFAULT_COMMANDS_HISTORY_LENGTH = 50, nA.PREF_KEY_CACHE = "commandPalette.mru.cache", nA.PREF_KEY_COUNTER = "commandPalette.mru.counter", nA.counter = 1, nA.hasChanges = !1, nA = Ae([F(0, yi), F(1, fi), F(2, Ni)], nA), wr(), jc(), _a(), uI(), sU(), cM(), Gs(), M_(), kc(), d0e(), E(), kt(), Un(), Ve();
var I2b = Qn("autoSelectService"),
  JlI = ["line", "group", "folding"],
  ecI = class extends at {
    constructor() {
      super(), this.dedupeSelections = t => {
        const e = new Set();
        return t.filter(i => {
          if (!i) return !1;
          const r = `${i.range.startLineNumber},${i.range.startColumn},${i.range.endLineNumber},${i.range.endColumn}`;
          return e.has(r) ? !1 : (e.add(r), !0);
        });
      };
    }
    async heuristicSelect(t, e, n) {
      const i = n?.shouldDedupe ?? !0,
        r = n?.skipSuggestionTypes ?? [],
        s = JlI.filter(d => !r.includes(d)),
        o = await Promise.all(s.map(async d => ({
          type: d,
          range: await this.findSuggestionRangeOfType(t, e, d),
          base: e
        }))),
        l = (await Promise.all(o.map(async d => {
          const h = await this.calculateScore(t, d);
          return {
            ...d,
            score: h
          };
        }))).sort((d, h) => h.score - d.score);
      return (i ? this.dedupeSelections(l) : l).map(d => ({
        score: d.score,
        type: d.type,
        initialSelectionRange: d.range,
        rangeDecorationId: ""
      }));
    }
    async findSuggestionRangeOfType(t, e, n) {
      const i = e.lineNumber,
        r = t.getModel();
      if (r) {
        switch (n) {
          case "line":
            return this.rationalizeRange(r, {
              startLineNumber: i,
              startColumn: 1,
              endLineNumber: i,
              endColumn: r.getLineLength(i)
            });
          case "group":
            {
              let s = i,
                o = i;
              const a = this.getLineIndentAt(t, i);
              for (let l = i - 1; l > 0 && !(this.getLineIndentAt(t, l) < a || r.getLineContent(l).trim() === ""); l--) s = l;
              for (let l = i + 1; l <= r.getLineCount() && !(this.getLineIndentAt(t, l) < a || r.getLineContent(l).trim() === ""); l++) o = l;
              return this.rationalizeRange(r, {
                startLineNumber: s,
                startColumn: 1,
                endLineNumber: o,
                endColumn: r.getLineMaxColumn(o)
              });
            }
          case "folding":
            {
              let s = i,
                o = i;
              const a = vH.get(t);
              if (!a) break;
              const l = a.getFoldingModel();
              if (!l) break;
              const c = await l;
              if (!c) break;
              const u = c.getRegionAtLine(i);
              if (u) {
                s = Math.max(1, u.startLineNumber);
                const d = this.getLineIndentAt(t, s),
                  h = this.getLineIndentAt(t, Math.min(r.getLineCount(), u.endLineNumber));
                o = Math.min(r.getLineCount(), d >= h ? u.endLineNumber : u.endLineNumber + 1);
              }
              return {
                startLineNumber: s,
                startColumn: 1,
                endLineNumber: o,
                endColumn: r.getLineMaxColumn(o)
              };
            }
        }
        return this.rationalizeRange(r, {
          startLineNumber: i,
          startColumn: 1,
          endLineNumber: i,
          endColumn: r.getLineMaxColumn(i)
        });
      }
    }
    async calculateScore(t, e) {
      let n = 0;
      const i = t.getModel();
      if (!i) return 0;
      const r = e.base.lineNumber,
        s = i.getLineContent(r),
        o = r > 1 && i.getLineContent(r - 1).trim() === "",
        a = r < i.getLineCount() && i.getLineContent(r + 1).trim() === "",
        l = this.getLineIndentAt(t, r),
        c = this.getLineIndentAt(t, e.range.endLineNumber),
        u = this.getLineIndentAt(t, e.range.startLineNumber),
        d = r > 1 ? this.getLineIndentAt(t, r - 1) : 0,
        h = r < i.getLineCount() ? this.getLineIndentAt(t, r + 1) : 0;
      switch (e.type) {
        case "group":
          o && (n += 10), c === u ? n += 10 : n -= 15, !o && d !== l && (n += 5), !o && !a && (n += 3), a && !o && d === l && (n += 10), (u !== l || c !== l) && (n -= 15), l === u && r !== e.range.startLineNumber && (n -= 10), c < u && (n -= 10);
          break;
        case "line":
          o && a && (n += 18), i.uri.fsPath.endsWith(".rs") && s.trim().startsWith("#") && (n += 15);
          break;
        case "folding":
          n += 10, o && (n += 10), c === u && (n += 10), !o && !a && (n += 5), u !== l && (n -= 10), c !== l && (n -= 5), r > e.range.startLineNumber && (n -= 10);
          break;
        default:
          return Promise.resolve(0);
      }
      return n;
    }
    getLineIndentAt(t, e) {
      const n = t.getModel();
      return n ? n.getLineFirstNonWhitespaceColumn(e) : 0;
    }
    rationalizeRange(t, e) {
      const n = Math.max(1, e.startLineNumber),
        i = Math.min(t.getLineCount(), e.endLineNumber);
      return {
        startLineNumber: n,
        startColumn: Math.max(1, e.startColumn),
        endLineNumber: i,
        endColumn: Math.min(t.getLineMaxColumn(i), e.endColumn)
      };
    }
  };
Cn(I2b, ecI, 1), F4(), Gu(), Ss(), Bg(), Rs(), x2(), LC(), g_(), g1(), eTe(), Vp(), Hl(), Vg(), IM(), NA(), Clt(), CMi(), ju();
var tcI = t => t.length <= 20 ? t : t.slice(0, Math.floor(20 / 2)) + "..." + t.slice(-Math.floor(20 / 2));
async function ncI(t, e, n, i, r, s) {
  const a = t.getPastGenerations().slice(0, 30).filter(c => c.type !== void 0).map(c => ({
      label: `${c.type} - ${tcI(JSON.stringify(c.textDescription ?? ""))} - ${c.generationUUID}`,
      description: _ns(c.unixMs)
    })),
    l = e.createQuickPick();
  l.items = a, l.placeholder = "Select a recent AI action", l.onDidAccept(async () => {
    const c = l.selectedItems[0];
    c && (l.hide(), await x2b(c, t, e, n, i, r, "ai", void 0, void 0, s));
  }), l.show();
}
async function icI(t, e, n, i, r, s, o, a) {
  const l = await t.getCppReport();
  if (!l || !l.events.length) {
    n.error("No Cursor Tab actions found");
    return;
  }
  const c = e.createQuickPick();
  c.items = l.events.map(u => ({
    label: `${u.requestId} - ${_ns(u.timestamp)}`,
    description: u.debugInfo?.modelOutput,
    cppReportEvent: u
  })), c.placeholder = "Select a Cursor Tab request (last 20 requests)", c.onDidAccept(async () => {
    const u = c.selectedItems[0];
    u && (c.hide(), await x2b(u, i, e, r, s, o, "cpp", void 0, t, a));
  }), c.show();
}
async function x2b(t, e, n, i, r, s, o, a, l, c) {
  const u = s.privacyMode(),
    d = [{
      label: "Report Good"
    }, {
      label: "Report Bad"
    }, {
      label: "Report with Comment"
    }, {
      label: "Copy Request ID",
      disabled: u,
      description: u ? "Disabled in privacy mode" : void 0
    }, ...(c ? [{
      label: "Open in Prompt Quality"
    }] : [])],
    h = n.createQuickPick();
  h.items = d, h.placeholder = "Choose an action" + (a ? ` (${a})` : ""), h.onDidAccept(async () => {
    const p = h.selectedItems[0];
    if (p) if (h.hide(), o === "ai") {
      const f = t.label.split(" - ").at(-1) ?? "undefined";
      await A2b(p.label, f, e, n, i, r);
    } else {
      const f = t.label.split(" - ").at(0)?.trim() ?? "undefined";
      await A2b(p.label, f, e, n, i, r, l);
    }
  }), h.show();
}
async function A2b(t, e, n, i, r, s, o) {
  switch (t) {
    case "Report Good":
      n.reportGenerationFeedback({
        requestId: e,
        feedbackType: Ktt.THUMBS_UP
      });
      break;
    case "Report Bad":
      n.reportGenerationFeedback({
        requestId: e,
        feedbackType: Ktt.THUMBS_DOWN
      });
      break;
    case "Report with Comment":
      {
        const a = i.createInputBox();
        a.placeholder = "Type your comment here...", a.onDidAccept(() => {
          const l = a.value;
          l && n.reportGenerationFeedback({
            requestId: e,
            feedbackType: Ktt.UNSPECIFIED,
            comment: l
          }), a.hide();
        }), a.show();
        break;
      }
    case "Copy Request ID":
      await s.writeText(e);
      break;
    case "Open in Prompt Quality":
      {
        const a = `http://go/prompts/?requestId=${e}`;
        r.open(a);
        break;
      }
  }
}
var jqc = class y_u extends ln {
  constructor() {
    super({
      id: y_u.ID,
      title: {
        value: y_u.LABEL,
        original: "See Recent AI Actions"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Ql),
      i = e.get(Pl),
      r = e.get(oc),
      s = e.get(Wf),
      o = e.get(ts),
      l = e.get(Dr).getContextKeyValue(Sm.key) ?? !1;
    await ncI(n, i, r, s, o, vfn ? !0 : l);
  }
};
jqc.ID = "workbench.action.reportAIAction", jqc.LABEL = "Developer: Report AI Action";
var rcI = jqc;
Ht(rcI);
var $qc = class S_u extends ln {
  constructor() {
    super({
      id: S_u.ID,
      title: {
        value: S_u.LABEL,
        original: "Copy Recent Cursor Tab Actions"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(p$),
      i = e.get(Wf),
      r = e.get($r),
      s = await n.getCppReport();
    if (!s || !s.events.length) {
      r.error("No Cursor Tab actions found");
      return;
    }
    const o = s.events.slice(0, 10).map(a => {
      const l = a.debugInfo?.modelOutput ?? "(no diff available)";
      return `Request ID: ${a.requestId}
${l}`;
    }).join(`

\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

`);
    await i.writeText(o), r.info(`Copied ${Math.min(10, s.events.length)} Cursor Tab request IDs + diffs to clipboard`);
  }
};
$qc.ID = "workbench.action.copyRecentCppActions", $qc.LABEL = "Developer: Copy Recent Cursor Tab Actions";
var scI = $qc;
Ht(scI);
var R2b = class k_u extends ln {
  constructor() {
    super({
      id: k_u.ID,
      title: {
        value: k_u.LABEL,
        original: "See Recent Cursor Tab Actions"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(p$),
      i = e.get(Pl),
      r = e.get($r),
      s = e.get(oc),
      o = e.get(Wf),
      a = e.get(Ql),
      l = e.get(ts),
      u = e.get(Dr).getContextKeyValue(Sm.key) ?? !1;
    await icI(n, i, r, a, s, o, l, vfn ? !0 : u);
  }
};
R2b.ID = "workbench.action.reportCppAction", R2b.LABEL = "Developer: Report Cursor Tab Action";
var ocI = "cmdK.clearPromptBar",
  P2b = dt.CtrlCmd | dt.Shift | Xe.KeyK,
  M2b = new pn("editorFocus", !0);
function D2b(t, e, n, i, r, s) {
  const o = r.getPromptBar(s);
  if (!o) return;
  const a = o.diffId;
  a && (n.reject(a), n.cancel(a));
  const l = o.modifyTextModelPrePromptBarBackwardEdit,
    c = e.getPromptBarCurrentRange(o, i),
    u = o.prePromptBarCursorPosition;
  r.removePromptBar(s), l && l.length > 0 && i && (u && c && uil(t, {
    startLineNumber: c.startLineNumber,
    endLineNumber: c.endLineNumberExclusive - 1,
    startColumn: 1,
    endColumn: 1
  }, i.uri, u), xEi(i, l));
}
var N2b = class foo extends ln {
  constructor() {
    super({
      id: gtt,
      title: {
        value: T2b,
        original: T2b
      },
      f1: !0,
      precondition: Jif.negate(),
      keybinding: [{
        when: M2b.isEqualTo(!0),
        primary: P2b,
        weight: 1401,
        args: {
          invocationType: "toggle"
        }
      }, {
        when: M2b.isEqualTo(!0) || ail.isEqualTo(!0),
        primary: dt.CtrlCmd | Xe.KeyK,
        weight: 1401,
        args: {
          invocationType: "new"
        }
      }]
    });
  }
  async run(e, n) {
    if (Rl.localMode) return;
    if (!dL(e.get(zT), "cmdk")) {
      e.get($r).info(`Cmd-K: ${Nmn}`);
      return;
    }
    const r = n?.initText,
      s = n?.invocationType,
      o = e.get(Xu),
      a = e.get(RO),
      l = e.get(gX),
      c = e.get(sr),
      u = e.get(N8),
      d = e.get(wa),
      h = e.get(mr),
      p = e.get(UPn),
      f = e.get(aU),
      g = e.get(zYt),
      _ = e.get(I2b),
      b = e.get(ohe),
      y = e.get($r),
      S = e.get(NE),
      k = e.get(zh),
      w = e.get(Zr);
    if (foo.isRunning) {
      console.log("StartEditPrompt is already running, skipping");
      return;
    }
    foo.isRunning = !0;
    try {
      let T = o.getActiveCodeEditor();
      n?.overrideUri && (T = await o.openCodeEditor({
        resource: n.overrideUri,
        options: {
          forceReload: !0,
          preserveFocus: !0
        }
      }, o.getActiveCodeEditor()));
      const I = T?.getModel();
      if (!T || !I) return;
      if (!T.hasModel()) {
        console.error("No model found, cannot edit.");
        return;
      }
      const A = n?.overrideUri ?? T.getModel().uri,
        P = f.getPromptBars().filter(ce => ce.uri.toString() === A.toString());
      if (P.length > 0) {
        const ce = P[P.length - 1],
          ae = n?.overrideRange ?? T.getSelection();
        ae && !ae.isEmpty() ? c.executeCommand(zqc, ce.id) : c.executeCommand(C$e, ce.id);
        return;
      }
      if (S.shouldBlockUriFromReading(A)) {
        y.info("AI Features are disabled for this file.");
        return;
      }
      let M = n?.overrideRange ?? T.getSelection();
      !M.isEmpty() && M.startLineNumber !== M.endLineNumber && M.endColumn === 1 && (M = new _u(M.startLineNumber, M.startColumn, M.endLineNumber - 1, I.getLineMaxColumn(M.endLineNumber - 1))), c.executeCommand(k0r);
      const N = d.groups;
      let O;
      if (s === "toggle") if (n?.promptBarId) {
        c.executeCommand(u4o, n?.promptBarId);
        return;
      } else f.getPromptBars().length > 0 && (O = f.getPromptBars().reduce((ce, ae) => ae.createdAt > ce.createdAt ? ae : ce));
      const U = N.filter(ce => {
          const ae = ce.activeEditorPane?.getControl();
          if (ae === void 0) return !1;
          try {
            return ae.getId() === O?.editorId;
          } catch {
            return !1;
          }
        }),
        j = N.filter(ce => ce.editors.some(ae => Iu.isEqual(ae.resource, O?.uri)));
      let $ = U.some(ce => j.includes(ce));
      if (Iu.isEqual(O?.uri, T.getModel()?.uri) && O?.editorId === T.getId() && ($ = !0), O !== void 0 && $) {
        M !== void 0 && !M.isEmpty() ? c.executeCommand(zqc, O.id) : c.executeCommand(C$e, O.id);
        return;
      }
      if (!M) {
        console.error("No selection found, cannot edit.");
        return;
      }
      const H = [],
        W = [],
        z = I.getLineContent(M.startLineNumber).trim() === "",
        K = T.getPosition(),
        Y = !1,
        Q = M.isEmpty(),
        X = n?.insertNewLine ?? !0,
        ee = z;
      if (Q && X && Y) {
        c.executeCommand(o8a);
        return;
      }
      if (Q && !ee && X) {
        if (Y) {
          c.executeCommand(o8a);
          return;
        }
        const ce = await _.heuristicSelect(T, {
          lineNumber: M.startLineNumber,
          column: M.startColumn
        }, {});
        if (ce.length > 0) {
          const ae = ce[0];
          M = new _u(ae.initialSelectionRange.startLineNumber, ae.initialSelectionRange.startColumn, ae.initialSelectionRange.endLineNumber, ae.initialSelectionRange.endColumn);
        } else {
          const ae = T._getViewModel(),
            de = I.getLineLength(M.startLineNumber) + 1,
            ue = sHe.typeWithInterceptors(!1, 0, ae.cursorConfig, I, [new _u(M.startLineNumber, de, M.startLineNumber, de)], ae.getCursorAutoClosedCharacters(), `
`);
          let pe = "",
            me = null;
          ue.commands[0]?.getEditOperations(I, {
            addEditOperation: () => {},
            trackSelection: () => "test",
            addTrackedEditOperation: (fe, be) => {
              me = fe, pe = be;
            }
          }), me !== null && (H.push({
            range: me,
            text: pe ?? `
`,
            forceMoveMarkers: !0
          }), W.push(...I.applyEdits(H, !0)), M = new _u(M.startLineNumber + 1, I.getLineLength(M.startLineNumber + 1), M.startLineNumber + 1, I.getLineLength(M.startLineNumber + 1)));
        }
      }
      b.registerEvent("editor.cmdk.show");
      const te = O?.id || xi();
      try {
        const ae = f.getPromptBars().some(ue => (ue.data.selections?.length ?? 0) > 0),
          de = ect;
        w.trackEvent("editor.cmdk.show", {
          entry: s ? "keyboard" : "command",
          hasSelection: !M.isEmpty() || ae,
          promptBarID: O?.id || te,
          model: de ?? null
        });
      } catch {}
      const ie = I.getLineIndentColumn(M.startLineNumber) ?? 0;
      T.setPosition({
        lineNumber: M.startLineNumber,
        column: ie
      }), T.setSelection({
        startLineNumber: M.startLineNumber,
        startColumn: ie,
        endLineNumber: M.startLineNumber,
        endColumn: ie
      });
      const re = I.deltaDecorations([], [{
          range: {
            startLineNumber: M.startLineNumber,
            endLineNumber: M.endLineNumber,
            startColumn: 1,
            endColumn: I.getLineMaxColumn(M.endLineNumber)
          },
          options: {
            description: "promptBar-tracking-range",
            isWholeLine: !0
          }
        }])[0],
        se = WYt(h.activeEditorPane),
        oe = Qwl();
      n?.previousDiff && (oe.defaultIntents = oe.defaultIntents.filter(ce => ce.intent.case !== "lspSubgraph"));
      const le = {
        id: te,
        cellId: se?.getActiveCell()?.id,
        uri: A,
        currentRangeDecorationId: re,
        generating: !1,
        data: w1E(r),
        height: 40,
        indentColumn: ie,
        editorId: T.getId(),
        forceRerenderInputBox: 1,
        contextSessionUuid: p.createContextSession(oe).uuid,
        queryHistory: void 0,
        chatResponse: void 0,
        inlineChatHistory: void 0,
        previousStructuredTextsNewestFirst: [],
        modifyTextModelPrePromptBarForwardEdit: H,
        modifyTextModelPrePromptBarBackwardEdit: W,
        prePromptBarCursorPosition: K,
        createdAt: Date.now(),
        visible: n?.visible ?? !0,
        ...n
      };
      if (u.pushElement(new bat("Open prompt bar", "promptbar-open", A, () => {
        D2b(o, a, l, I, f, le.id);
      }, () => {
        le.modifyTextModelPrePromptBarForwardEdit.length > 0 && I && xEi(I, le.modifyTextModelPrePromptBarForwardEdit), f.addPromptBar(bnl(le));
      })), f.addPromptBar(bnl(le)), c.executeCommand(C$e, le.id), n?.previousDiff !== void 0) {
        const ce = I.getDecorationRange(re);
        if (ce === null) console.error("decoration range not defined");else {
          const ae = {
              currentRange: {
                startLineNumber: M.startLineNumber,
                endLineNumberExclusive: M.endLineNumber + 1
              },
              originalTextLines: n.previousDiff.originalTextLines,
              newTextLines: I.getValueInRange(ce).split(I.getEOL()),
              prompt: n.previousDiff.prompt ?? "",
              generationUUID: xi(),
              attachedToPromptBar: !0,
              isHidden: !1,
              uri: A,
              hideDeletionViewZones: !1,
              changes: []
            },
            de = await p.streamRequestWithContextWrapped(le.contextSessionUuid, {
              request: {},
              finalInput: {
                case: "cmd-k",
                fileUri: A,
                query: n.previousDiff.prompt,
                replaceRange: ae.currentRange,
                queryHistory: void 0,
                chatHistory: le?.inlineChatHistory?.current
              },
              endpoint: async function () {
                return (async function* () {
                  yield {
                    response: {
                      case: "realResponse",
                      value: ""
                    }
                  };
                })();
              },
              generationUUID: xi(),
              abortSignal: new AbortController().signal,
              frozenDesire: "unfreezeOnStreamCompletion"
            }),
            ue = p.getReactiveReadonlyContextSession(le.contextSessionUuid);
          if (!ue) throw new Error("BIG ARVID BUG: context session is undefined");
          let pe = ue.intents.find(Ee => Ee.intent.intent.case === "cmdKCurrentFile")?.items.find(Ee => Ee.item.item.case === "cmdKSelection")?.item.item.value;
          if (!pe) throw new Error("BIG ARVID BUG: cmdKSelectionItem is undefined");
          pe = {
            ...pe,
            lines: [...ae.originalTextLines],
            startLineNumber: ae.currentRange.startLineNumber
          };
          let me = ue.intents.find(Ee => Ee.intent.intent.case === "cmdKCurrentFile")?.items.find(Ee => Ee.item.item.case === "cmdKImmediateContext")?.item.item.value;
          if (!me) throw new Error("BIG ARVID BUG: cmdKImmediateContext is undefined");
          const fe = me.lines,
            be = [];
          for (let Ee = 0; Ee < fe.length; Ee++) {
            const ye = fe[Ee].lineNumber;
            if (ye < ae.currentRange.startLineNumber) be.push(fe[Ee]);else if (ye === ae.currentRange.startLineNumber) for (let Te = 0; Te < ae.originalTextLines.length; Te++) be.push({
              line: ae.originalTextLines[Te],
              lineNumber: ye + Te
            });else ye >= ae.currentRange.endLineNumberExclusive + (ae.newTextLines.length - ae.originalTextLines.length) && be.push({
              line: fe[Ee].line,
              lineNumber: ye - (ae.newTextLines.length - ae.originalTextLines.length)
            });
          }
          if (me = {
            ...me,
            lines: be,
            totalNumberOfLinesInFile: be.length - (ae.newTextLines.length - ae.originalTextLines.length)
          }, de.ok()) for await (const Ee of de.v);
          const ge = {
            query: {
              query: n.previousDiff.prompt
            },
            immediateContext: me,
            selection: pe,
            queryHistory: void 0,
            contextItemHashes: []
          };
          ae.changes = $sf(n.previousDiff.originalTextLines, ae.newTextLines, !0).changes;
          const _e = await k.createModelReference(ae.uri, !0);
          a.addDiff(ae, _e, le.id), g.addFollowup({
            promptBarId: le.id,
            req: {
              case: "cmdKQueryHistory",
              queryHistory: ge
            },
            structuredQuery: n.previousDiff.prompt
          });
        }
      }
      return le.id;
    } finally {
      foo.isRunning = !1;
    }
  }
};
N2b.isRunning = !1;
var acI = N2b;
Ht(acI);
var Hqc = class goo extends ln {
  constructor() {
    super({
      id: goo.ID,
      title: {
        value: goo.LABEL,
        original: goo.LABEL
      }
    });
  }
  run(e, n) {
    const i = e.get(Xu).getActiveCodeEditor();
    if (!i) return Promise.resolve();
    const r = i.getModel();
    return r && D2b(e.get(Xu), e.get(RO), e.get(gX), r, e.get(aU), n), Promise.resolve();
  }
};
Hqc.ID = ocI, Hqc.LABEL = "Clear Prompt Bar";
var lcI = Hqc;
Ht(lcI);
var Wqc = class wfy extends ln {
  constructor() {
    super({
      id: wfy.ID,
      title: {
        value: "Remove Followup",
        original: "Remove Followup"
      }
    });
  }
  async run(e, n) {
    e.get(zYt).removeFollowup(n);
  }
};
Wqc.ID = Ini, Wqc.LABEL = "Remove Followup";
var ccI = Wqc;
Ht(ccI);
var Gqc = class Cfy extends ln {
  constructor() {
    super({
      id: Cfy.ID,
      title: {
        value: "Focus Edit",
        original: "Focus Edit"
      },
      f1: !0
    });
  }
  async run(e, n) {
    const i = e.get(Xu),
      r = e.get(sr),
      s = e.get(zh),
      o = e.get(RO),
      a = e.get(aU),
      l = i.getActiveCodeEditor();
    if (!l) return;
    if (!l.hasModel()) {
      console.error("No model found, cannot edit.");
      return;
    }
    const c = a.getPromptBar(n);
    if (!c) return;
    const u = c.editorId;
    let d = i.listCodeEditors().find(h => h !== void 0 && h.getId() === u);
    if (d?.getModel()?.uri.toString() === c?.uri.toString()) d.focus(), d.revealLineInCenterIfOutsideViewport(Math.max(1, o.getPromptBarCurrentRange(c, d?.getModel())?.startLineNumber ?? 1)), c?.data.inputBoxDelegate.focus(), setTimeout(() => {
      c?.data.inputBoxDelegate.focus();
    }, 100);else {
      if (d !== void 0 && d.focus(), c) {
        let h;
        try {
          h = await s.createModelReference(c?.uri), d = (await i.openCodeEditor({
            resource: c?.uri,
            options: {
              preserveFocus: !0,
              selection: {
                startLineNumber: o.getPromptBarCurrentRange(c, h.object.textEditorModel)?.startLineNumber ?? 1,
                startColumn: 0,
                endLineNumber: o.getPromptBarCurrentRange(c, h.object.textEditorModel)?.startLineNumber ?? 1,
                endColumn: 0
              }
            }
          }, d ?? l)) ?? void 0;
        } finally {
          h?.dispose();
        }
      }
      d !== void 0 && (d.focus(), d.revealLineInCenterIfOutsideViewport(Math.max(1, o.getPromptBarCurrentRange(c, d.getModel())?.startLineNumber ?? 1)));
    }
    r.executeCommand(B9c), r.executeCommand(B9c, d);
  }
};
Gqc.ID = C$e, Gqc.LABEL = "Focus Edit";
var ucI = Gqc;
Ht(ucI);
var qqc = class Tfy extends ln {
  constructor() {
    super({
      id: Tfy.ID,
      title: {
        value: "Next Prompt Bar",
        original: "Next Prompt Bar"
      },
      f1: !0
    });
  }
  async run(e, n) {
    const i = e.get(Xu),
      r = e.get(aU),
      s = e.get(sr);
    let o;
    const l = [...r.getPromptBars()].sort((u, d) => u.createdAt - d.createdAt),
      c = l.findIndex(u => u.id === n);
    if (c < l.length - 1 ? o = l[c + 1] : o = l[0], o && o.id !== n) s.executeCommand(C$e, o.id);else {
      const u = i.getActiveCodeEditor();
      if (!u || !u.hasModel()) return;
      u.focus();
    }
  }
};
qqc.ID = u4o, qqc.LABEL = "Next Prompt Bar";
var dcI = qqc;
Ht(dcI);