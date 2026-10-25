async function ed(e = {}) {
        const t = e.marketplacesDir ?? Zu,
          r = void 0 === e.existingUserMarketplaceNames ? new Set() : e.existingUserMarketplaceNames instanceof Set ? e.existingUserMarketplaceNames : new Set(e.existingUserMarketplaceNames),
          n = e.logger ?? Qu,
          s = e.maxConcurrent ?? 4,
          o = {
            payloads: [],
            marketplacesDir: t,
            totalDirectories: 0,
            skippedExisting: 0,
            unparseable: 0
          };
        let i;
        n.log("cc-marketplace-import.start", {
          dir: t
        });
        try {
          i = await (0, ve.readdir)(t, {
            withFileTypes: !0
          });
        } catch (e) {
          return n.log("cc-marketplace-import.readdirError", {
            dir: t,
            error: e instanceof Error ? e.message : String(e)
          }), o;
        }
        const a = [];
        for (const e of i) e.isDirectory() && a.push((0, E.join)(t, e.name));
        if (0 === a.length) return n.log("cc-marketplace-import.noMarketplaces"), {
          ...o
        };
        n.log("cc-marketplace-import.foundMarketplaces", {
          count: a.length
        });
        const c = await (0, Ta.up)(a, async e => Xu({
            dirPath: e,
            existingUserMarketplaceNames: r,
            logger: n
          }), {
            max: s
          }),
          l = [];
        let u = 0,
          d = 0;
        return c.forEach((e, t) => {
          if ("fulfilled" !== e.status) return d += 1, void n.log("cc-marketplace-import.parseError", {
            dirPath: a[t],
            error: e.reason instanceof Error ? e.reason.message : String(e.reason)
          });
          switch (e.value.kind) {
            case "payload":
              l.push(e.value.payload);
              break;
            case "skipped-existing":
              u += 1;
              break;
            case "unparseable":
              d += 1;
              break;
            default:
              e.value;
          }
        }), n.log("cc-marketplace-import.discoveryComplete", {
          totalDirectories: a.length,
          payloads: l.length,
          skippedExisting: u,
          unparseable: d
        }), {
          payloads: l,
          marketplacesDir: t,
          totalDirectories: a.length,
          skippedExisting: u,
          unparseable: d
        };
      }
      async function td(e, t, r) {
        const n = t?.trim() || "HEAD",
          s = await async function (e) {
            const {
              primaryGitUrl: t,
              fallbackGitUrl: r,
              requestedRef: n
            } = e;
            try {
              return await Wi(t, n, {
                sshBatchMode: t.startsWith("git@") || t.startsWith("ssh://")
              });
            } catch (e) {
              if (void 0 === r || r === t) throw e;
              return await Wi(r, n);
            }
          }({
            primaryGitUrl: r ?? e,
            fallbackGitUrl: void 0 === r ? void 0 : e,
            requestedRef: n
          });
        return "HEAD" === n.toUpperCase() ? {
          requestedRef: n,
          cloneRef: s.fullSha,
          commitSha: s.fullSha,
          defaultBranch: zi(s.headSymrefStdout ?? "") ?? "HEAD"
        } : {
          requestedRef: n,
          cloneRef: s.fullSha,
          commitSha: s.fullSha,
          defaultBranch: n
        };
      }
      function rd(e) {
        const {
          pluginLogo: t,
          entryLogo: r,
          owner: n,
          repo: s,
          ref: o,
          basePath: i
        } = e;
        return t?.startsWith("http") ? t : t ? fe({
          logo: t,
          owner: n,
          repo: s,
          ref: o,
          basePath: i
        }) : r ? "string" == typeof r && r.startsWith("http") ? r : fe({
          logo: r,
          owner: n,
          repo: s,
          ref: o,
          basePath: i
        }) : void 0;
      }
      function nd(e) {
        return "local" !== e.sourceType;
      }
      const sd = {
        skills: [],
        subagents: [],
        hooks: [],
        rules: [],
        mcpServers: [],
        commands: [],
        variables: void 0,
        logoUrl: void 0
      };
      function od(e, t, r, n) {
        if (e?.startsWith("http")) return e;
        const s = wa(t.gitUrl);
        return "error" in s ? void 0 : e ? fe({
          logo: e,
          owner: s.owner,
          repo: s.repo,
          ref: t.gitRef ?? "HEAD",
          basePath: n
        }) : void 0;
      }
      function id(e) {
        return {
          name: e.name,
          displayName: e.displayName,
          description: e.description ?? "",
          gitPath: "",
          skills: [],
          subagents: [],
          hooks: [],
          rules: [],
          mcpServers: [],
          commands: [],
          parseError: e.parseError
        };
      }
      function ad(e, t) {
        const r = new Set(e.map(e => e.name));
        for (const n of t) {
          let t = n.name;
          if (!t || r.has(t)) {
            let e = n.index;
            do {
              t = `errored-plugin-${e}`, e++;
            } while (r.has(t));
          }
          r.add(t), e.push(id({
            name: t,
            displayName: n.name ?? t,
            parseError: n.error
          }));
        }
      }
      async function cd(e) {
        const t = e.logger ?? s,
          r = [];
        for (const n of e.localPlugins) {
          const s = e.manifest.plugins.find(e => e.name === n.name);
          if (void 0 === s) continue;
          let o, i;
          try {
            o = Pa(e.rootDir, n.gitPath);
          } catch (e) {
            t.log("warn", "loadLocalPluginEntries: plugin path escapes marketplace folder, skipping", {
              plugin: n.name,
              gitPath: n.gitPath,
              error: e instanceof Error ? e.message : String(e)
            });
            continue;
          }
          try {
            i = await Iu(o, {
              symlinkTargetRoot: e.rootDir
            });
          } catch (e) {
            t.log("warn", "loadLocalPluginEntries: failed to load plugin preview, skipping", {
              plugin: n.name,
              error: e instanceof Error ? e.message : String(e)
            });
            continue;
          }
          const a = ye(i.manifest, s),
            c = i.manifest.description ?? s.description ?? "";
          r.push({
            name: s.name,
            displayName: a || s.name,
            description: c,
            gitPath: n.gitPath,
            logoUrl: e.resolveEntryLogoUrl?.({
              manifestLogo: i.manifest.logo,
              entry: s,
              gitPath: n.gitPath
            }),
            variables: i.manifest.variables ?? s.variables,
            skills: i.skills,
            subagents: i.subagents,
            hooks: i.hooks,
            rules: i.rules,
            mcpServers: i.mcpServers,
            commands: i.commands
          });
        }
        return r;
      }
      async function ld(e) {
        const {
            pluginMetricsLogger: t = s,
            onParsedMarketplace: r
          } = e,
          n = wa(e.gitUrl);
        if ("error" in n) throw new Error(n.error);
        if (!e.allowNonGitHubHosts && !ua(n.host)) throw new Error(`Only github.com repositories are supported for local preview. Host "${n.host}" is not allowed.`);
        const o = `${n.url}.git`,
          i = e.gitUrl.trim(),
          a = i.startsWith("git@") || i.startsWith("ssh://"),
          c = n.url.startsWith(`https://${n.host}/`),
          l = a ? i : c ? n.url : void 0,
          u = e.allowNonGitHubHosts && !ua(n.host) && void 0 !== l ? ka(l) ?? void 0 : void 0,
          d = await td(o, e.gitRef, u),
          p = `${n.owner}-${n.repo}-local`.toLowerCase();
        t.log("info", "parseGitHubRepoForPluginsLocally: Resolved remote ref", {
          marketplaceRepo: n.repo,
          marketplaceId: p,
          resolvedRef: d,
          gitRef: e.gitRef,
          gitUrl: e.gitUrl
        });
        const m = new La(e.marketplaceCacheRoot, {
            sparsePluginClones: e.sparsePluginClones
          }),
          h = await m.ensureCloned(p, o, d.cloneRef, t, {
            materialize: []
          });
        let f = d.commitSha ?? "";
        try {
          if ("" === f) {
            const {
              stdout: e
            } = await Li(["rev-parse", "HEAD"], {
              cwd: h
            });
            f = e.trim();
          }
        } catch {
          f = d.commitSha ?? "";
        }
        let g = d.defaultBranch;
        if ("HEAD" === g) try {
          const {
              stdout: e
            } = await Li(["rev-parse", "--abbrev-ref", "HEAD"], {
              cwd: h
            }),
            t = e.trim();
          t && "HEAD" !== t && (g = t);
        } catch {}
        const y = n.url,
          {
            owner: w,
            repo: v
          } = n,
          _ = await m.readManifest(h, {
            repoName: v
          });
        if (null !== _) {
          const s = await m.discoverPlugins(h),
            o = s.filter(e => "local" === e.sourceType),
            i = s.filter(nd);
          o.length > 0 && (await m.ensureMaterialized(h, ea(o.map(e => e.gitPath)), t));
          const a = await cd({
            rootDir: h,
            manifest: _,
            localPlugins: o,
            resolveEntryLogoUrl: ({
              manifestLogo: e,
              entry: t,
              gitPath: r
            }) => rd({
              pluginLogo: e,
              entryLogo: t.logo,
              owner: w,
              repo: v,
              ref: f || g,
              basePath: r
            }),
            logger: t
          });
          if (i.length > 0) {
            const r = await async function (e, t, r, n) {
              const s = new Map();
              if (0 === e.length) return s;
              const o = new Map();
              for (const [t, r] of e.entries()) {
                const e = r.sha ?? r.gitRef ?? "HEAD",
                  n = `${r.gitUrl}\0${e}`;
                let s = o.get(n);
                s || (s = {
                  gitUrl: r.gitUrl,
                  ref: e,
                  plugins: []
                }, o.set(n, s)), s.plugins.push({
                  index: t,
                  plugin: r
                });
              }
              for (const e of o.values()) {
                const o = wa(e.gitUrl);
                if ("error" in o) {
                  r.log("warn", "loadExternalPluginsLocally: Rejecting external plugin URL", {
                    gitUrl: e.gitUrl,
                    reason: o.error
                  });
                  for (const {
                    index: t
                  } of e.plugins) s.set(t, sd);
                  continue;
                }
                if (!ua(o.host) && o.host !== n) {
                  r.log("warn", "loadExternalPluginsLocally: Rejecting non-github.com external plugin URL", {
                    gitUrl: e.gitUrl,
                    host: o.host
                  });
                  for (const {
                    index: t
                  } of e.plugins) s.set(t, sd);
                  continue;
                }
                const i = `${o.owner}-${o.repo}-external`.toLowerCase(),
                  a = `${o.url}.git`,
                  c = e.plugins.some(({
                    plugin: e
                  }) => "git-subdir" !== e.sourceType) ? "all" : ea(e.plugins.flatMap(({
                    plugin: e
                  }) => "git-subdir" === e.sourceType ? [e.subdirPath] : []));
                let l;
                try {
                  l = await t.ensureCloned(i, a, e.ref, r, {
                    materialize: c
                  });
                } catch (t) {
                  r.log("warn", "loadExternalPluginsLocally: Failed to clone external repo, falling back to metadata only", {
                    gitUrl: e.gitUrl,
                    gitRef: e.ref,
                    error: t instanceof Error ? t.message : String(t)
                  });
                  for (const {
                    index: t
                  } of e.plugins) s.set(t, sd);
                  continue;
                }
                for (const {
                  index: n,
                  plugin: o
                } of e.plugins) {
                  const i = "git-subdir" === o.sourceType ? o.subdirPath : void 0;
                  let a;
                  try {
                    a = i ? t.getPluginDir(l, i) : l;
                  } catch {
                    s.set(n, sd);
                    continue;
                  }
                  try {
                    const e = await Iu(a, {
                        symlinkTargetRoot: l
                      }),
                      t = od(e.manifest.logo, o, 0, i);
                    s.set(n, {
                      skills: e.skills,
                      subagents: e.subagents,
                      hooks: e.hooks,
                      rules: e.rules,
                      mcpServers: e.mcpServers,
                      commands: e.commands,
                      variables: e.manifest.variables,
                      logoUrl: t
                    });
                  } catch (t) {
                    r.log("warn", "loadExternalPluginsLocally: Failed to discover external plugin components, falling back to metadata only", {
                      gitUrl: e.gitUrl,
                      pluginName: o.name,
                      subdirPath: i,
                      error: t instanceof Error ? t.message : String(t)
                    }), s.set(n, sd);
                  }
                }
              }
              return s;
            }(i, m, t, e.allowNonGitHubHosts ? n.host : void 0);
            for (const [e, t] of i.entries()) {
              const n = _.plugins.find(e => e.name === t.name),
                s = r.get(e) ?? sd,
                o = "git-subdir" === t.sourceType ? t.subdirPath : void 0;
              a.push({
                name: t.name,
                displayName: ye({
                  displayName: t.displayName
                }, {
                  name: t.name
                }),
                description: t.description ?? "",
                gitPath: o ?? "",
                logoUrl: s.logoUrl ?? n?.logo,
                variables: s.variables ?? n?.variables,
                externalUrl: t.gitUrl,
                externalRef: t.sha ?? t.gitRef ?? "HEAD",
                subdirPath: o,
                skills: s.skills,
                subagents: s.subagents,
                hooks: s.hooks,
                rules: s.rules,
                mcpServers: s.mcpServers,
                commands: s.commands
              });
            }
          }
          ad(a, _.skippedPluginEntries);
          const c = {
            marketplaceName: _.name,
            marketplaceDescription: _.metadata?.description ?? _.description ?? "",
            defaultBranch: g,
            repositoryUrl: y,
            commitSha: f,
            plugins: a
          };
          return r && r({
            gitUrl: e.gitUrl,
            gitRef: e.gitRef,
            result: c
          }).catch(e => {
            t.log("warn", "parseGitHubRepoForPluginsLocally: onParsedMarketplace callback failed", {
              error: e instanceof Error ? e.message : String(e)
            });
          }), c;
        }
        await m.ensureMaterialized(h, "all", t);
        const b = await Iu(h, {
            symlinkTargetRoot: h
          }),
          S = b.manifest.name ? nu(b.manifest.name) : nu(v),
          k = ye(b.manifest, {
            name: v
          }),
          I = b.manifest.description ?? "",
          x = rd({
            pluginLogo: b.manifest.logo,
            owner: w,
            repo: v,
            ref: f || g
          }),
          E = {
            marketplaceName: S,
            marketplaceDescription: I,
            defaultBranch: g,
            repositoryUrl: y,
            commitSha: f,
            plugins: [{
              name: S,
              displayName: k || S,
              description: I,
              gitPath: "",
              logoUrl: x,
              variables: b.manifest.variables,
              skills: b.skills,
              subagents: b.subagents,
              hooks: b.hooks,
              rules: b.rules,
              mcpServers: b.mcpServers,
              commands: b.commands
            }]
          };
        return r && r({
          gitUrl: e.gitUrl,
          gitRef: e.gitRef,
          result: E
        }).catch(e => {
          t.log("warn", "parseGitHubRepoForPluginsLocally: onParsedMarketplace callback failed", {
            error: e instanceof Error ? e.message : String(e)
          });
        }), E;
      }
      async function ud(e) {
        const t = e.pluginMetricsLogger ?? s,
          r = (0, E.resolve)(e.localPath),
          n = await ja(r);
        if (null === n) throw new Error(`No marketplace manifest found in ${r} (expected .cursor-plugin/marketplace.json or .claude-plugin/marketplace.json)`);
        const {
            commitSha: o,
            defaultBranch: i
          } = await async function (e) {
            let t = "",
              r = "HEAD";
            try {
              const {
                stdout: r
              } = await Li(["rev-parse", "HEAD"], {
                cwd: e
              });
              t = r.trim();
            } catch {}
            try {
              const {
                  stdout: t
                } = await Li(["rev-parse", "--abbrev-ref", "HEAD"], {
                  cwd: e
                }),
                n = t.trim();
              n && "HEAD" !== n && (r = n);
            } catch {}
            return {
              commitSha: t,
              defaultBranch: r
            };
          }(r),
          a = (0, mc.pathToFileURL)(r).toString(),
          c = Ga(n),
          l = c.filter(e => "local" === e.sourceType),
          u = await cd({
            rootDir: r,
            manifest: n,
            localPlugins: l,
            logger: t
          }),
          d = c.filter(e => "local" !== e.sourceType),
          p = new Set(u.map(e => e.name));
        for (const e of d) p.has(e.name) || (p.add(e.name), u.push(id({
          name: e.name,
          displayName: e.displayName ?? e.name,
          description: e.description ?? "",
          parseError: 'External-source plugins are not supported by local indexing yet. Host the plugin inside the marketplace folder (source: "./...").'
        })));
        return ad(u, n.skippedPluginEntries), {
          marketplaceName: n.name,
          marketplaceDescription: n.metadata?.description ?? n.description ?? "",
          defaultBranch: i,
          repositoryUrl: a,
          commitSha: o,
          plugins: u
        };
      }
      var dd = r(47859);
      const pd = ["origin.cursor.com"];
      function md(e, t = []) {
        const r = t.filter(e => "" !== e.trim()),
          n = 0 === r.length ? pd : [...new Set([...pd, ...r])],
          s = (0, dd.a)(n, e);
        if (void 0 !== s) return Object.fromEntries(Object.entries(s).map(([e, t]) => [e, [t, "x-prefer-origin-reads: true"]]));
      }
      async function hd(e) {
        const t = (0, E.join)(await (0, ve.mkdtemp)((0, E.join)((0, Oi.tmpdir)(), "cursor-plugin-artifact-")), "plugin.tgz");
        try {
          const r = await (0, ve.readdir)(e);
          return await wo({
            cwd: e,
            file: t,
            gzip: !0,
            portable: !0,
            filter: (e, t) => !t.isSymbolicLink?.()
          }, r), await (0, ve.readFile)(t);
        } finally {
          await (0, ve.rm)((0, E.dirname)(t), {
            recursive: !0,
            force: !0
          }).catch(() => {});
        }
      }
      function fd(e) {
        return yd(e, e => e.skills);
      }
      function gd(e) {
        return yd(e, e => e.rules);
      }
      function yd(e, t) {
        const r = [];
        for (const n of e) {
          const e = d(n.identifier),
            s = `plugin:${e}`,
            o = p(n.identifier),
            i = m(n.identifier),
            a = h(n.identifier),
            c = f(n.identifier);
          for (const l of t(n)) {
            const t = (0, E.join)(n.installPath, l.path),
              {
                type: u,
                globs: d,
                description: p
              } = wd(l);
            r.push({
              fullPath: t,
              content: l.content,
              type: u,
              globs: d,
              description: p,
              pluginIdentifier: e,
              gitRemoteOrigin: s,
              plugin: o,
              marketplace: i,
              pluginId: a,
              marketplaceId: c,
              environments: l.environments,
              disabledEnvironments: l.disabledEnvironments
            });
          }
        }
        return r;
      }
      function wd(e) {
        return e.alwaysApply ? {
          type: "global"
        } : e.globs && e.globs.length > 0 ? {
          type: "fileGlobbed",
          globs: e.globs
        } : e.description ? {
          type: "agentFetched",
          description: e.description
        } : {
          type: "manuallyAttached"
        };
      }
      function vd(e, t = {
        stripModel: !0,
        stripTools: !0
      }) {
        const r = [];
        for (const n of e) {
          const e = p(n.identifier),
            s = m(n.identifier),
            o = h(n.identifier),
            i = f(n.identifier);
          for (const a of n.agents) {
            const c = Yu(a, t),
              l = (0, E.join)(n.installPath, c.path);
            r.push({
              name: c.name,
              description: c.description ?? "",
              prompt: c.prompt,
              fullPath: l,
              permissionMode: "readonly" === c.permissionMode ? "readonly" : "default",
              plugin: e,
              marketplace: s,
              pluginId: o,
              marketplaceId: i
            });
          }
        }
        return r;
      }
      const _d = n.Ik({
          path: n.Yj(),
          name: n.Yj().optional(),
          description: n.Yj().optional(),
          globs: n.YO(n.Yj()).optional(),
          alwaysApply: n.zM().optional(),
          content: n.Yj(),
          environments: n.YO(n.Yj()).optional(),
          disabledEnvironments: n.YO(n.Yj()).optional()
        }),
        bd = _d.extend({
          name: n.Yj()
        }),
        Sd = n.Ik({
          path: n.Yj(),
          name: n.Yj(),
          description: n.Yj().optional(),
          tools: n.YO(n.Yj()).optional(),
          model: n.Yj().optional(),
          prompt: n.Yj(),
          permissionMode: n.k5(["default", "readonly"]).optional()
        }),
        kd = n.Ik({
          path: n.Yj(),
          name: n.Yj(),
          description: n.Yj().optional(),
          argumentHint: n.Yj().optional(),
          content: n.Yj()
        }),
        Id = n.Ie(e => "object" == typeof e && null !== e && "object" == typeof e.hooks && null !== e.hooks),
        xd = n.Ik({
          config: Id,
          sourcePath: n.Yj().optional()
        }),
        Ed = n.Ie(e => "object" == typeof e && null !== e);
      n.Ik({
        schemaVersion: n.ai().int(),
        displayName: n.Yj().optional(),
        description: n.Yj().optional(),
        authorName: n.Yj().optional(),
        skills: n.YO(_d),
        rules: n.YO(bd),
        agents: n.YO(Sd),
        commands: n.YO(kd),
        mcpConfig: i.extend({
          mcpServerSourcePaths: n.g1(n.Yj(), n.Yj()).optional()
        }).optional(),
        hooks: xd.optional(),
        hooksError: n.Yj().optional(),
        capabilities: n.YO(n.Yj()),
        variablesSchema: Ed.optional()
      });
      Error;
      function Cd(e) {
        const t = e.trim();
        if (!t) return !1;
        if (t.startsWith("git@")) {
          return /^git@[a-zA-Z0-9.-]+:[a-zA-Z0-9._~\-/]+(?:\.git)?$/.test(t);
        }
        try {
          const e = new URL(t);
          return "https:" === e.protocol && "" === e.username && "" === e.password && "" === e.search && "" === e.hash;
        } catch {
          return !1;
        }
      }
      class Td extends Error {
        constructor(e) {
          super(e), this.name = "SettingsParseError";
        }
      }
      const Pd = ".cursor",
        Ad = {
          formattingOptions: {
            tabSize: 2,
            insertSpaces: !0,
            eol: "\n",
            insertFinalNewline: !0
          }
        };
      function Jd(e) {
        return (0, E.join)(e, Pd, "settings.json");
      }
      function Rd(e) {
        return 65279 === e.charCodeAt(0) ? e.slice(1) : e;
      }
      async function Bd(e) {
        try {
          return Rd(await (0, ve.readFile)(Jd(e), "utf-8"));
        } catch (e) {
          if (function (e) {
            return e instanceof Error && "code" in e;
          }(e) && ("ENOENT" === e.code || "ENOTDIR" === e.code)) return;
          throw e;
        }
      }
      function Md(e) {
        const t = Rd(e);
        if (0 === t.trim().length) return {};
        const r = [],
          n = (0, _e.qg)(t, r, {
            allowTrailingComma: !0
          });
        if (r.length > 0) {
          const e = r.slice(0, 3).map(e => `${(0, _e._n)(e.error)} at offset ${e.offset}`).join("; ");
          throw new Td(`.cursor/settings.json contains syntax errors: ${e}`);
        }
        if ("object" != typeof n || null === n || Array.isArray(n)) return {};
        const s = n;
        return void 0 === s.plugins || "object" == typeof s.plugins && null !== s.plugins && !Array.isArray(s.plugins) ? s : {};
      }
      async function qd(e) {
        const t = await Bd(e);
        return void 0 === t ? {} : Md(t);
      }
      async function Od(e, t) {
        const r = (0, E.join)(e, Pd);
        await (0, ve.mkdir)(r, {
          recursive: !0
        });
        const n = t.endsWith("\n") ? t : `${t}\n`;
        await (0, ve.writeFile)(Jd(e), n, "utf-8");
      }
      async function Dd(e, t) {
        const r = await Bd(e),
          n = r ?? "{}";
        void 0 !== r && Md(r);
        const s = (0, _e.JP)(n, ["plugins", t], {
            enabled: !0
          }, Ad),
          o = (0, _e.ct)(n, s);
        await Od(e, o);
      }
      async function Nd(e, t, r) {
        if (!Cd(r.gitUrl)) throw new Error(`Invalid project plugin git URL. Only https:// and git@ URLs are allowed: ${JSON.stringify(r.gitUrl)}`);
        const n = await Bd(e),
          s = n ?? "{}";
        void 0 !== n && Md(n);
        const o = {
            enabled: !0,
            gitUrl: r.gitUrl,
            gitRef: r.gitRef
          },
          i = (0, _e.JP)(s, ["plugins", t], o, Ad),
          a = (0, _e.ct)(s, i);
        await Od(e, a);
      }
      async function Ud(e, t) {
        const r = await Bd(e);
        if (void 0 === r) return;
        const n = Md(r);
        if (!n.plugins || !(t in n.plugins)) return;
        let s = (0, _e.JP)(r, ["plugins", t], void 0, Ad),
          o = (0, _e.ct)(r, s);
        const i = Md(o);
        if (i.plugins && 0 === Object.keys(i.plugins).length) {
          s = (0, _e.JP)(o, ["plugins"], void 0, Ad), o = (0, _e.ct)(o, s);
          const e = Md(o);
          0 === Object.keys(e).length && /^\{\n\}\n?$/.test(o) && (o = "{}");
        }
        await Od(e, o);
      }
      async function Fd(e) {
        const t = await Bd(e);
        return void 0 === t ? [] : function (e) {
          const t = Md(e);
          if (!t.plugins) return [];
          return Object.entries(t.plugins).filter(([, e]) => !0 === e.enabled).filter(([, e]) => !e.gitUrl || Cd(e.gitUrl)).map(([e, t]) => ({
            key: e,
            entry: t
          }));
        }(t);
      }
      async function $d(e) {
        const t = await (0, Ta.PH)(jd(e), async e => ({
            workspacePath: e,
            entries: await Fd(e)
          }), {
            max: 8
          }),
          r = new Set(),
          n = [];
        for (const {
          workspacePath: e,
          entries: s
        } of t) for (const {
          key: t,
          entry: o
        } of s) r.has(t) || (r.add(t), n.push({
          key: t,
          entry: o,
          workspacePath: e
        }));
        return n;
      }
      async function Ld(e, t) {
        const r = [];
        for (const n of jd(e)) {
          const e = await qd(n);
          void 0 !== e.plugins?.[t] && (await Ud(n, t), r.push(n));
        }
        return r;
      }
      function jd(e) {
        const t = new Set(),
          r = [];
        for (const n of e) {
          if (!n) continue;
          const e = (0, E.resolve)(n);
          t.has(e) || (t.add(e), r.push(n));
        }
        return r;
      }
      function Gd(e) {
        const t = e.indexOf("/");
        return -1 === t ? {
          name: e
        } : {
          name: e.slice(t + 1),
          marketplaceName: e.slice(0, t)
        };
      }
      async function zd(e) {
        const {
          skillDirs: t,
          pluginSkillsRoot: r,
          skillsRoot: n
        } = e;
        if (0 === t.length) throw new Error("At least one skill directory is required");
        const s = t.map(e => {
            const t = (0, E.relative)((0, E.resolve)(r), (0, E.resolve)(e));
            if ("" === t || (0, E.isAbsolute)(t) || ".." === t.split(E.sep)[0]) throw new Error(`Skill folder "${e}" is not inside the plugin's skills directory`);
            return {
              skillDir: e,
              target: (0, E.join)(n, t)
            };
          }),
          o = s.map(({
            target: e
          }) => e).filter((e, t, r) => r.indexOf(e) !== t);
        if (o.length > 0) throw new Error(`Multiple skill folders would restore to the same path: ${o.join(", ")}`);
        for (const {
          skillDir: e,
          target: t
        } of s) {
          if (!(await Hd(e))) throw new Error(`Skill folder "${e}" is not a directory`);
          if (await Wd(t)) throw new Error(`Cannot restore skill to "${t}": that path already exists`);
        }
        await (0, ve.mkdir)(n, {
          recursive: !0
        });
        for (const {
          skillDir: e,
          target: t
        } of s) await (0, ve.mkdir)((0, E.dirname)(t), {
          recursive: !0
        }), await (0, ve.cp)(e, t, {
          recursive: !0,
          force: !1,
          errorOnExist: !0
        });
        return s.map(({
          target: e
        }) => e);
      }
      async function Hd(e) {
        try {
          return (await (0, ve.stat)(e)).isDirectory();
        } catch {
          return !1;
        }
      }
      async function Wd(e) {
        try {
          return await (0, ve.lstat)(e), !0;
        } catch {
          return !1;
        }
      }
      async function Kd(e) {
        const {
          skills: t,
          targetDir: r,
          pluginName: n
        } = e;
        if (0 === t.length) throw new Error("At least one skill directory is required");
        const s = ee(n);
        if ("" === s) throw new Error(`Plugin name "${n}" has no usable characters`);
        const o = t.map(({
            dir: e,
            relativePath: t
          }) => {
            const r = function (e) {
              if ((0, E.isAbsolute)(e)) throw new Error(`Skill path "${e}" must be relative to the skills root`);
              const t = e.split(/[/\\]/).filter(e => e.length > 0);
              if (0 === t.length || t.some(e => "." === e || ".." === e)) throw new Error(`Skill path "${e}" resolves to an unsafe path`);
              return t;
            }(t);
            return {
              dir: e,
              segments: r,
              manifestPath: `skills/${r.join("/")}`
            };
          }),
          i = o.map(({
            manifestPath: e
          }) => e).filter((e, t, r) => r.indexOf(e) !== t);
        if (i.length > 0) throw new Error(`Multiple skill folders would pack to the same path: ${i.join(", ")}`);
        const a = (0, E.join)(r, s),
          c = (0, E.join)(a, "skills");
        await (0, ve.mkdir)(c, {
          recursive: !0
        });
        for (const {
          dir: e,
          segments: t
        } of o) {
          const r = (0, E.join)(c, ...t);
          await (0, ve.mkdir)((0, E.dirname)(r), {
            recursive: !0
          }), await (0, ve.cp)(e, r, {
            recursive: !0,
            dereference: !0
          });
        }
        const l = {
          name: s,
          displayName: e.displayName ?? n,
          skills: o.map(({
            manifestPath: e
          }) => e)
        };
        return await (0, ve.writeFile)((0, E.join)(a, "plugin.json"), JSON.stringify(l, null, 2), "utf-8"), a;
      }