var h6x = 1e6,
  wty = Qn("cppBadHeuristics"),
  juu = class {
    constructor(t, e, n) {
      this._reactiveStorageService = t, this._workspaceContextService = e, this._everythingProviderService = n;
    }
    async isValidCppCase({
      model: t,
      modelOutputText: e,
      startingRange: n,
      notebookInfo: i,
      eol: r
    }) {
      if (t.getValueLength() >= h6x) return {
        valid: !0,
        modelOutputText: e
      };
      let {
        isNoOp: s
      } = Buu(t, n, e, r);
      if (s) return {
        valid: !1,
        isInvalidBecauseNoOp: !0
      };
      if (!this._reactiveStorageService.applicationUserPersistentStorage.cppShowWhitespaceOnlyChanges) {
        const u = t.getValueInRange({
            startLineNumber: n.startLineNumber,
            startColumn: n.startColumn,
            endLineNumber: n.endLineNumberInclusive,
            endColumn: n.endColumn
          }),
          {
            charDiffs: d
          } = ozs(u, e, r);
        let h = !0;
        for (const p of d) if ((p.added === !0 || p.removed === !0) && p.value.trim() !== "") {
          h = !1;
          break;
        }
        if (h) return console.log("[Cpp] Bad Case: all changes are whitespace only but user has showWhitespaceOnlyChanges disabled"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      let a = e.split(r),
        l = t.getValue().split(r);
      const c = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.heuristics;
      if (c === void 0) return {
        valid: !0,
        modelOutputText: e
      };
      if (c.includes(n7t.DUPLICATING_LINE_AFTER_SUGGESTION) && e.split(r).length >= 2) {
        const u = e.split(r).slice(-1)[0],
          d = t.getValue().split(r)[n.endLineNumberInclusive];
        if (d !== void 0 && u !== void 0 && d.trim() !== "" && u.trim() !== "" && u === d && u.trim() !== "}" && d.trim() !== "]") return console.log("[Bad Cpp Case] Suggestion is duplicating the line after the suggestion range"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      if (c.includes(n7t.REVERTING_USER_CHANGE)) {
        const u = Uuu(t, n, e, r, i),
          d = this._workspaceContextService.asRelativePath(t.uri);
        for (const h of u) if (await this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.IsRevertingToRecentModel, {
          relativePath: d,
          modelValue: h
        })) return console.log("[Bad CPP Case 4] Reverting a change the user just made"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      if (c.includes(n7t.OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED) && (a = e.split(r), a.length > 1)) {
        l = t.getValue().split(r).slice(n.startLineNumber);
        let u = !0;
        for (let d = 0; d < a.length && !(d === a.length - 1 && a[d] === ""); d++) if (a[d] === void 0 || l[d] === void 0 || a[d].trim() !== l[d].trim()) {
          u = !1;
          break;
        }
        if (u) return console.log("[Bad CPP Case 5] Output extends beyond range but is all same"), {
          valid: !1,
          isInvalidBecauseNoOp: !1
        };
      }
      if (c.includes(n7t.SUGGESTING_RECENTLY_REJECTED_EDIT)) {
        const u = Uuu(t, n, e, r, i),
          d = this._workspaceContextService.asRelativePath(t.uri),
          h = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.recentlyRejectedEditThresholds;
        if (h !== void 0) {
          for (const p of u) if (await this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.IsSuggestingRecentlyRejectedEdit, {
            relativePath: d,
            modelValue: p,
            numberOfTimesSoftRejectedThreshold: h.softRejectThreshold,
            numberOfTimesHardRejectedThreshold: h.hardRejectThreshold
          })) return console.log("[Bad CPP Case 6] Suggesting a recently rejected edit"), {
            valid: !1,
            isInvalidBecauseNoOp: !1
          };
        }
      }
      return {
        valid: !0,
        modelOutputText: e
      };
    }
  };
juu = Ae([F(0, ia), F(1, kr), F(2, vX)], juu), Cn(wty, juu, 2), E(), ta(), Un(), kt(), Ja(), rB();
var Cty = Qn("cppSuggestionService"),
  $uu = class {
    constructor(t) {
      this._reactiveStorageService = t, this.monotonicallyIncreasingSuggestionIdCounter = 1;
    }
    createUnseenSuggestion(t) {
      const e = xi(),
        {
          isNoOp: n
        } = Buu(t.model, t.startingRange, t.diffText, t.eol);
      if (n) return;
      const i = t.model.getValueInRange({
        startLineNumber: t.startingRange.startLineNumber,
        startColumn: t.startingRange.startColumn,
        endLineNumber: t.startingRange.endLineNumberInclusive,
        endColumn: t.startingRange.endColumn
      });
      return i.startsWith(`\r
`) && t.diffText.startsWith(`
`) && (t.diffText = "\r" + t.diffText), {
        uniqueId: e,
        uri: t.model.uri,
        modelVersionWhenInvoked: t.modelVersionWhenInvoked,
        suggestionIsCurrentlyHidden: !0,
        modelVersionWhenCreated: t.model.getVersionId(),
        monotonicallyIncreasingSuggestionId: this.monotonicallyIncreasingSuggestionIdCounter++,
        range: t.startingRange,
        replaceText: t.diffText,
        originalText: i,
        startingSuggestionRange: t.startingRange,
        diffText: t.diffText,
        fullOriginalText: i,
        suggestionTriggerTime: t.suggestionTriggerTime,
        greens: [],
        source: t.source,
        requestId: t.requestId,
        selection: t.selection,
        nextActionId: t.nextActionId,
        bindingId: t.bindingId,
        undoRedoGroup: new Cli(),
        immediatelySeen: !1,
        hasBeenSeen: !1
      };
    }
  };
$uu = Ae([F(0, ia)], $uu), Cn(Cty, $uu, 2), E(), Js();
function p6x(t) {
  if (t) return new zt(t.startLineNumber, t.startColumn, t.endLineNumberInclusive, t.endColumn);
}
function m6x(t, e) {
  if (!(e < 1 || e > t.getLineCount())) return t.getLineContent(e).trim() === "";
}
E();
function f6x(t, e) {
  let n = 0;
  for (; n < t.length && n < e.length && t[n] === e[n];) n++;
  return n;
}
var g6x = 6,
  v6x = .2;
async function _6x(t, e, n) {
  let i = "",
    r = "",
    s = "init";
  for (;;) {
    const o = await t.next();
    if (o.done) break;
    if (o.value.case !== "text") throw new Error(`nextValue.value is not a string in chunkedStreaming (${o.value.case})`);
    const a = o.value.text;
    if (i += a, s !== "non_streaming") for (const l of a) {
      r += l;
      const c = Tty(s, e, n, r);
      if (s = c.state, c.state === "done") return [c.diffText, b6x(t).then(u => i + u)];
      if (c.state === "non_streaming") break;
    }
  }
  return [i, void 0];
}
async function b6x(t) {
  let e = "";
  for (;;) {
    const n = await t.next();
    if (n.done) break;
    if (n.value.case !== "text") throw new Error(`nextValue.value is not a string in vanillaHandleStream (${n.value.case})`);
    e += n.value.text;
  }
  return e;
}
function MWn() {
  let t;
  const e = new Promise(n => {
    t = n;
  });
  if (t === void 0) throw new Error("unreachable");
  return {
    resolve: t,
    promise: e
  };
}
function y6x(t, e, n) {
  const {
      resolve: i,
      promise: r
    } = MWn(),
    {
      resolve: s,
      promise: o
    } = MWn(),
    {
      resolve: a,
      promise: l
    } = MWn();
  return (async () => {
    let c = "",
      u = "",
      d = "init";
    const h = p => {
      i({
        firstChunk: p,
        fullText: void 0
      }), a(p);
    };
    for (;;) {
      const p = await t.next();
      if (p.done) break;
      if (p.value.case === "text") {
        if (c += p.value.text, d !== "non_streaming") for (const f of p.value.text) {
          u += f;
          const g = Tty(d, e, n, u);
          if (d = g.state, g.state === "done") {
            i({
              firstChunk: g.diffText,
              fullText: l
            }), d = "non_streaming";
            break;
          } else if (g.state === "non_streaming") break;
        }
      } else if (p.value.case === "fusedCursorPrediction") s(p.value.prediction);else if (p.value.case === "doneEdit") h(c);else {
        if (p.value.case === "rangeToReplaceOneIndexed" || p.value.case === "modelInfo" || p.value.case === "beginEdit") break;
        {
          const f = p.value;
        }
      }
    }
    h(c), s(null);
  })(), {
    text: r,
    fusedCursorPrediction: o
  };
}
function S6x(t) {
  const {
      resolve: e,
      promise: n
    } = MWn(),
    {
      resolve: i,
      promise: r
    } = MWn(),
    {
      resolve: s,
      promise: o
    } = MWn();
  return (async () => {
    let a = "",
      l,
      c = null,
      u;
    for (;;) {
      const d = await t.next();
      if (d.done) break;
      if (d.value.case === "text") a += d.value.text;else if (d.value.case === "fusedCursorPrediction") c = {
        action: "fusedCursorPrediction",
        fusedCursorPrediction: {
          ...d.value.prediction,
          shouldAdjustLineNumber: !1
        }
      }, i(c);else if (d.value.case === "doneEdit") e(l === void 0 ? void 0 : {
        rewriteRange: l,
        text: a,
        bindingId: u
      });else if (d.value.case === "rangeToReplaceOneIndexed") l = d.value.range, u = u ?? d.value.bindingId;else {
        if (d.value.case === "modelInfo") throw new Error("multidiffHandleStream does not support rangeToReplaceOneIndexed or modelInfo");
        if (d.value.case === "beginEdit") {
          c == null && i({
            action: "nextEdit"
          }), s(t);
          break;
        } else {
          const h = d.value;
        }
      }
    }
    e(void 0), i(null), s(null);
  })(), {
    text: n,
    nextAction: r,
    nextStream: o
  };
}
function k6x(t, e) {
  let n = 0,
    i = 0;
  for (; n < t.length && i < e.length;) t[n] === e[i] && n++, i++;
  return n === t.length;
}
function w6x(t, e, n) {
  if (!e.startsWith(t)) return !1;
  const i = e.slice(t.length);
  return i.length > 6 && i === n;
}
function Tty(t, e, n, i) {
  switch (t) {
    case "init":
      {
        if (e.startsWith(i)) return {
          state: "init"
        };
        if (i.split(`
`).length <= n) return {
          state: "non_streaming"
        };
        t = "maybe_line_match";
      }
    case "maybe_line_match":
      if (i.endsWith(`
`)) {
        const r = i.split(`
`),
          s = e.split(`
`),
          o = r.length - 2,
          a = r[o].trim(),
          l = s[o].trim(),
          c = s.slice(o + 1).map(h => h.trim()).filter(h => h !== "")[0];
        if (c !== void 0 && c === a) return {
          state: "maybe_line_match"
        };
        if (!k6x(l, a)) return {
          state: "non_streaming"
        };
        if (w6x(l, a, c)) return {
          state: "non_streaming"
        };
        if (a.length - l.length < g6x) return {
          state: "non_streaming"
        };
        const d = f6x(l, a);
        return l.length <= 2 || d / Math.min(l.length, a.length) > v6x ? {
          state: "done",
          diffText: [...r.slice(0, o + 1), ...s.slice(o + 1)].join(`
`)
        } : {
          state: "non_streaming"
        };
      } else return {
        state: "maybe_line_match"
      };
    case "non_streaming":
      return {
        state: "non_streaming"
      };
    case "done":
      throw new Error("Unexpected state: DONE");
  }
}
za(), s_(), Rr(), E(), Un(), au(), kt(), Gs();
var Huu = Qn("aiAssertService"),
  Wuu = class {
    constructor(t, e) {
      this.productService = t, this.notificationService = e, this.hasShownSet = new Set();
    }
    assert(t, e, n) {}
  };
Wuu = Ae([F(0, _c), F(1, $r)], Wuu), Cn(Huu, Wuu, 1), yy(), Ult(), ao(), ym(), iqt(), cqt(), Oa(), Fd(), Vi(), nu(), hf(), E(), Vi();
var Guu = new pn("cppSnoozed", !1, "Whether Cursor Tab is currently snoozed"),
  Ety = new pn("cppEnabled", !0, "Whether Cursor Tab is currently enabled");
x2(), $Ce(), b7s(), Da(), Xk(), jc(), U4(), er(), oU(), Nxn(), bs(), Zw(), R6n(), ble(), xw(), eMe();
var C6x = 25,
  T6x = 60,
  quu = 5e6,
  Ity = !1,
  QU = Ity ? console.log : () => {},
  _er = Ity ? console.error : () => {},
  zuu = "cpp.shouldAcceptTab";
function xty(t) {
  return t.uri.scheme === "untitled" ? t.uri.scheme : t.getLanguageId();
}
var Vuu = class Boo extends ln {
  constructor() {
    super({
      id: Boo.ID,
      title: {
        value: Boo.LABEL,
        original: Boo.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    e.get(ts).login();
  }
};
Vuu.ID = "editor.cpp.login", Vuu.LABEL = "Log In to Cursor";
var Aty = Vuu;
Ht(Aty);