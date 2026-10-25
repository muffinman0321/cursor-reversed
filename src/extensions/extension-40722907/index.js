"use strict";

var l = Object.defineProperty;
var S = Object.getOwnPropertyDescriptor;
var q = Object.getOwnPropertyNames;
var C = Object.prototype.hasOwnProperty;
var Q = (i, e) => {
    for (var r in e) l(i, r, {
      get: e[r],
      enumerable: !0
    });
  },
  M = (i, e, r, o) => {
    if (e && typeof e == "object" || typeof e == "function") for (let t of q(e)) !C.call(i, t) && t !== r && l(i, t, {
      get: () => e[t],
      enumerable: !(o = S(e, t)) || o.enumerable
    });
    return i;
  };
var V = i => M(l({}, "__esModule", {
    value: !0
  }), i),
  R = (i, e, r, o) => {
    for (var t = o > 1 ? void 0 : o ? S(e, r) : e, n = i.length - 1, s; n >= 0; n--) (s = i[n]) && (t = (o ? s(e, r, t) : s(t)) || t);
    return o && t && l(e, r, t), t;
  };
var L = {};
Q(L, {
  activate: () => T
});
module.exports = V(L);
var h = require("vscode");
var u = require("vscode");
function v(i) {
  return {
    dispose: i
  };
}
function g(i) {
  return i.then(() => {});
}
var O;
(o => {
  function i(t, n) {
    return typeof t == "string" && (t = r(t)), typeof n == "string" && (n = r(n)), t.major > n.major ? 1 : t.major < n.major ? -1 : t.minor > n.minor ? 1 : t.minor < n.minor ? -1 : t.patch > n.patch ? 1 : t.patch < n.patch ? -1 : t.pre === void 0 && n.pre !== void 0 ? 1 : t.pre !== void 0 && n.pre === void 0 ? -1 : t.pre !== void 0 && n.pre !== void 0 ? t.pre.localeCompare(n.pre) : 0;
  }
  o.compare = i;
  function e(t, n, s, a) {
    return {
      major: typeof t == "string" ? parseInt(t, 10) : t,
      minor: typeof n == "string" ? parseInt(n, 10) : n,
      patch: s == null ? 0 : typeof s == "string" ? parseInt(s, 10) : s,
      pre: a
    };
  }
  o.from = e;
  function r(t) {
    let [n, s] = t.split("-"),
      [a, c, d] = n.split(".");
    return e(a, c, d, s);
  }
  o.fromString = r;
})(O ||= {});
function w(i) {
  return x((e, r) => {
    let o = `$debounce$${r}`;
    return function (...t) {
      clearTimeout(this[o]), this[o] = setTimeout(() => e.apply(this, t), i);
    };
  });
}
var D = x(F);
function F(i, e) {
  let r = `$throttle$current$${e}`,
    o = `$throttle$next$${e}`,
    t = function (...n) {
      if (this[o]) return this[o];
      if (this[r]) return this[o] = g(this[r]).then(() => (this[o] = void 0, t.apply(this, n))), this[o];
      this[r] = i.apply(this, n);
      let s = () => this[r] = void 0;
      return g(this[r]).then(s, s), this[r];
    };
  return t;
}
function x(i) {
  return (e, r, o) => {
    let t = null,
      n = null;
    if (typeof o.value == "function" ? (t = "value", n = o.value) : typeof o.get == "function" && (t = "get", n = o.get), !n || !t) throw new Error("not supported");
    o[t] = i(n, r);
  };
}
async function A(i) {
  let e = [],
    r = await new Promise(o => {
      e.push(i.onDidAccept(() => o(i.selectedItems[0])), i.onDidHide(() => o(void 0))), i.show();
    });
  return i.hide(), e.forEach(o => o.dispose()), r;
}
var p = class {
  constructor(e) {
    this.provider = e;
    this.disposables = [];
    this.isDisposed = !1;
  }
  dispose() {
    this.disposables.forEach(e => e.dispose()), this.disposables = [], this.quickpick = void 0, this.isDisposed = !0;
  }
  ensureQuickPick() {
    this.quickpick || (this.quickpick = u.window.createQuickPick(), this.disposables.push(this.quickpick), this.quickpick.ignoreFocusOut = !0, this.disposables.push(this.quickpick.onDidHide(() => this.dispose())), this.provider.supportsQuery ? (this.quickpick.placeholder = this.provider.placeholder ?? u.l10n.t("Repository name (type to search)"), this.disposables.push(this.quickpick.onDidChangeValue(this.onDidChangeValue, this))) : this.quickpick.placeholder = this.provider.placeholder ?? u.l10n.t("Repository name"));
  }
  onDidChangeValue() {
    this.query();
  }
  async query() {
    try {
      if (this.isDisposed) return;
      this.ensureQuickPick(), this.quickpick.busy = !0, this.quickpick.show();
      let e = (await this.provider.getRemoteSources(this.quickpick?.value)) || [];
      if (this.isDisposed) return;
      e.length === 0 ? this.quickpick.items = [{
        label: u.l10n.t("No remote repositories found."),
        alwaysShow: !0
      }] : this.quickpick.items = e.map(r => ({
        label: r.icon ? `$(${r.icon}) ${r.name}` : r.name,
        description: r.description || (typeof r.url == "string" ? r.url : r.url[0]),
        detail: r.detail,
        remoteSource: r,
        alwaysShow: !0
      }));
    } catch (e) {
      this.quickpick.items = [{
        label: u.l10n.t("{0} Error: {1}", "$(error)", e.message),
        alwaysShow: !0
      }], console.error(e);
    } finally {
      this.isDisposed || (this.quickpick.busy = !1);
    }
  }
  async pick() {
    return await this.query(), this.isDisposed ? void 0 : (await A(this.quickpick))?.remoteSource;
  }
};
R([w(300)], p.prototype, "onDidChangeValue", 1), R([D], p.prototype, "query", 1);
async function E(i, e) {
  let r = i.getRemoteProviders(),
    o = [];
  for (let t of r) {
    let n = await t.getRemoteSourceActions?.(e);
    n?.length && o.push(...n);
  }
  return o;
}
async function y(i, e = {}) {
  let r = u.window.createQuickPick();
  if (r.ignoreFocusOut = !0, r.title = e.title, e.providerName) {
    let c = i.getRemoteProviders().filter(d => d.name === e.providerName)[0];
    if (c) return await I(c, e);
  }
  let o = i.getRemoteProviders().map(c => ({
      label: (c.icon ? `$(${c.icon}) ` : "") + (e.providerLabel ? e.providerLabel(c) : c.name),
      alwaysShow: !0,
      provider: c
    })),
    t = [];
  if (e.showRecentSources) for (let {
    provider: c
  } of o) {
    let d = ((await c.getRecentRemoteSources?.()) ?? []).map(m => ({
      ...m,
      label: (m.icon ? `$(${m.icon}) ` : "") + m.name,
      url: typeof m.url == "string" ? m.url : m.url[0]
    }));
    t.push(...d);
  }
  let n = [{
    kind: u.QuickPickItemKind.Separator,
    label: u.l10n.t("remote sources")
  }, ...o, {
    kind: u.QuickPickItemKind.Separator,
    label: u.l10n.t("recently opened")
  }, ...t.sort((c, d) => d.timestamp - c.timestamp)];
  r.placeholder = e.placeholder ?? (o.length === 0 ? u.l10n.t("Provide repository URL") : u.l10n.t("Provide repository URL or pick a repository source."));
  let s = c => {
    if (c) {
      let d = (typeof e.urlLabel == "string" ? e.urlLabel : e.urlLabel?.(c)) ?? u.l10n.t("URL");
      r.items = [{
        label: d,
        description: c,
        alwaysShow: !0,
        url: c
      }, ...n];
    } else r.items = n;
  };
  r.onDidChangeValue(s), s();
  let a = await A(r);
  if (a) {
    if (a.url) return a.url;
    if (a.provider) return await I(a.provider, e);
  }
}
async function I(i, e = {}) {
  let r = new p(i),
    o = await r.pick();
  r.dispose();
  let t;
  if (o && (typeof o.url == "string" ? t = o.url : o.url.length > 0 && (t = await u.window.showQuickPick(o.url, {
    ignoreFocusOut: !0,
    placeHolder: u.l10n.t("Choose a URL to clone from.")
  }))), !t || !e.branch) return t;
  if (!i.getBranches) return {
    url: t
  };
  let n = await i.getBranches(t);
  if (!n) return {
    url: t
  };
  let s = await u.window.showQuickPick(n, {
    placeHolder: u.l10n.t("Branch name")
  });
  return s ? {
    url: t,
    branch: s
  } : {
    url: t
  };
}
var f = class {
  constructor(e) {
    this._model = e;
  }
  pickRemoteSource(e) {
    return y(this._model, e);
  }
  getRemoteSourceActions(e) {
    return E(this._model, e);
  }
  registerRemoteSourceProvider(e) {
    return this._model.registerRemoteSourceProvider(e);
  }
};
function _(i) {
  let e = [];
  return e.push(h.commands.registerCommand("git-base.api.getRemoteSources", r => {
    if (i.model) return y(i.model, r);
  })), h.Disposable.from(...e);
}
var $ = require("vscode");
var P = class {
  constructor(e) {
    this.enabled = !1;
    this._onDidChangeEnablement = new $.EventEmitter();
    this.onDidChangeEnablement = this._onDidChangeEnablement.event;
    this._model = void 0;
    e && (this.enabled = !0, this._model = e);
  }
  set model(e) {
    this._model = e;
    let r = !!e;
    this.enabled !== r && (this.enabled = r, this._onDidChangeEnablement.fire(this.enabled));
  }
  get model() {
    return this._model;
  }
  getAPI(e) {
    if (!this._model) throw new Error("Git model not found");
    if (e !== 1) throw new Error(`No API version ${e} found.`);
    return new f(this._model);
  }
};
var b = require("vscode");
var k = class {
  constructor() {
    this.remoteSourceProviders = new Set();
    this._onDidAddRemoteSourceProvider = new b.EventEmitter();
    this.onDidAddRemoteSourceProvider = this._onDidAddRemoteSourceProvider.event;
    this._onDidRemoveRemoteSourceProvider = new b.EventEmitter();
    this.onDidRemoveRemoteSourceProvider = this._onDidRemoveRemoteSourceProvider.event;
  }
  registerRemoteSourceProvider(e) {
    return this.remoteSourceProviders.add(e), this._onDidAddRemoteSourceProvider.fire(e), v(() => {
      this.remoteSourceProviders.delete(e), this._onDidRemoveRemoteSourceProvider.fire(e);
    });
  }
  getRemoteProviders() {
    return [...this.remoteSourceProviders.values()];
  }
};
function T(i) {
  let e = new P(new k());
  return i.subscriptions.push(_(e)), e;
}
0 && (module.exports = {
  activate
});
//# sourceMappingURL=extension.js.map
