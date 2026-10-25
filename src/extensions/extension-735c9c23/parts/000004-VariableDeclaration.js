var Zr = "Network failure",
  en = class r {
    constructor(e, t, n, o, i, s) {
      this._logger = e;
      this._uriHandler = n;
      this._tokenStorage = o;
      this._telemetryReporter = i;
      this._env = s;
      this._tokens = [];
      this._refreshTimeouts = new Map();
      this._sessionChangeEmitter = new R.EventEmitter();
      this._pendingNonces = new Map();
      this._codeExchangePromises = new Map();
      this._codeVerfifiers = new Map();
      this._pendingTokensToStore = new Map();
      this._sequencer = new io();
      t.subscriptions.push(this._tokenStorage.onDidChangeInOtherWindow(c => this.checkForUpdates(c))), t.subscriptions.push(R.window.onDidChangeWindowState(async c => c.focused && (await this.storePendingTokens())));
      let a = new so();
      a.cancelAndSet(() => !R.window.state.focused && this.storePendingTokens(), 18e6 + Math.floor(Math.random() * 3e4)), t.subscriptions.push(a);
    }
    static {
      this.REFRESH_TIMEOUT_MODIFIER = 1e3 * 2 / 3;
    }
    static {
      this.POLLING_CONSTANT = 1e3 * 60 * 30;
    }
    async initialize() {
      this._logger.trace("Reading sessions from secret storage...");
      let e = await this._tokenStorage.getAll(o => this.sessionMatchesEndpoint(o));
      this._logger.trace(`Got ${e.length} stored sessions`);
      let t = e.map(async o => {
          this._logger.trace(`[${o.scope}] '${o.id}' Read stored session`);
          let i = o.scope.split(" "),
            s = {
              scopes: i,
              scopeStr: o.scope,
              scopesToSend: i.filter(a => !a.startsWith("VSCODE_")).join(" "),
              clientId: this.getClientId(i),
              tenant: this.getTenantId(i)
            };
          try {
            await this.refreshToken(o.refreshToken, s, o.id);
          } catch (a) {
            a.message === Zr ? this._tokens.push({
              accessToken: void 0,
              refreshToken: o.refreshToken,
              account: {
                ...o.account,
                type: "unknown"
              },
              scope: o.scope,
              sessionId: o.id
            }) : (R.window.showErrorMessage(R.l10n.t("You have been signed out because reading stored authentication information failed.")), this._logger.error(a), await this.removeSessionByIToken({
              accessToken: void 0,
              refreshToken: o.refreshToken,
              account: {
                ...o.account,
                type: "unknown"
              },
              scope: o.scope,
              sessionId: o.id
            }));
          }
        }),
        n = await Promise.allSettled(t);
      for (let o of n) if (o.status === "rejected") {
        this._logger.error(`Failed to initialize stored data: ${o.reason}`), this.clearSessions();
        break;
      }
      for (let o of this._tokens) this._telemetryReporter.sendTelemetryEvent("account", {
        scopes: JSON.stringify(o.scope.replace(/[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}/i, "{guid}").split(" ")),
        accountType: o.account.type
      });
    }
    get onDidChangeSessions() {
      return this._sessionChangeEmitter.event;
    }
    getSessions(e, t) {
      if (!e) {
        this._logger.info("Getting sessions for all scopes...");
        let a = this._tokens.filter(c => !t?.label || c.account.label === t.label).map(c => this.convertToSessionSync(c));
        return this._logger.info(`Got ${a.length} sessions for all scopes${t ? ` for account '${t.label}'` : ""}...`), Promise.resolve(a);
      }
      let n = [...e];
      n.includes("openid") || n.push("openid"), n.includes("email") || n.push("email"), n.includes("profile") || n.push("profile"), n.includes("offline_access") || n.push("offline_access"), n = n.sort();
      let o = n.join(" "),
        s = {
          clientId: this.getClientId(e),
          originalScopes: e,
          scopes: n,
          scopeStr: o,
          scopesToSend: n.filter(a => !a.startsWith("VSCODE_")).join(" "),
          tenant: this.getTenantId(e)
        };
      return this._logger.trace(`[${s.scopeStr}] Queued getting sessions` + t ? ` for ${t?.label}` : ""), this._sequencer.queue(o, () => this.doGetSessions(s, t));
    }
    async doGetSessions(e, t) {
      this._logger.info(`[${e.scopeStr}] Getting sessions` + t ? ` for ${t?.label}` : "");
      let n = this._tokens.filter(i => i.scope === e.scopeStr).filter(i => !t?.label || i.account.label === t.label);
      if (!n.length) {
        let i;
        for (let s of this._tokens) if (s.refreshToken && !(t?.label && s.account.label !== t.label)) {
          if (e.clientId === gs && !s.scope.includes("VSCODE_CLIENT_ID")) {
            i = s;
            break;
          }
          if (e.clientId !== gs && s.scope.includes(`VSCODE_CLIENT_ID:${e.clientId}`)) {
            i = s;
            break;
          }
        }
        if (i) {
          this._logger.trace(`[${e.scopeStr}] '${i.sessionId}' Found a matching token with a different scopes '${i.scope}'. Attempting to get a new session using the existing session.`);
          try {
            let s = await this.doRefreshToken(i.refreshToken, e);
            this._sessionChangeEmitter.fire({
              added: [this.convertToSessionSync(s)],
              removed: [],
              changed: []
            }), n.push(s);
          } catch (s) {
            this._logger.error(`[${e.scopeStr}] Attempted to get a new session using the existing session with scopes '${i.scope}' but it failed due to: ${s.message ?? s}`);
          }
        }
      }
      return this._logger.info(`[${e.scopeStr}] Got ${n.length} sessions`), (await Promise.allSettled(n.map(i => this.convertToSession(i, e)))).filter(i => i.status === "fulfilled").map(i => i.value);
    }
    createSession(e, t) {
      let n = [...e];
      n.includes("openid") || n.push("openid"), n.includes("email") || n.push("email"), n.includes("profile") || n.push("profile"), n.includes("offline_access") || n.push("offline_access"), n = n.sort();
      let o = {
        originalScopes: e,
        scopes: n,
        scopeStr: n.join(" "),
        scopesToSend: n.filter(i => !i.startsWith("VSCODE_")).join(" "),
        clientId: this.getClientId(e),
        tenant: this.getTenantId(e)
      };
      return this._logger.trace(`[${o.scopeStr}] Queued creating session`), this._sequencer.queue(o.scopeStr, () => this.doCreateSession(o, t));
    }
    async doCreateSession(e, t) {
      this._logger.info(`[${e.scopeStr}] Creating session` + t ? ` for ${t?.label}` : "");
      let n = R.env.remoteName !== void 0,
        o = R.env.remoteName === void 0 && R.env.uiKind === R.UIKind.Web;
      if (o && this._env.activeDirectoryEndpointUrl !== fs) throw new Error("Sign in to non-public clouds is not supported on the web.");
      return await R.window.withProgress({
        location: R.ProgressLocation.Notification,
        title: R.l10n.t("Signing in to your account..."),
        cancellable: !0
      }, async (i, s) => {
        if (n || o) return await this.createSessionWithoutLocalServer(e, t?.label, s);
        try {
          return await this.createSessionWithLocalServer(e, t?.label, s);
        } catch (a) {
          if (this._logger.error(`[${e.scopeStr}] Error creating session: ${a}`), a.message === "Error listening to server" || a.message === "Closed" || a.message === "Timeout waiting for port") return this.createSessionWithoutLocalServer(e, t?.label, s);
          throw a;
        }
      });
    }
    async createSessionWithLocalServer(e, t, n) {
      this._logger.trace(`[${e.scopeStr}] Starting login flow with local server`);
      let o = co(),
        i = await ds(o),
        s = new URLSearchParams({
          response_type: "code",
          response_mode: "query",
          client_id: e.clientId,
          redirect_uri: ms,
          scope: e.scopesToSend,
          code_challenge_method: "S256",
          code_challenge: i
        });
      t ? s.set("login_hint", t) : s.set("prompt", "select_account");
      let a = new URL(`${e.tenant}/oauth2/v2.0/authorize?${s.toString()}`, this._env.activeDirectoryEndpointUrl).toString(),
        c = new lo(jc.join(__dirname, "../media"), a);
      await c.start();
      let l;
      try {
        R.env.openExternal(R.Uri.parse(`http://127.0.0.1:${c.port}/signin?nonce=${encodeURIComponent(c.nonce)}`));
        let {
          code: u
        } = await Xr(c.waitForOAuthResponse(), n, 1e3 * 60 * 5);
        l = u;
      } finally {
        setTimeout(() => {
          c.stop();
        }, 5e3);
      }
      let d = await this.exchangeCodeForSession(l, o, e);
      return this._logger.trace(`[${e.scopeStr}] '${d.id}' Sending change event for added session`), this._sessionChangeEmitter.fire({
        added: [d],
        removed: [],
        changed: []
      }), this._logger.info(`[${e.scopeStr}] '${d.id}' session successfully created!`), d;
    }
    async createSessionWithoutLocalServer(e, t, n) {
      this._logger.trace(`[${e.scopeStr}] Starting login flow without local server`);
      let o = await R.env.asExternalUri(R.Uri.parse(`${R.env.uriScheme}://vscode.microsoft-authentication`)),
        i = co(),
        s = new URLSearchParams(o.query);
      s.set("nonce", encodeURIComponent(i)), o = o.with({
        query: s.toString()
      });
      let a = encodeURIComponent(o.toString(!0)),
        c = co(),
        l = await ds(c),
        d = new URL(`${e.tenant}/oauth2/v2.0/authorize`, this._env.activeDirectoryEndpointUrl),
        u = new URLSearchParams({
          response_type: "code",
          client_id: encodeURIComponent(e.clientId),
          response_mode: "query",
          redirect_uri: ms,
          state: a,
          scope: e.scopesToSend,
          code_challenge_method: "S256",
          code_challenge: l
        });
      t ? u.append("login_hint", t) : u.append("prompt", "select_account"), d.search = u.toString();
      let g = R.Uri.parse(d.toString());
      R.env.openExternal(g);
      let m = this._pendingNonces.get(e.scopeStr) || [];
      this._pendingNonces.set(e.scopeStr, [...m, i]);
      let A = this._codeExchangePromises.get(e.scopeStr),
        C;
      return A || (Hc(o) ? A = this.handleCodeResponse(e) : (C = R.window.createInputBox(), A = this.handleCodeInputBox(C, c, e)), this._codeExchangePromises.set(e.scopeStr, A)), this._codeVerfifiers.set(i, c), await Xr(A, n, 1e3 * 60 * 5).finally(() => {
        this._pendingNonces.delete(e.scopeStr), this._codeExchangePromises.delete(e.scopeStr), this._codeVerfifiers.delete(i), C?.dispose();
      });
    }
    async removeSessionById(e, t = !0) {
      let n = this._tokens.findIndex(i => i.sessionId === e);
      if (n === -1) return this._logger.warn(`'${e}' Session not found to remove`), Promise.resolve(void 0);
      let o = this._tokens.splice(n, 1)[0];
      return this._logger.trace(`[${o.scope}] '${e}' Queued removing session`), this._sequencer.queue(o.scope, () => this.removeSessionByIToken(o, t));
    }
    async clearSessions() {
      this._logger.trace("Logging out of all sessions"), this._tokens = [], await this._tokenStorage.deleteAll(e => this.sessionMatchesEndpoint(e)), this._refreshTimeouts.forEach(e => {
        clearTimeout(e);
      }), this._refreshTimeouts.clear(), this._logger.trace("All sessions logged out");
    }
    async removeSessionByIToken(e, t = !0) {
      this._logger.info(`[${e.scope}] '${e.sessionId}' Logging out of session`), this.removeSessionTimeout(e.sessionId), t && (await this._tokenStorage.delete(e.sessionId));
      let n = this._tokens.findIndex(i => i.sessionId === e.sessionId);
      n !== -1 && this._tokens.splice(n, 1);
      let o = this.convertToSessionSync(e);
      return this._logger.trace(`[${e.scope}] '${e.sessionId}' Sending change event for session that was removed`), this._sessionChangeEmitter.fire({
        added: [],
        removed: [o],
        changed: []
      }), this._logger.info(`[${e.scope}] '${e.sessionId}' Logged out of session successfully!`), o;
    }
    setSessionTimeout(e, t, n, o) {
      this._logger.trace(`[${n.scopeStr}] '${e}' Setting refresh timeout for ${o} milliseconds`), this.removeSessionTimeout(e), this._refreshTimeouts.set(e, setTimeout(async () => {
        try {
          let i = await this.refreshToken(t, n, e);
          this._logger.trace(`[${n.scopeStr}] '${e}' Sending change event for session that was refreshed`), this._sessionChangeEmitter.fire({
            added: [],
            removed: [],
            changed: [this.convertToSessionSync(i)]
          }), this._logger.trace(`[${n.scopeStr}] '${e}' refresh timeout complete`);
        } catch (i) {
          i.message !== Zr && (R.window.showErrorMessage(R.l10n.t("You have been signed out because reading stored authentication information failed.")), await this.removeSessionById(e));
        }
      }, o));
    }
    removeSessionTimeout(e) {
      let t = this._refreshTimeouts.get(e);
      t && (clearTimeout(t), this._refreshTimeouts.delete(e));
    }
    convertToTokenSync(e, t, n) {
      let o;
      this._logger.trace(`[${t.scopeStr}] '${n ?? "new"}' Attempting to parse token response.`);
      try {
        e.id_token ? o = JSON.parse(ls(e.id_token.split(".")[1])) : (this._logger.warn(`[${t.scopeStr}] '${n ?? "new"}' Attempting to parse access_token instead since no id_token was included in the response.`), o = JSON.parse(ls(e.access_token.split(".")[1])));
      } catch (a) {
        throw a;
      }
      let i = `${o.tid}/${o.oid ?? o.altsecid ?? "" + o.ipd}`,
        s = n || `${i}/${Gc()}`;
      return this._logger.trace(`[${t.scopeStr}] '${s}' Token response parsed successfully.`), {
        expiresIn: e.expires_in,
        expiresAt: e.expires_in ? Date.now() + e.expires_in * 1e3 : void 0,
        accessToken: e.access_token,
        idToken: e.id_token,
        refreshToken: e.refresh_token,
        scope: t.scopeStr,
        sessionId: s,
        account: {
          label: o.preferred_username ?? o.email ?? o.unique_name ?? "user@example.com",
          id: i,
          type: o.tid === uf || o.tid === hf ? "msa" : "aad"
        }
      };
    }
    convertToSessionSync(e) {
      return {
        id: e.sessionId,
        accessToken: e.accessToken,
        idToken: e.idToken,
        account: e.account,
        scopes: e.scope.split(" ")
      };
    }
    async convertToSession(e, t) {
      if (e.accessToken && (!e.expiresAt || e.expiresAt > Date.now())) return this._logger.trace(`[${t.scopeStr}] '${e.sessionId}' Token available from cache${e.expiresAt ? `, expires in ${e.expiresAt - Date.now()} milliseconds` : ""}.`), {
        id: e.sessionId,
        accessToken: e.accessToken,
        idToken: e.idToken,
        account: e.account,
        scopes: t.originalScopes ?? t.scopes
      };
      try {
        this._logger.trace(`[${t.scopeStr}] '${e.sessionId}' Token expired or unavailable, trying refresh`);
        let n = await this.refreshToken(e.refreshToken, t, e.sessionId);
        if (n.accessToken) return {
          id: e.sessionId,
          accessToken: n.accessToken,
          idToken: n.idToken,
          account: e.account,
          scopes: t.originalScopes ?? t.scopes
        };
        throw new Error();
      } catch {
        throw new Error("Unavailable due to network problems");
      }
    }
    refreshToken(e, t, n) {
      return this._logger.trace(`[${t.scopeStr}] '${n ?? "new"}' Queued refreshing token`), this._sequencer.queue(t.scopeStr, () => this.doRefreshToken(e, t, n));
    }
    async doRefreshToken(e, t, n) {
      this._logger.trace(`[${t.scopeStr}] '${n ?? "new"}' Refreshing token`);
      let o = new URLSearchParams({
        refresh_token: e,
        client_id: t.clientId,
        grant_type: "refresh_token",
        scope: t.scopesToSend
      }).toString();
      try {
        let i = await this.fetchTokenResponse(o, t),
          s = this.convertToTokenSync(i, t, n);
        return s.expiresIn && this.setSessionTimeout(s.sessionId, s.refreshToken, t, s.expiresIn * r.REFRESH_TIMEOUT_MODIFIER), this.setToken(s, t), this._logger.trace(`[${t.scopeStr}] '${s.sessionId}' Token refresh success`), s;
      } catch (i) {
        throw i.message === Zr ? (n && this.setSessionTimeout(n, e, t, r.POLLING_CONSTANT), i) : (this._logger.error(`[${t.scopeStr}] '${n ?? "new"}' Refreshing token failed: ${i.message}`), i);
      }
    }
    getClientId(e) {
      return e.reduce((t, n) => n.startsWith("VSCODE_CLIENT_ID:") ? n.split("VSCODE_CLIENT_ID:")[1] : t, void 0) ?? gs;
    }
    getTenantId(e) {
      return e.reduce((t, n) => n.startsWith("VSCODE_TENANT:") ? n.split("VSCODE_TENANT:")[1] : t, void 0) ?? df;
    }
    async handleCodeResponse(e) {
      let t;
      return new Promise((n, o) => {
        t = this._uriHandler.event(async i => {
          try {
            let s = new URLSearchParams(i.query),
              a = s.get("code"),
              c = s.get("nonce");
            if (Array.isArray(a) && (a = a[0]), !a) throw new Error("No code included in query");
            if (Array.isArray(c) && (c = c[0]), !c) throw new Error("No nonce included in query");
            let l = this._pendingNonces.get(e.scopeStr) || [];
            if (!l.includes(c) && !l.includes(decodeURIComponent(c))) throw new Error("Nonce does not match.");
            let d = this._codeVerfifiers.get(c) ?? this._codeVerfifiers.get(decodeURIComponent(c));
            if (!d) throw new Error("No available code verifier");
            let u = await this.exchangeCodeForSession(a, d, e);
            this._sessionChangeEmitter.fire({
              added: [u],
              removed: [],
              changed: []
            }), this._logger.info(`[${e.scopeStr}] '${u.id}' session successfully created!`), n(u);
          } catch (s) {
            o(s);
          }
        });
      }).then(n => (t.dispose(), n)).catch(n => {
        throw t.dispose(), n;
      });
    }
    async handleCodeInputBox(e, t, n) {
      return this._logger.trace(`[${n.scopeStr}] Starting login flow with input box`), e.ignoreFocusOut = !0, e.title = R.l10n.t("Microsoft Authentication"), e.prompt = R.l10n.t("Provide the authorization code to complete the sign in flow."), e.placeholder = R.l10n.t("Paste authorization code here..."), new Promise((o, i) => {
        e.show(), e.onDidAccept(async () => {
          let s = e.value;
          if (s) {
            e.dispose();
            let a = await this.exchangeCodeForSession(s, t, n);
            this._logger.trace(`[${n.scopeStr}] '${a.id}' sending session changed event because session was added.`), this._sessionChangeEmitter.fire({
              added: [a],
              removed: [],
              changed: []
            }), this._logger.trace(`[${n.scopeStr}] '${a.id}' session successfully created!`), o(a);
          }
        }), e.onDidHide(() => {
          e.value || (e.dispose(), i("Cancelled"));
        });
      });
    }
    async exchangeCodeForSession(e, t, n) {
      this._logger.trace(`[${n.scopeStr}] Exchanging login code for session`);
      let o;
      try {
        let i = new URLSearchParams({
            grant_type: "authorization_code",
            code: e,
            client_id: n.clientId,
            scope: n.scopesToSend,
            code_verifier: t,
            redirect_uri: ms
          }).toString(),
          s = await this.fetchTokenResponse(i, n);
        this._logger.trace(`[${n.scopeStr}] Exchanging code for token succeeded!`), o = this.convertToTokenSync(s, n);
      } catch (i) {
        throw this._logger.error(`[${n.scopeStr}] Error exchanging code for token: ${i}`), i;
      }
      return o.expiresIn && this.setSessionTimeout(o.sessionId, o.refreshToken, n, o.expiresIn * r.REFRESH_TIMEOUT_MODIFIER), this.setToken(o, n), this._logger.trace(`[${n.scopeStr}] '${o.sessionId}' Exchanging login code for session succeeded!`), await this.convertToSession(o, n);
    }
    async fetchTokenResponse(e, t) {
      let n;
      this._env.activeDirectoryEndpointUrl !== fs ? n = this._env.activeDirectoryEndpointUrl : n = (await R.commands.executeCommand("workbench.getCodeExchangeProxyEndpoints"))?.microsoft || this._env.activeDirectoryEndpointUrl;
      let o = new URL(`${t.tenant}/oauth2/v2.0/token`, n),
        i = 0;
      for (; i <= 3;) {
        i++;
        let s, a;
        try {
          s = await Yc(o.toString(), {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded"
            },
            body: e
          });
        } catch (c) {
          a = c.message ?? c;
        }
        if (!s || s.status > 499) {
          if (i > 3) {
            this._logger.error(`[${t.scopeStr}] Fetching token failed: ${s ? await s.text() : a}`);
            break;
          }
          await new Promise(c => setTimeout(c, 5 * i * i * 1e3));
          continue;
        } else if (!s.ok) throw new Error(await s.text());
        return await s.json();
      }
      throw new Error(Zr);
    }
    setToken(e, t) {
      this._logger.trace(`[${t.scopeStr}] '${e.sessionId}' Setting token`);
      let n = this._tokens.findIndex(o => o.sessionId === e.sessionId);
      n > -1 ? this._tokens.splice(n, 1, e) : this._tokens.push(e), this.storeToken(e, t);
    }
    async storeToken(e, t) {
      if (!R.window.state.focused) {
        this._pendingTokensToStore.has(e.sessionId) ? this._logger.trace(`[${t.scopeStr}] '${e.sessionId}' Window is not focused, replacing token to be stored`) : this._logger.trace(`[${t.scopeStr}] '${e.sessionId}' Window is not focused, pending storage of token`), this._pendingTokensToStore.set(e.sessionId, e);
        return;
      }
      await this._tokenStorage.store(e.sessionId, {
        id: e.sessionId,
        refreshToken: e.refreshToken,
        scope: e.scope,
        account: e.account,
        endpoint: this._env.activeDirectoryEndpointUrl
      }), this._logger.trace(`[${t.scopeStr}] '${e.sessionId}' Stored token`);
    }
    async storePendingTokens() {
      if (this._pendingTokensToStore.size === 0) {
        this._logger.trace("No pending tokens to store");
        return;
      }
      let e = [...this._pendingTokensToStore.values()];
      this._pendingTokensToStore.clear(), this._logger.trace(`Storing ${e.length} pending tokens...`), await Promise.allSettled(e.map(async t => {
        this._logger.trace(`[${t.scope}] '${t.sessionId}' Storing pending token`), await this._tokenStorage.store(t.sessionId, {
          id: t.sessionId,
          refreshToken: t.refreshToken,
          scope: t.scope,
          account: t.account,
          endpoint: this._env.activeDirectoryEndpointUrl
        }), this._logger.trace(`[${t.scope}] '${t.sessionId}' Stored pending token`);
      })), this._logger.trace("Done storing pending tokens");
    }
    async checkForUpdates(e) {
      for (let t of e.added) {
        let n = await this._tokenStorage.get(t);
        if (!n) {
          this._logger.error("session not found that was apparently just added");
          continue;
        }
        if (!this.sessionMatchesEndpoint(n)) continue;
        if (!this._tokens.some(i => i.scope === n.scope && i.sessionId === n.id) && n.refreshToken) try {
          let i = n.scope.split(" "),
            s = {
              scopes: i,
              scopeStr: n.scope,
              scopesToSend: i.filter(c => !c.startsWith("VSCODE_")).join(" "),
              clientId: this.getClientId(i),
              tenant: this.getTenantId(i)
            };
          this._logger.trace(`[${s.scopeStr}] '${n.id}' Session added in another window`);
          let a = await this.refreshToken(n.refreshToken, s, n.id);
          this._logger.trace(`[${s.scopeStr}] '${a.sessionId}' Sending change event for session that was added`), this._sessionChangeEmitter.fire({
            added: [this.convertToSessionSync(a)],
            removed: [],
            changed: []
          }), this._logger.trace(`[${s.scopeStr}] '${a.sessionId}' Session added in another window added here`);
          continue;
        } catch (i) {
          i.message !== Zr && (R.window.showErrorMessage(R.l10n.t("You have been signed out because reading stored authentication information failed.")), await this.removeSessionById(n.id));
          continue;
        }
      }
      for (let {
        value: t
      } of e.removed) {
        if (this._logger.trace(`[${t.scope}] '${t.id}' Session removed in another window`), !this.sessionMatchesEndpoint(t)) {
          this._logger.trace(`[${t.scope}] '${t.id}' Session doesn't match endpoint. Skipping...`);
          continue;
        }
        await this.removeSessionById(t.id, !1), this._logger.trace(`[${t.scope}] '${t.id}' Session removed in another window removed here`);
      }
      for (let t of e.updated) this._pendingTokensToStore.delete(t) && this._logger.trace(`'${t}' Cancelled pending token storage because token was updated in another window`);
    }
    sessionMatchesEndpoint(e) {
      return e.endpoint ||= fs, e.endpoint === this._env.activeDirectoryEndpointUrl;
    }
  };
var uo = J(require("vscode")),
  pf = uo.window.createOutputChannel(uo.l10n.t("Microsoft Authentication"), {
    log: !0
  }),
  X = pf;
var Wc = require("vscode"),
  hr = class {
    constructor(e, t) {
      this.keylistKey = e;
      this._operationInProgress = !1;
      this._tokensPromise = Promise.resolve(new Map());
      this._didChangeInOtherWindow = new Wc.EventEmitter();
      this.onDidChangeInOtherWindow = this._didChangeInOtherWindow.event;
      this._secretStorage = t.secrets, t.subscriptions.push(t.secrets.onDidChange(n => this.handleSecretChange(n))), this.initialize();
    }
    initialize() {
      this._operationInProgress = !0, this._tokensPromise = new Promise((e, t) => {
        this._secretStorage.get(this.keylistKey).then(n => {
          if (!n) {
            e(new Map());
            return;
          }
          let i = JSON.parse(n).map(s => new Promise((a, c) => {
            this._secretStorage.get(s).then(l => {
              a({
                key: s,
                value: l
              });
            }, c);
          }));
          Promise.allSettled(i).then(s => {
            let a = new Map();
            s.forEach(c => {
              if (c.status === "fulfilled" && c.value.value) {
                let l = this.parseSecret(c.value.value);
                a.set(c.value.key, l);
              } else c.status === "rejected" ? X.error(c.reason) : X.error("Key was not found in SecretStorage.");
            }), e(a);
          });
        }, n => {
          X.error(n), e(new Map());
        });
      }), this._operationInProgress = !1;
    }
    async get(e) {
      return (await this.getTokens()).get(e);
    }
    async getAll(e) {
      let t = await this.getTokens(),
        n = new Array();
      for (let [o, i] of t) (!e || e(i)) && n.push(i);
      return n;
    }
    async store(e, t) {
      let n = await this.getTokens(),
        o = !n.has(e);
      n.set(e, t);
      let i = this.serializeSecret(t);
      this._operationInProgress = !0, this._tokensPromise = new Promise((s, a) => {
        let c = [this._secretStorage.store(e, i)];
        o && c.push(this.updateKeyList(n)), Promise.allSettled(c).then(l => {
          l.forEach(d => {
            d.status === "rejected" && X.error(d.reason);
          }), s(n);
        });
      }), this._operationInProgress = !1;
    }
    async delete(e) {
      let t = await this.getTokens();
      t.has(e) && (t.delete(e), this._operationInProgress = !0, this._tokensPromise = new Promise((n, o) => {
        Promise.allSettled([this._secretStorage.delete(e), this.updateKeyList(t)]).then(i => {
          i.forEach(s => {
            s.status === "rejected" && X.error(s.reason);
          }), n(t);
        });
      }), this._operationInProgress = !1);
    }
    async deleteAll(e) {
      let t = await this.getTokens(),
        n = [];
      for (let [o, i] of t) (!e || e(i)) && n.push(this.delete(o));
      await Promise.all(n);
    }
    async updateKeyList(e) {
      let t = [];
      for (let [o] of e) t.push(o);
      let n = JSON.stringify(t);
      await this._secretStorage.store(this.keylistKey, n);
    }
    parseSecret(e) {
      return JSON.parse(e);
    }
    serializeSecret(e) {
      return JSON.stringify(e);
    }
    async getTokens() {
      let e;
      do e = await this._tokensPromise; while (this._operationInProgress);
      return e;
    }
    async handleSecretChange(e) {
      let t = e.key;
      if (t === this.keylistKey) return;
      let n = await this.getTokens();
      this._operationInProgress = !0, this._tokensPromise = new Promise((o, i) => {
        this._secretStorage.get(t).then(s => {
          if (!s) {
            if (n.has(t)) {
              let d = n.get(t);
              n.delete(t), this._didChangeInOtherWindow.fire({
                added: [],
                updated: [],
                removed: [{
                  key: t,
                  value: d
                }]
              });
            }
            return n;
          }
          let a = this.parseSecret(s),
            c = n.get(t);
          if (!c) return n.set(t, a), this._didChangeInOtherWindow.fire({
            added: [t],
            updated: [],
            removed: []
          }), n;
          let l = this.serializeSecret(c);
          return s !== l && (n.set(t, a), this._didChangeInOtherWindow.fire({
            added: [],
            updated: [t],
            removed: []
          })), n;
        }, s => (X.error(s), n)).then(o);
      }), this._operationInProgress = !1;
    }
  };
var ho = J(require("vscode")),
  pr = class extends ho.EventEmitter {
    constructor() {
      super(...arguments);
      this._disposable = ho.window.registerUriHandler(this);
    }
    handleUri(t) {
      this.fire(t);
    }
    dispose() {
      super.dispose(), this._disposable.dispose();
    }
  };
async function Qc(r, e, t, n) {
  let o = H.workspace.getConfiguration("microsoft-sovereign-cloud").get("environment"),
    i;
  if (!o) return;
  if (o === "custom") {
    let l = H.workspace.getConfiguration("microsoft-sovereign-cloud").get("customEnvironment");
    if (!l) {
      (await H.window.showErrorMessage(H.l10n.t("You must also specify a custom environment in order to use the custom environment auth provider."), H.l10n.t("Open settings"))) && (await H.commands.executeCommand("workbench.action.openSettingsJson", "microsoft-sovereign-cloud.customEnvironment"));
      return;
    }
    try {
      Re.add(l);
    } catch (d) {
      (await H.window.showErrorMessage(H.l10n.t("Error validating custom environment setting: {0}", d.message), H.l10n.t("Open settings"))) && (await H.commands.executeCommand("workbench.action.openSettings", "microsoft-sovereign-cloud.customEnvironment"));
      return;
    }
    i = l.name;
  } else i = o;
  let s = Re.get(i);
  if (!s) {
    let l = await H.window.showErrorMessage(H.l10n.t("The environment `{0}` is not a valid environment.", i), H.l10n.t("Open settings"));
    return;
  }
  let a = new en(H.window.createOutputChannel(H.l10n.t("Microsoft Sovereign Cloud Authentication"), {
    log: !0
  }), r, t, n, e, s);
  await a.initialize();
  let c = H.authentication.registerAuthenticationProvider("microsoft-sovereign-cloud", i, {
    onDidChangeSessions: a.onDidChangeSessions,
    getSessions: l => a.getSessions(l),
    createSession: async l => {
      try {
        return e.sendTelemetryEvent("loginMicrosoftSovereignCloud", {
          scopes: JSON.stringify(l.map(d => d.replace(/[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}/i, "{guid}")))
        }), await a.createSession(l);
      } catch (d) {
        throw e.sendTelemetryEvent("loginMicrosoftSovereignCloudFailed"), d;
      }
    },
    removeSession: async l => {
      try {
        e.sendTelemetryEvent("logoutMicrosoftSovereignCloud"), await a.removeSessionById(l);
      } catch {
        e.sendTelemetryEvent("logoutMicrosoftSovereignCloudFailed");
      }
    }
  }, {
    supportsMultipleAccounts: !0
  });
  return r.subscriptions.push(c), c;
}
async function Jc(r, e) {
  r.globalState.update("msalMigration", !1);
  let t = new pr();
  r.subscriptions.push(t);
  let n = new hr("microsoft.login.keylist", r),
    o = new en(X, r, t, n, e, Re.AzureCloud);
  await o.initialize(), r.subscriptions.push(H.authentication.registerAuthenticationProvider("microsoft", "Microsoft", {
    onDidChangeSessions: o.onDidChangeSessions,
    getSessions: (s, a) => o.getSessions(s, a?.account),
    createSession: async (s, a) => {
      try {
        return e.sendTelemetryEvent("login", {
          scopes: JSON.stringify(s.map(c => c.replace(/[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}/i, "{guid}")))
        }), await o.createSession(s, a?.account);
      } catch (c) {
        throw e.sendTelemetryEvent("loginFailed"), c;
      }
    },
    removeSession: async s => {
      try {
        e.sendTelemetryEvent("logout"), await o.removeSessionById(s);
      } catch {
        e.sendTelemetryEvent("logoutFailed");
      }
    }
  }, {
    supportsMultipleAccounts: !0
  }));
  let i = await Qc(r, e, t, n);
  r.subscriptions.push(H.workspace.onDidChangeConfiguration(async s => {
    s.affectsConfiguration("microsoft-sovereign-cloud") && (i?.dispose(), i = await Qc(r, e, t, n));
  }));
}
var Ut = class {
  static serializeJSONBlob(e) {
    return JSON.stringify(e);
  }
  static serializeAccounts(e) {
    let t = {};
    return Object.keys(e).map(function (n) {
      let o = e[n];
      t[n] = {
        home_account_id: o.homeAccountId,
        environment: o.environment,
        realm: o.realm,
        local_account_id: o.localAccountId,
        username: o.username,
        authority_type: o.authorityType,
        name: o.name,
        client_info: o.clientInfo,
        last_modification_time: o.lastModificationTime,
        last_modification_app: o.lastModificationApp,
        tenantProfiles: o.tenantProfiles?.map(i => JSON.stringify(i))
      };
    }), t;
  }
  static serializeIdTokens(e) {
    let t = {};
    return Object.keys(e).map(function (n) {
      let o = e[n];
      t[n] = {
        home_account_id: o.homeAccountId,
        environment: o.environment,
        credential_type: o.credentialType,
        client_id: o.clientId,
        secret: o.secret,
        realm: o.realm
      };
    }), t;
  }
  static serializeAccessTokens(e) {
    let t = {};
    return Object.keys(e).map(function (n) {
      let o = e[n];
      t[n] = {
        home_account_id: o.homeAccountId,
        environment: o.environment,
        credential_type: o.credentialType,
        client_id: o.clientId,
        secret: o.secret,
        realm: o.realm,
        target: o.target,
        cached_at: o.cachedAt,
        expires_on: o.expiresOn,
        extended_expires_on: o.extendedExpiresOn,
        refresh_on: o.refreshOn,
        key_id: o.keyId,
        token_type: o.tokenType,
        requestedClaims: o.requestedClaims,
        requestedClaimsHash: o.requestedClaimsHash,
        userAssertionHash: o.userAssertionHash
      };
    }), t;
  }
  static serializeRefreshTokens(e) {
    let t = {};
    return Object.keys(e).map(function (n) {
      let o = e[n];
      t[n] = {
        home_account_id: o.homeAccountId,
        environment: o.environment,
        credential_type: o.credentialType,
        client_id: o.clientId,
        secret: o.secret,
        family_id: o.familyId,
        target: o.target,
        realm: o.realm
      };
    }), t;
  }
  static serializeAppMetadata(e) {
    let t = {};
    return Object.keys(e).map(function (n) {
      let o = e[n];
      t[n] = {
        client_id: o.clientId,
        environment: o.environment,
        family_id: o.familyId
      };
    }), t;
  }
  static serializeAllCache(e) {
    return {
      Account: this.serializeAccounts(e.accounts),
      IdToken: this.serializeIdTokens(e.idTokens),
      AccessToken: this.serializeAccessTokens(e.accessTokens),
      RefreshToken: this.serializeRefreshTokens(e.refreshTokens),
      AppMetadata: this.serializeAppMetadata(e.appMetadata)
    };
  }
};