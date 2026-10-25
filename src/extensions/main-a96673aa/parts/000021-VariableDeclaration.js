var Ni = class {
    get description() {
      return "";
    }
    get alwaysShow() {
      return !0;
    }
  },
  Wr = class extends Ni {
    get label() {
      return c.l10n.t("{0} Create new branch...", "$(plus)");
    }
  },
  Wn = class extends Ni {
    get label() {
      return c.l10n.t("{0} Create new branch from...", "$(plus)");
    }
  },
  Kn = class extends Ni {
    get label() {
      return c.l10n.t("{0} Checkout detached...", "$(debug-disconnect)");
    }
  },
  Kr = class {
    constructor(e) {
      this.refType = e;
    }
    get kind() {
      return c.QuickPickItemKind.Separator;
    }
    get label() {
      switch (this.refType) {
        case L.Head:
          return c.l10n.t("branches");
        case L.RemoteHead:
          return c.l10n.t("remote branches");
        case L.Tag:
          return c.l10n.t("tags");
        default:
          return "";
      }
    }
  },
  Fi = class {
    constructor(e) {
      this.worktree = e;
    }
    get label() {
      return `$(list-tree) ${this.worktree.name}`;
    }
    get description() {
      return this.worktree.path;
    }
  },
  tt = class {
    constructor(e) {
      this.ref = e;
    }
    get label() {
      switch (this.ref.type) {
        case L.Head:
          return `$(git-branch) ${this.ref.name ?? this.shortCommit}`;
        case L.RemoteHead:
          return `$(cloud) ${this.ref.name ?? this.shortCommit}`;
        case L.Tag:
          return `$(tag) ${this.ref.name ?? this.shortCommit}`;
        default:
          return "";
      }
    }
    get description() {
      if (this.ref.commitDetails?.commitDate) return Mt(this.ref.commitDetails.commitDate, !0, !0);
      switch (this.ref.type) {
        case L.Head:
          return this.shortCommit;
        case L.RemoteHead:
          return c.l10n.t("Remote branch at {0}", this.shortCommit);
        case L.Tag:
          return c.l10n.t("Tag at {0}", this.shortCommit);
        default:
          return "";
      }
    }
    get detail() {
      if (this.ref.commitDetails?.authorName && this.ref.commitDetails?.message) return `${this.ref.commitDetails?.authorName}$(circle-small-filled)${this.ref.commitDetails?.message}`;
    }
    get refId() {
      switch (this.ref.type) {
        case L.Head:
          return `refs/heads/${this.ref.name}`;
        case L.RemoteHead:
          return `refs/remotes/${this.ref.remote}/${this.ref.name}`;
        case L.Tag:
          return `refs/tags/${this.ref.name}`;
        default:
          return "";
      }
    }
    get refName() {
      return this.ref.name;
    }
    get refRemote() {
      return this.ref.remote;
    }
    get shortCommit() {
      return (this.ref.commit || "").substr(0, 8);
    }
    get buttons() {
      return this._buttons;
    }
    set buttons(e) {
      this._buttons = e;
    }
  },
  di = class extends tt {
    constructor(t) {
      super(t);
      this.ref = t;
    }
    get description() {
      let t = [];
      return typeof this.ref.behind == "number" && typeof this.ref.ahead == "number" && t.push(`${this.ref.behind}\u2193 ${this.ref.ahead}\u2191`), this.ref.commitDetails?.commitDate && t.push(Mt(this.ref.commitDetails.commitDate, !0, !0)), t.length > 0 ? t.join("$(circle-small-filled)") : this.shortCommit;
    }
  },
  jr = class extends di {
    async run(e, t) {
      if (!this.ref.name) return;
      let r = c.workspace.getConfiguration("git", c.Uri.file(e.root)).get("pullBeforeCheckout", !1) === !0,
        o = t?.detached ? this.ref.commit ?? this.ref.name : this.ref.name;
      await e.checkout(o, {
        ...t,
        pullBeforeCheckout: r
      });
    }
  },
  jn = class extends jr {
    get label() {
      return `$(lock) ${this.ref.name ?? this.shortCommit}`;
    }
  },
  Jn = class extends tt {
    async run(e, t) {
      if (!this.ref.name) return;
      if (t?.detached) {
        await e.checkout(this.ref.commit ?? this.ref.name, t);
        return;
      }
      let i = await e.findTrackingBranches(this.ref.name);
      i.length > 0 ? await e.checkout(i[0].name, t) : await e.checkoutTracking(this.ref.name, t);
    }
  },
  Vn = class extends tt {
    async run(e, t) {
      this.ref.name && (await e.checkout(this.ref.name, t));
    }
  },
  Li = class extends di {
    async run(e, t) {
      if (this.ref.type === L.Head && this.refName) await e.deleteBranch(this.refName, t);else if (this.ref.type === L.RemoteHead && this.refRemote && this.refName) {
        let i = this.refName.substring(this.refRemote.length + 1);
        await e.deleteRemoteRef(this.refRemote, i, {
          force: t
        });
      }
    }
  },
  Jr = class extends tt {
    async run(e) {
      this.ref.name && (await e.deleteTag(this.ref.name));
    }
  },
  Vr = class extends tt {
    get description() {
      return c.l10n.t("Remote tag at {0}", this.shortCommit);
    }
    async run(e, t) {
      this.ref.name && (await e.deleteRemoteRef(t, this.ref.name));
    }
  },
  zr = class extends Fi {
    async run(e) {
      if (this.worktree.path) try {
        await e.deleteWorktree(this.worktree.path);
      } catch (t) {
        if (t.gitErrorCode === T.WorktreeContainsChanges) {
          let i = c.l10n.t("Force Delete"),
            r = c.l10n.t("The worktree contains modified or untracked files. Do you want to force delete?");
          (await c.window.showWarningMessage(r, {
            modal: !0
          }, i)) === i && (await e.deleteWorktree(this.worktree.path, {
            force: !0
          }));
        }
      }
    }
  },
  ci = class extends di {
    async run(e) {
      (this.ref.name || this.ref.commit) && (await e.merge(this.ref.name ?? this.ref.commit));
    }
  },
  ui = class extends di {
    async run(e) {
      this.ref?.name && (await e.rebase(this.ref.name));
    }
  },
  zn = class extends ui {
    get description() {
      return "(upstream)";
    }
  },
  qn = class {
    constructor(e) {
      this.repository = e;
    }
    get label() {
      return "HEAD";
    }
    get description() {
      return (this.repository.HEAD && this.repository.HEAD.commit || "").substr(0, 8);
    }
    get alwaysShow() {
      return !0;
    }
    get refName() {
      return "HEAD";
    }
  },
  qr = class {
    constructor(e) {
      this.cc = e;
    }
    get label() {
      return "$(plus) " + c.l10n.t("Add a new remote...");
    }
    get description() {
      return "";
    }
    get alwaysShow() {
      return !0;
    }
    async run(e) {
      await this.cc.addRemote(e);
    }
  },
  Gi = class {
    constructor(e, t) {
      this.repository = e;
      this.remote = t;
    }
    get label() {
      return `$(cloud) ${this.remote.name}`;
    }
    get description() {
      return this.remote.fetchUrl;
    }
    get remoteName() {
      return this.remote.name;
    }
    async run() {
      await this.repository.fetch({
        remote: this.remote.name
      });
    }
  },
  Qn = class {
    constructor(e) {
      this.repository = e;
    }
    get label() {
      return c.l10n.t("{0} Fetch all remotes", "$(cloud-download)");
    }
    async run() {
      await this.repository.fetch({
        all: !0
      });
    }
  },
  Hi = class {
    constructor(e) {
      this.path = e;
    }
    get label() {
      return `$(repo) ${Zn(this.path)}`;
    }
    get description() {
      return this.path;
    }
  },
  Qr = class {
    constructor(e) {
      this.stash = e;
    }
    get label() {
      return `#${this.stash.index}: ${this.stash.description}`;
    }
    get description() {
      return this.stash.branchName;
    }
  },
  Pl = [];
function R(n, e = {}) {
  return (t, i, r) => {
    if (typeof r.value != "function") throw new Error("not supported");
    Pl.push({
      commandId: n,
      key: i,
      method: r.value,
      options: e
    });
  };
}
async function Dl(n) {
  let t = n.filter(h => h instanceof Q).filter(h => h.resourceGroupType === 0),
    i = h => h.type === m.BOTH_MODIFIED || h.type === m.BOTH_ADDED,
    r = h => h.type === m.DELETED_BY_THEM || h.type === m.DELETED_BY_US,
    o = t.filter(i),
    s = o.map(h => la(h.resourceUri.fsPath, /^<{7}\s|^={7}$|^>{7}\s/)),
    a = await Promise.all(s),
    l = o.filter((h, p) => !a[p]),
    u = t.filter(h => r(h)),
    d = [...t.filter(h => !i(h) && !r(h)), ...o.filter((h, p) => a[p])];
  return {
    merge: t,
    resolved: l,
    unresolved: d,
    deletionConflicts: u
  };
}
async function Qd(n, e = !1) {
  let t = c.workspace.getConfiguration("git"),
    i = t.get("checkoutType"),
    r = t.get("showReferenceDetails") === !0,
    o;
  i === "all" || !i || i.length === 0 ? o = ["local", "remote", "tags"] : typeof i == "string" ? o = [i] : o = i, e && (o = o.filter(d => d !== "tags"));
  let s = await n.getRefs({
      includeCommitDetails: r
    }),
    a = o.map(d => Xd(n, d)).filter(d => !!d),
    l = await Yd(n);
  return new Xn(n, a, l, e).processRefs(s);
}
async function Yd(n) {
  let e = new Map(),
    t = async i => (await El(i)).map(r => ({
      iconPath: new c.ThemeIcon(r.icon),
      tooltip: r.label,
      actual: r
    }));
  for (let i of n.remotes) {
    if (i.fetchUrl) {
      let r = e.get(i.fetchUrl) ?? [];
      r.push(...(await t(i.fetchUrl))), e.set(i.fetchUrl, r);
    }
    if (i.pushUrl && i.pushUrl !== i.fetchUrl) {
      let r = e.get(i.pushUrl) ?? [];
      r.push(...(await t(i.pushUrl))), e.set(i.pushUrl, r);
    }
  }
  return e;
}
var Ue = class {
    constructor(e, t = tt) {
      this.type = e;
      this.ctor = t;
      this.refs = [];
    }
    get items() {
      let e = this.refs.map(t => new this.ctor(t));
      return e.length === 0 ? e : [new Kr(this.type), ...e];
    }
    processRef(e) {
      return !e.name && !e.commit || e.type !== this.type ? !1 : (this.refs.push(e), !0);
    }
  },
  At = class {
    constructor(e, t, i = {}) {
      this.repository = e;
      this.processors = t;
      this.options = i;
    }
    processRefs(e) {
      let t = this.getRefsToSkip();
      for (let r of e) if (!(r.name && t.includes(r.name))) {
        for (let o of this.processors) if (o.processRef(r)) break;
      }
      let i = [];
      for (let r of this.processors) i.push(...r.items);
      return i;
    }
    getRefsToSkip() {
      let e = ["origin/HEAD"];
      return this.options.skipCurrentBranch && this.repository.HEAD?.name && e.push(this.repository.HEAD.name), this.options.skipCurrentBranchRemote && this.repository.HEAD?.upstream && e.push(`${this.repository.HEAD.upstream.remote}/${this.repository.HEAD.upstream.name}`), e;
    }
  },
  Yn = class extends Ue {
    constructor(t) {
      super(L.Head);
      this.repository = t;
    }
    get items() {
      let t = this.refs.map(i => this.repository.isBranchProtected(i) ? new jn(i) : new jr(i));
      return t.length === 0 ? t : [new Kr(this.type), ...t];
    }
  },
  Xn = class extends At {
    constructor(t, i, r, o = !1) {
      super(t, i);
      this.buttons = r;
      this.detached = o;
      let s = t.remotes.find(l => l.pushUrl === t.HEAD?.remote || l.fetchUrl === t.HEAD?.remote) ?? t.remotes[0],
        a = s?.pushUrl ?? s?.fetchUrl;
      a && (this.defaultButtons = r.get(a));
    }
    processRefs(t) {
      for (let r of t) if (!(!this.detached && r.name === "origin/HEAD")) {
        for (let o of this.processors) if (o.processRef(r)) break;
      }
      let i = [];
      for (let r of this.processors) for (let o of r.items) {
        if (!(o instanceof tt)) {
          i.push(o);
          continue;
        }
        if (o.refRemote) {
          let s = this.repository.remotes.find(l => l.name === o.refRemote),
            a = [];
          s?.pushUrl && a.push(...(this.buttons.get(s.pushUrl) ?? [])), s?.fetchUrl && s.fetchUrl !== s.pushUrl && a.push(...(this.buttons.get(s.fetchUrl) ?? [])), a.length && (o.buttons = a);
        } else o.buttons = this.defaultButtons;
        i.push(o);
      }
      return i;
    }
  };
function Xd(n, e) {
  switch (e) {
    case "local":
      return new Yn(n);
    case "remote":
      return new Ue(L.RemoteHead, Jn);
    case "tags":
      return new Ue(L.Tag, Vn);
    default:
      return;
  }
}
function Zn(n) {
  let e = c.workspace.getWorkspaceFolder(c.Uri.file(n));
  return e?.uri.toString() === n ? e.name : X.basename(n);
}
function $n(n, e) {
  return Zn(n).localeCompare(Zn(e));
}
function $r(n, e) {
  return n && n.trim().replace(/^-+/, "").replace(/^\.|\/\.|\.\.|~|\^|:|\/$|\.lock$|\.lock\/|\\|\*|\s|^\s*$|\.$|\[|\]$/g, e);
}
function xl(n) {
  return n = n.trim(), n && n.replace(/^\.|\/\.|\.\.|~|\^|:|\/$|\.lock$|\.lock\/|\\|\*|\s|^\s*$|\.$|\[|\]$/g, "-");
}
var es = class {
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
};
async function Zd(n, e) {
  let t = c.workspace.getConfiguration("git", c.Uri.file(n.root)),
    i = t.get("diagnosticsCommitHook.Enabled", !1) === !0,
    r = t.get("diagnosticsCommitHook.Sources", {
      "*": "error"
    });
  if (!i) return !0;
  let o = [];
  n.indexGroup.resourceStates.length > 0 ? o.push(...n.indexGroup.resourceStates.map(p => p.resourceUri)) : e.all === "tracked" ? o.push(...n.workingTreeGroup.resourceStates.filter(p => p.type !== m.UNTRACKED && p.type !== m.IGNORED).map(p => p.resourceUri)) : (o.push(...n.workingTreeGroup.resourceStates.map(p => p.resourceUri)), o.push(...n.untrackedGroup.resourceStates.map(p => p.resourceUri)));
  let a = c.languages.getDiagnostics().filter(([p, f]) => p.scheme !== "file" || !o.find(y => z(y.fsPath, p.fsPath)) ? !1 : f.find(y => !y.source || Object.keys(r).includes(y.source) && r[y.source] === "none" ? !1 : !!(Object.keys(r).includes(y.source) && y.severity <= No(r[y.source]) || Object.keys(r).includes("*") && y.severity <= No(r["*"]))));
  if (a.length === 0) return !0;
  let l = c.l10n.t("Commit Anyway"),
    u = c.l10n.t("View Problems"),
    d = a.length === 1 ? c.l10n.t(`The following file has unresolved diagnostics: '{0}'.

How would you like to proceed?`, X.basename(a[0][0].fsPath)) : c.l10n.t(`There are {0} files that have unresolved diagnostics.

How would you like to proceed?`, a.length),
    h = await c.window.showWarningMessage(d, {
      modal: !0
    }, l, u);
  return h === l ? !0 : (h === u && c.commands.executeCommand("workbench.panel.markers.view.focus"), !1);
}