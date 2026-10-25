async function Eu(e, t, r) {
        const n = [];
        for (const s of t) try {
          const {
              content: t
            } = await e.fetchFile(s.path),
            o = Ju({
              content: Ie(t, r),
              relativePath: s.path
            });
          o && n.push(o);
        } catch {}
        return n;
      }
      async function Cu(e, t, r) {
        const n = [];
        for (const s of t) try {
          const {
              content: t
            } = await e.fetchFile(s.path),
            o = Ju({
              content: Ie(t, r),
              relativePath: s.path
            });
          o && n.push({
            ...o,
            name: s.name
          });
        } catch {}
        return n;
      }
      async function Tu(e, t, r) {
        const n = [];
        for (const s of t) try {
          const {
              content: t
            } = await e.fetchFile(s.path),
            o = Ru({
              content: Ie(t, r),
              relativePath: s.path
            });
          o && n.push(o);
        } catch {}
        return n;
      }
      async function Pu(e, t, r) {
        const n = [];
        for (const s of t) try {
          const {
              content: t
            } = await e.fetchFile(s.path),
            o = Bu({
              content: Ie(t, r),
              relativePath: s.path
            });
          o && n.push(o);
        } catch {}
        return n;
      }
      function Au(e) {
        if ("string" == typeof e) {
          const t = function (e) {
            const t = [];
            let r = 0,
              n = 0;
            for (let s = 0; s < e.length; s++) {
              const o = e[s];
              if ("{" === o) n++;else if ("}" === o && n > 0) n--;else if ("," === o && 0 === n) {
                const n = e.slice(r, s).trim();
                n && t.push(n), r = s + 1;
              }
            }
            if (n > 0) {
              for (const n of e.slice(r).split(",")) {
                const e = n.trim();
                e && t.push(e);
              }
              return t;
            }
            const s = e.slice(r).trim();
            return s && t.push(s), t;
          }(e);
          return t.length > 0 ? t : void 0;
        }
        if (Array.isArray(e)) {
          const t = e.filter(e => "string" == typeof e).map(e => e.trim()).filter(Boolean);
          return t.length > 0 ? t : void 0;
        }
      }
      function Ju({
        content: e,
        relativePath: t
      }) {
        try {
          const r = (0, fc.be)(e),
            n = t.replace(/\\/g, "/"),
            s = n.split("/").filter(e => e.length > 0),
            o = s.length >= 2 ? s[s.length - 2] : void 0,
            i = s[s.length - 1] ?? n,
            a = o ?? i.replace(/\.md$/i, ""),
            c = "string" == typeof r.data.name ? r.data.name.trim() : void 0,
            l = ou(r.data.environments ?? r.data.metadata?.environments),
            u = ou(r.data["disabled-environments"] ?? r.data.metadata?.disabledEnvironments);
          return {
            path: t,
            name: c && c.length > 0 ? c : a,
            description: "string" == typeof r.data.description ? r.data.description : void 0,
            globs: Au(r.data.globs),
            alwaysApply: !0 === r.data.alwaysApply,
            content: e,
            environments: l,
            disabledEnvironments: u
          };
        } catch {
          return null;
        }
      }
      function Ru({
        content: e,
        relativePath: t
      }) {
        try {
          const n = (0, fc.be)(e),
            s = n.content.trim();
          if (!s) return null;
          let o;
          "string" == typeof n.data.tools ? o = n.data.tools.split(",").map(e => e.trim()).filter(Boolean) : Array.isArray(n.data.tools) && (o = n.data.tools.map(e => "string" == typeof e ? e.trim() : String(e)).filter(Boolean));
          const i = n.data.permissionMode ?? n.data.permissionmode,
            a = (0, E.basename)(t);
          return {
            path: t,
            name: "string" == typeof n.data.name ? n.data.name : (0, E.basename)(a, (0, E.extname)(a)).replace(/[\s_]+/g, "-"),
            description: "string" == typeof n.data.description ? n.data.description : void 0,
            tools: o,
            model: "string" == typeof n.data.model ? n.data.model : "inherit",
            prompt: s,
            permissionMode: (r = i, "readonly" === (r ?? "").trim().toLowerCase() ? "readonly" : "default")
          };
        } catch {
          return null;
        }
        var r;
      }
      function Bu({
        content: e,
        relativePath: t
      }) {
        try {
          const r = (0, fc.be)(e);
          let n;
          const s = r.data["argument-hint"];
          "string" == typeof s ? n = s : Array.isArray(s) && (n = `[${s.join(" ")}]`);
          const o = (0, E.basename)(t);
          return {
            path: t,
            name: "string" == typeof r.data.name ? r.data.name : (0, E.basename)(o, (0, E.extname)(o)),
            description: "string" == typeof r.data.description ? r.data.description : void 0,
            argumentHint: n,
            content: r.content.trim()
          };
        } catch {
          return null;
        }
      }
      function Mu(e) {
        if (void 0 !== e) return {
          configuredVariables: e.configuredVariables
        };
      }
      async function qu(e, t, r) {
        const n = r ?? Mu(t);
        return async function (e, t = {}) {
          const r = t.toSourcePath ?? (e => e);
          let n, s, o;
          for (const t of q) {
            const i = await e(t);
            if (null === i) continue;
            let a;
            try {
              a = JSON.parse(i);
            } catch {
              continue;
            }
            o = A(a);
            const c = me(i);
            if (c.success) {
              void 0 !== c.data.mcpServers && (n = c.data.mcpServers, s = r(t));
              break;
            }
          }
          return Me(e, n, s, void 0 === o ? t : {
            ...t,
            parserOptions: {
              ...t.parserOptions,
              pluginSchemaId: o
            }
          });
        }(function (e) {
          return async t => {
            if (!ge(t)) return null;
            const r = (0, E.join)(e, t);
            try {
              return (await mu(r)) ? null : (await (0, ve.stat)(r)).isFile() ? (await fu(r), await hu(r)) : null;
            } catch {
              return null;
            }
          };
        }(e), {
          fallbackFileNames: Pe(),
          manifestPrecedence: "override",
          toSourcePath: t => (0, E.join)(e, t),
          installPathForExpansion: e,
          parserOptions: n
        });
      }
      async function Ou(e, t, r) {
        const n = await qu(e, void 0, {
          log: r
        });
        if (n) return n;
        for (const n of D) {
          const s = (0, E.join)(e, n);
          try {
            if (!(await (0, ve.stat)(s)).isFile()) continue;
            const n = await (0, ve.readFile)(s, "utf-8"),
              o = JSON.parse(n).plugins;
            if (!Array.isArray(o)) continue;
            const i = t.name,
              a = o.find(e => e.name === i);
            if (!a?.mcpServers?.length) continue;
            for (const t of a.mcpServers) {
              const n = t.replace(/^\.\//, "");
              if (!ge(n)) continue;
              const s = (0, E.join)(e, n);
              try {
                await fu(s);
                const t = Je(await hu(s), e, {
                  log: r
                });
                if (t?.mcpServers && Object.keys(t.mcpServers).length > 0) {
                  const e = Object.fromEntries(Object.keys(t.mcpServers).map(e => [e, s]));
                  return {
                    ...t,
                    mcpServerSourcePaths: e
                  };
                }
              } catch {}
            }
            return null;
          } catch {}
        }
        return null;
      }
      function Du(e, t) {
        const r = {};
        for (const [n, s] of Object.entries(e.hooks)) Array.isArray(s) && (r[n] = s.map(e => "command" in e && "string" == typeof e.command ? {
          ...e,
          command: Ie(e.command, t)
        } : "prompt" in e && "string" == typeof e.prompt ? {
          ...e,
          prompt: Ie(e.prompt, t)
        } : e));
        return {
          ...e,
          hooks: r
        };
      }
      async function Nu(e, t, r, n) {
        if ("object" == typeof r) {
          const s = Uu(r, t);
          return s && "config" in s ? {
            config: Du(s.config, e),
            ...(void 0 !== n && {
              sourcePath: n
            })
          } : s;
        }
        let s, o, i;
        if ("string" == typeof r) {
          const t = r.replace(/^\.\//, "");
          if (!ge(t)) return;
          s = t.endsWith(".json") ? (0, E.join)(e, t) : (0, E.join)(e, t, "hooks.json");
        } else s = (0, E.join)(e, "hooks", "hooks.json");
        try {
          if (await mu(s)) return;
          if (!(await (0, ve.stat)(s)).isFile()) return;
        } catch {
          return;
        }
        try {
          await fu(s), o = await (0, ve.readFile)(s, "utf-8");
        } catch {
          return;
        }
        try {
          i = JSON.parse(o);
        } catch {
          return {
            error: {
              source: "claude-plugin",
              message: `Plugin ${t} ${s}: invalid JSON`
            }
          };
        }
        const a = Uu(i, t);
        return a && "config" in a ? {
          config: Du(a.config, e),
          sourcePath: s
        } : a;
      }
      function Uu(e, t) {
        const r = (0, hc.fp)(e);
        if ("cursor" === r) {
          const r = e,
            n = (0, hc.RV)(r);
          return n.isValid ? {
            config: r
          } : {
            error: {
              source: "claude-plugin",
              message: `Plugin ${t} hooks: ${n.errors.join("; ")}`
            }
          };
        }
        if ("claude-code" === r) {
          const r = e,
            n = r?.hooks;
          if (!n || 0 === Object.keys(n).length) return;
          const s = (0, hc.sl)(n),
            o = (0, hc.RV)(s);
          return o.isValid ? {
            config: s
          } : {
            error: {
              source: "claude-plugin",
              message: `Plugin ${t} hooks: ${o.errors.join("; ")}`
            }
          };
        }
      }
      async function Fu(e, t, r, n) {
        const o = n?.log ?? s,
          i = await Su(e, t, o),
          a = {
            ...(Mu(r) ?? (n?.configuredVariables ? {
              configuredVariables: n.configuredVariables
            } : void 0)),
            log: o
          },
          [c, l, u] = await Promise.all([xu(e, i?.manifestOptions), qu(e, r, a), Nu(e, t, i?.manifestOptions?.hooks, i?.manifestFilePath)]);
        return {
          ...c,
          ...(void 0 !== i?.metadata?.displayName && {
            displayName: i.metadata.displayName
          }),
          ...(void 0 !== i?.metadata?.description && {
            description: i.metadata.description
          }),
          ...(void 0 !== i?.metadata?.authorName && {
            authorName: i.metadata.authorName
          }),
          ...(void 0 !== i?.metadata?.logoUrl && {
            logoUrl: i.metadata.logoUrl
          }),
          ...(void 0 !== i?.metadata?.version && {
            version: i.metadata.version
          }),
          ...(void 0 !== i?.metadata?.homepage && {
            homepage: i.metadata.homepage
          }),
          ...(void 0 !== i?.metadata?.repository && {
            repository: i.metadata.repository
          }),
          variablesSchema: i?.metadata?.variables,
          mcpConfig: l,
          capabilities: i?.metadata?.capabilities ?? [],
          hooks: u
        };
      }
      async function $u(e, t, r) {
        const n = r?.log ?? s,
          o = await Su(e, t.raw, n),
          [i, a, c] = await Promise.all([xu(e, o?.manifestOptions), Ou(e, t, n), Nu(e, t.raw, o?.manifestOptions?.hooks, o?.manifestFilePath)]);
        return {
          identifier: {
            source: "claude-plugin",
            sourceInfo: t
          },
          installPath: e,
          ...(void 0 !== o?.metadata?.displayName && {
            displayName: o.metadata.displayName
          }),
          ...(void 0 !== o?.metadata?.description && {
            description: o.metadata.description
          }),
          ...(void 0 !== o?.metadata?.authorName && {
            authorName: o.metadata.authorName
          }),
          ...(void 0 !== o?.metadata?.logoUrl && {
            logoUrl: o.metadata.logoUrl
          }),
          ...(void 0 !== o?.metadata?.version && {
            version: o.metadata.version
          }),
          ...(void 0 !== o?.metadata?.homepage && {
            homepage: o.metadata.homepage
          }),
          ...(void 0 !== o?.metadata?.repository && {
            repository: o.metadata.repository
          }),
          ...i,
          mcpConfig: a ?? void 0,
          capabilities: o?.metadata?.capabilities ?? [],
          hooks: c
        };
      }
      async function Lu(e, t, r, n) {
        const s = `${r.name}@${r.version}`,
          {
            displayName: o,
            description: i,
            authorName: a,
            logoUrl: c,
            version: l,
            homepage: u,
            repository: d,
            variablesSchema: p,
            skills: m,
            rules: h,
            agents: f,
            commands: g,
            mcpConfig: y,
            capabilities: w,
            hooks: v
          } = await Fu(e, s, r, {
            log: n?.log
          });
        return {
          identifier: {
            source: t,
            sourceInfo: r
          },
          installPath: e,
          ...(void 0 !== o && {
            displayName: o
          }),
          ...(void 0 !== i && {
            description: i
          }),
          ...(void 0 !== a && {
            authorName: a
          }),
          ...(void 0 !== c && {
            logoUrl: c
          }),
          ...(void 0 !== l && {
            version: l
          }),
          ...(void 0 !== u && {
            homepage: u
          }),
          ...(void 0 !== d && {
            repository: d
          }),
          variablesSchema: p,
          skills: m,
          rules: h,
          agents: f,
          commands: g,
          mcpConfig: y ?? void 0,
          capabilities: w,
          hooks: v
        };
      }
      async function ju(e, t, r = {}) {
        const n = r.log ?? s,
          o = performance.now(),
          i = await async function (e) {
            const t = lu(e),
              r = (0, E.join)(t, "plugins", "installed_plugins.json");
            try {
              const e = await (0, ve.readFile)(r, "utf-8");
              return JSON.parse(e);
            } catch (e) {
              return e.code, null;
            }
          }(r.userHomeDir);
        if (!i?.plugins) return n.log("info", `loadAllEnabledPlugins: no installed plugins metadata found (${(performance.now() - o).toFixed(1)}ms)`), [];
        const a = await uu(r.userHomeDir),
          c = function (e) {
            if (void 0 === e) return [];
            const t = "string" == typeof e ? [e] : e,
              r = new Set(),
              n = [];
            for (const e of t) {
              if (!e) continue;
              const t = (0, E.resolve)(e);
              r.has(t) || (r.add(t), n.push(t));
            }
            return n;
          }(e),
          l = function (e, t, r) {
            if (0 === r.length) return yc(e, t, null, void 0);
            const n = new Set();
            for (const {
              settings: e
            } of r) for (const [t, r] of Object.entries(e?.enabledPlugins ?? {})) !1 === r && n.add(t);
            const s = new Set(),
              o = [];
            for (const {
              workspacePath: i,
              settings: a
            } of r) {
              const r = yc(e, t, a, i);
              for (const e of r) s.has(e.pluginId) || n.has(e.pluginId) || (s.add(e.pluginId), o.push(e));
            }
            return o;
          }(i, a, await (0, Ta.PH)(c, async e => ({
            workspacePath: e,
            settings: await du(e)
          }), {
            max: 8
          })),
          d = [],
          p = r.onError;
        for (const {
          pluginId: e,
          installPath: t
        } of l) try {
          const r = performance.now(),
            s = u(e),
            o = await $u(t, s, {
              log: n
            });
          d.push(o), n.log("info", `loadClaudePlugin ${e} loaded in ${(performance.now() - r).toFixed(1)}ms`);
        } catch (t) {
          const r = t instanceof Error ? t : new Error(String(t));
          if (p) try {
            p(u(e), r);
          } catch {
            p({
              name: e.split("@")[0] ?? e,
              sourceType: "marketplace",
              marketplace: "unknown",
              raw: e
            }, r);
          }
        }
        return n.log("info", `loadAllEnabledPlugins completed in ${(performance.now() - o).toFixed(1)}ms (${l.length} resolved, ${d.length} loaded)`), d;
      }
      const Gu = "local";
      async function zu(e, t = {}) {
        const r = t.log ?? s,
          n = t.userHomeDir ?? process.env.HOME;
        if (!n) throw new Error("removeUserLocalPlugin: no home directory available");
        if (!e || e.includes("/") || e.includes("\\") || "." === e || ".." === e) throw new Error(`removeUserLocalPlugin: invalid plugin name "${e}"`);
        const o = (0, E.join)(n, ".cursor", "plugins", Gu, e);
        r.log("info", `removeUserLocalPlugin: removing ${o}`), await (0, ve.rm)(o, {
          recursive: !0,
          force: !0
        }), r.log("info", `removeUserLocalPlugin: removed ${o}`);
      }
      async function Hu(e) {
        const t = e.log ?? s,
          r = performance.now(),
          {
            client: n,
            userId: o,
            teamId: i,
            onCursorError: a,
            pruneOldVersions: c,
            pluginFilter: l,
            onPluginsListed: u
          } = e,
          d = [],
          p = e.cacheManager ?? new Ri(e.userHomeDir),
          m = performance.now();
        let h;
        try {
          h = await n.listEnabledPlugins(o, i);
        } catch (e) {
          return t.captureException(e, {
            error_type: "list_enabled_plugins"
          }), t.increment("marketplace.source_unavailable", 1), t.log("error", `marketplace listEnabledPlugins failed after ${(performance.now() - m).toFixed(1)}ms; treating source as unavailable: ${e instanceof Error ? e.message : String(e)}`), {
            plugins: [],
            failures: [],
            sourceUnavailable: !0
          };
        }
        t.log("info", `marketplace listEnabledPlugins completed in ${(performance.now() - m).toFixed(1)}ms (${h.plugins.length} plugins)`), u && (await u(h.plugins));
        const f = [];
        if (h.listFailures) {
          d.push(...h.listFailures);
          for (const e of h.listFailures) f.push({
            identifier: {
              source: e.marketplaceName && "cursor-public" !== e.marketplaceName ? "cursor-third-party" : "cursor-first-party",
              sourceInfo: {
                name: e.pluginName,
                version: "",
                ...(void 0 !== e.pluginDbId && {
                  pluginDbId: e.pluginDbId
                }),
                marketplace: e.marketplaceName
              }
            },
            installPath: "",
            loadError: e.errorMessage,
            skills: [],
            rules: [],
            agents: [],
            commands: [],
            capabilities: []
          });
        }
        const g = new Map();
        for (const e of h.plugins) if (!l || l(e)) try {
          const r = e.marketplace?.name;
          if (!r) {
            const t = new Error(`Plugin ${e.name} has no marketplace metadata — cannot determine cache path`);
            d.push({
              pluginName: e.name,
              pluginId: e.pluginId,
              marketplaceName: void 0,
              errorMessage: t.message,
              errorType: "manifest"
            }), a && a(e, t);
            continue;
          }
          const s = `${r}/${e.pluginId}`;
          let o = g.get(s);
          o || (o = {
            slug: r,
            pluginId: e.pluginId,
            versions: []
          }, g.set(s, o)), o.versions.push(e.version);
          let i;
          if (await p.isCached({
            marketplaceSlug: r,
            pluginId: e.pluginId,
            version: e.version
          })) i = p.getCacheDir({
            marketplaceSlug: r,
            pluginId: e.pluginId,
            version: e.version
          }), t.log("info", `loadFromMarketplaceSource: Found cached plugin: ${e.pluginId} at ${i}`, {
            marketplaceSlug: r,
            pluginId: e.pluginId,
            gitRef: e.version,
            marketplaceId: e.marketplace?.id
          });else {
            const s = p.getCacheDir({
              marketplaceSlug: r,
              pluginId: e.pluginId,
              version: e.version
            });
            t.log("info", `loadFromMarketplaceSource: Plugin missing from cache, installing: ${e.pluginId} at ${s}`, {
              marketplaceSlug: r,
              pluginId: e.pluginId,
              gitRef: e.version,
              marketplaceId: e.marketplace?.id
            }), await (0, ve.mkdir)(s, {
              recursive: !0
            });
            try {
              await n.installPlugin(e, s), await p.markCacheComplete({
                marketplaceSlug: r,
                pluginId: e.pluginId,
                version: e.version
              });
            } catch (e) {
              try {
                await (0, ve.rm)(s, {
                  recursive: !0,
                  force: !0
                });
              } catch {}
              throw e;
            }
            i = s;
          }
          const c = e.marketplace?.name,
            l = void 0 !== c && "cursor-public" !== c && c.length > 0 ? "cursor-third-party" : "cursor-first-party",
            u = {
              name: e.name,
              version: e.version,
              pluginDbId: e.pluginDbId,
              configuredVariables: e.configuredVariables,
              marketplace: c,
              marketplaceDbId: e.marketplaceDbId,
              isTeamRequired: e.isTeamRequired
            },
            m = await Lu(i, l, u, {
              log: t
            });
          f.push(m);
          try {
            await p.pruneOldVersions({
              marketplaceSlug: r,
              pluginId: e.pluginId,
              keepVersions: [e.version]
            });
          } catch {}
        } catch (r) {
          t.captureException(r, {
            error_type: "load_plugin_from_marketplace"
          });
          const n = r instanceof Error ? r : new Error(String(r));
          d.push({
            pluginName: e.name,
            pluginId: e.pluginId,
            marketplaceName: e.marketplace?.name,
            errorMessage: n.message,
            errorType: gu(n)
          });
          const s = e.marketplace?.name,
            o = void 0 !== s && "cursor-public" !== s && s.length > 0;
          f.push({
            identifier: {
              source: o ? "cursor-third-party" : "cursor-first-party",
              sourceInfo: {
                name: e.name,
                version: e.version,
                pluginDbId: e.pluginDbId,
                marketplace: s,
                marketplaceDbId: e.marketplaceDbId,
                isTeamRequired: e.isTeamRequired
              }
            },
            installPath: "",
            loadError: n.message || "Plugin load failed",
            skills: [],
            rules: [],
            agents: [],
            commands: [],
            capabilities: []
          }), a && a(e, n);
        }
        if (c) for (const {
          slug: e,
          pluginId: t,
          versions: r
        } of g.values()) try {
          await p.pruneOldVersions({
            marketplaceSlug: e,
            pluginId: t,
            keepVersions: r
          });
        } catch {}
        return t.log("info", `loadFromMarketplaceSource completed in ${(performance.now() - r).toFixed(1)}ms (${f.length} plugins loaded, ${d.length} failures)`), {
          plugins: f,
          failures: d,
          sourceUnavailable: !1
        };
      }
      async function Wu(e, t = {}) {
        const r = t.log ?? s,
          n = performance.now(),
          o = t.loadClaude ?? !0,
          i = t.loadUserLocal ?? !0,
          a = t.marketplaceSources ?? [],
          c = t.loadCursorFirstParty ?? a.length > 0,
          l = [],
          u = [];
        let d;
        o && l.push(ju(e, 0, {
          userHomeDir: t.userHomeDir,
          onError: t.onError,
          log: r
        })), c && a.length > 0 && (d = Promise.allSettled(a.map(e => Hu({
          ...e,
          userHomeDir: e.userHomeDir ?? t.userHomeDir,
          log: e.log ?? r
        })))), i && l.push(async function (e = {}) {
          const t = e.log ?? s,
            r = performance.now(),
            n = e.userHomeDir ?? process.env.HOME;
          if (!n) return t.log("info", "loadUserLocalPlugins: no home directory available, skipping"), [];
          const o = (0, E.join)(n, ".cursor", "plugins", Gu);
          let i;
          try {
            i = await (0, ve.readdir)(o, {
              withFileTypes: !0
            });
          } catch {
            return t.log("info", `loadUserLocalPlugins: ${o} not found or not readable (${(performance.now() - r).toFixed(1)}ms)`), [];
          }
          const a = await (0, ve.realpath)(o).catch(() => (0, E.resolve)(o)),
            c = [];
          for (const r of i) {
            if (!r.isDirectory() && !r.isSymbolicLink()) continue;
            if (r.name.startsWith(".")) continue;
            const n = (0, E.join)(o, r.name);
            try {
              if (r.isSymbolicLink()) {
                let e;
                try {
                  e = await (0, ve.realpath)(n);
                } catch (e) {
                  t.log("warn", `loadUserLocalPlugin ${r.name} rejected: failed to resolve symlink (${e instanceof Error ? e.message : String(e)})`);
                  continue;
                }
                try {
                  Pa(a, e);
                } catch {
                  t.log("warn", `loadUserLocalPlugin ${r.name} rejected: symlink target ${e} is outside ${o}`);
                  continue;
                }
              }
              if (!(await (0, ve.stat)(n)).isDirectory()) {
                r.isSymbolicLink() && t.log("warn", `loadUserLocalPlugin ${r.name} rejected: symlink target is not a directory`);
                continue;
              }
              const s = performance.now(),
                i = await e.localPluginVariablesLookup?.(r.name),
                {
                  displayName: l,
                  description: u,
                  authorName: d,
                  logoUrl: p,
                  version: m,
                  homepage: h,
                  repository: f,
                  variablesSchema: g,
                  skills: y,
                  rules: w,
                  agents: v,
                  commands: _,
                  mcpConfig: b,
                  capabilities: S,
                  hooks: k
                } = await Fu(n, r.name, void 0, {
                  configuredVariables: i,
                  log: t
                }),
                I = {
                  source: "user-local",
                  sourceInfo: {
                    name: r.name,
                    localPath: n
                  }
                };
              c.push({
                identifier: I,
                installPath: n,
                ...(void 0 !== l && {
                  displayName: l
                }),
                ...(void 0 !== u && {
                  description: u
                }),
                ...(void 0 !== d && {
                  authorName: d
                }),
                ...(void 0 !== p && {
                  logoUrl: p
                }),
                ...(void 0 !== m && {
                  version: m
                }),
                ...(void 0 !== h && {
                  homepage: h
                }),
                ...(void 0 !== f && {
                  repository: f
                }),
                variablesSchema: g,
                skills: y,
                rules: w,
                agents: v,
                commands: _,
                mcpConfig: b ?? void 0,
                capabilities: S,
                hooks: k
              }), t.log("info", `loadUserLocalPlugin ${r.name} loaded in ${(performance.now() - s).toFixed(1)}ms`);
            } catch (e) {
              t.log("error", `loadUserLocalPlugin ${r.name} failed: ${e instanceof Error ? e.message : String(e)}`);
            }
          }
          return t.log("info", `loadUserLocalPlugins completed in ${(performance.now() - r).toFixed(1)}ms (${c.length} plugins loaded)`), c;
        }({
          userHomeDir: t.userHomeDir,
          log: r,
          localPluginVariablesLookup: t.localPluginVariablesLookup
        }));
        const [p, m] = await Promise.all([Promise.allSettled(l), d ?? Promise.resolve([])]);
        let h = !1;
        const f = [];
        for (const e of m) "rejected" !== e.status ? (e.value.sourceUnavailable && (h = !0), f.push(...e.value.plugins), u.push(...e.value.failures)) : (h = !0, r.log("error", `marketplace source threw while loading; treating it as unavailable: ${String(e.reason)}`));
        for (const e of p) "rejected" !== e.status ? f.push(...e.value) : (h = !0, r.log("error", `plugin source threw while loading; treating it as unavailable: ${String(e.reason)}`));
        const g = new Set(),
          y = [];
        for (const e of f) {
          if (!e.installPath) {
            y.push(e);
            continue;
          }
          const t = await (0, ve.realpath)(e.installPath).catch(() => e.installPath);
          g.has(t) || (g.add(t), y.push(e));
        }
        const w = new Map(),
          v = [];
        for (const e of y) {
          const t = Ku(e);
          if (void 0 !== t) {
            const r = w.get(t),
              n = !e.loadError;
            if (!0 === r) continue;
            if (!1 === r && n) {
              const r = v.findIndex(e => Ku(e) === t && e.loadError);
              -1 !== r && v.splice(r, 1), w.set(t, !0), v.push(e);
              continue;
            }
            w.set(t, n);
          }
          v.push(e);
        }
        const _ = performance.now() - n;
        return r.log("info", `loadAllPlugins completed in ${_.toFixed(1)}ms (claude=${o}, userLocal=${i}, marketplace=${a.length} sources, total=${v.length} plugins, failures=${u.length}, sourceUnavailable=${h})`), {
          plugins: v,
          failures: u,
          sourceUnavailable: h
        };
      }
      function Ku(e) {
        const {
          identifier: t
        } = e;
        switch (t.source) {
          case "claude-plugin":
            return "marketplace" === t.sourceInfo.sourceType && t.sourceInfo.marketplace ? `${t.sourceInfo.marketplace}/${t.sourceInfo.name}` : void 0;
          case "cursor-first-party":
          case "cursor-third-party":
            return t.sourceInfo.marketplace ? `${t.sourceInfo.marketplace}/${t.sourceInfo.name}` : void 0;
          case "user-local":
          case "extension":
            return;
          default:
            return;
        }
      }
      function Vu(e) {
        return Ku(e) ?? `path:${e.installPath}`;
      }
      function Yu(e, t = {}) {
        return {
          ...e,
          model: t.stripModel ? void 0 : e.model,
          tools: t.stripTools ? void 0 : e.tools
        };
      }
      const Zu = (0, E.join)((0, Oi.homedir)(), ".claude", "plugins", "marketplaces"),
        Qu = {
          log: () => {}
        };
      async function Xu(e) {
        const {
            dirPath: t,
            existingUserMarketplaceNames: r,
            logger: n
          } = e,
          s = (0, E.basename)(t),
          o = await async function (e) {
            const t = (0, E.join)(e, ".git", "config");
            try {
              const e = (await (0, ve.readFile)(t, "utf-8")).match(/\[remote\s+"origin"\][^[]*\burl\s*=\s*(.+)/m);
              if (e?.[1]) return e[1].trim();
            } catch {}
          }(t);
        if (!o) return n.log("cc-marketplace-import.noGitUrl", {
          dirPath: t
        }), {
          kind: "unparseable",
          reason: "no-git-url"
        };
        const i = await ja(t, {
          repoName: s
        });
        if (null === i) return n.log("cc-marketplace-import.noManifest", {
          dirPath: t
        }), {
          kind: "unparseable",
          reason: "no-manifest"
        };
        if (r.has(i.name)) return n.log("cc-marketplace-import.skippedExistingUserMarketplace", {
          marketplaceName: i.name,
          dirPath: t
        }), {
          kind: "skipped-existing",
          marketplaceName: i.name
        };
        const a = await async function (e) {
            const t = (0, E.join)(e, ".git", "HEAD");
            try {
              const r = (await (0, ve.readFile)(t, "utf-8")).trim();
              if (r.startsWith("ref: ")) {
                const t = (0, E.join)(e, ".git", r.slice(5)),
                  n = (await (0, ve.readFile)(t, "utf-8")).trim();
                return 40 === n.length ? n : void 0;
              }
              return 40 === r.length ? r : void 0;
            } catch {}
          }(t),
          c = await async function (e) {
            const t = (0, E.join)(e, ".git", "HEAD");
            try {
              const e = (await (0, ve.readFile)(t, "utf-8")).trim();
              if (e.startsWith("ref: refs/heads/")) return e.slice(16);
            } catch {}
            return "main";
          }(t),
          l = [],
          u = i.metadata?.pluginRoot;
        for (const e of i.plugins) {
          const r = "string" == typeof e.name ? e.name : e.name ?? s,
            o = he(e.source, u);
          if (null === o) {
            n.log("cc-marketplace-import.skippingExternalPlugin", {
              name: r,
              source: e.source
            });
            continue;
          }
          if (!ge(o)) {
            n.log("cc-marketplace-import.skippingUnsafePluginPath", {
              name: r,
              source: e.source,
              gitPath: o
            });
            continue;
          }
          const i = (0, E.join)(t, o);
          try {
            if (!(await (0, ve.stat)(i)).isDirectory()) continue;
          } catch {
            continue;
          }
          try {
            const t = await Iu(i),
              n = t.manifest.name ?? e.displayName ?? r,
              s = t.manifest.description ?? e.description ?? "";
            l.push({
              name: r,
              displayName: n,
              description: s,
              gitPath: o,
              gitUrl: "",
              gitRef: "",
              skills: t.skills,
              subagents: t.subagents,
              hooks: t.hooks,
              rules: t.rules,
              mcpServers: t.mcpServers,
              commands: t.commands,
              logoUrl: e.logo,
              variables: t.manifest.variables
            });
          } catch (e) {
            n.log("cc-marketplace-import.pluginLoadError", {
              name: r,
              pluginPath: i,
              error: e instanceof Error ? e.message : String(e)
            });
          }
        }
        return 0 === l.length ? (n.log("cc-marketplace-import.noPlugins", {
          dirPath: t
        }), {
          kind: "unparseable",
          reason: "no-plugins"
        }) : {
          kind: "payload",
          payload: {
            gitUrl: o,
            gitRef: a ?? c,
            marketplaceName: i.name,
            commitSha: a ?? void 0,
            plugins: l
          }
        };
      }