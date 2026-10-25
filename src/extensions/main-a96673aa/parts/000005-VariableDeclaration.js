var br = class {
    constructor(e) {
      this.commandsToLog = [];
      this._onOutput = new Aa.EventEmitter();
      this.extensionIsolationEnabled = !1;
      this.path = e.gitPath, this.version = e.version, this.userAgent = e.userAgent, this.env = e.env || {}, this._spawner = new Xt({
        gitPath: e.gitPath,
        env: e.env,
        onLog: i => this._onOutput.emit("log", i)
      }), this._hooksSpawner = new Xt({
        gitPath: e.gitPath,
        env: e.env,
        onLog: i => this._onOutput.emit("log", i),
        repoConfigExecution: "allow-hooks"
      });
      let t = i => {
        if (i !== void 0 && !i.affectsConfiguration("git.commandsToLog")) return;
        let r = Re.workspace.getConfiguration("git");
        this.commandsToLog = r.get("commandsToLog", []);
      };
      Re.workspace.onDidChangeConfiguration(t, this), t(), rn().then(i => {
        this.extensionIsolationEnabled = i;
      });
    }
    get onOutput() {
      return this._onOutput;
    }
    compareGitVersionTo(e) {
      return yi.compare(yi.fromString(this.version), yi.fromString(e));
    }
    open(e, t, i, r) {
      return new en(this, e, t, i, r);
    }
    async init(e, t = {}) {
      let i = ["init"];
      t.defaultBranch && t.defaultBranch !== "" && this.compareGitVersionTo("2.28.0") !== -1 && i.push("-b", t.defaultBranch), await this.exec(e, i);
    }
    async clone(e, t, i) {
      let r = decodeURI(e).replace(/[\/]+$/, "").replace(/^.*[\/\\]/, "").replace(/\.git$/, "") || "repository",
        o = r,
        s = J.join(t.parentPath, o),
        a = 1;
      for (; a < 20 && (await new Promise(u => (0, Ge.exists)(s, u)));) o = `${r}-${a++}`, s = J.join(t.parentPath, o);
      await Go(t.parentPath);
      let l = u => {
        let d = new _a.StringDecoder("utf8"),
          h = new Ba.LineStream({
            encoding: "utf8"
          });
        u.stderr.on("data", y => h.write(d.write(y)));
        let p = 0,
          f = 0;
        h.on("data", y => {
          let C = null;
          (C = /Counting objects:\s*(\d+)%/i.exec(y)) ? p = Math.floor(parseInt(C[1]) * .1) : (C = /Compressing objects:\s*(\d+)%/i.exec(y)) ? p = 10 + Math.floor(parseInt(C[1]) * .1) : (C = /Receiving objects:\s*(\d+)%/i.exec(y)) ? p = 20 + Math.floor(parseInt(C[1]) * .4) : (C = /Resolving deltas:\s*(\d+)%/i.exec(y)) && (p = 60 + Math.floor(parseInt(C[1]) * .4)), p !== f && (t.progress.report({
            increment: p - f
          }), f = p);
        });
      };
      try {
        let u = ["clone", e.includes(" ") ? encodeURI(e) : e, s, "--progress"];
        t.recursive && u.push("--recursive"), t.ref && u.push("--branch", t.ref), await this.exec(t.parentPath, u, {
          cancellationToken: i,
          env: {
            ...Hu(e, t.httpExtraHeader),
            GIT_HTTP_USER_AGENT: this.userAgent
          },
          onSpawn: l,
          repoConfigExecution: "allow-hooks"
        });
      } catch (u) {
        throw u.stderr && (u.stderr = u.stderr.replace(/^Cloning.+$/m, "").trim(), u.stderr = u.stderr.replace(/^ERROR:\s+/, "").trim()), u;
      }
      return s;
    }
    async getRepositoryRoot(e) {
      let t = await this.exec(e, ["rev-parse", "--show-toplevel"], {
          caller: "getRepositoryRoot"
        }),
        i = J.normalize(t.stdout.trimStart().replace(/[\r\n]+$/, ""));
      if (!z(e, i) && !me(i, e) && !me(e, i) && this.compareGitVersionTo("2.31.0") !== -1) {
        let r = await this.exec(e, ["rev-parse", "--path-format=relative", "--show-toplevel"]);
        return J.resolve(e, r.stdout.trimStart().replace(/[\r\n]+$/, ""));
      }
      if (Ct) {
        let r = Re.Uri.file(i),
          o = Re.Uri.file(e);
        if (r.authority.length !== 0 && o.authority.length === 0) {
          let s = /^[\/]?([a-zA-Z])[:\/]/.exec(o.path);
          if (s !== null) {
            let [, a] = s;
            try {
              let l = await new Promise(u => Ge.realpath.native(`${a}:\\`, {
                encoding: "utf8"
              }, (d, h) => u(d !== null ? void 0 : h)));
              if (l !== void 0) {
                let u = z(r.fsPath, l);
                return J.normalize(r.fsPath.replace(l, `${a.toLowerCase()}:${u || l.endsWith("\\") ? "\\" : ""}`));
              }
            } catch {}
          }
          return J.normalize(o.fsPath);
        }
      }
      return i;
    }
    async getRepositoryDotGit(e) {
      let t,
        i,
        r,
        o = ["rev-parse", "--git-dir", "--git-common-dir"];
      return this.compareGitVersionTo("2.13.0") >= 0 && o.push("--show-superproject-working-tree"), [t, i, r] = (await this.exec(e, o)).stdout.split(`
`).map(a => a.trim()), J.isAbsolute(t) || (t = J.join(e, t)), t = J.normalize(t), i && (J.isAbsolute(i) || (i = J.join(e, i)), i = J.normalize(i)), {
        path: t,
        commonPath: i !== t ? i : void 0,
        superProjectPath: r ? J.normalize(r) : void 0
      };
    }
    async exec(e, t, i = {}) {
      return i = Lo({
        cwd: e
      }, i || {}), await this._exec(t, i);
    }
    async exec2(e, t = {}) {
      return await this._exec(e, t);
    }
    stream(e, t, i = {}) {
      i = Lo({
        cwd: e
      }, i || {}), t = Yt(t);
      let r = Ea(Ri(i.repoConfigExecution)),
        o = this.spawn(t, i);
      if (i.log !== !1) {
        let s = Date.now();
        o.on("exit", a => {
          this.log(`> ${mt(t)} [${Date.now() - s}ms]${o.killed ? " (cancelled)" : ""}${r}
`);
        });
      }
      return o;
    }
    async _exec(e, t = {}) {
      return e = Yt(e), this.extensionIsolationEnabled ? this._execNew(e, t) : this._execOld(e, t);
    }
    async _execNew(e, t = {}) {
      let {
          cancellationToken: i,
          repoConfigExecution: r,
          ...o
        } = t,
        s = this.getSpawner(Ri(r)),
        a = ju(i),
        l = o.log !== !1 && e.some(u => this.commandsToLog.includes(u));
      try {
        let u = {
            ...o,
            signal: a?.signal
          },
          d = await s.exec2(e, u);
        return l && d.stdout.length > 0 && this.log(`${Oe(d.stdout)}
`), d;
      } catch (u) {
        if (u instanceof Tt) throw new Re.CancellationError();
        if (l) {
          let d = u.stdout;
          typeof d == "string" && d.length > 0 && this.log(`${Oe(d)}
`);
        }
        throw u;
      } finally {
        a?.dispose();
      }
    }
    getSpawner(e) {
      return e === "allow-hooks" ? this._hooksSpawner : this._spawner;
    }
    async _execOld(e, t = {}) {
      let i = Ea(Ri(t.repoConfigExecution)),
        r = this.spawn(e, t);
      t.onSpawn?.(r), t.input && r.stdin.end(t.input, "utf8");
      let o = Date.now(),
        s;
      try {
        s = await La(r, t.cancellationToken);
      } catch (l) {
        throw l instanceof Re.CancellationError && this.log(`> ${mt(e)} [${Date.now() - o}ms] (cancelled)
`), l;
      }
      t.log !== !1 && (this.log(`> ${mt(e)} [${Date.now() - o}ms] ${t.caller ? `(${t.caller})` : ""}${i}
`), s.stdout.length > 0 && e.find(l => this.commandsToLog.includes(l)) && this.log(`${Oe(s.stdout.toString("utf8"))}
`), s.stderr.length > 0 && this.log(`${Oe(s.stderr)}
`));
      let a = {
        exitCode: s.exitCode,
        stdout: s.stdout.toString("utf8"),
        stderr: s.stderr
      };
      return s.exitCode ? Promise.reject(new Me({
        message: "Failed to execute git",
        stdout: a.stdout,
        stderr: a.stderr,
        exitCode: a.exitCode,
        gitErrorCode: Ga(a.stderr),
        gitCommand: e[0],
        gitArgs: e
      })) : a;
    }
    spawn(e, t = {}) {
      return this.extensionIsolationEnabled ? this._syncNew(e, t) : this._syncOld(e, t);
    }
    _syncNew(e, t = {}) {
      let {
        repoConfigExecution: i,
        ...r
      } = t;
      return this.getSpawner(Ri(i)).spawn(e, r);
    }
    _syncOld(e, t = {}) {
      if (!this.path) throw new Error("git could not be found in the system.");
      let {
        repoConfigExecution: i,
        ...r
      } = t;
      !r.stdio && !r.input && (r.stdio = ["ignore", null, null]), r.env = wi({
        command: e[0],
        spawnerEnv: this.env,
        optionsEnv: r.env,
        repoConfigExecution: Ri(i)
      });
      let o = this.getCwd(r);
      return o && (r.cwd = Yo(o)), Zt.spawn(this.path, e, r);
    }
    getCwd(e) {
      let t = e.cwd;
      if (typeof t > "u" || typeof t == "string") return t;
      if (t.protocol === "file:") return (0, Ta.fileURLToPath)(t);
    }
    log(e) {
      this._onOutput.emit("log", e);
    }
    async mergeFile(e) {
      let t = ["merge-file", "-p", e.input1Path, e.basePath, e.input2Path];
      e.diff3 ? t.push("--diff3") : t.push("--no-diff3");
      try {
        return (await this.exec(yr.homedir(), t)).stdout;
      } catch (i) {
        if (typeof i.stdout == "string") return i.stdout;
        throw i;
      }
    }
    async addSafeDirectory(e) {
      await this.exec(yr.homedir(), ["config", "--global", "--add", "safe.directory", e]);
    }
  },
  Di = class n {
    static {
      this._lineSeparator = /\r?\n/;
    }
    static {
      this._propertyRegex = /^\s*(\w+)\s*=\s*"?([^"]+)"?$/;
    }
    static {
      this._sectionRegex = /^\s*\[\s*([^\]]+?)\s*(\"[^"]+\")*\]\s*(?:[#;].*)?$/;
    }
    static parse(e) {
      let t = {
          sections: []
        },
        i = {
          name: "DEFAULT",
          properties: {}
        },
        r = o => {
          o && t.sections.push(o);
        };
      for (let o of e.split(n._lineSeparator)) {
        let s = o.match(n._sectionRegex);
        if (s?.length === 3) {
          r(i), i = {
            name: s[1],
            subSectionName: s[2]?.replaceAll('"', ""),
            properties: {}
          };
          continue;
        }
        let a = o.match(n._propertyRegex);
        a?.length === 3 && !Object.keys(i.properties).includes(a[1]) && (i.properties[a[1]] = a[2]);
      }
      return r(i), t.sections;
    }
  },
  Xo = class {
    constructor() {
      this.lastRaw = "";
      this.result = [];
    }
    get status() {
      return this.result;
    }
    update(e) {
      let t = 0,
        i;
      for (e = this.lastRaw + e; (i = this.parseEntry(e, t)) !== void 0;) t = i;
      this.lastRaw = e.substr(t);
    }
    parseEntry(e, t) {
      if (t + 4 >= e.length) return;
      let i,
        r = {
          x: e.charAt(t++),
          y: e.charAt(t++),
          rename: void 0,
          path: ""
        };
      if (t++, r.x === "R" || r.y === "R" || r.x === "C") {
        if (i = e.indexOf("\0", t), i === -1) return;
        r.rename = e.substring(t, i), t = i + 1;
      }
      if (i = e.indexOf("\0", t), i !== -1) return r.path = e.substring(t, i), r.path[r.path.length - 1] !== "/" && this.result.push(r), i + 1;
    }
  };
function Nu(n) {
  let e = [];
  for (let t of Di.parse(n).filter(i => i.name === "submodule")) t.subSectionName && t.properties.path && t.properties.url && e.push({
    name: t.subSectionName,
    path: t.properties.path,
    url: t.properties.url
  });
  return e;
}
function Fu(n) {
  let e = [];
  for (let t of Di.parse(n).filter(i => i.name === "remote")) t.subSectionName && e.push({
    name: t.subSectionName,
    fetchUrl: t.properties.url,
    pushUrl: t.properties.pushurl ?? t.properties.url,
    isReadOnly: !1
  });
  return e;
}
function Uu(n) {
  let e = [];
  for (let t of n.split(/\r?\n/)) {
    let i = /^([^\t]+)\t(.*?)(?: \((fetch|push)\))?$/.exec(t);
    if (!i) continue;
    let [, r, o, s] = i,
      a = e.find(l => l.name === r);
    a || (a = {
      name: r,
      isReadOnly: !1
    }, e.push(a)), s === "fetch" ? a.fetchUrl ??= o : (s === "push" || (a.fetchUrl ??= o), a.pushUrl ??= o);
  }
  return e;
}
function $u(n) {
  return Di.parse(n).some(e => {
    let t = e.name.toLowerCase();
    return t === "include" || t === "includeif";
  });
}
var Wu = /([0-9a-f]{40})\n(.*)\n(.*)\n(.*)\n(.*)\n(.*)\n(.*)(?:\n([^]*?))?(?:\x00)(?:\n((?:.*)files? changed(?:.*))$)?/gm;
function zo(n) {
  let e = [],
    t,
    i,
    r,
    o,
    s,
    a,
    l,
    u,
    d,
    h;
  do {
    if (h = Wu.exec(n), h === null) break;
    [, t, i, r, o, s, a, l, u, d] = h, u[u.length - 1] === `
` && (u = u.substr(0, u.length - 1)), e.push({
      hash: ` ${t}`.substr(1),
      message: ` ${u}`.substr(1),
      parents: a ? a.split(" ") : [],
      authorDate: new Date(Number(o) * 1e3),
      authorName: ` ${i}`.substr(1),
      authorEmail: ` ${r}`.substr(1),
      commitDate: new Date(Number(s) * 1e3),
      refNames: l.split(",").map(p => p.trim()),
      shortStat: d ? Na(d) : void 0
    });
  } while (!0);
  return e;
}
var Ku = /(\d+) files? changed(?:, (\d+) insertions?\(\+\))?(?:, (\d+) deletions?\(-\))?/;
function Na(n) {
  let e = n.trim().match(Ku);
  if (!e) return {
    files: 0,
    insertions: 0,
    deletions: 0
  };
  let [, t, i = void 0, r = void 0] = e;
  return {
    files: parseInt(t),
    insertions: parseInt(i ?? "0"),
    deletions: parseInt(r ?? "0")
  };
}
function ju(n) {
  if (!n) return;
  let e = new AbortController();
  if (n.isCancellationRequested) return e.abort(), {
    signal: e.signal,
    dispose: () => {}
  };
  let t = n.onCancellationRequested(() => e.abort());
  return {
    signal: e.signal,
    dispose: () => t.dispose()
  };
}
function Ju(n) {
  return n.split(`
`).filter(e => !!e).map(e => /^(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(.*)$/.exec(e)).filter(e => !!e).map(([, e, t, i, r, o]) => ({
    mode: e,
    type: t,
    object: i,
    size: r,
    file: o
  }));
}
function Vu(n) {
  return n.split(`
`).filter(e => !!e).map(e => /^(\S+)\s+(\S+)\s+(\S+)\s+(.*)$/.exec(e)).filter(e => !!e).map(([, e, t, i, r]) => ({
    mode: e,
    object: t,
    stage: i,
    file: r
  }));
}
var zu = /([0-9a-f]{40})\n(.*)\nstash@{(\d+)}\n(WIP\s)*on([^:]+):(.*)(?:\x00)/gmi;
function qu(n) {
  let e = [],
    t,
    i,
    r,
    o,
    s,
    a,
    l;
  do {
    if (t = zu.exec(n), t === null) break;
    [, i, r, o, s, a, l] = t, e.push({
      hash: i,
      parents: r.split(" "),
      index: parseInt(o),
      branchName: a.trim(),
      description: s ? `WIP (${l.trim()})` : l.trim()
    });
  } while (!0);
  return e;
}
function qo(n, e) {
  let t = 0,
    i = [],
    r = e.trim().split("\0").filter(o => o);
  e: for (; t < r.length - 1;) {
    let o = r[t++],
      s = r[t++];
    if (!o || !s) break;
    let a = Re.Uri.file(J.isAbsolute(s) ? s : J.join(n, s)),
      l = a,
      u = a,
      d = m.UNTRACKED;
    switch (o[0]) {
      case "A":
        d = m.INDEX_ADDED;
        break;
      case "M":
        d = m.MODIFIED;
        break;
      case "D":
        d = m.DELETED;
        break;
      case "R":
        {
          if (t >= r.length) break;
          let h = r[t++];
          if (!h) break;
          d = m.INDEX_RENAMED, l = u = Re.Uri.file(J.isAbsolute(h) ? h : J.join(n, h));
          break;
        }
      default:
        break e;
    }
    i.push({
      status: d,
      uri: l,
      originalUri: a,
      renameUri: u
    });
  }
  return i;
}
function Qu(n) {
  let e = /\r?\n/,
    t = /^([0-9a-f]{40})/gm,
    i = new Map(),
    r,
    o,
    s,
    a,
    l,
    u,
    d;
  for (let h of n.split(e)) {
    let p = h.match(t);
    if (!r && p) {
      let f = h.split(" ");
      r = p[0], u = Number(f[2]), d = Number(f[2]) + Number(f[3]) - 1;
    }
    if (r && h.startsWith("author ") && (o = h.substring(7)), r && h.startsWith("author-mail ") && (s = h.substring(13, h.length - 1)), r && h.startsWith("author-time ") && (a = Number(h.substring(12)) * 1e3), r && h.startsWith("summary ") && (l = h.substring(8)), r && u && d && h.startsWith("filename ")) {
      let f = i.get(r);
      f ? (f.ranges.push({
        startLineNumber: u,
        endLineNumber: d
      }), i.set(r, f)) : i.set(r, {
        hash: r,
        authorName: o,
        authorEmail: s,
        authorDate: a,
        subject: l,
        ranges: [{
          startLineNumber: u,
          endLineNumber: d
        }]
      }), r = o = s = a = l = u = d = void 0;
    }
  }
  return Array.from(i.values());
}
var Zo = "%(refname)%00%(objectname)%00%(*objectname)",
  Pa = `${Zo}%00%(parent)%00%(*parent)%00%(authorname)%00%(*authorname)%00%(committerdate:unix)%00%(*committerdate:unix)%00%(subject)%00%(*subject)`;
function Qo(n) {
  let e = /^(refs\/[^\0]+)\0([0-9a-f]{40})\0([0-9a-f]{40})?(?:\0(.*))?$/gm,
    t = /^refs\/heads\/([^ ]+)$/,
    i = /^refs\/remotes\/([^/]+)\/([^ ]+)$/,
    r = /^refs\/tags\/([^ ]+)$/,
    o = /\[(?:ahead ([0-9]+))?[,\s]*(?:behind ([0-9]+))?]|\[gone]/,
    s,
    a,
    l,
    u,
    d,
    h,
    p,
    f,
    y,
    C,
    S,
    k,
    G,
    I = [],
    x,
    M;
  do {
    if (x = e.exec(n), x === null) break;
    [, s, a, l, u] = x, [d, h, y, C, S, k, p, f, G] = u?.split("\0") ?? [];
    let H = h || d,
      W = f || p,
      _ = C || y,
      $ = k || S,
      q = H && W && _ && $ ? {
        hash: a,
        message: W,
        parents: H.split(" "),
        authorName: _,
        commitDate: $ ? new Date(Number($) * 1e3) : void 0
      } : void 0;
    if (M = t.exec(s)) {
      let [, E, oe] = o.exec(G) ?? [],
        ne = G ? E ? Number(E) : 0 : void 0,
        Ze = G ? oe ? Number(oe) : 0 : void 0;
      I.push({
        name: M[1],
        commit: a,
        commitDetails: q,
        ahead: ne,
        behind: Ze,
        type: L.Head
      });
    } else if (M = i.exec(s)) {
      let E = `${M[1]}/${M[2]}`;
      I.push({
        name: E,
        remote: M[1],
        commit: a,
        commitDetails: q,
        type: L.RemoteHead
      });
    } else (M = r.exec(s)) && I.push({
      name: M[1],
      commit: l ?? a,
      commitDetails: q,
      type: L.Tag
    });
  } while (!0);
  return I;
}