function j2b({
  queryString: e,
  justClickedIntoMenu: t,
  showCommitOptions: n,
  mode: i,
  vsContext: r,
  props: s
}) {
  const [o, a] = $t([]);
  return sn(() => {
    const c = i();
    if (!(c !== Xr.none && c !== Xr.git)) {
      if (c === Xr.none && (!e() || !n())) {
        a([]);
        return;
      }
      if (!s.supportsGit || Wfr(s.diffToMainUuid, s.gitDiffUuid, s.pullRequests.length, s.commits.length) >= Xwn) {
        a([]);
        return;
      }
      (async () => {
        const l = e(),
          u = t();
        if (l === null && !u) {
          a([]);
          return;
        }
        if (u || (await new Promise(f => {
          setTimeout(() => {
            f(null);
          }, 200);
        })), e() !== l || !r.gitContextService.hasGitContextProvider()) return;
        const g = (await r.gitContextService.searchAllCommits(l ?? ""))?.filter(f => !s.commits?.some(v => v.sha === f.sha));
        a((g ?? []).slice(0, Dvt).map(f => new hw(f.message, () => (() => {
          var v = EB();
          return Dn(() => Ki(v, Ft.asClassName(Oe.gitCommit))), v;
        })(), Xr.git_commit, 10, void 0, void 0, f.sha, void 0, {
          commit: {
            sha: f.sha,
            message: f.message
          }
        })));
      })();
    }
  }), {
    commitOptions: o
  };
}
function V2b(e) {
  const [t, n] = $t([]),
    [i, r] = $t(0);
  return sn(() => {
    if (e.mode() !== Xr.terminal) return;
    const s = e.vsContext.terminalService.onDidChangeInstances(() => {
      setTimeout(() => {
        r(i() + 1);
      }, 100);
    });
    Rn(() => {
      s.dispose();
    });
  }), sn(() => {
    const s = i(),
      {
        queryString: o,
        mode: a,
        vsContext: c
      } = e,
      l = a();
    if (l !== Xr.none && l !== Xr.terminal) return;
    const u = o()?.toLowerCase() ?? "",
      p = c.terminalService.instances.filter(g => g.title.toLowerCase().includes(u)).map(g => new hw(g.title, () => (() => {
        var f = EB();
        return Dn(() => Ki(f, Ft.asClassName(Oe.terminal))), f;
      })(), Xr.terminal, 10, void 0, void 0, void 0, void 0, {
        terminalFile: {
          uri: g.resource,
          text: g.title
        }
      }));
    e.allowAddNewTerminal ? n([...p, new hw("Add new terminal", () => (() => {
      var g = EB();
      return Dn(() => Ki(g, Ft.asClassName(Oe.plus))), g;
    })(), Xr.terminal, -1)]) : n(p);
  }), {
    terminalOptions: t
  };
}
function q2b({
  mode: e,
  queryString: t,
  fileOptions: n,
  folderOptions: i,
  commitOptions: r,
  contextSession: s,
  prOptions: o,
  diffOptions: a,
  showCommitOptions: c,
  terminalOptions: l,
  transcriptOptions: u,
  projectOptions: h,
  extraOptions: p,
  props: g,
  currentPrOption: f
}) {
  const v = xr(),
    [b, y] = $t([]),
    w = He(() => g.supportsGit),
    E = He(() => g.supportsTerminal),
    x = Ffr(),
    A = He(() => {
      const D = v.composerDataService.selectedComposerHandle,
        L = () => {
          const B = D ? v.composerDataService.getComposerData(D) : void 0;
          return (xl(B?.fullConversationHeadersOnly)?.length ?? 0) === 0;
        },
        O = (h?.()?.length ?? 0) > 0,
        F = [...(g.supportsProjects && O ? [new hw(x$[Xr.projects], () => (() => {
          var B = EB();
          return Dn(() => Ki(B, Ft.asClassName(Oe.project))), B;
        })(), Xr.heading, 11)] : []), ...(g.supportsFilesAndFolders ? [new hw(x$[Xr.files_and_folders], () => (() => {
          var B = EB();
          return Dn(() => Ki(B, Ft.asClassName(Oe.files))), B;
        })(), Xr.heading, 10)] : []), ...((g.supportsFiles === void 0 || g.supportsFiles) && !g.supportsFilesAndFolders ? [new hw(x$[Xr.file], () => (() => {
          var B = EB();
          return Dn(() => Ki(B, Ft.asClassName(Oe.file))), B;
        })(), Xr.heading, 9.9)] : []), ...(g.supportsTerminal ? [new hw(x$[Xr.terminal], () => (() => {
          var B = EB();
          return Dn(() => Ki(B, Ft.asClassName(Oe.terminal))), B;
        })(), Xr.heading, 9.8)] : []), ...(g.supportsComposers ? [new hw(x$[Xr.composer], () => (() => {
          var B = EB();
          return Dn(() => Ki(B, Ft.asClassName(Oe.comment))), B;
        })(), Xr.heading, 9.75)] : []), ...(g.supportsGit && !g.diffToMainUuid ? [new hw(Ywn, () => (() => {
          var B = EB();
          return Dn(() => Ki(B, Ft.asClassName(Oe.gitBranch))), B;
        })(), Xr.git_diff, 9.7, void 0, void 0, void 0, void 0, {
          diff: Ite.TO_MAIN_FROM_BRANCH
        })] : []), ...(() => {
          try {
            const B = (v.mcpService?.allServers?.() ?? []).some(Y => (Y.name?.toLowerCase()?.includes(uH) ?? !1) || (Y.url?.toLowerCase()?.includes(uH) ?? !1) || Y.identifier === qte || Y.name === qte),
              j = (D ? v.composerDataService.getComposerData(D) : void 0)?.modelConfig?.modelName || "default",
              z = (j.includes(",") ? j.split(",").map(Y => Y.trim()) : [j]).length > 1;
            return B && !z ? [new hw(x$[Xr.playwright_mcp], () => (() => {
              var Y = EB();
              return Dn(() => Ki(Y, Ft.asClassName(Oe.globe))), Y;
            })(), Xr.playwright_mcp, 9.6, void 0, void 0, void 0, void 0, void 0, void 0, ["Playwright"])] : [];
          } catch {
            return [];
          }
        })(), ...(g.onManualSummarize !== void 0 && !L() ? [new hw(x$[Xr.summarize], void 0, Xr.summarize, 9.05, void 0, void 0, void 0, void 0, void 0, void 0, ["compact"])] : []), ...(g.onBugbot !== void 0 && x() ? [new hw(x$[Xr.bugbot], void 0, Xr.bugbot, 9.04, void 0, void 0, void 0, void 0, void 0, void 0, ["review"])] : []), ...(g.onOpenBrowser !== void 0 ? [new hw(x$[Xr.open_browser], void 0, Xr.open_browser, 9.03, void 0, void 0, void 0, void 0, void 0, void 0, ["browser", "chrome"])] : [])],
        H = s();
      if (H !== void 0) for (const B of Xul[H.case]) F.push(B2b[B].typeaheadOption);
      return F;
    });
  return sn(() => {
    const D = t(),
      L = e(),
      O = n(),
      F = i(),
      H = [],
      B = [],
      G = w() ? a() : [],
      j = E() ? l() : [];
    let q = A();
    const z = Wfr(g.diffToMainUuid, g.gitDiffUuid, g.pullRequests.length, g.commits.length) < Xwn && g.supportsGit;
    if (q = q.filter(Y => Y.name !== "Git" || z), (D === null || D === "") && L === Xr.none) {
      const Y = f?.(),
        Z = O.filter(K => K.selectionPrecursor?.uri ? !(g.fileSelections?.some(Q => ins(Q.uri, K.selectionPrecursor.uri)) ?? !1) : !0).slice(0, 3),
        X = [];
      Y && X.push(Y), X.push(...Z), y([...X, ...(X.length > 0 ? [new hw("", void 0, Xr.divider, 1)] : []), ...q]);
    } else if (L === Xr.none) {
      const Z = q.filter(ee => {
          const ne = (D ?? "").toLowerCase(),
            oe = ee.name.toLowerCase().startsWith(ne),
            ce = ee.aliases?.some(le => le.toLowerCase().startsWith(ne)) ?? !1;
          return (ee.name !== "Git" || z) && (oe || ce);
        }).filter(ee => !ee.isSlash),
        X = u?.() ?? [],
        K = [...(g.supportsFilesAndFolders ? F : []), ...(g.supportsFiles || g.supportsFilesAndFolders ? O : []), ...G, ...(c() ? [...H, ...B] : []), ...(E() ? [...j] : []), ...(g.supportsComposers ? X : [])].sort((ee, ne) => {
          const oe = ee.name.toLowerCase().includes((D ?? "").toLowerCase()),
            ce = ne.name.toLowerCase().includes((D ?? "").toLowerCase());
          return oe && ce ? ne.score - ee.score : oe ? -1 : ce ? 1 : ne.score - ee.score;
        }),
        Q = K.filter(ee => ee.score >= 0),
        te = K.filter(ee => ee.score < 0);
      if (Z.length > 0) {
        const ee = new Set(Z.map(oe => `${oe.name.toLowerCase()}:${oe.type}`)),
          ne = Q.filter(oe => !ee.has(`${oe.name.toLowerCase()}:${oe.type}`));
        y([...Z, ...ne.slice(0, 20), ...te]);
      } else y([...Q.slice(0, 20), ...te]);
    } else if (L === Xr.files_and_folders) {
      const Y = [...O, ...F].sort((Z, X) => X.score - Z.score);
      y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...Y.slice(0, Dvt)]);
    } else if (L === Xr.file && (g.supportsFiles === void 0 || g.supportsFiles)) y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...O]);else if (L === Xr.folder) y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...F]);else if (L === Xr.git) y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...H, ...B]);else if (L === Xr.terminal) y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...j]);else if (L === Xr.composer) {
      const Y = u?.() ?? [];
      y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...Y]);
    } else if (L === Xr.projects) {
      const Y = h?.() ?? [];
      y([new hw(x$[L], () => EB(), Xr.staticheading, 10), ...Y]);
    }
  }), {
    options: He(() => {
      const D = p?.() || [];
      return D.length > 0 ? [...D, ...b()] : b();
    }),
    setOptions: y
  };
}
function z2b({
  mode: e,
  queryString: t,
  justClickedIntoMenu: n,
  showCommitOptions: i,
  vsContext: r,
  props: s,
  showing: o
}) {
  const [a, c] = $t([]);
  return sn(() => {
    const l = e();
    if (!(l !== Xr.none && l !== Xr.git)) {
      if (l === Xr.none && (t()?.toLowerCase() !== Xr.git.toLowerCase() || o && o() !== "@" || !i())) {
        c([]);
        return;
      }
      if (!s.supportsGit || Wfr(s.diffToMainUuid, s.gitDiffUuid, s.pullRequests.length, s.commits.length) >= Xwn) {
        c([]);
        return;
      }
      (async () => {
        const u = t(),
          h = n();
        if (u === null && !h) {
          c([]);
          return;
        }
        if (h || (await new Promise(v => {
          setTimeout(() => {
            v(null);
          }, 200);
        })), t() !== u) return;
        const f = (await r.gitContextService.searchAllPrs(u ?? ""))?.filter(v => !s.pullRequests.some(b => v.number === b.number || v.url === b.url));
        c((f ?? []).slice(0, Dvt).map(v => new hw(v.title, () => (() => {
          var b = EB();
          return Dn(() => Ki(b, Ft.asClassName(Oe.gitMerge))), b;
        })(), Xr.git_pr, 10, void 0, void 0, void 0, void 0, {
          pr: v
        })));
      })();
    }
  }), {
    prOptions: a
  };
}
function K2b({
  queryString: e,
  justClickedIntoMenu: t,
  mode: n,
  vsContext: i,
  props: r
}) {
  const [s, o] = $t(void 0);
  return sn(() => {
    if (n() !== Xr.none) {
      o(void 0);
      return;
    }
    const c = e(),
      l = t();
    if (c === null && !l) {
      o(void 0);
      return;
    }
    if (c !== null && c.length > 0) {
      o(void 0);
      return;
    }
    if (!r.supportsGit) {
      o(void 0);
      return;
    }
    const u = i.reviewChangesService.getSelectedPr();
    if (!u) {
      o(void 0);
      return;
    }
    if (r.pullRequests.some(p => p.number === u.number || p.url === u.url)) {
      o(void 0);
      return;
    }
    o(new hw(u.title || `PR #${u.number}`, () => (() => {
      var p = EB();
      return Dn(() => Ki(p, Ft.asClassName(Oe.gitPullRequest))), p;
    })(), Xr.current_pr, 100, void 0, void 0, "Currently Viewing", void 0, {
      pr: {
        id: u.number,
        number: u.number,
        title: u.title || "",
        url: u.url || ""
      }
    }));
  }), {
    currentPrOption: s
  };
}
function Y2b({
  mode: e,
  queryString: t,
  justClickedIntoMenu: n,
  props: i
}) {
  const [r, s] = $t([]);
  return sn(() => {
    const o = e();
    if (!(o !== Xr.none && o !== Xr.git)) {
      if (o === Xr.none && !t()) {
        s([]);
        return;
      }
      if (!i.supportsGit || Wfr(i.diffToMainUuid, i.gitDiffUuid, i.pullRequests.length, i.commits.length) >= Xwn) {
        s([]);
        return;
      }
      (async () => {
        const a = t(),
          c = n();
        if (a === null && !c) {
          s([]);
          return;
        }
        if (c || (await new Promise(v => {
          setTimeout(() => {
            v(null);
          }, 200);
        })), t() !== a) return;
        const h = Y2p(a ?? "", Ywn, ["pr", "pull request", "branch"]),
          g = Y2p(a ?? "", BEi, ["commit", "diff"]);
        let f = [];
        h !== cYo.None && !i.diffToMainUuid && f.push(new hw(Ywn, () => (() => {
          var v = EB();
          return Dn(() => Ki(v, Ft.asClassName(Oe.gitBranch))), v;
        })(), Xr.git_diff, 9 + h, void 0, void 0, void 0, void 0, {
          diff: Ite.TO_MAIN_FROM_BRANCH
        })), g !== cYo.None && !i.gitDiffUuid && f.push(new hw(BEi, () => (() => {
          var v = EB();
          return Dn(() => Ki(v, Ft.asClassName(Oe.gitBranch))), v;
        })(), Xr.git_diff, 9 + g, void 0, void 0, void 0, void 0, {
          diff: Ite.TO_HEAD
        })), s(f);
      })();
    }
  }), {
    diffOptions: r
  };
}
function Wfr(e, t, n, i) {
  let r = 0;
  return e && r++, t && r++, n + i + r;
}
function X2b(e) {
  return e.includes("/agent-transcripts/") && (e.endsWith(".jsonl") || e.endsWith(".txt"));
}
function hYo(e) {
  return JE_(e);
}
function Z2b(e, t) {
  return t.getComposerTitle(e) || "New Chat";
}
function Q2b(e) {
  const t = new Map();
  for (const n of e) if (n.isBestOfNSubcomposer === !0 && n.subagentInfo?.parentComposerId) {
    const i = n.subagentInfo.parentComposerId,
      r = t.get(i) ?? [];
    r.push(n), t.set(i, r);
  }
  for (const [n, i] of t.entries()) i.sort((r, s) => {
    const o = r.createdAt,
      a = s.createdAt;
    if (o !== void 0 && a !== void 0) {
      const c = o - a;
      if (c !== 0) return c;
    } else {
      if (o !== void 0) return -1;
      if (a !== void 0) return 1;
    }
    return r.composerId.localeCompare(s.composerId);
  }), t.set(n, i);
  return t;
}
function J2b(e, t, n) {
  if (!t) return;
  if (t.isBestOfNSubcomposer === !0) {
    const r = t.subagentInfo?.parentComposerId;
    if (!r) return;
    const s = n.get(r);
    if (!s || s.length === 0) return;
    const o = s.findIndex(a => a.composerId === e);
    return o === -1 ? void 0 : {
      index: o + 2,
      total: s.length + 1
    };
  }
  const i = n.get(e);
  if (!(!i || i.length === 0)) return {
    index: 1,
    total: i.length + 1
  };
}
function eOb(e, t, n) {
  if (!t) return e.length > n ? e.slice(0, n - 3) + "..." : e;
  const i = n - t.length;
  return i <= 0 ? t.slice(0, n) : e.length > i ? `${i > 3 ? e.slice(0, i - 3) + "..." : e.slice(0, i)}${t}` : `${e}${t}`;
}
function tOb({
  queryString: e,
  justClickedIntoMenu: t,
  mode: n,
  vsContext: i,
  props: r
}) {
  const [s, o] = $t([]),
    [a, c] = $t(null);
  let l = null;
  const u = new Map();
  let h = null;
  const p = 50,
    g = y => {
      let w = 0;
      return y.name.endsWith(".jsonl") && (w += 4), y.name.includes("/") && (w += 2), w;
    },
    f = y => {
      const w = new Map();
      for (const E of y) {
        const x = hYo(E.name),
          A = w.get(x);
        if (!A) {
          w.set(x, E);
          continue;
        }
        const M = g(A),
          D = g(E);
        if (D > M) {
          w.set(x, E);
          continue;
        }
        if (D < M) continue;
        const L = A.mtime ?? 0;
        (E.mtime ?? 0) > L && w.set(x, E);
      }
      return [...w.values()];
    };
  Rn(() => {
    a()?.dispose(!0), h && clearTimeout(h);
  });
  const v = (y, w, E) => {
      if (!y) return;
      const x = y.composerId,
        A = u.get(x);
      if (A) return A;
      if (y.modelDisplayName) return u.set(x, y.modelDisplayName), y.modelDisplayName;
      const M = D => {
        const L = D?.modelConfig?.modelName;
        if (L) return w.index === 1 && L.includes(",") && L.split(",")[0]?.trim() || L;
      };
      try {
        const D = i.composerDataService.getComposerDataIfLoaded(x),
          L = M(D);
        if (!L) return;
        const O = IXt(L, E);
        return O && u.set(x, O), O;
      } catch {
        return;
      }
    },
    b = async y => {
      const w = i.composerDataService.allComposersData.allComposers.length;
      if (l && l.allComposersLength === w) return {
        transcriptsDir: l.transcriptsDir,
        files: l.files
      };
      if (y.isCancellationRequested) return null;
      const E = i.workspaceContextService.getWorkspace(),
        x = await o$e(E, i.pathService);
      if (y.isCancellationRequested) return null;
      const A = await i.fileService.resolve(x);
      if (y.isCancellationRequested) return null;
      const M = [];
      for (const L of A.children ?? []) {
        if (y.isCancellationRequested) return null;
        if (L.isFile && (L.name.endsWith(".jsonl") || L.name.endsWith(".txt"))) {
          M.push({
            name: L.name,
            mtime: L.mtime
          });
          continue;
        }
        if (L.isDirectory && L.name !== "subagents") {
          const O = L.name;
          let F = !1;
          for (const H of ["jsonl", "txt"]) {
            const B = `${O}.${H}`,
              G = Ae.joinPath(x, O, B);
            try {
              const j = await i.fileService.stat(G);
              M.push({
                name: `${O}/${B}`,
                mtime: j.mtime
              }), F = !0;
              break;
            } catch {}
          }
        }
      }
      const D = f(M);
      return l = {
        transcriptsDir: x,
        files: D,
        allComposersLength: w
      }, {
        transcriptsDir: x,
        files: D
      };
    };
  return sn(xv([t, e, n], () => {
    const y = n();
    if (y !== Xr.none && y !== Xr.composer) return;
    const w = e(),
      E = t();
    if (w === null && !E) {
      o([]);
      return;
    }
    if (!r.supportsComposers) {
      o([]);
      return;
    }
    h && clearTimeout(h);
    const x = a();
    x && (x.cancel(), x.dispose());
    const A = new So();
    c(A);
    const M = i.aiSettingsService.getAvailableModelsReactiveWithStatus();
    h = setTimeout(async () => {
      try {
        const D = await b(A.token);
        if (!D || A.token.isCancellationRequested) return;
        const {
            transcriptsDir: L,
            files: O
          } = D,
          F = (w ?? "").toLowerCase(),
          H = [],
          B = i.composerDataService.allComposersData.allComposers || [],
          G = new Map(B.map(z => [z.composerId, z])),
          j = Q2b(B);
        for (const z of O) {
          if (A.token.isCancellationRequested) return;
          const Y = hYo(z.name),
            Z = G.get(Y),
            X = Z?.name ?? "New Chat";
          if (!oRo(F, X)) continue;
          const K = J2b(Y, Z, j);
          let Q = "";
          if (K) {
            const oe = v(Z, K, M);
            Q = oe ? ` [${K.index}/${K.total} - ${oe}]` : ` [${K.index}/${K.total}]`;
          }
          const te = `${X}${Q}`,
            ee = eOb(X, Q, 50),
            ne = Z?.lastUpdatedAt ?? Z?.createdAt ?? z.mtime ?? 0;
          H.push({
            option: new hw(ee, () => (() => {
              var oe = EB();
              return Dn(() => Ki(oe, Ft.asClassName(Oe.comment))), oe;
            })(), Xr.file, 8, {
              uri: Ae.joinPath(L, ...z.name.split("/"))
            }, void 0, void 0, void 0, {
              tooltip: te
            }),
            timestamp: ne
          });
        }
        if (A.token.isCancellationRequested) return;
        H.sort((z, Y) => Y.timestamp - z.timestamp);
        const q = H.map(z => z.option);
        o(q.slice(0, Dvt));
      } catch {
        A.token.isCancellationRequested || o([]);
      }
    }, p);
  })), {
    transcriptOptions: s
  };
}
function nOb({
  queryString: e,
  justClickedIntoMenu: t,
  mode: n,
  vsContext: i,
  props: r
}) {
  const [s, o] = $t([]);
  return sn(xv([t, e, n], async () => {
    const a = n();
    if (a !== Xr.none && a !== Xr.projects) return;
    const c = e(),
      l = t();
    if (c === null && !l) {
      o([]);
      return;
    }
    if (!r.supportsProjects) {
      o([]);
      return;
    }
    o([]);
  })), {
    projectOptions: s
  };
}
VY(), kEt(), s8n(), tip(), I(), Ve(), ti(), I(), Ve(), ti(), hm();
var pYo = pR(void 0);
function X2p() {
  const [e, t] = $t(new Map()),
    n = r => (t(s => {
      const o = s.get(r.slot);
      if (Dc.developmentTooling && o !== void 0 && o.contributor !== r.contributor) throw new Error(`Bottom inset slot "${r.slot}" was written by both "${o.contributor}" and "${r.contributor}".`);
      return new Map(s).set(r.slot, r);
    }), () => t(s => {
      if (s.get(r.slot) !== r) return s;
      const o = new Map(s);
      return o.delete(r.slot), o;
    })),
    i = He(() => Array.from(e().values()).reduce((r, s) => r + s.value(), 0));
  return {
    contribute: n,
    total: i
  };
}
function iOb() {
  return gk(pYo)?.total ?? (() => 0);
}
function rOb(e, t) {
  const n = e.contribute(t);
  Rn(n);
}
var sOb = pR(void 0);
function oOb() {
  return gk(sOb) ?? (() => 0);
}
function aOb(e, t, n, i, r) {
  return e - t - i - n <= r;
}
I(), Ve(), Hf(), ti(), we(), b_(), I(), Ct(), we(), xXt();
var cOb = 64,
  WQt = 5e3,
  mYo = "message",
  lOb = "tool",
  uOb = "data-composer-find-target",
  dOb = "data-composer-find-exclude",
  Z2p = ".virtualized-composer-messages-scroll-container",
  Q2p = `[${uOb}="${lOb}"]`,
  hOb = `${Z2p}, ${Q2p}`;
function J2p(e, t) {
  const n = t === mYo ? e : e.querySelector(Q2p);
  if (n !== null) return {
    targetElement: n,
    domSnapshot: d6o(n, void 0, t === mYo ? hOb : Z2p)
  };
}
function pOb() {
  const e = new Map(),
    t = new be(),
    n = new be();
  let i = !1,
    r = !1;
  return {
    onDidChangeScopes: t.event,
    onDidChangeSearchActive: n.event,
    register(s) {
      if (r) throw new Error("Cannot register a transcript find scope after disposal.");
      if (e.has(s.scopeId)) throw new Error(`Duplicate transcript find scope "${s.scopeId}".`);
      return e.set(s.scopeId, s), t.fire(), en(() => {
        e.get(s.scopeId) === s && (e.delete(s.scopeId), t.fire());
      });
    },
    notifyScopeChanged(s) {
      e.has(s) && t.fire();
    },
    setSearchActive(s) {
      r || s === i || (i = s, n.fire(s));
    },
    isSearchActive() {
      return i;
    },
    getScopes() {
      return [...e.values()];
    },
    getScope(s) {
      return e.get(s);
    },
    dispose() {
      r || (r = !0, e.clear(), t.dispose(), n.dispose());
    }
  };
}
var gYo = pR(),
  mOb = pR();
function gOb(e) {
  const t = eOp(),
    n = e.registry === void 0 && t === void 0,
    i = e.registry ?? t ?? pOb();
  return n && Rn(() => i.dispose()), _e(gYo.Provider, {
    value: i,
    get children() {
      return e.children;
    }
  });
}
function fOb() {
  const e = gk(gYo);
  if (e === void 0) throw new Error("useComposerTranscriptFindRegistry must be used within ComposerTranscriptFindRegistryProvider.");
  return e;
}
function eOp() {
  return gk(gYo);
}
var fYo = To(!1);
function vOb(e) {
  const t = eOp();
  if (t === void 0) return;
  let n = Ee.None;
  il(() => {
    n = t.register(e);
  });
  const i = Ug();
  i.set(fYo, t.isSearchActive());
  const r = $a(i, fYo),
    s = a => {
      i.set(fYo, a);
    },
    o = t.onDidChangeSearchActive(s);
  Rn(() => o.dispose()), sn(xv(() => r() ? e.getUnits() : void 0, (a, c) => {
    a !== void 0 && c !== void 0 && t.notifyScopeChanged(e.scopeId);
  })), Rn(() => n.dispose());
}
function _Ob() {
  return gk(mOb);
}
var tOp = pR();
function bOb(e) {
  const t = e.bottomInsetCtx ?? X2p();
  return _e(pYo.Provider, {
    value: t,
    get children() {
      return _e(tOp.Provider, {
        value: {
          hasFocusWithin: () => e.hasFocusWithin(),
          setHasFocusWithin: n => e.setHasFocusWithin(n),
          location: () => e.location(),
          containerDimensions: () => e.containerDimensions()
        },
        get children() {
          return _e(gOb, {
            get registry() {
              return e.transcriptFindRegistry;
            },
            get children() {
              return e.children;
            }
          });
        }
      });
    }
  });
}
function Gfr() {
  const e = gk(tOp);
  if (!e) throw new Error("useComposerPaneContext must be used within a ComposerPaneProvider");
  return e;
}
function vYo() {
  try {
    return Gfr();
  } catch {
    return null;
  }
}
CC();
var nOp = Et("<div><div></div><span>"),
  WHn = Et("<div>"),
  yOb = Et("<div class=clickable><div>"),
  SOb = Et("<div><div class=clickable>"),
  kOb = Et("<div class=relative>"),
  iOp = 20,
  wOb = 16;
function rOp(e) {
  if (!e) return e;
  const t = ry(e).filter(r => r.trim().length > 0);
  if (t.length === 0) return e;
  let n = t[0].trim();
  const i = 100;
  if (n.length > i) {
    const r = n.lastIndexOf(" ", i);
    n = n.substring(0, r > 60 ? r : i) + "...";
  }
  return n;
}