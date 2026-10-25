function Rw0({
  queryString: t,
  justClickedIntoMenu: e,
  mode: n,
  props: i,
  vsContext: r
}) {
  const [s, o] = Yt([]),
    [a, l] = Yt(null),
    c = new Pt();
  let u = !0;
  tu(() => {
    r.anythingQuickAccessProvider.initializeCaches();
  }), jn(q_(e, _ => {
    _ && r.anythingQuickAccessProvider.initializeCaches();
  })), Zn(() => {
    u = !1, c.dispose(), a()?.dispose();
  });
  const d = jMn(),
    h = _ => {
      const y = !!i.composerDataHandle?.data.gitWorktree?.worktreePath,
        S = _.filter(w => w.scheme !== Mt.file && w.scheme !== Mt.vscodeRemote && w.scheme !== Mt.cursorPlan ? !1 : y ? GIl(w, i.composerDataHandle?.data, r.workspaceContextService) : !t9e(w)),
        k = {
          composerData: i.composerDataHandle?.data,
          workspaceContextService: r.workspaceContextService,
          modelService: r.modelService,
          languageService: r.languageService,
          isUsingFileIconTheme: d
        };
      return S.map((w, T) => {
        let I = 9 + (_.length - T) / _.length;
        const A = Ta(w);
        let P = A;
        A === "SKILL.md" && (P = X_s(w.fsPath));
        const M = t();
        if (M) {
          const N = P.toLowerCase(),
            O = M.toLowerCase(),
            U = i.recentFiles.has(w.fsPath);
          (N.startsWith(O) || `/${N}`.startsWith(O)) && U ? I += 3 : N.includes(O) && U ? I += 2 : (N.startsWith(O) || `/${N}`.startsWith(O)) && (I += 1);
        }
        return Tw0({
          file: w,
          score: I,
          deps: k
        });
      }).slice(0, K8t);
    },
    p = (_, b, y) => {
      if (y.isCancellationRequested || !_) return [];
      const S = _.toLowerCase();
      if (S.includes("skill.md")) return [];
      try {
        const k = r.cursorRulesService.getAllRulesCached(),
          w = new Set(b.map(I => I.fsPath));
        return k.filter(I => {
          if (!qxi(I.fullPath) && !SEt(I.fullPath) && !mRn(I.fullPath) && !zxi(I.fullPath) && !Vxi(I.fullPath) || w.has(I.fullPath)) return !1;
          const A = X_s(I.fullPath).toLowerCase();
          return A.includes(S) || S.includes(A) || A.startsWith(S);
        }).map(I => st.file(I.fullPath));
      } catch {
        return [];
      }
    },
    f = (_, b, y) => {
      if (y.isCancellationRequested || !_) return [];
      const S = _.toLowerCase();
      if (S.includes("skill.md")) return [];
      try {
        const k = r.cursorRulesService.getAllRulesCached(),
          w = new Set(b.map(I => I.fsPath));
        return k.filter(I => {
          if (!Qat(I.fullPath) || !I.fullPath.endsWith("/SKILL.md") && !I.fullPath.endsWith("\\SKILL.md") || qxi(I.fullPath) || SEt(I.fullPath) || mRn(I.fullPath) || zxi(I.fullPath) || Vxi(I.fullPath) || w.has(I.fullPath)) return !1;
          const A = X_s(I.fullPath).toLowerCase();
          return A.includes(S) || S.includes(A) || A.startsWith(S);
        }).map(I => st.file(I.fullPath));
      } catch {
        return [];
      }
    },
    g = async _ => {
      const b = [],
        S = Date.now();
      try {
        const k = await Promise.race([r.gitContextService.getGitDiff(), new Promise(w => setTimeout(() => w(void 0), 2e3))]);
        k && k.length && b.push(...k.map(w => w.to ?? w.from).filter(w => !!w));
      } catch {}
      if (b.length === 0) try {
        const k = await Promise.race([r.gitContextService.getLastCommit(), new Promise(w => setTimeout(() => w(void 0), 2e3))]);
        k && k.length && b.push(...k.map(w => w.to ?? w.from).filter(w => !!w));
      } catch {}
      if (b.length < 10) try {
        let k = 1;
        const w = 5;
        for (; b.length < 10 && k < w && !_.isCancellationRequested && Date.now() - S < 3e3;) {
          try {
            const T = await Promise.race([r.gitContextService.getLastCommits(1, k), new Promise(I => setTimeout(() => I(void 0), 2e3))]);
            if (T && T.length > 0 && T[0]) {
              const I = await Promise.race([r.gitContextService.getFilenamesInCommit(k), new Promise(A => setTimeout(() => A(void 0), 2e3))]);
              if (I && I.length > 0) {
                for (const A of I) if (b.includes(A) || b.push(A), b.length >= 10) break;
              }
            } else break;
          } catch {
            break;
          }
          k++;
        }
      } catch {}
      return b.length > 0 ? b.slice(0, 10).map(k => {
        try {
          return r.workspaceContextService.resolveRelativePath(RIt(k));
        } catch {
          return;
        }
      }).filter(k => !!k) : [];
    };
  return jn(q_([e, t], async () => {
    const _ = n();
    if (_ !== ro.none && _ !== ro.file && _ !== ro.files_and_folders) return;
    const b = t(),
      y = e();
    if (b === null && !y) {
      o([]);
      return;
    }
    const S = new Al();
    a() && (a()?.cancel(), a()?.dispose()), l(S), c.clear();
    const k = S.token;
    let w = !1;
    try {
      const T = r.anythingQuickAccessProvider.doGetPicksPublic(b ?? "", {
        enableEditorSymbolSearch: !1,
        excludeSemanticSearch: !0,
        excludeCursorIgnore: !1,
        isFromComposer: !0
      }, c, k);
      if (oeg(T)) {
        if (!k.isCancellationRequested && (typeof T.mergeDelay == "number" && (await pd(T.mergeDelay)), !k.isCancellationRequested)) {
          let I;
          UMn(T.picks) ? I = T.picks.items : I = T.picks;
          let A = I.map(O => {
            if (O.type !== "separator") return O.resource;
          }).filter(O => O !== void 0);
          const P = p(b ?? "", A, k);
          P.length > 0 && (A = [...A, ...P]);
          const M = f(b ?? "", A, k);
          M.length > 0 && (A = [...A, ...M]);
          const N = h(A);
          N.length > 0 && !k.isCancellationRequested && u && (o(N), w = !0);
        }
        try {
          const I = await T.additionalPicks;
          if (!k.isCancellationRequested) {
            let A;
            UMn(I) ? A = I.items : A = I;
            let P;
            UMn(T.picks) ? P = T.picks.items : P = T.picks;
            const M = P.map(H => {
                if (H.type !== "separator") return H.resource;
              }).filter(H => H !== void 0),
              N = A.map(H => {
                if (H.type !== "separator") return H.resource;
              }).filter(H => H !== void 0);
            let O = [...M, ...N];
            const U = p(b ?? "", O, k);
            U.length > 0 && (O = [...O, ...U]);
            const j = f(b ?? "", O, k);
            j.length > 0 && (O = [...O, ...j]);
            const $ = h(O);
            !k.isCancellationRequested && u && (o($), w = !0);
          }
        } catch {}
      } else if (T instanceof Promise) {
        const I = await T;
        if (!k.isCancellationRequested) {
          let A;
          UMn(I) ? A = I.items : A = I;
          let P = A.map(U => {
            if (U.type !== "separator") return U.resource;
          }).filter(U => U !== void 0);
          const M = p(b ?? "", P, k);
          M.length > 0 && (P = [...P, ...M]);
          const N = f(b ?? "", P, k);
          N.length > 0 && (P = [...P, ...N]);
          const O = h(P);
          !k.isCancellationRequested && u && (o(O), w = !0);
        }
      } else {
        let I;
        UMn(T) ? I = T.items : I = T;
        let A = I.map(O => {
          if (O.type !== "separator") return O.resource;
        }).filter(O => O !== void 0);
        const P = p(b ?? "", A, k);
        P.length > 0 && (A = [...A, ...P]);
        const M = f(b ?? "", A, k);
        M.length > 0 && (A = [...A, ...M]);
        const N = h(A);
        !k.isCancellationRequested && u && (o(N), w = !0);
      }
      if (!w && !k.isCancellationRequested && u && r.gitContextService.hasGitContextProvider()) {
        const I = await g(k);
        if (!k.isCancellationRequested && I.length > 0 && u) {
          const A = h(I);
          o(A);
        }
      }
    } catch (T) {
      console.error("[useFileSearch] Error in file search:", T), !k.isCancellationRequested && u && o([]);
    }
  })), {
    fileOptions: s,
    setFileOptions: o
  };
}
function Pw0(t, e) {
  let n = [];
  const i = t.workspaceContextService.getWorkspace().folders;
  for (const r of e) {
    const s = t.workspaceContextService.getWorkspaceFolder(r);
    if (!s) continue;
    let o = Dc(r);
    const a = s.uri.path;
    for (; o.path.length >= a.length;) {
      n.push(o);
      const l = Dc(o);
      if (l.path === o.path) break;
      o = l;
    }
  }
  return i.length === 1 && n.push(i[0].uri), n = [...new Set(n.map(r => r.toString()))].map(r => st.parse(r)), n;
}
function Mw0({
  queryString: t,
  justClickedIntoMenu: e,
  mode: n,
  props: i,
  vsContext: r
}) {
  const [s, o] = Yt([]),
    [a, l] = Yt(null);
  return jn(q_([e, t], async () => {
    const c = n();
    if (c !== ro.none && c !== ro.folder && c !== ro.files_and_folders) return;
    const u = t(),
      d = e();
    if (u === null && !d) {
      o([]);
      return;
    }
    const h = new Al();
    a() && (a()?.cancel(), a()?.dispose()), l(h);
    const p = u ?? "",
      f = p === "/" || p === "\\",
      g = p.endsWith("/") || p.endsWith("\\");
    let _ = RIt(p),
      b = $wl(_);
    La && (b = b.replaceAll("/", "\\"));
    let y = [];
    if (y = (await r.anythingQuickAccessProvider.getFilePicks(qB(b), new od(), h.token)).map(U => U.resource ?? st.parse("")), h.token.isCancellationRequested) return;
    const T = r.editorService.editors.map(U => U.resource).filter(U => U !== void 0);
    y = y.concat(T).filter(U => !r.cursorIgnoreService.shouldBlockUriFromReading(U));
    const I = i.composerDataHandle?.data.gitWorktree?.worktreePath,
      A = !!I;
    I && (y = y.filter(U => GIl(U, i.composerDataHandle?.data, r.workspaceContextService)));
    let P = Pw0(r, y);
    I && (P = P.filter(U => GIl(U, i.composerDataHandle?.data, r.workspaceContextService)));
    const M = b.toLowerCase();
    P = P.filter(U => {
      let j = r.workspaceContextService.asRelativePath(U).toLowerCase();
      j === "" && (j = Ta(U).toLowerCase());
      let $ = [[0], [0]];
      for (let H = 0; H < j.length; H++) $[0].push($[0][H]), $[1].push(Math.max($[1][H], Math.min(M.length, $[0][H] + 1))), $[0][H] < M.length && j[H] === M[$[0][H]] && ($[0][H + 1] = $[0][H] + 1), $[1][H] < M.length && j[H] === M[$[1][H]] && ($[1][H + 1] = $[1][H] + 1);
      return $[1][j.length] >= M.length;
    });
    const N = P.map(U => {
      {
        let j = b.toLowerCase(),
          $ = 9,
          H = r.workspaceContextService.asRelativePath(U).toLowerCase();
        const W = H === "";
        if (f && W) return {
          folder: U,
          score: 20
        };
        if (g && !W) {
          let z = H.replaceAll("\\", "/");
          const K = j.replaceAll("\\", "/");
          if (z.startsWith("/") && (z = z.slice(1)), z === K) return {
            folder: U,
            score: 25
          };
        }
        if (W && (H = Ta(U).toLowerCase()), U) {
          const z = U.path.replaceAll("\\", "/"),
            K = Ta(U).toLowerCase().replaceAll("\\", "/"),
            G = i.recentFiles.has(U.fsPath);
          if (U) {
            if (K.startsWith(j) && G) $ = 12;else if (K.includes(j) && G) $ = 11;else if (K.startsWith(j)) $ = 10;else if (K.includes(j)) $ = 9;else {
              const Y = KMi(j, K);
              if (Y > 0 && G) $ = 8 + Y / 4;else if (Y > 0) $ = 7 + Y / 4;else {
                const Q = KMi(j, H);
                Q > 0 && G ? $ = 6 + Q / 4 : Q > 0 ? $ = 5 + Q / 4 : $ = 4;
              }
            }
            _eg.test(z) && ($ = 3), zIl.test(z) && ($ = 1);
          }
        }
        return {
          folder: U,
          score: $
        };
      }
    });
    N.sort((U, j) => j.score - U.score);
    const O = N.map(U => {
      const {
          folder: j,
          score: $
        } = U,
        H = A ? mlt(j, i.composerDataHandle?.data, r.workspaceContextService) : j,
        W = r.workspaceContextService.asRelativePath(H);
      let K = (A && I ? leg({
        fsPath: H.fsPath,
        worktreeRoot: I
      }) : W) || H.fsPath;
      K && !/[/\\]$/.test(K) && (K += K.includes("\\") ? "\\" : "/");
      const G = void 0,
        Y = Ta(H);
      return new aT(Y, () => (() => {
        var Q = o7();
        return Wn(() => Lr(Q, ni.asClassName(yt.folderTwo))), Q;
      })(), ro.folder, $, {
        uri: H
      }, void 0, K, void 0, void 0, G);
    });
    o(O.slice(0, K8t));
  })), {
    folderOptions: s,
    setFolderOptions: o
  };
}
function Dw0({
  queryString: t,
  justClickedIntoMenu: e,
  showCommitOptions: n,
  mode: i,
  vsContext: r,
  props: s
}) {
  const [o, a] = Yt([]);
  return jn(() => {
    const l = i();
    if (!(l !== ro.none && l !== ro.git)) {
      if (l === ro.none && (!t() || !n())) {
        a([]);
        return;
      }
      if (!s.supportsGit || Q_s(s.diffToMainUuid, s.gitDiffUuid, s.pullRequests.length, s.commits.length) >= Rui) {
        a([]);
        return;
      }
      (async () => {
        const c = t(),
          u = e();
        if (c === null && !u) {
          a([]);
          return;
        }
        if (u || (await new Promise(f => {
          setTimeout(() => {
            f(null);
          }, 200);
        })), t() !== c || !r.gitContextService.hasGitContextProvider()) return;
        const p = (await r.gitContextService.searchAllCommits(c ?? ""))?.filter(f => !s.commits?.some(g => g.sha === f.sha));
        a((p ?? []).slice(0, K8t).map(f => new aT(f.message, () => (() => {
          var g = o7();
          return Wn(() => Lr(g, ni.asClassName(yt.gitCommit))), g;
        })(), ro.git_commit, 10, void 0, void 0, f.sha, void 0, {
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
function Nw0(t) {
  const [e, n] = Yt([]),
    [i, r] = Yt(0);
  return jn(() => {
    if (t.mode() !== ro.terminal) return;
    const s = t.vsContext.terminalService.onDidChangeInstances(() => {
      setTimeout(() => {
        r(i() + 1);
      }, 100);
    });
    Zn(() => {
      s.dispose();
    });
  }), jn(() => {
    const s = i(),
      {
        queryString: o,
        mode: a,
        vsContext: l
      } = t,
      c = a();
    if (c !== ro.none && c !== ro.terminal) return;
    const u = o()?.toLowerCase() ?? "",
      h = l.terminalService.instances.filter(p => p.title.toLowerCase().includes(u)).map(p => new aT(p.title, () => (() => {
        var f = o7();
        return Wn(() => Lr(f, ni.asClassName(yt.terminal))), f;
      })(), ro.terminal, 10, void 0, void 0, void 0, void 0, {
        terminalFile: {
          uri: p.resource,
          text: p.title
        }
      }));
    t.allowAddNewTerminal ? n([...h, new aT("Add new terminal", () => (() => {
      var p = o7();
      return Wn(() => Lr(p, ni.asClassName(yt.plus))), p;
    })(), ro.terminal, -1)]) : n(h);
  }), {
    terminalOptions: e
  };
}
function Lw0({
  mode: t,
  queryString: e,
  fileOptions: n,
  folderOptions: i,
  commitOptions: r,
  contextSession: s,
  prOptions: o,
  diffOptions: a,
  showCommitOptions: l,
  terminalOptions: c,
  transcriptOptions: u,
  projectOptions: d,
  extraOptions: h,
  props: p,
  currentPrOption: f
}) {
  const g = as(),
    [_, b] = Yt([]),
    y = vt(() => p.supportsGit),
    S = vt(() => p.supportsTerminal),
    k = SIl(),
    w = vt(() => {
      const I = g.composerDataService.selectedComposerHandle,
        A = () => {
          const O = I ? g.composerDataService.getComposerData(I) : void 0;
          return (Jc(O?.fullConversationHeadersOnly)?.length ?? 0) === 0;
        },
        P = (d?.()?.length ?? 0) > 0,
        M = [...(p.supportsProjects && P ? [new aT(BY[ro.projects], () => (() => {
          var O = o7();
          return Wn(() => Lr(O, ni.asClassName(yt.project))), O;
        })(), ro.heading, 11)] : []), ...(p.supportsFilesAndFolders ? [new aT(BY[ro.files_and_folders], () => (() => {
          var O = o7();
          return Wn(() => Lr(O, ni.asClassName(yt.files))), O;
        })(), ro.heading, 10)] : []), ...((p.supportsFiles === void 0 || p.supportsFiles) && !p.supportsFilesAndFolders ? [new aT(BY[ro.file], () => (() => {
          var O = o7();
          return Wn(() => Lr(O, ni.asClassName(yt.file))), O;
        })(), ro.heading, 9.9)] : []), ...(p.supportsTerminal ? [new aT(BY[ro.terminal], () => (() => {
          var O = o7();
          return Wn(() => Lr(O, ni.asClassName(yt.terminal))), O;
        })(), ro.heading, 9.8)] : []), ...(p.supportsComposers ? [new aT(BY[ro.composer], () => (() => {
          var O = o7();
          return Wn(() => Lr(O, ni.asClassName(yt.comment))), O;
        })(), ro.heading, 9.75)] : []), ...(p.supportsGit && !p.diffToMainUuid ? [new aT(Aui, () => (() => {
          var O = o7();
          return Wn(() => Lr(O, ni.asClassName(yt.gitBranch))), O;
        })(), ro.git_diff, 9.7, void 0, void 0, void 0, void 0, {
          diff: kpe.TO_MAIN_FROM_BRANCH
        })] : []), ...(() => {
          try {
            const O = (g.mcpService?.allServers?.() ?? []).some(W => (W.name?.toLowerCase()?.includes(bX) ?? !1) || (W.url?.toLowerCase()?.includes(bX) ?? !1) || W.identifier === jpe || W.name === jpe),
              j = (I ? g.composerDataService.getComposerData(I) : void 0)?.modelConfig?.modelName || "default",
              H = (j.includes(",") ? j.split(",").map(W => W.trim()) : [j]).length > 1;
            return O && !H ? [new aT(BY[ro.playwright_mcp], () => (() => {
              var W = o7();
              return Wn(() => Lr(W, ni.asClassName(yt.globe))), W;
            })(), ro.playwright_mcp, 9.6, void 0, void 0, void 0, void 0, void 0, void 0, ["Playwright"])] : [];
          } catch {
            return [];
          }
        })(), ...(p.onManualSummarize !== void 0 && !A() ? [new aT(BY[ro.summarize], void 0, ro.summarize, 9.05, void 0, void 0, void 0, void 0, void 0, void 0, ["compact"])] : []), ...(p.onBugbot !== void 0 && k() ? [new aT(BY[ro.bugbot], void 0, ro.bugbot, 9.04, void 0, void 0, void 0, void 0, void 0, void 0, ["review"])] : []), ...(p.onOpenBrowser !== void 0 ? [new aT(BY[ro.open_browser], void 0, ro.open_browser, 9.03, void 0, void 0, void 0, void 0, void 0, void 0, ["browser", "chrome"])] : [])],
        N = s();
      if (N !== void 0) for (const O of pfh[N.case]) M.push(feg[O].typeaheadOption);
      return M;
    });
  return jn(() => {
    const I = e(),
      A = t(),
      P = n(),
      M = i(),
      N = [],
      O = [],
      U = y() ? a() : [],
      j = S() ? c() : [];
    let $ = w();
    const H = Q_s(p.diffToMainUuid, p.gitDiffUuid, p.pullRequests.length, p.commits.length) < Rui && p.supportsGit;
    if ($ = $.filter(W => W.name !== "Git" || H), (I === null || I === "") && A === ro.none) {
      const W = f?.(),
        z = P.filter(G => G.selectionPrecursor?.uri ? !(p.fileSelections?.some(Y => VMo(Y.uri, G.selectionPrecursor.uri)) ?? !1) : !0).slice(0, 3),
        K = [];
      W && K.push(W), K.push(...z), b([...K, ...(K.length > 0 ? [new aT("", void 0, ro.divider, 1)] : []), ...$]);
    } else if (A === ro.none) {
      const z = $.filter(X => {
          const ee = (I ?? "").toLowerCase(),
            te = X.name.toLowerCase().startsWith(ee),
            ie = X.aliases?.some(re => re.toLowerCase().startsWith(ee)) ?? !1;
          return (X.name !== "Git" || H) && (te || ie);
        }).filter(X => !X.isSlash),
        K = u?.() ?? [],
        G = [...(p.supportsFilesAndFolders ? M : []), ...(p.supportsFiles || p.supportsFilesAndFolders ? P : []), ...U, ...(l() ? [...N, ...O] : []), ...(S() ? [...j] : []), ...(p.supportsComposers ? K : [])].sort((X, ee) => {
          const te = X.name.toLowerCase().includes((I ?? "").toLowerCase()),
            ie = ee.name.toLowerCase().includes((I ?? "").toLowerCase());
          return te && ie ? ee.score - X.score : te ? -1 : ie ? 1 : ee.score - X.score;
        }),
        Y = G.filter(X => X.score >= 0),
        Q = G.filter(X => X.score < 0);
      if (z.length > 0) {
        const X = new Set(z.map(te => `${te.name.toLowerCase()}:${te.type}`)),
          ee = Y.filter(te => !X.has(`${te.name.toLowerCase()}:${te.type}`));
        b([...z, ...ee.slice(0, 20), ...Q]);
      } else b([...Y.slice(0, 20), ...Q]);
    } else if (A === ro.files_and_folders) {
      const W = [...P, ...M].sort((z, K) => K.score - z.score);
      b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...W.slice(0, K8t)]);
    } else if (A === ro.file && (p.supportsFiles === void 0 || p.supportsFiles)) b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...P]);else if (A === ro.folder) b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...M]);else if (A === ro.git) b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...N, ...O]);else if (A === ro.terminal) b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...j]);else if (A === ro.composer) {
      const W = u?.() ?? [];
      b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...W]);
    } else if (A === ro.projects) {
      const W = d?.() ?? [];
      b([new aT(BY[A], () => o7(), ro.staticheading, 10), ...W]);
    }
  }), {
    options: vt(() => {
      const I = h?.() || [];
      return I.length > 0 ? [...I, ..._()] : _();
    }),
    setOptions: b
  };
}
function Ow0({
  mode: t,
  queryString: e,
  justClickedIntoMenu: n,
  showCommitOptions: i,
  vsContext: r,
  props: s,
  showing: o
}) {
  const [a, l] = Yt([]);
  return jn(() => {
    const c = t();
    if (!(c !== ro.none && c !== ro.git)) {
      if (c === ro.none && (e()?.toLowerCase() !== ro.git.toLowerCase() || o && o() !== "@" || !i())) {
        l([]);
        return;
      }
      if (!s.supportsGit || Q_s(s.diffToMainUuid, s.gitDiffUuid, s.pullRequests.length, s.commits.length) >= Rui) {
        l([]);
        return;
      }
      (async () => {
        const u = e(),
          d = n();
        if (u === null && !d) {
          l([]);
          return;
        }
        if (d || (await new Promise(g => {
          setTimeout(() => {
            g(null);
          }, 200);
        })), e() !== u) return;
        const f = (await r.gitContextService.searchAllPrs(u ?? ""))?.filter(g => !s.pullRequests.some(_ => g.number === _.number || g.url === _.url));
        l((f ?? []).slice(0, K8t).map(g => new aT(g.title, () => (() => {
          var _ = o7();
          return Wn(() => Lr(_, ni.asClassName(yt.gitMerge))), _;
        })(), ro.git_pr, 10, void 0, void 0, void 0, void 0, {
          pr: g
        })));
      })();
    }
  }), {
    prOptions: a
  };
}
function Fw0({
  queryString: t,
  justClickedIntoMenu: e,
  mode: n,
  vsContext: i,
  props: r
}) {
  const [s, o] = Yt(void 0);
  return jn(() => {
    if (n() !== ro.none) {
      o(void 0);
      return;
    }
    const l = t(),
      c = e();
    if (l === null && !c) {
      o(void 0);
      return;
    }
    if (l !== null && l.length > 0) {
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
    if (r.pullRequests.some(h => h.number === u.number || h.url === u.url)) {
      o(void 0);
      return;
    }
    o(new aT(u.title || `PR #${u.number}`, () => (() => {
      var h = o7();
      return Wn(() => Lr(h, ni.asClassName(yt.gitPullRequest))), h;
    })(), ro.current_pr, 100, void 0, void 0, "Currently Viewing", void 0, {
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
function Bw0({
  mode: t,
  queryString: e,
  justClickedIntoMenu: n,
  props: i
}) {
  const [r, s] = Yt([]);
  return jn(() => {
    const o = t();
    if (!(o !== ro.none && o !== ro.git)) {
      if (o === ro.none && !e()) {
        s([]);
        return;
      }
      if (!i.supportsGit || Q_s(i.diffToMainUuid, i.gitDiffUuid, i.pullRequests.length, i.commits.length) >= Rui) {
        s([]);
        return;
      }
      (async () => {
        const a = e(),
          l = n();
        if (a === null && !l) {
          s([]);
          return;
        }
        if (l || (await new Promise(g => {
          setTimeout(() => {
            g(null);
          }, 200);
        })), e() !== a) return;
        const d = geg(a ?? "", Aui, ["pr", "pull request", "branch"]),
          p = geg(a ?? "", hMr, ["commit", "diff"]);
        let f = [];
        d !== Y_s.None && !i.diffToMainUuid && f.push(new aT(Aui, () => (() => {
          var g = o7();
          return Wn(() => Lr(g, ni.asClassName(yt.gitBranch))), g;
        })(), ro.git_diff, 9 + d, void 0, void 0, void 0, void 0, {
          diff: kpe.TO_MAIN_FROM_BRANCH
        })), p !== Y_s.None && !i.gitDiffUuid && f.push(new aT(hMr, () => (() => {
          var g = o7();
          return Wn(() => Lr(g, ni.asClassName(yt.gitBranch))), g;
        })(), ro.git_diff, 9 + p, void 0, void 0, void 0, void 0, {
          diff: kpe.TO_HEAD
        })), s(f);
      })();
    }
  }), {
    diffOptions: r
  };
}
function Q_s(t, e, n, i) {
  let r = 0;
  return t && r++, e && r++, n + i + r;
}
function Uw0(t) {
  return t.includes("/agent-transcripts/") && (t.endsWith(".jsonl") || t.endsWith(".txt"));
}
function qIl(t) {
  return xZk(t);
}
function jw0(t, e) {
  return e.getComposerTitle(t) || "New Chat";
}
function $w0(t) {
  const e = new Map();
  for (const n of t) if (n.isBestOfNSubcomposer === !0 && n.subagentInfo?.parentComposerId) {
    const i = n.subagentInfo.parentComposerId,
      r = e.get(i) ?? [];
    r.push(n), e.set(i, r);
  }
  for (const [n, i] of e.entries()) i.sort((r, s) => {
    const o = r.createdAt,
      a = s.createdAt;
    if (o !== void 0 && a !== void 0) {
      const l = o - a;
      if (l !== 0) return l;
    } else {
      if (o !== void 0) return -1;
      if (a !== void 0) return 1;
    }
    return r.composerId.localeCompare(s.composerId);
  }), e.set(n, i);
  return e;
}
function Hw0(t, e, n) {
  if (!e) return;
  if (e.isBestOfNSubcomposer === !0) {
    const r = e.subagentInfo?.parentComposerId;
    if (!r) return;
    const s = n.get(r);
    if (!s || s.length === 0) return;
    const o = s.findIndex(a => a.composerId === t);
    return o === -1 ? void 0 : {
      index: o + 2,
      total: s.length + 1
    };
  }
  const i = n.get(t);
  if (!(!i || i.length === 0)) return {
    index: 1,
    total: i.length + 1
  };
}
function Ww0(t, e, n) {
  if (!e) return t.length > n ? t.slice(0, n - 3) + "..." : t;
  const i = n - e.length;
  return i <= 0 ? e.slice(0, n) : t.length > i ? `${i > 3 ? t.slice(0, i - 3) + "..." : t.slice(0, i)}${e}` : `${t}${e}`;
}
function Gw0({
  queryString: t,
  justClickedIntoMenu: e,
  mode: n,
  vsContext: i,
  props: r
}) {
  const [s, o] = Yt([]),
    [a, l] = Yt(null);
  let c = null;
  const u = new Map();
  let d = null;
  const h = 50,
    p = b => {
      let y = 0;
      return b.name.endsWith(".jsonl") && (y += 4), b.name.includes("/") && (y += 2), y;
    },
    f = b => {
      const y = new Map();
      for (const S of b) {
        const k = qIl(S.name),
          w = y.get(k);
        if (!w) {
          y.set(k, S);
          continue;
        }
        const T = p(w),
          I = p(S);
        if (I > T) {
          y.set(k, S);
          continue;
        }
        if (I < T) continue;
        const A = w.mtime ?? 0;
        (S.mtime ?? 0) > A && y.set(k, S);
      }
      return [...y.values()];
    };
  Zn(() => {
    a()?.dispose(!0), d && clearTimeout(d);
  });
  const g = (b, y, S) => {
      if (!b) return;
      const k = b.composerId,
        w = u.get(k);
      if (w) return w;
      if (b.modelDisplayName) return u.set(k, b.modelDisplayName), b.modelDisplayName;
      const T = I => {
        const A = I?.modelConfig?.modelName;
        if (A) return y.index === 1 && A.includes(",") && A.split(",")[0]?.trim() || A;
      };
      try {
        const I = i.composerDataService.getComposerDataIfLoaded(k),
          A = T(I);
        if (!A) return;
        const P = FMn(A, S);
        return P && u.set(k, P), P;
      } catch {
        return;
      }
    },
    _ = async b => {
      const y = i.composerDataService.allComposersData.allComposers.length;
      if (c && c.allComposersLength === y) return {
        transcriptsDir: c.transcriptsDir,
        files: c.files
      };
      if (b.isCancellationRequested) return null;
      const S = i.workspaceContextService.getWorkspace(),
        k = await Dze(S, i.pathService);
      if (b.isCancellationRequested) return null;
      const w = await i.fileService.resolve(k);
      if (b.isCancellationRequested) return null;
      const T = [];
      for (const A of w.children ?? []) {
        if (b.isCancellationRequested) return null;
        if (A.isFile && (A.name.endsWith(".jsonl") || A.name.endsWith(".txt"))) {
          T.push({
            name: A.name,
            mtime: A.mtime
          });
          continue;
        }
        if (A.isDirectory && A.name !== "subagents") {
          const P = A.name;
          let M = !1;
          for (const N of ["jsonl", "txt"]) {
            const O = `${P}.${N}`,
              U = st.joinPath(k, P, O);
            try {
              const j = await i.fileService.stat(U);
              T.push({
                name: `${P}/${O}`,
                mtime: j.mtime
              }), M = !0;
              break;
            } catch {}
          }
        }
      }
      const I = f(T);
      return c = {
        transcriptsDir: k,
        files: I,
        allComposersLength: y
      }, {
        transcriptsDir: k,
        files: I
      };
    };
  return jn(q_([e, t, n], () => {
    const b = n();
    if (b !== ro.none && b !== ro.composer) return;
    const y = t(),
      S = e();
    if (y === null && !S) {
      o([]);
      return;
    }
    if (!r.supportsComposers) {
      o([]);
      return;
    }
    d && clearTimeout(d);
    const k = a();
    k && (k.cancel(), k.dispose());
    const w = new Al();
    l(w);
    const T = i.aiSettingsService.getAvailableModelsReactiveWithStatus();
    d = setTimeout(async () => {
      try {
        const I = await _(w.token);
        if (!I || w.token.isCancellationRequested) return;
        const {
            transcriptsDir: A,
            files: P
          } = I,
          M = (y ?? "").toLowerCase(),
          N = [],
          O = i.composerDataService.allComposersData.allComposers || [],
          U = new Map(O.map(H => [H.composerId, H])),
          j = $w0(O);
        for (const H of P) {
          if (w.token.isCancellationRequested) return;
          const W = qIl(H.name),
            z = U.get(W),
            K = z?.name ?? "New Chat";
          if (!Nml(M, K)) continue;
          const G = Hw0(W, z, j);
          let Y = "";
          if (G) {
            const te = g(z, G, T);
            Y = te ? ` [${G.index}/${G.total} - ${te}]` : ` [${G.index}/${G.total}]`;
          }
          const Q = `${K}${Y}`,
            X = Ww0(K, Y, 50),
            ee = z?.lastUpdatedAt ?? z?.createdAt ?? H.mtime ?? 0;
          N.push({
            option: new aT(X, () => (() => {
              var te = o7();
              return Wn(() => Lr(te, ni.asClassName(yt.comment))), te;
            })(), ro.file, 8, {
              uri: st.joinPath(A, ...H.name.split("/"))
            }, void 0, void 0, void 0, {
              tooltip: Q
            }),
            timestamp: ee
          });
        }
        if (w.token.isCancellationRequested) return;
        N.sort((H, W) => W.timestamp - H.timestamp);
        const $ = N.map(H => H.option);
        o($.slice(0, K8t));
      } catch {
        w.token.isCancellationRequested || o([]);
      }
    }, h);
  })), {
    transcriptOptions: s
  };
}
function qw0({
  queryString: t,
  justClickedIntoMenu: e,
  mode: n,
  vsContext: i,
  props: r
}) {
  const [s, o] = Yt([]);
  return jn(q_([e, t, n], async () => {
    const a = n();
    if (a !== ro.none && a !== ro.projects) return;
    const l = t(),
      c = e();
    if (l === null && !c) {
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
var o7,
  veg,
  _eg,
  zIl,
  beg = L({
    "searchHooks.js"() {
      "use strict";

      E(), ut(), ut(), ut(), _i(), D1(), Xn(), fo(), vs(), vJ(), Ve(), hu(), Yi(), Ri(), Rr(), na(), Sn(), Hm(), jCe(), xw(), Ult(), A2(), D4e(), xEt(), NPi(), BMn(), JCe(), Vo(), kIl(), $Il(), $Mn(), Ew0(), ceg(), Aw0(), UY(), o7 = Ct("<i>"), veg = ["node_modules", "__tests__", ".git", "dist", "out", "bin", "site-packages", "__pycache__"], _eg = new RegExp("(^|\\/)" + veg.join("|") + "(\\/|$)"), zIl = /\.(png|jpg|jpeg|gif|tiff)$/i;
    }
  }),
  zw0 = L({
    "vsMarkdown.css"() {}
  }),
  yeg,
  VIl,
  Seg = L({
    "vsMarkdown.js"() {
      "use strict";

      E(), ut(), ut(), ut(), ut(), ut(), ut(), _i(), Coe(), Vo(), zw0(), yeg = Ct("<div>"), VIl = t => {
        const e = as();
        let n,
          i = null;
        const [r, s] = Yt(!1),
          o = () => {
            if (!n) return;
            s(!0), i && (i.dispose(), i = null), n.replaceChildren();
            const a = typeof t.content == "string" ? {
                value: t.content,
                supportThemeIcons: t.supportThemeIcons ?? !0,
                supportHtml: t.supportHtml ?? !1,
                isTrusted: t.isTrusted ?? !1
              } : t.content,
              c = e.instantiationService.createInstance(FY, t.rendererOptions ?? {}).render(a);
            i = c, n.appendChild(c.element), t.onRenderComplete?.(c.element), s(!1);
          };
        return jn(() => {
          t.content, t.rendererOptions, t.isTrusted, t.supportThemeIcons, t.supportHtml, o();
        }), Zn(() => {
          i && (i.dispose(), i = null);
        }), (() => {
          var a = yeg(),
            l = n;
          return typeof l == "function" ? td(l, a) : n = a, Wn(c => {
            var u = `vs-markdown-container ${t.class ?? ""}`,
              d = t.style,
              h = r();
            return u !== c.e && Lr(a, c.e = u), c.t = Ka(a, d, c.t), h !== c.a && So(a, "data-rendering", c.a = h), c;
          }, {
            e: void 0,
            t: void 0,
            a: void 0
          }), a;
        })();
      };
    }
  });
function KIl() {
  const [t, e] = Yt(new Map()),
    n = r => (e(s => {
      const o = s.get(r.slot);
      if (Rl.developmentTooling && o !== void 0 && o.contributor !== r.contributor) throw new Error(`Bottom inset slot "${r.slot}" was written by both "${o.contributor}" and "${r.contributor}".`);
      return new Map(s).set(r.slot, r);
    }), () => e(s => {
      if (s.get(r.slot) !== r) return s;
      const o = new Map(s);
      return o.delete(r.slot), o;
    })),
    i = vt(() => Array.from(t().values()).reduce((r, s) => r + s.value(), 0));
  return {
    contribute: n,
    total: i
  };
}
function Vw0() {
  return DT(YMi)?.total ?? (() => 0);
}
function keg(t, e) {
  const n = t.contribute(e);
  Zn(n);
}
function Kw0() {
  return DT(YIl) ?? (() => 0);
}
function Yw0(t) {
  return Ie(YIl.Provider, {
    get value() {
      return t.value;
    },
    get children() {
      return t.children;
    }
  });
}
function weg(t, e, n, i, r) {
  return t - e - i - n <= r;
}
var YMi,
  YIl,
  XMi = L({
    "composerBottomInsetContext.js"() {
      "use strict";

      E(), ut(), _i(), ym(), YMi = L3(void 0), YIl = L3(void 0);
    }
  });
function QMi(t, e, n, i) {
  if (!e || !t || i !== void 0 && i <= 0) return [];
  let r;
  n.isRegex ? r = e : r = NI(e), n.isWholeWord && (r = `\\b${r}\\b`);
  const s = n.isCaseSensitive ? "g" : "gi";
  let o;
  try {
    o = new RegExp(r, s);
  } catch {
    return [];
  }
  const a = [];
  let l,
    c = 0;
  for (; (l = o.exec(t)) !== null;) {
    const u = l[0];
    if (a.push({
      matchIndex: c,
      matchText: u,
      matchLength: u.length,
      start: l.index,
      end: l.index + u.length
    }), c++, i !== void 0 && a.length >= i) break;
    u.length === 0 && o.lastIndex++;
  }
  return a;
}
function Xw0(t) {
  const e = t.parentElement;
  if (!e) return !1;
  try {
    const s = Qr(e).getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden") return !1;
  } catch {}
  if (e.getRootNode() instanceof ShadowRoot ? null : e.closest("input, textarea, .monaco-editor, .simple-find-part, .html-find-widget-container")) return !1;
  const r = e.tagName.toLowerCase();
  return !(r === "script" || r === "style");
}