var gT_,
  vT_,
  _T_,
  bT_,
  yT_,
  ST_,
  kT_,
  wT_,
  CT_,
  TT_,
  ET_,
  IT_,
  xT_,
  AT_,
  RT_,
  PT_,
  MT_,
  DT_,
  NT_,
  LT_,
  OT_,
  FT_,
  BT_,
  UT_,
  jT_,
  $T_,
  HT_,
  WT_,
  GT_,
  qT_,
  zT_,
  VT_,
  KT_,
  n$i,
  Dnn,
  Nnn,
  W9n,
  Lnn,
  MMt,
  G9n,
  y7s,
  YT_,
  XT_,
  QT_,
  ZT_,
  jZC = L({
    "DiffSourceRegistryDebugSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), W1(), vk(), BZC(), gT_ = Ct("<span class=source-badge>[<!>]"), vT_ = Ct("<span class=descriptor-streaming title=Streaming>\u23F3"), _T_ = Ct("<div class=descriptor-expanded>"), bT_ = Ct("<div class=descriptor-container><div><span class=descriptor-toggle></span><span class=descriptor-file></span><span class=descriptor-range></span><span class=descriptor-changes> change</span><span class=descriptor-id>#"), yT_ = Ct("<div>Generation ID: "), ST_ = Ct("<div>Composer ID: "), kT_ = Ct("<div>Tool Call ID: "), wT_ = Ct("<div>Patch IDs: "), CT_ = Ct("<div>Source: "), TT_ = Ct("<div>Created: "), ET_ = Ct("<div>Hide Deletion View Zones: Yes"), IT_ = Ct("<div>Show Native Accept/Reject: Yes"), xT_ = Ct("<div>Hide Decorations: Yes"), AT_ = Ct("<div class=detail-section><span class=detail-label>Metadata:</span><div class=detail-nested>"), RT_ = Ct("<div>Active Line: "), PT_ = Ct("<div>Pending Range: L<!>-"), MT_ = Ct("<div class=detail-section><span class=detail-label>Streaming State:</span><div class=detail-nested>"), DT_ = Ct("<div class=descriptor-details><div class=detail-row><span class=detail-label>Full ID:</span><span class=detail-value></span></div><div class=detail-row><span class=detail-label>URI:</span><span class=detail-value></span></div><div class=detail-row><span class=detail-label>Range:</span><span class=detail-value>Line <!> to <!> (<!> lines)</span></div><div class=detail-section><span class=detail-label>Changes (<!>):</span><div class=changes-container>"), NT_ = Ct('<div class="diff-section diff-removed"><div class=diff-section-header>Before (<!> line<!>)</div><div class=diff-lines>'), LT_ = Ct('<div class="diff-section diff-added"><div class=diff-section-header>After (<!> line<!>)</div><div class=diff-lines>'), OT_ = Ct("<div class=diff-empty>No line content available"), FT_ = Ct("<div class=change-item><div class=change-header>Change <!>:<span></span></div><div class=change-ranges><div>Original: L<!>-</div><div>Current: L<!>-</div></div><div class=change-diff-view>"), BT_ = Ct('<div class="diff-line diff-line-removed"><span class=diff-line-prefix>-</span><span class=diff-line-content>'), UT_ = Ct('<div class="diff-line diff-line-added"><span class=diff-line-prefix>+</span><span class=diff-line-content>'), jT_ = Ct("<div class=sources-panel><div class=panel-header><h4>Registered Sources (<!>)</h4></div><div class=sources-list>"), $T_ = Ct("<div class=empty-message>No sources registered"), HT_ = Ct("<div><span class=source-descriptor-count> descriptor"), WT_ = Ct("<div class=diff-registry-header><h3>Diff Source Registry Debugger</h3><p class=description>Live view of all registered diff sources and their descriptors. Click a source to filter. Click a descriptor to see details."), GT_ = Ct("<span class=current-file-name>(<!>)"), qT_ = Ct("<div class=diff-registry-controls><label class=filter-checkbox><input type=checkbox><span>Current file only</span></label><span class=descriptor-count>"), zT_ = Ct("<span class=filter-indicator>(filtered by: <!>)<span class=clear-filter>\xD7"), VT_ = Ct("<div class=diff-registry-content><div class=descriptors-panel><div class=panel-header><h4>Descriptors</h4></div><div class=descriptors-list>"), KT_ = Ct("<div class=empty-message>"), n$i = ys([]), Dnn = ys([]), Nnn = ys(null), W9n = ys(!1), Lnn = ys(null), MMt = ys(new Set()), G9n = ys(null), y7s = ys(t => {
        let e = t(Dnn);
        const n = t(G9n);
        if (n && (e = e.filter(i => i.descriptor.sourceId === n)), t(W9n) && t(Lnn)) {
          const i = t(Lnn);
          e = e.filter(r => r.descriptor.uri.toString() === i);
        }
        return e;
      }), YT_ = ys(null, (t, e, n) => {
        e(n$i, n.sources), e(Dnn, n.descriptors);
        const i = t(Nnn);
        i && !n.descriptors.some(r => r.descriptor.id === i.descriptor.id) && e(Nnn, null);
      }), XT_ = ys(null, (t, e, n) => {
        const i = new Set(t(MMt));
        i.has(n) ? i.delete(n) : i.add(n), e(MMt, i);
      }), QT_ = ys(null, (t, e) => {
        const n = new Set();
        for (const i of t(Dnn)) n.add(i.descriptor.id);
        e(MMt, n);
      }), ZT_ = ys(null, (t, e) => {
        e(MMt, new Set());
      });
    }
  });
function $ZC() {
  const t = Hp(),
    e = ja(t, nCc),
    n = i => t.set(nCc, i);
  return Ie(gk, {
    title: "Dropdowns",
    style: {
      padding: "10px"
    },
    get children() {
      var i = JT_(),
        r = i.firstChild,
        s = r.firstChild,
        o = s.nextSibling,
        a = r.nextSibling,
        l = a.firstChild,
        c = l.nextSibling;
      return i.style.setProperty("display", "flex"), i.style.setProperty("flex-direction", "column"), i.style.setProperty("gap", "20px"), s.style.setProperty("margin-bottom", "10px"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "column"), o.style.setProperty("gap", "10px"), je(o, Ie(kDn, {
        items: [{
          id: "test1",
          label: "Test 1"
        }, {
          id: "test2",
          label: "Test 2"
        }, {
          id: "test3",
          label: "Test 3"
        }],
        origLabel: "Select a Test",
        value: null,
        onSelect: u => console.log(`Selected ${u}`),
        buttonStyle: {
          "background-color": "lightgrey",
          color: "black",
          padding: "2px 4px"
        }
      }), null), je(o, Ie(kDn, {
        items: [{
          id: "option1",
          label: "Option 1"
        }, {
          id: "option2",
          label: "Option 2"
        }, {
          id: "option3",
          label: "Option 3"
        }],
        origLabel: "Choose an Option",
        value: "option2",
        onSelect: u => console.log(`Option selected: ${u}`),
        useLabel: !0
      }), null), je(o, Ie(kDn, {
        items: [{
          id: "color1",
          label: "Red"
        }, {
          id: "color2",
          label: "Green"
        }, {
          id: "color3",
          label: "Blue"
        }],
        origLabel: "Pick a Color",
        value: null,
        onSelect: u => console.log(`Color picked: ${u}`),
        cannotToggle: !1,
        chevronRight: !0
      }), null), l.style.setProperty("margin-bottom", "10px"), c.style.setProperty("display", "flex"), c.style.setProperty("flex-direction", "column"), c.style.setProperty("gap", "10px"), c.style.setProperty("align-items", "flex-start"), je(c, Ie(KQf, {
        items: [{
          id: "item1",
          label: "Item One",
          description: "First item"
        }, {
          id: "item2",
          label: "Item Two",
          description: "Second item"
        }, {
          id: "item3",
          label: "Item Three",
          description: "Third item"
        }, {
          id: "item4",
          label: "Another item",
          description: "Fourth item"
        }, {
          id: "item5",
          label: "Last item",
          description: "Fifth item"
        }],
        get value() {
          return e();
        },
        onSelect: n,
        origLabel: "Select with search",
        placeholder: "Filter items...",
        anchor: "top",
        buttonStyle: {
          "background-color": "var(--vscode-button-secondaryBackground)",
          color: "var(--vscode-button-secondaryForeground)",
          "border-radius": "2px"
        }
      })), i;
    }
  });
}
var JT_,
  nCc,
  HZC = L({
    "DropdownSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), Fm(), fRl(), YQf(), o_(), vk(), JT_ = Ct("<div><div><h3>Dropdown Menus</h3><div></div></div><div><h3>Unified Dropdowns</h3><div>"), nCc = ys(null);
    }
  }),
  eE_,
  S7s,
  iCc = L({
    "badge.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), Nw_(), eE_ = Ct("<span>"), S7s = t => (() => {
        var e = eE_();
        return Sbe(e, p1(t, {
          get class() {
            return `cursor-badge cursor-badge-${t.type ?? "default"} cursor-badge-${t.size ?? "medium"} ${t.class}`;
          },
          get style() {
            return t.style;
          }
        }), !1, !0), je(e, () => t.text, null), je(e, () => t.children, null), e;
      })();
    }
  }),
  Iee,
  Onn = L({
    "types.js"() {
      "use strict";

      E(), Iee = (t => (t[t.File = 0] = "File", t[t.Folder = 1] = "Folder", t[t.Symbol = 2] = "Symbol", t[t.Git = 3] = "Git", t))(Iee || {});
    }
  }),
  tE_,
  nE_,
  iE_,
  rE_,
  sE_,
  oE_,
  aE_,
  lE_ = L({
    "constants.js"() {
      "use strict";

      E(), Yi(), tE_ = ["node_modules", "__tests__", ".git", "dist", "out", "bin", "site-packages", "__pycache__"], nE_ = new Set([Mt.aiChat, Mt.cursorDev, Mt.aiSettings, Mt.vscodeSettings]), iE_ = new RegExp("(^|\\/)" + tE_.join("|") + "(\\/|$)"), rE_ = /\.(png|jpg|jpeg|gif|tiff)$/i, sE_ = 9e3, oE_ = 100, aE_ = 50;
    }
  });
async function WZC(t, e, n, i) {
  const r = qB(t);
  let s = [];
  const o = [];
  if (!(i?.autoPopulate ?? !0) && !t) return [];
  const l = h => o.some(p => Iu.isEqual(h, p));
  (i?.includeOpenEditors ?? !1) && e.editorService.getEditors(0).map(p => ({
    uri: p.editor.resource,
    type: "open"
  })).filter(p => {
    if (!p.uri) return !1;
    if (!t) return !0;
    const f = Ta(p.uri),
      g = e.workspaceContextService.asRelativePath(p.uri),
      {
        score: _
      } = mV({
        label: f,
        description: g
      }, r, !0, F8, e.anythingQuickAccessProvider.scorerCache);
    return _ > 0;
  }).forEach(p => {
    s.push(p), o.push(p.uri);
  });
  const u = e.anythingQuickAccessProvider.doGetPicksPublic(t, {
    enableEditorSymbolSearch: !1,
    excludeSemanticSearch: !0,
    excludeCursorIgnore: !0
  }, new Pt(), n.token);
  if (oeg(u)) {
    const [h, p] = await Promise.all([Promise.resolve(u.picks), u.additionalPicks]);
    K_s(h).forEach(f => {
      l(f) || (s.push({
        uri: f,
        type: "fast"
      }), o.push(f));
    }), K_s(p).forEach(f => {
      l(f) || (s.push({
        uri: f,
        type: "slow"
      }), o.push(f));
    });
  } else if (u instanceof Promise) {
    const h = await u;
    K_s(h).forEach(p => {
      l(p) || (s.push({
        uri: p,
        type: "slow"
      }), o.push(p));
    });
  } else K_s(u).forEach(h => {
    l(h) || (s.push({
      uri: h,
      type: "slow"
    }), o.push(h));
  });
  return s = s.filter(h => !nE_.has(h.uri.scheme)), (await ww0(s.map(h => {
    const f = e.customEditorLabelService.getName(h.uri) ?? Ta(h.uri),
      g = e.workspaceContextService.asRelativePath(h.uri),
      {
        labelMatch: _,
        descriptionMatch: b,
        score: y
      } = mV({
        label: f,
        description: g
      }, r, !0, F8, e.anythingQuickAccessProvider.scorerCache);
    let S = y;
    return h.type === "slow" ? S /= sE_ : h.type === "open" && (S *= oE_), t && st.parse(t).toString() === h.uri.toString() && (S *= aE_), {
      name: f,
      type: Iee.File,
      score: S,
      uri: h.uri,
      secondaryText: g,
      labelMatches: _,
      descriptionMatches: b
    };
  }), e)).sort((h, p) => p.score - h.score);
}
var GZC = L({
  "searchFiles.js"() {
    "use strict";

    E(), vJ(), Ve(), Rr(), Sn(), Gu(), lE_(), Onn(), $Il();
  }
});
async function qZC(t, e, n) {
  let i = RIt(t),
    r = $wl(i);
  La && (r = r.replaceAll("/", "\\"));
  let o = (await e.anythingQuickAccessProvider.getFilePicks(qB(r), new od(), n.token)).map(p => p.resource ?? st.parse(""));
  const l = e.editorService.getEditors(0).map(p => p.editor.resource).filter(p => p !== void 0);
  o = o.concat(l);
  let c = [];
  try {
    const p = await e.commandService.executeCommand("git.api.getRepositories"),
      f = o.map(g => g.toString());
    c = (await Promise.all(p.map(async g => {
      const _ = f.filter(b => b.startsWith(g));
      return g && _.length > 0 ? await e.commandService.executeCommand("git.api.checkIgnore", g, _) : [];
    }))).flat();
  } catch (p) {
    console.error("ERROR during git call to ignored files"), console.error(p);
  }
  let u = Cw0(e, o);
  u = u.filter(p => {
    let f = e.workspaceContextService.asRelativePath(p).toLowerCase(),
      g = [[0], [0]];
    for (let _ = 0; _ < f.length; _++) g[0].push(g[0][_]), g[1].push(Math.max(g[1][_], Math.min(r.length, g[0][_] + 1))), g[0][_] < r.length && f[_] === r[g[0][_]] && (g[0][_ + 1] = g[0][_] + 1), g[1][_] < r.length && f[_] === r[g[1][_]] && (g[1][_ + 1] = g[1][_] + 1);
    return g[1][f.length] >= r.length;
  });
  const d = u.map(p => {
    let f = 9;
    const g = e.workspaceContextService.asRelativePath(p).toLowerCase(),
      _ = Ta(p).toLowerCase().replaceAll("\\", "/"),
      b = r.toLowerCase(),
      y = !1;
    if (g.endsWith(b) || (g + "/").endsWith(b)) f = 16;else if (_.startsWith(b)) f = 15;else if (_.includes(b) && y) f = 14;else if (_.includes(b)) f = 13;else {
      const S = KMi(b, _);
      if (S > 0 && y) f = 12 + S / 4;else if (S > 0) f = 11 + S / 4;else {
        const k = KMi(b, g);
        k > 0 && y ? f = 10 + k / 4 : k > 0 ? f = 9 + k / 4 : f = 8;
      }
    }
    return iE_.test(p.path) && (f = 7), rE_.test(p.path) && (f = 6), c.includes(p.path) && (f = 5), {
      folder: p,
      score: f
    };
  });
  d.sort((p, f) => f.score - p.score);
  const h = qB(r);
  return d.map(p => {
    const f = Ta(p.folder).replaceAll("\\", "/"),
      g = e.workspaceContextService.asRelativePath(p.folder).replaceAll("\\", "/"),
      {
        labelMatch: _,
        descriptionMatch: b
      } = mV({
        label: f,
        description: g
      }, h, !0, F8, e.anythingQuickAccessProvider.scorerCache);
    return {
      name: f,
      type: Iee.Folder,
      score: p.score,
      uri: p.folder,
      secondaryText: g,
      labelMatches: _,
      descriptionMatches: b
    };
  });
}
var zZC = L({
  "searchFolders.js"() {
    "use strict";

    E(), vJ(), hu(), Ri(), Rr(), Sn(), Gu(), NPi(), lE_(), Onn(), $Il();
  }
});
async function VZC(t, e) {
  let n = [],
    i = [];
  try {
    n = (await e.gitContextService.searchAllCommits(t)) ?? [];
  } catch (a) {
    console.error("Error searching commits:", a);
  }
  try {
    i = (await e.gitContextService.searchAllPrs(t)) ?? [];
  } catch (a) {
    console.error("Error searching PRs:", a);
  }
  const r = qB(t),
    s = n.map(a => {
      const {
        labelMatch: l,
        descriptionMatch: c
      } = mV({
        label: a.message,
        description: a.sha
      }, r, !0, F8, e.anythingQuickAccessProvider.scorerCache);
      return {
        name: a.message,
        type: Iee.Git,
        score: 7,
        isPullRequest: !1,
        secondaryText: a.sha,
        labelMatches: l,
        descriptionMatches: c
      };
    }),
    o = i.map(a => {
      const {
        labelMatch: l,
        descriptionMatch: c,
        score: u
      } = mV({
        label: a.title,
        description: `#${a.number}`
      }, r, !0, F8, e.anythingQuickAccessProvider.scorerCache);
      return {
        name: a.title,
        type: Iee.Git,
        score: u,
        secondaryText: `#${a.number}`,
        isPullRequest: !0,
        labelMatches: l,
        descriptionMatches: c
      };
    });
  return [...s, ...o];
}
var KZC = L({
  "searchGit.js"() {
    "use strict";

    E(), vJ(), Gu(), Onn();
  }
});
async function YZC(t, e, n) {
  const i = qB(t);
  return (await e.symbolsQuickAccessProvider.getSymbolPicks(t, {
    skipLocal: !1,
    skipSorting: !1
  }, n.token)).map(s => {
    const o = s.symbol.name,
      a = e.workspaceContextService.asRelativePath(s.symbol.location.uri),
      {
        labelMatch: l,
        descriptionMatch: c,
        score: u
      } = mV({
        label: o,
        description: a
      }, i, !0, F8, e.anythingQuickAccessProvider.scorerCache);
    return {
      name: o,
      type: Iee.Symbol,
      score: u,
      uri: s.symbol.location.uri,
      range: s.symbol.location.range,
      secondaryText: a,
      labelMatches: l,
      descriptionMatches: c
    };
  });
}
var XZC = L({
  "searchSymbols.js"() {
    "use strict";

    E(), vJ(), Gu(), Onn();
  }
});
function cE_(t, e, n, i) {
  const [r, s] = Yt([]),
    [o, a] = Yt(null),
    [l, c] = Yt(!1),
    u = as();
  tu(() => {
    u.anythingQuickAccessProvider.initializeCaches(), u.cursorIgnoreService.addOnCursorIgnoreLoadedCallback(() => {
      h();
    });
  });
  const d = (f, g, _, b) => {
      const y = {
        [Iee.File]: () => WZC(f, u, _, b.file),
        [Iee.Folder]: () => qZC(f, u, _),
        [Iee.Symbol]: () => YZC(f, u, _),
        [Iee.Git]: () => VZC(f, u)
      };
      return g.length === 0 ? Object.values(y).map(S => S()) : g.flatMap(S => {
        const k = y[S];
        return k ? [k()] : [];
      });
    },
    h = async () => {
      if (i?.()) {
        s([]), c(!1);
        return;
      }
      const f = t(),
        g = e ? e() : [],
        _ = n ? n() : {};
      o()?.cancel(), o()?.dispose();
      const b = new Al();
      a(b), c(!0);
      try {
        const y = d(f, g, b, _);
        let S = [];
        const k = [...y];
        for (; k.length > 0;) {
          const w = await Promise.race(k.map((T, I) => T.then(A => ({
            result: A,
            index: I,
            error: null
          })).catch(A => ({
            result: [],
            index: I,
            error: A
          }))));
          if (k.splice(w.index, 1), w.error) console.error("Search failed:", w.error);else {
            const T = w.result.filter(I => I.uri === void 0 || !u.cursorIgnoreService.shouldBlockUriFromReading(I.uri));
            S = [...S, ...T].sort((I, A) => A.score - I.score), s(S);
          }
        }
      } catch (y) {
        y.name !== "AbortError" && console.error("Error during search:", y);
      } finally {
        c(!1);
      }
    };
  let p;
  return jn(q_([t, () => e?.() ?? [], () => n?.() ?? {}, () => i?.() ?? !1], async () => {
    if (i?.()) {
      s([]), c(!1);
      return;
    }
    clearTimeout(p), p = setTimeout(async () => {
      await h();
    }, 30);
  })), tu(() => {
    i?.() || h();
  }), {
    options: r,
    isLoading: l
  };
}
var uE_ = L({
  "useEverythingSearch.js"() {
    "use strict";

    E(), _i(), fo(), Vo(), GZC(), zZC(), KZC(), XZC(), Onn();
  }
});
function QZC() {
  const t = localStorage.getItem(sCc);
  if (!t) return [];
  try {
    const e = JSON.parse(t);
    return Array.isArray(e) ? e.filter(n => typeof n == "number" && gE_.has(n)) : [];
  } catch {
    return [];
  }
}
function ZZC() {
  const [t, e] = Yt(""),
    [n, i] = Yt(QZC());
  jn(() => {
    localStorage.setItem(sCc, JSON.stringify(n()));
  });
  const {
      options: r,
      isLoading: s
    } = cE_(t, () => n()),
    o = kVe();
  Zn(() => {
    o.dispose();
  });
  const [a, l] = Yt(null),
    c = vt(() => {
      const y = a();
      return y !== null ? r()[y] : null;
    }),
    u = vt(() => c()?.type === Iee.File),
    d = [{
      id: "",
      label: "Everything"
    }, ...Object.keys(Iee).filter(y => isNaN(Number(y))).map(y => ({
      id: y,
      label: y
    }))],
    h = y => {
      i(y === null || y === "" ? [] : [Iee[y]]);
    },
    p = y => {
      l(y);
    };
  jn(() => {
    r().length > 0 ? l(0) : l(null);
  });
  const f = y => {
      const S = y.currentTarget;
      e(S.value);
    },
    g = y => {
      y.key === "ArrowDown" ? (y.preventDefault(), l(S => S === null ? 0 : Math.min(S + 1, r().length - 1))) : y.key === "ArrowUp" && (y.preventDefault(), l(S => S === null ? r().length - 1 : Math.max(S - 1, 0)));
    },
    _ = () => (() => {
      var y = dE_();
      return y.addEventListener("keydown", g), y.style.setProperty("border", "1px solid var(--vscode-input-border)"), y.style.setProperty("border-radius", "3px"), y.style.setProperty("overflow", "hidden"), y.style.setProperty("flex", "1"), je(y, Ie(Bt, {
        get when() {
          return !s();
        },
        get fallback() {
          return (() => {
            var S = hE_();
            return S.style.setProperty("padding", "10px"), S.style.setProperty("text-align", "center"), S;
          })();
        },
        get children() {
          return Ie(gI, {
            scrollingDirection: "vertical",
            style: {
              height: "100%"
            },
            get children() {
              return Ie(Nu, {
                get each() {
                  return r();
                },
                children: (S, k) => (() => {
                  var w = pE_(),
                    T = w.firstChild,
                    I = T.nextSibling;
                  return w.addEventListener("click", () => p(k())), w.style.setProperty("display", "flex"), w.style.setProperty("align-items", "center"), w.style.setProperty("gap", "10px"), w.style.setProperty("padding", "5px"), w.style.setProperty("border-bottom", "1px solid var(--vscode-input-border)"), w.style.setProperty("cursor", "pointer"), T.style.setProperty("flex", "1"), T.style.setProperty("white-space", "nowrap"), T.style.setProperty("overflow", "hidden"), T.style.setProperty("text-overflow", "ellipsis"), T.style.setProperty("display", "flex"), T.style.setProperty("align-items", "center"), T.style.setProperty("gap", "8px"), je(T, Ie(S7s, {
                    get text() {
                      return Iee[S.type];
                    },
                    type: "subtle",
                    size: "small"
                  }), null), je(T, Ie(A_s, {
                    get text() {
                      return `${S.name} (${S.score.toFixed(3)})`;
                    },
                    get highlights() {
                      return S.labelMatches || [];
                    },
                    style: {
                      "user-select": "text",
                      "flex-shrink": 0
                    }
                  }), null), I.style.setProperty("color", "var(--vscode-descriptionForeground)"), I.style.setProperty("margin-left", "auto"), I.style.setProperty("white-space", "nowrap"), I.style.setProperty("overflow", "hidden"), I.style.setProperty("text-overflow", "ellipsis"), I.style.setProperty("max-width", "40%"), I.style.setProperty("direction", "rtl"), je(I, Ie(A_s, {
                    get text() {
                      return S.secondaryText || "";
                    },
                    get highlights() {
                      return S.descriptionMatches || [];
                    },
                    style: {
                      "user-select": "text",
                      "unicode-bidi": "embed",
                      direction: "ltr"
                    }
                  })), Wn(A => {
                    var P = `everything-search-item-${k()}`,
                      M = k() === a() ? "var(--vscode-list-activeSelectionBackground)" : "transparent",
                      N = k() === a() ? "var(--vscode-list-activeSelectionForeground)" : "inherit";
                    return P !== A.e && So(w, "id", A.e = P), M !== A.t && ((A.t = M) != null ? w.style.setProperty("background-color", M) : w.style.removeProperty("background-color")), N !== A.a && ((A.a = N) != null ? w.style.setProperty("color", N) : w.style.removeProperty("color")), A;
                  }, {
                    e: void 0,
                    t: void 0,
                    a: void 0
                  }), w;
                })()
              });
            }
          });
        }
      })), y;
    })(),
    b = () => Ie(Bt, {
      get when() {
        return u();
      },
      get children() {
        var y = rCc();
        return y.style.setProperty("height", "100%"), y.style.setProperty("border", "1px solid var(--vscode-input-border)"), y.style.setProperty("border-radius", "3px"), y.style.setProperty("overflow", "auto"), y.style.setProperty("width", "100%"), je(y, Ie(JZC, {
          get fileOption() {
            return c();
          }
        })), y;
      }
    });
  return Ie(gk, {
    title: "Everything Search",
    get children() {
      var y = mE_(),
        S = y.firstChild,
        k = S.firstChild,
        w = S.nextSibling,
        T = w.firstChild;
      return y.style.setProperty("width", "100%"), y.style.setProperty("display", "flex"), y.style.setProperty("flex-direction", "column"), y.style.setProperty("gap", "10px"), y.style.setProperty("height", "100%"), S.style.setProperty("display", "flex"), S.style.setProperty("gap", "10px"), S.style.setProperty("align-items", "center"), k.addEventListener("keydown", g), k.addEventListener("input", f), k.style.setProperty("flex", "1"), k.style.setProperty("padding", "5px"), k.style.setProperty("border-radius", "3px"), k.style.setProperty("border", "1px solid var(--vscode-input-border)"), k.style.setProperty("background", "var(--vscode-input-background)"), k.style.setProperty("color", "var(--vscode-input-foreground)"), k.style.setProperty("height", "28px"), k.style.setProperty("box-sizing", "border-box"), je(S, Ie(kDn, {
        items: d,
        origLabel: "Everything",
        get value() {
          return Kr(() => n().length > 0)() ? Iee[n()[0]] : null;
        },
        onSelect: h,
        buttonStyle: {
          padding: "5px",
          "border-radius": "3px",
          height: "28px",
          border: "1px solid var(--vscode-input-border)",
          background: "var(--vscode-input-background)",
          color: "var(--vscode-input-foreground)"
        }
      }), null), w.style.setProperty("display", "flex"), w.style.setProperty("flex", "1"), w.style.setProperty("min-height", "0"), w.style.setProperty("width", "100%"), w.style.setProperty("overflow", "hidden"), T.style.setProperty("display", "flex"), T.style.setProperty("flex-direction", "column"), T.style.setProperty("height", "100%"), T.style.setProperty("min-width", "160px"), T.style.setProperty("overflow", "hidden"), je(T, _), je(w, Ie(Bt, {
        get when() {
          return u();
        },
        get children() {
          var I = rCc();
          return I.style.setProperty("flex", "1"), I.style.setProperty("width", "1px"), I.style.setProperty("padding-left", "5px"), I.style.setProperty("overflow", "hidden"), je(I, b), I;
        }
      }), null), Wn(I => {
        var A = u() ? "50%" : "100%",
          P = u() ? "5px" : "0px";
        return A !== I.e && ((I.e = A) != null ? T.style.setProperty("width", A) : T.style.removeProperty("width")), P !== I.t && ((I.t = P) != null ? T.style.setProperty("padding-right", P) : T.style.removeProperty("padding-right")), I;
      }, {
        e: void 0,
        t: void 0
      }), Wn(() => k.value = t()), y;
    }
  });
}
function JZC(t) {
  const e = as();
  let n,
    i,
    r = null;
  const [s] = mtt(() => t.fileOption.uri, async o => o ? (await e.fileService.readFile(o)).value.toString() : "");
  return tu(() => {
    if (n) {
      if (i = e.instantiationService.createInstance(Ole, n, {
        readOnly: !0,
        fontSize: 14,
        scrollbar: {
          ignoreHorizontalScrollbarInContentHeight: !0,
          alwaysConsumeMouseWheel: !1
        },
        padding: {
          top: 6,
          bottom: 6
        },
        glyphMargin: !1,
        lineNumbers: "on",
        lineNumbersMinChars: 4,
        lineDecorationsWidth: 0
      }, {
        enableSemanticSyntaxHighlighting: !1
      }), i) {
        const l = st.parse(`file-preview-anysphere://${cXm()}`);
        r = e.modelService.createModel("", e.languageService.createByLanguageNameOrFilepathOrFirstLine("", null, void 0), l, !1, !0, !0), r && i.setModel(r);
      }
      const a = new ResizeObserver(() => {
        i?.layout();
      });
      a.observe(n), Zn(() => {
        r?.dispose(), i?.dispose(), a.disconnect();
      });
    }
  }), jn(() => {
    const o = s();
    if (o && r) {
      r.setValue(o);
      const a = e.languageService.createByLanguageNameOrFilepathOrFirstLine("", t.fileOption.uri || null, o);
      a && r.setLanguage(a), i?.layout();
    }
  }), (() => {
    var o = fE_(),
      a = o.firstChild;
    o.style.setProperty("height", "100%"), o.style.setProperty("display", "flex"), o.style.setProperty("flex-direction", "column");
    var l = n;
    return typeof l == "function" ? td(l, a) : n = a, a.style.setProperty("flex", "1"), a.style.setProperty("overflow", "hidden"), o;
  })();
}
var dE_,
  hE_,
  pE_,
  rCc,
  mE_,
  fE_,
  sCc,
  gE_,
  eJC = L({
    "EverythingSearchSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Sn(), LC(), Vo(), iCc(), fRl(), EQf(), Onn(), uE_(), XD(), sxt(), vk(), dE_ = Ct("<div tabindex=0>"), hE_ = Ct("<div>Loading..."), pE_ = Ct("<div class=gallery-item><span class=gallery-item-title></span><span class=gallery-item-subtitle>"), rCc = Ct("<div>"), mE_ = Ct("<div><div><input type=text placeholder=Search...></div><div><div>"), fE_ = Ct("<div><div>"), sCc = "everythingSearchModes", gE_ = new Set(Object.values(Iee).filter(t => typeof t == "number"));
    }
  });
function tJC() {
  const e = as().gitContextService,
    n = Hp(),
    i = ja(n, oCc),
    r = h => n.set(oCc, h),
    s = ja(n, aCc),
    o = h => n.set(aCc, h),
    a = ja(n, lCc),
    l = h => n.set(lCc, h),
    [c, u] = Yt(null);
  async function d() {
    const h = i();
    if (!h) {
      l("Please enter a file path");
      return;
    }
    o(!0), l(null);
    try {
      const p = await e?.areFilesCheckedInToRemote(h);
      u(p || {});
    } catch (p) {
      l(`Error: ${p instanceof Error ? p.message : String(p)}`), u(null);
    } finally {
      o(!1);
    }
  }
  return Ie(gk, {
    title: "File Checked In Status",
    get children() {
      var h = bE_(),
        p = h.firstChild,
        f = p.firstChild,
        g = f.nextSibling,
        _ = g.firstChild;
      return _.addEventListener("keydown", b => {
        b.key === "Enter" && d();
      }), _.addEventListener("input", b => r(b.currentTarget.value)), je(g, Ie(dl, {
        variant: "primary",
        onClick: d,
        get isLoading() {
          return s();
        },
        get disabled() {
          return s() || !i();
        },
        children: "Check Status"
      }), null), je(h, Ie(Bt, {
        get when() {
          return a();
        },
        get children() {
          var b = vE_();
          return je(b, a), b;
        }
      }), null), je(h, Ie(Bt, {
        get when() {
          return Kr(() => !!c())() && Object.keys(c() || {}).length > 0;
        },
        get children() {
          var b = _E_();
          return je(b, Ie(Nu, {
            get each() {
              return Object.entries(c() || {});
            },
            children: ([y, S]) => (() => {
              var k = yE_(),
                w = k.firstChild,
                T = w.firstChild,
                I = w.nextSibling;
              return je(w, y, T), Lr(I, S ? "text-[var(--vscode-gitDecoration-addedResourceForeground)]" : "text-[var(--vscode-gitDecoration-untrackedResourceForeground)]"), je(I, S ? "Checked in to remote" : "Not checked in to remote"), k;
            })()
          })), b;
        }
      }), null), Wn(() => _.value = i()), h;
    }
  });
}
var vE_,
  _E_,
  bE_,
  yE_,
  oCc,
  aCc,
  lCc,
  nJC = L({
    "FileCheckedInSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), Fm(), _i(), Vo(), W1(), o_(), vk(), vE_ = Ct('<div class="text-[var(--vscode-errorForeground)] text-sm mt-1">'), _E_ = Ct('<div class="flex flex-col gap-1 mt-4">'), bE_ = Ct(`<div class="flex flex-col gap-2 w-full p-4"><div><div class=mb-2>Enter a relative file path to check if it's committed to the remote repository:</div><div class="flex gap-2 items-center"><input type=text placeholder=path/to/file.ts class="flex-1 px-2 py-1 rounded border border-solid border-[var(--vscode-input-border)] bg-[var(--vscode-input-background)] text-[var(--vscode-input-foreground)]">`), yE_ = Ct('<div class="flex items-center gap-2 p-2 rounded bg-[var(--vscode-editor-background)] text-base"><span class=font-medium>:</span><span>'), oCc = ys(""), aCc = ys(!1), lCc = ys(null);
    }
  }),
  iJC = L({
    "GeneralErrorSection.css"() {}
  });
function rJC() {
  const t = as(),
    e = {
      display: "flex",
      "flex-direction": "column",
      gap: "20px",
      width: "100%",
      height: "100%"
    },
    n = {
      display: "flex",
      "flex-direction": "column",
      gap: "10px",
      padding: "10px",
      "box-sizing": "border-box",
      height: "100%",
      width: "100%"
    },
    i = {
      border: "1px solid var(--vscode-editorWidget-border)",
      "border-radius": "6px",
      overflow: "hidden",
      position: "relative"
    },
    r = {
      position: "static"
    },
    s = [new T$("gpt-4", ko.FREE_USER_USAGE_LIMIT, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.FREE_USER_USAGE_LIMIT, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.FREE_USER_RATE_LIMIT_EXCEEDED, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.PRO_USER_RATE_LIMIT_EXCEEDED, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.PRO_USER_USAGE_LIMIT, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.NOT_LOGGED_IN, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.BAD_API_KEY, () => console.log("Rerun")), new T$("claude-3.5-sonnet", ko.FREE_USER_USAGE_LIMIT, () => console.log("Rerun")), new T$("gpt-4", ko.BAD_MODEL_NAME, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.INVALID_AUTH_ID, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.USER_NOT_FOUND, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.NOT_HIGH_ENOUGH_PERMISSIONS, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.UNSPECIFIED, () => console.log("Rerun")), new T$("gpt-3.5-turbo", ko.AGENT_REQUIRES_LOGIN, () => console.log("Rerun"))];
  return (() => {
    var o = kE_();
    return Ka(o, e), je(o, Ie(gI, {
      scrollingDirection: "vertical",
      style: {
        height: "100%"
      },
      get children() {
        var a = SE_(),
          l = a.firstChild;
        return Ka(a, n), l.style.setProperty("display", "flex"), l.style.setProperty("gap", "10px"), je(l, Ie(Xp, {
          title: "Open Usage Based Pricing",
          onClick: () => {
            t.uiOverlayService.showUsageBasedPricingModal("justshow");
          }
        }), null), je(l, Ie(Xp, {
          title: "Compare Pretty Dialog",
          onClick: () => {
            t.prettyDialogService.openDialog({
              title: "Clear Conversation History",
              message: "Are you sure you want to clear the conversation history? This action cannot be undone.",
              cancelButton: {
                id: "cancel",
                label: "Cancel"
              },
              primaryButton: {
                id: "clear",
                label: "Clear History"
              },
              extraButtons: [{
                id: "export",
                label: "Export First",
                type: "secondary"
              }]
            });
          }
        }), null), je(a, Ie(Nu, {
          each: s,
          children: c => (() => {
            var u = wE_(),
              d = u.firstChild;
            return Ka(u, i), Ka(d, r), je(d, Ie(v6v, {
              error: c,
              closePopup: () => console.log("Close popup"),
              variant: "inline"
            })), u;
          })()
        }), null), a;
      }
    })), o;
  })();
}
var SE_,
  kE_,
  wE_,
  sJC = L({
    "GeneralErrorSection.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), _i(), qu(), Lds(), M6v(), Vo(), XD(), u5(), iJC(), SE_ = Ct("<div><div>"), kE_ = Ct("<div>"), wE_ = Ct("<div><div class=gallery-error-popup-wrapper>");
    }
  });
function oJC(t, e, n = {}) {
  const {
      renderFolder: i = a => a
    } = n,
    r = t.map(a => e(a).fsPath),
    s = new Map(),
    o = n.rootFolder ? qN(n.rootFolder.trim()) : void 0;
  return r.forEach(a => {
    const l = qN(a),
      c = Yu(l);
    s.has(c) || s.set(c, []), s.get(c).push(l);
  }), r.map(a => {
    const l = qN(a),
      c = Yu(l),
      u = s.get(c);
    if (u.length === 1) return {
      fileName: c
    };
    if (new Set(u).size === 1) return {
      fileName: c
    };
    let d;
    if (o) {
      const h = u.map(g => lAe(o, g)),
        p = CE_(h),
        f = lAe(p, lAe(o, m4(l)));
      d = f ? i(f) : void 0;
    } else {
      const h = CE_(u),
        p = lAe(h, m4(l));
      d = p ? i(p) : void 0;
    }
    return {
      fileName: c,
      folderPath: d || void 0
    };
  });
}