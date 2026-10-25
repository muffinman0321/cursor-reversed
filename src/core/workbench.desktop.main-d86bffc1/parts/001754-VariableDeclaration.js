var _tr,
  btr,
  OIo = W({
    "videoAnnotationService.js"() {
      "use strict";

      I(), E1(), mi(), Rp(), Ov(), Ct(), we(), eo(), nt(), Mn(), Cw(), eh(), _qt(), Xn(), _1t(), azt(), _tr = vn("videoAnnotationService"), btr = class extends Ee {
        constructor(e, t, n, i) {
          super(), this.aiService = e, this.cloudAgentStorageService = t, this.cloudAgentCacheService = n, this.logService = i, this._cache = new Map(), this._latestBlobKey = new Map(), this._suppressedLoadBlobKey = new Map(), this._streamSourcedBcIds = new Set(), this._purgeGuard = new RTe(), this._blobStores = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
        }
        getAnnotations(e) {
          return this._cache.get(e)?.annotations ?? dHt;
        }
        async ensureLoaded(e, t) {
          if (this._streamSourcedBcIds.has(e)) return;
          const n = this._purgeGuard.capture(e);
          let i;
          try {
            const {
              value: r
            } = await this.cloudAgentStorageService.getCloudAgentState({
              bcId: e,
              composerId: t
            });
            i = r.videoAnnotationsBlobId;
          } catch (r) {
            if (this._streamSourcedBcIds.has(e)) return;
            const s = `[VideoAnnotationService] Failed to read videoAnnotationsBlobId bcId=${e} composerId=${t}`;
            pw_(r) ? this.logService.debug(s, r) : this.logService.warn(s, r);
            return;
          }
          n.isCurrent() && (this._streamSourcedBcIds.has(e) || (await this._applyLatestBlobId(e, i, `storage composerId=${t}`)));
        }
        async ensureLoadedFromBlobId(e, t) {
          this._streamSourcedBcIds.add(e), await this._applyLatestBlobId(e, t, "stream");
        }
        releaseStreamSource(e) {
          this._streamSourcedBcIds.delete(e);
        }
        releaseAgent(e) {
          this._purgeAgent(e);
        }
        dispose() {
          this._cache.clear(), this._blobStores.clear(), this._latestBlobKey.clear(), this._suppressedLoadBlobKey.clear(), this._streamSourcedBcIds.clear(), this._purgeGuard.clear(), super.dispose();
        }
        _purgeAgent(e) {
          this._blobStores.delete(e), this._cache.delete(e), this._latestBlobKey.delete(e), this._suppressedLoadBlobKey.delete(e), this._streamSourcedBcIds.delete(e), this._purgeGuard.delete(e);
        }
        async _applyLatestBlobId(e, t, n) {
          const i = this._blobKey(t),
            r = this._latestBlobKey.get(e);
          if (this._latestBlobKey.set(e, i), r !== void 0 && r !== i && this._suppressedLoadBlobKey.delete(e), i === "empty") {
            if (this._suppressedLoadBlobKey.delete(e), this._cache.get(e)?.blobKey === "empty") return;
            const s = this._cache.has(e);
            this._cache.set(e, {
              blobKey: "empty",
              annotations: dHt
            }), s && this._onDidChange.fire(e);
            return;
          }
          if (this._cache.get(e)?.blobKey !== i && this._suppressedLoadBlobKey.get(e) !== i) try {
            if (t === void 0) return;
            const s = await this._blobStoreForAgent(e).getBlob(t);
            if (this._latestBlobKey.get(e) !== i || this._cache.get(e)?.blobKey === i) return;
            const o = Ljd.fromBinary(s);
            this._suppressedLoadBlobKey.delete(e), this._cache.set(e, {
              blobKey: i,
              annotations: $6v(o.entries)
            }), this._onDidChange.fire(e);
          } catch (s) {
            if (this._latestBlobKey.get(e) !== i) return;
            this._suppressedLoadBlobKey.set(e, i);
            const o = this._cache.get(e);
            o !== void 0 && o.blobKey !== i && (this._cache.delete(e), this._onDidChange.fire(e)), this.logService.warn(`[VideoAnnotationService] Failed to load video annotations blob bcId=${e} source=${n} blobKey=${i}`, s);
          }
        }
        _blobKey(e) {
          return e === void 0 || hw_(e) ? "empty" : av(e);
        }
        _blobStoreForAgent(e) {
          const t = this._blobStores.get(e);
          if (t !== void 0) return t;
          const n = vit({
            getBlobFromCache: i => this.cloudAgentCacheService.getBlob(e, i),
            getBlobFromRemote: async i => (await this.aiService.backgroundComposerSyncClient.getBlobForAgentKV(new LLe({
              bcId: e,
              blobId: i
            }), {
              headers: od(zn())
            })).blobData,
            setBlobInCache: (i, r) => {
              this.cloudAgentCacheService.setBlob(e, i, r);
            }
          });
          return this._blobStores.set(e, n), n;
        }
      }, btr = re([C(0, ju), C(1, B0t), C(2, y1t), C(3, Gn)], btr), un(_tr, btr, 1);
    }
  }),
  ytr,
  FIo,
  lIh,
  Str,
  BIo = W({
    "cloudAgentVoiceCallsService.js"() {
      "use strict";

      I(), E1(), Rp(), Ct(), gn(), we(), eo(), nt(), Mn(), Xn(), Cw(), eh(), _1t(), azt(), ytr = vn("cloudAgentVoiceCallsService"), FIo = "empty", lIh = [2e3, 1e4, 3e4], Str = class extends Ee {
        constructor(e, t, n) {
          super(), this.aiService = e, this.cloudAgentCacheService = t, this.logService = n, this._calls = new Map(), this._latestBlobKey = new Map(), this._blobStores = new Map(), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event;
        }
        getCalls(e) {
          return this._calls.get(e)?.calls ?? [];
        }
        loadedAgentIds() {
          return [...this._calls.keys()];
        }
        async applyBlobId(e, t) {
          const n = t === void 0 || t.length === 0 ? FIo : av(t);
          if (this._latestBlobKey.set(e, n), this._calls.get(e)?.blobKey !== n) {
            if (t === void 0 || n === FIo) {
              this._commit(e, n, []);
              return;
            }
            for (let i = 0;; i++) try {
              const r = await this._blobStoreForAgent(e).getBlob(t);
              this._latestBlobKey.get(e) === n && this._commit(e, n, mzd.fromBinary(r).calls);
              return;
            } catch (r) {
              const s = lIh[i];
              if (s === void 0 || this._latestBlobKey.get(e) !== n) {
                this.logService.warn(`[CloudAgentVoiceCallsService] Failed to load voice calls bcId=${e} blobKey=${n}`, r instanceof Error ? r.name : typeof r);
                return;
              }
              if (await $l(s), this._latestBlobKey.get(e) !== n) return;
            }
          }
        }
        releaseAgent(e) {
          this._calls.delete(e), this._latestBlobKey.delete(e), this._blobStores.delete(e);
        }
        _commit(e, t, n) {
          this._calls.set(e, {
            blobKey: t,
            calls: n
          }), this._onDidChange.fire(e);
        }
        _blobStoreForAgent(e) {
          const t = this._blobStores.get(e);
          if (t !== void 0) return t;
          const n = vit({
            getBlobFromCache: i => this.cloudAgentCacheService.getBlob(e, i),
            getBlobFromRemote: async i => (await this.aiService.backgroundComposerSyncClient.getBlobForAgentKV(new LLe({
              bcId: e,
              blobId: i
            }), {
              headers: od(zn())
            })).blobData,
            setBlobInCache: (i, r) => {
              this.cloudAgentCacheService.setBlob(e, i, r);
            }
          });
          return this._blobStores.set(e, n), n;
        }
      }, Str = re([C(0, ju), C(1, y1t), C(2, Gn)], Str), un(ytr, Str, 1);
    }
  });
function mw_(e) {
  return e.trim() === "";
}
function gw_(e) {
  return e === "http:" || e === "https:";
}
function fw_(e) {
  return e.includes(":") ? !0 : /^\d{1,3}(\.\d{1,3}){3}$/.test(e);
}
function UIo(e) {
  const t = e.split(".");
  if (t.length <= 2) return e;
  const n = t.slice(-2).join(".");
  return dIh.has(n) ? t.slice(-3).join(".") : n;
}
function uIh(e, t = 64) {
  try {
    if (mw_(e)) return "";
    const n = new URL(e);
    if (!gw_(n.protocol)) return "";
    const i = n.hostname.toLowerCase();
    return !i || i === "localhost" || fw_(i) ? "" : `https://www.google.com/s2/favicons?domain=${UIo(i)}&sz=${t}`;
  } catch {
    return "";
  }
}
var dIh,
  hIh = W({
    "favicon.js"() {
      "use strict";

      I(), dIh = new Set(["co.uk", "org.uk", "gov.uk", "ac.uk", "me.uk", "co.jp", "co.kr", "co.in", "co.nz", "co.za", "co.il", "com.au", "com.br", "com.cn", "com.mx", "com.tr", "com.sg", "com.hk", "com.tw"]);
    }
  });
function vw_(e) {
  HIo = e;
}
function hy(e, t, n, i, r) {
  if (!HIo) return;
  const s = i instanceof Error ? i : void 0,
    o = {
      mcp_version: pIh,
      ...r
    };
  s && (o.errorMessage = s.message, o.errorStack = s.stack);
  const a = {
    mcpMeta: o
  };
  switch (t) {
    case "error":
      e.error("mcp", n, s, a, czt);
      break;
    case "warn":
      e.warn("mcp", n, a, czt);
      break;
    case "info":
      e.info("mcp", n, a, czt);
      break;
    case "debug":
      e.debug("mcp", n, a, czt);
      break;
    default:
      {
        const c = t;
        e.info("mcp", n, a, czt);
        break;
      }
  }
}
function $Io(e, t) {
  return (n, i, r, s) => {
    r !== void 0 ? console[n](i, r) : console[n](i), hy(e, n, i, r, {
      subkey: t,
      ...s
    });
  };
}
var czt,
  HIo,
  pIh,
  S1t = W({
    "mcpLog.js"() {
      "use strict";

      I(), czt = {
        disableConsoleFallback: !0
      }, HIo = !1, pIh = "snapshots";
    }
  }),
  f4,
  WIo,
  mIh,
  M8 = W({
    "workbenchCommandRegistry.js"() {
      "use strict";

      I(), Ct(), Ag(), l2(), we(), Ir(), ni(), wi(), dn(), Mn(), nt(), ob(), f4 = vn("workbenchCommandRegistry"), WIo = class JDt {
        constructor() {
          this.commands = new Map(), this._onDidRegisterCommand = new be(), this.onDidRegisterCommand = this._onDidRegisterCommand.event, this._onDidUnregisterCommand = new be(), this.onDidUnregisterCommand = this._onDidUnregisterCommand.event;
        }
        registerCommand(t, n) {
          if (!t) throw new Error("invalid command");
          if (typeof t == "string") {
            if (!n) throw new Error("invalid command");
            return this.registerCommand({
              id: t,
              handler: n
            });
          }
          if (t.metadata && Array.isArray(t.metadata.args)) {
            const a = [];
            for (const l of t.metadata.args) a.push(l.constraint);
            const c = t.handler;
            t.handler = function (l, ...u) {
              return b6c(u, a), c(l, ...u);
            };
          }
          const {
            id: i
          } = t;
          let r = this.commands.get(i);
          r || (r = new hA(), this.commands.set(i, r));
          const s = r.unshift(t),
            o = en(() => {
              s(), this.commands.get(i)?.isEmpty() && (this.commands.delete(i), this._onDidUnregisterCommand.fire(i));
            });
          return this._onDidRegisterCommand.fire(i), $O(o);
        }
        registerCommandAlias(t, n) {
          return this.registerCommand(t, (i, ...r) => i.get(Wn).executeCommand(n, ...r));
        }
        getCommand(t) {
          const n = this.commands.get(t);
          return !n || n.isEmpty() ? xi.getCommand(t) : ba.first(n);
        }
        getCommands() {
          const t = new Map();
          for (const [n, i] of xi.getCommands()) t.set(n, i);
          for (const n of this.commands.keys()) {
            const i = this.commands.get(n);
            i && !i.isEmpty() && t.set(n, ba.first(i));
          }
          return t;
        }
        registerAction2(t) {
          const n = new t(),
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
            handler: (c, ...l) => n.run(c, ...l),
            metadata: o.metadata ?? {
              description: n.desc.title
            }
          })), a.push(JDt.acquireGlobalAction(o.id, () => {
            const c = [];
            if (Array.isArray(r)) for (const l of r) c.push(Fn.appendMenuItem(l.id, {
              command: {
                ...o,
                precondition: l.precondition === null ? void 0 : o.precondition
              },
              ...l
            }));else r && c.push(Fn.appendMenuItem(r.id, {
              command: {
                ...o,
                precondition: r.precondition === null ? void 0 : o.precondition
              },
              ...r
            }));
            if (i && (c.push(Fn.appendMenuItem(Le.CommandPalette, {
              command: o,
              when: o.precondition
            })), c.push(Fn.addCommand(o))), Array.isArray(s)) for (const l of s) c.push(rs.registerKeybindingRule({
              ...l,
              id: o.id,
              when: o.precondition ? he.and(o.precondition, l.when) : l.when
            }));else s && c.push(rs.registerKeybindingRule({
              ...s,
              id: o.id,
              when: o.precondition ? he.and(o.precondition, s.when) : s.when
            }));
            return en(() => {
              Oo(c);
            });
          })), en(() => {
            Oo(a);
          });
        }
        static acquireGlobalAction(t, n) {
          const i = JDt.globalActionRegistrations.get(t);
          if (i) return i.refCount += 1, en(() => {
            i.refCount -= 1, i.refCount === 0 && (i.disposable.dispose(), JDt.globalActionRegistrations.delete(t));
          });
          const r = n();
          return JDt.globalActionRegistrations.set(t, {
            disposable: r,
            refCount: 1
          }), en(() => {
            const s = JDt.globalActionRegistrations.get(t);
            s && (s.refCount -= 1, s.refCount === 0 && (s.disposable.dispose(), JDt.globalActionRegistrations.delete(t)));
          });
        }
      }, WIo.globalActionRegistrations = new Map(), mIh = WIo, un(f4, mIh, 1);
    }
  }),
  gIh,
  s9n,
  k1t,
  ktr = W({
    "mcpInstallationService.js"() {
      "use strict";

      I(), Fo(), Ct(), we(), Wi(), Mn(), nt(), ul(), ea(), NA(), Pgo(), Zbe(), r7e(), Vn(), em(), S1t(), M8(), rl(), gIh = !1, s9n = vn("mcpInstallationService"), k1t = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          if (super(), this.mcpService = e, this.fileService = t, this.uriIdentityService = n, this.analyticsService = i, this.composerNotificationService = r, this.composerDataService = s, this.storageService = o, this.workbenchCommandRegistry = a, this._onDidChangeProposedServer = this._register(new be()), this.onDidChangeProposedServer = this._onDidChangeProposedServer.event, this._log = $Io(c, "installation"), [this.proposedServer_reactive, this.setProposedServerSignal] = $t(), [this.mcpSuccessNotification_reactive, this.setMCPSuccessNotification] = $t(), gIh) {
            const l = {
                name: "Notion",
                description: "Connect your Notion workspace to search, update, and trigger workflows across tools.",
                icon: "https://www.notion.so/images/notion-logo-block-main.svg",
                endpoint: "https://mcp.notion.com/mcp",
                isFeatured: !0
              },
              u = this.composerDataService.selectedComposerId;
            u && this.composerNotificationService.showNotification({
              type: jw.MCP,
              composerId: u,
              url: "https://www.notion.so/cursorai/Ryo-s-Journal-161da74ef045007ac1bf36660e08e4a4",
              mcpInfo: l
            });
          }
          this._register(this.workbenchCommandRegistry.registerCommand({
            id: "mcp.deeplinkInstall",
            handler: (l, u, h) => {
              this.setProposedServer({
                name: u,
                server: h
              });
            }
          }));
        }
        setProposedServer(e) {
          this.setProposedServerSignal(e), this._onDidChangeProposedServer.fire(e);
        }
        getProposedServer() {
          return this.proposedServer_reactive();
        }
        async installProposedServer() {
          const e = this.proposedServer_reactive();
          if (!e) {
            this._log("error", "[MCPInstallationService] No server to install");
            return;
          }
          const t = await this.mcpService.getUserConfigFilePath();
          let n = {
            mcpServers: {}
          };
          try {
            if (await this.fileService.exists(t)) {
              const r = await this.fileService.readFile(t),
                s = JSON.parse(r.value.toString());
              s && typeof s.mcpServers == "object" && s.mcpServers !== null && !Array.isArray(s.mcpServers) && (n = s);
            } else {
              const r = this.uriIdentityService.extUri.dirname(t);
              (await this.fileService.exists(r)) || (await this.fileService.createFolder(r));
            }
          } catch (i) {
            this._log("error", "[MCPInstallationService] Error reading config file", i);
          }
          n.mcpServers[e.name] = e.server;
          try {
            const i = JSON.stringify(n, null, 2);
            await this.fileService.writeFile(t, Ai.fromString(i)), this.clearInstallation();
            const r = e.server.command;
            let s = "";
            r && r.startsWith("npx") ? s = r.split(" ").slice(0, 3).join(" ") : r && r.startsWith("uvx") && (s = r.split(" ").slice(0, 2).join(" ")), this.analyticsService.trackEvent("mcp.installed", {
              name: e.name,
              url: e.server.url,
              command: s,
              deeplink: !0
            });
          } catch (i) {
            this._log("error", `[MCPInstallationService] Error writing to config file ${t.toString()}`, i);
          }
        }
        clearInstallation() {
          this.setProposedServer(void 0);
        }
        updateProposedServer(e) {
          this.setProposedServer(e);
        }
        showMCPNotification(e, t, n) {
          if (this.isMCPServerDismissed(t.name)) return;
          try {
            if (t.name === h1t) {
              const r = h1t.toLowerCase();
              if (this.mcpService.allServers().some(o => o.command === "npx" && Array.isArray(o.args) && o.args.length >= 2 && o.args[0] === "-y" && (o.args[1] === "@playwright/mcp@latest" || o.args[1]?.startsWith("@playwright/mcp")) || o.name?.toLowerCase().includes(r))) return;
            } else {
              const r = t.endpoint;
              if (r) try {
                const s = new URL(r),
                  o = this.mcpService.allServers(),
                  a = this.mcpService.statusCache(),
                  c = o.find(l => {
                    if (!l.url) return !1;
                    try {
                      const u = new URL(l.url);
                      return u.href === s.href || u.origin === s.origin;
                    } catch {
                      return l.url === r;
                    }
                  });
                if (c && a[c.identifier]?.type !== "needsAuth") return;
              } catch {}
            }
          } catch {}
          const i = n ?? this.composerDataService.selectedComposerId;
          i && this.composerNotificationService.showNotification({
            type: jw.MCP,
            composerId: i,
            url: e,
            mcpInfo: t,
            priority: WLe.ACTION
          });
        }
        clearMCPNotification() {
          this.composerNotificationService.clearNotification(jw.MCP);
        }
        getButtonLabelForMCPServer(e) {
          return e.name === h1t ? "Enable" : this.findMCPServerAuthUrl(e) ? "Connect" : "Add";
        }
        findMCPServerAuthUrl(e) {
          const t = e.endpoint;
          if (t) try {
            const n = new URL(t),
              i = this.mcpService.allServers(),
              r = this.mcpService.statusCache();
            for (const s of i) if (s.url) try {
              const o = new URL(s.url);
              if (o.href === n.href || o.origin === n.origin) {
                const c = r[s.identifier];
                if (c && c.type === "needsAuth" && c.authorizationUrl) return c.authorizationUrl;
              }
            } catch {
              if (s.url === t) {
                const o = r[s.identifier];
                if (o && o.type === "needsAuth" && o.authorizationUrl) return o.authorizationUrl;
              }
            }
          } catch {}
        }
        showMCPSuccessNotification(e) {
          this.setMCPSuccessNotification({
            serverName: e,
            message: "Done. Cursor can now see logs and view your browser."
          });
        }
        clearMCPSuccessNotification() {
          this.setMCPSuccessNotification(void 0);
        }
        getDismissedServers() {
          const e = this.storageService.get(k1t.DISMISSED_SERVERS_KEY, 0, "[]");
          try {
            const t = JSON.parse(e);
            return Array.isArray(t) ? t.filter(n => typeof n == "string") : [];
          } catch {
            return [];
          }
        }
        dismissMCPServer(e) {
          const t = this.getDismissedServers();
          t.includes(e) || (t.push(e), this.storageService.store(k1t.DISMISSED_SERVERS_KEY, JSON.stringify(t), 0, 1));
        }
        isMCPServerDismissed(e) {
          return this.getDismissedServers().includes(e);
        }
      }, k1t.DISMISSED_SERVERS_KEY = "mcp.dismissedServers", k1t = re([C(0, $0), C(1, Mi), C(2, xa), C(3, Yo), C(4, Qtt), C(5, Qs), C(6, _n), C(7, f4), C(8, Yh)], k1t), un(s9n, k1t, 1);
    }
  }),
  GIo,
  fIh = W({
    "mcp_connectweb.js"() {
      "use strict";

      I(), cVi(), yi(), GIo = {
        typeName: "aiserver.v1.MCPRegistryService",
        methods: {
          getKnownServers: {
            name: "GetKnownServers",
            I: Jad,
            O: ecd,
            kind: se.Unary
          }
        }
      };
    }
  });
function _w_(e) {
  return typeof e == "number" && Number.isInteger(e) && e > 0;
}
function jIo(e) {
  if (e === void 0) return lzt;
  const t = e.getDynamicConfigParam(vIh, "rpcTimeoutMs", {
    disableExposureLog: !0
  });
  return _w_(t) ? t : lzt;
}
var vIh,
  lzt,
  VIo = W({
    "marketplaceListingConfig.js"() {
      "use strict";

      I(), vIh = "marketplace_listing_config", lzt = 15e3;
    }
  });
function bw_(e, t) {
  return t[e];
}
function yw_(e, t, n) {
  if (e !== void 0) return e.map(i => n({
    principalKind: bw_(i.principalKind, t),
    principalId: i.principalId
  }));
}
function Sw_(e) {
  if (e !== void 0) return yIh[e];
}
function kw_(e) {
  if (e !== void 0) return e.flatMap(t => {
    const n = t.principalKind ?? t.principal_kind,
      i = t.principalId ?? t.principal_id ?? "",
      r = Sw_(n);
    return r === void 0 || i.length === 0 ? [] : [{
      principalKind: r,
      principalId: i
    }];
  });
}
function _Ih(e) {
  if (e.id === void 0 || e.id === null) return;
  const t = e.teamConfig?.directoryGroupIds ?? e.team_config?.directory_group_ids,
    n = e.teamConfig?.accessGrants ?? e.team_config?.access_grants,
    i = e.requiredPluginInstalls ?? e.required_plugin_installs;
  return {
    id: String(e.id),
    name: e.name ?? "",
    displayName: e.displayName ?? e.display_name ?? void 0,
    description: e.description ?? void 0,
    gitUrl: e.gitUrl ?? e.git_url ?? void 0,
    gitRef: e.gitRef ?? e.git_ref ?? void 0,
    userId: e.userId ?? e.user_id ?? void 0,
    teamId: e.teamId ?? e.team_id ?? void 0,
    directoryGroupIds: t ? Array.from(t, r => Number(r)) : void 0,
    accessGrants: kw_(n),
    requiredPluginInstalls: i ? Array.from(i, r => ({
      pluginId: String(r.pluginId ?? r.plugin_id ?? ""),
      directoryGroupIds: Array.from(r.directoryGroupIds ?? r.directory_group_ids ?? [], s => Number(s))
    })) : void 0,
    autoReindex: e.autoReindex ?? e.auto_reindex ?? void 0,
    isDefault: e.isDefault ?? e.is_default ?? void 0,
    allowUserPublish: e.allowUserPublish ?? e.allow_user_publish ?? void 0,
    distributionGitUrl: e.distributionGitUrl ?? e.distribution_git_url ?? void 0
  };
}
function ww_(e) {
  switch (e) {
    case Cte.UNSPECIFIED:
      return "unspecified";
    case Cte.DRAFT:
      return "draft";
    case Cte.PENDING_APPROVAL:
      return "pending-approval";
    case Cte.APPROVED:
      return "approved";
    case Cte.REJECTED:
      return "rejected";
    case Cte.UNLISTED:
      return "unlisted";
    default:
      return "unknown";
  }
}
function Cw_(e) {
  switch (e) {
    case "draft":
      return Cte.DRAFT;
    case "pending-approval":
      return Cte.PENDING_APPROVAL;
    case "approved":
      return Cte.APPROVED;
    case "rejected":
      return Cte.REJECTED;
    case "unlisted":
      return Cte.UNLISTED;
    default:
      return Cte.UNSPECIFIED;
  }
}
function Tw_(e) {
  switch (e) {
    case xN.UNSPECIFIED:
      return "unspecified";
    case xN.PUBLIC_LISTED:
      return "public-listed";
    case xN.PUBLIC_UNLISTED:
      return "public-unlisted";
    case xN.PUBLIC_DRAFT:
      return "public-draft";
    case xN.PUBLIC_PENDING:
      return "public-pending";
    case xN.PUBLIC_REJECTED:
      return "public-rejected";
    case xN.PUBLISHER_SUBMISSION:
      return "publisher-submission";
    case xN.PRIVATE_ACTIVE:
      return "private-active";
    case xN.PUBLIC_DEPRECATED:
      return "public-deprecated";
    case xN.PRIVATE_DEPRECATED:
      return "private-deprecated";
    case xN.PUBLIC_INVALID:
      return "public-invalid";
    case xN.PRIVATE_INVALID:
      return "private-invalid";
    default:
      return "unknown";
  }
}
function Ew_(e) {
  switch (e) {
    case "public-listed":
      return xN.PUBLIC_LISTED;
    case "public-unlisted":
      return xN.PUBLIC_UNLISTED;
    case "public-draft":
      return xN.PUBLIC_DRAFT;
    case "public-pending":
      return xN.PUBLIC_PENDING;
    case "public-rejected":
      return xN.PUBLIC_REJECTED;
    case "publisher-submission":
      return xN.PUBLISHER_SUBMISSION;
    case "private-active":
      return xN.PRIVATE_ACTIVE;
    case "public-deprecated":
      return xN.PUBLIC_DEPRECATED;
    case "private-deprecated":
      return xN.PRIVATE_DEPRECATED;
    case "public-invalid":
      return xN.PUBLIC_INVALID;
    case "private-invalid":
      return xN.PRIVATE_INVALID;
    default:
      return xN.UNSPECIFIED;
  }
}
function Iw_(e) {
  switch (e) {
    case void 0:
      return;
    case Nq.DEFAULT:
      return "default";
    case Nq.REQUIRED:
      return "required";
    default:
      return "available";
  }
}
function bIh(e) {
  switch (e) {
    case void 0:
      return;
    case "default":
      return Nq.DEFAULT;
    case "required":
      return Nq.REQUIRED;
    default:
      return Nq.OPTIONAL;
  }
}
function o9n(e, t) {
  return !e || !Array.isArray(e[t]) ? [] : e[t].filter(n => typeof n == "string");
}
function xw_(e) {
  const t = e?.capabilities;
  if (!Array.isArray(t)) return [];
  const n = [];
  for (const i of t) {
    if (typeof i != "string" || !(i in o6i)) return [];
    const r = i;
    n.includes(r) || n.push(r);
  }
  return n.sort();
}
function qG(e) {
  return Array.isArray(e) ? e.map(t => ({
    name: t.name,
    description: t.description,
    sourceUrl: t.sourceUrl,
    sourcePath: t.sourcePath
  })).filter(t => t.name.length > 0) : [];
}
function PF(e) {
  const t = F9t(e),
    n = t.manifest,
    i = qG(t.skills),
    r = qG(t.subagents),
    s = qG(t.hooks),
    o = qG(t.rules),
    a = qG(t.mcpServers),
    c = qG(t.commands),
    l = o9n(n, "agents"),
    u = o9n(n, "skills"),
    h = o9n(n, "hooks"),
    p = o9n(n, "mcpServers"),
    g = o9n(n, "commands"),
    f = i.length > 0 ? i : u.map(x => ({
      name: x
    })),
    v = r.length > 0 ? r : l.map(x => ({
      name: x
    })),
    b = s.length > 0 ? s : h.map(x => ({
      name: x
    })),
    y = o,
    w = a.length > 0 ? a : p.map(x => ({
      name: x
    })),
    E = c.length > 0 ? c : g.map(x => ({
      name: x
    }));
  return {
    ...t,
    id: e.id.toString(),
    status: ww_(t.status),
    lifecycleState: Tw_(t.lifecycleState),
    teamMarketplaceInstallMode: Iw_(t.teamMarketplaceInstallMode),
    license: typeof n?.license == "string" ? n.license : void 0,
    capabilities: xw_(n),
    skills: f,
    subagents: v,
    hooks: b,
    rules: y,
    mcpServers: w,
    commands: E,
    variables: e.variables !== void 0 ? e.variables.toJson() : void 0,
    teamMarketplaceConfiguredVariables: e.teamMarketplaceConfiguredVariables !== void 0 ? e.teamMarketplaceConfiguredVariables.toJson() : void 0
  };
}
function Aw_(e) {
  try {
    return BigInt(e);
  } catch {
    return BigInt(0);
  }
}
function uzt(e) {
  return e.map(t => {
    const {
      sourcePath: n
    } = t;
    return {
      name: t.name,
      description: t.description,
      sourceUrl: t.sourceUrl,
      sourcePath: n
    };
  });
}
function Rw_(e) {
  return F9t(new FM({
    id: Aw_(e.id),
    name: e.name,
    displayName: e.displayName,
    description: e.description,
    status: Cw_(e.status),
    repositoryUrl: e.repositoryUrl,
    tags: [...e.tags],
    logoUrl: e.logoUrl,
    primaryColor: e.primaryColor,
    isPublished: e.isPublished,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt,
    publisherId: e.publisherId,
    publisher: e.publisher,
    isDeprecated: e.isDeprecated,
    deprecationMessage: e.deprecationMessage,
    deprecatedAt: e.deprecatedAt,
    replacedByPluginId: e.replacedByPluginId,
    marketplaceId: e.marketplaceId,
    marketplace: e.marketplace,
    gitUrl: e.gitUrl,
    gitRef: e.gitRef,
    gitPath: e.gitPath,
    fullRef: e.fullRef,
    releaseRepo: e.releaseRepo,
    releaseAsset: e.releaseAsset,
    releaseTag: e.releaseTag,
    curatedCategoryKeys: [...e.curatedCategoryKeys],
    minClientVersions: e.minClientVersions,
    teamMarketplaceInstallMode: bIh(e.teamMarketplaceInstallMode),
    lifecycleState: Ew_(e.lifecycleState),
    skills: uzt(e.skills),
    subagents: uzt(e.subagents),
    hooks: uzt(e.hooks),
    rules: uzt(e.rules),
    mcpServers: uzt(e.mcpServers),
    commands: uzt(e.commands),
    variables: e.variables !== void 0 ? rd.fromJson(e.variables) : void 0,
    teamMarketplaceConfiguredVariables: e.teamMarketplaceConfiguredVariables !== void 0 ? rd.fromJson(e.teamMarketplaceConfiguredVariables) : void 0
  }));
}
function Mw_(e, t) {
  const n = t.marketplaceName,
    i = `${n}/${e.name}`,
    r = qG(e.skills),
    s = qG(e.subagents),
    o = qG(e.hooks),
    a = qG(e.rules),
    c = qG(e.mcpServers),
    l = qG(e.commands),
    u = t.commitSha || t.defaultBranch,
    h = new FM({
      name: e.name,
      displayName: e.displayName || e.name,
      description: e.description || "",
      repositoryUrl: t.repositoryUrl,
      gitUrl: t.repositoryUrl,
      gitRef: u,
      gitPath: e.gitPath,
      logoUrl: e.logoUrl ?? void 0,
      variables: e.variables,
      isPublished: !0,
      fullRef: i,
      marketplace: {
        name: n
      }
    });
  return {
    ...PF(h),
    id: i,
    skills: r,
    subagents: s,
    hooks: o,
    rules: a,
    mcpServers: c,
    commands: l,
    keywords: [],
    capabilities: [],
    loadError: e.parseError ?? void 0
  };
}
function Dw_(e) {
  return {
    name: e.name,
    displayName: e.displayName,
    description: e.description,
    gitPath: e.gitPath,
    skills: qG(e.skills),
    subagents: qG(e.subagents),
    hooks: qG(e.hooks),
    rules: qG(e.rules),
    mcpServers: qG(e.mcpServers),
    commands: qG(e.commands),
    logoUrl: e.logoUrl ?? void 0,
    variables: e.variables !== void 0 ? e.variables.toJson() : void 0,
    sourceGitUrl: e.sourceGitUrl ?? void 0,
    sourceGitRef: e.sourceGitRef ?? void 0,
    parseError: e.parseError ?? void 0
  };
}
function Pw_(e) {
  return {
    marketplaceName: e.marketplaceName,
    marketplaceDescription: e.marketplaceDescription,
    defaultBranch: e.defaultBranch,
    repositoryUrl: e.repositoryUrl,
    plugins: e.plugins.map(Dw_),
    commitSha: e.commitSha
  };
}
var yIh,
  Zoe = W({
    "pluginProtoConverters.js"() {
      "use strict";

      I(), mi(), yi(), $u(), yIh = [void 0, "USER", "TEAM_MEMBER_GROUP", "TEAM_ADMIN_GROUP", "GROUP"];
    }
  });
function SIh(e) {
  const t = e.trim();
  if (t.length === 0) return t;
  const n = t.startsWith("git@") ? `ssh://${t.replace(":", "/")}` : t;
  try {
    const i = new URL(n.includes("://") ? n : `https://${n}`),
      r = i.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
    if (r.length < 2) return i.username = "", i.password = "", i.toString();
    const [s, o] = r;
    if (s === void 0 || o === void 0) return i.username = "", i.password = "", i.toString();
    const a = o.toLowerCase().endsWith(".git") ? o.slice(0, -4) : o;
    return `https://${i.hostname}/${s}/${a}`;
  } catch {
    return t;
  }
}
function Lw_(e, t) {
  const n = t.length === 0 ? "no-workspace" : t.join(",");
  return `${e ?? "no-team"}|${n}`;
}
function kIh(e) {
  return `${AIh}.${e}`;
}
function Nw_(e) {
  const t = [],
    n = new Set(),
    i = s => {
      const o = s;
      return Array.isArray(o.sources) && o.sources.length > 0 ? o.sources : Array.isArray(s.scopes) && s.scopes.length > 0 ? s.scopes : [];
    },
    r = s => {
      const o = i(s);
      return o.includes("project") ? "project" : o.includes("team") ? "team" : (o.includes("user"), "user");
    };
  for (const s of e) {
    const o = new FM(s.plugin),
      a = PF(o);
    if (n.has(a.id)) continue;
    n.add(a.id);
    const c = r(s),
      l = new Set(i(s));
    t.push({
      plugin: a,
      source: c,
      sources: Array.from(l),
      hasTeamConfiguredVariables: s.hasTeamConfiguredVariables,
      installMode: s.installMode
    });
  }
  return t;
}
function Ow_(e) {
  return e.replace(/[-_]/g, " ").replace(/\b\w/g, t => t.toUpperCase());
}
function wIh(e) {
  return `${Ctr}${e.name}`;
}
function Fw_(e) {
  return e.startsWith(Ctr);
}
function CIh(e) {
  if (Fw_(e)) return e.slice(Ctr.length);
}
function qIo(e, t, n) {
  switch (e.source) {
    case "user-local":
      return e.id === t || wIh(e) === t;
    case "extension":
      return e.id === t || TIh(e) === t;
    case "claude-plugin":
    case "cursor-first-party":
    case "cursor-third-party":
      {
        if (e.id === t) return !0;
        if (n === void 0) return !1;
        const i = (n.name ?? "").trim();
        if (i.length === 0 || i !== e.name) return !1;
        const r = (e.marketplace ?? "").trim(),
          s = (n.marketplace?.name ?? "").trim();
        return r.length > 0 && r === s;
      }
    default:
      return e.source;
  }
}
function Bw_(e) {
  return CIh(e) ?? e;
}
function TIh(e) {
  const t = e.extensionId?.trim(),
    n = (e.localPath ?? e.installPath).trim();
  return t && n ? `extension:${t}:${n}` : n ? `extension:path:${n}` : `extension:${e.id}`;
}
function zIo(e, t) {
  const n = o => ({
      name: o
    }),
    i = e.variablesSchema,
    r = new FM({
      name: e.name,
      displayName: Ow_(e.name),
      description: "",
      skills: (e.skillNames ?? []).map(n),
      subagents: (e.agentNames ?? []).map(n),
      rules: (e.ruleNames ?? []).map(n),
      hooks: e.hookNames !== void 0 ? e.hookNames.map(n) : Array.from({
        length: e.hooksCount
      }, (o, a) => ({
        name: `hook-${a}`
      })),
      mcpServers: (e.mcpServerNames ?? []).map(n),
      commands: (e.commandNames ?? []).map(n),
      ...(i !== void 0 && {
        variables: rd.fromJson(i)
      })
    });
  return {
    plugin: {
      ...PF(r),
      id: t,
      ...(e.manifestVersion !== void 0 && {
        version: e.manifestVersion
      }),
      ...(e.homepageUrl !== void 0 && {
        homepageUrl: e.homepageUrl
      }),
      ...(e.repositoryUrl !== void 0 && {
        manifestRepositoryUrl: e.repositoryUrl
      }),
      capabilities: e.capabilities ?? [],
      ...(e.loadError !== void 0 && e.loadError.length > 0 ? {
        loadError: e.loadError
      } : {})
    },
    sources: ["user"],
    configuredVariables: e.configuredVariables
  };
}