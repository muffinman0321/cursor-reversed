var Rkf,
  Pkf,
  Mkf,
  mhl = L({
    "mcpDisplayName.js"() {
      "use strict";

      E(), Rkf = {
        github: "GitHub",
        gitlab: "GitLab",
        bitbucket: "Bitbucket",
        openai: "OpenAI",
        postgresql: "PostgreSQL",
        postgres: "Postgres",
        mongodb: "MongoDB",
        mysql: "MySQL",
        sqlite: "SQLite",
        graphql: "GraphQL",
        oauth: "OAuth",
        openapi: "OpenAPI",
        linkedin: "LinkedIn",
        youtube: "YouTube",
        macos: "macOS",
        ios: "iOS",
        npm: "npm",
        aws: "AWS",
        gcp: "GCP",
        azure: "Azure",
        mcp: "MCP",
        api: "API",
        cli: "CLI",
        sql: "SQL",
        ssh: "SSH",
        http: "HTTP",
        https: "HTTPS",
        url: "URL",
        uri: "URI",
        uuid: "UUID",
        id: "ID",
        ai: "AI",
        db: "DB",
        ui: "UI",
        sdk: "SDK",
        cdn: "CDN",
        s3: "S3",
        gcs: "GCS"
      }, Pkf = /^[a-z0-9]+(?:[-_\s]+[a-z0-9]+)*$/, Mkf = /[-_\s]+/;
    }
  }),
  Dkf,
  Wxi,
  qCe,
  yEt,
  WPe = L({
    "mcpWellKnownDetection.js"() {
      "use strict";

      E(), _a(), kt(), Un(), qt(), Ve(), Yi(), skf(), ncs(), Ss(), cC(), ckf(), aZr(), jCe(), yR(), bVk(), I2(), jm(), sKt(), wVk(), mhl(), Dkf = ["amazonaws.com", "cloudfront.net", "herokuapp.com", "herokudns.com", "vercel.app", "netlify.app", "fly.dev", "fly.io", "onrender.com", "render.com", "run.app", "googleusercontent.com", "azurewebsites.net", "workers.dev", "pages.dev", "trycloudflare.com", "ngrok.io", "ngrok-free.app", "ngrok.app", "railway.app", "replit.dev", "repl.co", "deno.dev", "modal.run", "modal.host", "koyeb.app"], Wxi = 512 * 1024, qCe = Qn("mcpWellKnownDetectionService"), yEt = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.mcpInstallationService = t, this.analyticsService = e, this.instantiationService = n, this.pluginsProviderService = i, this.cursorOwnedIconDataUris = new Map(), this.registryIconDataUris = new Map(), this.pluginIconDataUris = new Map(), this.knownServerByUrl = new WeakMap(), this.faviconFallbackByUrl = new Map(), this.pluginLogoCandidatesByLookup = new WeakMap(), this.serverLookupByList = new WeakMap(), this.nextIconRequest = 0, this.latestAppliedPluginIconRequests = new Map(), this.attemptedPluginIconSources = new Map(), this._onDidResolveIcons = this._register(new Ze()), this.onDidResolveIcons = this._onDidResolveIcons.event, this._log = ohl(r, "well_known_detection"), this.onDidPluginIconSourcesChange = this.pluginsProviderService.onDidPluginsCacheChange, this.mcpRegistryBackendClient = this._register(this.instantiationService.createInstance(gb, {
            service: chl
          })), this.preResolveCursorOwnedIcons(), this.preResolveWellKnownIcons();
        }
        preResolveCursorOwnedIcons() {
          yEt.resolveIconToDataUri(gyf).then(t => {
            for (const e of uul) this.cursorOwnedIconDataUris.set(e.toLowerCase(), t);
            this._onDidResolveIcons.fire();
          }).catch(t => {
            this._log("debug", "[MCPWellKnownDetection] Failed to pre-resolve Cursor-owned server icon:", t);
          });
        }
        preResolveWellKnownIcons() {
          this.fetchKnownServersCatalog().catch(t => {
            this._log("debug", "[MCPWellKnownDetection] Failed to fetch known servers for icon pre-resolution:", t);
          });
        }
        preResolveKnownServerIcons(t) {
          let e = !1;
          Promise.allSettled(t.entries.map(async ({
            info: n
          }) => {
            if (n.icon) try {
              const i = await yEt.resolveIconToDataUri(n.icon);
              this.registryIconDataUris.has(n) || (this.registryIconDataUris.set(n, i), e = !0);
            } catch (i) {
              this._log("debug", `[MCPWellKnownDetection] Failed to pre-resolve icon for server "${n.name}":`, i);
            }
          })).then(() => {
            e && this._onDidResolveIcons.fire();
          });
        }
        async resolveFirstIcon(t, e) {
          for (const n of e) try {
            return await yEt.resolveIconToDataUri(n);
          } catch (i) {
            this._log("debug", `[MCPWellKnownDetection] Failed icon candidate for server "${t.identifier}":`, i, {
              identifier: t.identifier
            });
          }
        }
        preResolveServerIcons(t) {
          Promise.all(t.map(async e => {
            const n = e.identifier.toLowerCase();
            if (uul.has(n)) return !1;
            let i = !1;
            const r = this.getPluginLogoUrls(e),
              s = r.join(`
`);
            if (r.length > 0 && this.attemptedPluginIconSources.get(n) !== s) {
              this.attemptedPluginIconSources.set(n, s);
              const a = ++this.nextIconRequest,
                l = await this.resolveFirstIcon(e, r),
                c = this.latestAppliedPluginIconRequests.get(n) ?? 0;
              a > c && (this.latestAppliedPluginIconRequests.set(n, a), l ? (this.pluginIconDataUris.set(n, l), i = !0) : this.pluginIconDataUris.delete(n) && (i = !0));
            }
            if (this.pluginIconDataUris.has(n)) return i;
            const o = await this.preResolveRegistryIcon(e);
            return i || o;
          })).then(e => {
            e.some(Boolean) && this._onDidResolveIcons.fire();
          }).catch(e => {
            this._log("debug", "[MCPWellKnownDetection] Failed to pre-resolve server icons:", e);
          });
        }
        async preResolveRegistryIcon(t) {
          let e;
          try {
            e = await this.fetchKnownServersCatalog();
          } catch {
            return !1;
          }
          const n = this.findKnownServerCached(e, t);
          if (!n?.icon || this.registryIconDataUris.has(n)) return !1;
          const i = await this.resolveFirstIcon(t, [n.icon]);
          return !i || this.registryIconDataUris.has(n) ? !1 : (this.registryIconDataUris.set(n, i), !0);
        }
        getPluginLogoUrls(t) {
          const e = this.pluginsProviderService.pluginsCache.get();
          if (!e || !t.pluginManaged || !t.pluginName) return [];
          const n = {
            name: t.pluginName,
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId
          };
          return F1d(this.findPluginLogoCandidatesCached(e, n));
        }
        static async resolveIconToDataUri(t) {
          if (t.startsWith("data:")) return t;
          let e = t;
          t.startsWith("vs/") && (e = Gp.asBrowserUri(t).toString(!0));
          const n = await fetch(e);
          if (!n.ok) throw new Error(`Icon request failed with HTTP ${n.status}`);
          const i = Number(n.headers.get("content-length"));
          if (i > Wxi) throw new Error(`Icon Content-Length ${i} exceeds ${Wxi} bytes`);
          const r = await n.blob();
          if (r.size > Wxi) throw new Error(`Icon size ${r.size} exceeds ${Wxi} bytes`);
          return new Promise((s, o) => {
            const a = new FileReader();
            a.onload = () => s(a.result), a.onerror = () => o(), a.readAsDataURL(r);
          });
        }
        getPreResolvedIconDataUri(t) {
          const e = t.toLowerCase(),
            n = this.pluginIconDataUris.get(e);
          if (n) return n;
          const i = this.getServerLookup(),
            r = i.byIdentifier.get(e);
          if (r) return this.getPreResolvedIconDataUriForServer(r);
          const s = i.byName.get(e);
          return s ? this.getPreResolvedIconDataUriForServer(s) : this.cursorOwnedIconDataUris.get(e) ?? this.getPreResolvedRegistryIconByName(e);
        }
        getPreResolvedIconDataUriForServer(t) {
          const e = t.identifier.toLowerCase(),
            n = this.pluginIconDataUris.get(e) ?? this.cursorOwnedIconDataUris.get(e);
          if (n || !this.knownServersCatalog) return n;
          const i = this.findKnownServerCached(this.knownServersCatalog, t);
          return i ? this.registryIconDataUris.get(i) : void 0;
        }
        getServerDescription(t) {
          const e = t.pluginManaged === !0 && (t.pluginId !== void 0 || t.pluginName !== void 0);
          return this.lookupServerDescription(t.name, e ? {
            name: t.pluginName ?? "",
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId
          } : void 0, t);
        }
        getServerDescriptionByName(t, e, n) {
          return this.lookupServerDescription(t, e !== void 0 ? {
            name: "",
            pluginId: e
          } : void 0, {
            name: t,
            url: n
          });
        }
        getServerDisplayName(t) {
          const e = t.pluginManaged === !0 && (t.pluginId !== void 0 || t.pluginName !== void 0);
          return this.lookupServerDisplayName(t.name, e ? {
            name: t.pluginName ?? "",
            pluginId: t.pluginId,
            marketplaceId: t.marketplaceId
          } : void 0, t);
        }
        getServerDisplayNameByName(t, e, n) {
          return this.lookupServerDisplayName(t, e !== void 0 ? {
            name: "",
            pluginId: e
          } : void 0, {
            name: t,
            url: n
          });
        }
        lookupServerDisplayName(t, e, n) {
          const i = this.knownServersCatalog ? this.findKnownServerCached(this.knownServersCatalog, n)?.name?.trim() : void 0;
          return EVk({
            rawName: t,
            knownServerName: i,
            plugin: this.findPluginDisplayNameInput(e)
          });
        }
        lookupServerDescription(t, e, n) {
          if (e !== void 0) {
            const r = this.findPluginLogoCandidatesCached(this.pluginsProviderService.pluginsCache.get(), e);
            for (const s of r) {
              const o = s.mcpServers?.find(a => a.name === t)?.description?.trim();
              if (o) return o;
            }
          }
          const i = this.knownServersCatalog ? this.findKnownServerCached(this.knownServersCatalog, n)?.description?.trim() : void 0;
          return i || void 0;
        }
        findPluginDisplayNameInput(t) {
          if (t === void 0) return;
          const e = this.findPluginLogoCandidatesCached(this.pluginsProviderService.pluginsCache.get(), t);
          for (const n of e) {
            const i = n.displayName?.trim();
            if (i) return {
              displayName: i,
              mcpServerNames: (n.mcpServers ?? []).map(r => r.name)
            };
          }
        }
        findKnownServerByUrlCached(t, e) {
          let n = this.knownServerByUrl.get(t);
          n || (n = new Map(), this.knownServerByUrl.set(t, n));
          let i = n.get(e);
          return i === void 0 && (i = wkf(t, e) ?? null, n.set(e, i)), i ?? void 0;
        }
        findKnownServerCached(t, e) {
          return e.url ? this.findKnownServerByUrlCached(t, e.url) : kVk(t, e);
        }
        findPluginLogoCandidatesCached(t, e) {
          if (!t) return [];
          let n = this.pluginLogoCandidatesByLookup.get(t);
          n || (n = new Map(), this.pluginLogoCandidatesByLookup.set(t, n));
          const i = JSON.stringify([e.pluginId ?? null, e.marketplaceId ?? null, e.name]);
          let r = n.get(i);
          return r === void 0 && (r = _Vk(t, e), n.set(i, r)), r;
        }
        getPreResolvedRegistryIconByName(t) {
          const e = this.knownServersCatalog?.byName.get(t);
          return e ? this.registryIconDataUris.get(e) : void 0;
        }
        getMcpService() {
          if (!this._mcpService) try {
            this._mcpService = this.instantiationService.invokeFunction(t => t.get(Iw));
          } catch {
            return;
          }
          return this._mcpService;
        }
        getFaviconFallbackUrl(t) {
          const e = typeof t == "string" ? this.findServerByIdentity(t) : t;
          if (!e || e.type !== "streamableHttp" || !e.url || e.url.startsWith("mcp-provider://")) return;
          if (this.faviconFallbackByUrl.has(e.url)) return this.faviconFallbackByUrl.get(e.url);
          const n = yEt.computeFaviconFallbackUrl(e.url);
          return this.faviconFallbackByUrl.set(e.url, n), n;
        }
        static computeFaviconFallbackUrl(t) {
          try {
            const n = shl(new URL(t).hostname.toLowerCase());
            if (n && Dkf.some(i => n === i || n.endsWith(`.${i}`))) return;
          } catch {
            return;
          }
          const e = ikf(t);
          if (e) return e;
        }
        getServerLookup() {
          const t = this.getMcpService()?.allServers() ?? [];
          let e = this.serverLookupByList.get(t);
          if (!e) {
            const n = new Map(),
              i = new Map();
            for (const r of t) {
              const s = r.identifier.toLowerCase();
              n.has(s) || n.set(s, r);
              const o = r.name.toLowerCase();
              i.set(o, i.has(o) ? null : r);
            }
            e = {
              byIdentifier: n,
              byName: i
            }, this.serverLookupByList.set(t, e);
          }
          return e;
        }
        findServerByIdentity(t) {
          const e = t.toLowerCase(),
            n = this.getServerLookup().byIdentifier.get(e);
          if (n) return n;
          const i = (this.getMcpService()?.allServers() ?? []).map(r => ({
            name: r.name,
            pluginId: r.pluginManaged === !0 ? r.pluginId?.trim() || r.identifier : void 0,
            isTeamServer: r.dashboardManaged === !0,
            server: r
          }));
          return Myd(i, t)?.server;
        }
        getServerIcon(t) {
          const e = this.findServerByIdentity(t);
          if (e) return this.getPreResolvedIconDataUriForServer(e) ?? this.getFaviconFallbackUrl(e);
          const n = RNo(t.trim())?.baseName ?? t;
          if (!(this.getMcpService()?.allServers() ?? []).some(r => r.name.toLowerCase() === n.toLowerCase())) return this.getPreResolvedIconDataUri(n);
        }
        async fetchKnownServersCatalog() {
          return this.knownServersCatalog ? this.knownServersCatalog : (this.knownServersFetchPromise || (this.knownServersFetchPromise = (async () => {
            try {
              const e = await (await this.mcpRegistryBackendClient.get()).getKnownServers({}),
                n = SVk(e.servers);
              return this.knownServersCatalog = n, this._onDidResolveIcons.fire(), this.preResolveKnownServerIcons(n), n;
            } catch (t) {
              throw this.knownServersFetchPromise = void 0, t;
            }
          })()), this.knownServersFetchPromise);
        }
        async findMatchingMCPServer(t) {
          return this.findKnownServerByUrlCached(await this.fetchKnownServersCatalog(), t);
        }
        async checkUrlAndSuggestInstallation(t, e) {
          try {
            const n = await this.findMatchingMCPServer(t);
            if (!n) return;
            this.analyticsService.trackEvent("mcp.discovery.found", {
              serverName: n.name
            }), this.mcpInstallationService.showMCPNotification(t, n, e);
          } catch {}
        }
        async getPlaywrightServer() {
          try {
            return new SHa({
              name: KVt,
              description: "Let Cursor see logs and view your app with Playwright MCP",
              icon: "vs/workbench/services/ai/browser/media/playwright.svg",
              endpoint: "",
              isFeatured: !1
            });
          } catch {
            return;
          }
        }
      }, yEt = Ae([F(0, $xi), F(1, Zr), F(2, _n), F(3, Gx), F(4, qh)], yEt), Cn(qCe, yEt, 1);
    }
  }),
  qpe,
  Gxi,
  pRn = L({
    "globalCommandsService.js"() {
      "use strict";

      E(), kt(), qpe = {
        AllAgents: "allAgents",
        CloudOnly: "cloudOnly",
        LocalOnly: "localOnly"
      }, Gxi = gl("globalCommandsService");
    }
  });
function Nkf(t) {
  const e = t?.trim();
  return e !== void 0 && Okf.has(e);
}
var Lkf,
  Okf,
  Fkf = L({
    "builtInCursorRules.js"() {
      "use strict";

      E(), Lkf = "Home workspace guidance", Okf = new Set([Lkf]);
    }
  });
function Bkf(t) {
  const e = t.replace(/\\/g, "/");
  if (e.endsWith("SKILL.md")) {
    const i = m4(e);
    return Yu(i) || e;
  }
  const n = Yu(e);
  return n.endsWith(".mdc") ? n.slice(0, -4) : n.endsWith(".md") ? n.slice(0, -3) : n;
}
function Ukf(t) {
  const e = m4(t);
  return Yu(e) || t;
}
function fhl(t) {
  const e = t.fullPath.replace(/\\/g, "/");
  if (e.endsWith("SKILL.md")) {
    const n = e.split("/"),
      i = n[n.length - 2];
    if (i && i.length > 0) return i;
  }
  return t.filename.replace(/\.md$/i, "");
}
function jkf(t) {
  const e = t.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  if (e) return e.endsWith("/SKILL.md") ? e : `${e}/SKILL.md`;
}
function E4e(t) {
  const e = `/${t}/`;
  return n => typeof n == "string" && `/${n.replace(/\\/g, "/")}/`.includes(e);
}
function IVk(t) {
  return qkf(t) || zkf(t);
}
function $kf(t) {
  const e = hve(t);
  return e !== void 0 && e.relativePath.startsWith(`${oNo}/`);
}
function Qat(t) {
  return qxi(t) || SEt(t) || ghl(t) || Gkf(t) || mRn(t) || zxi(t) || Vxi(t) || $kf(t);
}
function Hkf(t, e) {
  const n = a => a.replace(/\\/g, "/").replace(/\/+$/, ""),
    i = n(e),
    r = /^[A-Za-z]:\//.test(i) ? a => a.toLowerCase() : a => a,
    s = r(`${i}/.cursor/skills/`),
    o = r(m4(n(t)));
  return o.startsWith(s) ? !o.slice(s.length).split("/").includes("..") : !1;
}
function xVk(t) {
  return t.replace(/\\/g, "/").includes(".claude/agents/");
}
function AVk(t) {
  const e = m4(t);
  return Yu(e) || t;
}
function RVk(t) {
  return Qat(t) && !ghl(t) && !mRn(t) && !$kf(t);
}
function PVk(t) {
  const e = t.fullPath?.trim();
  return e && (Nkf(e) || $be(e)) ? "built-in" : "external";
}
function Wkf(t) {
  const e = [];
  for (const n of t) {
    const i = [PVk(n), n.plugin, n.marketplace];
    e.some(([s, o, a]) => s === i[0] && o === i[1] && a === i[2]) || e.push(i);
  }
  return e;
}
var qxi,
  zxi,
  Vxi,
  SEt,
  ghl,
  mRn,
  vhl,
  Gkf,
  qkf,
  zkf,
  $be,
  SR,
  xw = L({
    "cursorRules.js"() {
      "use strict";

      E(), _a(), Gl(), kt(), Fkf(), qxi = E4e(".claude/skills"), zxi = E4e(".codex/skills"), Vxi = E4e(".grok/skills"), SEt = E4e(".claude/plugins"), ghl = E4e(".cursor/skills"), mRn = E4e(".agents/skills"), vhl = E4e(".cursor/agents"), Gkf = E4e(".cursor/plugins"), qkf = E4e(".cursor/plugins/cache"), zkf = E4e(".claude/plugins/cache"), $be = E4e(".cursor/skills-cursor"), SR = Qn("cursorRulesService");
    }
  });
function Vkf(t) {
  return typeof t > "u" || t === null;
}
function MVk(t) {
  return typeof t == "object" && t !== null;
}
function DVk(t) {
  return Array.isArray(t) ? t : Vkf(t) ? [] : [t];
}
function NVk(t, e) {
  var n, i, r, s;
  if (e) for (s = Object.keys(e), n = 0, i = s.length; n < i; n += 1) r = s[n], t[r] = e[r];
  return t;
}
function LVk(t, e) {
  var n = "",
    i;
  for (i = 0; i < e; i += 1) n += t;
  return n;
}
function OVk(t) {
  return t === 0 && Number.NEGATIVE_INFINITY === 1 / t;
}
function Kkf(t, e) {
  var n = "",
    i = t.reason || "(unknown reason)";
  return t.mark ? (t.mark.name && (n += 'in "' + t.mark.name + '" '), n += "(" + (t.mark.line + 1) + ":" + (t.mark.column + 1) + ")", !e && t.mark.snippet && (n += `

` + t.mark.snippet), i + " " + n) : i;
}
function Kxi(t, e) {
  Error.call(this), this.name = "YAMLException", this.reason = t, this.mark = e, this.message = Kkf(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
}
function _hl(t, e, n, i, r) {
  var s = "",
    o = "",
    a = Math.floor(r / 2) - 1;
  return i - e > a && (s = " ... ", e = i - a + s.length), n - i > a && (o = " ...", n = i + a - o.length), {
    str: s + t.slice(e, n).replace(/\t/g, "\u2192") + o,
    pos: i - e + s.length
  };
}
function bhl(t, e) {
  return kV.repeat(" ", e - t.length) + t;
}
function FVk(t, e) {
  if (e = Object.create(e || null), !t.buffer) return null;
  e.maxLength || (e.maxLength = 79), typeof e.indent != "number" && (e.indent = 1), typeof e.linesBefore != "number" && (e.linesBefore = 3), typeof e.linesAfter != "number" && (e.linesAfter = 2);
  for (var n = /\r?\n|\r|\0/g, i = [0], r = [], s, o = -1; s = n.exec(t.buffer);) r.push(s.index), i.push(s.index + s[0].length), t.position <= s.index && o < 0 && (o = i.length - 2);
  o < 0 && (o = i.length - 1);
  var a = "",
    l,
    c,
    u = Math.min(t.line + e.linesAfter, r.length).toString().length,
    d = e.maxLength - (e.indent + u + 3);
  for (l = 1; l <= e.linesBefore && !(o - l < 0); l++) c = _hl(t.buffer, i[o - l], r[o - l], t.position - (i[o] - i[o - l]), d), a = kV.repeat(" ", e.indent) + bhl((t.line - l + 1).toString(), u) + " | " + c.str + `
` + a;
  for (c = _hl(t.buffer, i[o], r[o], t.position, d), a += kV.repeat(" ", e.indent) + bhl((t.line + 1).toString(), u) + " | " + c.str + `
`, a += kV.repeat("-", e.indent + u + 3 + c.pos) + `^
`, l = 1; l <= e.linesAfter && !(o + l >= r.length); l++) c = _hl(t.buffer, i[o + l], r[o + l], t.position - (i[o] - i[o + l]), d), a += kV.repeat(" ", e.indent) + bhl((t.line + l + 1).toString(), u) + " | " + c.str + `
`;
  return a.replace(/\n$/, "");
}
function BVk(t) {
  var e = {};
  return t !== null && Object.keys(t).forEach(function (n) {
    t[n].forEach(function (i) {
      e[String(i)] = n;
    });
  }), e;
}
function UVk(t, e) {
  if (e = e || {}, Object.keys(e).forEach(function (n) {
    if (_0f.indexOf(n) === -1) throw new ale('Unknown option "' + n + '" is met in definition of "' + t + '" YAML type.');
  }), this.options = e, this.tag = t, this.kind = e.kind || null, this.resolve = e.resolve || function () {
    return !0;
  }, this.construct = e.construct || function (n) {
    return n;
  }, this.instanceOf = e.instanceOf || null, this.predicate = e.predicate || null, this.represent = e.represent || null, this.representName = e.representName || null, this.defaultStyle = e.defaultStyle || null, this.multi = e.multi || !1, this.styleAliases = BVk(e.styleAliases || null), b0f.indexOf(this.kind) === -1) throw new ale('Unknown kind "' + this.kind + '" is specified for "' + t + '" YAML type.');
}
function Ykf(t, e) {
  var n = [];
  return t[e].forEach(function (i) {
    var r = n.length;
    n.forEach(function (s, o) {
      s.tag === i.tag && s.kind === i.kind && s.multi === i.multi && (r = o);
    }), n[r] = i;
  }), n;
}
function jVk() {
  var t = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    },
    e,
    n;
  function i(r) {
    r.multi ? (t.multi[r.kind].push(r), t.multi.fallback.push(r)) : t[r.kind][r.tag] = t.fallback[r.tag] = r;
  }
  for (e = 0, n = arguments.length; e < n; e += 1) arguments[e].forEach(i);
  return t;
}
function yhl(t) {
  return this.extend(t);
}
function $Vk(t) {
  if (t === null) return !0;
  var e = t.length;
  return e === 1 && t === "~" || e === 4 && (t === "null" || t === "Null" || t === "NULL");
}
function HVk() {
  return null;
}
function WVk(t) {
  return t === null;
}
function GVk(t) {
  if (t === null) return !1;
  var e = t.length;
  return e === 4 && (t === "true" || t === "True" || t === "TRUE") || e === 5 && (t === "false" || t === "False" || t === "FALSE");
}
function qVk(t) {
  return t === "true" || t === "True" || t === "TRUE";
}
function zVk(t) {
  return Object.prototype.toString.call(t) === "[object Boolean]";
}
function VVk(t) {
  return 48 <= t && t <= 57 || 65 <= t && t <= 70 || 97 <= t && t <= 102;
}
function KVk(t) {
  return 48 <= t && t <= 55;
}
function YVk(t) {
  return 48 <= t && t <= 57;
}
function XVk(t) {
  if (t === null) return !1;
  var e = t.length,
    n = 0,
    i = !1,
    r;
  if (!e) return !1;
  if (r = t[n], (r === "-" || r === "+") && (r = t[++n]), r === "0") {
    if (n + 1 === e) return !0;
    if (r = t[++n], r === "b") {
      for (n++; n < e; n++) if (r = t[n], r !== "_") {
        if (r !== "0" && r !== "1") return !1;
        i = !0;
      }
      return i && r !== "_";
    }
    if (r === "x") {
      for (n++; n < e; n++) if (r = t[n], r !== "_") {
        if (!VVk(t.charCodeAt(n))) return !1;
        i = !0;
      }
      return i && r !== "_";
    }
    if (r === "o") {
      for (n++; n < e; n++) if (r = t[n], r !== "_") {
        if (!KVk(t.charCodeAt(n))) return !1;
        i = !0;
      }
      return i && r !== "_";
    }
  }
  if (r === "_") return !1;
  for (; n < e; n++) if (r = t[n], r !== "_") {
    if (!YVk(t.charCodeAt(n))) return !1;
    i = !0;
  }
  return !(!i || r === "_");
}
function QVk(t) {
  var e = t,
    n = 1,
    i;
  if (e.indexOf("_") !== -1 && (e = e.replace(/_/g, "")), i = e[0], (i === "-" || i === "+") && (i === "-" && (n = -1), e = e.slice(1), i = e[0]), e === "0") return 0;
  if (i === "0") {
    if (e[1] === "b") return n * parseInt(e.slice(2), 2);
    if (e[1] === "x") return n * parseInt(e.slice(2), 16);
    if (e[1] === "o") return n * parseInt(e.slice(2), 8);
  }
  return n * parseInt(e, 10);
}
function ZVk(t) {
  return Object.prototype.toString.call(t) === "[object Number]" && t % 1 === 0 && !kV.isNegativeZero(t);
}
function JVk(t) {
  return !(t === null || !y0f.test(t) || t[t.length - 1] === "_");
}
function eKk(t) {
  var e, n;
  return e = t.replace(/_/g, "").toLowerCase(), n = e[0] === "-" ? -1 : 1, "+-".indexOf(e[0]) >= 0 && (e = e.slice(1)), e === ".inf" ? n === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : e === ".nan" ? NaN : n * parseFloat(e, 10);
}
function tKk(t, e) {
  var n;
  if (isNaN(t)) switch (e) {
    case "lowercase":
      return ".nan";
    case "uppercase":
      return ".NAN";
    case "camelcase":
      return ".NaN";
  } else if (Number.POSITIVE_INFINITY === t) switch (e) {
    case "lowercase":
      return ".inf";
    case "uppercase":
      return ".INF";
    case "camelcase":
      return ".Inf";
  } else if (Number.NEGATIVE_INFINITY === t) switch (e) {
    case "lowercase":
      return "-.inf";
    case "uppercase":
      return "-.INF";
    case "camelcase":
      return "-.Inf";
  } else if (kV.isNegativeZero(t)) return "-0.0";
  return n = t.toString(10), S0f.test(n) ? n.replace("e", ".e") : n;
}
function nKk(t) {
  return Object.prototype.toString.call(t) === "[object Number]" && (t % 1 !== 0 || kV.isNegativeZero(t));
}
function iKk(t) {
  return t === null ? !1 : Fhl.exec(t) !== null || Bhl.exec(t) !== null;
}
function rKk(t) {
  var e,
    n,
    i,
    r,
    s,
    o,
    a,
    l = 0,
    c = null,
    u,
    d,
    h;
  if (e = Fhl.exec(t), e === null && (e = Bhl.exec(t)), e === null) throw new Error("Date resolve error");
  if (n = +e[1], i = +e[2] - 1, r = +e[3], !e[4]) return new Date(Date.UTC(n, i, r));
  if (s = +e[4], o = +e[5], a = +e[6], e[7]) {
    for (l = e[7].slice(0, 3); l.length < 3;) l += "0";
    l = +l;
  }
  return e[9] && (u = +e[10], d = +(e[11] || 0), c = (u * 60 + d) * 6e4, e[9] === "-" && (c = -c)), h = new Date(Date.UTC(n, i, r, s, o, a, l)), c && h.setTime(h.getTime() - c), h;
}
function sKk(t) {
  return t.toISOString();
}
function oKk(t) {
  return t === "<<" || t === null;
}
function aKk(t) {
  if (t === null) return !1;
  var e,
    n,
    i = 0,
    r = t.length,
    s = ccs;
  for (n = 0; n < r; n++) if (e = s.indexOf(t.charAt(n)), !(e > 64)) {
    if (e < 0) return !1;
    i += 6;
  }
  return i % 8 === 0;
}
function lKk(t) {
  var e,
    n,
    i = t.replace(/[\r\n=]/g, ""),
    r = i.length,
    s = ccs,
    o = 0,
    a = [];
  for (e = 0; e < r; e++) e % 4 === 0 && e && (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)), o = o << 6 | s.indexOf(i.charAt(e));
  return n = r % 4 * 6, n === 0 ? (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)) : n === 18 ? (a.push(o >> 10 & 255), a.push(o >> 2 & 255)) : n === 12 && a.push(o >> 4 & 255), new Uint8Array(a);
}
function cKk(t) {
  var e = "",
    n = 0,
    i,
    r,
    s = t.length,
    o = ccs;
  for (i = 0; i < s; i++) i % 3 === 0 && i && (e += o[n >> 18 & 63], e += o[n >> 12 & 63], e += o[n >> 6 & 63], e += o[n & 63]), n = (n << 8) + t[i];
  return r = s % 3, r === 0 ? (e += o[n >> 18 & 63], e += o[n >> 12 & 63], e += o[n >> 6 & 63], e += o[n & 63]) : r === 2 ? (e += o[n >> 10 & 63], e += o[n >> 4 & 63], e += o[n << 2 & 63], e += o[64]) : r === 1 && (e += o[n >> 2 & 63], e += o[n << 4 & 63], e += o[64], e += o[64]), e;
}
function uKk(t) {
  return Object.prototype.toString.call(t) === "[object Uint8Array]";
}
function dKk(t) {
  if (t === null) return !0;
  var e = [],
    n,
    i,
    r,
    s,
    o,
    a = t;
  for (n = 0, i = a.length; n < i; n += 1) {
    if (r = a[n], o = !1, w0f.call(r) !== "[object Object]") return !1;
    for (s in r) if (k0f.call(r, s)) if (!o) o = !0;else return !1;
    if (!o) return !1;
    if (e.indexOf(s) === -1) e.push(s);else return !1;
  }
  return !0;
}
function hKk(t) {
  return t !== null ? t : [];
}
function pKk(t) {
  if (t === null) return !0;
  var e,
    n,
    i,
    r,
    s,
    o = t;
  for (s = new Array(o.length), e = 0, n = o.length; e < n; e += 1) {
    if (i = o[e], C0f.call(i) !== "[object Object]" || (r = Object.keys(i), r.length !== 1)) return !1;
    s[e] = [r[0], i[r[0]]];
  }
  return !0;
}
function mKk(t) {
  if (t === null) return [];
  var e,
    n,
    i,
    r,
    s,
    o = t;
  for (s = new Array(o.length), e = 0, n = o.length; e < n; e += 1) i = o[e], r = Object.keys(i), s[e] = [r[0], i[r[0]]];
  return s;
}
function fKk(t) {
  if (t === null) return !0;
  var e,
    n = t;
  for (e in n) if (T0f.call(n, e) && n[e] !== null) return !1;
  return !0;
}
function gKk(t) {
  return t !== null ? t : {};
}
function Xkf(t) {
  return Object.prototype.toString.call(t);
}
function Eze(t) {
  return t === 10 || t === 13;
}
function aKt(t) {
  return t === 9 || t === 32;
}
function Hbe(t) {
  return t === 9 || t === 32 || t === 10 || t === 13;
}
function fRn(t) {
  return t === 44 || t === 91 || t === 93 || t === 123 || t === 125;
}
function vKk(t) {
  var e;
  return 48 <= t && t <= 57 ? t - 48 : (e = t | 32, 97 <= e && e <= 102 ? e - 97 + 10 : -1);
}
function _Kk(t) {
  return t === 120 ? 2 : t === 117 ? 4 : t === 85 ? 8 : 0;
}
function bKk(t) {
  return 48 <= t && t <= 57 ? t - 48 : -1;
}
function Qkf(t) {
  return t === 48 ? "\0" : t === 97 ? "\x07" : t === 98 ? "\b" : t === 116 || t === 9 ? "	" : t === 110 ? `
` : t === 118 ? "\v" : t === 102 ? "\f" : t === 114 ? "\r" : t === 101 ? "\x1B" : t === 32 ? " " : t === 34 ? '"' : t === 47 ? "/" : t === 92 ? "\\" : t === 78 ? "\x85" : t === 95 ? "\xA0" : t === 76 ? "\u2028" : t === 80 ? "\u2029" : "";
}
function yKk(t) {
  return t <= 65535 ? String.fromCharCode(t) : String.fromCharCode((t - 65536 >> 10) + 55296, (t - 65536 & 1023) + 56320);
}
function SKk(t, e) {
  this.input = t, this.filename = e.filename || null, this.schema = e.schema || ucs, this.onWarning = e.onWarning || null, this.legacy = e.legacy || !1, this.json = e.json || !1, this.listener = e.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = t.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.firstTabInLine = -1, this.documents = [];
}
function Zkf(t, e) {
  var n = {
    name: t.filename,
    buffer: t.input.slice(0, -1),
    position: t.position,
    line: t.line,
    column: t.position - t.lineStart
  };
  return n.snippet = v0f(n), new ale(e, n);
}
function t1(t, e) {
  throw Zkf(t, e);
}
function ocs(t, e) {
  t.onWarning && t.onWarning.call(null, Zkf(t, e));
}
function kEt(t, e, n, i) {
  var r, s, o, a;
  if (e < n) {
    if (a = t.input.slice(e, n), i) for (r = 0, s = a.length; r < s; r += 1) o = a.charCodeAt(r), o === 9 || 32 <= o && o <= 1114111 || t1(t, "expected valid JSON character");else I0f.test(a) && t1(t, "the stream contains non-printable characters");
    t.result += a;
  }
}
function Jkf(t, e, n, i) {
  var r, s, o, a;
  for (kV.isObject(n) || t1(t, "cannot merge mappings; the provided source object is unacceptable"), r = Object.keys(n), o = 0, a = r.length; o < a; o += 1) s = r[o], Jat.call(e, s) || (e[s] = n[s], i[s] = !0);
}
function gRn(t, e, n, i, r, s, o, a, l) {
  var c, u;
  if (Array.isArray(r)) for (r = Array.prototype.slice.call(r), c = 0, u = r.length; c < u; c += 1) Array.isArray(r[c]) && t1(t, "nested arrays are not supported inside keys"), typeof r == "object" && Xkf(r[c]) === "[object Object]" && (r[c] = "[object Object]");
  if (typeof r == "object" && Xkf(r) === "[object Object]" && (r = "[object Object]"), r = String(r), e === null && (e = {}), i === "tag:yaml.org,2002:merge") {
    if (Array.isArray(s)) for (c = 0, u = s.length; c < u; c += 1) Jkf(t, e, s[c], n);else Jkf(t, e, s, n);
  } else !t.json && !Jat.call(n, r) && Jat.call(e, r) && (t.line = o || t.line, t.lineStart = a || t.lineStart, t.position = l || t.position, t1(t, "duplicated mapping key")), r === "__proto__" ? Object.defineProperty(e, r, {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    value: s
  }) : e[r] = s, delete n[r];
  return e;
}
function Shl(t) {
  var e;
  e = t.input.charCodeAt(t.position), e === 10 ? t.position++ : e === 13 ? (t.position++, t.input.charCodeAt(t.position) === 10 && t.position++) : t1(t, "a line break is expected"), t.line += 1, t.lineStart = t.position, t.firstTabInLine = -1;
}
function SV(t, e, n) {
  for (var i = 0, r = t.input.charCodeAt(t.position); r !== 0;) {
    for (; aKt(r);) r === 9 && t.firstTabInLine === -1 && (t.firstTabInLine = t.position), r = t.input.charCodeAt(++t.position);
    if (e && r === 35) do r = t.input.charCodeAt(++t.position); while (r !== 10 && r !== 13 && r !== 0);
    if (Eze(r)) for (Shl(t), r = t.input.charCodeAt(t.position), i++, t.lineIndent = 0; r === 32;) t.lineIndent++, r = t.input.charCodeAt(++t.position);else break;
  }
  return n !== -1 && i !== 0 && t.lineIndent < n && ocs(t, "deficient indentation"), i;
}
function acs(t) {
  var e = t.position,
    n;
  return n = t.input.charCodeAt(e), !!((n === 45 || n === 46) && n === t.input.charCodeAt(e + 1) && n === t.input.charCodeAt(e + 2) && (e += 3, n = t.input.charCodeAt(e), n === 0 || Hbe(n)));
}
function khl(t, e) {
  e === 1 ? t.result += " " : e > 1 && (t.result += kV.repeat(`
`, e - 1));
}
function kKk(t, e, n) {
  var i,
    r,
    s,
    o,
    a,
    l,
    c,
    u,
    d = t.kind,
    h = t.result,
    p;
  if (p = t.input.charCodeAt(t.position), Hbe(p) || fRn(p) || p === 35 || p === 38 || p === 42 || p === 33 || p === 124 || p === 62 || p === 39 || p === 34 || p === 37 || p === 64 || p === 96 || (p === 63 || p === 45) && (r = t.input.charCodeAt(t.position + 1), Hbe(r) || n && fRn(r))) return !1;
  for (t.kind = "scalar", t.result = "", s = o = t.position, a = !1; p !== 0;) {
    if (p === 58) {
      if (r = t.input.charCodeAt(t.position + 1), Hbe(r) || n && fRn(r)) break;
    } else if (p === 35) {
      if (i = t.input.charCodeAt(t.position - 1), Hbe(i)) break;
    } else {
      if (t.position === t.lineStart && acs(t) || n && fRn(p)) break;
      if (Eze(p)) if (l = t.line, c = t.lineStart, u = t.lineIndent, SV(t, !1, -1), t.lineIndent >= e) {
        a = !0, p = t.input.charCodeAt(t.position);
        continue;
      } else {
        t.position = o, t.line = l, t.lineStart = c, t.lineIndent = u;
        break;
      }
    }
    a && (kEt(t, s, o, !1), khl(t, t.line - l), s = o = t.position, a = !1), aKt(p) || (o = t.position + 1), p = t.input.charCodeAt(++t.position);
  }
  return kEt(t, s, o, !1), t.result ? !0 : (t.kind = d, t.result = h, !1);
}
function wKk(t, e) {
  var n, i, r;
  if (n = t.input.charCodeAt(t.position), n !== 39) return !1;
  for (t.kind = "scalar", t.result = "", t.position++, i = r = t.position; (n = t.input.charCodeAt(t.position)) !== 0;) if (n === 39) {
    if (kEt(t, i, t.position, !0), n = t.input.charCodeAt(++t.position), n === 39) i = t.position, t.position++, r = t.position;else return !0;
  } else Eze(n) ? (kEt(t, i, r, !0), khl(t, SV(t, !1, e)), i = r = t.position) : t.position === t.lineStart && acs(t) ? t1(t, "unexpected end of the document within a single quoted scalar") : (t.position++, r = t.position);
  t1(t, "unexpected end of the stream within a single quoted scalar");
}