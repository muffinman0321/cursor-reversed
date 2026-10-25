async function VZp(t, e, n, i, r, s) {
  const o = t.get(CD),
    a = t.get(Fx);
  let l, c;
  Z1(n) ? (l = n.getModel(), c = new RHe(n, 5, void 0, r)) : (l = n, c = new Zci(n, r));
  let u;
  try {
    const d = await e.provideDocumentFormattingEdits(l, l.getFormattingOptions(), c.token);
    if (u = await o.computeMoreMinimalEdits(l.uri, d), c.token.isCancellationRequested) return !0;
  } finally {
    c.dispose();
  }
  if (!u || u.length === 0) return !1;
  if (Z1(n)) FXr.execute(n, u, i !== 2), i !== 2 && n.revealPositionInCenterIfOutsideViewport(n.getPosition(), 1);else {
    const [{
        range: d
      }] = u,
      h = new _u(d.startLineNumber, d.startColumn, d.endLineNumber, d.endColumn);
    l.pushEditOperations([h], u.map(p => ({
      text: p.text,
      range: zt.lift(p.range),
      forceMoveMarkers: !0
    })), p => {
      for (const {
        range: f
      } of p) if (zt.areIntersectingOrTouching(f, h)) return [new _u(f.startLineNumber, f.startColumn, f.endLineNumber, f.endColumn)];
      return null;
    });
  }
  return a.playSignal(Nb.format, {
    userGesture: s
  }), !0;
}
async function Ygk(t, e, n, i, r, s) {
  const o = e.documentRangeFormattingEditProvider.ordered(n);
  for (const a of o) {
    const l = await Promise.resolve(a.provideDocumentRangeFormattingEdits(n, i, r, s)).catch(aP);
    if (TC(l)) return await t.computeMoreMinimalEdits(n.uri, l);
  }
}
async function Xgk(t, e, n, i, r) {
  const s = g0i(e.documentFormattingEditProvider, e.documentRangeFormattingEditProvider, n);
  for (const o of s) {
    const a = await Promise.resolve(o.provideDocumentFormattingEdits(n, i, r)).catch(aP);
    if (TC(a)) return await t.computeMoreMinimalEdits(n.uri, a);
  }
}
function KZp(t, e, n, i, r, s, o) {
  const a = e.onTypeFormattingEditProvider.ordered(n);
  return a.length === 0 || a[0].autoFormatTriggerCharacters.indexOf(r) < 0 ? Promise.resolve(void 0) : Promise.resolve(a[0].provideOnTypeFormattingEdits(n, i, r, s, o)).catch(aP).then(l => t.computeMoreMinimalEdits(n.uri, l));
}
var fUa,
  v0i,
  rqt = L({
    "format.js"() {
      "use strict";

      E(), ho(), fo(), bi(), PT(), v8(), Eo(), Sn(), M6e(), A0(), qc(), Js(), wy(), PW(), Pm(), $Zp(), ds(), M0(), kt(), Bf(), Xi(), p2(), fUa = class kvu {
        static setFormatterSelector(e) {
          return {
            dispose: kvu._selectors.unshift(e)
          };
        }
        static async select(e, n, i, r) {
          if (e.length === 0) return;
          const s = ip.first(kvu._selectors);
          if (s) return await s(e, n, i, r);
        }
      }, fUa._selectors = new WN(), v0i = fUa, us.registerCommand("_executeFormatRangeProvider", async function (t, ...e) {
        const [n, i, r] = e;
        Gv(st.isUri(n)), Gv(zt.isIRange(i));
        const s = t.get(zh),
          o = t.get(CD),
          a = t.get(Dd),
          l = await s.createModelReference(n);
        try {
          return Ygk(o, a, l.object.textEditorModel, zt.lift(i), r, Qs.None);
        } finally {
          l.dispose();
        }
      }), us.registerCommand("_executeFormatDocumentProvider", async function (t, ...e) {
        const [n, i] = e;
        Gv(st.isUri(n));
        const r = t.get(zh),
          s = t.get(CD),
          o = t.get(Dd),
          a = await r.createModelReference(n);
        try {
          return Xgk(s, o, a.object.textEditorModel, i, Qs.None);
        } finally {
          a.dispose();
        }
      }), us.registerCommand("_executeFormatOnTypeProvider", async function (t, ...e) {
        const [n, i, r, s] = e;
        Gv(st.isUri(n)), Gv(rr.isIPosition(i)), Gv(typeof r == "string");
        const o = t.get(zh),
          a = t.get(CD),
          l = t.get(Dd),
          c = await o.createModelReference(n);
        try {
          return KZp(a, l, c.object.textEditorModel, rr.lift(i), r, s, Qs.None);
        } finally {
          c.dispose();
        }
      });
    }
  });
function Qgk(t) {
  const e = new Map(),
    n = [],
    i = s => {
      const o = `${s.startLineNumber},${s.startColumn},${s.endLineNumber},${s.endColumn}`;
      let a = e.get(o);
      return a === void 0 && (a = n.length, n.push([s.startLineNumber, s.startColumn, s.endLineNumber, s.endColumn]), e.set(o, a)), a;
    },
    r = [];
  for (const s of t.suggestions) {
    let o;
    s.range && (o = zt.isIRange(s.range) ? i(s.range) : [i(s.range.insert), i(s.range.replace)]), r.push({
      a: s.label,
      b: s.kind,
      m: s.tags,
      c: s.detail,
      d: s.documentation,
      e: s.sortText,
      f: s.filterText,
      g: s.preselect,
      h: s.insertText,
      i: s.insertTextRules,
      j: o,
      k: s.commitCharacters,
      l: s.additionalTextEdits,
      n: s.command
    });
  }
  return {
    $compactCompletionList: 1,
    ranges: n,
    suggestions: r,
    incomplete: t.incomplete,
    duration: t.duration
  };
}
var Zgk = L({
  "completionListDto.js"() {
    "use strict";

    E(), Js();
  }
});
function YZp() {
  return _0i.at(-1);
}
function Jgk(t) {
  return _0i.push(t), On(() => {
    const e = _0i.indexOf(t);
    e >= 0 && _0i.splice(e, 1);
  });
}
async function gUa(t, e, n, i = jXr.default, r = {
  triggerKind: g1t.Invoke
}, s = Qs.None) {
  const o = new eT();
  n = n.clone();
  const a = e.getWordAtPosition(n),
    l = a ? new zt(n.lineNumber, a.startColumn, n.lineNumber, a.endColumn) : zt.fromPositions(n),
    c = {
      replace: l,
      insert: l.setEndPosition(n.lineNumber, n.column)
    },
    u = [],
    d = new Pt(),
    h = [];
  let p = !1;
  const f = (_, b, y) => {
      let S = !1;
      if (!b) return S;
      for (const k of b.suggestions) if (!i.kindFilter.has(k.kind)) {
        if (!i.showDeprecated && k?.tags?.includes(mli.Deprecated)) continue;
        k.range || (k.range = c), k.sortText || (k.sortText = typeof k.label == "string" ? k.label : k.label.label), !p && k.insertTextRules && k.insertTextRules & fli.InsertAsSnippet && (p = T0e.guessNeedsClipboard(k.insertText)), u.push(new QZp(n, k, b, _)), S = !0;
      }
      return Cke(b) && d.add(b), h.push({
        providerName: _._debugDisplayName ?? "unknown_provider",
        elapsedProvider: b.duration ?? -1,
        elapsedOverall: y.elapsed()
      }), S;
    },
    g = (async () => {
      const _ = YZp();
      if (!_ || i.kindFilter.has(K_.Snippet)) return;
      const b = i.providerItemsToReuse.get(_);
      if (b) {
        b.forEach(k => u.push(k));
        return;
      }
      if (i.providerFilter.size > 0 && !i.providerFilter.has(_)) return;
      const y = new eT(),
        S = await _.provideCompletionItems(e, n, r, s);
      f(_, S, y);
    })();
  for (const _ of t.orderedGroups(e)) {
    let b = !1;
    if (await Promise.all(_.map(async y => {
      if (i.providerItemsToReuse.has(y)) {
        const S = i.providerItemsToReuse.get(y);
        S.forEach(k => u.push(k)), b = b || S.length > 0;
        return;
      }
      if (!(i.providerFilter.size > 0 && !i.providerFilter.has(y))) try {
        const S = new eT(),
          k = await y.provideCompletionItems(e, n, r, s);
        b = f(y, k, S) || b;
      } catch (S) {
        aP(S);
      }
    })), b || s.isCancellationRequested) break;
  }
  return await g, s.isCancellationRequested ? (d.dispose(), Promise.reject(new Mc())) : new ZZp(u.sort(nvk(i.snippetSortOrder)), p, {
    entries: h,
    elapsed: o.elapsed()
  }, d);
}
function vUa(t, e) {
  if (t.sortTextLow && e.sortTextLow) {
    if (t.sortTextLow < e.sortTextLow) return -1;
    if (t.sortTextLow > e.sortTextLow) return 1;
  }
  return t.textLabel < e.textLabel ? -1 : t.textLabel > e.textLabel ? 1 : t.completion.kind - e.completion.kind;
}
function evk(t, e) {
  if (t.completion.kind !== e.completion.kind) {
    if (t.completion.kind === K_.Snippet) return -1;
    if (e.completion.kind === K_.Snippet) return 1;
  }
  return vUa(t, e);
}
function tvk(t, e) {
  if (t.completion.kind !== e.completion.kind) {
    if (t.completion.kind === K_.Snippet) return 1;
    if (e.completion.kind === K_.Snippet) return -1;
  }
  return vUa(t, e);
}
function nvk(t) {
  return b0i.get(t);
}
function XZp(t, e) {
  t.getContribution("editor.contrib.suggestController")?.triggerSuggest(new Set().add(e), void 0, !0);
}
var Yv,
  got,
  QZp,
  UXr,
  jXr,
  _0i,
  ZZp,
  b0i,
  sqt,
  vot = L({
    "suggest.js"() {
      "use strict";

      E(), fo(), bi(), hF(), Ve(), GN(), Eo(), Sn(), qc(), Js(), Ey(), Pm(), P6e(), Lt(), ss(), ds(), Vi(), Zgk(), Bf(), h0i(), g_(), i9t(), Yv = {
        Visible: MXr,
        HasFocusedSuggestion: new pn("suggestWidgetHasFocusedSuggestion", !1, D(1589, null)),
        DetailsVisible: new pn("suggestWidgetDetailsVisible", !1, D(1590, null)),
        MultipleSuggestions: new pn("suggestWidgetMultipleSuggestions", !1, D(1591, null)),
        MakesTextEdit: new pn("suggestionMakesTextEdit", !0, D(1592, null)),
        AcceptSuggestionsOnEnter: new pn("acceptSuggestionOnEnter", !0, D(1593, null)),
        HasInsertAndReplaceRange: new pn("suggestionHasInsertAndReplaceRange", !1, D(1594, null)),
        InsertMode: new pn("suggestionInsertMode", void 0, {
          type: "string",
          description: D(1595, null)
        }),
        CanResolve: new pn("suggestionCanResolve", !1, D(1596, null))
      }, got = new Nt("suggestWidgetStatusBar"), QZp = class {
        constructor(t, e, n, i) {
          this.position = t, this.completion = e, this.container = n, this.provider = i, this.isInvalid = !1, this.score = ene.Default, this.distance = 0, this.textLabel = typeof e.label == "string" ? e.label : e.label?.label, this.labelLow = this.textLabel.toLowerCase(), this.isInvalid = !this.textLabel, this.sortTextLow = e.sortText && e.sortText.toLowerCase(), this.filterTextLow = e.filterText && e.filterText.toLowerCase(), this.extensionId = e.extensionId, zt.isIRange(e.range) ? (this.editStart = new rr(e.range.startLineNumber, e.range.startColumn), this.editInsertEnd = new rr(e.range.endLineNumber, e.range.endColumn), this.editReplaceEnd = new rr(e.range.endLineNumber, e.range.endColumn), this.isInvalid = this.isInvalid || zt.spansMultipleLines(e.range) || e.range.startLineNumber !== t.lineNumber) : (this.editStart = new rr(e.range.insert.startLineNumber, e.range.insert.startColumn), this.editInsertEnd = new rr(e.range.insert.endLineNumber, e.range.insert.endColumn), this.editReplaceEnd = new rr(e.range.replace.endLineNumber, e.range.replace.endColumn), this.isInvalid = this.isInvalid || zt.spansMultipleLines(e.range.insert) || zt.spansMultipleLines(e.range.replace) || e.range.insert.startLineNumber !== t.lineNumber || e.range.replace.startLineNumber !== t.lineNumber || e.range.insert.startColumn !== e.range.replace.startColumn), typeof i.resolveCompletionItem != "function" && (this._resolveCache = Promise.resolve(), this._resolveDuration = 0);
        }
        get isResolved() {
          return this._resolveDuration !== void 0;
        }
        get resolveDuration() {
          return this._resolveDuration !== void 0 ? this._resolveDuration : -1;
        }
        async resolve(t) {
          if (!this._resolveCache) {
            const e = t.onCancellationRequested(() => {
                this._resolveCache = void 0, this._resolveDuration = void 0;
              }),
              n = new eT(!0);
            this._resolveCache = Promise.resolve(this.provider.resolveCompletionItem(this.completion, t)).then(i => {
              Object.assign(this.completion, i), this._resolveDuration = n.elapsed();
            }, i => {
              Ra(i) && (this._resolveCache = void 0, this._resolveDuration = void 0);
            }).finally(() => {
              e.dispose();
            });
          }
          return this._resolveCache;
        }
      }, UXr = class {
        constructor(e = 2, n = new Set(), i = new Set(), r = new Map(), s = !0) {
          this.snippetSortOrder = e, this.kindFilter = n, this.providerFilter = i, this.providerItemsToReuse = r, this.showDeprecated = s;
        }
      }, UXr.default = new UXr(), jXr = UXr, _0i = [], ZZp = class {
        constructor(t, e, n, i) {
          this.items = t, this.needsClipboard = e, this.durations = n, this.disposable = i;
        }
      }, b0i = new Map(), b0i.set(0, evk), b0i.set(2, tvk), b0i.set(1, vUa), us.registerCommand("_executeCompletionItemProvider", async (t, ...e) => {
        const [n, i, r, s] = e;
        Gv(st.isUri(n)), Gv(rr.isIPosition(i)), Gv(typeof r == "string" || !r), Gv(typeof s == "number" || !s);
        const {
            completionProvider: o
          } = t.get(Dd),
          a = await t.get(zh).createModelReference(n);
        try {
          const l = {
              incomplete: !1,
              suggestions: []
            },
            c = [],
            u = a.object.textEditorModel.validatePosition(i),
            d = await fAe(fA("suggest.provideSuggestionItems"), async () => await gUa(o, a.object.textEditorModel, u, void 0, {
              triggerCharacter: r ?? void 0,
              triggerKind: r ? g1t.TriggerCharacter : g1t.Invoke
            }));
          for (const h of d.items) c.length < (s ?? 0) && c.push(h.resolve(Qs.None)), l.incomplete = l.incomplete || h.container.incomplete, l.suggestions.push(h.completion);
          try {
            return await Promise.all(c), Qgk(l);
          } finally {
            setTimeout(() => d.disposable.dispose(), 100);
          }
        } finally {
          a.dispose();
        }
      }), sqt = class {
        static isAllOff(t) {
          return t.other === "off" && t.comments === "off" && t.strings === "off";
        }
        static isAllOn(t) {
          return t.other === "on" && t.comments === "on" && t.strings === "on";
        }
        static valueFor(t, e) {
          switch (e) {
            case 1:
              return t.comments;
            case 2:
              return t.strings;
            default:
              return t.other;
          }
        }
      };
    }
  }),
  VS,
  y0i = L({
    "inlineCompletionContextKeys.js"() {
      "use strict";

      E(), Vi(), Lt(), Lt(), VS = class {}, VS.inlineSuggestionVisible = new pn("inlineSuggestionVisible", !1, D(1334, null)), VS.inlineSuggestionHasIndentation = new pn("inlineSuggestionHasIndentation", !1, D(1335, null)), VS.inlineSuggestionHasIndentationLessThanTabSize = new pn("inlineSuggestionHasIndentationLessThanTabSize", !0, D(1336, null)), VS.suppressSuggestions = new pn("inlineSuggestionSuppressSuggestions", void 0, D(1337, null)), VS.cursorInIndentation = new pn("cursorInIndentation", !1, D(1338, null)), VS.hasSelection = new pn("editor.hasSelection", !1, D(1339, null)), VS.cursorAtInlineEdit = new pn("cursorAtInlineEdit", !1, D(1340, null)), VS.inlineEditVisible = new pn("inlineEditIsVisible", !1, D(1341, null)), VS.tabShouldJumpToInlineEdit = new pn("tabShouldJumpToInlineEdit", !1, D(1342, null)), VS.tabShouldAcceptInlineEdit = new pn("tabShouldAcceptInlineEdit", !1, D(1343, null)), VS.inInlineEditsPreviewEditor = new pn("inInlineEditsPreviewEditor", !0, D(1344, null));
    }
  }),
  ivk = L({
    "snippetSession.css"() {}
  });
function _Ua(t, e) {
  const {
    os: n,
    tildify: i,
    relative: r
  } = e;
  if (r) {
    const a = rvk(t, r, n);
    if (typeof a == "string") return a;
  }
  let s = t.fsPath;
  if (n === 1 && !La ? s = s.replace(/\//g, "\\") : n !== 1 && La && (s = s.replace(/\\/g, "/")), n !== 1 && i?.userHome) {
    const a = i.userHome.fsPath;
    let l;
    t.scheme !== i.userHome.scheme && t.path[0] === Cd.sep && t.path[1] !== Cd.sep ? l = i.userHome.with({
      path: t.path
    }).fsPath : l = s, s = tbe(l, a, n);
  }
  return (n === 1 ? Xw : Cd).normalize(AFe(s, n === 1));
}
function rvk(t, e, n) {
  const i = n === 1 ? Xw : Cd,
    r = n === 3 ? Iu : h$e,
    s = e.getWorkspace(),
    o = s.folders.at(0);
  if (!o) return;
  t.scheme !== o.uri.scheme && t.path[0] === Cd.sep && t.path[1] !== Cd.sep && (t = o.uri.with({
    path: t.path
  }));
  const a = e.getWorkspaceFolder(t);
  if (!a) return;
  let l;
  if (r.isEqual(a.uri, t) ? l = "" : l = r.relativePath(a.uri, t) ?? "", l && (l = i.normalize(l)), s.folders.length > 1 && !e.noPrefix) {
    const c = a.name ? a.name : r.basenameOrAuthority(a.uri);
    l = l ? `${c} \u2022 ${l}` : c;
  }
  return l;
}
function AFe(t, e = La) {
  return $pn(t, e) ? t.charAt(0).toUpperCase() + t.slice(1) : t;
}
function tbe(t, e, n = Hf) {
  if (n === 1 || !t || !e) return t;
  let i = HXr.original === e ? HXr.normalized : void 0;
  i || (i = e, La && (i = ebt(i)), i = `${Ike(i, Cd.sep)}${Cd.sep}`, HXr = {
    original: e,
    normalized: i
  });
  let r = t;
  return La && (r = ebt(r)), (n === 3 ? r.startsWith(i) : X_t(r, i)) ? `~/${r.substr(i.length)}` : t;
}
function S0i(t, e) {
  return t.replace(/^~($|\/|\\)/, `${e}$1`);
}
function bUa(t, e = yS) {
  const n = new Array(t.length);
  let i = !1;
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    if (s === "") {
      n[r] = `.${e}`;
      continue;
    }
    if (!s) {
      n[r] = s;
      continue;
    }
    i = !0;
    let o = "",
      a = s;
    a.indexOf(PEn) === 0 ? (o = a.substr(0, a.indexOf(PEn) + PEn.length), a = a.substr(a.indexOf(PEn) + PEn.length)) : a.indexOf(e) === 0 ? (o = a.substr(0, a.indexOf(e) + e.length), a = a.substr(a.indexOf(e) + e.length)) : a.indexOf(MEn) === 0 && (o = a.substr(0, a.indexOf(MEn) + MEn.length), a = a.substr(a.indexOf(MEn) + MEn.length));
    const l = a.split(e);
    for (let c = 1; i && c <= l.length; c++) for (let u = l.length - c; i && u >= 0; u--) {
      i = !1;
      let d = l.slice(u, u + c).join(e);
      for (let h = 0; !i && h < t.length; h++) if (h !== r && t[h] && t[h].indexOf(d) > -1) {
        const p = u + c === l.length,
          f = u > 0 && t[h].indexOf(e) > -1 ? e + d : d,
          g = t[h].endsWith(f);
        i = !p || g;
      }
      if (!i) {
        let h = "";
        (l[0].endsWith(":") || o !== "") && (u === 1 && (u = 0, c++, d = l[0] + e + d), u > 0 && (h = l[0] + e), h = o + h), u > 0 && (h = h + SUa + e), h = h + d, u + c < l.length && (h = h + e + SUa), n[r] = h;
      }
    }
    i && (n[r] = s);
  }
  return n;
}
function JZp(t, e = Object.create(null)) {
  const n = [];
  let i = !1,
    r = "";
  for (const s of t) if (s === "$" || i && s === "{") r && n.push({
    value: r,
    type: 0
  }), r = "", i = !0;else if (s === "}" && i) {
    const o = e[r];
    if (typeof o == "string") o.length && n.push({
      value: o,
      type: 1
    });else if (o) {
      const a = n[n.length - 1];
      (!a || a.type !== 2) && n.push({
        value: o.label,
        type: 2
      });
    }
    r = "", i = !1;
  } else r += s;
  return r && !i && n.push({
    value: r,
    type: 0
  }), n.filter((s, o) => {
    if (s.type === 2) {
      const a = n[o - 1],
        l = n[o + 1];
      return [a, l].every(c => c && (c.type === 1 || c.type === 0) && c.value.length > 0);
    }
    return !0;
  }).map(s => s.value).join("");
}
function _ot(t, e) {
  return vr || e ? t.replace(/\(&&\w\)|&&/g, "").replace(/&/g, vr ? "&" : "&&") : t.replace(/&&|&/g, n => n === "&" ? "&&" : "&");
}
function $Xr(t, e) {
  const n = t.replace(/\(&&\w\)|&&/g, "");
  if (e) return n;
  if (vr) return {
    withMnemonic: n,
    withoutMnemonic: n
  };
  let i;
  return La ? i = t.replace(/&&|&/g, r => r === "&" ? "&&" : "&") : i = t.replace(/&&/g, "_"), {
    withMnemonic: i,
    withoutMnemonic: n
  };
}
function yUa(t) {
  return t.replace(/&/g, "&&");
}
function eJp(t) {
  if (t.endsWith("]")) {
    const e = t.lastIndexOf(" [", t.length - 2);
    if (e !== -1) {
      const n = tJp(t.substring(0, e)),
        i = t.substring(e);
      return {
        name: n.name + i,
        parentPath: n.parentPath
      };
    }
  }
  return tJp(t);
}
function tJp(t) {
  const e = t.indexOf("/") !== -1 ? Cd : Xw,
    n = e.basename(t),
    i = e.dirname(t);
  return n.length ? {
    name: n,
    parentPath: i
  } : {
    name: i,
    parentPath: ""
  };
}