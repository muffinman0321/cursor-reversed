var Jkm = class bLr {
  constructor() {
    this.chunkCount = 0, this.chunkOccurrences = new Map(), this.documents = new Map();
  }
  calculateScores(t, n) {
    const i = this.computeEmbedding(t),
      r = new Map(),
      s = [];
    for (const [o, a] of this.documents) {
      if (n.isCancellationRequested) return [];
      for (const c of a.chunks) {
        const l = this.computeSimilarityScore(c, i, r);
        l > 0 && s.push({
          key: o,
          score: l
        });
      }
    }
    return s;
  }
  static termFrequencies(t) {
    return EGS(bLr.splitTerms(t));
  }
  static *splitTerms(t) {
    const n = i => i.toLowerCase();
    for (const [i] of t.matchAll(/\b\p{Letter}[\p{Letter}\d]{2,}\b/gu)) {
      yield n(i);
      const r = i.replace(/([a-z])([A-Z])/g, "$1 $2").split(/\s+/g);
      if (r.length > 1) for (const s of r) s.length > 2 && /\p{Letter}{3,}/gu.test(s) && (yield n(s));
    }
  }
  updateDocuments(t) {
    for (const {
      key: n
    } of t) this.deleteDocument(n);
    for (const n of t) {
      const i = [];
      for (const r of n.textChunks) {
        const s = bLr.termFrequencies(r);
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
  deleteDocument(t) {
    const n = this.documents.get(t);
    if (n) {
      this.documents.delete(t), this.chunkCount -= n.chunks.length;
      for (const i of n.chunks) for (const r of i.tf.keys()) {
        const s = this.chunkOccurrences.get(r);
        if (typeof s == "number") {
          const o = s - 1;
          o <= 0 ? this.chunkOccurrences.delete(r) : this.chunkOccurrences.set(r, o);
        }
      }
    }
  }
  computeSimilarityScore(t, n, i) {
    let r = 0;
    for (const [s, o] of Object.entries(n)) {
      const a = t.tf.get(s);
      if (!a) continue;
      let c = i.get(s);
      typeof c != "number" && (c = this.computeIdf(s), i.set(s, c));
      const l = a * c;
      r += l * o;
    }
    return r;
  }
  computeEmbedding(t) {
    const n = bLr.termFrequencies(t);
    return this.computeTfidf(n);
  }
  computeIdf(t) {
    const n = this.chunkOccurrences.get(t) ?? 0;
    return n > 0 ? Math.log((this.chunkCount + 1) / n) : 0;
  }
  computeTfidf(t) {
    const n = Object.create(null);
    for (const [i, r] of t) {
      const s = this.computeIdf(i);
      s > 0 && (n[i] = r * s);
    }
    return n;
  }
};
function IGS(e) {
  const t = e.slice(0);
  t.sort((i, r) => r.score - i.score);
  const n = t[0]?.score ?? 0;
  if (n > 0) for (const i of t) i.score /= n;
  return t;
}
ut(), wi(), Sn(), jc(), nt(), ao(), Xn(), Vhe(), Vn();
var xGS = ["Chat:", "Ask Github Copilot"],
  ewm = "Open Edit (Command K)",
  h1r = "Cursor Settings",
  twm = "Open VS Code Settings",
  p1r = ["Open Browser"],
  jSe = class extends Ote {
    constructor(e, t, n, i, r) {
      super(jSe.PREFIX, e), this.instantiationService = t, this.keybindingService = n, this.commandService = i, this.dialogService = r, this.options = e, this.commandsHistory = this._register(this.instantiationService.createInstance(U1));
    }
    async _getPicks(e, t, n) {
      const i = (await this.getCommandPicks(n)).filter(h => !xGS.some(p => (h.commandAlias ?? "").startsWith(p)));
      if (n.isCancellationRequested) return [];
      const r = f6(() => {
          const h = new Jkm();
          h.updateDocuments(i.map(g => ({
            key: g.commandId,
            textChunks: [this.getTfIdfChunk(g)]
          })));
          const p = h.calculateScores(e, n);
          return IGS(p).filter(g => g.score > jSe.TFIDF_THRESHOLD).slice(0, jSe.TFIDF_MAX_RESULTS);
        }),
        s = [];
      for (const h of i) {
        const p = jSe.WORD_FILTER(e, h.label) ?? void 0,
          g = h.commandAlias ? jSe.WORD_FILTER(e, h.commandAlias) ?? void 0 : void 0;
        if (p || g) h.highlights = {
          label: p,
          detail: this.options.showAlias ? g : void 0
        }, s.push(h);else if (e === h.commandId) s.push(h);else if (e.length >= 3) {
          const f = r();
          if (n.isCancellationRequested) return [];
          const v = f.find(b => b.key === h.commandId);
          v && (h.tfIdfScore = v.score, s.push(h));
        }
      }
      const o = new Map();
      for (const h of s) {
        const p = o.get(h.label);
        p ? (h.description = h.commandId, p.description = p.commandId) : o.set(h.label, h);
      }
      s.sort((h, p) => {
        if (h.tfIdfScore && p.tfIdfScore) return h.tfIdfScore === p.tfIdfScore ? h.label.localeCompare(p.label) : p.tfIdfScore - h.tfIdfScore;
        if (h.tfIdfScore) return 1;
        if (p.tfIdfScore) return -1;
        const g = this.commandsHistory.peek(h.commandId),
          f = this.commandsHistory.peek(p.commandId);
        if (g && f) return g > f ? -1 : 1;
        if (g) return -1;
        if (f) return 1;
        if (this.options.suggestedCommandIds) {
          const y = this.options.suggestedCommandIds.has(h.commandId),
            w = this.options.suggestedCommandIds.has(p.commandId);
          if (y && w) return 0;
          if (y) return -1;
          if (w) return 1;
        }
        const v = p1r.includes(h.label),
          b = p1r.includes(p.label);
        return v && b ? p1r.indexOf(h.label) - p1r.indexOf(p.label) : v ? -1 : b ? 1 : h.label.localeCompare(p.label);
      });
      const a = [];
      let c = !1,
        l = !0,
        u = !!this.options.suggestedCommandIds;
      for (let h = 0; h < s.length; h++) {
        const p = s[h];
        h === 0 && this.commandsHistory.peek(p.commandId) && (a.push({
          type: "separator",
          label: k(2182, null)
        }), c = !0), l && p.tfIdfScore !== void 0 && (a.push({
          type: "separator",
          label: k(2183, null)
        }), l = !1), u && p.tfIdfScore === void 0 && !this.commandsHistory.peek(p.commandId) && this.options.suggestedCommandIds?.has(p.commandId) && (a.push({
          type: "separator",
          label: k(2184, null)
        }), c = !0, u = !1), c && p.tfIdfScore === void 0 && !this.commandsHistory.peek(p.commandId) && !this.options.suggestedCommandIds?.has(p.commandId) && (a.push({
          type: "separator",
          label: k(2185, null)
        }), c = !1), a.push(this.toCommandPick(p));
      }
      return this.hasAdditionalCommandPicks(e, n) ? {
        picks: a,
        additionalPicks: (async () => {
          const h = await this.getAdditionalCommandPicks(i, s, e, n);
          if (n.isCancellationRequested) return [];
          const p = h.map(g => this.toCommandPick(g));
          return l && p[0]?.type !== "separator" && p.unshift({
            type: "separator",
            label: k(2186, null)
          }), p;
        })()
      } : a;
    }
    toCommandPick(e) {
      if (e.type === "separator") return e;
      const t = this.keybindingService.lookupKeybinding(e.commandId),
        n = t ? k(2187, null, e.label, t.getAriaLabel()) : e.label;
      return {
        ...e,
        ariaLabel: n,
        detail: this.options.showAlias && e.commandAlias !== e.label ? e.commandAlias : void 0,
        keybinding: t,
        accept: async () => {
          this.commandsHistory.push(e.commandId);
          try {
            e.args?.length ? await this.commandService.executeCommand(e.commandId, ...e.args) : await this.commandService.executeCommand(e.commandId);
          } catch (i) {
            Ia(i) || this.dialogService.error(k(2188, null, e.label), Rg(i));
          }
        }
      };
    }
    getTfIdfChunk({
      label: e,
      commandAlias: t,
      commandDescription: n
    }) {
      let i = e;
      return t && t !== e && (i += ` - ${t}`), n && n.value !== e && (i += ` - ${n.value === n.original ? n.value : `${n.value} (${n.original})`}`), i;
    }
  };
jSe.PREFIX = ">", jSe.TFIDF_THRESHOLD = .5, jSe.TFIDF_MAX_RESULTS = 5, jSe.WORD_FILTER = S5t(lXe, HMe, cXe), jSe = re([C(1, wt), C(2, Yr), C(3, Wn), C(4, Mc)], jSe);
var U1 = class extends Ee {
  constructor(e, t, n) {
    super(), this.storageService = e, this.configurationService = t, this.logService = n, this.configuredCommandsHistoryLength = 0, this.updateConfiguration(), this.load(), this.registerListeners();
  }
  registerListeners() {
    this._register(this.configurationService.onDidChangeConfiguration(e => this.updateConfiguration(e))), this._register(this.storageService.onWillSaveState(e => {
      e.reason === TY.SHUTDOWN && this.saveState();
    }));
  }
  updateConfiguration(e) {
    e && !e.affectsConfiguration("workbench.commandPalette.history") || (this.configuredCommandsHistoryLength = U1.getConfiguredCommandHistoryLength(this.configurationService), U1.cache && U1.cache.limit !== this.configuredCommandsHistoryLength && (U1.cache.limit = this.configuredCommandsHistoryLength, U1.hasChanges = !0));
  }
  load() {
    const e = this.storageService.get(U1.PREF_KEY_CACHE, 0);
    let t;
    if (e) try {
      t = JSON.parse(e);
    } catch (i) {
      this.logService.error(`[CommandsHistory] invalid data: ${i}`);
    }
    const n = U1.cache = new ug(this.configuredCommandsHistoryLength, 1);
    if (t) {
      let i;
      t.usesLRU ? i = t.entries : i = t.entries.sort((r, s) => r.value - s.value), i.forEach(r => n.set(r.key, r.value));
    }
    U1.counter = this.storageService.getNumber(U1.PREF_KEY_COUNTER, 0, U1.counter);
  }
  push(e) {
    U1.cache && (U1.cache.set(e, U1.counter++), U1.hasChanges = !0);
  }
  peek(e) {
    return U1.cache?.peek(e);
  }
  saveState() {
    if (!U1.cache || !U1.hasChanges) return;
    const e = {
      usesLRU: !0,
      entries: []
    };
    U1.cache.forEach((t, n) => e.entries.push({
      key: n,
      value: t
    })), this.storageService.store(U1.PREF_KEY_CACHE, JSON.stringify(e), 0, 0), this.storageService.store(U1.PREF_KEY_COUNTER, U1.counter, 0, 0), U1.hasChanges = !1;
  }
  static getConfiguredCommandHistoryLength(e) {
    const n = e.getValue().workbench?.commandPalette?.history;
    return typeof n == "number" ? n : U1.DEFAULT_COMMANDS_HISTORY_LENGTH;
  }
  static clearHistory(e, t) {
    const n = U1.getConfiguredCommandHistoryLength(e);
    U1.cache = new ug(n), U1.counter = 1, U1.hasChanges = !0;
  }
};
U1.DEFAULT_COMMANDS_HISTORY_LENGTH = 50, U1.PREF_KEY_CACHE = "commandPalette.mru.cache", U1.PREF_KEY_COUNTER = "commandPalette.mru.counter", U1.counter = 1, U1.hasChanges = !1, U1 = re([C(0, _n), C(1, qt), C(2, Gn)], U1), di(), eh(), Sc(), qE(), t9(), RA(), tr(), Lp(), lo(), lse(), I(), nt(), Mn(), we();
var nwm = vn("autoSelectService"),
  AGS = ["line", "group", "folding"],
  RGS = class extends Ee {
    constructor() {
      super(), this.dedupeSelections = e => {
        const t = new Set();
        return e.filter(i => {
          if (!i) return !1;
          const r = `${i.range.startLineNumber},${i.range.startColumn},${i.range.endLineNumber},${i.range.endColumn}`;
          return t.has(r) ? !1 : (t.add(r), !0);
        });
      };
    }
    async heuristicSelect(e, t, n) {
      const i = n?.shouldDedupe ?? !0,
        r = n?.skipSuggestionTypes ?? [],
        s = AGS.filter(h => !r.includes(h)),
        o = await Promise.all(s.map(async h => ({
          type: h,
          range: await this.findSuggestionRangeOfType(e, t, h),
          base: t
        }))),
        c = (await Promise.all(o.map(async h => {
          const p = await this.calculateScore(e, h);
          return {
            ...h,
            score: p
          };
        }))).sort((h, p) => p.score - h.score);
      return (i ? this.dedupeSelections(c) : c).map(h => ({
        score: h.score,
        type: h.type,
        initialSelectionRange: h.range,
        rangeDecorationId: ""
      }));
    }
    async findSuggestionRangeOfType(e, t, n) {
      const i = t.lineNumber,
        r = e.getModel();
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
              const a = this.getLineIndentAt(e, i);
              for (let c = i - 1; c > 0 && !(this.getLineIndentAt(e, c) < a || r.getLineContent(c).trim() === ""); c--) s = c;
              for (let c = i + 1; c <= r.getLineCount() && !(this.getLineIndentAt(e, c) < a || r.getLineContent(c).trim() === ""); c++) o = c;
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
              const a = T9.get(e);
              if (!a) break;
              const c = a.getFoldingModel();
              if (!c) break;
              const l = await c;
              if (!l) break;
              const u = l.getRegionAtLine(i);
              if (u) {
                s = Math.max(1, u.startLineNumber);
                const h = this.getLineIndentAt(e, s),
                  p = this.getLineIndentAt(e, Math.min(r.getLineCount(), u.endLineNumber));
                o = Math.min(r.getLineCount(), h >= p ? u.endLineNumber : u.endLineNumber + 1);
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
    async calculateScore(e, t) {
      let n = 0;
      const i = e.getModel();
      if (!i) return 0;
      const r = t.base.lineNumber,
        s = i.getLineContent(r),
        o = r > 1 && i.getLineContent(r - 1).trim() === "",
        a = r < i.getLineCount() && i.getLineContent(r + 1).trim() === "",
        c = this.getLineIndentAt(e, r),
        l = this.getLineIndentAt(e, t.range.endLineNumber),
        u = this.getLineIndentAt(e, t.range.startLineNumber),
        h = r > 1 ? this.getLineIndentAt(e, r - 1) : 0,
        p = r < i.getLineCount() ? this.getLineIndentAt(e, r + 1) : 0;
      switch (t.type) {
        case "group":
          o && (n += 10), l === u ? n += 10 : n -= 15, !o && h !== c && (n += 5), !o && !a && (n += 3), a && !o && h === c && (n += 10), (u !== c || l !== c) && (n -= 15), c === u && r !== t.range.startLineNumber && (n -= 10), l < u && (n -= 10);
          break;
        case "line":
          o && a && (n += 18), i.uri.fsPath.endsWith(".rs") && s.trim().startsWith("#") && (n += 15);
          break;
        case "folding":
          n += 10, o && (n += 10), l === u && (n += 10), !o && !a && (n += 5), u !== c && (n -= 10), l !== c && (n -= 5), r > t.range.startLineNumber && (n -= 10);
          break;
        default:
          return Promise.resolve(0);
      }
      return n;
    }
    getLineIndentAt(e, t) {
      const n = e.getModel();
      return n ? n.getLineFirstNonWhitespaceColumn(t) : 0;
    }
    rationalizeRange(e, t) {
      const n = Math.max(1, t.startLineNumber),
        i = Math.min(e.getLineCount(), t.endLineNumber);
      return {
        startLineNumber: n,
        startColumn: Math.max(1, t.startColumn),
        endLineNumber: i,
        endColumn: Math.min(e.getLineMaxColumn(i), t.endColumn)
      };
    }
  };
un(nwm, RGS, 1), T8(), tc(), ea(), Tg(), wo(), H2(), CC(), fv(), Ty(), upe(), El(), rl(), If(), lL(), vB(), trt(), u8n(), Nu();
var MGS = e => e.length <= 20 ? e : e.slice(0, Math.floor(20 / 2)) + "..." + e.slice(-Math.floor(20 / 2));
async function DGS(e, t, n, i, r, s) {
  const a = e.getPastGenerations().slice(0, 30).filter(l => l.type !== void 0).map(l => ({
      label: `${l.type} - ${MGS(JSON.stringify(l.textDescription ?? ""))} - ${l.generationUUID}`,
      description: LKi(l.unixMs)
    })),
    c = t.createQuickPick();
  c.items = a, c.placeholder = "Select a recent AI action", c.onDidAccept(async () => {
    const l = c.selectedItems[0];
    l && (c.hide(), await iwm(l, e, t, n, i, r, "ai", void 0, void 0, s));
  }), c.show();
}
async function PGS(e, t, n, i, r, s, o, a) {
  const c = await e.getCppReport();
  if (!c || !c.events.length) {
    n.error("No Cursor Tab actions found");
    return;
  }
  const l = t.createQuickPick();
  l.items = c.events.map(u => ({
    label: `${u.requestId} - ${LKi(u.timestamp)}`,
    description: u.debugInfo?.modelOutput,
    cppReportEvent: u
  })), l.placeholder = "Select a Cursor Tab request (last 20 requests)", l.onDidAccept(async () => {
    const u = l.selectedItems[0];
    u && (l.hide(), await iwm(u, i, t, r, s, o, "cpp", void 0, e, a));
  }), l.show();
}
async function iwm(e, t, n, i, r, s, o, a, c, l) {
  const u = s.privacyMode(),
    h = [{
      label: "Report Good"
    }, {
      label: "Report Bad"
    }, {
      label: "Report with Comment"
    }, {
      label: "Copy Request ID",
      disabled: u,
      description: u ? "Disabled in privacy mode" : void 0
    }, ...(l ? [{
      label: "Open in Prompt Quality"
    }] : [])],
    p = n.createQuickPick();
  p.items = h, p.placeholder = "Choose an action" + (a ? ` (${a})` : ""), p.onDidAccept(async () => {
    const g = p.selectedItems[0];
    if (g) if (p.hide(), o === "ai") {
      const f = e.label.split(" - ").at(-1) ?? "undefined";
      await rwm(g.label, f, t, n, i, r);
    } else {
      const f = e.label.split(" - ").at(0)?.trim() ?? "undefined";
      await rwm(g.label, f, t, n, i, r, c);
    }
  }), p.show();
}
async function rwm(e, t, n, i, r, s, o) {
  switch (e) {
    case "Report Good":
      n.reportGenerationFeedback({
        requestId: t,
        feedbackType: F8e.THUMBS_UP
      });
      break;
    case "Report Bad":
      n.reportGenerationFeedback({
        requestId: t,
        feedbackType: F8e.THUMBS_DOWN
      });
      break;
    case "Report with Comment":
      {
        const a = i.createInputBox();
        a.placeholder = "Type your comment here...", a.onDidAccept(() => {
          const c = a.value;
          c && n.reportGenerationFeedback({
            requestId: t,
            feedbackType: F8e.UNSPECIFIED,
            comment: c
          }), a.hide();
        }), a.show();
        break;
      }
    case "Copy Request ID":
      await s.writeText(t);
      break;
    case "Open in Prompt Quality":
      {
        const a = `http://go/prompts/?requestId=${t}`;
        r.open(a);
        break;
      }
  }
}
var C_a = class P8a extends vt {
  constructor() {
    super({
      id: P8a.ID,
      title: {
        value: P8a.LABEL,
        original: "See Recent AI Actions"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(ju),
      i = t.get(Vs),
      r = t.get(zs),
      s = t.get(Fu),
      o = t.get(Xs),
      c = t.get(Tn).getContextKeyValue(sy.key) ?? !1;
    await DGS(n, i, r, s, o, GBt ? !0 : c);
  }
};
C_a.ID = "workbench.action.reportAIAction", C_a.LABEL = "Developer: Report AI Action";
var LGS = C_a;
Ye(LGS);
var T_a = class L8a extends vt {
  constructor() {
    super({
      id: L8a.ID,
      title: {
        value: L8a.LABEL,
        original: "Copy Recent Cursor Tab Actions"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(D2),
      i = t.get(Fu),
      r = t.get(pi),
      s = await n.getCppReport();
    if (!s || !s.events.length) {
      r.error("No Cursor Tab actions found");
      return;
    }
    const o = s.events.slice(0, 10).map(a => {
      const c = a.debugInfo?.modelOutput ?? "(no diff available)";
      return `Request ID: ${a.requestId}
${c}`;
    }).join(`

\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

`);
    await i.writeText(o), r.info(`Copied ${Math.min(10, s.events.length)} Cursor Tab request IDs + diffs to clipboard`);
  }
};
T_a.ID = "workbench.action.copyRecentCppActions", T_a.LABEL = "Developer: Copy Recent Cursor Tab Actions";
var NGS = T_a;
Ye(NGS);
var swm = class N8a extends vt {
  constructor() {
    super({
      id: N8a.ID,
      title: {
        value: N8a.LABEL,
        original: "See Recent Cursor Tab Actions"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(D2),
      i = t.get(Vs),
      r = t.get(pi),
      s = t.get(zs),
      o = t.get(Fu),
      a = t.get(ju),
      c = t.get(Xs),
      u = t.get(Tn).getContextKeyValue(sy.key) ?? !1;
    await PGS(n, i, r, a, s, o, c, GBt ? !0 : u);
  }
};
swm.ID = "workbench.action.reportCppAction", swm.LABEL = "Developer: Report Cursor Tab Action";
var OGS = "cmdK.clearPromptBar",
  owm = Me.CtrlCmd | Me.Shift | ve.KeyK,
  awm = new Mt("editorFocus", !0);
function cwm(e, t, n, i, r, s) {
  const o = r.getPromptBar(s);
  if (!o) return;
  const a = o.diffId;
  a && (n.reject(a), n.cancel(a));
  const c = o.modifyTextModelPrePromptBarBackwardEdit,
    l = t.getPromptBarCurrentRange(o, i),
    u = o.prePromptBarCursorPosition;
  r.removePromptBar(s), c && c.length > 0 && i && (u && l && fSo(e, {
    startLineNumber: l.startLineNumber,
    endLineNumber: l.endLineNumberExclusive - 1,
    startColumn: 1,
    endColumn: 1
  }, i.uri, u), lBn(i, c));
}
var lwm = class yLr extends vt {
  constructor() {
    super({
      id: c9e,
      title: {
        value: ewm,
        original: ewm
      },
      f1: !0,
      precondition: adh.negate(),
      keybinding: [{
        when: awm.isEqualTo(!0),
        primary: owm,
        weight: 1401,
        args: {
          invocationType: "toggle"
        }
      }, {
        when: awm.isEqualTo(!0) || pSo.isEqualTo(!0),
        primary: Me.CtrlCmd | ve.KeyK,
        weight: 1401,
        args: {
          invocationType: "new"
        }
      }]
    });
  }
  async run(t, n) {
    if (Dc.localMode) return;
    if (!XD(t.get(A1), "cmdk")) {
      t.get(pi).info(`Cmd-K: ${xvt}`);
      return;
    }
    const r = n?.initText,
      s = n?.invocationType,
      o = t.get(ic),
      a = t.get(QD),
      c = t.get(sH),
      l = t.get(Wn),
      u = t.get(qP),
      h = t.get(ys),
      p = t.get(hn),
      g = t.get(XTt),
      f = t.get(hB),
      v = t.get(frt),
      b = t.get(nwm),
      y = t.get(EY),
      w = t.get(pi),
      E = t.get(iP),
      x = t.get(wc),
      A = t.get(Yo);
    if (yLr.isRunning) {
      console.log("StartEditPrompt is already running, skipping");
      return;
    }
    yLr.isRunning = !0;
    try {
      let M = o.getActiveCodeEditor();
      n?.overrideUri && (M = await o.openCodeEditor({
        resource: n.overrideUri,
        options: {
          forceReload: !0,
          preserveFocus: !0
        }
      }, o.getActiveCodeEditor()));
      const D = M?.getModel();
      if (!M || !D) return;
      if (!M.hasModel()) {
        console.error("No model found, cannot edit.");
        return;
      }
      const L = n?.overrideUri ?? M.getModel().uri,
        O = f.getPromptBars().filter(fe => fe.uri.toString() === L.toString());
      if (O.length > 0) {
        const fe = O[O.length - 1],
          me = n?.overrideRange ?? M.getSelection();
        me && !me.isEmpty() ? l.executeCommand(R_a, fe.id) : l.executeCommand(cMe, fe.id);
        return;
      }
      if (E.shouldBlockUriFromReading(L)) {
        w.info("AI Features are disabled for this file.");
        return;
      }
      let F = n?.overrideRange ?? M.getSelection();
      !F.isEmpty() && F.startLineNumber !== F.endLineNumber && F.endColumn === 1 && (F = new Ja(F.startLineNumber, F.startColumn, F.endLineNumber - 1, D.getLineMaxColumn(F.endLineNumber - 1))), l.executeCommand(hSi);
      const H = h.groups;
      let B;
      if (s === "toggle") if (n?.promptBarId) {
        l.executeCommand(dis, n?.promptBarId);
        return;
      } else f.getPromptBars().length > 0 && (B = f.getPromptBars().reduce((fe, me) => me.createdAt > fe.createdAt ? me : fe));
      const G = H.filter(fe => {
          const me = fe.activeEditorPane?.getControl();
          if (me === void 0) return !1;
          try {
            return me.getId() === B?.editorId;
          } catch {
            return !1;
          }
        }),
        j = H.filter(fe => fe.editors.some(me => Sl.isEqual(me.resource, B?.uri)));
      let q = G.some(fe => j.includes(fe));
      if (Sl.isEqual(B?.uri, M.getModel()?.uri) && B?.editorId === M.getId() && (q = !0), B !== void 0 && q) {
        F !== void 0 && !F.isEmpty() ? l.executeCommand(R_a, B.id) : l.executeCommand(cMe, B.id);
        return;
      }
      if (!F) {
        console.error("No selection found, cannot edit.");
        return;
      }
      const z = [],
        Y = [],
        Z = D.getLineContent(F.startLineNumber).trim() === "",
        X = M.getPosition(),
        Q = !1,
        te = F.isEmpty(),
        ee = n?.insertNewLine ?? !0,
        ne = Z;
      if (te && ee && Q) {
        l.executeCommand(AYs);
        return;
      }
      if (te && !ne && ee) {
        if (Q) {
          l.executeCommand(AYs);
          return;
        }
        const fe = await b.heuristicSelect(M, {
          lineNumber: F.startLineNumber,
          column: F.startColumn
        }, {});
        if (fe.length > 0) {
          const me = fe[0];
          F = new Ja(me.initialSelectionRange.startLineNumber, me.initialSelectionRange.startColumn, me.initialSelectionRange.endLineNumber, me.initialSelectionRange.endColumn);
        } else {
          const me = M._getViewModel(),
            Ce = D.getLineLength(F.startLineNumber) + 1,
            ye = yMe.typeWithInterceptors(!1, 0, me.cursorConfig, D, [new Ja(F.startLineNumber, Ce, F.startLineNumber, Ce)], me.getCursorAutoClosedCharacters(), `
`);
          let ke = "",
            Re = null;
          ye.commands[0]?.getEditOperations(D, {
            addEditOperation: () => {},
            trackSelection: () => "test",
            addTrackedEditOperation: (Ne, Ke) => {
              Re = Ne, ke = Ke;
            }
          }), Re !== null && (z.push({
            range: Re,
            text: ke ?? `
`,
            forceMoveMarkers: !0
          }), Y.push(...D.applyEdits(z, !0)), F = new Ja(F.startLineNumber + 1, D.getLineLength(F.startLineNumber + 1), F.startLineNumber + 1, D.getLineLength(F.startLineNumber + 1)));
        }
      }
      y.registerEvent("editor.cmdk.show");
      const oe = B?.id || zn();
      try {
        const me = f.getPromptBars().some(ye => (ye.data.selections?.length ?? 0) > 0),
          Ce = Y$e;
        A.trackEvent("editor.cmdk.show", {
          entry: s ? "keyboard" : "command",
          hasSelection: !F.isEmpty() || me,
          promptBarID: B?.id || oe,
          model: Ce ?? null
        });
      } catch {}
      const ce = D.getLineIndentColumn(F.startLineNumber) ?? 0;
      M.setPosition({
        lineNumber: F.startLineNumber,
        column: ce
      }), M.setSelection({
        startLineNumber: F.startLineNumber,
        startColumn: ce,
        endLineNumber: F.startLineNumber,
        endColumn: ce
      });
      const le = D.deltaDecorations([], [{
          range: {
            startLineNumber: F.startLineNumber,
            endLineNumber: F.endLineNumber,
            startColumn: 1,
            endColumn: D.getLineMaxColumn(F.endLineNumber)
          },
          options: {
            description: "promptBar-tracking-range",
            isWholeLine: !0
          }
        }])[0],
        ue = zv(p.activeEditorPane),
        de = _Bo();
      n?.previousDiff && (de.defaultIntents = de.defaultIntents.filter(fe => fe.intent.case !== "lspSubgraph"));
      const pe = {
        id: oe,
        cellId: ue?.getActiveCell()?.id,
        uri: L,
        currentRangeDecorationId: le,
        generating: !1,
        data: eBb(r),
        height: 40,
        indentColumn: ce,
        editorId: M.getId(),
        forceRerenderInputBox: 1,
        contextSessionUuid: g.createContextSession(de).uuid,
        queryHistory: void 0,
        chatResponse: void 0,
        inlineChatHistory: void 0,
        previousStructuredTextsNewestFirst: [],
        modifyTextModelPrePromptBarForwardEdit: z,
        modifyTextModelPrePromptBarBackwardEdit: Y,
        prePromptBarCursorPosition: X,
        createdAt: Date.now(),
        visible: n?.visible ?? !0,
        ...n
      };
      if (u.pushElement(new w7e("Open prompt bar", "promptbar-open", L, () => {
        cwm(o, a, c, D, f, pe.id);
      }, () => {
        pe.modifyTextModelPrePromptBarForwardEdit.length > 0 && D && lBn(D, pe.modifyTextModelPrePromptBarForwardEdit), f.addPromptBar(Ryo(pe));
      })), f.addPromptBar(Ryo(pe)), l.executeCommand(cMe, pe.id), n?.previousDiff !== void 0) {
        const fe = D.getDecorationRange(le);
        if (fe === null) console.error("decoration range not defined");else {
          const me = {
              currentRange: {
                startLineNumber: F.startLineNumber,
                endLineNumberExclusive: F.endLineNumber + 1
              },
              originalTextLines: n.previousDiff.originalTextLines,
              newTextLines: D.getValueInRange(fe).split(D.getEOL()),
              prompt: n.previousDiff.prompt ?? "",
              generationUUID: zn(),
              attachedToPromptBar: !0,
              isHidden: !1,
              uri: L,
              hideDeletionViewZones: !1,
              changes: []
            },
            Ce = await g.streamRequestWithContextWrapped(pe.contextSessionUuid, {
              request: {},
              finalInput: {
                case: "cmd-k",
                fileUri: L,
                query: n.previousDiff.prompt,
                replaceRange: me.currentRange,
                queryHistory: void 0,
                chatHistory: pe?.inlineChatHistory?.current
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
              generationUUID: zn(),
              abortSignal: new AbortController().signal,
              frozenDesire: "unfreezeOnStreamCompletion"
            }),
            ye = g.getReactiveReadonlyContextSession(pe.contextSessionUuid);
          if (!ye) throw new Error("BIG ARVID BUG: context session is undefined");
          let ke = ye.intents.find(it => it.intent.intent.case === "cmdKCurrentFile")?.items.find(it => it.item.item.case === "cmdKSelection")?.item.item.value;
          if (!ke) throw new Error("BIG ARVID BUG: cmdKSelectionItem is undefined");
          ke = {
            ...ke,
            lines: [...me.originalTextLines],
            startLineNumber: me.currentRange.startLineNumber
          };
          let Re = ye.intents.find(it => it.intent.intent.case === "cmdKCurrentFile")?.items.find(it => it.item.item.case === "cmdKImmediateContext")?.item.item.value;
          if (!Re) throw new Error("BIG ARVID BUG: cmdKImmediateContext is undefined");
          const Ne = Re.lines,
            Ke = [];
          for (let it = 0; it < Ne.length; it++) {
            const Ge = Ne[it].lineNumber;
            if (Ge < me.currentRange.startLineNumber) Ke.push(Ne[it]);else if (Ge === me.currentRange.startLineNumber) for (let Xe = 0; Xe < me.originalTextLines.length; Xe++) Ke.push({
              line: me.originalTextLines[Xe],
              lineNumber: Ge + Xe
            });else Ge >= me.currentRange.endLineNumberExclusive + (me.newTextLines.length - me.originalTextLines.length) && Ke.push({
              line: Ne[it].line,
              lineNumber: Ge - (me.newTextLines.length - me.originalTextLines.length)
            });
          }
          if (Re = {
            ...Re,
            lines: Ke,
            totalNumberOfLinesInFile: Ke.length - (me.newTextLines.length - me.originalTextLines.length)
          }, Ce.ok()) for await (const it of Ce.v);
          const qe = {
            query: {
              query: n.previousDiff.prompt
            },
            immediateContext: Re,
            selection: ke,
            queryHistory: void 0,
            contextItemHashes: []
          };
          me.changes = Yhh(n.previousDiff.originalTextLines, me.newTextLines, !0).changes;
          const je = await x.createModelReference(me.uri, !0);
          a.addDiff(me, je, pe.id), v.addFollowup({
            promptBarId: pe.id,
            req: {
              case: "cmdKQueryHistory",
              queryHistory: qe
            },
            structuredQuery: n.previousDiff.prompt
          });
        }
      }
      return pe.id;
    } finally {
      yLr.isRunning = !1;
    }
  }
};
lwm.isRunning = !1;
var FGS = lwm;
Ye(FGS);
var E_a = class SLr extends vt {
  constructor() {
    super({
      id: SLr.ID,
      title: {
        value: SLr.LABEL,
        original: SLr.LABEL
      }
    });
  }
  run(t, n) {
    const i = t.get(ic).getActiveCodeEditor();
    if (!i) return Promise.resolve();
    const r = i.getModel();
    return r && cwm(t.get(ic), t.get(QD), t.get(sH), r, t.get(hB), n), Promise.resolve();
  }
};
E_a.ID = OGS, E_a.LABEL = "Clear Prompt Bar";
var BGS = E_a;
Ye(BGS);
var I_a = class Qeg extends vt {
  constructor() {
    super({
      id: Qeg.ID,
      title: {
        value: "Remove Followup",
        original: "Remove Followup"
      }
    });
  }
  async run(t, n) {
    t.get(frt).removeFollowup(n);
  }
};
I_a.ID = k_n, I_a.LABEL = "Remove Followup";
var UGS = I_a;
Ye(UGS);
var x_a = class Jeg extends vt {
  constructor() {
    super({
      id: Jeg.ID,
      title: {
        value: "Focus Edit",
        original: "Focus Edit"
      },
      f1: !0
    });
  }
  async run(t, n) {
    const i = t.get(ic),
      r = t.get(Wn),
      s = t.get(wc),
      o = t.get(QD),
      a = t.get(hB),
      c = i.getActiveCodeEditor();
    if (!c) return;
    if (!c.hasModel()) {
      console.error("No model found, cannot edit.");
      return;
    }
    const l = a.getPromptBar(n);
    if (!l) return;
    const u = l.editorId;
    let h = i.listCodeEditors().find(p => p !== void 0 && p.getId() === u);
    if (h?.getModel()?.uri.toString() === l?.uri.toString()) h.focus(), h.revealLineInCenterIfOutsideViewport(Math.max(1, o.getPromptBarCurrentRange(l, h?.getModel())?.startLineNumber ?? 1)), l?.data.inputBoxDelegate.focus(), setTimeout(() => {
      l?.data.inputBoxDelegate.focus();
    }, 100);else {
      if (h !== void 0 && h.focus(), l) {
        let p;
        try {
          p = await s.createModelReference(l?.uri), h = (await i.openCodeEditor({
            resource: l?.uri,
            options: {
              preserveFocus: !0,
              selection: {
                startLineNumber: o.getPromptBarCurrentRange(l, p.object.textEditorModel)?.startLineNumber ?? 1,
                startColumn: 0,
                endLineNumber: o.getPromptBarCurrentRange(l, p.object.textEditorModel)?.startLineNumber ?? 1,
                endColumn: 0
              }
            }
          }, h ?? c)) ?? void 0;
        } finally {
          p?.dispose();
        }
      }
      h !== void 0 && (h.focus(), h.revealLineInCenterIfOutsideViewport(Math.max(1, o.getPromptBarCurrentRange(l, h.getModel())?.startLineNumber ?? 1)));
    }
    r.executeCommand(XYo), r.executeCommand(XYo, h);
  }
};
x_a.ID = cMe, x_a.LABEL = "Focus Edit";
var $GS = x_a;
Ye($GS);
var A_a = class etg extends vt {
  constructor() {
    super({
      id: etg.ID,
      title: {
        value: "Next Prompt Bar",
        original: "Next Prompt Bar"
      },
      f1: !0
    });
  }
  async run(t, n) {
    const i = t.get(ic),
      r = t.get(hB),
      s = t.get(Wn);
    let o;
    const c = [...r.getPromptBars()].sort((u, h) => u.createdAt - h.createdAt),
      l = c.findIndex(u => u.id === n);
    if (l < c.length - 1 ? o = c[l + 1] : o = c[0], o && o.id !== n) s.executeCommand(cMe, o.id);else {
      const u = i.getActiveCodeEditor();
      if (!u || !u.hasModel()) return;
      u.focus();
    }
  }
};
A_a.ID = dis, A_a.LABEL = "Next Prompt Bar";
var HGS = A_a;
Ye(HGS);