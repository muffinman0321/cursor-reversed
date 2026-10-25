function XK(e, n) {
  throw cFe(e, n) ? q9(n) : e;
}
function TFe(e, n) {
  return jK(e) ? (pFe(e, n), e) : uFe(e) ? (_Fe(e, n), e) : dFe(e) ? e.then(a => a, a => XK(a, n)) : e;
}
T();
import { spawn as gFe } from "node:child_process";
import { AsyncSubject as JK, merge as kFe, Observable as vFe, of as QK, Subscription as ZK, timer as hFe } from "rxjs";
import { map as fFe, reduce as EFe, retry as RFe } from "rxjs/operators";
var Om = class K_e extends Error {
  constructor(n, a, r, s, o, i) {
    super(n), this.name = "SpawnError", this.exitCode = a, this.code = a, this.stdout = o, this.stderr = i, this.command = r, this.args = s, Error.captureStackTrace && Error.captureStackTrace(this, K_e);
  }
};
function e$(e, n, a) {
  a = a ?? {};
  let s = new vFe(o => {
    const {
        encoding: i,
        timeout: l,
        ...m
      } = a,
      {
        cmd: d,
        args: u
      } = ps(e, n),
      p = m.stdin;
    p && (delete m.stdin, m.stdio ??= ["pipe", "pipe", "pipe"]), m.stdio ??= ["ignore", "pipe", "pipe"];
    const _ = gFe(d, u, m);
    a.processInfo && _.pid !== void 0 && (a.processInfo.pid = _.pid);
    let g = null;
    l && l > 0 && (g = setTimeout(() => {
      _.killed || _.kill();
      const I = new Om(`Process timed out after ${l}ms`, -1, d, u);
      o.error(I);
    }, l));
    const v = I => M => {
        if (M.length < 1) return;
        a.echoOutput && (I === "stdout" ? process.stdout : process.stderr).write(M);
        let N = "<< String sent back was too long >>";
        try {
          typeof M == "string" ? N = M.toString() : N = M.toString(i || "utf8");
        } catch {
          N = `<< Lost chunk of process output for ${e} - length was ${M.length}>>`;
        }
        o.next({
          source: I,
          text: N
        });
      },
      R = new ZK();
    if (p) if (_.stdin) {
      const I = _.stdin;
      R.add(p.subscribe({
        next: M => I.write(M),
        error: o.error.bind(o),
        complete: () => I.end()
      }));
    } else o.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
    let E = null,
      S = null,
      C = !1;
    return _.stdout ? (S = new JK(), _.stdout.on("data", v("stdout")), _.stdout.on("close", () => {
      S.next(!0), S.complete();
    })) : S = QK(!0), _.stderr ? (E = new JK(), _.stderr.on("data", v("stderr")), _.stderr.on("close", () => {
      E.next(!0), E.complete();
    })) : E = QK(!0), _.on("error", I => {
      C = !0, g && clearTimeout(g), o.error(I);
    }), _.on("close", I => {
      C = !0, g && clearTimeout(g);
      const M = kFe(S, E).pipe(EFe(N => !0, !0));
      I === 0 ? M.subscribe(() => o.complete()) : M.subscribe(() => {
        const N = new Om(`Process failed with exit code: ${I}`, I, d, u);
        o.error(N);
      });
    }), R.add(new ZK(() => {
      C || (g && clearTimeout(g), _.kill());
    })), R;
  });
  if (a.retries && a.retries > 0) {
    const o = a.retries,
      i = a.retryDelay ?? 1e3;
    s = s.pipe(RFe({
      count: o,
      delay: (l, m) => {
        if (l instanceof Om && l.exitCode !== 0) return hFe(i);
        throw l;
      }
    }));
  }
  return a.split ? s : s.pipe(fFe(o => o?.text));
}
function SFe(e) {
  return new Promise((n, a) => {
    let r = "";
    e.subscribe({
      next: s => {
        r += s;
      },
      error: s => {
        if (s instanceof Om) {
          const o = new Om(`${r}
${s.message}`, s.exitCode, s.command, s.args, r, s.stderr);
          a(o);
        } else {
          const o = new Error(`${r}
${s instanceof Error ? s.message : String(s)}`);
          a(o);
        }
      },
      complete: () => n(r)
    });
  });
}
function yFe(e) {
  return new Promise((n, a) => {
    let r = "",
      s = "";
    e.subscribe({
      next: o => {
        o.source === "stdout" ? r += o.text : s += o.text;
      },
      error: o => {
        if (o instanceof Om) {
          const i = new Om(`${r}
${o.message}`, o.exitCode, o.command, o.args, r, s);
          a(i);
        } else {
          const i = new Error(`${r}
${o instanceof Error ? o.message : String(o)}`);
          a(i);
        }
      },
      complete: () => n([r, s])
    });
  });
}
function CFe(e, n, a) {
  return a?.split ? yFe(e$(e, n, {
    ...(a ?? {}),
    split: !0
  })) : SFe(e$(e, n, {
    ...(a ?? {}),
    split: !1
  }));
}
T();
import { accessSync as IFe, constants as AFe, statSync as NFe } from "node:fs";
var MFe = "CURSOR_WORKLOAD_CGROUP",
  OFe = /^\/sys\/fs\/cgroup\/[A-Za-z0-9_/.-]+$/,
  PFe = Object.freeze({
    kind: "direct"
  });
function n$({
  workloadCgroupDir: e,
  hopCwd: n
}) {
  const a = `echo $$ 2>/dev/null > '${e}/cgroup.procs'; echo 0 2>/dev/null > /proc/$$/oom_score_adj; `;
  return n !== void 0 ? a + qK : `${a}exec "$0" "$@"`;
}
function bFe(e) {
  try {
    return NFe(e).isDirectory() ? (IFe(`${e}/cgroup.procs`, AFe.W_OK), !0) : !1;
  } catch {
    return !1;
  }
}
function DFe(e, n, a = bFe) {
  return e !== "linux" || n === void 0 || !OFe.test(n) || n.includes("..") || !a(n) ? PFe : Object.freeze({
    kind: "armed",
    workloadCgroupDir: n,
    executable: "/bin/sh",
    argumentPrefix: Object.freeze(["-c", n$({
      workloadCgroupDir: n
    })])
  });
}
function UFe(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function wFe(e, n) {
  return [n, ...e.slice(1)];
}
function LFe(e, n) {
  if (typeof e == "object" && e !== null && "pid" in e && typeof e.pid == "number") {
    n(e.pid);
    return;
  }
  typeof e == "object" && e !== null && "child" in e && typeof e.child == "object" && e.child !== null && "pid" in e.child && typeof e.child.pid == "number" && n(e.child.pid);
}
function GFe(e, n = IBe) {
  return function (r, s, o, ...i) {
    const l = i[0],
      m = WK() && UFe(l) ? sFe(s, o, l) : void 0;
    let d = s,
      u = [...o],
      p = i;
    m?.hopped === !0 && m.hopCwd !== void 0 ? (p = wFe(i, m.options), e.kind === "armed" ? (d = "/bin/sh", u = ["-c", n$({
      workloadCgroupDir: e.workloadCgroupDir,
      hopCwd: m.hopCwd
    }), BK, m.hopCwd, s, ...o]) : (d = m.command, u = m.args)) : e.kind === "armed" && (d = e.executable, u = [...e.argumentPrefix, s, ...o]);
    let _;
    try {
      _ = r(d, u, ...p);
    } catch (g) {
      throw m?.hopped === !0 && m.hopCwd !== void 0 && XK(g, m.hopCwd), g;
    }
    return LFe(_, n), m?.hopped === !0 && m.hopCwd !== void 0 ? TFe(_, m.hopCwd) : _;
  };
}
var xFe = DFe(process.platform, process.env[MFe]),
  mu = GFe(xFe);
T();
function BFe(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
import { homedir as FFe } from "os";
var H9 = new Set();
process.on("exit", () => {
  H9.forEach(e => {
    try {
      e();
    } catch (n) {
      console.error(n);
    }
  });
});
var qFe = class {
    constructor(e, n = pBe, a = {
      platform: process.platform,
      homeDirectory: FFe()
    }) {
      this.spawnRipgrep = n, this.normalizedFilePatternLowercase = null, this.maxFilesize = null, this.isCanceled = !1, this.fileWalkSW = null, this.cmdSW = null, this.cmdResultCount = 0, this.killCmds = new Set(), this.config = e, this.filePattern = e.filePattern || "", this.includePattern = e.includePattern && dr(e.includePattern), this.maxResults = e.maxResults || null, this.exists = !!e.exists, this.walkedPaths = Object.create(null), this.resultCount = 0, this.isLimitHit = !1, this.directoriesWalked = 0, this.filesWalked = 0, this.errors = [], this.filePattern && (this.normalizedFilePatternLowercase = e.shouldGlobMatchFilePattern ? null : U9(this.filePattern).normalizedLowercase), this.globalExcludePattern = e.excludePattern && dr(e.excludePattern), this.folderExcludePatterns = new Map(), e.folderQueries.forEach(r => {
        const s = {};
        r.excludePattern?.forEach(i => {
          Object.assign(s, i.pattern || {}, this.config.excludePattern || {});
        }), r.excludePattern?.length || Object.assign(s, this.config.excludePattern || {});
        const o = r.folder.fsPath;
        e.folderQueries.map(i => i.folder.fsPath).filter(i => i !== o).forEach(i => {
          jr(i, o) && (s[Ul(o, i)] = !0);
        });
        for (const i of OBe(o, a)) s[Ul(o, i)] = !0;
        this.folderExcludePatterns.set(o, new VFe(s, o));
      });
    }
    cancel() {
      this.isCanceled = !0, this.killCmds.forEach(e => e());
    }
    walk(e, n, a, r, s, o) {
      if (this.fileWalkSW = Rr.create(!1), this.isCanceled) return o(null, this.isLimitHit);
      n.forEach(i => {
        const l = Zn(i.fsPath);
        this.globalExcludePattern && this.globalExcludePattern(i.fsPath, l) || this.matchFile(r, {
          relativePath: i.fsPath,
          searchPath: void 0
        });
      }), this.cmdSW = Rr.create(!1), this.parallel(e, (i, l) => {
        this.call(this.cmdTraversal, this, i, a, r, s, m => {
          if (m) {
            const d = Po(m);
            console.error(d), this.errors.push(d), l(m, void 0);
          } else l(null, void 0);
        });
      }, (i, l) => {
        this.fileWalkSW.stop();
        const m = i ? ka(i)[0] : null;
        o(m, this.isLimitHit);
      });
    }
    parallel(e, n, a) {
      const r = new Array(e.length),
        s = new Array(e.length);
      let o = !1,
        i = 0;
      if (e.length === 0) return a(null, []);
      e.forEach((l, m) => {
        n(l, (d, u) => {
          if (d ? (o = !0, r[m] = null, s[m] = d) : (r[m] = u, s[m] = null), ++i === e.length) return a(o ? s : null, r);
        });
      });
    }
    call(e, n, ...a) {
      try {
        e.apply(n, a);
      } catch (r) {
        a[a.length - 1](r);
      }
    }
    cmdTraversal(e, n, a, r, s) {
      const o = e.folder.fsPath,
        i = Ia;
      let l = "";
      const m = this.initDirectoryTree();
      let d;
      try {
        d = this.spawnRipgrep(this.config, e, this.config.includePattern, this.folderExcludePatterns.get(e.folder.fsPath).expression, n);
      } catch (E) {
        s(E instanceof Error ? E : new Error(String(E)));
        return;
      }
      const u = d.cmd,
        p = () => {
          u.pid !== void 0 && u.kill();
        };
      this.killCmds.add(p), H9.add(p);
      let _ = E => {
        this.killCmds.delete(p), H9.delete(p), _ = () => {}, s(E);
      };
      const g = !Object.keys(d.siblingClauses).length,
        v = d.rgArgs.args.map(E => E.match(/^-/) ? E : `'${E}'`).join(" ");
      let R = `${d.rgDiskPath} ${v}
 - cwd: ${d.cwd}`;
      d.rgArgs.siblingClauses && (R += `
 - Sibling clauses: ${JSON.stringify(d.rgArgs.siblingClauses)}`), r({
        message: R
      }), this.cmdResultCount = 0, this.collectStdout(u, "utf8", r, (E, S, C) => {
        if (E) {
          _(E);
          return;
        }
        if (this.isLimitHit) {
          _();
          return;
        }
        const M = (l + (i ? xh(S || "") : S)).split(`
`);
        if (C) {
          const N = M.length;
          M[N - 1] = M[N - 1].trim(), M[N - 1] || M.pop();
        } else l = M.pop() || "";
        if (M.length && M[0].indexOf(`
`) !== -1) {
          _(new Error("Splitting up files failed"));
          return;
        }
        if (this.cmdResultCount += M.length, g) {
          for (const N of M) if (this.matchFile(a, {
            base: o,
            relativePath: N,
            searchPath: this.getSearchPath(e, N)
          }), this.isLimitHit) {
            p();
            break;
          }
          (C || this.isLimitHit) && _();
          return;
        }
        this.addDirectoryEntries(e, m, o, M, a), C && (this.matchDirectoryTree(m, o, a), _());
      });
    }
    spawnFindCmd(e) {
      const n = this.folderExcludePatterns.get(e.folder.fsPath),
        a = n.getBasenameTerms(),
        r = n.getPathTerms(),
        s = ["-L", "."];
      if (a.length || r.length) {
        s.push("-not", "(", "(");
        for (const o of a) s.push("-name", o), s.push("-o");
        for (const o of r) s.push("-path", o), s.push("-o");
        s.pop(), s.push(")", "-prune", ")");
      }
      return s.push("-type", "f"), iBe.spawn("find", s, {
        cwd: e.folder.fsPath
      });
    }
    readStdout(e, n, a) {
      let r = "";
      this.collectStdout(e, n, () => {}, (s, o, i) => {
        if (s) {
          a(s);
          return;
        }
        r += o, i && a(null, r);
      });
    }
    collectStdout(e, n, a, r) {
      let s = (l, m, d) => {
          (l || d) && (s = () => {}, this.cmdSW?.stop()), r(l, m, d);
        },
        o = !1;
      e.stdout ? (this.forwardData(e.stdout, n, s), e.stdout.once("data", () => o = !0)) : a({
        message: "stdout is null"
      });
      let i;
      e.stderr ? i = this.collectData(e.stderr) : a({
        message: "stderr is null"
      }), e.on("error", l => {
        s(l);
      }), e.on("close", l => {
        let m;
        !o && (m = this.decodeData(i, n)) && WFe(m) ? s(new Error(`command failed with error code ${l}: ${this.decodeData(i, n)}`)) : (this.exists && l === 0 && (this.isLimitHit = !0), s(null, "", !0));
      });
    }
    forwardData(e, n, a) {
      const r = new SK(n);
      return e.on("data", s => {
        a(null, r.write(s));
      }), r;
    }
    collectData(e) {
      const n = [];
      return e.on("data", a => {
        n.push(a);
      }), n;
    }
    decodeData(e, n) {
      const a = new SK(n);
      return e.map(r => a.write(r)).join("");
    }
    initDirectoryTree() {
      const e = {
        rootEntries: [],
        pathToEntries: Object.create(null)
      };
      return e.pathToEntries["."] = e.rootEntries, e;
    }
    addDirectoryEntries(e, {
      pathToEntries: n
    }, a, r, s) {
      r.indexOf(this.filePattern) !== -1 && this.matchFile(s, {
        base: a,
        relativePath: this.filePattern,
        searchPath: this.getSearchPath(e, this.filePattern)
      });
      const o = i => {
        const l = Zn(i),
          m = Et(i);
        let d = n[m];
        d || (d = n[m] = [], o(m)), d.push({
          base: a,
          relativePath: i,
          basename: l,
          searchPath: this.getSearchPath(e, i)
        });
      };
      r.forEach(o);
    }
    matchDirectoryTree({
      rootEntries: e,
      pathToEntries: n
    }, a, r) {
      const s = this,
        o = this.folderExcludePatterns.get(a),
        i = this.filePattern;
      function l(m) {
        s.directoriesWalked++;
        const d = DP(() => m.map(u => u.basename));
        for (let u = 0, p = m.length; u < p; u++) {
          const _ = m[u],
            {
              relativePath: g,
              basename: v
            } = _;
          if (o.test(g, v, i !== v ? d : void 0)) continue;
          const R = n[g];
          if (R) l(R);else {
            if (s.filesWalked++, g === i) continue;
            s.matchFile(r, _);
          }
          if (s.isLimitHit) break;
        }
      }
      l(e);
    }
    getStats() {
      return {
        cmdTime: this.cmdSW.elapsed(),
        fileWalkTime: this.fileWalkSW.elapsed(),
        directoriesWalked: this.directoriesWalked,
        filesWalked: this.filesWalked,
        cmdResultCount: this.cmdResultCount
      };
    }
    doWalk(e, n, a, r, s) {
      const o = e.folder,
        i = DP(() => a);
      this.parallel(a, (l, m) => {
        if (this.isCanceled || this.isLimitHit) return m(null);
        const d = n ? [n, l].join(Yn) : l;
        if (this.folderExcludePatterns.get(e.folder.fsPath).test(d, l, this.config.filePattern !== l ? i : void 0)) return m(null);
        const u = [o.fsPath, d].join(Yn);
        w9.lstat(u, (p, _) => {
          if (p || this.isCanceled || this.isLimitHit) return m(null);
          this.statLinkIfNeeded(u, _, (g, v) => g || this.isCanceled || this.isLimitHit ? m(null) : v.isDirectory() ? (this.directoriesWalked++, this.realPathIfNeeded(u, _, (R, E) => R || this.isCanceled || this.isLimitHit || (E = E || "", this.walkedPaths[E]) ? m(null) : (this.walkedPaths[E] = !0, Pn.readdir(u).then(S => {
            if (this.isCanceled || this.isLimitHit) return m(null);
            this.doWalk(e, d, S, r, C => m(C || null));
          }, S => {
            m(null);
          })))) : (this.filesWalked++, d === this.filePattern || this.maxFilesize && Ht(v.size) && v.size > this.maxFilesize || this.matchFile(r, {
            base: o.fsPath,
            relativePath: d,
            searchPath: this.getSearchPath(e, d)
          }), m(null, void 0)));
        });
      }, l => {
        const m = l && ka(l);
        return s(m && m.length > 0 ? m[0] : void 0);
      });
    }
    matchFile(e, n) {
      this.isFileMatch(n) && (!this.includePattern || this.includePattern(n.relativePath, Zn(n.relativePath))) && (this.resultCount++, (this.exists || this.maxResults && this.resultCount > this.maxResults) && (this.isLimitHit = !0), this.isLimitHit || e(n));
    }
    isFileMatch(e) {
      if (this.filePattern) {
        if (this.filePattern === "*") return !0;
        if (this.normalizedFilePatternLowercase) return bP(e, this.normalizedFilePatternLowercase);
        if (this.filePattern) return bP(e, this.filePattern, !1);
      }
      return !0;
    }
    statLinkIfNeeded(e, n, a) {
      return n.isSymbolicLink() ? w9.stat(e, a) : a(null, n);
    }
    realPathIfNeeded(e, n, a) {
      return n.isSymbolicLink() ? w9.realpath(e, (r, s) => r ? a(r) : a(null, s)) : a(null, e);
    }
    getSearchPath(e, n) {
      return e.folderName ? dn(e.folderName, n) : n;
    }
  },
  HFe = Math.min(8, Math.max(1, Math.floor(lBe.cpus().length / 2))),
  a$ = class $_e {
    constructor(n, a) {
      this.folderQueries = n.folderQueries, this.extraFiles = n.extraFileResources || [], this.numThreads = a, this.walker = new qFe(n);
    }
    search(n, a, r) {
      $_e.queue.enqueue(() => new Promise(s => {
        this.walker.walk(this.folderQueries, this.extraFiles, this.numThreads, n, a, (o, i) => {
          r(o, {
            limitHit: i,
            stats: this.walker.getStats(),
            messages: []
          }), s();
        });
      }));
    }
    cancel() {
      this.walker.cancel();
    }
  };
a$.queue = new HBe({
  max: HFe
});
var t$ = a$,
  VFe = class {
    constructor(e, n) {
      this.expression = e, this.root = n, this.init(e);
    }
    init(e) {
      let n, a;
      Object.keys(e).filter(r => e[r]).forEach(r => {
        Sr(r) ? (n = n || tq(), n[r] = e[r]) : (a = a || tq(), a[r] = e[r]);
      }), this.absoluteParsedExpr = n && dr(n, {
        trimForExclusions: !0
      }), this.relativeParsedExpr = a && dr(a, {
        trimForExclusions: !0
      });
    }
    test(e, n, a) {
      return this.relativeParsedExpr && this.relativeParsedExpr(e, n, a) || this.absoluteParsedExpr && this.absoluteParsedExpr(dn(this.root, e), n, a);
    }
    getBasenameTerms() {
      const e = [];
      return this.absoluteParsedExpr && e.push(...cq(this.absoluteParsedExpr)), this.relativeParsedExpr && e.push(...cq(this.relativeParsedExpr)), e;
    }
    getPathTerms() {
      const e = [];
      return this.absoluteParsedExpr && e.push(...dq(this.absoluteParsedExpr)), this.relativeParsedExpr && e.push(...dq(this.relativeParsedExpr)), e;
    }
  };
function WFe(e) {
  const n = e.trim().split(`
`),
    a = n[0].trim();
  if (a.startsWith("Error parsing regex")) return a;
  if (a.startsWith("regex parse error")) return dhe(n[n.length - 1].trim());
  if (a.startsWith("error parsing glob") || a.startsWith("unsupported encoding")) return a.charAt(0).toUpperCase() + a.substr(1);
  if (a === "Literal '\\n' not allowed.") return "Literal '\\n' currently not supported";
  if (a.startsWith("Literal ")) return a;
}
T(), T();
import * as r$ from "child_process";
import * as V9 from "fs";
import { EventEmitter as KFe } from "events";
import { StringDecoder as $Fe } from "string_decoder";
import { RegExpParser as zFe, RegExpVisitor as YFe } from "vscode-regexpp";
var s$ = class {
  constructor(e, n) {
    this.outputChannel = e, this._numThreads = n;
  }
  provideTextSearchResults(e, n, a, r) {
    return Promise.all(n.folderOptions.map(s => {
      const o = {
        folderOptions: s,
        numThreads: this._numThreads,
        maxResults: n.maxResults,
        previewOptions: n.previewOptions,
        maxFileSize: n.maxFileSize,
        surroundingContext: n.surroundingContext
      };
      return this.provideTextSearchResultsWithRgOptions(e, o, a, r);
    })).then(s => ({
      limitHit: s.some(i => !!i && i.limitHit)
    }));
  }
  provideTextSearchResultsWithRgOptions(e, n, a, r) {
    return this.outputChannel.appendLine(`provideTextSearchResults ${e.pattern}, ${JSON.stringify({
      ...n,
      folder: n.folderOptions.folder.toString()
    })}`), new Promise((s, o) => {
      r.onCancellationRequested(() => v());
      const i = {
          ...n,
          numThreads: this._numThreads
        },
        l = QFe(e, i),
        m = n.folderOptions.folder.fsPath;
      try {
        if (!V9.statSync(m).isDirectory()) {
          o(K_(new Ws(`Search path is not a directory: ${m}`, Vs.rgProcessError)));
          return;
        }
      } catch (I) {
        if (I.code === "ENOENT") {
          o(K_(new Ws(`Search path not found: ${m}`, Vs.rgProcessError)));
          return;
        }
        o(K_(new Ws(`Cannot access search path: ${m} (${I.message})`, Vs.rgProcessError)));
        return;
      }
      const d = l.map(I => I.match(/^-/) ? I : `'${I}'`).join(" ");
      this.outputChannel.appendLine(`${gr} ${d}
 - cwd: ${m}`);
      let u = r$.spawn(gr, l, {
        cwd: m
      });
      u.on("error", I => {
        console.error(I), this.outputChannel.appendLine("Error: " + (I && I.message)), o(K_(new Ws(I && I.message, Vs.rgProcessError)));
      });
      let p = !1;
      const _ = new JFe(n.maxResults ?? vR, n.folderOptions.folder, bW(n.previewOptions));
      _.on("result", I => {
        p = !0, E = "", a.report(I);
      });
      let g = !1;
      const v = () => {
        g = !0, u?.kill(), _?.cancel();
      };
      let R = !1;
      _.on("hitLimit", () => {
        R = !0, v();
      });
      let E = "";
      u.stdout.on("data", I => {
        _.handleData(I), p || (E += I);
      });
      let S = !1;
      u.stdout.once("data", () => S = !0);
      let C = "";
      u.stderr.on("data", I => {
        const M = I.toString();
        this.outputChannel.appendLine(M), C.length + M.length < 1e6 && (C += M);
      }), u.on("close", () => {
        if (this.outputChannel.appendLine(S ? "Got data from stdout" : "No data from stdout"), this.outputChannel.appendLine(p ? "Got result from parser" : "No result from parser"), E && this.outputChannel.appendLine(`Got data without result: ${E}`), this.outputChannel.appendLine(""), g) s({
          limitHit: R
        });else {
          _.flush(), u = null;
          let I;
          C && !S && (I = jFe(C)) ? o(K_(new Ws(I.message, I.code))) : s({
            limitHit: R
          });
        }
      });
    });
  }
};
function jFe(e) {
  const n = e.split(`
`),
    a = n[0].trim();
  if (n.some(s => s.startsWith("regex parse error"))) return new Ws(XFe(n), Vs.regexParseError);
  const r = a.match(/grep config error: unknown encoding: (.*)/);
  if (r) return new Ws(`Unknown encoding: ${r[1]}`, Vs.unknownEncoding);
  if (a.startsWith("error parsing glob")) return new Ws(a.charAt(0).toUpperCase() + a.substr(1), Vs.globParseError);
  if (a.startsWith("the literal")) return new Ws(a.charAt(0).toUpperCase() + a.substr(1), Vs.invalidLiteral);
  if (a.startsWith("PCRE2: error compiling pattern")) return new Ws(a, Vs.regexParseError);
}
function XFe(e) {
  const n = ["Regex parse error"],
    a = e.filter(r => r.startsWith("PCRE2:"));
  if (a.length >= 1) {
    const r = a[0].replace("PCRE2:", "");
    if (r.indexOf(":") !== -1 && r.split(":").length >= 2) {
      const s = r.split(":")[1];
      n.push(":" + s);
    }
  }
  return n.join("");
}
var JFe = class extends KFe {
  constructor(e, n, a) {
    super(), this.maxResults = e, this.root = n, this.previewOptions = a, this.remainder = "", this.isDone = !1, this.hitLimit = !1, this.numResults = 0, this.stringDecoder = new $Fe();
  }
  cancel() {
    this.isDone = !0;
  }
  flush() {
    this.handleDecodedData(this.stringDecoder.end());
  }
  on(e, n) {
    return super.on(e, n), this;
  }
  handleData(e) {
    if (this.isDone) return;
    const n = typeof e == "string" ? e : this.stringDecoder.write(e);
    this.handleDecodedData(n);
  }
  handleDecodedData(e) {
    let n = e.indexOf(`
`);
    const a = this.remainder + e;
    if (n >= 0) n += this.remainder.length;else {
      this.remainder = a;
      return;
    }
    let r = 0;
    for (; n >= 0;) this.handleLine(a.substring(r, n).trim()), r = n + 1, n = a.indexOf(`
`, r);
    this.remainder = a.substring(r);
  }
  handleLine(e) {
    if (this.isDone || !e) return;
    let n;
    try {
      n = JSON.parse(e);
    } catch {
      throw new Error(`malformed line from rg: ${e}`);
    }
    if (n.type === "match") {
      const a = FT(n.data.path),
        r = A.joinPath(this.root, a),
        s = this.createTextSearchMatch(n.data, r);
      this.onResult(s), this.hitLimit && (this.cancel(), this.emit("hitLimit"));
    } else if (n.type === "context") {
      const a = FT(n.data.path),
        r = A.joinPath(this.root, a);
      this.createTextSearchContexts(n.data, r).forEach(o => this.onResult(o));
    }
  }
  createTextSearchMatch(e, n) {
    const a = e.line_number - 1,
      r = FT(e.lines),
      s = Buffer.from(r);
    let o = 0,
      i = 0,
      l = a;
    e.submatches.length === 0 && e.submatches.push(r.length ? {
      start: 0,
      end: 1,
      match: {
        text: r[0]
      }
    } : {
      start: 0,
      end: 0,
      match: {
        text: ""
      }
    });
    const m = ka(e.submatches.map((p, _) => {
        if (this.hitLimit) return null;
        this.numResults++, this.numResults >= this.maxResults && (this.hitLimit = !0);
        const g = FT(p.match),
          v = s.slice(o, p.start).toString(),
          R = o$(v),
          E = R.numLines > 0 ? R.lastLineLength : R.lastLineLength + i,
          S = o$(g),
          C = R.numLines + l,
          I = S.numLines + C,
          M = S.numLines > 0 ? S.lastLineLength : S.lastLineLength + E;
        return o = p.end, i = M, l = I, new s7(C, E, I, M);
      })),
      d = _h(m, dBe),
      u = new l7(r, d, this.previewOptions);
    return new Lo(n, u.rangeLocations.map(p => ({
      sourceRange: yK(p.source),
      previewRange: yK(p.preview)
    })), u.previewText);
  }
  createTextSearchContexts(e, n) {
    const a = FT(e.lines),
      r = e.line_number;
    return a.replace(/\r?\n$/, "").split(`
`).map((s, o) => new kR(n, s, r + o));
  }
  onResult(e) {
    this.emit("result", e);
  }
};
function FT(e) {
  return e.bytes ? Buffer.from(e.bytes, "base64").toString() : e.text;
}
function o$(e) {
  const n = /\n/g;
  let a = 0,
    r = -1,
    s;
  for (; s = n.exec(e);) a++, r = s.index;
  const o = r >= 0 ? e.length - r - 1 : e.length;
  return {
    numLines: a,
    lastLineLength: o
  };
}
function QFe(e, n) {
  const a = ["--hidden", "--no-require-git"];
  a.push(e.isCaseSensitive ? "--case-sensitive" : "--ignore-case");
  const {
    doubleStarIncludes: r,
    otherIncludes: s
  } = OA(n.folderOptions.includes, i => i.startsWith("**") ? "doubleStarIncludes" : "otherIncludes");
  if (s && s.length) {
    const i = new Set();
    s.forEach(l => {
      i.add(l);
    }), a.push("-g", "!*"), i.forEach(l => {
      ZFe(l).map(U1).forEach(m => {
        a.push("-g", m);
      });
    });
  }
  r && r.length && r.forEach(i => {
    a.push("-g", i);
  }), n.folderOptions.excludes.map(i => typeof i == "string" ? i : i.pattern).map(U1).forEach(i => a.push("-g", `!${i}`)), n.maxFileSize && a.push("--max-filesize", n.maxFileSize + ""), n.folderOptions.useIgnoreFiles.local ? n.folderOptions.useIgnoreFiles.parent || a.push("--no-ignore-parent") : a.push("--no-ignore"), n.folderOptions.followSymlinks && a.push("--follow"), n.folderOptions.encoding && n.folderOptions.encoding !== "utf8" && a.push("--encoding", n.folderOptions.encoding), n.numThreads && a.push("--threads", `${n.numThreads}`), e.pattern === "--" && (e.isRegExp = !0, e.pattern = "\\-\\-"), e.isMultiline && !e.isRegExp && (e.pattern = Ei(e.pattern), e.isRegExp = !0), n.usePCRE2 && a.push("--pcre2"), a.push("--crlf"), e.isRegExp && (e.pattern = e5e(e.pattern), a.push("--engine", "auto"));
  let o;
  if (e.isWordMatch) {
    const l = BB(e.pattern, !!e.isRegExp, {
      wholeWord: e.isWordMatch
    }).source.replace(/\\\//g, "/");
    a.push("--regexp", l);
  } else if (e.isRegExp) {
    let i = n5e(e.pattern);
    i = a5e(i), a.push("--regexp", i);
  } else o = e.pattern, a.push("--fixed-strings");
  return a.push("--no-config"), n.folderOptions.useIgnoreFiles.global || a.push("--no-ignore-global"), a.push("--json"), e.isMultiline && a.push("--multiline"), n.surroundingContext && (a.push("--before-context", n.surroundingContext + ""), a.push("--after-context", n.surroundingContext + "")), a.push("--"), o && a.push(o), a.push("."), a;
}
function ZFe(e) {
  return l$(e).flatMap(a => {
    const r = i_(a, "/");
    return r.map((s, o) => r.slice(0, o + 1).join("/"));
  });
}
function e5e(e) {
  const n = /((?:[^\\]|^)(?:\\\\)*)\\u([a-z0-9]{4})/gi;
  for (; e.match(n);) e = e.replace(n, "$1\\x{$2}");
  const a = /((?:[^\\]|^)(?:\\\\)*)\\u\{([a-z0-9]{4})\}/gi;
  for (; e.match(a);) e = e.replace(a, "$1\\x{$2}");
  return e;
}
var i$ = e => e.type === "Assertion" && e.kind === "lookbehind";
function n5e(e) {
  let n;
  try {
    n = new zFe().parsePattern(e);
  } catch {
    return e;
  }
  let a = "",
    r = 0;
  const s = (l, m, d) => {
      a += e.slice(r, l) + d, r = m;
    },
    o = [];
  return new YFe({
    onCharacterEnter(l) {
      if (l.raw !== "\\n") return;
      const m = o[0];
      if (!m) s(l.start, l.end, "\\r?\\n");else if (!o.some(i$)) if (m.type === "CharacterClass") {
        if (m.negate) {
          const d = e.slice(m.start + 2, l.start) + e.slice(l.end, m.end - 1);
          m.parent?.type === "Quantifier" ? s(m.start, m.end, d ? `[^${d}]` : ".") : s(m.start, m.end, "(?!\\r?\\n" + (d ? `|[${d}]` : "") + ")");
        } else {
          const d = e.slice(m.start + 1, l.start) + e.slice(l.end, m.end - 1);
          s(m.start, m.end, d === "" ? "\\r?\\n" : `(?:[${d}]|\\r?\\n)`);
        }
      } else m.type === "Quantifier" && s(l.start, l.end, "(?:\\r?\\n)");
    },
    onQuantifierEnter(l) {
      o.unshift(l);
    },
    onQuantifierLeave() {
      o.shift();
    },
    onCharacterClassRangeEnter(l) {
      o.unshift(l);
    },
    onCharacterClassRangeLeave() {
      o.shift();
    },
    onCharacterClassEnter(l) {
      o.unshift(l);
    },
    onCharacterClassLeave() {
      o.shift();
    },
    onAssertionEnter(l) {
      i$(l) && o.push(l);
    },
    onAssertionLeave(l) {
      o[0] === l && o.shift();
    }
  }).visit(n), a += e.slice(r), a;
}
function a5e(e) {
  return e.replace(/\n/g, "\\r?\\n");
}
function t5e(e) {
  let n = !1,
    a = !1,
    r = "",
    s = "";
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    switch (i) {
      case "\\":
        a ? (n ? s += "\\" + i : r += "\\" + i, a = !1) : a = !0;
        break;
      case "{":
        if (a) n ? s += i : r += i, a = !1;else {
          if (n) return {
            strInBraces: r + "{" + s + "{" + e.substring(o + 1)
          };
          n = !0;
        }
        break;
      case "}":
        if (a) n ? s += i : r += i, a = !1;else {
          if (n) return {
            fixedStart: r,
            strInBraces: s,
            fixedEnd: e.substring(o + 1)
          };
          r += i;
        }
        break;
      default:
        n ? s += (a ? "\\" : "") + i : r += (a ? "\\" : "") + i, a = !1;
        break;
    }
  }
  return {
    strInBraces: r + (n ? "{" + s : "")
  };
}
function l$(e) {
  const {
    fixedStart: n,
    strInBraces: a,
    fixedEnd: r
  } = t5e(e);
  if (n === void 0 || r === void 0) return [a];
  let s = i_(a, ",");
  s.length || (s = [""]);
  const o = l$(r);
  return s.flatMap(i => {
    const l = n + i;
    return o.map(m => l + m);
  });
}
async function r5e(e, n, a, r) {
  const s = r?.encoding ?? "utf8",
    o = r?.maxBufferBytes ?? 64 * 1024 * 1024,
    i = r?.lineBudget && r.lineBudget > 0 ? Math.floor(r.lineBudget) : void 0;
  try {
    if (!V9.statSync(gr).isFile()) throw new Error(`RGRawFatal:Ripgrep binary path is not a file: ${gr}`);
  } catch (l) {
    throw l.code === "ENOENT" ? new Error(`RGRawFatal:Ripgrep binary not found: ${gr}`) : new Error(`RGRawFatal:Cannot access ripgrep binary: ${gr} (${l.message})`);
  }
  try {
    if (!V9.statSync(n).isDirectory()) throw new Error(`RGRawFatal:Search path is not a directory: ${n}`);
  } catch (l) {
    throw l.code === "ENOENT" ? new Error(`RGRawFatal:Search path not found: ${n}`) : l.code === "ENOTDIR" ? new Error(`RGRawFatal:Search path is not a directory: ${n}`) : new Error(`RGRawFatal:Cannot access search path: ${n} (${l.message})`);
  }
  return new Promise((l, m) => {
    let d = !1;
    const u = r$.spawn(gr, e, {
        cwd: n
      }),
      p = [],
      _ = [];
    let g = 0,
      v = 0,
      R = 0,
      E = !1;
    const S = a?.onCancellationRequested(() => {
      try {
        u.kill();
      } catch {}
    });
    r?.timeoutMs && r.timeoutMs > 0 && setTimeout(() => {
      if (!d) try {
        u.kill();
      } catch {}
    }, r.timeoutMs), u.stdout?.on("data", C => {
      if (g += C.length, i !== void 0 && E !== !0) {
        let I = -1,
          M = 0;
        for (let U = 0; U < C.length; U++) if (C[U] === 10 && (M++, R + M >= i)) {
          I = U + 1, E = !0;
          try {
            u.kill();
          } catch {}
          break;
        }
        R += M;
        const N = I >= 0 ? C.subarray(0, I) : C;
        g <= o && p.push(N);
      } else E !== !0 && g <= o && p.push(C);
    }), u.stderr?.on("data", C => {
      v += C.length, v <= o && _.push(C);
    }), u.on("error", C => {
      S?.dispose();
      const I = C;
      let M = `Failed to launch ripgrep: ${I && I.message || "spawn error"}`;
      if (I && I.code) {
        const N = I.code;
        N === "ENOENT" ? M = `Ripgrep binary not found: ${gr}` : N === "ENOTDIR" ? M = `A path component is not a directory (cwd: ${n} or binary: ${gr}).` : N === "EACCES" && (M = `Permission denied when launching ripgrep: ${gr}`);
      }
      m(new Error(`RGRawFatal:${M}`));
    }), u.on("close", C => {
      d = !0, S?.dispose();
      const I = Buffer.concat(p).toString(s),
        M = Buffer.concat(_).toString(s);
      l({
        stdout: I,
        stderr: M,
        exitCode: C ?? 0
      });
    });
  });
}
T();
var m$ = class extends wW {
    constructor(e, n, a = Gh, r = "searchProcess") {
      super({
        query: e,
        provider: n
      }, {
        readdir: s => a.Promises.readdir(s.fsPath),
        toCanonicalName: s => T0e(s)
      }, r);
    }
  },
  s5e = class {
    constructor(e, n) {
      this.query = e, this.numThreads = n;
    }
    search(e, n, a) {
      if ((!this.query.folderQueries || !this.query.folderQueries.length) && (!this.query.extraFileResources || !this.query.extraFileResources.length)) return Promise.resolve({
        type: "success",
        limitHit: !1,
        stats: {
          type: "searchProcess"
        },
        messages: []
      });
      const r = {
          appendLine(o) {
            a({
              message: o
            });
          }
        },
        s = new m$(this.query, new s$(r, this.numThreads), Gh);
      return new Promise((o, i) => s.search(l => {
        n(l.map(o5e));
      }, e).then(l => o({
        limitHit: l.limitHit ?? !1,
        type: "success",
        stats: l.stats,
        messages: []
      }), i));
    }
  };
function o5e(e) {
  return {
    path: e.resource && e.resource.fsPath,
    results: e.results,
    numMatches: (e.results || []).reduce((n, a) => MP(a) ? n + a.rangeLocations.length : n + 1, 0)
  };
}