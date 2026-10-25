function Es(r) {
  return r?.match(/^([0-9]+)\+[^@]+@users\.noreply\.github\.com$/)?.[1];
}
function Ts(r, e) {
  let t = (r.authorEmail ?? "").localeCompare(e.authorEmail ?? "");
  return t !== 0 ? t : (r.authorName ?? "").localeCompare(e.authorName ?? "");
}
var Q = class {
  constructor(e, t) {
    this._gitAPI = e;
    this._logger = t;
    this._isUserAuthenticated = !0;
    this._store = new Map();
    this._disposables = new _();
    this._disposables.add(this._gitAPI.onDidCloseRepository(o => this._onDidCloseRepository(o))), this._disposables.add(ds.onDidChangeSessions(o => {
      o.provider.id === "github" && (this._isUserAuthenticated = !0);
    })), this._disposables.add(Rt.onDidChangeConfiguration(o => {
      o.affectsConfiguration("github.showAvatar") && this._store.clear();
    }));
  }
  async provideAvatar(e, t) {
    this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][provideAvatar] Avatar resolution for ${t.commits.length} commit(s) in ${e.rootUri.fsPath}.`);
    let s = Rt.getConfiguration("github", e.rootUri).get("showAvatar", !0) === !0;
    if (!this._isUserAuthenticated || !s) {
      this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][provideAvatar] Avatar resolution is disabled. (${s === !1 ? "setting" : "auth"})`);
      return;
    }
    let i = Ne(e);
    if (!i) {
      this._logger.trace("[GitHubSourceControlHistoryItemDetailsProvider][provideAvatar] Repository does not have a GitHub remote.");
      return;
    }
    try {
      let n = {
        cached: 0,
        email: 0,
        github: 0,
        incomplete: 0
      };
      await this._loadAssignableUsers(i);
      let a = this._store.get(this._getRepositoryKey(i));
      if (!a) return;
      let p = ht(t.commits, Ts),
        c = new Map();
      return await Promise.all(p.map(async u => {
        if (u.length === 0) return;
        let l = a.users.find(g => g.email === u[0].authorEmail || g.name === u[0].authorName)?.avatarUrl;
        if (l) {
          n.cached += u.length, u.forEach(({
            hash: g
          }) => c.set(g, `${l}&s=${t.size}`));
          return;
        }
        if (u.some(({
          hash: g
        }) => a.commits.has(g))) {
          u.forEach(({
            hash: g
          }) => c.set(g, void 0));
          return;
        }
        let d = Es(u[0].authorEmail);
        if (d) {
          n.email += u.length;
          let g = Tt(d, t.size);
          u.forEach(({
            hash: y
          }) => c.set(y, g));
          return;
        }
        let h = await this._getCommitAuthor(i, u[0].hash);
        if (!h) {
          n.incomplete += u.length;
          for (let {
            hash: g
          } of u) a.commits.add(g), c.set(g, void 0);
          return;
        }
        a.users.push(h), n.github += u.length, u.forEach(({
          hash: g
        }) => c.set(g, `${h.avatarUrl}&s=${t.size}`));
      })), this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][provideAvatar] Avatar resolution for ${t.commits.length} commit(s) in ${e.rootUri.fsPath} complete: ${JSON.stringify(n)}.`), c;
    } catch (n) {
      n instanceof D && (this._isUserAuthenticated = !1);
      return;
    }
  }
  async provideHoverCommands(e) {
    let t = je(e);
    if (t) return [{
      title: kt.t("{0} Open on GitHub", "$(github)"),
      tooltip: kt.t("Open on GitHub"),
      command: "github.openOnGitHub",
      arguments: [t]
    }];
  }
  async provideMessageLinks(e, t) {
    let o = Ne(e);
    if (o) return t.replace(gs, (s, i, n, a, p, c) => {
      if (!c || Number.isNaN(parseInt(c))) return s;
      let u = n && a ? `${n}/${a}#${c}` : `#${c}`;
      return n = n ?? o.owner, a = a ?? o.repo, `[${u}](https://github.com/${n}/${a}/issues/${c})`;
    });
  }
  _onDidCloseRepository(e) {
    for (let t of e.state.remotes) {
      if (!t.fetchUrl) continue;
      let o = f(t.fetchUrl);
      o && this._store.delete(this._getRepositoryKey(o));
    }
  }
  async _loadAssignableUsers(e) {
    if (!this._store.has(this._getRepositoryKey(e))) {
      this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][_loadAssignableUsers] Querying assignable user(s) for ${e.owner}/${e.repo}.`);
      try {
        let t = await N(),
          {
            repository: o
          } = await t(ms, e),
          s = [];
        for (let i of o.assignableUsers.nodes ?? []) i && s.push({
          id: i.id,
          login: i.login,
          name: i.name,
          email: i.email,
          avatarUrl: i.avatarUrl
        });
        this._store.set(this._getRepositoryKey(e), {
          users: s,
          commits: new Set()
        }), this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][_loadAssignableUsers] Successfully queried assignable user(s) for ${e.owner}/${e.repo}: ${s.length} user(s).`);
      } catch (t) {
        throw this._logger.warn(`[GitHubSourceControlHistoryItemDetailsProvider][_loadAssignableUsers] Failed to load assignable user(s) for ${e.owner}/${e.repo}: ${t}`), t;
      }
    }
  }
  async _getCommitAuthor(e, t) {
    this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][_getCommitAuthor] Querying commit author for ${e.owner}/${e.repo}/${t}.`);
    try {
      let o = await N(),
        {
          repository: s
        } = await o(hs, {
          ...e,
          commit: t
        }),
        i = s.object.author;
      if (!i?.user?.id || !i.user?.login || !i?.name || !i?.email || !i?.avatarUrl) {
        this._logger.info(`[GitHubSourceControlHistoryItemDetailsProvider][_getCommitAuthor] Incomplete commit author for ${e.owner}/${e.repo}/${t}: ${JSON.stringify(s.object)}`);
        return;
      }
      let n = {
        id: i.user.id,
        login: i.user.login,
        name: i.name,
        email: i.email,
        avatarUrl: i.avatarUrl
      };
      return this._logger.trace(`[GitHubSourceControlHistoryItemDetailsProvider][_getCommitAuthor] Successfully queried commit author for ${e.owner}/${e.repo}/${t}: ${n.login}.`), n;
    } catch (o) {
      throw this._logger.warn(`[GitHubSourceControlHistoryItemDetailsProvider][_getCommitAuthor] Failed to get commit author for ${e.owner}/${e.repo}/${t}: ${o}`), o;
    }
  }
  _getRepositoryKey(e) {
    return `${e.owner}/${e.repo}`;
  }
  dispose() {
    this._disposables.dispose();
  }
};
rr([mt], Q.prototype, "_loadAssignableUsers", 1);
var fs = {
    dispose: () => {}
  },
  bs = (r, e, t) => fs,
  Y = class {
    constructor(e, t) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = bs;
    }
    sendTelemetryEvent(e, t, o) {}
    sendRawTelemetryEvent(e, t, o) {}
    sendDangerousTelemetryEvent(e, t, o) {}
    sendTelemetryErrorEvent(e, t, o) {}
    sendDangerousTelemetryErrorEvent(e, t, o) {}
    dispose() {
      return Promise.resolve();
    }
  };
function xi(r) {
  let e = [];
  r.subscriptions.push(new At(() => At.from(...e).dispose()));
  let t = _s.createOutputChannel("GitHub", {
    log: !0
  });
  e.push(t);
  let o = i => {
    t.appendLine(ws.t("Log level: {0}", ys[i]));
  };
  e.push(t.onDidChangeLogLevel(o)), o(t.logLevel);
  let s = new Y("");
  e.push(s), e.push(vs()), e.push(Ps(r, s, t));
}
function vs() {
  let r = new _(),
    e = () => {
      try {
        let s = o.getAPI(1);
        r.add(s.registerRemoteSourceProvider(new le()));
      } catch (s) {
        console.error("Could not initialize GitHub extension"), console.warn(s);
      }
    },
    t = s => {
      s ? e() : r.dispose();
    },
    o = J.getExtension("vscode.git-base").exports;
  return r.add(o.onDidChangeEnablement(t)), t(o.enabled), r;
}
function Gs(r, e) {
  if (r.repositories.find(t => ce(t))) Qe.executeCommand("setContext", "github.hasGitHubRepo", !0);else {
    let t = r.onDidOpenRepository(async o => {
      await o.status(), ce(o) && (Qe.executeCommand("setContext", "github.hasGitHubRepo", !0), t.dispose());
    });
    e.add(t);
  }
}
function Ps(r, e, t) {
  let o = new _(),
    s = J.getExtension("vscode.git"),
    i = () => {
      s.activate().then(n => {
        let a = p => {
          if (p) {
            let c = n.getAPI(1);
            o.add(_t(c)), o.add(new Ee(c)), o.add(new fe(c, r.globalState, t, e)), o.add(c.registerPushErrorHandler(new ge(e))), o.add(c.registerRemoteSourcePublisher(new Te(c))), o.add(c.registerSourceControlHistoryItemDetailsProvider(new Q(c, t))), o.add(new be(c)), Gs(c, o), Qe.executeCommand("setContext", "git-base.gitEnabled", !0);
          } else o.dispose();
        };
        o.add(n.onDidChangeEnablement(a)), a(n.enabled);
      });
    };
  if (s) i();else {
    let n = J.onDidChange(() => {
      !s && J.getExtension("vscode.git") && (s = J.getExtension("vscode.git"), i(), n.dispose());
    });
    o.add(n);
  }
  return o;
}
export { xi as activate };