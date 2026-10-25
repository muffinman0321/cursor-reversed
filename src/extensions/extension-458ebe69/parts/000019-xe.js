function xe(r) {
  let e = {};
  for (let t of F.keys()) e[t] = new Proxy({
    octokit: r,
    scope: t,
    cache: {}
  }, Po);
  return e;
}
function ko(r, e, t, o, s) {
  let i = r.request.defaults(o);
  function n(...a) {
    let p = i.endpoint.merge(...a);
    if (s.mapToData) return p = Object.assign({}, p, {
      data: p[s.mapToData],
      [s.mapToData]: void 0
    }), i(p);
    if (s.renamed) {
      let [c, u] = s.renamed;
      r.log.warn(`octokit.${e}.${t}() has been renamed to octokit.${c}.${u}()`);
    }
    if (s.deprecated && r.log.warn(s.deprecated), s.renamedParameters) {
      let c = i.endpoint.merge(...a);
      for (let [u, l] of Object.entries(s.renamedParameters)) u in c && (r.log.warn(`"${u}" parameter is deprecated for "octokit.${e}.${t}()". Use "${l}" instead`), l in c || (c[l] = c[u]), delete c[u]);
      return i(c);
    }
    return i(...a);
  }
  return Object.assign(n, i);
}
var F,
  Po,
  Zr = E(() => {
    Xr();
    F = new Map();
    for (let [r, e] of Object.entries(Jr)) for (let [t, o] of Object.entries(e)) {
      let [s, i, n] = o,
        [a, p] = s.split(/ /),
        c = Object.assign({
          method: a,
          url: p
        }, i);
      F.has(r) || F.set(r, new Map()), F.get(r).set(t, {
        scope: r,
        methodName: t,
        endpointDefaults: c,
        decorations: n
      });
    }
    Po = {
      has({
        scope: r
      }, e) {
        return F.get(r).has(e);
      },
      getOwnPropertyDescriptor(r, e) {
        return {
          value: this.get(r, e),
          configurable: !0,
          writable: !0,
          enumerable: !0
        };
      },
      defineProperty(r, e, t) {
        return Object.defineProperty(r.cache, e, t), !0;
      },
      deleteProperty(r, e) {
        return delete r.cache[e], !0;
      },
      ownKeys({
        scope: r
      }) {
        return [...F.get(r).keys()];
      },
      set(r, e, t) {
        return r.cache[e] = t;
      },
      get({
        octokit: r,
        scope: e,
        cache: t
      }, o) {
        if (t[o]) return t[o];
        let s = F.get(e).get(o);
        if (!s) return;
        let {
          endpointDefaults: i,
          decorations: n
        } = s;
        return n ? t[o] = ko(r, e, o, i, n) : t[o] = r.request.defaults(i), t[o];
      }
    };
  });
function Ro(r) {
  return {
    rest: xe(r)
  };
}
function $e(r) {
  let e = xe(r);
  return {
    ...e,
    rest: e
  };
}
var et = E(() => {
  Yr();
  Zr();
  Ro.VERSION = Ie;
  $e.VERSION = Ie;
});
var rt,
  tt = E(() => {
    rt = "21.1.0";
  });
var ot = {};
Ze(ot, {
  Octokit: () => Ao
});
var Ao,
  st = E(() => {
    Br();
    zr();
    Qr();
    et();
    tt();
    Ao = ne.plugin(Fe, $e, Le).defaults({
      userAgent: `octokit-rest.js/${rt}`
    });
  });
var at = {};
Ze(at, {
  GraphqlResponseError: () => it,
  graphql: () => Do,
  withCustomRequest: () => Lo
});
function Oo(r) {
  return `Request failed due to following response errors:
` + r.errors.map(e => ` - ${e.message}`).join(`
`);
}
function Fo(r, e, t) {
  if (t) {
    if (typeof e == "string" && "query" in t) return Promise.reject(new Error('[@octokit/graphql] "query" cannot be used as variable name'));
    for (let n in t) if (Uo.includes(n)) return Promise.reject(new Error(`[@octokit/graphql] "${n}" cannot be used as variable name`));
  }
  let o = typeof e == "string" ? Object.assign({
      query: e
    }, t) : e,
    s = Object.keys(o).reduce((n, a) => Co.includes(a) ? (n[a] = o[a], n) : (n.variables || (n.variables = {}), n.variables[a] = o[a], n), {}),
    i = o.baseUrl || r.endpoint.DEFAULTS.baseUrl;
  return nt.test(i) && (s.url = i.replace(nt, "/api/graphql")), r(s).then(n => {
    if (n.data.errors) {
      let a = {};
      for (let p of Object.keys(n.headers)) a[p] = n.headers[p];
      throw new it(s, a, n.data);
    }
    return n.data.data;
  });
}
function He(r, e) {
  let t = r.defaults(e);
  return Object.assign((s, i) => Fo(t, s, i), {
    defaults: He.bind(null, t),
    endpoint: t.endpoint
  });
}
function Lo(r) {
  return He(r, {
    method: "POST",
    url: "/graphql"
  });
}
var So,
  it,
  Co,
  Uo,
  nt,
  Do,
  ct = E(() => {
    se();
    H();
    So = "0.0.0-development";
    it = class extends Error {
      constructor(r, e, t) {
        super(Oo(t)), this.request = r, this.headers = e, this.response = t, this.errors = t.errors, this.data = t.data, Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
      }
      name = "GraphqlResponseError";
      errors;
      data;
    }, Co = ["method", "baseUrl", "url", "headers", "request", "query", "mediaType", "operationName"], Uo = ["query", "method", "url"], nt = /\/api\/v3\/?$/;
    Do = He(U, {
      headers: {
        "user-agent": `octokit-graphql.js/${So} ${G()}`
      },
      method: "POST",
      url: "/graphql"
    });
  });
import { commands as Qe, Disposable as At, extensions as J, l10n as ws, LogLevel as ys, window as _s } from "vscode";
import { Uri as jo, env as No, l10n as Bo, workspace as Mo } from "vscode";
var ut = er(ar());
import { authentication as lt, window as Io } from "vscode";
import { globalAgent as pt } from "https";
import { URL as xo } from "url";
var D = class extends Error {};
function dt(r = process.env.HTTPS_PROXY) {
  if (!r) return pt;
  try {
    let {
        hostname: e,
        port: t,
        username: o,
        password: s
      } = new xo(r),
      i = o && s && `${o}:${s}`;
    return (0, ut.httpsOverHttp)({
      proxy: {
        host: e,
        port: t,
        proxyAuth: i
      }
    });
  } catch (e) {
    return Io.showErrorMessage(`HTTPS_PROXY environment variable ignored: ${e.message}`), pt;
  }
}
var gt = ["repo", "workflow", "user:email", "read:user"];
async function qe() {
  return await lt.getSession("github", gt, {
    createIfNone: !0
  });
}
var ie;
function L() {
  return ie || (ie = qe().then(async r => {
    let e = r.accessToken,
      t = dt(),
      {
        Octokit: o
      } = await Promise.resolve().then(() => (st(), ot));
    return new o({
      request: {
        agent: t
      },
      userAgent: "GitHub VSCode",
      auth: `token ${e}`
    });
  }).then(null, async r => {
    throw ie = void 0, r;
  })), ie;
}
var ae;
async function N() {
  if (!ae) try {
    let r = await lt.getSession("github", gt, {
      silent: !0
    });
    if (!r) throw new D("No GitHub authentication session available.");
    let e = r.accessToken,
      {
        graphql: t
      } = await Promise.resolve().then(() => (ct(), at));
    ae = Promise.resolve(t.defaults({
      headers: {
        authorization: `token ${e}`
      },
      request: {
        agent: dt()
      }
    }));
  } catch (r) {
    throw ae = void 0, r;
  }
  return ae;
}
var _ = class {
  constructor() {
    this.disposables = new Set();
    this.isDisposed = !1;
  }
  add(e) {
    if (this.isDisposed) {
      e.dispose();
      return;
    }
    this.disposables.add(e);
  }
  dispose() {
    this.isDisposed = !0;
    for (let e of this.disposables) e.dispose();
    this.disposables.clear();
  }
};
function $o(r) {
  return (e, t, o) => {
    let s = null,
      i = null;
    if (typeof o.value == "function" ? (s = "value", i = o.value) : typeof o.get == "function" && (s = "get", i = o.get), !i || !s) throw new Error("not supported");
    o[s] = r(i, t);
  };
}
function Ho(r, e) {
  let t = `__$sequence$${e}`;
  return function (...o) {
    let s = this[t] || Promise.resolve(null),
      i = async () => await r.apply(this, o);
    return this[t] = s.then(i, i), this[t];
  };
}
var mt = $o(Ho);
function ht(r, e) {
  let t = [],
    o;
  for (let s of r.slice(0).sort(e)) !o || e(o[0], s) !== 0 ? (o = [s], t.push(o)) : o.push(s);
  return t;
}
function f(r) {
  let e = /^https:\/\/github\.com\/([^/]+)\/([^/]+?)(\.git)?$/i.exec(r) || /^git@github\.com:([^/]+)\/([^/]+?)(\.git)?$/i.exec(r);
  return e ? {
    owner: e[1],
    repo: e[2]
  } : void 0;
}
function Et(r) {
  let e = /^([^/]+)\/([^/]+)$/i.exec(r);
  return e ? {
    owner: e[1],
    repo: e[2]
  } : void 0;
}
function ce(r) {
  return !!r.state.remotes.find(e => e.fetchUrl ? f(e.fetchUrl) : void 0);
}
function je(r) {
  let e = r.state.remotes.filter(o => o.fetchUrl && f(o.fetchUrl));
  return e.length === 0 ? void 0 : (e.find(o => o.name === "upstream") ?? e.find(o => o.name === "origin") ?? e[0]).fetchUrl;
}
function Ne(r) {
  let e = je(r);
  return e ? f(e) : void 0;
}
import * as I from "vscode";
var In = Object.freeze({
    Force: 0,
    ForceWithLease: 1,
    ForceWithLeaseIfIncludes: 2
  }),
  Be = Object.freeze({
    Head: 0,
    RemoteHead: 1,
    Tag: 2
  }),
  xn = Object.freeze({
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
    TYPE_CHANGED: 11,
    ADDED_BY_US: 12,
    ADDED_BY_THEM: 13,
    DELETED_BY_US: 14,
    DELETED_BY_THEM: 15,
    BOTH_ADDED: 16,
    BOTH_DELETED: 17,
    BOTH_MODIFIED: 18
  }),
  pe = Object.freeze({
    BadConfigFile: "BadConfigFile",
    BadRevision: "BadRevision",
    AuthenticationFailed: "AuthenticationFailed",
    NoUserNameConfigured: "NoUserNameConfigured",
    NoUserEmailConfigured: "NoUserEmailConfigured",
    NoRemoteRepositorySpecified: "NoRemoteRepositorySpecified",
    NotAGitRepository: "NotAGitRepository",
    NotASafeGitRepository: "NotASafeGitRepository",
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
  });
function qo(r) {
  return r.split("/").map(e => encodeURIComponent(e)).join("/");
}
function Tt(r, e) {
  return `https://avatars.githubusercontent.com/u/${r}?s=${e}`;
}
function ft(r, e, t = "https://github.com") {
  let o = f(r);
  if (!o) throw new Error("Invalid repository URL provided");
  return e = qo(e), `${t}/${o.owner}/${o.repo}/tree/${e}`;
}
function Me(r, e, t = "https://github.com") {
  let o = f(r);
  if (!o) throw new Error("Invalid repository URL provided");
  return `${t}/${o.owner}/${o.repo}/commit/${e}`;
}
function We(r) {
  let e = Mo.getConfiguration("github").get("gitProtocol");
  return {
    name: `$(github) ${r.full_name}`,
    description: `${r.stargazers_count > 0 ? `$(star-full) ${r.stargazers_count}` : ""}`,
    detail: r.description || void 0,
    url: e === "https" ? r.clone_url : r.ssh_url
  };
}
var le = class {
  constructor() {
    this.name = "GitHub";
    this.icon = "github";
    this.supportsQuery = !0;
    this.userReposCache = [];
  }
  async getRemoteSources(e) {
    let t = await L();
    if (e) {
      let i = f(e);
      if (i) {
        let n = await t.repos.get(i);
        return [We(n.data)];
      }
    }
    let o = await Promise.all([this.getQueryRemoteSources(t, e), this.getUserRemoteSources(t, e)]),
      s = new Map();
    for (let i of o) for (let n of i) s.set(n.name, n);
    return [...s.values()];
  }
  async getUserRemoteSources(e, t) {
    if (!t) {
      let s = (await e.users.getAuthenticated({})).data.login,
        i = await e.repos.listForAuthenticatedUser({
          username: s,
          sort: "updated",
          per_page: 100
        });
      this.userReposCache = i.data.map(We);
    }
    return this.userReposCache;
  }
  async getQueryRemoteSources(e, t) {
    if (!t) return [];
    let o = Et(t);
    return o && (t = `user:${o.owner}+${o.repo}`), t += " fork:true", (await e.search.repos({
      q: t,
      sort: "stars"
    })).data.items.map(We);
  }
  async getBranches(e) {
    let t = f(e);
    if (!t) return [];
    let o = await L(),
      s = [],
      i = 1;
    for (;;) {
      let p = await o.repos.listBranches({
        ...t,
        per_page: 100,
        page: i
      });
      if (p.data.length === 0) break;
      s.push(...p.data.map(c => c.name)), i++;
    }
    let a = (await o.repos.get(t)).data.default_branch;
    return s.sort((p, c) => p === a ? -1 : c === a ? 1 : 0);
  }
  async getRemoteSourceActions(e) {
    return f(e) ? [{
      label: Bo.t("Open on GitHub"),
      icon: "github",
      run(o) {
        let s = ft(e, o);
        No.openExternal(jo.parse(s));
      }
    }] : [];
  }
};
import * as w from "vscode";
import * as m from "vscode";
import { TextEncoder as Zo } from "util";
import { basename as es } from "path";
import { TextDecoder as Wo } from "util";
import { commands as ue, env as zo, ProgressLocation as bt, Uri as x, window as A, workspace as B, FileType as wt, l10n as b } from "vscode";
import * as me from "path";
function de() {
  return zo.remoteName === "codespaces";
}
var Vo = [{
    dir: ".",
    files: ["pull_request_template.md", "PULL_REQUEST_TEMPLATE.md"]
  }, {
    dir: "docs",
    files: ["pull_request_template.md", "PULL_REQUEST_TEMPLATE.md"]
  }, {
    dir: ".github",
    files: ["PULL_REQUEST_TEMPLATE.md", "PULL_REQUEST_TEMPLATE.md"]
  }],
  Ko = ["PULL_REQUEST_TEMPLATE", "docs/PULL_REQUEST_TEMPLATE", ".github/PULL_REQUEST_TEMPLATE"];
async function Qo(r, e) {
  return (await B.fs.readDirectory(r)).filter(([o, s]) => !!(s & wt.File) && e.indexOf(o) !== -1).map(([o]) => x.joinPath(r, o));
}
async function Yo(r) {
  return (await B.fs.readDirectory(r)).filter(([t, o]) => !!(o & wt.File) && me.extname(t) === ".md").map(([t]) => x.joinPath(r, t));
}
async function Jo(r) {
  return (await Promise.allSettled([...Vo.map(t => Qo(x.joinPath(r, t.dir), t.files)), ...Ko.map(t => Yo(x.joinPath(r, t)))])).flatMap(t => t.status === "fulfilled" && t.value || []);
}
async function Xo(r, e) {
  let t = n => ({
      label: me.relative(r.path, n.path),
      template: n
    }),
    o = [{
      label: b.t("No template"),
      picked: !0,
      template: void 0
    }, ...e.map(t)],
    s = {
      placeHolder: b.t("Select the Pull Request template"),
      ignoreFocusOut: !0
    };
  return (await A.showQuickPick(o, s))?.template;
}
var ze = class {
    constructor() {
      this.items = new Map();
    }
    set(e, t) {
      this.items.set(e.path, t);
    }
    delete(e) {
      this.items.delete(e.path);
    }
    provideTextDocumentContent(e) {
      return this.items.get(e.path);
    }
  },
  ge = class {
    constructor(e) {
      this.telemetryReporter = e;
      this.disposables = [];
      this.commandErrors = new ze();
      this.disposables.push(B.registerTextDocumentContentProvider("github-output", this.commandErrors));
    }
    async handlePushError(e, t, o, s) {
      if (s.gitErrorCode !== pe.PermissionDenied && s.gitErrorCode !== pe.PushRejected) return !1;
      let i = t.pushUrl || (de() ? t.fetchUrl : void 0);
      if (!i) return !1;
      let n = /^(?:https:\/\/github\.com\/|git@github\.com:)([^\/]+)\/([^\/.]+)/i.exec(i);
      if (!n || /^:/.test(o)) return !1;
      let [, a, p] = n;
      return s.gitErrorCode === pe.PermissionDenied ? (await this.handlePermissionDeniedError(e, t, o, a, p), this.telemetryReporter.sendTelemetryEvent("pushErrorHandler", {
        handler: "PermissionDenied"
      }), !0) : /GH009: Secrets detected!/i.test(s.stderr) ? (await this.handlePushProtectionError(a, p, s.stderr), this.telemetryReporter.sendTelemetryEvent("pushErrorHandler", {
        handler: "PushRejected.PushProtection"
      }), !0) : (this.telemetryReporter.sendTelemetryEvent("pushErrorHandler", {
        handler: "None"
      }), !1);
    }
    async handlePermissionDeniedError(e, t, o, s, i) {
      let n = b.t("Create Fork"),
        a = b.t("No"),
        p = b.t(`You don't have permissions to push to "{0}/{1}" on GitHub. Would you like to create a fork and push to it instead?`, s, i);
      if ((await A.showWarningMessage(p, {
        modal: !0
      }, n, a)) !== n) return;
      let u = /^([^:]*):([^:]*)$/.exec(o),
        l = u ? u[1] : o,
        d = u ? u[2] : o,
        [h, g] = await A.withProgress({
          location: bt.Notification,
          cancellable: !1,
          title: b.t("Create GitHub fork")
        }, async y => {
          y.report({
            message: b.t('Forking "{0}/{1}"...', s, i),
            increment: 33
          });
          let T = await L(),
            v;
          try {
            if (de()) {
              let P = await ue.executeCommand("github.codespaces.forkRepository");
              if (!P) throw new Error("Unable to fork respository");
              if (v = P.repository, P.ref) {
                let W = P.ref;
                W.startsWith("refs/heads/") && (W = W.substr(11)), d = W;
              }
            } else v = (await T.repos.createFork({
              owner: s,
              repo: i
            })).data;
          } catch (P) {
            throw console.error(P), P;
          }
          y.report({
            message: b.t("Pushing changes..."),
            increment: 33
          }), await e.renameRemote(t.name, "upstream");
          let X = B.getConfiguration("github").get("gitProtocol") === "https" ? v.clone_url : v.ssh_url;
          await e.addRemote("origin", X);
          try {
            await e.fetch("origin", d), await e.setBranchUpstream(l, `origin/${d}`);
          } catch {}
          return await e.push("origin", l, !0), [T, v];
        });
      (async () => {
        let y = b.t("Open on GitHub"),
          T = b.t("Create PR"),
          v = await A.showInformationMessage(b.t('The fork "{0}" was successfully created on GitHub.', g.full_name), y, T);
        if (v === y) await ue.executeCommand("vscode.open", x.parse(g.html_url));else if (v === T) {
          let M = await A.withProgress({
              location: bt.Notification,
              cancellable: !1,
              title: b.t("Creating GitHub Pull Request...")
            }, async W => {
              let we = `Update ${d}`,
                Ye = e.state.HEAD?.name,
                ye;
              if (Ye) {
                let z = await e.getCommit(Ye);
                we = z.message.split(`
`)[0], ye = z.message.slice(we.length + 1).trim();
              }
              let _e = await Jo(e.rootUri);
              if (_e.length > 0) {
                _e.sort((St, Ot) => St.path.localeCompare(Ot.path));
                let z = await Xo(e.rootUri, _e);
                z && (ye = new Wo("utf-8").decode(await B.fs.readFile(z)));
              }
              let {
                data: Je
              } = await h.pulls.create({
                owner: s,
                repo: i,
                title: we,
                body: ye,
                head: `${g.owner.login}:${d}`,
                base: g.default_branch
              });
              return await e.setConfig(`branch.${l}.remote`, "upstream"), await e.setConfig(`branch.${l}.merge`, `refs/heads/${d}`), await e.setConfig(`branch.${l}.github-pr-owner-number`, `${s}#${i}#${Je.number}`), Je;
            }),
            X = b.t("Open PR");
          (await A.showInformationMessage(b.t('The PR "{0}/{1}#{2}" was successfully created on GitHub.', s, i, M.number), X)) === X && (await ue.executeCommand("vscode.open", x.parse(M.html_url)));
        }
      })();
    }
    async handlePushProtectionError(e, t, o) {
      let s = new Date().getTime(),
        i = x.parse(`github-output:/github-error-${s}`);
      this.commandErrors.set(i, o);
      try {
        let c = await B.openTextDocument(i);
        await A.showTextDocument(c);
      } finally {
        this.commandErrors.set(i, o);
      }
      let n = b.t("Learn More"),
        a = b.t('Your push to "{0}/{1}" was rejected by GitHub because push protection is enabled and one or more secrets were detected.', e, t);
      (await A.showWarningMessage(a, {
        modal: !0
      }, n)) === n && ue.executeCommand("vscode.open", "https://aka.ms/vscode-github-push-protection");
    }
    dispose() {
      this.disposables.forEach(e => e.dispose());
    }
  };
function rs(r) {
  return r.trim().replace(/[^a-z0-9_.]/ig, "-");
}
function ts(r) {
  return Promise.race([new Promise(e => r.onDidAccept(() => r.selectedItems.length > 0 && e(r.selectedItems[0]))), new Promise(e => r.onDidHide(() => e(void 0)))]);
}
async function he(r, e) {
  if (!m.workspace.workspaceFolders?.length) return;
  let t;
  if (e) t = e.rootUri;else if (r.repositories.length === 1) e = r.repositories[0], t = e.rootUri;else if (m.workspace.workspaceFolders.length === 1) t = m.workspace.workspaceFolders[0].uri;else {
    let l = m.workspace.workspaceFolders.map(g => ({
        label: g.name,
        folder: g
      })),
      d = m.l10n.t("Pick a folder to publish to GitHub"),
      h = await m.window.showQuickPick(l, {
        placeHolder: d
      });
    if (!h) return;
    t = h.folder.uri;
  }
  let o = m.window.createQuickPick();
  o.ignoreFocusOut = !0, o.placeholder = "Repository Name", o.value = es(t.fsPath), o.show(), o.busy = !0;
  let s, i;
  try {
    i = await L(), s = (await i.users.getAuthenticated({})).data.login;
  } catch {
    o.dispose();
    return;
  }
  o.busy = !1;
  let n,
    a,
    p = async () => {
      let l = rs(o.value);
      l ? o.items = [{
        label: "$(repo) Publish to GitHub private repository",
        description: `$(github) ${s}/${l}`,
        alwaysShow: !0,
        repo: l,
        isPrivate: !0
      }, {
        label: "$(repo) Publish to GitHub public repository",
        description: `$(github) ${s}/${l}`,
        alwaysShow: !0,
        repo: l,
        isPrivate: !1
      }] : o.items = [];
    };
  for (p();;) {
    let l = o.onDidChangeValue(p),
      d = await ts(o);
    if (l.dispose(), n = d?.repo, a = d?.isPrivate ?? !0, n) try {
      o.busy = !0, await i.repos.get({
        owner: s,
        repo: n
      }), o.items = [{
        label: "$(error) GitHub repository already exists",
        description: `$(github) ${s}/${n}`,
        alwaysShow: !0
      }];
    } catch {
      break;
    } finally {
      o.busy = !1;
    }
  }
  if (o.dispose(), !n) return;
  if (!e) {
    let l = m.Uri.joinPath(t, ".gitignore"),
      d = !1;
    try {
      await m.workspace.fs.stat(l);
    } catch {
      d = !0;
    }
    if (d) {
      o = m.window.createQuickPick(), o.placeholder = m.l10n.t("Select which files should be included in the repository."), o.canSelectMany = !0, o.show();
      try {
        o.busy = !0;
        let h = (await m.workspace.fs.readDirectory(t)).map(([T]) => T).filter(T => T !== ".git");
        o.items = h.map(T => ({
          label: T
        })), o.selectedItems = o.items, o.busy = !1;
        let g = await Promise.race([new Promise(T => o.onDidAccept(() => T(o.selectedItems))), new Promise(T => o.onDidHide(() => T(void 0)))]);
        if (!g || g.length === 0) return;
        let y = new Set(h);
        if (g.forEach(T => y.delete(T.label)), y.size > 0) {
          let T = [...y].map(M => `/${M}`).join(`
`),
            v = new Zo();
          await m.workspace.fs.writeFile(l, v.encode(T));
        }
      } finally {
        o.dispose();
      }
    }
  }
  let c = await m.window.withProgress({
    location: m.ProgressLocation.Notification,
    cancellable: !1,
    title: "Publish to GitHub"
  }, async l => {
    l.report({
      message: a ? m.l10n.t("Publishing to a private GitHub repository") : m.l10n.t("Publishing to a public GitHub repository"),
      increment: 25
    });
    let d;
    if (de() ? d = await m.commands.executeCommand("github.codespaces.publish", {
      name: n,
      isPrivate: a
    }) : d = (await i.repos.createForAuthenticatedUser({
      name: n,
      private: a
    })).data, d) {
      if (l.report({
        message: m.l10n.t("Creating first commit"),
        increment: 25
      }), !e) {
        if (e = (await r.init(t, {
          defaultBranch: d.default_branch
        })) || void 0, !e) return;
        await e.commit("first commit", {
          all: !0,
          postCommitCommand: null
        });
      }
      l.report({
        message: m.l10n.t("Uploading files"),
        increment: 25
      });
      let h = await e.getBranch("HEAD"),
        y = m.workspace.getConfiguration("github").get("gitProtocol") === "https" ? d.clone_url : d.ssh_url;
      await e.addRemote("origin", y), await e.push("origin", h.name, !0);
    }
    return d;
  });
  if (!c) return;
  let u = m.l10n.t("Open on GitHub");
  m.window.showInformationMessage(m.l10n.t('Successfully published the "{0}" repository to GitHub.', `${s}/${n}`), u).then(l => {
    l === u && m.commands.executeCommand("vscode.open", m.Uri.parse(c.html_url));
  });
}
async function yt(r, e) {
  let t = await r.getBranches({
      contains: e,
      remote: !0
    }),
    o = new Set(t.filter(a => a.type === Be.RemoteHead && a.remote).map(a => a.remote)),
    s = r.state.remotes.filter(a => o.has(a.name) && a.fetchUrl && f(a.fetchUrl));
  if (s.length === 0) {
    w.window.showInformationMessage(w.l10n.t("No GitHub remotes found that contain this commit."));
    return;
  }
  let i = s.find(a => a.name === "upstream") ?? s.find(a => a.name === "origin") ?? s[0],
    n = Me(i.fetchUrl, e);
  w.env.openExternal(w.Uri.parse(n));
}
function _t(r) {
  let e = new _();
  return e.add(w.commands.registerCommand("github.publish", async () => {
    try {
      he(r);
    } catch (t) {
      w.window.showErrorMessage(t.message);
    }
  })), e.add(w.commands.registerCommand("github.openOnGitHub", async (t, o) => {
    let s = Me(t, o);
    w.env.openExternal(w.Uri.parse(s));
  })), e.add(w.commands.registerCommand("github.graph.openOnGitHub", async (t, o) => {
    if (!t || !o) return;
    let s = r.repositories.find(i => i.rootUri.fsPath === t.rootUri?.fsPath);
    s && (await yt(s, o.id));
  })), e.add(w.commands.registerCommand("github.timeline.openOnGitHub", async (t, o) => {
    if (!t.id || !o) return;
    let s = r.getRepository(o);
    s && (await yt(s, t.id));
  })), e;
}
import { workspace as vt } from "vscode";
var os = {
    dispose() {}
  },
  Ve = class {
    async getCredentials(e) {
      if (e.authority.replace(/:\d+$/, "").toLowerCase() !== "github.com") return;
      let o = await qe();
      return {
        username: o.account.id,
        password: o.accessToken
      };
    }
  },
  Ee = class {
    constructor(e) {
      this.gitAPI = e;
      this.providerDisposable = os;
      this._enabled = !1;
      this.disposable = vt.onDidChangeConfiguration(t => {
        t.affectsConfiguration("github") && this.refresh();
      }), this.refresh();
    }
    set enabled(e) {
      this._enabled !== e && (this._enabled = e, e ? this.providerDisposable = this.gitAPI.registerCredentialsProvider(new Ve()) : this.providerDisposable.dispose());
    }
    refresh() {
      let t = vt.getConfiguration("github", null).get("gitAuthentication", !0);
      this.enabled = !!t;
    }
    dispose() {
      this.enabled = !1, this.disposable.dispose();
    }
  };
var Te = class {
  constructor(e) {
    this.gitAPI = e;
    this.name = "GitHub";
    this.icon = "github";
  }
  publishRepository(e) {
    return he(this.gitAPI, e);
  }
};
import { authentication as ss, Disposable as ns, EventEmitter as is, workspace as Gt } from "vscode";
var as = `
	query repositoryPermissions($owner: String!, $repo: String!) {
		repository(owner: $owner, name: $repo) {
			defaultBranchRef {
				name
			},
			viewerPermission
		}
	}
`,
  cs = `
	query repositoryRulesets($owner: String!, $repo: String!, $cursor: String, $limit: Int = 100) {
		repository(owner: $owner, name: $repo) {
			rulesets(includeParents: true, first: $limit, after: $cursor) {
				nodes {
					name
					enforcement
					rules(type: PULL_REQUEST) {
						totalCount
					}
					conditions {
						refName {
							include
							exclude
						}
					}
					target
				},
				pageInfo {
					endCursor,
					hasNextPage
				}
			}
		}
	}
`,
  fe = class {
    constructor(e, t, o, s) {
      this.gitAPI = e;
      this.globalState = t;
      this.logger = o;
      this.telemetryReporter = s;
      this.disposables = new _();
      this.providers = new Map();
      this._enabled = !1;
      this.disposables.add(this.gitAPI.onDidOpenRepository(i => {
        this._enabled && this.registerProvider(i);
      })), this.disposables.add(this.gitAPI.onDidCloseRepository(i => {
        this.disposeProvider(i.rootUri.toString());
      })), this.disposables.add(Gt.onDidChangeConfiguration(i => {
        i.affectsConfiguration("github.branchProtection") && this.updateEnablement();
      })), this.updateEnablement();
    }
    set enabled(e) {
      if (this._enabled !== e) {
        if (e) for (let t of this.gitAPI.repositories) this.registerProvider(t);else this.disposeProviders();
        this._enabled = e;
      }
    }
    registerProvider(e) {
      let t = e.rootUri.toString();
      this.disposeProvider(t);
      let o = new Ke(e, this.globalState, this.logger, this.telemetryReporter),
        s = this.gitAPI.registerBranchProtectionProvider(e.rootUri, o);
      this.providers.set(t, new ns(() => {
        s.dispose(), o.dispose();
      }));
    }
    disposeProvider(e) {
      this.providers.get(e)?.dispose(), this.providers.delete(e);
    }
    disposeProviders() {
      for (let e of this.providers.values()) e.dispose();
      this.providers.clear();
    }
    updateEnablement() {
      let e = Gt.getConfiguration("github", null);
      this.enabled = e.get("branchProtection", !0) === !0;
    }
    dispose() {
      this.enabled = !1, this.disposables.dispose();
    }
  },
  Ke = class {
    constructor(e, t, o, s) {
      this.repository = e;
      this.globalState = t;
      this.logger = o;
      this.telemetryReporter = s;
      this._onDidChangeBranchProtection = new is();
      this.onDidChangeBranchProtection = this._onDidChangeBranchProtection.event;
      this.globalStateKey = `branchProtection:${this.repository.rootUri.toString()}`;
      this.disposables = new _();
      this.disposables.add(this._onDidChangeBranchProtection), this.branchProtection = this.globalState.get(this.globalStateKey, []), e.status().then(() => {
        this.disposables.add(ss.onDidChangeSessions(i => {
          i.provider.id === "github" && this.updateRepositoryBranchProtection();
        })), this.updateRepositoryBranchProtection();
      });
    }
    provideBranchProtection() {
      return this.branchProtection;
    }
    async getRepositoryDetails(e, t) {
      let o = await N(),
        {
          repository: s
        } = await o(as, {
          owner: e,
          repo: t
        });
      return s;
    }
    async getRepositoryRulesets(e, t) {
      let o = [],
        s,
        i = await N();
      for (;;) {
        let {
          repository: n
        } = await i(cs, {
          owner: e,
          repo: t,
          cursor: s
        });
        if (o.push(...(n.rulesets?.nodes ?? []).filter(a => a && a.target === "BRANCH" && a.enforcement === "ACTIVE" && (a.rules?.totalCount ?? 0) > 0)), n.rulesets?.pageInfo.hasNextPage) s = n.rulesets.pageInfo.endCursor;else break;
      }
      return o;
    }
    async updateRepositoryBranchProtection() {
      let e = [];
      try {
        for (let t of this.repository.state.remotes) {
          let o = f(t.pushUrl ?? t.fetchUrl ?? "");
          if (!o) continue;
          this.logger.trace(`[GitHubBranchProtectionProvider][updateRepositoryBranchProtection] Fetching repository details for "${o.owner}/${o.repo}".`);
          let s = await this.getRepositoryDetails(o.owner, o.repo);
          if (s.viewerPermission !== "ADMIN" && s.viewerPermission !== "MAINTAIN" && s.viewerPermission !== "WRITE") {
            this.logger.trace(`[GitHubBranchProtectionProvider][updateRepositoryBranchProtection] Skipping branch protection for "${o.owner}/${o.repo}" due to missing repository write permission.`);
            continue;
          }
          let i = [],
            n = await this.getRepositoryRulesets(o.owner, o.repo);
          for (let a of n) i.push({
            include: (a.conditions.refName?.include ?? []).map(p => this.parseRulesetRefName(s, p)),
            exclude: (a.conditions.refName?.exclude ?? []).map(p => this.parseRulesetRefName(s, p))
          });
          e.push({
            remote: t.name,
            rules: i
          });
        }
        this.branchProtection = e, this._onDidChangeBranchProtection.fire(this.repository.rootUri), await this.globalState.update(this.globalStateKey, e), this.logger.trace(`[GitHubBranchProtectionProvider][updateRepositoryBranchProtection] Branch protection for "${this.repository.rootUri.toString()}": ${JSON.stringify(e)}.`), this.telemetryReporter.sendTelemetryEvent("branchProtection", void 0, {
          rulesetCount: this.branchProtection.length
        });
      } catch (t) {
        this.logger.warn(`[GitHubBranchProtectionProvider][updateRepositoryBranchProtection] Failed to update repository branch protection: ${t.message}`), t instanceof D && this.branchProtection.length !== 0 && (this.branchProtection = e, this._onDidChangeBranchProtection.fire(this.repository.rootUri), await this.globalState.update(this.globalStateKey, void 0));
      }
    }
    parseRulesetRefName(e, t) {
      if (t.startsWith("refs/heads/")) return t.substring(11);
      switch (t) {
        case "~ALL":
          return "**/*";
        case "~DEFAULT_BRANCH":
          return e.defaultBranchRef.name;
        default:
          return t;
      }
    }
    dispose() {
      this.disposables.dispose();
    }
  };
import { Uri as ps, workspace as ls } from "vscode";
var us = ["ssh", "https", "file"],
  be = class {
    constructor(e) {
      this.gitApi = e;
      this.disposables = [];
      this.disposables.push(...us.map(t => ls.registerCanonicalUriProvider(t, this)));
    }
    dispose() {
      this.disposables.forEach(e => e.dispose());
    }
    provideCanonicalUri(e, t, o) {
      if (t.targetScheme === "https") switch (e.scheme) {
        case "file":
          {
            let s = this.gitApi.getRepository(e);
            if (s?.state.remotes.find(n => n.name === s.state.HEAD?.remote)?.pushUrl?.replace(/^(git@[^\/:]+)(:)/i, "ssh://$1/")) return Pt(e);
          }
        default:
          return Pt(e);
      }
    }
  };
function Pt(r) {
  if (r.scheme === "ssh" && r.authority === "git@github.com") {
    let [e, t] = (r.path.endsWith(".git") ? r.path.slice(0, -4) : r.path).split("/").filter(o => o.length > 0);
    return ps.parse(`https://github.com/${e}/${t}`);
  }
  if (r.scheme === "https" && r.authority === "github.com") return r;
}
import { authentication as ds, l10n as kt, workspace as Rt } from "vscode";
var gs = /(([A-Za-z0-9_.\-]+)\/([A-Za-z0-9_.\-]+))?(#|GH-)([1-9][0-9]*)($|\b)/g,
  ms = `
	query assignableUsers($owner: String!, $repo: String!) {
		repository(owner: $owner, name: $repo) {
			assignableUsers(first: 100) {
				nodes {
					id
					login
					name
					email
					avatarUrl
				}
			}
		}
	}
`,
  hs = `
	query commitAuthor($owner: String!, $repo: String!, $commit: String!) {
		repository(owner: $owner, name: $repo) {
			object(expression: $commit) {
				... on Commit {
					author {
						name
						email
						avatarUrl
						user {
							id
							login
						}
					}
				}
			}
		}
	}
`;