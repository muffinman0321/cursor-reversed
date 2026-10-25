function sp(e, t) {
        if (np(e, t)) return !0;
        if (e.includes("://")) {
          let r, n;
          try {
            r = new URL(e), n = new URL(t);
          } catch {
            return !1;
          }
          if ("" !== r.username || "" !== r.password || "" !== n.username || "" !== n.password || r.protocol !== n.protocol || r.port !== n.port) return !1;
          const s = Qd(r.hostname);
          return !!rp(Qd(n.hostname), s) && np(`${r.pathname}${r.search}`, `${n.pathname}${n.search}`);
        }
        const r = function (e) {
            const t = function (e) {
              const t = e.trim(),
                r = t.indexOf("["),
                n = t.indexOf("]");
              if (-1 !== r && n > r) {
                const e = t.slice(r + 1, n);
                if (t.slice(n + 1).startsWith("(")) return `${t.slice(0, r)}${e}`;
              }
              return t;
            }(e).trim();
            if (0 === t.length) return;
            const r = t.lastIndexOf("/");
            if (!t.includes("://") && r > 0 && /^\d+$/.test(t.slice(r + 1).trim())) {
              const e = Qd(t.slice(0, r));
              if (e.length > 0) return `${e}/${t.slice(r + 1).trim()}`;
            }
            const n = Zd(t);
            if (n) return Qd(n.hostname);
            let s = t;
            const o = s.indexOf("://");
            -1 !== o && (s = s.slice(o + 3));
            const i = s.indexOf("/");
            -1 !== i && (s = s.slice(0, i));
            const a = Qd(function (e) {
              if (e.startsWith("[")) {
                const t = e.indexOf("]");
                return -1 !== t ? e.slice(1, t) : e;
              }
              const t = e.split(":");
              return 2 === t.length && [...t[1]].every(e => /\d/.test(e)) ? t[0] : e;
            }(s));
            if (0 !== a.length) {
              if (a.startsWith("*.")) {
                const e = a.slice(2);
                if (0 === e.length || e.includes("*") || e.includes("?")) return;
                return a;
              }
              if (!a.includes("*") && !a.includes("?")) return a;
            }
          }(e),
          n = function (e) {
            const t = Zd(e);
            if (t) return Qd(t.hostname);
            const r = Qd(e);
            return r.length > 0 ? r : void 0;
          }(t);
        return !(!r || !n) && rp(n, r);
      }
      function op({
        failOpenWhenEmpty: e,
        server: t,
        settings: r
      }) {
        if (!0 !== r?.allowedMcpConfiguration?.requireMcpServersInTeamNetworkAllowlist || void 0 === t.url) return {
          blocked: !1
        };
        const n = (r.networkAllowlist ?? []).map(e => e.trim()).filter(e => e.length > 0);
        return 0 === n.length && e || Mc(t.url, n) ? {
          blocked: !1
        } : {
          blocked: !0,
          reason: "teamNetworkAllowlist",
          message: "Not on the team network allowlist"
        };
      }
      function ip(e) {
        const t = e?.trim();
        return t && t.length > 0 ? t : void 0;
      }
      function ap(e, t) {
        const r = ip(e.command),
          n = ip(e.serverUrl);
        if (!(void 0 !== r) && !(void 0 !== n)) return !1;
        const s = void 0 === r || void 0 !== t.command && function (e, t) {
            if (!e.includes("*")) return e === t;
            const r = e.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
            return new RegExp(`^${r}$`).test(t);
          }(r, t.command),
          o = void 0 === n || void 0 !== t.url && sp(n, t.url);
        return s && o;
      }
      function cp(e, t) {
        if ("workspace" !== e) return [];
        const r = [],
          n = new Set();
        for (const e of t ?? []) {
          const t = e.trim();
          0 === t.length || n.has(t) || (n.add(t), r.push(t));
        }
        return r;
      }
      class lp {
        constructor(e) {
          this.fetch = e;
        }
        get() {
          const e = this.cached,
            t = void 0 === e ? 1 / 0 : Date.now() - e.fetchedAt;
          return void 0 === e || t > 6e5 ? (this.cached = void 0, this.refresh()) : (t > Hd && this.refresh().catch(() => {}), Promise.resolve(e.value));
        }
        invalidate() {
          this.cached = void 0, this.inFlight = void 0;
        }
        refresh() {
          if (void 0 === this.inFlight) {
            const e = this.fetch().then(t => (this.inFlight !== e || void 0 === t && void 0 !== this.cached || (this.cached = {
              value: t,
              fetchedAt: Date.now()
            }), t)).finally(() => {
              this.inFlight === e && (this.inFlight = void 0);
            });
            this.inFlight = e;
          }
          return this.inFlight;
        }
      }
      class up {
        constructor(e, t, r = {}) {
          this.teamAdminSettingsProvider = e, this.defaultAllowlistProvider = t, this.options = r, this.lastFetchSucceeded = !0, this.settings = new lp(() => this.fetchSettings()), this.teamRepos = new lp(() => this.teamAdminSettingsProvider.getTeamRepos()), this.defaultAllowlist = new lp(() => this.fetchDefaultAllowlist()), this.getTeamAdminSettings();
        }
        invalidateCache() {
          this.settings.invalidate(), this.defaultAllowlist.invalidate();
        }
        async fetchSettings() {
          try {
            const e = await this.teamAdminSettingsProvider.getTeamAdminSettings();
            return this.lastFetchSucceeded = !0, e;
          } catch (e) {
            throw this.lastFetchSucceeded = !1, e;
          }
        }
        getTeamAdminSettings() {
          return this.settings.get().catch(() => {});
        }
        async getDotCursorProtection() {
          const e = await this.getTeamAdminSettings();
          return e?.dotCursorProtection ?? !0;
        }
        async getShouldBlockMcp() {
          const e = await this.getTeamAdminSettings();
          return !(!e?.autoRunControls?.enabled || !e?.autoRunControls?.disableMcpAutoRun);
        }
        async getDeleteFileProtection() {
          const e = await this.getTeamAdminSettings();
          return !(!e?.autoRunControls?.enabled || !e?.autoRunControls?.deleteFileProtection);
        }
        async getIsHeadlessDisabled() {
          return "disabled" === (await this.getHeadlessCliPolicy()).kind;
        }
        async getHeadlessCliPolicy() {
          const e = await this.getTeamAdminSettings();
          return void 0 !== e || this.lastFetchSucceeded ? !0 === e?.cliSettings?.disableHeadless ? {
            kind: "disabled"
          } : {
            kind: "enabled"
          } : {
            kind: "unavailable"
          };
        }
        async getMcpServerBlockInfo(e) {
          const t = await this.getTeamAdminSettings(),
            r = t?.allowedMcpConfiguration,
            n = await this.isMcpSettingsOverhaulEnabled({
              disableExposureLog: !0
            });
          if (!0 === r?.disableAll) return {
            blocked: !0,
            reason: "teamPolicy",
            message: "Blocked by team policy"
          };
          if (n) {
            if (function (e, t, r) {
              if (!0 === r?.useCorePolicy) return !(0, no.Y)(e, t);
              if (void 0 === t) return !1;
              if (!0 === t.disableAll) return !0;
              const n = t.allowedMcpServers;
              return 0 !== n.length && !n.some(t => ap(t, e));
            }(e, r, {
              useCorePolicy: !0
            })) return {
              blocked: !0,
              reason: "teamPolicy",
              message: "Blocked by team policy"
            };
            const n = await this.getMcpNetworkControlsConfig(e),
              s = void 0 === e.url ? {
                allowed: !0
              } : (0, no.ME)(e.url, n);
            if (!s.allowed) return {
              blocked: !0,
              reason: "teamNetworkAllowlist",
              message: s.message
            };
            const o = op({
              failOpenWhenEmpty: !1,
              server: e,
              settings: t
            });
            if (o.blocked) return o;
          }
          if (!n) {
            const r = function ({
              isMcpAccessNetworkAllowlistEnabled: e,
              server: t,
              settings: r
            }) {
              return e && !0 === r?.allowedMcpConfiguration?.requireMcpServersInTeamNetworkAllowlist ? op({
                failOpenWhenEmpty: !0,
                server: t,
                settings: r
              }) : {
                blocked: !1
              };
            }({
              isMcpAccessNetworkAllowlistEnabled: await this.isMcpAccessNetworkAllowlistEnabled(),
              server: e,
              settings: t
            });
            if (r.blocked) return r;
          }
          return {
            blocked: !1
          };
        }
        async getMcpNetworkControlsConfig(e) {
          const t = await this.getTeamAdminSettings(),
            r = t?.allowedMcpConfiguration;
          if (await this.isMcpSettingsOverhaulEnabled()) {
            const n = "win32" === process.platform && (await this.isWin32UserExtensionStdioUnsandboxEnabled());
            return (0, no._N)({
              allowedMcpConfiguration: r,
              server: e,
              localAgentNetworkAllowlist: t?.networkAllowlist,
              blockMessage: "Not on the team network allowlist",
              aggregateManagedServerNetworkAllowlists: !1,
              stdioPlatform: process.platform,
              unsandboxUserExtensionStdio: n
            });
          }
          return {
            enabled: !1,
            localAgentNetworkAllowlist: t?.networkAllowlist,
            blockMessage: "Not on the team network allowlist"
          };
        }
        async isServerBlocked(e) {
          return (await this.getMcpServerBlockInfo(e)).blocked;
        }
        async getAutoRunControls() {
          const e = await this.getTeamAdminSettings();
          if (e?.autoRunControls?.enabled) return {
            enabled: e.autoRunControls.enabled,
            allowed: e.autoRunControls.allowed ?? [],
            blocked: e.autoRunControls.blocked ?? [],
            enableAllowlistMode: e.autoRunControls.enableAllowlistMode ?? !0,
            enableRunEverything: e.autoRunControls.enableRunEverything ?? !1,
            enableSmartAuto: e.autoRunControls.enableSmartAuto ?? !0,
            mcpToolAllowlist: e.autoRunControls.mcpToolAllowlist ?? []
          };
        }
        async isReadControlEnabled() {
          try {
            return (await this.options.isReadControlEnabled?.()) ?? !0;
          } catch {
            return !1;
          }
        }
        async isDenylistEnforcementKilled() {
          try {
            return !0 === (await this.options.isAdminCommandDenylistEnforcementKilled?.());
          } catch {
            return !1;
          }
        }
        async getAdminCommandDenylist() {
          if (await this.isDenylistEnforcementKilled()) return {
            rules: []
          };
          const e = await this.getTeamAdminSettings();
          return {
            rules: e?.autoRunControls?.adminCommandDenylist?.rules ?? []
          };
        }
        async isMcpSettingsOverhaulEnabled(e) {
          const t = this.options.isMcpSettingsOverhaulEnabled?.(e);
          return void 0 !== t && (await t);
        }
        async isWin32UserExtensionStdioUnsandboxEnabled() {
          try {
            const e = this.options.isWin32UserExtensionStdioUnsandboxEnabled?.();
            return void 0 !== e && (await e);
          } catch {
            return !1;
          }
        }
        async getMcpToolControls() {
          const e = await this.getTeamAdminSettings(),
            t = e?.allowedMcpConfiguration;
          if (void 0 === t) return;
          const r = (0, qc.BJ)({
            autoRunControls: e?.autoRunControls,
            allowedMcpServers: t?.allowedMcpServers
          });
          return r.policies.length > 0 || r.tools.length > 0 ? {
            enabled: !0,
            mcpToolAllowlist: r.tools,
            allowUserOverride: t?.allowUserOverrideMcpServers ?? !1,
            serverPolicies: r.policies
          } : void 0;
        }
        async getNetworkAccessControls() {
          const e = await this.getTeamAdminSettings();
          return void 0 !== e || this.lastFetchSucceeded ? {
            allowlist: e?.networkAllowlist ?? [],
            denylist: e?.networkDenylist ?? [],
            available: !0
          } : {
            allowlist: [],
            denylist: [],
            available: !1
          };
        }
        async getSandboxingControls() {
          const e = await this.getTeamAdminSettings(),
            t = e?.autoRunControls?.sandboxingControls,
            r = (n = t?.sandboxReadBoundary, n === zd.h0i.WORKSPACE ? "workspace" : "system");
          var n;
          return {
            sandboxingDisabled: t?.sandboxing === zd.faf.DISABLED,
            networkingDisabled: t?.sandboxNetworking === zd._mX.ALWAYS_DISABLED,
            gitDisabled: t?.sandboxGit === zd.i24.ALWAYS_DISABLED,
            readBoundary: r,
            readAllowlistPaths: cp(r, t?.sandboxReadAllowlistPaths),
            allowUserOverrideReadAllowlist: !1 !== t?.allowUserOverrideSandboxReadAllowlist
          };
        }
        async isAttributionDisabledByAdmin() {
          const e = await this.getTeamAdminSettings();
          return void 0 === e && !this.lastFetchSucceeded || (e?.attributionControls?.disableAttribution ?? !1);
        }
        getDefaultNetworkAllowlist() {
          return this.defaultAllowlist.get().catch(() => ({
            allowlist: [],
            available: !1
          }));
        }
        async fetchDefaultAllowlist() {
          if (!this.defaultAllowlistProvider) return {
            allowlist: [],
            available: !0
          };
          return {
            allowlist: await this.defaultAllowlistProvider.getDefaultNetworkAllowlist(),
            available: !0
          };
        }
        getTeamRepos() {
          return this.teamRepos.get();
        }
        async isMcpAccessNetworkAllowlistEnabled() {
          return (await this.options.isMcpAccessNetworkAllowlistEnabled?.()) ?? !1;
        }
      }
      var dp = r(61522);
      let pp;
      function mp() {
        if (void 0 !== pp) return pp;
        if ((0, dp.Tr)()) return pp = {
          registered: !0
        }, pp;
        try {
          !function () {
            for (const e of ks) Ss(...e);
            bs();
          }();
        } catch (e) {
          return pp = {
            registered: !1,
            reason: e instanceof Error ? e.message : String(e)
          }, pp;
        }
        return (0, dp.yo)({
          decode: Ts,
          encode: e => Ps(e, {
            quality: 80
          })
        }), pp = {
          registered: !0
        }, pp;
      }