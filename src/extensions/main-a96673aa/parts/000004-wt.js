function wt(n) {
  return (e, t, i) => {
    let r = n(o => (r.dispose(), e.call(t, o)), null, i);
    return r;
  };
}
function na(n, e) {
  return (t, i, r) => {
    let o;
    return n(s => {
      clearTimeout(o), o = setTimeout(() => t.call(i, s), e);
    }, null, r);
  };
}
function qe(n) {
  return new Promise(e => wt(n)(e));
}
function Lo(n, ...e) {
  for (let t of e) Object.keys(t).forEach(i => n[i] = t[i]);
  return n;
}
function sa(n, e) {
  return n.reduce((t, i) => {
    let r = e(i);
    return t[r] = [...(t[r] || []), i], t;
  }, Object.create(null));
}
async function Go(n, e) {
  let t = async () => {
    try {
      await gi.promises.mkdir(n, e);
    } catch (i) {
      if (i.code === "EEXIST") {
        if ((await gi.promises.stat(n)).isDirectory()) return;
        throw new Error(`'${n}' exists and is not a directory.`);
      }
      throw i;
    }
  };
  if (n === (0, dt.dirname)(n)) return !0;
  try {
    await t();
  } catch (i) {
    if (i.code !== "ENOENT") throw i;
    await Go((0, dt.dirname)(n), e), await t();
  }
  return !0;
}
function aa(n, e) {
  let t;
  return n.some(i => e(i) ? (t = i, !0) : !1), t;
}
async function la(n, e) {
  return new Promise((t, i) => {
    let r = (0, gi.createReadStream)(n, {
        encoding: "utf8"
      }),
      o = (0, oa.default)(r);
    o.on("data", s => {
      e.test(s) && (r.close(), t(!0));
    }), o.on("error", i), o.on("end", () => t(!1));
  });
}
function ca(n, e) {
  return new Promise((t, i) => {
    let r = !1,
      o = Buffer.allocUnsafe(e),
      s = 0;
    n.on("data", a => {
      let l = Math.min(e - s, a.length);
      a.copy(o, s, 0, l), s += l, s === e && n.destroy();
    }), n.on("error", a => {
      r || (r = !0, i(a));
    }), n.on("close", () => {
      r || (r = !0, t(o.slice(0, s)));
    });
  });
}
function ua(n) {
  if (n.length < 2) return null;
  let e = n.readUInt8(0),
    t = n.readUInt8(1);
  if (e === 254 && t === 255) return "utf16be";
  if (e === 255 && t === 254) return "utf16le";
  if (n.length < 3) return null;
  let i = n.readUInt8(2);
  return e === 239 && t === 187 && i === 191 ? "utf8" : null;
}
function ht(n, e = 20, t = !0) {
  return n.length <= e ? n : `${n.substring(0, e)}${t ? "\u2026" : ""}`;
}
function lr(n) {
  return Ct || _o ? n.toLowerCase() : n;
}
function me(n, e) {
  return n === e ? !0 : (n.charAt(n.length - 1) !== dt.sep && (n += dt.sep), lr(e).startsWith(lr(n)));
}
function z(n, e) {
  return lr(n) === lr(e);
}
function Ot(n, e) {
  return n.charAt(n.length - 1) !== dt.sep && (n += dt.sep), me(n, e) && n.length < e.length ? e.substring(n.length) : (0, dt.relative)(n, e);
}
function* qt(n, e) {
  let t = [],
    i = 0;
  for (let r of n) {
    let o = i + r.length;
    o > e && t.length > 0 && (yield t, t = [], o = r.length), t.push(r), i = o;
  }
  t.length > 0 && (yield t);
}
function Ho(n) {
  return !eu(n);
}
function eu(n) {
  return tu(n) || n === null;
}
function tu(n) {
  return typeof n > "u";
}
var Pt = class {
    constructor(e) {
      this.maxDegreeOfParalellism = e, this.outstandingPromises = [], this.runningPromises = 0;
    }
    queue(e) {
      return new Promise((t, i) => {
        this.outstandingPromises.push({
          factory: e,
          c: t,
          e: i
        }), this.consume();
      });
    }
    consume() {
      for (; this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism;) {
        let e = this.outstandingPromises.shift();
        this.runningPromises++;
        let t = e.factory();
        t.then(e.c, e.e), t.then(() => this.consumed(), () => this.consumed());
      }
    }
    consumed() {
      this.runningPromises--, this.outstandingPromises.length > 0 && this.consume();
    }
  },
  cr = class {
    constructor() {
      this._onDidComplete = new U.EventEmitter();
    }
    get promise() {
      return this._promise ? this._promise : qe(this._onDidComplete.event).then(e => {
        if (e.success) return e.value;
        throw e.err;
      });
    }
    resolve(e) {
      this._promise || (this._promise = Promise.resolve(e), this._onDidComplete.fire({
        success: !0,
        value: e
      }));
    }
    reject(e) {
      this._promise || (this._promise = Promise.reject(e), this._onDidComplete.fire({
        success: !1,
        err: e
      }));
    }
  },
  yi;
(i => {
  function n(r, o) {
    return typeof r == "string" && (r = t(r)), typeof o == "string" && (o = t(o)), r.major > o.major ? 1 : r.major < o.major ? -1 : r.minor > o.minor ? 1 : r.minor < o.minor ? -1 : r.patch > o.patch ? 1 : r.patch < o.patch ? -1 : r.pre === void 0 && o.pre !== void 0 ? 1 : r.pre !== void 0 && o.pre === void 0 ? -1 : r.pre !== void 0 && o.pre !== void 0 ? r.pre.localeCompare(o.pre) : 0;
  }
  i.compare = n;
  function e(r, o, s, a) {
    return {
      major: typeof r == "string" ? parseInt(r, 10) : r,
      minor: typeof o == "string" ? parseInt(o, 10) : o,
      patch: s == null ? 0 : typeof s == "string" ? parseInt(s, 10) : s,
      pre: a
    };
  }
  i.from = e;
  function t(r) {
    let [o, s] = r.split("-"),
      [a, l, u] = o.split(".");
    return e(a, l, u, s);
  }
  i.fromString = t;
})(yi ||= {});
function da(n, e) {
  if (n.length === 0) return {
    added: e,
    modified: [],
    removed: []
  };
  let t = [],
    i = [],
    r = [],
    o = 0,
    s = 0;
  for (;;) {
    if (o === n.length) {
      t.push(...e.slice(s));
      break;
    }
    if (s === e.length) {
      r.push(...n.slice(o));
      break;
    }
    let a = n[o],
      l = e[s],
      u = a.id.localeCompare(l.id);
    u === 0 ? (a.revision !== l.revision && i.push(l), o += 1, s += 1) : u < 0 ? (r.push(a), o += 1) : u > 0 && (t.push(l), s += 1);
  }
  return {
    added: t,
    modified: i,
    removed: r
  };
}
var Io = 60,
  Bo = Io * 60,
  fi = Bo * 24,
  ta = fi * 7,
  ia = fi * 30,
  ra = fi * 365;
function Mt(n, e, t, i) {
  typeof n != "number" && (n = n.getTime());
  let r = Math.round((new Date().getTime() - n) / 1e3);
  if (r < -30) return U.l10n.t("in {0}", Mt(new Date().getTime() + r * 1e3, !1));
  if (!i && r < 30) return U.l10n.t("now");
  let o;
  return r < Io ? (o = r, e ? o === 1 ? t ? U.l10n.t("{0} second ago", o) : U.l10n.t("{0} sec ago", o) : t ? U.l10n.t("{0} seconds ago", o) : U.l10n.t("{0} secs ago", o) : o === 1 ? t ? U.l10n.t("{0} second", o) : U.l10n.t("{0} sec", o) : t ? U.l10n.t("{0} seconds", o) : U.l10n.t("{0} secs", o)) : r < Bo ? (o = Math.floor(r / Io), e ? o === 1 ? t ? U.l10n.t("{0} minute ago", o) : U.l10n.t("{0} min ago", o) : t ? U.l10n.t("{0} minutes ago", o) : U.l10n.t("{0} mins ago", o) : o === 1 ? t ? U.l10n.t("{0} minute", o) : U.l10n.t("{0} min", o) : t ? U.l10n.t("{0} minutes", o) : U.l10n.t("{0} mins", o)) : r < fi ? (o = Math.floor(r / Bo), e ? o === 1 ? t ? U.l10n.t("{0} hour ago", o) : U.l10n.t("{0} hr ago", o) : t ? U.l10n.t("{0} hours ago", o) : U.l10n.t("{0} hrs ago", o) : o === 1 ? t ? U.l10n.t("{0} hour", o) : U.l10n.t("{0} hr", o) : t ? U.l10n.t("{0} hours", o) : U.l10n.t("{0} hrs", o)) : r < ta ? (o = Math.floor(r / fi), e ? o === 1 ? U.l10n.t("{0} day ago", o) : U.l10n.t("{0} days ago", o) : o === 1 ? U.l10n.t("{0} day", o) : U.l10n.t("{0} days", o)) : r < ia ? (o = Math.floor(r / ta), e ? o === 1 ? t ? U.l10n.t("{0} week ago", o) : U.l10n.t("{0} wk ago", o) : t ? U.l10n.t("{0} weeks ago", o) : U.l10n.t("{0} wks ago", o) : o === 1 ? t ? U.l10n.t("{0} week", o) : U.l10n.t("{0} wk", o) : t ? U.l10n.t("{0} weeks", o) : U.l10n.t("{0} wks", o)) : r < ra ? (o = Math.floor(r / ia), e ? o === 1 ? t ? U.l10n.t("{0} month ago", o) : U.l10n.t("{0} mo ago", o) : t ? U.l10n.t("{0} months ago", o) : U.l10n.t("{0} mos ago", o) : o === 1 ? t ? U.l10n.t("{0} month", o) : U.l10n.t("{0} mo", o) : t ? U.l10n.t("{0} months", o) : U.l10n.t("{0} mos", o)) : (o = Math.floor(r / ra), e ? o === 1 ? t ? U.l10n.t("{0} year ago", o) : U.l10n.t("{0} yr ago", o) : t ? U.l10n.t("{0} years ago", o) : U.l10n.t("{0} yrs ago", o) : o === 1 ? t ? U.l10n.t("{0} year", o) : U.l10n.t("{0} yr", o) : t ? U.l10n.t("{0} years", o) : U.l10n.t("{0} yrs", o));
}
function kt(n, e) {
  let i = U.workspace.getConfiguration("git", n).get("commitShortHashLength", 7);
  return e.substring(0, i);
}
function No(n) {
  return n === "error" ? U.DiagnosticSeverity.Error : n === "warning" ? U.DiagnosticSeverity.Warning : n === "information" ? U.DiagnosticSeverity.Information : U.DiagnosticSeverity.Hint;
}
var Re = require("vscode");
var rt = Object.freeze({
    Force: 0,
    ForceWithLease: 1,
    ForceWithLeaseIfIncludes: 2
  }),
  L = Object.freeze({
    Head: 0,
    RemoteHead: 1,
    Tag: 2
  }),
  m = Object.freeze({
    INDEX_MODIFIED: 0,
    INDEX_ADDED: 1,
    INDEX_DELETED: 2,
    INDEX_RENAMED: 3,
    INDEX_COPIED: 4,
    MODIFIED: 5,
    DELETED: 6,
    UNTRACKED: 7,
    IGNORED: 8,
    INTENT_TO_ADD: 9,
    INTENT_TO_RENAME: 10,
    ADDED_BY_US: 11,
    ADDED_BY_THEM: 12,
    DELETED_BY_US: 13,
    DELETED_BY_THEM: 14,
    BOTH_ADDED: 15,
    BOTH_DELETED: 16,
    BOTH_MODIFIED: 17,
    TYPE_CHANGED: 18
  }),
  T = Object.freeze({
    BadConfigFile: "BadConfigFile",
    AuthenticationFailed: "AuthenticationFailed",
    NoUserNameConfigured: "NoUserNameConfigured",
    NoUserEmailConfigured: "NoUserEmailConfigured",
    NoRemoteRepositorySpecified: "NoRemoteRepositorySpecified",
    NotAGitRepository: "NotAGitRepository",
    NotAtRepositoryRoot: "NotAtRepositoryRoot",
    Conflict: "Conflict",
    StashConflict: "StashConflict",
    UnmergedChanges: "UnmergedChanges",
    PushRejected: "PushRejected",
    PushRejectedFileTooLarge: "PushRejectedFileTooLarge",
    ForcePushWithLeaseRejected: "ForcePushWithLeaseRejected",
    ForcePushWithLeaseIfIncludesRejected: "ForcePushWithLeaseIfIncludesRejected",
    RemoteConnectionError: "RemoteConnectionError",
    DirtyWorkTree: "DirtyWorkTree",
    CantOpenResource: "CantOpenResource",
    GitNotFound: "GitNotFound",
    CantCreatePipe: "CantCreatePipe",
    PermissionDenied: "PermissionDenied",
    CantAccessRemote: "CantAccessRemote",
    RepositoryNotFound: "RepositoryNotFound",
    RepositoryIsLocked: "RepositoryIsLocked",
    BranchNotFullyMerged: "BranchNotFullyMerged",
    NoRemoteReference: "NoRemoteReference",
    InvalidBranchName: "InvalidBranchName",
    BranchAlreadyExists: "BranchAlreadyExists",
    NoLocalChanges: "NoLocalChanges",
    NoStashFound: "NoStashFound",
    LocalChangesOverwritten: "LocalChangesOverwritten",
    NoUpstreamBranch: "NoUpstreamBranch",
    IsInSubmodule: "IsInSubmodule",
    IsBeyondSymbolicLink: "IsBeyondSymbolicLink",
    WrongCase: "WrongCase",
    CantLockRef: "CantLockRef",
    CantRebaseMultipleBranches: "CantRebaseMultipleBranches",
    PatchDoesNotApply: "PatchDoesNotApply",
    NoPathFound: "NoPathFound",
    UnknownPath: "UnknownPath",
    EmptyCommitMessage: "EmptyCommitMessage",
    BranchFastForwardRejected: "BranchFastForwardRejected",
    BranchNotYetBorn: "BranchNotYetBorn",
    TagConflict: "TagConflict",
    CherryPickEmpty: "CherryPickEmpty",
    CherryPickConflict: "CherryPickConflict",
    WorktreeContainsChanges: "WorktreeContainsChanges",
    WorktreeAlreadyExists: "WorktreeAlreadyExists",
    WorktreeBranchAlreadyUsed: "WorktreeBranchAlreadyUsed"
  });
var Ba = ie(Ao()),
  _a = require("string_decoder");
var iu = /https?:\/\/\S+/gi,
  ru = /[)"'<>,.;:\]}]$/;
function ou(n) {
  let e = n.length;
  for (; e > 0 && ru.test(n.slice(e - 1, e));) e -= 1;
  return {
    url: n.slice(0, e),
    wrappers: n.slice(e)
  };
}
function nu(n) {
  let {
      url: e,
      wrappers: t
    } = ou(n),
    i = e.search(/[?#]/),
    r = i === -1 ? e : e.slice(0, i),
    o = r.indexOf("//") + 2,
    s = r.slice(o).search(/[/?#]/),
    a = s === -1 ? r.length : o + s,
    l = r.lastIndexOf("@", a - 1);
  return l < o ? r + t : r.slice(0, o) + r.slice(l + 1) + t;
}
function Oe(n) {
  return n.replace(iu, nu);
}
function mt(n) {
  return `git ${n.map(Oe).join(" ")}`;
}
function Fo(n) {
  let e = "git";
  return n.gitArgs !== void 0 ? e = mt(n.gitArgs) : n.gitCommand !== void 0 && (e = `git ${Oe(n.gitCommand)}`), `> ${e}
${Oe(n.stderr ?? "")}`;
}
var We = {
  BadConfigFile: "BadConfigFile",
  AuthenticationFailed: "AuthenticationFailed",
  NoUserNameConfigured: "NoUserNameConfigured",
  NoUserEmailConfigured: "NoUserEmailConfigured",
  NoRemoteRepositorySpecified: "NoRemoteRepositorySpecified",
  NotAGitRepository: "NotAGitRepository",
  NotAtRepositoryRoot: "NotAtRepositoryRoot",
  Conflict: "Conflict",
  StashConflict: "StashConflict",
  UnmergedChanges: "UnmergedChanges",
  PushRejected: "PushRejected",
  ForcePushWithLeaseRejected: "ForcePushWithLeaseRejected",
  ForcePushWithLeaseIfIncludesRejected: "ForcePushWithLeaseIfIncludesRejected",
  RemoteConnectionError: "RemoteConnectionError",
  DirtyWorkTree: "DirtyWorkTree",
  CantOpenResource: "CantOpenResource",
  GitNotFound: "GitNotFound",
  CantCreatePipe: "CantCreatePipe",
  PermissionDenied: "PermissionDenied",
  CantAccessRemote: "CantAccessRemote",
  RepositoryNotFound: "RepositoryNotFound",
  RepositoryIsLocked: "RepositoryIsLocked",
  BranchNotFullyMerged: "BranchNotFullyMerged",
  NoRemoteReference: "NoRemoteReference",
  InvalidBranchName: "InvalidBranchName",
  BranchAlreadyExists: "BranchAlreadyExists",
  NoLocalChanges: "NoLocalChanges",
  NoStashFound: "NoStashFound",
  LocalChangesOverwritten: "LocalChangesOverwritten",
  NoUpstreamBranch: "NoUpstreamBranch",
  IsInSubmodule: "IsInSubmodule",
  WrongCase: "WrongCase",
  CantLockRef: "CantLockRef",
  CantRebaseMultipleBranches: "CantRebaseMultipleBranches",
  PatchDoesNotApply: "PatchDoesNotApply",
  NoPathFound: "NoPathFound",
  UnknownPath: "UnknownPath",
  EmptyCommitMessage: "EmptyCommitMessage",
  BranchFastForwardRejected: "BranchFastForwardRejected",
  BranchNotYetBorn: "BranchNotYetBorn",
  TagConflict: "TagConflict",
  CherryPickEmpty: "CherryPickEmpty",
  CherryPickConflict: "CherryPickConflict",
  WorktreeContainsChanges: "WorktreeContainsChanges",
  WorktreeAlreadyExists: "WorktreeAlreadyExists",
  WorktreeBranchAlreadyUsed: "WorktreeBranchAlreadyUsed"
};
var Qt = class extends Error {
  constructor(e) {
    super(e.error?.message || e.message || "Git error"), this.error = e.error, this.stdout = e.stdout, this.stderr = e.stderr, this.exitCode = e.exitCode, this.gitErrorCode = e.gitErrorCode, this.gitCommand = e.gitCommand, this.gitArgs = e.gitArgs;
  }
  toString() {
    let e = this.message + " " + JSON.stringify({
      exitCode: this.exitCode,
      gitErrorCode: this.gitErrorCode,
      gitCommand: this.gitCommand,
      stdout: this.stdout,
      stderr: this.stderr
    }, null, 2);
    return this.error && (e += this.error.stack), Oe(e);
  }
};
function ha(n) {
  if (/Another git process seems to be running in this repository|If no other git process is currently running/.test(n)) return We.RepositoryIsLocked;
  if (/Authentication failed/i.test(n)) return We.AuthenticationFailed;
  if (/Not a git repository/i.test(n)) return We.NotAGitRepository;
  if (/bad config file/.test(n)) return We.BadConfigFile;
  if (/cannot make pipe for command substitution|cannot create standard input pipe/.test(n)) return We.CantCreatePipe;
  if (/Repository not found/.test(n)) return We.RepositoryNotFound;
  if (/unable to access/.test(n)) return We.CantAccessRemote;
  if (/branch '.+' is not fully merged/.test(n)) return We.BranchNotFullyMerged;
  if (/Couldn't find remote ref/.test(n)) return We.NoRemoteReference;
  if (/A branch named '.+' already exists/.test(n)) return We.BranchAlreadyExists;
  if (/'.+' is not a valid branch name/.test(n)) return We.InvalidBranchName;
  if (/Please,? commit your changes or stash them/.test(n)) return We.DirtyWorkTree;
  if (/contains modified or untracked files|use --force to delete it/.test(n)) return We.WorktreeContainsChanges;
  if (/fatal: '[^']+' already exists/.test(n)) return We.WorktreeAlreadyExists;
  if (/is already used by worktree at/.test(n)) return We.WorktreeBranchAlreadyUsed;
}
function hr(n) {
  return e => {
    /ENOENT/.test(e.message) && (e = new Qt({
      error: e,
      message: "Failed to execute git (ENOENT)",
      gitErrorCode: We.NotAGitRepository
    })), n(e);
  };
}
var Ci = ie(require("node:child_process"), 1),
  Uo = ie(require("node:path"), 1),
  $o = ie(fo(), 1);
function ma(n) {
  return n.replace(/^([a-z]):\\/i, (e, t) => `${t.toUpperCase()}:\\`);
}
var Zh = process.platform === "win32",
  em = process.platform === "darwin";
function mr(n) {
  return {
    dispose: n
  };
}
function pa(n) {
  for (let e of n) e.dispose();
}
function ga(n) {
  return n.replace(/^git version /, "");
}
var su = -86,
  au = ["/usr/bin/git", "/opt/homebrew/bin/git"];
function lu() {
  return new Promise(n => {
    Ci.exec("which git", (e, t) => n({
      error: e,
      stdout: t.toString()
    }));
  });
}
function cu() {
  return new Promise(n => {
    Ci.exec("xcode-select -p", (e, t) => n({
      error: e,
      stdout: t.toString()
    }));
  });
}
function uu(n, e) {
  let t = e?.errno;
  if (process.platform === "darwin" && t === su) return `"${n}" cannot run on this CPU architecture (EBADARCH). It is likely an Intel-only binary and Rosetta is not installed.`;
  let i = e instanceof Error ? e.message : String(e);
  return `Executing "${n} --version" failed: ${i}`;
}
function du(n) {
  return new Promise((e, t) => {
    let i;
    try {
      i = Ci.spawn(n, ["--version"]);
    } catch (o) {
      t(new Error(uu(n, o)));
      return;
    }
    let r = [];
    i.stdout.on("data", o => r.push(o)), i.on("error", hr(t)), i.on("close", (o, s) => o !== 0 ? t(new Error(`Executing "${n} --version" failed with code ${o}, signal ${s}`)) : e({
      path: n,
      version: ga(Buffer.concat(r).toString("utf8").trim())
    }));
  });
}
function bi(n, e) {
  return e(n) ? du(n) : Promise.reject(new Error(`Path "${n}" is invalid.`));
}
async function fa(n, e) {
  if (n === "/usr/bin/git") {
    let {
      error: t
    } = await cu();
    if (t && t.code === 2) throw new Error('Executing "xcode-select -p" failed with error code 2.');
  }
  return bi(n, e);
}
async function hu(n, e) {
  let {
    error: t,
    stdout: i
  } = await lu();
  if (t) throw new Error(`Executing "which git" failed: ${t.message}`);
  let r = i.trim();
  try {
    return await fa(r, n);
  } catch (o) {
    e?.warn(`Unable to use git from the PATH: "${r}". Error: ${o.message}. Trying well-known native git installs.`);
    for (let s of au) if (s !== r) try {
      let a = await fa(s, n);
      return e?.info(`Using git from "${a.path}" instead of "${r}".`), a;
    } catch (a) {
      e?.info(`Unable to use git from "${s}". Error: ${a.message}`);
    }
    throw o;
  }
}
function pr(n, e) {
  return n ? bi(Uo.join(n, "Git", "cmd", "git.exe"), e) : Promise.reject("Not found");
}
async function mu(n) {
  let e = await (0, $o.default)("git.exe");
  return bi(e, n);
}
async function pu(n) {
  return pr(process.env.ProgramW6432, n).then(void 0, () => pr(process.env["ProgramFiles(x86)"], n)).then(void 0, () => pr(process.env.ProgramFiles, n)).then(void 0, () => pr(Uo.join(process.env.LocalAppData, "Programs"), n)).then(void 0, () => mu(n));
}
async function Wo(n, e, t) {
  for (let r of n) try {
    return await bi(r, e);
  } catch (o) {
    t?.info(`Unable to find git on the PATH: "${r}". Error: ${o.message}`);
  }
  let i;
  try {
    switch (process.platform) {
      case "darwin":
        return await hu(e, t);
      case "win32":
        return await pu(e);
      default:
        return await bi(await (0, $o.default)("git"), e);
    }
  } catch (r) {
    i = r?.message ?? String(r), t?.warn(`Unable to find git. Error: ${i}`);
  }
  throw new Error(i ? `Git installation not found. ${i}` : "Git installation not found.");
}
var gr = require("node:child_process"),
  ba = require("node:util");
var Ko = require("node:os"),
  gu = [["safe.bareRepository", "explicit"]],
  ya = [["core.fsmonitor", "false"], ["core.hooksPath", Ko.devNull], ["core.attributesFile", Ko.devNull]];
function fu(n) {
  let e = n === "allow-hooks" ? ya.filter(([t]) => t !== "core.hooksPath") : ya;
  return [...gu, ...e];
}
function yu(n) {
  let e = n.GIT_CONFIG_COUNT;
  if (e === void 0 || e === "") return 0;
  let t = Number.parseInt(String(e), 10);
  return !Number.isFinite(t) || t < 0 ? 0 : t;
}
function bu(n, e) {
  let t = yu(n),
    i = {
      ...n
    },
    r = new Set();
  for (let s = 0; s < t; s++) {
    let a = i[`GIT_CONFIG_KEY_${s}`];
    for (let [l, u] of e) a === l && (i[`GIT_CONFIG_VALUE_${s}`] = u, r.add(l));
  }
  let o = t;
  for (let [s, a] of e) r.has(s) || (i[`GIT_CONFIG_KEY_${o}`] = s, i[`GIT_CONFIG_VALUE_${o}`] = a, o++);
  return o !== t && (i.GIT_CONFIG_COUNT = String(o)), i;
}
function wi(n) {
  let e = {
    ...process.env,
    ...n.spawnerEnv,
    LC_ALL: "en_US.UTF-8",
    LANG: "en_US.UTF-8",
    GIT_PAGER: "cat",
    ...n.optionsEnv
  };
  return n.command !== void 0 ? e.VSCODE_GIT_COMMAND = n.command : delete e.VSCODE_GIT_COMMAND, bu(e, fu(n.repoConfigExecution ?? "block"));
}
var sm = (0, ba.promisify)(gr.execFile),
  Cu = new Set(["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--super-prefix", "--config-env", "--attr-source"]),
  wu = new Set(["diff", "show", "blame", "log", "whatchanged"]);
function Ca(n) {
  for (let e = 0; e < n.length; e++) {
    let t = n[e];
    if (Cu.has(t)) {
      e++;
      continue;
    }
    if (!t.startsWith("-")) return e;
  }
  return -1;
}
function jo(n) {
  let e = Ca(n);
  return e === -1 ? void 0 : n[e];
}
function Yt(n) {
  let e = Ca(n);
  if (e === -1 || !wu.has(n[e])) return n.slice();
  let t = [...n.slice(0, e + 1), "--no-ext-diff", "--no-textconv"];
  for (let i = e + 1; i < n.length; i++) {
    let r = n[i];
    r !== "--ext-diff" && r !== "--no-ext-diff" && r !== "--textconv" && r !== "--no-textconv" && t.push(r);
  }
  return t;
}
var wa = ie(require("node:child_process"), 1),
  va = require("node:events"),
  Ra = require("node:url");
var Tt = class extends Error {
  constructor() {
    super("Operation cancelled"), this.name = "CancelledError";
  }
};
async function vu(n, e) {
  if (!n.stdout || !n.stderr) throw new Qt({
    message: "Failed to get stdout or stderr from git process."
  });
  if (e?.aborted) throw new Tt();
  let t = [],
    i = (s, a, l) => {
      s.once(a, l), t.push(mr(() => s.removeListener(a, l)));
    },
    r = (s, a, l) => {
      s.on(a, l), t.push(mr(() => s.removeListener(a, l)));
    },
    o = Promise.all([new Promise((s, a) => {
      i(n, "error", hr(a)), i(n, "exit", s);
    }), new Promise(s => {
      let a = [];
      r(n.stdout, "data", l => a.push(l)), i(n.stdout, "close", () => s(Buffer.concat(a)));
    }), new Promise(s => {
      let a = [];
      r(n.stderr, "data", l => a.push(l)), i(n.stderr, "close", () => s(Buffer.concat(a).toString("utf8")));
    })]);
  if (e) {
    let s = new Promise((a, l) => {
      let u = () => {
        try {
          n.kill();
        } catch {}
        l(new Tt());
      };
      e.aborted ? u() : (e.addEventListener("abort", u, {
        once: !0
      }), t.push(mr(() => e.removeEventListener("abort", u))));
    });
    o = Promise.race([o, s]);
  }
  try {
    let [s, a, l] = await o;
    return {
      exitCode: s,
      stdout: a,
      stderr: l
    };
  } finally {
    pa(t);
  }
}
var Xt = class {
  get onOutput() {
    return this._onOutput;
  }
  constructor(e) {
    this._onOutput = new va.EventEmitter(), this.path = e.gitPath, this.env = e.env || {}, this.repoConfigExecution = e.repoConfigExecution ?? "block", e.onLog && this._onOutput.on("log", e.onLog);
  }
  async exec(e, t, i = {}) {
    let r = {
      cwd: e,
      ...i
    };
    return await this._exec(t, r);
  }
  async exec2(e, t = {}) {
    return await this._exec(e, t);
  }
  stream(e, t, i = {}) {
    let r = {
        cwd: e,
        ...i
      },
      o = this.spawn(t, r);
    if (i.log !== !1) {
      let s = Date.now();
      o.on("exit", () => {
        this.log(`> ${mt(t)} [${Date.now() - s}ms]${o.killed ? " (cancelled)" : ""}${this.policyLogSuffix()}
`);
      });
    }
    return o;
  }
  policyLogSuffix() {
    return this.repoConfigExecution === "allow-hooks" ? " (hooks)" : "";
  }
  async _exec(e, t = {}) {
    let i = this.spawn(e, t);
    t.onSpawn?.(i), t.input && i.stdin.end(t.input, "utf8");
    let r = Date.now(),
      o;
    try {
      o = await vu(i, t.signal);
    } catch (a) {
      throw a instanceof Tt && this.log(`> ${mt(e)} [${Date.now() - r}ms] (cancelled)
`), a;
    }
    t.log !== !1 && (this.log(`> ${mt(e)} [${Date.now() - r}ms] ${t.caller ? `(${t.caller})` : ""}${this.policyLogSuffix()}
`), o.stderr.length > 0 && this.log(`${Oe(o.stderr)}
`));
    let s = {
      exitCode: o.exitCode,
      stdout: o.stdout.toString("utf8"),
      stderr: o.stderr
    };
    return o.exitCode ? Promise.reject(new Qt({
      message: "Failed to execute git",
      stdout: s.stdout,
      stderr: s.stderr,
      exitCode: s.exitCode,
      gitErrorCode: ha(s.stderr),
      gitCommand: jo(e) ?? e[0],
      gitArgs: e
    })) : s;
  }
  spawn(e, t = {}) {
    if (!this.path) throw new Error("git could not be found in the system.");
    let i = Yt(e),
      r = {
        ...t
      };
    !r.stdio && !t.input && (r.stdio = ["ignore", null, null]), r.env = wi({
      command: jo(i),
      spawnerEnv: this.env,
      optionsEnv: t.env,
      repoConfigExecution: this.repoConfigExecution
    });
    let o = this.getCwd(t);
    return o && (r.cwd = ma(o)), wa.spawn(this.path, i, r);
  }
  getCwd(e) {
    let t = e.cwd;
    if (typeof t > "u" || typeof t == "string") return t;
    if (t instanceof URL && t.protocol === "file:") return (0, Ra.fileURLToPath)(t);
  }
  log(e) {
    this._onOutput.emit("log", e);
  }
};
var vi = 3e4,
  Ru = "block",
  Oa = new ka.AsyncLocalStorage();
function Cr(n, e) {
  return Oa.run(n, e);
}
function Ri(n) {
  return n ?? Oa.getStore() ?? Ru;
}
function Ea(n) {
  return n === "allow-hooks" ? " (hooks)" : "";
}
var Jo;
function rn() {
  return Jo === void 0 && (Jo = Promise.resolve(Sa.cursor.getCursorExtensionsIsolationEnabled()).catch(() => !1)), Jo;
}
function Eu(n) {
  return n.replace(/^git version /, "");
}
var Du = -86,
  xu = ["/usr/bin/git", "/opt/homebrew/bin/git"];
function Pu() {
  return new Promise(n => {
    Zt.exec("which git", (e, t) => n({
      error: e,
      stdout: t.toString()
    }));
  });
}
function Su() {
  return new Promise(n => {
    Zt.exec("xcode-select -p", (e, t) => n({
      error: e,
      stdout: t.toString()
    }));
  });
}
function ku(n, e) {
  let t = e?.errno;
  if (process.platform === "darwin" && t === Du) return `"${n}" cannot run on this CPU architecture (EBADARCH). It is likely an Intel-only binary and Rosetta is not installed.`;
  let i = e instanceof Error ? e.message : String(e);
  return `Executing "${n} --version" failed: ${i}`;
}
function Tu(n) {
  return new Promise((e, t) => {
    let i;
    try {
      i = Zt.spawn(n, ["--version"]);
    } catch (o) {
      t(new Error(ku(n, o)));
      return;
    }
    let r = [];
    i.stdout.on("data", o => r.push(o)), i.on("error", wr(t)), i.on("close", (o, s) => o !== 0 ? t(new Error(`Executing "${n} --version" failed with code ${o}, signal ${s}`)) : e({
      path: n,
      version: Eu(Buffer.concat(r).toString("utf8").trim())
    }));
  });
}
function Ei(n, e) {
  return e(n) ? Tu(n) : Promise.reject(new Error(`Path "${n}" is invalid.`));
}
async function Da(n, e) {
  if (n === "/usr/bin/git") {
    let {
      error: t
    } = await Su();
    if (t && t.code === 2) throw new Error('Executing "xcode-select -p" failed with error code 2.');
  }
  return Ei(n, e);
}
async function Au(n, e) {
  let {
    error: t,
    stdout: i
  } = await Pu();
  if (t) throw new Error(`Executing "which git" failed: ${t.message}`);
  let r = i.trim();
  try {
    return await Da(r, n);
  } catch (o) {
    e.warn(`Unable to use git from the PATH: "${r}". Error: ${o.message}. Trying well-known native git installs.`);
    for (let s of xu) if (s !== r) try {
      let a = await Da(s, n);
      return e.info(`Using git from "${a.path}" instead of "${r}".`), a;
    } catch (a) {
      e.info(`Unable to use git from "${s}". Error: ${a.message}`);
    }
    throw o;
  }
}
function fr(n, e) {
  return n ? Ei(J.join(n, "Git", "cmd", "git.exe"), e) : Promise.reject("Not found");
}
async function Iu(n) {
  let e = await (0, tn.default)("git.exe");
  return Ei(e, n);
}
function Bu(n) {
  return fr(process.env.ProgramW6432, n).then(void 0, () => fr(process.env["ProgramFiles(x86)"], n)).then(void 0, () => fr(process.env.ProgramFiles, n)).then(void 0, () => fr(J.join(process.env.LocalAppData, "Programs"), n)).then(void 0, () => Iu(n));
}
async function Ma(n, e, t) {
  if (await rn()) return Wo(n, e, {
    info: o => t.info(o),
    warn: o => t.warn(o),
    error: o => t.error(o)
  });
  {
    for (let o of n) try {
      return await Ei(o, e);
    } catch (s) {
      t.info(`Unable to find git on the PATH: "${o}". Error: ${s.message}`);
    }
    let r;
    try {
      switch (process.platform) {
        case "darwin":
          return await Au(e, t);
        case "win32":
          return await Bu(e);
        default:
          return await Ei(await (0, tn.default)("git"), e);
      }
    } catch (o) {
      r = o?.message ?? String(o), t.warn(`Unable to find git. Error: ${r}`);
    }
    throw new Error(r ? `Git installation not found. ${r}` : "Git installation not found.");
  }
}
function wr(n) {
  return e => {
    /ENOENT/.test(e.message) && (e = new Me({
      error: e,
      message: "Failed to execute git (ENOENT)",
      gitErrorCode: T.NotAGitRepository
    })), n(e);
  };
}
async function xa(n, e) {
  return (await rn()) ? _u(n) : La(n, e);
}
async function _u(n) {
  if (!n.stdout || !n.stderr) throw new Me({
    message: "Failed to get stdout or stderr from git process."
  });
  let e = [],
    t = (o, s, a) => {
      o.once(s, a), e.push(_e(() => o.removeListener(s, a)));
    },
    i = (o, s, a) => {
      o.on(s, a), e.push(_e(() => o.removeListener(s, a)));
    },
    r = Promise.all([new Promise((o, s) => {
      t(n, "error", wr(s)), t(n, "exit", o);
    }), new Promise(o => {
      let s = [];
      i(n.stdout, "data", a => s.push(a)), t(n.stdout, "close", () => o(Buffer.concat(s)));
    }), new Promise(o => {
      let s = [];
      i(n.stderr, "data", a => s.push(a)), t(n.stderr, "close", () => o(Buffer.concat(s).toString("utf8")));
    })]);
  try {
    let [o, s, a] = await r;
    return {
      exitCode: o,
      stdout: s,
      stderr: a
    };
  } finally {
    j(e);
  }
}
async function La(n, e) {
  if (!n.stdout || !n.stderr) throw new Me({
    message: "Failed to get stdout or stderr from git process."
  });
  if (e && e.isCancellationRequested) throw new Re.CancellationError();
  let t = [],
    i = (s, a, l) => {
      s.once(a, l), t.push(_e(() => s.removeListener(a, l)));
    },
    r = (s, a, l) => {
      s.on(a, l), t.push(_e(() => s.removeListener(a, l)));
    },
    o = Promise.all([new Promise((s, a) => {
      i(n, "error", wr(a)), i(n, "exit", s);
    }), new Promise(s => {
      let a = [];
      r(n.stdout, "data", l => a.push(l)), i(n.stdout, "close", () => s(Buffer.concat(a)));
    }), new Promise(s => {
      let a = [];
      r(n.stderr, "data", l => a.push(l)), i(n.stderr, "close", () => s(Buffer.concat(a).toString("utf8")));
    })]);
  if (e) {
    let s = new Promise((a, l) => {
      wt(e.onCancellationRequested)(() => {
        try {
          n.kill();
        } catch {}
        l(new Re.CancellationError());
      });
    });
    o = Promise.race([o, s]);
  }
  try {
    let [s, a, l] = await o;
    return {
      exitCode: s,
      stdout: a,
      stderr: l
    };
  } finally {
    j(t);
  }
}
var Me = class extends Error {
  constructor(e) {
    super(e.error?.message || e.message || "Git error"), this.error = e.error, this.stdout = e.stdout, this.stderr = e.stderr, this.exitCode = e.exitCode, this.gitErrorCode = e.gitErrorCode, this.gitCommand = e.gitCommand, this.gitArgs = e.gitArgs;
  }
  toString() {
    let e = this.message + " " + JSON.stringify({
      exitCode: this.exitCode,
      gitErrorCode: this.gitErrorCode,
      gitCommand: this.gitCommand,
      stdout: this.stdout,
      stderr: this.stderr
    }, null, 2);
    return this.error && (e += this.error.stack), Oe(e);
  }
};
function Ga(n) {
  if (/Another git process seems to be running in this repository|If no other git process is currently running/.test(n)) return T.RepositoryIsLocked;
  if (/Authentication failed/i.test(n)) return T.AuthenticationFailed;
  if (/Not a git repository/i.test(n)) return T.NotAGitRepository;
  if (/bad config file/.test(n)) return T.BadConfigFile;
  if (/cannot make pipe for command substitution|cannot create standard input pipe/.test(n)) return T.CantCreatePipe;
  if (/Repository not found/.test(n)) return T.RepositoryNotFound;
  if (/unable to access/.test(n)) return T.CantAccessRemote;
  if (/branch '.+' is not fully merged/.test(n)) return T.BranchNotFullyMerged;
  if (/Couldn\'t find remote ref/.test(n)) return T.NoRemoteReference;
  if (/A branch named '.+' already exists/.test(n)) return T.BranchAlreadyExists;
  if (/'.+' is not a valid branch name/.test(n)) return T.InvalidBranchName;
  if (/Please,? commit your changes or stash them/.test(n)) return T.DirtyWorkTree;
  if (/contains modified or untracked files|use --force to delete it/.test(n)) return T.WorktreeContainsChanges;
  if (/fatal: '[^']+' already exists/.test(n)) return T.WorktreeAlreadyExists;
  if (/is already used by worktree at/.test(n)) return T.WorktreeBranchAlreadyUsed;
}
var Ou = /file exceeds 100 MB limit|exceeds Origin's file size limit/,
  Mu = /^(?:remote:\s+)?(?:error|warning): File (.+) is \d+(?:\.\d+)? MB; this exceeds Origin's file size limit/gm;
function Ha(n) {
  let e = [],
    t = new Set();
  for (let i of n.matchAll(Mu)) {
    let r = i[1];
    r.length > 0 && !t.has(r) && (t.add(r), e.push(r));
  }
  return e;
}
function Lu(n, e) {
  if (/^error: failed to push some refs to\b/m.test(n)) return e === rt.ForceWithLease && /! \[rejected\].*\(stale info\)/m.test(n) ? T.ForcePushWithLeaseRejected : e === rt.ForceWithLeaseIfIncludes && /! \[rejected\].*\(remote ref updated since checkout\)/m.test(n) ? T.ForcePushWithLeaseIfIncludesRejected : Ou.test(n) ? T.PushRejectedFileTooLarge : T.PushRejected;
}
function Yo(n) {
  return n.replace(/^([a-z]):\\/i, (e, t) => `${t.toUpperCase()}:\\`);
}
function Le(n, e) {
  return J.isAbsolute(e) ? Ot(n, e).replace(/\\/g, "/") : e;
}
var Vo = "%H%n%aN%n%aE%n%at%n%ct%n%P%n%D%n%B",
  Gu = "%H%n%P%n%gd%n%gs";
function Hu(n, e) {
  if (!e) return {};
  let t;
  try {
    let o = new URL(n);
    if (o.protocol !== "https:" && o.protocol !== "http:") return {};
    t = o.origin;
  } catch {
    return {};
  }
  let i = Number.parseInt(process.env.GIT_CONFIG_COUNT ?? "", 10),
    r = Number.isFinite(i) && i > 0 ? i : 0;
  return {
    GIT_CONFIG_COUNT: String(r + 1),
    [`GIT_CONFIG_KEY_${r}`]: `http.${t}/.extraheader`,
    [`GIT_CONFIG_VALUE_${r}`]: e
  };
}