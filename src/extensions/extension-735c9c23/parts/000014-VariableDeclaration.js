var uI = "https://vscode.dev/redirect",
  hI = "9188040d-6c67-4c5b-b112-36a304b66dad",
  pI = "f8cdef31-a31e-4b4a-93e4-5f571e91255a",
  to = class r {
    constructor(e, t, n, o, i, s = Re.AzureCloud) {
      this._context = e;
      this._telemetryReporter = t;
      this._logger = n;
      this._uriHandler = o;
      this._publicClientManager = i;
      this._env = s;
      this._eventBufferer = new os();
      this._onDidChangeSessionsEmitter = new me.EventEmitter();
      this.onDidChangeSessions = this._onDidChangeSessionsEmitter.event;
      this._disposables = e.subscriptions;
      let a = this._eventBufferer.wrapEvent(this._publicClientManager.onDidAccountsChange, (c, l) => {
        if (!c) return l;
        let d = {
          added: [...(c.added ?? []), ...(l.added ?? [])],
          deleted: [...(c.deleted ?? []), ...(l.deleted ?? [])],
          changed: [...(c.changed ?? []), ...(l.changed ?? [])]
        };
        return {
          added: Array.from(new Map(d.added.map(g => [g.username, g])).values()),
          deleted: Array.from(new Map(d.deleted.map(g => [g.username, g])).values()),
          changed: Array.from(new Map(d.changed.map(g => [g.username, g])).values())
        };
      }, {
        added: new Array(),
        deleted: new Array(),
        changed: new Array()
      })(c => this._handleAccountChange(c));
      this._disposables.push(this._onDidChangeSessionsEmitter, a);
    }
    static async create(e, t, n, o, i = Re.AzureCloud) {
      let s = await rs.create(e.secrets, n, i.name);
      e.subscriptions.push(s);
      let a = new r(e, t, n, o, s, i);
      return await a.initialize(), a;
    }
    async _migrateSessions() {
      let t = await new hr("microsoft.login.keylist", this._context).getAll(o => (o.endpoint ||= Re.AzureCloud.activeDirectoryEndpointUrl, o.endpoint === this._env.activeDirectoryEndpointUrl));
      this._context.globalState.update("msalMigration", !0);
      let n = new Map();
      for (let o of t) {
        let i = new Jr(o.scope.split(" ")),
          s = `${i.clientId}:${i.tenant}`;
        n.has(s) || n.set(s, {
          clientId: i.clientId,
          tenant: i.tenant,
          refreshTokens: []
        }), n.get(s).refreshTokens.push(o.refreshToken);
      }
      for (let {
        clientId: o,
        refreshTokens: i
      } of n.values()) await this._publicClientManager.getOrCreate(o, i);
    }
    async initialize() {
      this._context.globalState.get("msalMigration", !1) || (await this._migrateSessions());
      for (let e of this._publicClientManager.getAll()) for (let t of e.accounts) {
        if (!t.idTokenClaims?.tid) continue;
        let n = t.idTokenClaims.tid,
          o = n === hI || n === pI ? "msa" : "aad";
        this._telemetryReporter.sendAccountEvent([], o);
      }
    }
    _handleAccountChange({
      added: e,
      changed: t,
      deleted: n
    }) {
      this._logger.debug(`[_handleAccountChange] added: ${e.length}, changed: ${t.length}, deleted: ${n.length}`), this._onDidChangeSessionsEmitter.fire({
        added: e.map(this.sessionFromAccountInfo),
        changed: t.map(this.sessionFromAccountInfo),
        removed: n.map(this.sessionFromAccountInfo)
      });
    }
    async getSessions(e, t) {
      let n = e === void 0,
        o = new Jr(e);
      if (this._logger.info("[getSessions]", n ? "[all]" : `[${o.scopeStr}]`, "starting"), n) {
        let a = new Map();
        for (let l of this._publicClientManager.getAll()) for (let d of l.accounts) a.has(d.homeAccountId) || a.set(d.homeAccountId, this.sessionFromAccountInfo(d));
        let c = Array.from(a.values());
        return this._logger.info("[getSessions] [all]", `returned ${c.length} session(s)`), c;
      }
      let i = await this._publicClientManager.getOrCreate(o.clientId),
        s = await this.getAllSessionsForPca(i, o, t?.account);
      return this._logger.info(`[getSessions] [${o.scopeStr}] returned ${s.length} session(s)`), s;
    }
    async createSession(e, t) {
      let n = new Jr(e);
      this._logger.info("[createSession]", `[${n.scopeStr}]`, "starting");
      let o = await this._publicClientManager.getOrCreate(n.clientId),
        i,
        s = me.l10n.t("Yes"),
        a = me.l10n.t("No"),
        c = async m => {
          if (i === void 0) return;
          let A = i ? me.l10n.t("Having trouble logging in? Would you like to try a different way? ({0})", m) : me.l10n.t("You have not yet finished authorizing this extension to use your Microsoft Account. Would you like to try a different way? ({0})", m);
          if ((await me.window.showWarningMessage(A, s, a)) !== s) throw new me.CancellationError();
        },
        l = typeof process < "u" && typeof process?.versions?.node == "string",
        d = Hm({
          extensionHost: l ? this._context.extension.extensionKind === me.ExtensionKind.UI ? 2 : 1 : 0
        }),
        u = new URL(n.tenant, this._env.activeDirectoryEndpointUrl).toString(),
        g;
      for (let m of d) {
        if (m !== d[0]) try {
          await c(m.label);
        } finally {
          this._telemetryReporter.sendLoginFailedEvent();
        }
        try {
          let A = await m.trigger({
              cachedPca: o,
              authority: u,
              scopes: n.scopesToSend,
              loginHint: t.account?.label,
              windowHandle: me.window.nativeHandle ? Buffer.from(me.window.nativeHandle) : void 0,
              logger: this._logger,
              uriHandler: this._uriHandler
            }),
            C = this.sessionFromAuthenticationResult(A, n.originalScopes);
          return this._telemetryReporter.sendLoginEvent(C.scopes), this._logger.info("[createSession]", `[${n.scopeStr}]`, "returned session"), C;
        } catch (A) {
          if (g = A, A instanceof Ae || A?.errorCode === le.userCanceled) throw this._telemetryReporter.sendLoginFailedEvent(), A;
          A instanceof me.CancellationError && (i = !0);
        }
      }
      throw this._telemetryReporter.sendLoginFailedEvent(), g ?? new Error("No auth flow succeeded");
    }
    async removeSession(e) {
      this._logger.info("[removeSession]", e, "starting");
      let t = new Array();
      for (let o of this._publicClientManager.getAll()) {
        let i = o.accounts;
        for (let s of i) s.homeAccountId === e && (this._telemetryReporter.sendLogoutEvent(), t.push(o.removeAccount(s)), this._logger.info(`[removeSession] [${e}] [${o.clientId}] removing session...`));
      }
      if (!t.length) {
        this._logger.info("[removeSession]", e, "session not found");
        return;
      }
      let n = await Promise.allSettled(t);
      for (let o of n) o.status === "rejected" && (this._telemetryReporter.sendLogoutFailedEvent(), this._logger.error("[removeSession]", e, "error removing session", o.reason));
      this._logger.info("[removeSession]", e, `attempted to remove ${t.length} sessions`);
    }
    async getAllSessionsForPca(e, t, n) {
      let o = n ? e.accounts.filter(c => c.homeAccountId === n.id) : e.accounts,
        i = new Map();
      for (let c of o) {
        let l = i.get(c.homeAccountId) || [];
        l.push(c), i.set(c.homeAccountId, l);
      }
      o = Array.from(i.values()).map(c => {
        if (c.length === 1) return c[0];
        if (t.tenantId) {
          let l = c.find(d => d.tenantId === t.tenantId);
          if (l) return l;
        }
        return c.find(l => l.tenantId === l.idTokenClaims?.tid) || c[0];
      });
      let s = new URL(t.tenant, this._env.activeDirectoryEndpointUrl).toString(),
        a = [];
      return this._eventBufferer.bufferEventsAsync(async () => {
        for (let c of o) try {
          let l;
          t.tenantId ? c.tenantId !== t.tenantId && (l = !0) : c.tenantId !== c.idTokenClaims?.tid && (l = !0);
          let d = await e.acquireTokenSilent({
            account: c,
            authority: s,
            scopes: t.scopesToSend,
            redirectUri: uI,
            forceRefresh: l
          });
          a.push(this.sessionFromAuthenticationResult(d, t.originalScopes));
        } catch {
          continue;
        }
        return a;
      });
    }
    sessionFromAuthenticationResult(e, t) {
      return {
        accessToken: e.accessToken,
        idToken: e.idToken,
        id: e.account?.homeAccountId ?? e.uniqueId,
        account: {
          id: e.account?.homeAccountId ?? e.uniqueId,
          label: e.account?.username ?? "Unknown"
        },
        scopes: t
      };
    }
    sessionFromAccountInfo(e) {
      return {
        accessToken: "1234",
        id: e.homeAccountId,
        scopes: [],
        account: {
          id: e.homeAccountId,
          label: e.username
        },
        idToken: e.idToken
      };
    }
  };
var G = require("vscode");
async function Bm(r, e) {
  let t = G.workspace.getConfiguration("microsoft-sovereign-cloud").get("environment"),
    n;
  if (!t) return;
  if (t === "custom") {
    let a = G.workspace.getConfiguration("microsoft-sovereign-cloud").get("customEnvironment");
    if (!a) {
      (await G.window.showErrorMessage(G.l10n.t("You must also specify a custom environment in order to use the custom environment auth provider."), G.l10n.t("Open settings"))) && (await G.commands.executeCommand("workbench.action.openSettingsJson", "microsoft-sovereign-cloud.customEnvironment"));
      return;
    }
    try {
      Re.add(a);
    } catch (c) {
      (await G.window.showErrorMessage(G.l10n.t("Error validating custom environment setting: {0}", c.message), G.l10n.t("Open settings"))) && (await G.commands.executeCommand("workbench.action.openSettings", "microsoft-sovereign-cloud.customEnvironment"));
      return;
    }
    n = a.name;
  } else n = t;
  let o = Re.get(n);
  if (!o) {
    await G.window.showErrorMessage(G.l10n.t("The environment `{0}` is not a valid environment.", n), G.l10n.t("Open settings"));
    return;
  }
  let i = await to.create(r, new ns(""), G.window.createOutputChannel(G.l10n.t("Microsoft Sovereign Cloud Authentication"), {
      log: !0
    }), e, o),
    s = G.authentication.registerAuthenticationProvider("microsoft-sovereign-cloud", n, i, {
      supportsMultipleAccounts: !0
    });
  return r.subscriptions.push(s), s;
}
async function qm(r, e) {
  let t = new pr();
  r.subscriptions.push(t);
  let n = await to.create(r, e, X, t);
  r.subscriptions.push(G.authentication.registerAuthenticationProvider("microsoft", "Microsoft", n, {
    supportsMultipleAccounts: !0
  }));
  let o = await Bm(r, t);
  r.subscriptions.push(G.workspace.onDidChangeConfiguration(async i => {
    i.affectsConfiguration("microsoft-sovereign-cloud") && (o?.dispose(), o = await Bm(r, t));
  }));
}
var fI = {
  getTreatmentVariable: () => {}
};
async function Gm(r, e, t) {
  return fI;
}
function Vm(r) {
  let e = ve.workspace.getConfiguration("microsoft-authentication").inspect("implementation");
  if (e?.workspaceFolderValue !== void 0) return X.info(`Acquired MSAL enablement value from 'workspaceFolderValue'. Value: ${e.workspaceFolderValue}`), e.workspaceFolderValue === "msal";
  if (e?.workspaceValue !== void 0) return X.info(`Acquired MSAL enablement value from 'workspaceValue'. Value: ${e.workspaceValue}`), e.workspaceValue === "msal";
  if (e?.globalValue !== void 0) return X.info(`Acquired MSAL enablement value from 'globalValue'. Value: ${e.globalValue}`), e.globalValue === "msal";
  let t = r.getTreatmentVariable("vscode", "microsoft.useMsal");
  return t !== void 0 ? (X.info(`Acquired MSAL enablement value from 'exp'. Value: ${t}`), t) : (X.info("Acquired MSAL enablement value from default. Value: false"), !0);
}
var as;
async function gI(r) {
  let e = new eo(""),
    t = await Gm(r, e, ve.env.uriScheme !== "vscode");
  as = Vm(t);
  let n = ve.workspace.getConfiguration("microsoft-authentication").get("clientIdVersion", "v1");
  r.subscriptions.push(ve.workspace.onDidChangeConfiguration(async i => {
    if (!i.affectsConfiguration("microsoft-authentication") || as === Vm(t) && n === ve.workspace.getConfiguration("microsoft-authentication").get("clientIdVersion", "v1")) return;
    let s = ve.l10n.t("Reload");
    (await ve.window.showInformationMessage("Reload required", {
      modal: !0,
      detail: ve.l10n.t("Microsoft Account configuration has been changed.")
    }, s)) === s && ve.commands.executeCommand("workbench.action.reloadWindow");
  }));
  let o = typeof process < "u" && typeof process?.versions?.node == "string";
  as && o ? await qm(r, e) : await Jc(r, e.telemetryReporter);
}
function EI() {
  as ? void 0 : void 0;
}
0 && (module.exports = {
  activate,
  deactivate
});