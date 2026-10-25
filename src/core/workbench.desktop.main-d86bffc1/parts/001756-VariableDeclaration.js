var FIh,
  BIh,
  UIh,
  KIo = W({
    "mcpDisplayName.js"() {
      "use strict";

      I(), FIh = {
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
      }, BIh = /^[a-z0-9]+(?:[-_\s]+[a-z0-9]+)*$/, UIh = /[-_\s]+/;
    }
  }),
  $Ih,
  a9n,
  iEe,
  _it,
  rEe = W({
    "mcpWellKnownDetection.js"() {
      "use strict";

      I(), Sc(), nt(), Mn(), Ct(), we(), hi(), hIh(), ktr(), ea(), lT(), fIh(), cVi(), Zbe(), W2(), Gw_(), NA(), em(), S1t(), zw_(), KIo(), $Ih = ["amazonaws.com", "cloudfront.net", "herokuapp.com", "herokudns.com", "vercel.app", "netlify.app", "fly.dev", "fly.io", "onrender.com", "render.com", "run.app", "googleusercontent.com", "azurewebsites.net", "workers.dev", "pages.dev", "trycloudflare.com", "ngrok.io", "ngrok-free.app", "ngrok.app", "railway.app", "replit.dev", "repl.co", "deno.dev", "modal.run", "modal.host", "koyeb.app"], a9n = 512 * 1024, iEe = vn("mcpWellKnownDetectionService"), _it = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this.mcpInstallationService = e, this.analyticsService = t, this.instantiationService = n, this.pluginsProviderService = i, this.cursorOwnedIconDataUris = new Map(), this.registryIconDataUris = new Map(), this.pluginIconDataUris = new Map(), this.knownServerByUrl = new WeakMap(), this.faviconFallbackByUrl = new Map(), this.pluginLogoCandidatesByLookup = new WeakMap(), this.serverLookupByList = new WeakMap(), this.nextIconRequest = 0, this.latestAppliedPluginIconRequests = new Map(), this.attemptedPluginIconSources = new Map(), this._onDidResolveIcons = this._register(new be()), this.onDidResolveIcons = this._onDidResolveIcons.event, this._log = $Io(r, "well_known_detection"), this.onDidPluginIconSourcesChange = this.pluginsProviderService.onDidPluginsCacheChange, this.mcpRegistryBackendClient = this._register(this.instantiationService.createInstance(fb, {
            service: GIo
          })), this.preResolveCursorOwnedIcons(), this.preResolveWellKnownIcons();
        }
        preResolveCursorOwnedIcons() {
          _it.resolveIconToDataUri(f1h).then(e => {
            for (const t of WTo) this.cursorOwnedIconDataUris.set(t.toLowerCase(), e);
            this._onDidResolveIcons.fire();
          }).catch(e => {
            this._log("debug", "[MCPWellKnownDetection] Failed to pre-resolve Cursor-owned server icon:", e);
          });
        }
        preResolveWellKnownIcons() {
          this.fetchKnownServersCatalog().catch(e => {
            this._log("debug", "[MCPWellKnownDetection] Failed to fetch known servers for icon pre-resolution:", e);
          });
        }
        preResolveKnownServerIcons(e) {
          let t = !1;
          Promise.allSettled(e.entries.map(async ({
            info: n
          }) => {
            if (n.icon) try {
              const i = await _it.resolveIconToDataUri(n.icon);
              this.registryIconDataUris.has(n) || (this.registryIconDataUris.set(n, i), t = !0);
            } catch (i) {
              this._log("debug", `[MCPWellKnownDetection] Failed to pre-resolve icon for server "${n.name}":`, i);
            }
          })).then(() => {
            t && this._onDidResolveIcons.fire();
          });
        }
        async resolveFirstIcon(e, t) {
          for (const n of t) try {
            return await _it.resolveIconToDataUri(n);
          } catch (i) {
            this._log("debug", `[MCPWellKnownDetection] Failed icon candidate for server "${e.identifier}":`, i, {
              identifier: e.identifier
            });
          }
        }
        preResolveServerIcons(e) {
          Promise.all(e.map(async t => {
            const n = t.identifier.toLowerCase();
            if (WTo.has(n)) return !1;
            let i = !1;
            const r = this.getPluginLogoUrls(t),
              s = r.join(`
`);
            if (r.length > 0 && this.attemptedPluginIconSources.get(n) !== s) {
              this.attemptedPluginIconSources.set(n, s);
              const a = ++this.nextIconRequest,
                c = await this.resolveFirstIcon(t, r),
                l = this.latestAppliedPluginIconRequests.get(n) ?? 0;
              a > l && (this.latestAppliedPluginIconRequests.set(n, a), c ? (this.pluginIconDataUris.set(n, c), i = !0) : this.pluginIconDataUris.delete(n) && (i = !0));
            }
            if (this.pluginIconDataUris.has(n)) return i;
            const o = await this.preResolveRegistryIcon(t);
            return i || o;
          })).then(t => {
            t.some(Boolean) && this._onDidResolveIcons.fire();
          }).catch(t => {
            this._log("debug", "[MCPWellKnownDetection] Failed to pre-resolve server icons:", t);
          });
        }
        async preResolveRegistryIcon(e) {
          let t;
          try {
            t = await this.fetchKnownServersCatalog();
          } catch {
            return !1;
          }
          const n = this.findKnownServerCached(t, e);
          if (!n?.icon || this.registryIconDataUris.has(n)) return !1;
          const i = await this.resolveFirstIcon(e, [n.icon]);
          return !i || this.registryIconDataUris.has(n) ? !1 : (this.registryIconDataUris.set(n, i), !0);
        }
        getPluginLogoUrls(e) {
          const t = this.pluginsProviderService.pluginsCache.get();
          if (!t || !e.pluginManaged || !e.pluginName) return [];
          const n = {
            name: e.pluginName,
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId
          };
          return pul(this.findPluginLogoCandidatesCached(t, n));
        }
        static async resolveIconToDataUri(e) {
          if (e.startsWith("data:")) return e;
          let t = e;
          e.startsWith("vs/") && (t = $d.asBrowserUri(e).toString(!0));
          const n = await fetch(t);
          if (!n.ok) throw new Error(`Icon request failed with HTTP ${n.status}`);
          const i = Number(n.headers.get("content-length"));
          if (i > a9n) throw new Error(`Icon Content-Length ${i} exceeds ${a9n} bytes`);
          const r = await n.blob();
          if (r.size > a9n) throw new Error(`Icon size ${r.size} exceeds ${a9n} bytes`);
          return new Promise((s, o) => {
            const a = new FileReader();
            a.onload = () => s(a.result), a.onerror = () => o(), a.readAsDataURL(r);
          });
        }
        getPreResolvedIconDataUri(e) {
          const t = e.toLowerCase(),
            n = this.pluginIconDataUris.get(t);
          if (n) return n;
          const i = this.getServerLookup(),
            r = i.byIdentifier.get(t);
          if (r) return this.getPreResolvedIconDataUriForServer(r);
          const s = i.byName.get(t);
          return s ? this.getPreResolvedIconDataUriForServer(s) : this.cursorOwnedIconDataUris.get(t) ?? this.getPreResolvedRegistryIconByName(t);
        }
        getPreResolvedIconDataUriForServer(e) {
          const t = e.identifier.toLowerCase(),
            n = this.pluginIconDataUris.get(t) ?? this.cursorOwnedIconDataUris.get(t);
          if (n || !this.knownServersCatalog) return n;
          const i = this.findKnownServerCached(this.knownServersCatalog, e);
          return i ? this.registryIconDataUris.get(i) : void 0;
        }
        getServerDescription(e) {
          const t = e.pluginManaged === !0 && (e.pluginId !== void 0 || e.pluginName !== void 0);
          return this.lookupServerDescription(e.name, t ? {
            name: e.pluginName ?? "",
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId
          } : void 0, e);
        }
        getServerDescriptionByName(e, t, n) {
          return this.lookupServerDescription(e, t !== void 0 ? {
            name: "",
            pluginId: t
          } : void 0, {
            name: e,
            url: n
          });
        }
        getServerDisplayName(e) {
          const t = e.pluginManaged === !0 && (e.pluginId !== void 0 || e.pluginName !== void 0);
          return this.lookupServerDisplayName(e.name, t ? {
            name: e.pluginName ?? "",
            pluginId: e.pluginId,
            marketplaceId: e.marketplaceId
          } : void 0, e);
        }
        getServerDisplayNameByName(e, t, n) {
          return this.lookupServerDisplayName(e, t !== void 0 ? {
            name: "",
            pluginId: t
          } : void 0, {
            name: e,
            url: n
          });
        }
        lookupServerDisplayName(e, t, n) {
          const i = this.knownServersCatalog ? this.findKnownServerCached(this.knownServersCatalog, n)?.name?.trim() : void 0;
          return Xw_({
            rawName: e,
            knownServerName: i,
            plugin: this.findPluginDisplayNameInput(t)
          });
        }
        lookupServerDescription(e, t, n) {
          if (t !== void 0) {
            const r = this.findPluginLogoCandidatesCached(this.pluginsProviderService.pluginsCache.get(), t);
            for (const s of r) {
              const o = s.mcpServers?.find(a => a.name === e)?.description?.trim();
              if (o) return o;
            }
          }
          const i = this.knownServersCatalog ? this.findKnownServerCached(this.knownServersCatalog, n)?.description?.trim() : void 0;
          return i || void 0;
        }
        findPluginDisplayNameInput(e) {
          if (e === void 0) return;
          const t = this.findPluginLogoCandidatesCached(this.pluginsProviderService.pluginsCache.get(), e);
          for (const n of t) {
            const i = n.displayName?.trim();
            if (i) return {
              displayName: i,
              mcpServerNames: (n.mcpServers ?? []).map(r => r.name)
            };
          }
        }
        findKnownServerByUrlCached(e, t) {
          let n = this.knownServerByUrl.get(e);
          n || (n = new Map(), this.knownServerByUrl.set(e, n));
          let i = n.get(t);
          return i === void 0 && (i = RIh(e, t) ?? null, n.set(t, i)), i ?? void 0;
        }
        findKnownServerCached(e, t) {
          return t.url ? this.findKnownServerByUrlCached(e, t.url) : qw_(e, t);
        }
        findPluginLogoCandidatesCached(e, t) {
          if (!e) return [];
          let n = this.pluginLogoCandidatesByLookup.get(e);
          n || (n = new Map(), this.pluginLogoCandidatesByLookup.set(e, n));
          const i = JSON.stringify([t.pluginId ?? null, t.marketplaceId ?? null, t.name]);
          let r = n.get(i);
          return r === void 0 && (r = Ww_(e, t), n.set(i, r)), r;
        }
        getPreResolvedRegistryIconByName(e) {
          const t = this.knownServersCatalog?.byName.get(e);
          return t ? this.registryIconDataUris.get(t) : void 0;
        }
        getMcpService() {
          if (!this._mcpService) try {
            this._mcpService = this.instantiationService.invokeFunction(e => e.get($0));
          } catch {
            return;
          }
          return this._mcpService;
        }
        getFaviconFallbackUrl(e) {
          const t = typeof e == "string" ? this.findServerByIdentity(e) : e;
          if (!t || t.type !== "streamableHttp" || !t.url || t.url.startsWith("mcp-provider://")) return;
          if (this.faviconFallbackByUrl.has(t.url)) return this.faviconFallbackByUrl.get(t.url);
          const n = _it.computeFaviconFallbackUrl(t.url);
          return this.faviconFallbackByUrl.set(t.url, n), n;
        }
        static computeFaviconFallbackUrl(e) {
          try {
            const n = UIo(new URL(e).hostname.toLowerCase());
            if (n && $Ih.some(i => n === i || n.endsWith(`.${i}`))) return;
          } catch {
            return;
          }
          const t = uIh(e);
          if (t) return t;
        }
        getServerLookup() {
          const e = this.getMcpService()?.allServers() ?? [];
          let t = this.serverLookupByList.get(e);
          if (!t) {
            const n = new Map(),
              i = new Map();
            for (const r of e) {
              const s = r.identifier.toLowerCase();
              n.has(s) || n.set(s, r);
              const o = r.name.toLowerCase();
              i.set(o, i.has(o) ? null : r);
            }
            t = {
              byIdentifier: n,
              byName: i
            }, this.serverLookupByList.set(e, t);
          }
          return t;
        }
        findServerByIdentity(e) {
          const t = e.toLowerCase(),
            n = this.getServerLookup().byIdentifier.get(t);
          if (n) return n;
          const i = (this.getMcpService()?.allServers() ?? []).map(r => ({
            name: r.name,
            pluginId: r.pluginManaged === !0 ? r.pluginId?.trim() || r.identifier : void 0,
            isTeamServer: r.dashboardManaged === !0,
            server: r
          }));
          return ull(i, e)?.server;
        }
        getServerIcon(e) {
          const t = this.findServerByIdentity(e);
          if (t) return this.getPreResolvedIconDataUriForServer(t) ?? this.getFaviconFallbackUrl(t);
          const n = Yms(e.trim())?.baseName ?? e;
          if (!(this.getMcpService()?.allServers() ?? []).some(r => r.name.toLowerCase() === n.toLowerCase())) return this.getPreResolvedIconDataUri(n);
        }
        async fetchKnownServersCatalog() {
          return this.knownServersCatalog ? this.knownServersCatalog : (this.knownServersFetchPromise || (this.knownServersFetchPromise = (async () => {
            try {
              const t = await (await this.mcpRegistryBackendClient.get()).getKnownServers({}),
                n = Vw_(t.servers);
              return this.knownServersCatalog = n, this._onDidResolveIcons.fire(), this.preResolveKnownServerIcons(n), n;
            } catch (e) {
              throw this.knownServersFetchPromise = void 0, e;
            }
          })()), this.knownServersFetchPromise);
        }
        async findMatchingMCPServer(e) {
          return this.findKnownServerByUrlCached(await this.fetchKnownServersCatalog(), e);
        }
        async checkUrlAndSuggestInstallation(e, t) {
          try {
            const n = await this.findMatchingMCPServer(e);
            if (!n) return;
            this.analyticsService.trackEvent("mcp.discovery.found", {
              serverName: n.name
            }), this.mcpInstallationService.showMCPNotification(e, n, t);
          } catch {}
        }
        async getPlaywrightServer() {
          try {
            return new Ioo({
              name: h1t,
              description: "Let Cursor see logs and view your app with Playwright MCP",
              icon: "vs/workbench/services/ai/browser/media/playwright.svg",
              endpoint: "",
              isFeatured: !1
            });
          } catch {
            return;
          }
        }
      }, _it = re([C(0, s9n), C(1, Yo), C(2, wt), C(3, mL), C(4, Yh)], _it), un(iEe, _it, 1);
    }
  }),
  Zte,
  c9n,
  dzt = W({
    "globalCommandsService.js"() {
      "use strict";

      I(), nt(), Zte = {
        AllAgents: "allAgents",
        CloudOnly: "cloudOnly",
        LocalOnly: "localOnly"
      }, c9n = Zu("globalCommandsService");
    }
  });
function HIh(e) {
  const t = e?.trim();
  return t !== void 0 && GIh.has(t);
}
var WIh,
  GIh,
  jIh = W({
    "builtInCursorRules.js"() {
      "use strict";

      I(), WIh = "Home workspace guidance", GIh = new Set([WIh]);
    }
  });
function VIh(e) {
  const t = e.replace(/\\/g, "/");
  if (t.endsWith("SKILL.md")) {
    const i = WO(t);
    return du(i) || t;
  }
  const n = du(t);
  return n.endsWith(".mdc") ? n.slice(0, -4) : n.endsWith(".md") ? n.slice(0, -3) : n;
}
function qIh(e) {
  const t = WO(e);
  return du(t) || e;
}
function zIh(e) {
  const t = e.fullPath.replace(/\\/g, "/");
  if (t.endsWith("SKILL.md")) {
    const n = t.split("/"),
      i = n[n.length - 2];
    if (i && i.length > 0) return i;
  }
  return e.filename.replace(/\.md$/i, "");
}
function KIh(e) {
  const t = e.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
  if (t) return t.endsWith("/SKILL.md") ? t : `${t}/SKILL.md`;
}
function sEe(e) {
  const t = `/${e}/`;
  return n => typeof n == "string" && `/${n.replace(/\\/g, "/")}/`.includes(t);
}
function Zw_(e) {
  return JIh(e) || exh(e);
}
function YIh(e) {
  const t = aDe(e);
  return t !== void 0 && t.relativePath.startsWith(`${Nms}/`);
}
function bit(e) {
  return l9n(e) || yit(e) || YIo(e) || QIh(e) || hzt(e) || u9n(e) || d9n(e) || YIh(e);
}
function XIh(e, t) {
  const n = a => a.replace(/\\/g, "/").replace(/\/+$/, ""),
    i = n(t),
    r = /^[A-Za-z]:\//.test(i) ? a => a.toLowerCase() : a => a,
    s = r(`${i}/.cursor/skills/`),
    o = r(WO(n(e)));
  return o.startsWith(s) ? !o.slice(s.length).split("/").includes("..") : !1;
}
function Qw_(e) {
  return e.replace(/\\/g, "/").includes(".claude/agents/");
}
function Jw_(e) {
  const t = WO(e);
  return du(t) || e;
}
function eC_(e) {
  return bit(e) && !YIo(e) && !hzt(e) && !YIh(e);
}
function tC_(e) {
  const t = e.fullPath?.trim();
  return t && (HIh(t) || epe(t)) ? "built-in" : "external";
}
function ZIh(e) {
  const t = [];
  for (const n of e) {
    const i = [tC_(n), n.plugin, n.marketplace];
    t.some(([s, o, a]) => s === i[0] && o === i[1] && a === i[2]) || t.push(i);
  }
  return t;
}
var l9n,
  u9n,
  d9n,
  yit,
  YIo,
  hzt,
  XIo,
  QIh,
  JIh,
  exh,
  epe,
  BR,
  NC = W({
    "cursorRules.js"() {
      "use strict";

      I(), Sc(), ga(), nt(), jIh(), l9n = sEe(".claude/skills"), u9n = sEe(".codex/skills"), d9n = sEe(".grok/skills"), yit = sEe(".claude/plugins"), YIo = sEe(".cursor/skills"), hzt = sEe(".agents/skills"), XIo = sEe(".cursor/agents"), QIh = sEe(".cursor/plugins"), JIh = sEe(".cursor/plugins/cache"), exh = sEe(".claude/plugins/cache"), epe = sEe(".cursor/skills-cursor"), BR = vn("cursorRulesService");
    }
  });
function txh(e) {
  return typeof e > "u" || e === null;
}
function nC_(e) {
  return typeof e == "object" && e !== null;
}
function iC_(e) {
  return Array.isArray(e) ? e : txh(e) ? [] : [e];
}
function rC_(e, t) {
  var n, i, r, s;
  if (t) for (s = Object.keys(t), n = 0, i = s.length; n < i; n += 1) r = s[n], e[r] = t[r];
  return e;
}
function sC_(e, t) {
  var n = "",
    i;
  for (i = 0; i < t; i += 1) n += e;
  return n;
}
function oC_(e) {
  return e === 0 && Number.NEGATIVE_INFINITY === 1 / e;
}
function nxh(e, t) {
  var n = "",
    i = e.reason || "(unknown reason)";
  return e.mark ? (e.mark.name && (n += 'in "' + e.mark.name + '" '), n += "(" + (e.mark.line + 1) + ":" + (e.mark.column + 1) + ")", !t && e.mark.snippet && (n += `

` + e.mark.snippet), i + " " + n) : i;
}
function h9n(e, t) {
  Error.call(this), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = nxh(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
}
function ZIo(e, t, n, i, r) {
  var s = "",
    o = "",
    a = Math.floor(r / 2) - 1;
  return i - t > a && (s = " ... ", t = i - a + s.length), n - i > a && (o = " ...", n = i + a - o.length), {
    str: s + e.slice(t, n).replace(/\t/g, "\u2192") + o,
    pos: i - t + s.length
  };
}
function QIo(e, t) {
  return P8.repeat(" ", t - e.length) + e;
}
function aC_(e, t) {
  if (t = Object.create(t || null), !e.buffer) return null;
  t.maxLength || (t.maxLength = 79), typeof t.indent != "number" && (t.indent = 1), typeof t.linesBefore != "number" && (t.linesBefore = 3), typeof t.linesAfter != "number" && (t.linesAfter = 2);
  for (var n = /\r?\n|\r|\0/g, i = [0], r = [], s, o = -1; s = n.exec(e.buffer);) r.push(s.index), i.push(s.index + s[0].length), e.position <= s.index && o < 0 && (o = i.length - 2);
  o < 0 && (o = i.length - 1);
  var a = "",
    c,
    l,
    u = Math.min(e.line + t.linesAfter, r.length).toString().length,
    h = t.maxLength - (t.indent + u + 3);
  for (c = 1; c <= t.linesBefore && !(o - c < 0); c++) l = ZIo(e.buffer, i[o - c], r[o - c], e.position - (i[o] - i[o - c]), h), a = P8.repeat(" ", t.indent) + QIo((e.line - c + 1).toString(), u) + " | " + l.str + `
` + a;
  for (l = ZIo(e.buffer, i[o], r[o], e.position, h), a += P8.repeat(" ", t.indent) + QIo((e.line + 1).toString(), u) + " | " + l.str + `
`, a += P8.repeat("-", t.indent + u + 3 + l.pos) + `^
`, c = 1; c <= t.linesAfter && !(o + c >= r.length); c++) l = ZIo(e.buffer, i[o + c], r[o + c], e.position - (i[o] - i[o + c]), h), a += P8.repeat(" ", t.indent) + QIo((e.line + c + 1).toString(), u) + " | " + l.str + `
`;
  return a.replace(/\n$/, "");
}
function cC_(e) {
  var t = {};
  return e !== null && Object.keys(e).forEach(function (n) {
    e[n].forEach(function (i) {
      t[String(i)] = n;
    });
  }), t;
}
function lC_(e, t) {
  if (t = t || {}, Object.keys(t).forEach(function (n) {
    if (Exh.indexOf(n) === -1) throw new DZ('Unknown option "' + n + '" is met in definition of "' + e + '" YAML type.');
  }), this.options = t, this.tag = e, this.kind = t.kind || null, this.resolve = t.resolve || function () {
    return !0;
  }, this.construct = t.construct || function (n) {
    return n;
  }, this.instanceOf = t.instanceOf || null, this.predicate = t.predicate || null, this.represent = t.represent || null, this.representName = t.representName || null, this.defaultStyle = t.defaultStyle || null, this.multi = t.multi || !1, this.styleAliases = cC_(t.styleAliases || null), Ixh.indexOf(this.kind) === -1) throw new DZ('Unknown kind "' + this.kind + '" is specified for "' + e + '" YAML type.');
}
function ixh(e, t) {
  var n = [];
  return e[t].forEach(function (i) {
    var r = n.length;
    n.forEach(function (s, o) {
      s.tag === i.tag && s.kind === i.kind && s.multi === i.multi && (r = o);
    }), n[r] = i;
  }), n;
}
function uC_() {
  var e = {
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
    t,
    n;
  function i(r) {
    r.multi ? (e.multi[r.kind].push(r), e.multi.fallback.push(r)) : e[r.kind][r.tag] = e.fallback[r.tag] = r;
  }
  for (t = 0, n = arguments.length; t < n; t += 1) arguments[t].forEach(i);
  return e;
}
function JIo(e) {
  return this.extend(e);
}
function dC_(e) {
  if (e === null) return !0;
  var t = e.length;
  return t === 1 && e === "~" || t === 4 && (e === "null" || e === "Null" || e === "NULL");
}
function hC_() {
  return null;
}
function pC_(e) {
  return e === null;
}
function mC_(e) {
  if (e === null) return !1;
  var t = e.length;
  return t === 4 && (e === "true" || e === "True" || e === "TRUE") || t === 5 && (e === "false" || e === "False" || e === "FALSE");
}
function gC_(e) {
  return e === "true" || e === "True" || e === "TRUE";
}
function fC_(e) {
  return Object.prototype.toString.call(e) === "[object Boolean]";
}
function vC_(e) {
  return 48 <= e && e <= 57 || 65 <= e && e <= 70 || 97 <= e && e <= 102;
}
function _C_(e) {
  return 48 <= e && e <= 55;
}
function bC_(e) {
  return 48 <= e && e <= 57;
}
function yC_(e) {
  if (e === null) return !1;
  var t = e.length,
    n = 0,
    i = !1,
    r;
  if (!t) return !1;
  if (r = e[n], (r === "-" || r === "+") && (r = e[++n]), r === "0") {
    if (n + 1 === t) return !0;
    if (r = e[++n], r === "b") {
      for (n++; n < t; n++) if (r = e[n], r !== "_") {
        if (r !== "0" && r !== "1") return !1;
        i = !0;
      }
      return i && r !== "_";
    }
    if (r === "x") {
      for (n++; n < t; n++) if (r = e[n], r !== "_") {
        if (!vC_(e.charCodeAt(n))) return !1;
        i = !0;
      }
      return i && r !== "_";
    }
    if (r === "o") {
      for (n++; n < t; n++) if (r = e[n], r !== "_") {
        if (!_C_(e.charCodeAt(n))) return !1;
        i = !0;
      }
      return i && r !== "_";
    }
  }
  if (r === "_") return !1;
  for (; n < t; n++) if (r = e[n], r !== "_") {
    if (!bC_(e.charCodeAt(n))) return !1;
    i = !0;
  }
  return !(!i || r === "_");
}
function SC_(e) {
  var t = e,
    n = 1,
    i;
  if (t.indexOf("_") !== -1 && (t = t.replace(/_/g, "")), i = t[0], (i === "-" || i === "+") && (i === "-" && (n = -1), t = t.slice(1), i = t[0]), t === "0") return 0;
  if (i === "0") {
    if (t[1] === "b") return n * parseInt(t.slice(2), 2);
    if (t[1] === "x") return n * parseInt(t.slice(2), 16);
    if (t[1] === "o") return n * parseInt(t.slice(2), 8);
  }
  return n * parseInt(t, 10);
}
function kC_(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && e % 1 === 0 && !P8.isNegativeZero(e);
}
function wC_(e) {
  return !(e === null || !xxh.test(e) || e[e.length - 1] === "_");
}
function CC_(e) {
  var t, n;
  return t = e.replace(/_/g, "").toLowerCase(), n = t[0] === "-" ? -1 : 1, "+-".indexOf(t[0]) >= 0 && (t = t.slice(1)), t === ".inf" ? n === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : t === ".nan" ? NaN : n * parseFloat(t, 10);
}
function TC_(e, t) {
  var n;
  if (isNaN(e)) switch (t) {
    case "lowercase":
      return ".nan";
    case "uppercase":
      return ".NAN";
    case "camelcase":
      return ".NaN";
  } else if (Number.POSITIVE_INFINITY === e) switch (t) {
    case "lowercase":
      return ".inf";
    case "uppercase":
      return ".INF";
    case "camelcase":
      return ".Inf";
  } else if (Number.NEGATIVE_INFINITY === e) switch (t) {
    case "lowercase":
      return "-.inf";
    case "uppercase":
      return "-.INF";
    case "camelcase":
      return "-.Inf";
  } else if (P8.isNegativeZero(e)) return "-0.0";
  return n = e.toString(10), Axh.test(n) ? n.replace("e", ".e") : n;
}
function EC_(e) {
  return Object.prototype.toString.call(e) === "[object Number]" && (e % 1 !== 0 || P8.isNegativeZero(e));
}
function IC_(e) {
  return e === null ? !1 : fxo.exec(e) !== null || vxo.exec(e) !== null;
}
function xC_(e) {
  var t,
    n,
    i,
    r,
    s,
    o,
    a,
    c = 0,
    l = null,
    u,
    h,
    p;
  if (t = fxo.exec(e), t === null && (t = vxo.exec(e)), t === null) throw new Error("Date resolve error");
  if (n = +t[1], i = +t[2] - 1, r = +t[3], !t[4]) return new Date(Date.UTC(n, i, r));
  if (s = +t[4], o = +t[5], a = +t[6], t[7]) {
    for (c = t[7].slice(0, 3); c.length < 3;) c += "0";
    c = +c;
  }
  return t[9] && (u = +t[10], h = +(t[11] || 0), l = (u * 60 + h) * 6e4, t[9] === "-" && (l = -l)), p = new Date(Date.UTC(n, i, r, s, o, a, c)), l && p.setTime(p.getTime() - l), p;
}
function AC_(e) {
  return e.toISOString();
}
function RC_(e) {
  return e === "<<" || e === null;
}
function MC_(e) {
  if (e === null) return !1;
  var t,
    n,
    i = 0,
    r = e.length,
    s = Atr;
  for (n = 0; n < r; n++) if (t = s.indexOf(e.charAt(n)), !(t > 64)) {
    if (t < 0) return !1;
    i += 6;
  }
  return i % 8 === 0;
}
function DC_(e) {
  var t,
    n,
    i = e.replace(/[\r\n=]/g, ""),
    r = i.length,
    s = Atr,
    o = 0,
    a = [];
  for (t = 0; t < r; t++) t % 4 === 0 && t && (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)), o = o << 6 | s.indexOf(i.charAt(t));
  return n = r % 4 * 6, n === 0 ? (a.push(o >> 16 & 255), a.push(o >> 8 & 255), a.push(o & 255)) : n === 18 ? (a.push(o >> 10 & 255), a.push(o >> 2 & 255)) : n === 12 && a.push(o >> 4 & 255), new Uint8Array(a);
}
function PC_(e) {
  var t = "",
    n = 0,
    i,
    r,
    s = e.length,
    o = Atr;
  for (i = 0; i < s; i++) i % 3 === 0 && i && (t += o[n >> 18 & 63], t += o[n >> 12 & 63], t += o[n >> 6 & 63], t += o[n & 63]), n = (n << 8) + e[i];
  return r = s % 3, r === 0 ? (t += o[n >> 18 & 63], t += o[n >> 12 & 63], t += o[n >> 6 & 63], t += o[n & 63]) : r === 2 ? (t += o[n >> 10 & 63], t += o[n >> 4 & 63], t += o[n << 2 & 63], t += o[64]) : r === 1 && (t += o[n >> 2 & 63], t += o[n << 4 & 63], t += o[64], t += o[64]), t;
}
function LC_(e) {
  return Object.prototype.toString.call(e) === "[object Uint8Array]";
}
function NC_(e) {
  if (e === null) return !0;
  var t = [],
    n,
    i,
    r,
    s,
    o,
    a = e;
  for (n = 0, i = a.length; n < i; n += 1) {
    if (r = a[n], o = !1, Mxh.call(r) !== "[object Object]") return !1;
    for (s in r) if (Rxh.call(r, s)) if (!o) o = !0;else return !1;
    if (!o) return !1;
    if (t.indexOf(s) === -1) t.push(s);else return !1;
  }
  return !0;
}
function OC_(e) {
  return e !== null ? e : [];
}
function FC_(e) {
  if (e === null) return !0;
  var t,
    n,
    i,
    r,
    s,
    o = e;
  for (s = new Array(o.length), t = 0, n = o.length; t < n; t += 1) {
    if (i = o[t], Dxh.call(i) !== "[object Object]" || (r = Object.keys(i), r.length !== 1)) return !1;
    s[t] = [r[0], i[r[0]]];
  }
  return !0;
}
function BC_(e) {
  if (e === null) return [];
  var t,
    n,
    i,
    r,
    s,
    o = e;
  for (s = new Array(o.length), t = 0, n = o.length; t < n; t += 1) i = o[t], r = Object.keys(i), s[t] = [r[0], i[r[0]]];
  return s;
}
function UC_(e) {
  if (e === null) return !0;
  var t,
    n = e;
  for (t in n) if (Pxh.call(n, t) && n[t] !== null) return !1;
  return !0;
}
function $C_(e) {
  return e !== null ? e : {};
}
function rxh(e) {
  return Object.prototype.toString.call(e);
}
function ANe(e) {
  return e === 10 || e === 13;
}
function w1t(e) {
  return e === 9 || e === 32;
}
function Qoe(e) {
  return e === 9 || e === 32 || e === 10 || e === 13;
}
function pzt(e) {
  return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function HC_(e) {
  var t;
  return 48 <= e && e <= 57 ? e - 48 : (t = e | 32, 97 <= t && t <= 102 ? t - 97 + 10 : -1);
}
function WC_(e) {
  return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function GC_(e) {
  return 48 <= e && e <= 57 ? e - 48 : -1;
}
function sxh(e) {
  return e === 48 ? "\0" : e === 97 ? "\x07" : e === 98 ? "\b" : e === 116 || e === 9 ? "	" : e === 110 ? `
` : e === 118 ? "\v" : e === 102 ? "\f" : e === 114 ? "\r" : e === 101 ? "\x1B" : e === 32 ? " " : e === 34 ? '"' : e === 47 ? "/" : e === 92 ? "\\" : e === 78 ? "\x85" : e === 95 ? "\xA0" : e === 76 ? "\u2028" : e === 80 ? "\u2029" : "";
}
function jC_(e) {
  return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function VC_(e, t) {
  this.input = e, this.filename = t.filename || null, this.schema = t.schema || Rtr, this.onWarning = t.onWarning || null, this.legacy = t.legacy || !1, this.json = t.json || !1, this.listener = t.listener || null, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.firstTabInLine = -1, this.documents = [];
}
function oxh(e, t) {
  var n = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart
  };
  return n.snippet = Txh(n), new DZ(t, n);
}
function c_(e, t) {
  throw oxh(e, t);
}
function Etr(e, t) {
  e.onWarning && e.onWarning.call(null, oxh(e, t));
}
function Sit(e, t, n, i) {
  var r, s, o, a;
  if (t < n) {
    if (a = e.input.slice(t, n), i) for (r = 0, s = a.length; r < s; r += 1) o = a.charCodeAt(r), o === 9 || 32 <= o && o <= 1114111 || c_(e, "expected valid JSON character");else Nxh.test(a) && c_(e, "the stream contains non-printable characters");
    e.result += a;
  }
}
function axh(e, t, n, i) {
  var r, s, o, a;
  for (P8.isObject(n) || c_(e, "cannot merge mappings; the provided source object is unacceptable"), r = Object.keys(n), o = 0, a = r.length; o < a; o += 1) s = r[o], e$e.call(t, s) || (t[s] = n[s], i[s] = !0);
}
function mzt(e, t, n, i, r, s, o, a, c) {
  var l, u;
  if (Array.isArray(r)) for (r = Array.prototype.slice.call(r), l = 0, u = r.length; l < u; l += 1) Array.isArray(r[l]) && c_(e, "nested arrays are not supported inside keys"), typeof r == "object" && rxh(r[l]) === "[object Object]" && (r[l] = "[object Object]");
  if (typeof r == "object" && rxh(r) === "[object Object]" && (r = "[object Object]"), r = String(r), t === null && (t = {}), i === "tag:yaml.org,2002:merge") {
    if (Array.isArray(s)) for (l = 0, u = s.length; l < u; l += 1) axh(e, t, s[l], n);else axh(e, t, s, n);
  } else !e.json && !e$e.call(n, r) && e$e.call(t, r) && (e.line = o || e.line, e.lineStart = a || e.lineStart, e.position = c || e.position, c_(e, "duplicated mapping key")), r === "__proto__" ? Object.defineProperty(t, r, {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    value: s
  }) : t[r] = s, delete n[r];
  return t;
}
function exo(e) {
  var t;
  t = e.input.charCodeAt(e.position), t === 10 ? e.position++ : t === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : c_(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
}
function D8(e, t, n) {
  for (var i = 0, r = e.input.charCodeAt(e.position); r !== 0;) {
    for (; w1t(r);) r === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), r = e.input.charCodeAt(++e.position);
    if (t && r === 35) do r = e.input.charCodeAt(++e.position); while (r !== 10 && r !== 13 && r !== 0);
    if (ANe(r)) for (exo(e), r = e.input.charCodeAt(e.position), i++, e.lineIndent = 0; r === 32;) e.lineIndent++, r = e.input.charCodeAt(++e.position);else break;
  }
  return n !== -1 && i !== 0 && e.lineIndent < n && Etr(e, "deficient indentation"), i;
}
function Itr(e) {
  var t = e.position,
    n;
  return n = e.input.charCodeAt(t), !!((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2) && (t += 3, n = e.input.charCodeAt(t), n === 0 || Qoe(n)));
}
function txo(e, t) {
  t === 1 ? e.result += " " : t > 1 && (e.result += P8.repeat(`
`, t - 1));
}
function qC_(e, t, n) {
  var i,
    r,
    s,
    o,
    a,
    c,
    l,
    u,
    h = e.kind,
    p = e.result,
    g;
  if (g = e.input.charCodeAt(e.position), Qoe(g) || pzt(g) || g === 35 || g === 38 || g === 42 || g === 33 || g === 124 || g === 62 || g === 39 || g === 34 || g === 37 || g === 64 || g === 96 || (g === 63 || g === 45) && (r = e.input.charCodeAt(e.position + 1), Qoe(r) || n && pzt(r))) return !1;
  for (e.kind = "scalar", e.result = "", s = o = e.position, a = !1; g !== 0;) {
    if (g === 58) {
      if (r = e.input.charCodeAt(e.position + 1), Qoe(r) || n && pzt(r)) break;
    } else if (g === 35) {
      if (i = e.input.charCodeAt(e.position - 1), Qoe(i)) break;
    } else {
      if (e.position === e.lineStart && Itr(e) || n && pzt(g)) break;
      if (ANe(g)) if (c = e.line, l = e.lineStart, u = e.lineIndent, D8(e, !1, -1), e.lineIndent >= t) {
        a = !0, g = e.input.charCodeAt(e.position);
        continue;
      } else {
        e.position = o, e.line = c, e.lineStart = l, e.lineIndent = u;
        break;
      }
    }
    a && (Sit(e, s, o, !1), txo(e, e.line - c), s = o = e.position, a = !1), w1t(g) || (o = e.position + 1), g = e.input.charCodeAt(++e.position);
  }
  return Sit(e, s, o, !1), e.result ? !0 : (e.kind = h, e.result = p, !1);
}
function zC_(e, t) {
  var n, i, r;
  if (n = e.input.charCodeAt(e.position), n !== 39) return !1;
  for (e.kind = "scalar", e.result = "", e.position++, i = r = e.position; (n = e.input.charCodeAt(e.position)) !== 0;) if (n === 39) {
    if (Sit(e, i, e.position, !0), n = e.input.charCodeAt(++e.position), n === 39) i = e.position, e.position++, r = e.position;else return !0;
  } else ANe(n) ? (Sit(e, i, r, !0), txo(e, D8(e, !1, t)), i = r = e.position) : e.position === e.lineStart && Itr(e) ? c_(e, "unexpected end of the document within a single quoted scalar") : (e.position++, r = e.position);
  c_(e, "unexpected end of the stream within a single quoted scalar");
}