var gVv,
  Edc,
  TOs,
  Idc,
  xdc,
  itn = L({
    "diff-render-limits.js"() {
      "use strict";

      E(), Rt(), gVv = 1e3, Edc = 200 * 1024, TOs = 5 * 1024 * 1024, Idc = 5e4, xdc = 1e3;
    }
  }),
  J2t,
  vVv,
  huC = L({
    "glass-diff-batched-patch.js"() {
      "use strict";

      E(), Xn(), bi(), J2t = class MIe {
        constructor(e) {
          this._deps = e, this._batches = new Map(), this._aloneLimiter = new Rx(MIe.MAX_CONCURRENT_ALONE_FETCHES), this._queuedAloneRejectors = new Set(), this._disposed = !1, this._maxBatch = e.maxBatch ?? MIe.DEFAULT_MAX_BATCH;
        }
        fetch(e, n, i) {
          if (this._disposed) return this._fetchAlone(e, n, i);
          const r = MIe.patchScopeKey(e, n);
          return new Promise((s, o) => {
            let a = this._batches.get(r);
            a === void 0 && (a = {
              cwd: e,
              scopeArgs: n,
              waiters: new Map(),
              scheduled: !1
            }, this._batches.set(r, a));
            const l = a.waiters.get(i);
            l !== void 0 ? l.push({
              resolve: s,
              reject: o
            }) : a.waiters.set(i, [{
              resolve: s,
              reject: o
            }]), a.waiters.size >= this._maxBatch ? this._flush(r) : a.scheduled || (a.scheduled = !0, queueMicrotask(() => this._flush(r)));
          });
        }
        dispose() {
          this._disposed = !0;
          for (const n of [...this._batches.keys()]) this._flush(n);
          const e = new Mc();
          for (const n of this._queuedAloneRejectors) n(e);
          this._queuedAloneRejectors.clear(), this._aloneLimiter.dispose();
        }
        _flush(e) {
          const n = this._batches.get(e);
          if (n === void 0) return;
          this._batches.delete(e);
          const i = [...n.waiters.keys()];
          if (i.length === 1) {
            this._serveAlone(n, i[0]);
            return;
          }
          this._deps.fetchCombined(n.cwd, n.scopeArgs, i).then(r => {
            const s = MIe.parsePatchSet(r);
            for (const o of i) {
              const a = s.get(o);
              a !== void 0 ? this._settle(n, o, a) : this._serveAlone(n, o);
            }
          }, () => {
            for (const r of i) this._serveAlone(n, r);
          });
        }
        _serveAlone(e, n) {
          this._fetchAlone(e.cwd, e.scopeArgs, n).then(i => this._settle(e, n, i), i => this._fail(e, n, i));
        }
        _fetchAlone(e, n, i) {
          return this._disposed ? this._deps.fetchCombined(e, n, [i]) : new Promise((r, s) => {
            this._queuedAloneRejectors.add(s), this._aloneLimiter.queue(() => (this._queuedAloneRejectors.delete(s), this._deps.fetchCombined(e, n, [i]))).then(r, s);
          });
        }
        _settle(e, n, i) {
          for (const r of e.waiters.get(n) ?? []) r.resolve(i);
        }
        _fail(e, n, i) {
          for (const r of e.waiters.get(n) ?? []) r.reject(i);
        }
        static patchScopeKey(e, n) {
          switch (n.scope) {
            case "unstaged":
            case "staged":
              return `${e}\0${n.scope}`;
            case "committed":
              return `${e}\0committed\0${n.mergeBaseRef}\0${n.targetRef}`;
            case "ref":
              return `${e}\0ref\0${n.ref}`;
            default:
              {
                const i = n;
                throw new Error(`Unknown patch scope: ${String(i)}`);
              }
          }
        }
        static parsePatchSet(e) {
          const n = new Map();
          if (e.length === 0) return n;
          const i = [];
          e.startsWith(MIe.DIFF_GIT_MARKER) && i.push(0);
          const r = `
${MIe.DIFF_GIT_MARKER}`;
          let s = e.indexOf(r);
          for (; s !== -1;) i.push(s + 1), s = e.indexOf(r, s + 1);
          if (i.length === 0) return n;
          for (let o = 0; o < i.length; o++) {
            const a = i[o],
              l = o + 1 < i.length ? i[o + 1] : e.length,
              c = e.slice(a, l),
              {
                newPath: u,
                oldPath: d
              } = MIe.sectionPaths(c);
            u !== void 0 && !n.has(u) && n.set(u, c), d !== void 0 && !n.has(d) && n.set(d, c);
          }
          return n;
        }
        static parseHeaderPath(e, n) {
          if (e !== MIe.DEV_NULL && !e.startsWith('"')) return e.startsWith(n) ? e.slice(n.length) : void 0;
        }
        static sectionPaths(e) {
          const n = e.indexOf(`
@@`),
            i = n === -1 ? e : e.slice(0, n);
          let r, s;
          for (const o of i.split(`
`)) o.startsWith("--- ") ? r = MIe.parseHeaderPath(o.slice(4), MIe.OLD_PATH_PREFIX) : o.startsWith("+++ ") && (s = MIe.parseHeaderPath(o.slice(4), MIe.NEW_PATH_PREFIX));
          return {
            newPath: s,
            oldPath: r
          };
        }
      }, J2t.DIFF_GIT_MARKER = "diff --git ", J2t.OLD_PATH_PREFIX = "a/", J2t.NEW_PATH_PREFIX = "b/", J2t.DEV_NULL = "/dev/null", J2t.DEFAULT_MAX_BATCH = 64, J2t.MAX_CONCURRENT_ALONE_FETCHES = 6, vVv = J2t;
    }
  });
function _Vv(t, e) {
  return t.kind !== e.kind ? !1 : t.kind === "allCommits" ? !0 : e.kind === "commitRange" && t.oldestCommitSha === e.oldestCommitSha && t.newestCommitSha === e.newestCommitSha;
}
function rtn(t) {
  const {
    selection: e,
    commits: n
  } = t;
  if (n.length === 0) return;
  if (e.kind === "allCommits") return {
    startIndex: 0,
    endIndex: n.length - 1
  };
  const i = new Map(n.map((o, a) => [o.sha, a])),
    r = i.get(e.oldestCommitSha),
    s = i.get(e.newestCommitSha);
  if (!(r === void 0 || s === void 0)) return {
    startIndex: Math.min(r, s),
    endIndex: Math.max(r, s)
  };
}
function Adc(t) {
  const {
    commits: e,
    range: n
  } = t;
  return e.length === 0 ? {
    kind: "allCommits"
  } : n.startIndex === 0 && n.endIndex === e.length - 1 ? {
    kind: "allCommits"
  } : {
    kind: "commitRange",
    newestCommitSha: e[n.startIndex].sha,
    oldestCommitSha: e[n.endIndex].sha
  };
}
function stn(t) {
  const {
    selection: e,
    commits: n
  } = t;
  if (e.kind === "allCommits") return e;
  const i = e.oldestCommitSha.trim(),
    r = e.newestCommitSha.trim();
  if (!i || !r) return {
    kind: "allCommits"
  };
  const s = {
    kind: "commitRange",
    oldestCommitSha: i,
    newestCommitSha: r
  };
  if (n.length === 0) return {
    kind: "allCommits"
  };
  const o = rtn({
    commits: n,
    selection: s
  });
  return o ? o.startIndex === 0 && o.endIndex === n.length - 1 ? {
    kind: "allCommits"
  } : {
    kind: "commitRange",
    newestCommitSha: n[o.startIndex].sha,
    oldestCommitSha: n[o.endIndex].sha
  } : {
    kind: "allCommits"
  };
}
function bVv(t) {
  const e = rtn({
    commits: t.commits,
    selection: t.selection
  });
  if (!e) return !1;
  const n = t.commits.findIndex(i => i.sha === t.commitSha);
  return n < 0 ? !1 : n >= e.startIndex && n <= e.endIndex;
}
function puC(t) {
  if (t.selection.kind === "allCommits" && t.commits.length > 0) return "All";
  const e = rtn(t);
  if (!e) return "No commits";
  const n = t.commits[e.startIndex]?.sha.slice(0, 7),
    i = t.commits[e.endIndex]?.sha.slice(0, 7);
  return !n || !i ? "No commits" : e.startIndex === e.endIndex ? `Commit ${n}` : `${i} \u2192 ${n}`;
}
function muC(t) {
  const {
    commits: e
  } = t;
  if (e.length === 0) return yVv;
  const n = e.findIndex(a => a.sha === t.commitSha);
  if (n < 0) return {
    selection: stn({
      selection: t.selection,
      commits: e
    }),
    lastSelectedCommitSha: t.lastSelectedCommitSha
  };
  const i = rtn({
    commits: e,
    selection: t.selection
  }) ?? {
    startIndex: 0,
    endIndex: e.length - 1
  };
  if (t.checked) {
    const a = Math.min(i.startIndex, n),
      l = Math.max(i.endIndex, n);
    return {
      selection: Adc({
        commits: e,
        range: {
          startIndex: a,
          endIndex: l
        }
      }),
      lastSelectedCommitSha: t.commitSha
    };
  }
  if (i.startIndex === i.endIndex) return {
    selection: Adc({
      commits: e,
      range: i
    }),
    lastSelectedCommitSha: e[i.startIndex]?.sha
  };
  let r;
  n === i.startIndex ? r = {
    startIndex: i.startIndex + 1,
    endIndex: i.endIndex
  } : n === i.endIndex ? r = {
    startIndex: i.startIndex,
    endIndex: i.endIndex - 1
  } : (t.lastSelectedCommitSha !== void 0 ? e.findIndex(l => l.sha === t.lastSelectedCommitSha) : -1) > n ? r = {
    startIndex: n + 1,
    endIndex: i.endIndex
  } : r = {
    startIndex: i.startIndex,
    endIndex: n - 1
  }, r.startIndex > r.endIndex && (r = {
    startIndex: Math.max(0, Math.min(e.length - 1, n)),
    endIndex: Math.max(0, Math.min(e.length - 1, n))
  });
  const s = Adc({
      commits: e,
      range: r
    }),
    o = t.lastSelectedCommitSha !== void 0 && bVv({
      commits: e,
      selection: s,
      commitSha: t.lastSelectedCommitSha
    }) ? t.lastSelectedCommitSha : e[r.startIndex]?.sha;
  return {
    selection: s,
    lastSelectedCommitSha: o
  };
}
function fuC(t) {
  if (t.previousCommits.length === 0) return stn({
    selection: t.previousSelection,
    commits: t.nextCommits
  });
  const e = stn({
    selection: t.previousSelection,
    commits: t.previousCommits
  });
  if (e.kind === "allCommits") return {
    kind: "allCommits"
  };
  if (t.nextCommits.length === 0) return {
    kind: "allCommits"
  };
  const n = rtn({
    selection: e,
    commits: t.previousCommits
  });
  if (!n) return stn({
    selection: e,
    commits: t.nextCommits
  });
  const i = new Set(t.previousCommits.slice(n.startIndex, n.endIndex + 1).map(o => o.sha));
  let r, s;
  return t.nextCommits.forEach((o, a) => {
    i.has(o.sha) && (r === void 0 && (r = a), s = a);
  }), r === void 0 || s === void 0 ? {
    kind: "allCommits"
  } : stn({
    selection: {
      kind: "commitRange",
      newestCommitSha: t.nextCommits[r].sha,
      oldestCommitSha: t.nextCommits[s].sha
    },
    commits: t.nextCommits
  });
}
var yVv,
  Rdc = L({
    "glass-diff-committed-selection.js"() {
      "use strict";

      E(), yVv = {
        selection: {
          kind: "allCommits"
        },
        lastSelectedCommitSha: void 0
      };
    }
  });
function guC(t) {
  switch (t) {
    case "lastTurn":
      return {
        scope: IOs,
        comparisonMode: "scoped"
      };
    case "uncommitted":
      return {
        scope: IOs,
        comparisonMode: "allChangesAgainstHead"
      };
    case "allChanges":
      return {
        scope: IOs,
        comparisonMode: "allChangesAgainstMergeBase"
      };
    case "unstaged":
      return {
        scope: "unstaged",
        comparisonMode: "scoped"
      };
    case "staged":
      return {
        scope: "staged",
        comparisonMode: "scoped"
      };
    case "branch":
      return {
        scope: "committed",
        comparisonMode: "scoped"
      };
    default:
      return t;
  }
}
function vuC(t) {
  const e = t.indexOf(":"),
    n = t.slice(0, e),
    i = t.slice(e + 1);
  return i === EOs || i === "" ? {
    scope: n,
    subPath: void 0
  } : i.startsWith("sub:") ? {
    scope: n,
    subPath: i.slice(4)
  } : {
    scope: n,
    subPath: void 0
  };
}
function Pdc(t) {
  const e = t.coalesceStartedAtMs ?? t.nowMs,
    n = Math.max(0, EVv - (t.nowMs - e));
  return {
    delayMs: Math.min(t.cooldownRemainingMs, n),
    coalesceStartedAtMs: e
  };
}
function _uC(t) {
  const e = t.nowMs - Ndc;
  let n = 0;
  for (let i = t.recentEventTimestampsMs.length - 1; i >= 0; i--) {
    const r = t.recentEventTimestampsMs[i];
    if (r === void 0 || r < e) break;
    n += 1;
  }
  return n >= TVv ? CVv : xOs;
}
function SVv(t, e) {
  return `${t} ${e}${t === 1 ? "" : "s"}`;
}
function kVv(t) {
  const e = t.target.kind === "all" ? t.scope === "staged" ? "This will reset both index and working tree to HEAD." : "This will discard all changes." : t.target.kind === "paths" ? t.scope === "staged" ? "This will reset both index and working tree for the selected files." : "This will revert all changes to the selected files." : t.scope === "staged" ? `This will reset both index and working tree for "${t.target.filePath}".` : `This will revert all changes to "${t.target.filePath}".`,
    n = [];
  t.trackedCount > 0 && n.push(SVv(t.trackedCount, "tracked file")), t.untrackedCount > 0 && n.push(SVv(t.untrackedCount, "untracked file"));
  const i = n.length > 0 ? ` Affected files: ${n.join(", ")}.` : "";
  return `${e}${i} This action cannot be undone.`;
}
function Mdc() {
  return {
    baseBranch: "",
    remoteBaseBranch: "",
    currentBranch: "",
    snapshots: {
      unstaged: y7i,
      staged: y7i,
      committed: y7i
    },
    fileEntries: new Map()
  };
}
function b7i(t) {
  return t ? `sub:${t}` : EOs;
}
function wVv({
  filePath: t,
  subPath: e
}) {
  return e ? `${e}/${t}` : t;
}
function XBe({
  scope: t,
  filePath: e,
  subPath: n
}) {
  return `${t}:${b7i(n)}:${e}`;
}
function Ddc({
  pathQuery: t,
  existingFilePaths: e
}) {
  if (e.includes(t)) return [t];
  const n = t.endsWith("/") ? t : `${t}/`;
  return e.filter(r => r.startsWith(n));
}
var otn,
  iFn,
  y7i,
  S7i,
  EOs,
  IOs,
  xOs,
  CVv,
  Ndc,
  TVv,
  EVv,
  IVv,
  xVv,
  Ldc,
  AVv,
  RVv,
  ePt = L({
    "glass-diff-utils.js"() {
      "use strict";

      E(), otn = Object.freeze([]), iFn = Object.freeze([]), y7i = Object.freeze({
        filePaths: otn,
        isLoading: !0,
        error: void 0
      }), S7i = ["unstaged", "staged", "committed"], EOs = "root", IOs = "unstaged", xOs = 1e3, CVv = 3e3, Ndc = 5e3, TVv = 3, EVv = 5e3, IVv = ["gitRebaseInProgress", "gitMergeInProgress", "gitCherryPickInProgress"], xVv = 15e3, Ldc = 5, AVv = 1e3, RVv = 12;
    }
  });
function PVv(t) {
  return t?.trim() || "HEAD";
}
function Odc(t) {
  const e = t?.mergeBaseRefName.trim() || "",
    n = t?.targetRefName.trim() || "";
  if (!(!e || !n)) return {
    mergeBaseRefName: e,
    targetRefName: n
  };
}
function MVv(t) {
  const e = t.commits.map(i => `${i.sha}\0${i.title}\0${i.additions ?? ""}\0${i.deletions ?? ""}`).join(""),
    n = t.selection.kind === "allCommits" ? "all" : `range:${t.selection.oldestCommitSha}:${t.selection.newestCommitSha}`;
  return [t.configuredTargetRefName, t.effectiveTargetRefName, t.mergeBaseRefName, t.hasEnumeratedCommits ? "enumerated" : "pending", n, e].join("");
}
function QBe(t = {}) {
  const e = PVv(t.configuredTargetRefName),
    n = t.commits ?? iFn,
    i = stn({
      selection: t.selection ?? {
        kind: "allCommits"
      },
      commits: n
    }),
    r = t.branchMergeBaseRefName?.trim() || "",
    s = Odc(t.allCommitsDiffRefs) ?? (i.kind === "allCommits" ? Odc(t.effectiveDiffRefs) : void 0) ?? (r ? {
      mergeBaseRefName: r,
      targetRefName: e
    } : void 0),
    o = Odc(t.effectiveDiffRefs) ?? (i.kind === "allCommits" ? s : void 0),
    a = o?.targetRefName ?? (i.kind === "commitRange" ? i.newestCommitSha : e),
    l = o?.mergeBaseRefName ?? "",
    c = t.hasEnumeratedCommits ?? t.previousState?.model.hasEnumeratedCommits ?? !1,
    u = Object.freeze({
      commits: n,
      selection: i,
      configuredTargetRefName: e,
      effectiveTargetRefName: a,
      mergeBaseRefName: l,
      hasEnumeratedCommits: c
    }),
    d = t.previousState?.model,
    h = d && MVv(d) === MVv(u) ? d : u;
  return {
    model: h,
    branchMergeBaseRefName: r,
    allCommitsDiffRefs: s,
    effectiveDiffRefs: o,
    version: h === d ? t.previousState?.version ?? 0 : (t.previousState?.version ?? 0) + 1
  };
}
function buC(t) {
  const e = PVv(t.targetRefName);
  if (e === t.previousState.model.configuredTargetRefName) return t.previousState;
  const n = t.previousState.model.selection,
    i = n.kind === "allCommits" && t.previousState.branchMergeBaseRefName ? {
      mergeBaseRefName: t.previousState.branchMergeBaseRefName,
      targetRefName: e
    } : void 0;
  return QBe({
    previousState: t.previousState,
    configuredTargetRefName: t.targetRefName,
    commits: t.previousState.model.commits,
    selection: n,
    branchMergeBaseRefName: t.previousState.branchMergeBaseRefName,
    allCommitsDiffRefs: i,
    effectiveDiffRefs: i
  });
}
function yuC(t) {
  const e = stn({
    selection: t.selection,
    commits: t.previousState.model.commits
  });
  if (_Vv(t.previousState.model.selection, e)) return t.previousState;
  const n = e.kind === "allCommits" && t.previousState.branchMergeBaseRefName ? t.previousState.allCommitsDiffRefs : void 0;
  return QBe({
    previousState: t.previousState,
    configuredTargetRefName: t.previousState.model.configuredTargetRefName,
    commits: t.previousState.model.commits,
    selection: e,
    branchMergeBaseRefName: t.previousState.branchMergeBaseRefName,
    allCommitsDiffRefs: t.previousState.allCommitsDiffRefs,
    effectiveDiffRefs: n
  });
}
async function SuC(t) {
  const e = t.previousState.model.configuredTargetRefName;
  if (!t.baseRefName) return QBe({
    previousState: t.previousState,
    configuredTargetRefName: e,
    hasEnumeratedCommits: !0
  });
  const n = (await t.resolveTargetRefName?.(e))?.trim() || e,
    i = (await t.getBranchMergeBase({
      baseRefName: t.baseRefName,
      targetRefName: n
    })).trim();
  if (!i) return QBe({
    previousState: t.previousState,
    configuredTargetRefName: e,
    hasEnumeratedCommits: !0
  });
  const r = t.previousState.branchMergeBaseRefName,
    s = r === "" || r === i;
  if (t.skipCommitRefreshWhenAllCommits && t.previousState.model.selection.kind === "allCommits" && s) return QBe({
    previousState: t.previousState,
    configuredTargetRefName: e,
    commits: t.previousState.model.commits,
    selection: t.previousState.model.selection,
    branchMergeBaseRefName: i,
    allCommitsDiffRefs: {
      mergeBaseRefName: i,
      targetRefName: n
    },
    effectiveDiffRefs: {
      mergeBaseRefName: i,
      targetRefName: n
    },
    hasEnumeratedCommits: t.previousState.model.hasEnumeratedCommits
  });
  const o = await t.getBranchCommits({
      branchMergeBaseRefName: i,
      targetRefName: n
    }),
    a = fuC({
      previousSelection: t.previousState.model.selection,
      previousCommits: t.previousState.model.commits,
      nextCommits: o
    }),
    l = a.kind === "allCommits" ? {
      mergeBaseRefName: i,
      targetRefName: n
    } : {
      mergeBaseRefName: await t.getCommitParentRefOrEmptyTree({
        commitSha: a.oldestCommitSha,
        knownParentSha: o.find(c => c.sha === a.oldestCommitSha)?.parentSha
      }),
      targetRefName: a.newestCommitSha
    };
  return QBe({
    previousState: t.previousState,
    configuredTargetRefName: e,
    commits: o,
    selection: a,
    branchMergeBaseRefName: i,
    allCommitsDiffRefs: {
      mergeBaseRefName: i,
      targetRefName: n
    },
    effectiveDiffRefs: l,
    hasEnumeratedCommits: !0
  });
}
var kuC = L({
  "glass-diff-committed-branch-model.js"() {
    "use strict";

    E(), Rdc(), ePt();
  }
});
function DVv(t) {
  if (t === void 0 || t === "-") return 0;
  const e = Number.parseInt(t, 10);
  return Number.isFinite(e) ? e : 0;
}
function NVv(t) {
  const e = t?.trim() ?? "";
  if (!e) return;
  const n = "refs/remotes/",
    i = e.startsWith(n) ? e.slice(n.length) : e,
    r = i.indexOf("/");
  return r > 0 ? i.slice(0, r) : void 0;
}
function LVv({
  targetRefName: t,
  remoteBaseBranch: e,
  knownRemoteNames: n
}) {
  const i = t.trim();
  if (!i || i === "HEAD" || i.startsWith("refs/")) return [i || "HEAD"];
  if (eXa(i)) return [i];
  const r = NVv(e) ?? "origin",
    s = new Set(n ?? []);
  s.add(r);
  const o = i.indexOf("/"),
    a = o > 0 ? i.slice(0, o) : void 0,
    l = a !== void 0 && s.has(a),
    c = [];
  return l ? (c.push(`refs/heads/${i}`), c.push(`refs/remotes/${i}`), c.push(i)) : (c.push(`refs/remotes/${r}/${i}`), c.push(`${r}/${i}`), c.push(`refs/heads/${i}`), c.push(i)), [...new Set(c)];
}
function wuC(t) {
  if (t.startsWith("refs/remotes/")) return t.slice(13);
  if (t.startsWith("remotes/")) {
    const e = t.slice(8);
    if (e.includes("/")) return e;
  }
  return t;
}
function CuC(t, e, n) {
  const i = NVv(e),
    r = `${i ?? "origin"}/`,
    s = new Set(n);
  i && s.add(i);
  const o = new Set(),
    a = [];
  for (const l of t) {
    let c = wuC(l.trim());
    if (!c) continue;
    let u = !1;
    c.startsWith("heads/") && (c = c.slice(6), u = !0);
    let d = !1;
    c.startsWith(r) && (c = c.slice(r.length), d = !0), !(!c || c === "HEAD" || c.endsWith("/HEAD")) && (!u && !d && s.has(c) || o.has(c) || (o.add(c), a.push(c)));
  }
  return a;
}
function TuC(t) {
  if (!t.trim()) return iFn;
  const e = [];
  let n;
  const i = () => {
    n && e.push(n);
  };
  for (const r of t.split(`
`)) {
    if (r.includes("\0")) {
      i();
      const [a, l = "", c = ""] = r.split("\0"),
        u = a?.trim();
      if (!u) {
        n = void 0;
        continue;
      }
      const [d = ""] = c.trim().split(/\s+/);
      n = {
        sha: u,
        title: l.trim(),
        parentSha: d,
        additions: 0,
        deletions: 0
      };
      continue;
    }
    if (!n || !r.trim()) continue;
    const [s, o] = r.split("	");
    n.additions += DVv(s), n.deletions += DVv(o);
  }
  return i(), e.length === 0 ? iFn : Object.freeze(e);
}
var EuC = L({
  "glass-diff-committed-branch-parsing.js"() {
    "use strict";

    E(), zo(), ePt();
  }
});
function OVv(t, e) {
  const n = new Set(),
    i = [];
  for (const r of t.split(/\r?\n/)) {
    const s = IuC(r).trim();
    if (s.length === 0 || s.startsWith("!") || s.startsWith("\\") || /[*?[\]]/.test(s)) continue;
    const o = s.endsWith("/"),
      a = o ? s.slice(0, -1) : s,
      l = a.startsWith("/"),
      c = l ? a.slice(1) : a;
    if (c.length === 0 || c.endsWith("/")) continue;
    const u = e ? c.toLowerCase() : c;
    if (l || u.includes("/")) {
      (o || l) && i.push(u);
      continue;
    }
    o && n.add(u);
  }
  return {
    segments: n,
    rooted: i
  };
}
function IuC(t) {
  return t.trim().startsWith("#") ? "" : t;
}
function xuC(t, e) {
  if (t.segments.size === 0 && t.rooted.length === 0) return e.segments.size === 0 && e.rooted.length === 0 ? FVv : e;
  const n = new Set(t.segments);
  for (const i of e.segments) n.add(i);
  return {
    segments: n,
    rooted: [...t.rooted, ...e.rooted]
  };
}
var FVv,
  BVv,
  AuC = L({
    "glass-git-refresh-ignore-filter.js"() {
      "use strict";

      E(), hu(), Rr(), vv(), FVv = {
        segments: new Set(),
        rooted: []
      }, BVv = class {
        constructor(t, e) {
          this._fileService = t, this._uriIdentityService = e, this._prefixes = new Map(), this._loads = new Map(), this._pending = new Set(), this._generation = new od(), this._readsDisabled = !1;
        }
        preload(t) {
          this._canReadIgnoreFiles() && this._ensureLoaded(t);
        }
        shouldSkipTrackedRefresh(t) {
          if (!this._canReadIgnoreFiles()) return !1;
          const {
              rootUri: e,
              changedUris: n,
              knownRelativePaths: i
            } = t,
            r = this._prefixes.get(this._rootKey(e));
          if (this._ensureLoaded(e), r === void 0) return !1;
          let s = !1,
            o = !1;
          for (const a of n) {
            const l = this._relative(e, a);
            if (l !== void 0) {
              if (l === ".git" || l.startsWith(".git/")) {
                o = !0;
                continue;
              }
              if (this._isGitignoreName(a)) {
                this._invalidate(e), o = !0;
                continue;
              }
              if (s = !0, i?.has(l)) {
                o = !0;
                continue;
              }
              this._isInsideLiteralExcludedDir(r, l, this._ignoreCase(a)) || (o = !0);
            }
          }
          return s && !o;
        }
        noteGitMetadataChanged(t) {
          if (!this._canReadIgnoreFiles()) return;
          const e = js(t.rootUri, ".git", "info", "exclude");
          for (const n of t.changedUris) this._uriIdentityService.extUri.isEqual(n, e) && this._invalidate(t.rootUri);
        }
        whenIdle() {
          const t = [...this._pending];
          return t.length === 0 ? Promise.resolve() : Promise.all(t).then(() => this.whenIdle());
        }
        _canReadIgnoreFiles() {
          return this._readsDisabled ? !1 : typeof this._fileService.exists != "function" || typeof this._fileService.readFile != "function" ? (this._readsDisabled = !0, !1) : !0;
        }
        _rootKey(t) {
          return this._uriIdentityService.extUri.getComparisonKey(t);
        }
        _invalidate(t) {
          const e = this._rootKey(t);
          this._prefixes.delete(e);
          const n = (this._generation.get(t) ?? 0) + 1;
          this._generation.set(t, n), this._loads.delete(e), this._ensureLoaded(t);
        }
        _ensureLoaded(t) {
          const e = this._rootKey(t);
          if (this._prefixes.has(e) || this._loads.has(e)) return;
          const n = this._generation.get(t) ?? 0,
            i = this._readPrefixes(t).then(r => {
              (this._generation.get(t) ?? 0) === n && this._prefixes.set(e, r);
            }).finally(() => {
              this._loads.get(e) === i && this._loads.delete(e);
            });
          this._loads.set(e, i), this._pending.add(i), i.finally(() => {
            this._pending.delete(i);
          });
        }
        async _readPrefixes(t) {
          const e = this._ignoreCase(t),
            [n, i] = await Promise.all([this._readRule(js(t, ".gitignore")), this._readRule(js(t, ".git", "info", "exclude"))]);
          return xuC(OVv(n, e), OVv(i, e));
        }
        async _readRule(t) {
          try {
            return (await this._fileService.exists(t)) ? (await this._fileService.readFile(t)).value.toString() : "";
          } catch {
            return "";
          }
        }
        _relative(t, e) {
          if (!this._uriIdentityService.extUri.isEqualOrParent(e, t) || this._uriIdentityService.extUri.isEqual(e, t)) return;
          const n = hD(t, e);
          if (!(n === void 0 || n.length === 0 || n.startsWith(".."))) return n.replaceAll("\\", "/");
        }
        _isGitignoreName(t) {
          const e = Ta(t);
          return this._ignoreCase(t) ? e.toLowerCase() === ".gitignore" : e === ".gitignore";
        }
        _ignoreCase(t) {
          return typeof this._fileService.hasCapability != "function" ? !1 : !this._fileService.hasCapability(t, stt.PathCaseSensitive);
        }
        _isInsideLiteralExcludedDir(t, e, n) {
          const i = n ? e.toLowerCase() : e,
            r = i.split("/");
          if (r.length <= 1) return !1;
          for (let s = 0; s < r.length - 1; s++) {
            const o = r[s];
            if (o !== void 0 && t.segments.has(o)) return !0;
          }
          for (const s of t.rooted) if (i.startsWith(`${s}/`)) return !0;
          return !1;
        }
      };
    }
  });
function wfR(t) {
  return t;
}
function CfR(t) {
  return t;
}
var AOs,
  RuC = L({
    "glass-diff-material-store.js"() {
      "use strict";

      E(), ePt(), AOs = class Wvu {
        constructor() {
          this._slotsByPath = new Map();
        }
        getCached(e) {
          return this._slotsByPath.get(e.filePath)?.get(Wvu._keyParts(e).scopeKey)?.material;
        }
        getOrCompute(e, n) {
          const i = e.filePath,
            {
              scopeKey: r,
              viewKey: s
            } = Wvu._keyParts(e),
            o = this._ensureSlot(i, r, e.scope, s);
          if (o.material !== void 0 && !o.stale) return Promise.resolve(o.material);
          if (o.inFlight !== void 0) return o.inFlight;
          const a = n().then(l => (o.inFlight === a && (o.inFlight = void 0, l !== void 0 && (o.material = l, o.stale = !1)), this._pruneIfEmpty(i, r, o), l), l => {
            throw o.inFlight === a && (o.inFlight = void 0), this._pruneIfEmpty(i, r, o), l;
          });
          return o.inFlight = a, a;
        }
        hasMaterial(e) {
          const n = this._slotsByPath.get(e);
          if (n === void 0) return !1;
          for (const i of n.values()) if (i.material !== void 0) return !0;
          return !1;
        }
        markStale(e) {
          const n = e,
            i = this._slotsByPath.get(n);
          if (i !== void 0) {
            for (const [r, s] of i) s.inFlight = void 0, s.material !== void 0 ? s.stale = !0 : i.delete(r);
            i.size === 0 && this._slotsByPath.delete(n);
          }
        }
        evictPath(e) {
          this._slotsByPath.delete(e);
        }
        evictView(e) {
          const n = e;
          this._evictWhere(i => i.viewKey === n);
        }
        evictScope(e) {
          this._evictWhere(n => n.scope === e);
        }
        clear() {
          this._slotsByPath.clear();
        }
        _evictWhere(e) {
          for (const [n, i] of this._slotsByPath) {
            for (const [r, s] of i) e(s) && i.delete(r);
            i.size === 0 && this._slotsByPath.delete(n);
          }
        }
        _ensureSlot(e, n, i, r) {
          let s = this._slotsByPath.get(e);
          s === void 0 && (s = new Map(), this._slotsByPath.set(e, s));
          let o = s.get(n);
          return o === void 0 && (o = {
            scope: i,
            viewKey: r,
            material: void 0,
            stale: !1,
            inFlight: void 0
          }, s.set(n, o)), o;
        }
        _pruneIfEmpty(e, n, i) {
          if (i.material !== void 0 || i.inFlight !== void 0) return;
          const r = this._slotsByPath.get(e);
          r?.get(n) === i && (r.delete(n), r.size === 0 && this._slotsByPath.delete(e));
        }
        static _keyParts({
          scope: e,
          subPath: n,
          comparisonMode: i = "scoped"
        }) {
          const r = b7i(n);
          return {
            scopeKey: `${e}\0${i}\0${r}`,
            viewKey: r
          };
        }
      };
    }
  }),
  Fdc,
  UVv,
  PuC = L({
    "glass-diff-material-tokenizer.js"() {
      "use strict";

      E(), Rt(), qn(), Ns(), Ve(), hMn(), Fdc = class Wso extends at {
        constructor(e, n, i) {
          super(), this.logService = i, this.tail = Promise.resolve(), this.pendingIdle = this._register(new ei()), this.lineTokenizer = kvs(e, n);
        }
        tokenize(e, n) {
          const i = this.tail.then(() => this.tokenizeNow(e, n));
          return this.tail = i.then(() => this.yieldToIdle(), () => this.yieldToIdle()), i;
        }
        dispose() {
          this.pendingIdle.clear(), this.pendingIdleResolve?.(), this.pendingIdleResolve = void 0, super.dispose();
        }
        yieldToIdle() {
          return new Promise(e => {
            this.pendingIdleResolve = e, this.pendingIdle.value = _4(Ut, () => {
              this.pendingIdle.clear(), this.pendingIdleResolve = void 0, e();
            });
          });
        }
        async tokenizeNow(e, n) {
          const i = Wso.collectTokenLineNumbers(e),
            r = r0n(n);
          try {
            const [s, o] = await Promise.all([this.tokenizeLines({
                language: r,
                text: e.contents.original,
                lineNumbers: i.original
              }), this.tokenizeLines({
                language: r,
                text: e.contents.modified,
                lineNumbers: i.modified
              })]),
              a = new Map();
            for (const [l, c] of s) a.set(`orig:${l}`, c);
            for (const [l, c] of o) a.set(`mod:${l}`, c);
            return {
              ...e,
              lineTokens: a
            };
          } catch (s) {
            return this.logService.warn(`[DiffMaterialTokenizer] failed to tokenize ${n}`, s), e;
          }
        }
        async tokenizeLines(e) {
          const n = new Map();
          for (let i = 0; i < e.lineNumbers.length; i += Wso.MAX_LINES_PER_REQUEST) {
            const r = await this.lineTokenizer({
              ...e,
              lineNumbers: e.lineNumbers.slice(i, i + Wso.MAX_LINES_PER_REQUEST)
            });
            for (const [s, o] of r) n.set(s, o);
          }
          return n;
        }
        static collectTokenLineNumbers(e) {
          const n = new Set(),
            i = new Set();
          for (const r of Ckn(e.diff.lines, 3)) {
            if (kw(r)) continue;
            const s = r.originalTokenLineNumber ?? r.originalLineNumber,
              o = r.modifiedTokenLineNumber ?? r.modifiedLineNumber;
            r.type !== "added" && s !== void 0 && n.add(s), r.type !== "removed" && o !== void 0 && i.add(o);
          }
          return {
            original: [...n].sort((r, s) => r - s),
            modified: [...i].sort((r, s) => r - s)
          };
        }
      }, Fdc.MAX_LINES_PER_REQUEST = 512, UVv = Fdc;
    }
  });
function qme(t) {
  return t === "allChangesAgainstHead" || t === "allChangesAgainstMergeBase";
}
function jVv(t) {
  switch (t) {
    case "lastTurn":
    case "uncommitted":
    case "allChanges":
    case "unstaged":
    case "staged":
    case "branch":
      return t;
    default:
      return;
  }
}
function MuC(t) {
  switch (t) {
    case "committed":
      return "branch";
    case "staged":
      return "staged";
    case "unstaged":
      return "unstaged";
    default:
      return t;
  }
}
var IYe,
  tPt = L({
    "glass-diff-types.js"() {
      "use strict";

      E(), IYe = (t => (t.manual = "manual", t.immediate = "immediate", t.cooldownDeferred = "cooldownDeferred", t.initialLoad = "initialLoad", t))(IYe || {});
    }
  });
function DuC(t) {
  throw new Error(`[GlassDiffService] Unexpected value: ${String(t)}`);
}
function ROs(t) {
  if (t !== void 0) return t.kind === "branch" ? t.branchName : t.sha;
}
function NuC(t) {
  const e = ROs(t)?.trim();
  if (!(t === void 0 || !e)) return t.kind === "branch" ? {
    kind: "branch",
    branchName: e
  } : {
    kind: "pinnedCommit",
    sha: e
  };
}