var Zls,
  Jls,
  nhl = L({
    "videoAnnotationService.js"() {
      "use strict";

      E(), TE(), Rt(), Hu(), Kg(), qt(), Ve(), ta(), kt(), Un(), fT(), jc(), lAn(), Xi(), nKt(), rKt(), Zls = Qn("videoAnnotationService"), Jls = class extends at {
        constructor(t, e, n, i) {
          super(), this.aiService = t, this.cloudAgentStorageService = e, this.cloudAgentCacheService = n, this.logService = i, this._cache = new Map(), this._latestBlobKey = new Map(), this._suppressedLoadBlobKey = new Map(), this._streamSourcedBcIds = new Set(), this._purgeGuard = new fPe(), this._blobStores = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
        }
        getAnnotations(t) {
          return this._cache.get(t)?.annotations ?? GGt;
        }
        async ensureLoaded(t, e) {
          if (this._streamSourcedBcIds.has(t)) return;
          const n = this._purgeGuard.capture(t);
          let i;
          try {
            const {
              value: r
            } = await this.cloudAgentStorageService.getCloudAgentState({
              bcId: t,
              composerId: e
            });
            i = r.videoAnnotationsBlobId;
          } catch (r) {
            if (this._streamSourcedBcIds.has(t)) return;
            const s = `[VideoAnnotationService] Failed to read videoAnnotationsBlobId bcId=${t} composerId=${e}`;
            Wzk(r) ? this.logService.debug(s, r) : this.logService.warn(s, r);
            return;
          }
          n.isCurrent() && (this._streamSourcedBcIds.has(t) || (await this._applyLatestBlobId(t, i, `storage composerId=${e}`)));
        }
        async ensureLoadedFromBlobId(t, e) {
          this._streamSourcedBcIds.add(t), await this._applyLatestBlobId(t, e, "stream");
        }
        releaseStreamSource(t) {
          this._streamSourcedBcIds.delete(t);
        }
        releaseAgent(t) {
          this._purgeAgent(t);
        }
        dispose() {
          this._cache.clear(), this._blobStores.clear(), this._latestBlobKey.clear(), this._suppressedLoadBlobKey.clear(), this._streamSourcedBcIds.clear(), this._purgeGuard.clear(), super.dispose();
        }
        _purgeAgent(t) {
          this._blobStores.delete(t), this._cache.delete(t), this._latestBlobKey.delete(t), this._suppressedLoadBlobKey.delete(t), this._streamSourcedBcIds.delete(t), this._purgeGuard.delete(t);
        }
        async _applyLatestBlobId(t, e, n) {
          const i = this._blobKey(e),
            r = this._latestBlobKey.get(t);
          if (this._latestBlobKey.set(t, i), r !== void 0 && r !== i && this._suppressedLoadBlobKey.delete(t), i === "empty") {
            if (this._suppressedLoadBlobKey.delete(t), this._cache.get(t)?.blobKey === "empty") return;
            const s = this._cache.has(t);
            this._cache.set(t, {
              blobKey: "empty",
              annotations: GGt
            }), s && this._onDidChange.fire(t);
            return;
          }
          if (this._cache.get(t)?.blobKey !== i && this._suppressedLoadBlobKey.get(t) !== i) try {
            if (e === void 0) return;
            const s = await this._blobStoreForAgent(t).getBlob(e);
            if (this._latestBlobKey.get(t) !== i || this._cache.get(t)?.blobKey === i) return;
            const o = $Um.fromBinary(s);
            this._suppressedLoadBlobKey.delete(t), this._cache.set(t, {
              blobKey: i,
              annotations: _Xp(o.entries)
            }), this._onDidChange.fire(t);
          } catch (s) {
            if (this._latestBlobKey.get(t) !== i) return;
            this._suppressedLoadBlobKey.set(t, i);
            const o = this._cache.get(t);
            o !== void 0 && o.blobKey !== i && (this._cache.delete(t), this._onDidChange.fire(t)), this.logService.warn(`[VideoAnnotationService] Failed to load video annotations blob bcId=${t} source=${n} blobKey=${i}`, s);
          }
        }
        _blobKey(t) {
          return t === void 0 || Hzk(t) ? "empty" : av(t);
        }
        _blobStoreForAgent(t) {
          const e = this._blobStores.get(t);
          if (e !== void 0) return e;
          const n = _Et({
            getBlobFromCache: i => this.cloudAgentCacheService.getBlob(t, i),
            getBlobFromRemote: async i => (await this.aiService.backgroundComposerSyncClient.getBlobForAgentKV(new Tqe({
              bcId: t,
              blobId: i
            }), {
              headers: bh(xi())
            })).blobData,
            setBlobInCache: (i, r) => {
              this.cloudAgentCacheService.setBlob(t, i, r);
            }
          });
          return this._blobStores.set(t, n), n;
        }
      }, Jls = Ae([F(0, Ql), F(1, pVt), F(2, bEt), F(3, Ni)], Jls), Cn(Zls, Jls, 1);
    }
  }),
  ecs,
  ihl,
  nkf,
  tcs,
  rhl = L({
    "cloudAgentVoiceCallsService.js"() {
      "use strict";

      E(), TE(), Hu(), qt(), Xn(), Ve(), ta(), kt(), Un(), Xi(), fT(), jc(), nKt(), rKt(), ecs = Qn("cloudAgentVoiceCallsService"), ihl = "empty", nkf = [2e3, 1e4, 3e4], tcs = class extends at {
        constructor(t, e, n) {
          super(), this.aiService = t, this.cloudAgentCacheService = e, this.logService = n, this._calls = new Map(), this._latestBlobKey = new Map(), this._blobStores = new Map(), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event;
        }
        getCalls(t) {
          return this._calls.get(t)?.calls ?? [];
        }
        loadedAgentIds() {
          return [...this._calls.keys()];
        }
        async applyBlobId(t, e) {
          const n = e === void 0 || e.length === 0 ? ihl : av(e);
          if (this._latestBlobKey.set(t, n), this._calls.get(t)?.blobKey !== n) {
            if (e === void 0 || n === ihl) {
              this._commit(t, n, []);
              return;
            }
            for (let i = 0;; i++) try {
              const r = await this._blobStoreForAgent(t).getBlob(e);
              this._latestBlobKey.get(t) === n && this._commit(t, n, vHm.fromBinary(r).calls);
              return;
            } catch (r) {
              const s = nkf[i];
              if (s === void 0 || this._latestBlobKey.get(t) !== n) {
                this.logService.warn(`[CloudAgentVoiceCallsService] Failed to load voice calls bcId=${t} blobKey=${n}`, r instanceof Error ? r.name : typeof r);
                return;
              }
              if (await pd(s), this._latestBlobKey.get(t) !== n) return;
            }
          }
        }
        releaseAgent(t) {
          this._calls.delete(t), this._latestBlobKey.delete(t), this._blobStores.delete(t);
        }
        _commit(t, e, n) {
          this._calls.set(t, {
            blobKey: e,
            calls: n
          }), this._onDidChange.fire(t);
        }
        _blobStoreForAgent(t) {
          const e = this._blobStores.get(t);
          if (e !== void 0) return e;
          const n = _Et({
            getBlobFromCache: i => this.cloudAgentCacheService.getBlob(t, i),
            getBlobFromRemote: async i => (await this.aiService.backgroundComposerSyncClient.getBlobForAgentKV(new Tqe({
              bcId: t,
              blobId: i
            }), {
              headers: bh(xi())
            })).blobData,
            setBlobInCache: (i, r) => {
              this.cloudAgentCacheService.setBlob(t, i, r);
            }
          });
          return this._blobStores.set(t, n), n;
        }
      }, tcs = Ae([F(0, Ql), F(1, bEt), F(2, Ni)], tcs), Cn(ecs, tcs, 1);
    }
  });
function Gzk(t) {
  return t.trim() === "";
}
function qzk(t) {
  return t === "http:" || t === "https:";
}
function zzk(t) {
  return t.includes(":") ? !0 : /^\d{1,3}(\.\d{1,3}){3}$/.test(t);
}
function shl(t) {
  const e = t.split(".");
  if (e.length <= 2) return t;
  const n = e.slice(-2).join(".");
  return rkf.has(n) ? e.slice(-3).join(".") : n;
}
function ikf(t, e = 64) {
  try {
    if (Gzk(t)) return "";
    const n = new URL(t);
    if (!qzk(n.protocol)) return "";
    const i = n.hostname.toLowerCase();
    return !i || i === "localhost" || zzk(i) ? "" : `https://www.google.com/s2/favicons?domain=${shl(i)}&sz=${e}`;
  } catch {
    return "";
  }
}
var rkf,
  skf = L({
    "favicon.js"() {
      "use strict";

      E(), rkf = new Set(["co.uk", "org.uk", "gov.uk", "ac.uk", "me.uk", "co.jp", "co.kr", "co.in", "co.nz", "co.za", "co.il", "com.au", "com.br", "com.cn", "com.mx", "com.tr", "com.sg", "com.hk", "com.tw"]);
    }
  });
function Vzk(t) {
  ahl = t;
}
function Ok(t, e, n, i, r) {
  if (!ahl) return;
  const s = i instanceof Error ? i : void 0,
    o = {
      mcp_version: okf,
      ...r
    };
  s && (o.errorMessage = s.message, o.errorStack = s.stack);
  const a = {
    mcpMeta: o
  };
  switch (e) {
    case "error":
      t.error("mcp", n, s, a, uRn);
      break;
    case "warn":
      t.warn("mcp", n, a, uRn);
      break;
    case "info":
      t.info("mcp", n, a, uRn);
      break;
    case "debug":
      t.debug("mcp", n, a, uRn);
      break;
    default:
      {
        const l = e;
        t.info("mcp", n, a, uRn);
        break;
      }
  }
}
function ohl(t, e) {
  return (n, i, r, s) => {
    r !== void 0 ? console[n](i, r) : console[n](i), Ok(t, n, i, r, {
      subkey: e,
      ...s
    });
  };
}
var uRn,
  ahl,
  okf,
  sKt = L({
    "mcpLog.js"() {
      "use strict";

      E(), uRn = {
        disableConsoleFallback: !0
      }, ahl = !1, okf = "snapshots";
    }
  }),
  yV,
  lhl,
  akf,
  yX = L({
    "workbenchCommandRegistry.js"() {
      "use strict";

      E(), qt(), PT(), v8(), Ve(), Eo(), ss(), ds(), Vi(), Un(), kt(), NT(), yV = Qn("workbenchCommandRegistry"), lhl = class oln {
        constructor() {
          this.commands = new Map(), this._onDidRegisterCommand = new Ze(), this.onDidRegisterCommand = this._onDidRegisterCommand.event, this._onDidUnregisterCommand = new Ze(), this.onDidUnregisterCommand = this._onDidUnregisterCommand.event;
        }
        registerCommand(e, n) {
          if (!e) throw new Error("invalid command");
          if (typeof e == "string") {
            if (!n) throw new Error("invalid command");
            return this.registerCommand({
              id: e,
              handler: n
            });
          }
          if (e.metadata && Array.isArray(e.metadata.args)) {
            const a = [];
            for (const c of e.metadata.args) a.push(c.constraint);
            const l = e.handler;
            e.handler = function (c, ...u) {
              return mpd(u, a), l(c, ...u);
            };
          }
          const {
            id: i
          } = e;
          let r = this.commands.get(i);
          r || (r = new WN(), this.commands.set(i, r));
          const s = r.unshift(e),
            o = On(() => {
              s(), this.commands.get(i)?.isEmpty() && (this.commands.delete(i), this._onDidUnregisterCommand.fire(i));
            });
          return this._onDidRegisterCommand.fire(i), nF(o);
        }
        registerCommandAlias(e, n) {
          return this.registerCommand(e, (i, ...r) => i.get(sr).executeCommand(n, ...r));
        }
        getCommand(e) {
          const n = this.commands.get(e);
          return !n || n.isEmpty() ? us.getCommand(e) : ip.first(n);
        }
        getCommands() {
          const e = new Map();
          for (const [n, i] of us.getCommands()) e.set(n, i);
          for (const n of this.commands.keys()) {
            const i = this.commands.get(n);
            i && !i.isEmpty() && e.set(n, ip.first(i));
          }
          return e;
        }
        registerAction2(e) {
          const n = new e(),
            {
              f1: i,
              menu: r,
              keybinding: s,
              ...o
            } = n.desc,
            a = [];
          if (this.commands.get(o.id)) throw new Error(`Cannot register two commands with the same id: ${o.id}`);
          return a.push(this.registerCommand({
            id: o.id,
            handler: (l, ...c) => n.run(l, ...c),
            metadata: o.metadata ?? {
              description: n.desc.title
            }
          })), a.push(oln.acquireGlobalAction(o.id, () => {
            const l = [];
            if (Array.isArray(r)) for (const c of r) l.push(Gi.appendMenuItem(c.id, {
              command: {
                ...o,
                precondition: c.precondition === null ? void 0 : o.precondition
              },
              ...c
            }));else r && l.push(Gi.appendMenuItem(r.id, {
              command: {
                ...o,
                precondition: r.precondition === null ? void 0 : o.precondition
              },
              ...r
            }));
            if (i && (l.push(Gi.appendMenuItem(Nt.CommandPalette, {
              command: o,
              when: o.precondition
            })), l.push(Gi.addCommand(o))), Array.isArray(s)) for (const c of s) l.push(Ga.registerKeybindingRule({
              ...c,
              id: o.id,
              when: o.precondition ? ft.and(o.precondition, c.when) : c.when
            }));else s && l.push(Ga.registerKeybindingRule({
              ...s,
              id: o.id,
              when: o.precondition ? ft.and(o.precondition, s.when) : s.when
            }));
            return On(() => {
              Bc(l);
            });
          })), On(() => {
            Bc(a);
          });
        }
        static acquireGlobalAction(e, n) {
          const i = oln.globalActionRegistrations.get(e);
          if (i) return i.refCount += 1, On(() => {
            i.refCount -= 1, i.refCount === 0 && (i.disposable.dispose(), oln.globalActionRegistrations.delete(e));
          });
          const r = n();
          return oln.globalActionRegistrations.set(e, {
            disposable: r,
            refCount: 1
          }), On(() => {
            const s = oln.globalActionRegistrations.get(e);
            s && (s.refCount -= 1, s.refCount === 0 && (s.disposable.dispose(), oln.globalActionRegistrations.delete(e)));
          });
        }
      }, lhl.globalActionRegistrations = new Map(), akf = lhl, Cn(yV, akf, 1);
    }
  }),
  lkf,
  $xi,
  oKt,
  ncs = L({
    "mcpInstallationService.js"() {
      "use strict";

      E(), za(), qt(), Ve(), fs(), Un(), kt(), zp(), Ss(), I2(), UZa(), jCe(), tat(), er(), jm(), sKt(), yX(), Hl(), lkf = !1, $xi = Qn("mcpInstallationService"), oKt = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          if (super(), this.mcpService = t, this.fileService = e, this.uriIdentityService = n, this.analyticsService = i, this.composerNotificationService = r, this.composerDataService = s, this.storageService = o, this.workbenchCommandRegistry = a, this._onDidChangeProposedServer = this._register(new Ze()), this.onDidChangeProposedServer = this._onDidChangeProposedServer.event, this._log = ohl(l, "installation"), [this.proposedServer_reactive, this.setProposedServerSignal] = Yt(), [this.mcpSuccessNotification_reactive, this.setMCPSuccessNotification] = Yt(), lkf) {
            const c = {
                name: "Notion",
                description: "Connect your Notion workspace to search, update, and trigger workflows across tools.",
                icon: "https://www.notion.so/images/notion-logo-block-main.svg",
                endpoint: "https://mcp.notion.com/mcp",
                isFeatured: !0
              },
              u = this.composerDataService.selectedComposerId;
            u && this.composerNotificationService.showNotification({
              type: GT.MCP,
              composerId: u,
              url: "https://www.notion.so/cursorai/Ryo-s-Journal-161da74ef045007ac1bf36660e08e4a4",
              mcpInfo: c
            });
          }
          this._register(this.workbenchCommandRegistry.registerCommand({
            id: "mcp.deeplinkInstall",
            handler: (c, u, d) => {
              this.setProposedServer({
                name: u,
                server: d
              });
            }
          }));
        }
        setProposedServer(t) {
          this.setProposedServerSignal(t), this._onDidChangeProposedServer.fire(t);
        }
        getProposedServer() {
          return this.proposedServer_reactive();
        }
        async installProposedServer() {
          const t = this.proposedServer_reactive();
          if (!t) {
            this._log("error", "[MCPInstallationService] No server to install");
            return;
          }
          const e = await this.mcpService.getUserConfigFilePath();
          let n = {
            mcpServers: {}
          };
          try {
            if (await this.fileService.exists(e)) {
              const r = await this.fileService.readFile(e),
                s = JSON.parse(r.value.toString());
              s && typeof s.mcpServers == "object" && s.mcpServers !== null && !Array.isArray(s.mcpServers) && (n = s);
            } else {
              const r = this.uriIdentityService.extUri.dirname(e);
              (await this.fileService.exists(r)) || (await this.fileService.createFolder(r));
            }
          } catch (i) {
            this._log("error", "[MCPInstallationService] Error reading config file", i);
          }
          n.mcpServers[t.name] = t.server;
          try {
            const i = JSON.stringify(n, null, 2);
            await this.fileService.writeFile(e, Ar.fromString(i)), this.clearInstallation();
            const r = t.server.command;
            let s = "";
            r && r.startsWith("npx") ? s = r.split(" ").slice(0, 3).join(" ") : r && r.startsWith("uvx") && (s = r.split(" ").slice(0, 2).join(" ")), this.analyticsService.trackEvent("mcp.installed", {
              name: t.name,
              url: t.server.url,
              command: s,
              deeplink: !0
            });
          } catch (i) {
            this._log("error", `[MCPInstallationService] Error writing to config file ${e.toString()}`, i);
          }
        }
        clearInstallation() {
          this.setProposedServer(void 0);
        }
        updateProposedServer(t) {
          this.setProposedServer(t);
        }
        showMCPNotification(t, e, n) {
          if (this.isMCPServerDismissed(e.name)) return;
          try {
            if (e.name === KVt) {
              const r = KVt.toLowerCase();
              if (this.mcpService.allServers().some(o => o.command === "npx" && Array.isArray(o.args) && o.args.length >= 2 && o.args[0] === "-y" && (o.args[1] === "@playwright/mcp@latest" || o.args[1]?.startsWith("@playwright/mcp")) || o.name?.toLowerCase().includes(r))) return;
            } else {
              const r = e.endpoint;
              if (r) try {
                const s = new URL(r),
                  o = this.mcpService.allServers(),
                  a = this.mcpService.statusCache(),
                  l = o.find(c => {
                    if (!c.url) return !1;
                    try {
                      const u = new URL(c.url);
                      return u.href === s.href || u.origin === s.origin;
                    } catch {
                      return c.url === r;
                    }
                  });
                if (l && a[l.identifier]?.type !== "needsAuth") return;
              } catch {}
            }
          } catch {}
          const i = n ?? this.composerDataService.selectedComposerId;
          i && this.composerNotificationService.showNotification({
            type: GT.MCP,
            composerId: i,
            url: t,
            mcpInfo: e,
            priority: Oqe.ACTION
          });
        }
        clearMCPNotification() {
          this.composerNotificationService.clearNotification(GT.MCP);
        }
        getButtonLabelForMCPServer(t) {
          return t.name === KVt ? "Enable" : this.findMCPServerAuthUrl(t) ? "Connect" : "Add";
        }
        findMCPServerAuthUrl(t) {
          const e = t.endpoint;
          if (e) try {
            const n = new URL(e),
              i = this.mcpService.allServers(),
              r = this.mcpService.statusCache();
            for (const s of i) if (s.url) try {
              const o = new URL(s.url);
              if (o.href === n.href || o.origin === n.origin) {
                const l = r[s.identifier];
                if (l && l.type === "needsAuth" && l.authorizationUrl) return l.authorizationUrl;
              }
            } catch {
              if (s.url === e) {
                const o = r[s.identifier];
                if (o && o.type === "needsAuth" && o.authorizationUrl) return o.authorizationUrl;
              }
            }
          } catch {}
        }
        showMCPSuccessNotification(t) {
          this.setMCPSuccessNotification({
            serverName: t,
            message: "Done. Cursor can now see logs and view your browser."
          });
        }
        clearMCPSuccessNotification() {
          this.setMCPSuccessNotification(void 0);
        }
        getDismissedServers() {
          const t = this.storageService.get(oKt.DISMISSED_SERVERS_KEY, 0, "[]");
          try {
            const e = JSON.parse(t);
            return Array.isArray(e) ? e.filter(n => typeof n == "string") : [];
          } catch {
            return [];
          }
        }
        dismissMCPServer(t) {
          const e = this.getDismissedServers();
          e.includes(t) || (e.push(t), this.storageService.store(oKt.DISMISSED_SERVERS_KEY, JSON.stringify(e), 0, 1));
        }
        isMCPServerDismissed(t) {
          return this.getDismissedServers().includes(t);
        }
      }, oKt.DISMISSED_SERVERS_KEY = "mcp.dismissedServers", oKt = Ae([F(0, Iw), F(1, Vr), F(2, rh), F(3, Zr), F(4, pTt), F(5, no), F(6, yi), F(7, yV), F(8, qh)], oKt), Cn($xi, oKt, 1);
    }
  }),
  chl,
  ckf = L({
    "mcp_connectweb.js"() {
      "use strict";

      E(), aZr(), hr(), chl = {
        typeName: "aiserver.v1.MCPRegistryService",
        methods: {
          getKnownServers: {
            name: "GetKnownServers",
            I: arm,
            O: lrm,
            kind: Se.Unary
          }
        }
      };
    }
  });
function Kzk(t) {
  return typeof t == "number" && Number.isInteger(t) && t > 0;
}
function uhl(t) {
  if (t === void 0) return dRn;
  const e = t.getDynamicConfigParam(ukf, "rpcTimeoutMs", {
    disableExposureLog: !0
  });
  return Kzk(e) ? e : dRn;
}
var ukf,
  dRn,
  dhl = L({
    "marketplaceListingConfig.js"() {
      "use strict";

      E(), ukf = "marketplace_listing_config", dRn = 15e3;
    }
  });
function Yzk(t, e) {
  return e[t];
}
function Xzk(t, e, n) {
  if (t !== void 0) return t.map(i => n({
    principalKind: Yzk(i.principalKind, e),
    principalId: i.principalId
  }));
}
function Qzk(t) {
  if (t !== void 0) return pkf[t];
}
function Zzk(t) {
  if (t !== void 0) return t.flatMap(e => {
    const n = e.principalKind ?? e.principal_kind,
      i = e.principalId ?? e.principal_id ?? "",
      r = Qzk(n);
    return r === void 0 || i.length === 0 ? [] : [{
      principalKind: r,
      principalId: i
    }];
  });
}
function dkf(t) {
  if (t.id === void 0 || t.id === null) return;
  const e = t.teamConfig?.directoryGroupIds ?? t.team_config?.directory_group_ids,
    n = t.teamConfig?.accessGrants ?? t.team_config?.access_grants,
    i = t.requiredPluginInstalls ?? t.required_plugin_installs;
  return {
    id: String(t.id),
    name: t.name ?? "",
    displayName: t.displayName ?? t.display_name ?? void 0,
    description: t.description ?? void 0,
    gitUrl: t.gitUrl ?? t.git_url ?? void 0,
    gitRef: t.gitRef ?? t.git_ref ?? void 0,
    userId: t.userId ?? t.user_id ?? void 0,
    teamId: t.teamId ?? t.team_id ?? void 0,
    directoryGroupIds: e ? Array.from(e, r => Number(r)) : void 0,
    accessGrants: Zzk(n),
    requiredPluginInstalls: i ? Array.from(i, r => ({
      pluginId: String(r.pluginId ?? r.plugin_id ?? ""),
      directoryGroupIds: Array.from(r.directoryGroupIds ?? r.directory_group_ids ?? [], s => Number(s))
    })) : void 0,
    autoReindex: t.autoReindex ?? t.auto_reindex ?? void 0,
    isDefault: t.isDefault ?? t.is_default ?? void 0,
    allowUserPublish: t.allowUserPublish ?? t.allow_user_publish ?? void 0,
    distributionGitUrl: t.distributionGitUrl ?? t.distribution_git_url ?? void 0
  };
}
function Jzk(t) {
  switch (t) {
    case _pe.UNSPECIFIED:
      return "unspecified";
    case _pe.DRAFT:
      return "draft";
    case _pe.PENDING_APPROVAL:
      return "pending-approval";
    case _pe.APPROVED:
      return "approved";
    case _pe.REJECTED:
      return "rejected";
    case _pe.UNLISTED:
      return "unlisted";
    default:
      return "unknown";
  }
}
function eVk(t) {
  switch (t) {
    case "draft":
      return _pe.DRAFT;
    case "pending-approval":
      return _pe.PENDING_APPROVAL;
    case "approved":
      return _pe.APPROVED;
    case "rejected":
      return _pe.REJECTED;
    case "unlisted":
      return _pe.UNLISTED;
    default:
      return _pe.UNSPECIFIED;
  }
}
function tVk(t) {
  switch (t) {
    case kF.UNSPECIFIED:
      return "unspecified";
    case kF.PUBLIC_LISTED:
      return "public-listed";
    case kF.PUBLIC_UNLISTED:
      return "public-unlisted";
    case kF.PUBLIC_DRAFT:
      return "public-draft";
    case kF.PUBLIC_PENDING:
      return "public-pending";
    case kF.PUBLIC_REJECTED:
      return "public-rejected";
    case kF.PUBLISHER_SUBMISSION:
      return "publisher-submission";
    case kF.PRIVATE_ACTIVE:
      return "private-active";
    case kF.PUBLIC_DEPRECATED:
      return "public-deprecated";
    case kF.PRIVATE_DEPRECATED:
      return "private-deprecated";
    case kF.PUBLIC_INVALID:
      return "public-invalid";
    case kF.PRIVATE_INVALID:
      return "private-invalid";
    default:
      return "unknown";
  }
}
function nVk(t) {
  switch (t) {
    case "public-listed":
      return kF.PUBLIC_LISTED;
    case "public-unlisted":
      return kF.PUBLIC_UNLISTED;
    case "public-draft":
      return kF.PUBLIC_DRAFT;
    case "public-pending":
      return kF.PUBLIC_PENDING;
    case "public-rejected":
      return kF.PUBLIC_REJECTED;
    case "publisher-submission":
      return kF.PUBLISHER_SUBMISSION;
    case "private-active":
      return kF.PRIVATE_ACTIVE;
    case "public-deprecated":
      return kF.PUBLIC_DEPRECATED;
    case "private-deprecated":
      return kF.PRIVATE_DEPRECATED;
    case "public-invalid":
      return kF.PUBLIC_INVALID;
    case "private-invalid":
      return kF.PRIVATE_INVALID;
    default:
      return kF.UNSPECIFIED;
  }
}
function iVk(t) {
  switch (t) {
    case void 0:
      return;
    case tie.DEFAULT:
      return "default";
    case tie.REQUIRED:
      return "required";
    default:
      return "available";
  }
}
function hkf(t) {
  switch (t) {
    case void 0:
      return;
    case "default":
      return tie.DEFAULT;
    case "required":
      return tie.REQUIRED;
    default:
      return tie.OPTIONAL;
  }
}
function Hxi(t, e) {
  return !t || !Array.isArray(t[e]) ? [] : t[e].filter(n => typeof n == "string");
}
function rVk(t) {
  const e = t?.capabilities;
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const i of e) {
    if (typeof i != "string" || !(i in gyi)) return [];
    const r = i;
    n.includes(r) || n.push(r);
  }
  return n.sort();
}
function wJ(t) {
  return Array.isArray(t) ? t.map(e => ({
    name: e.name,
    description: e.description,
    sourceUrl: e.sourceUrl,
    sourcePath: e.sourcePath
  })).filter(e => e.name.length > 0) : [];
}
function xF(t) {
  const e = Kfn(t),
    n = e.manifest,
    i = wJ(e.skills),
    r = wJ(e.subagents),
    s = wJ(e.hooks),
    o = wJ(e.rules),
    a = wJ(e.mcpServers),
    l = wJ(e.commands),
    c = Hxi(n, "agents"),
    u = Hxi(n, "skills"),
    d = Hxi(n, "hooks"),
    h = Hxi(n, "mcpServers"),
    p = Hxi(n, "commands"),
    f = i.length > 0 ? i : u.map(k => ({
      name: k
    })),
    g = r.length > 0 ? r : c.map(k => ({
      name: k
    })),
    _ = s.length > 0 ? s : d.map(k => ({
      name: k
    })),
    b = o,
    y = a.length > 0 ? a : h.map(k => ({
      name: k
    })),
    S = l.length > 0 ? l : p.map(k => ({
      name: k
    }));
  return {
    ...e,
    id: t.id.toString(),
    status: Jzk(e.status),
    lifecycleState: tVk(e.lifecycleState),
    teamMarketplaceInstallMode: iVk(e.teamMarketplaceInstallMode),
    license: typeof n?.license == "string" ? n.license : void 0,
    capabilities: rVk(n),
    skills: f,
    subagents: g,
    hooks: _,
    rules: b,
    mcpServers: y,
    commands: S,
    variables: t.variables !== void 0 ? t.variables.toJson() : void 0,
    teamMarketplaceConfiguredVariables: t.teamMarketplaceConfiguredVariables !== void 0 ? t.teamMarketplaceConfiguredVariables.toJson() : void 0
  };
}
function sVk(t) {
  try {
    return BigInt(t);
  } catch {
    return BigInt(0);
  }
}
function hRn(t) {
  return t.map(e => {
    const {
      sourcePath: n
    } = e;
    return {
      name: e.name,
      description: e.description,
      sourceUrl: e.sourceUrl,
      sourcePath: n
    };
  });
}
function oVk(t) {
  return Kfn(new aL({
    id: sVk(t.id),
    name: t.name,
    displayName: t.displayName,
    description: t.description,
    status: eVk(t.status),
    repositoryUrl: t.repositoryUrl,
    tags: [...t.tags],
    logoUrl: t.logoUrl,
    primaryColor: t.primaryColor,
    isPublished: t.isPublished,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
    publisherId: t.publisherId,
    publisher: t.publisher,
    isDeprecated: t.isDeprecated,
    deprecationMessage: t.deprecationMessage,
    deprecatedAt: t.deprecatedAt,
    replacedByPluginId: t.replacedByPluginId,
    marketplaceId: t.marketplaceId,
    marketplace: t.marketplace,
    gitUrl: t.gitUrl,
    gitRef: t.gitRef,
    gitPath: t.gitPath,
    fullRef: t.fullRef,
    releaseRepo: t.releaseRepo,
    releaseAsset: t.releaseAsset,
    releaseTag: t.releaseTag,
    curatedCategoryKeys: [...t.curatedCategoryKeys],
    minClientVersions: t.minClientVersions,
    teamMarketplaceInstallMode: hkf(t.teamMarketplaceInstallMode),
    lifecycleState: nVk(t.lifecycleState),
    skills: hRn(t.skills),
    subagents: hRn(t.subagents),
    hooks: hRn(t.hooks),
    rules: hRn(t.rules),
    mcpServers: hRn(t.mcpServers),
    commands: hRn(t.commands),
    variables: t.variables !== void 0 ? _h.fromJson(t.variables) : void 0,
    teamMarketplaceConfiguredVariables: t.teamMarketplaceConfiguredVariables !== void 0 ? _h.fromJson(t.teamMarketplaceConfiguredVariables) : void 0
  }));
}
function aVk(t, e) {
  const n = e.marketplaceName,
    i = `${n}/${t.name}`,
    r = wJ(t.skills),
    s = wJ(t.subagents),
    o = wJ(t.hooks),
    a = wJ(t.rules),
    l = wJ(t.mcpServers),
    c = wJ(t.commands),
    u = e.commitSha || e.defaultBranch,
    d = new aL({
      name: t.name,
      displayName: t.displayName || t.name,
      description: t.description || "",
      repositoryUrl: e.repositoryUrl,
      gitUrl: e.repositoryUrl,
      gitRef: u,
      gitPath: t.gitPath,
      logoUrl: t.logoUrl ?? void 0,
      variables: t.variables,
      isPublished: !0,
      fullRef: i,
      marketplace: {
        name: n
      }
    });
  return {
    ...xF(d),
    id: i,
    skills: r,
    subagents: s,
    hooks: o,
    rules: a,
    mcpServers: l,
    commands: c,
    keywords: [],
    capabilities: [],
    loadError: t.parseError ?? void 0
  };
}
function lVk(t) {
  return {
    name: t.name,
    displayName: t.displayName,
    description: t.description,
    gitPath: t.gitPath,
    skills: wJ(t.skills),
    subagents: wJ(t.subagents),
    hooks: wJ(t.hooks),
    rules: wJ(t.rules),
    mcpServers: wJ(t.mcpServers),
    commands: wJ(t.commands),
    logoUrl: t.logoUrl ?? void 0,
    variables: t.variables !== void 0 ? t.variables.toJson() : void 0,
    sourceGitUrl: t.sourceGitUrl ?? void 0,
    sourceGitRef: t.sourceGitRef ?? void 0,
    parseError: t.parseError ?? void 0
  };
}
function cVk(t) {
  return {
    marketplaceName: t.marketplaceName,
    marketplaceDescription: t.marketplaceDescription,
    defaultBranch: t.defaultBranch,
    repositoryUrl: t.repositoryUrl,
    plugins: t.plugins.map(lVk),
    commitSha: t.commitSha
  };
}
var pkf,
  jbe = L({
    "pluginProtoConverters.js"() {
      "use strict";

      E(), Rt(), hr(), Mu(), pkf = [void 0, "USER", "TEAM_MEMBER_GROUP", "TEAM_ADMIN_GROUP", "GROUP"];
    }
  });
function mkf(t) {
  const e = t.trim();
  if (e.length === 0) return e;
  const n = e.startsWith("git@") ? `ssh://${e.replace(":", "/")}` : e;
  try {
    const i = new URL(n.includes("://") ? n : `https://${n}`),
      r = i.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    if (r.length < 2) return i.username = "", i.password = "", i.toString();
    const [s, o] = r;
    if (s === void 0 || o === void 0) return i.username = "", i.password = "", i.toString();
    const a = o.toLowerCase().endsWith(".git") ? o.slice(0, -4) : o;
    return `https://${i.hostname}/${s}/${a}`;
  } catch {
    return e;
  }
}
function uVk(t, e) {
  const n = e.length === 0 ? "no-workspace" : e.join(",");
  return `${t ?? "no-team"}|${n}`;
}
function fkf(t) {
  return `${kkf}.${t}`;
}
function dVk(t) {
  const e = [],
    n = new Set(),
    i = s => {
      const o = s;
      return Array.isArray(o.sources) && o.sources.length > 0 ? o.sources : Array.isArray(s.scopes) && s.scopes.length > 0 ? s.scopes : [];
    },
    r = s => {
      const o = i(s);
      return o.includes("project") ? "project" : o.includes("team") ? "team" : (o.includes("user"), "user");
    };
  for (const s of t) {
    const o = new aL(s.plugin),
      a = xF(o);
    if (n.has(a.id)) continue;
    n.add(a.id);
    const l = r(s),
      c = new Set(i(s));
    e.push({
      plugin: a,
      source: l,
      sources: Array.from(c),
      hasTeamConfiguredVariables: s.hasTeamConfiguredVariables,
      installMode: s.installMode
    });
  }
  return e;
}
function hVk(t) {
  return t.replace(/[-_]/g, " ").replace(/\b\w/g, e => e.toUpperCase());
}
function gkf(t) {
  return `${rcs}${t.name}`;
}
function pVk(t) {
  return t.startsWith(rcs);
}
function vkf(t) {
  if (pVk(t)) return t.slice(rcs.length);
}
function hhl(t, e, n) {
  switch (t.source) {
    case "user-local":
      return t.id === e || gkf(t) === e;
    case "extension":
      return t.id === e || _kf(t) === e;
    case "claude-plugin":
    case "cursor-first-party":
    case "cursor-third-party":
      {
        if (t.id === e) return !0;
        if (n === void 0) return !1;
        const i = (n.name ?? "").trim();
        if (i.length === 0 || i !== t.name) return !1;
        const r = (t.marketplace ?? "").trim(),
          s = (n.marketplace?.name ?? "").trim();
        return r.length > 0 && r === s;
      }
    default:
      return t.source;
  }
}
function mVk(t) {
  return vkf(t) ?? t;
}
function _kf(t) {
  const e = t.extensionId?.trim(),
    n = (t.localPath ?? t.installPath).trim();
  return e && n ? `extension:${e}:${n}` : n ? `extension:path:${n}` : `extension:${t.id}`;
}
function phl(t, e) {
  const n = o => ({
      name: o
    }),
    i = t.variablesSchema,
    r = new aL({
      name: t.name,
      displayName: hVk(t.name),
      description: "",
      skills: (t.skillNames ?? []).map(n),
      subagents: (t.agentNames ?? []).map(n),
      rules: (t.ruleNames ?? []).map(n),
      hooks: t.hookNames !== void 0 ? t.hookNames.map(n) : Array.from({
        length: t.hooksCount
      }, (o, a) => ({
        name: `hook-${a}`
      })),
      mcpServers: (t.mcpServerNames ?? []).map(n),
      commands: (t.commandNames ?? []).map(n),
      ...(i !== void 0 && {
        variables: _h.fromJson(i)
      })
    });
  return {
    plugin: {
      ...xF(r),
      id: e,
      ...(t.manifestVersion !== void 0 && {
        version: t.manifestVersion
      }),
      ...(t.homepageUrl !== void 0 && {
        homepageUrl: t.homepageUrl
      }),
      ...(t.repositoryUrl !== void 0 && {
        manifestRepositoryUrl: t.repositoryUrl
      }),
      capabilities: t.capabilities ?? [],
      ...(t.loadError !== void 0 && t.loadError.length > 0 ? {
        loadError: t.loadError
      } : {})
    },
    sources: ["user"],
    configuredVariables: t.configuredVariables
  };
}