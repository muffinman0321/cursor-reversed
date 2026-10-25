const Ci = ".cache-complete";
      function Ti(e) {
        return e.replace(/[^a-zA-Z0-9_-]/g, "_");
      }
      function Pi(e) {
        return e.replace(/[^a-zA-Z0-9_-]/g, "_");
      }
      function Ai(e) {
        return (0, Ue.Nz)(e);
      }
      function Ji(e, t) {
        return function (e, t, r, n) {
          const s = [e, t, r];
          return void 0 !== n && s.push(n), (0, E.join)(...s);
        }(e, Ti(t.marketplaceSlug), Pi(t.pluginId), void 0 !== t.version ? Ai(t.version) : void 0);
      }
      class Ri {
        constructor(e, t) {
          const r = e ?? process.env.HOME ?? "";
          this.cacheRoot = t?.cacheRoot ?? (0, E.join)(r, ".cursor", "plugins/cache");
        }
        getCacheDir(e) {
          return Ji(this.cacheRoot, e);
        }
        async isCached(e) {
          const t = this.getCacheDir(e);
          try {
            const e = (0, E.join)(t, Ci);
            return (await (0, ve.stat)(e)).isFile();
          } catch {
            return !1;
          }
        }
        async extractToCache(e) {
          const t = this.getCacheDir(e);
          await (0, ve.mkdir)(t, {
            recursive: !0
          });
          const r = Oe.Readable.from(e.tarball);
          return await (0, De.pipeline)(r, (0, Ne.createGunzip)(), bi({
            cwd: t,
            strip: 1
          })), await this.markCacheComplete(e), t;
        }
        async listCachedVersions(e) {
          const t = Ti(e.marketplaceSlug),
            r = Pi(e.pluginId),
            n = (0, E.join)(this.cacheRoot, t, r);
          try {
            return (await (0, ve.readdir)(n, {
              withFileTypes: !0
            })).filter(e => e.isDirectory()).map(e => e.name);
          } catch {
            return [];
          }
        }
        async removeVersion(e) {
          const t = this.getCacheDir(e);
          try {
            await (0, ve.rm)(t, {
              recursive: !0,
              force: !0
            });
          } catch {}
        }
        async removeAllVersions(e) {
          const t = Ji(this.cacheRoot, e);
          await (0, ve.rm)(t, {
            recursive: !0,
            force: !0
          });
        }
        async pruneOldVersions(e) {
          const t = await this.listCachedVersions({
              marketplaceSlug: e.marketplaceSlug,
              pluginId: e.pluginId
            }),
            r = new Set(e.keepVersions.map(e => Ai(e)));
          for (const n of t) r.has(n) || (await this.removeVersion({
            marketplaceSlug: e.marketplaceSlug,
            pluginId: e.pluginId,
            version: n
          }));
        }
        async markCacheComplete(e) {
          const t = this.getCacheDir(e);
          await (0, ve.writeFile)((0, E.join)(t, Ci), "");
        }
      }
      const Bi = /^https?:\/\/(?:www\.)?github\.com\/([^/]+)\/([^/]+?)(?:\/tree\/(.+?)(?=(?:\/?\.git)?\/?$))?(?:\/?\.git)?\/?$/i;
      function Mi(e) {
        const t = e.trim().match(Bi);
        if (!t) return null;
        const [, r, n, s] = t;
        return {
          owner: r,
          repo: n.replace(/\.git$/i, ""),
          branch: s ?? "main"
        };
      }
      class qi {
        constructor(e) {
          const t = e ?? process.env.HOME ?? "";
          this.filePath = (0, E.join)(t, ".cursor", "plugins", "github-plugins.json");
        }
        async ensureDir() {
          const {
            mkdir: e
          } = await Promise.resolve().then(r.t.bind(r, 51455, 19));
          await e((0, E.dirname)(this.filePath), {
            recursive: !0
          });
        }
        async readFile() {
          try {
            const e = await (0, ve.readFile)(this.filePath, "utf-8"),
              t = JSON.parse(e);
            return Array.isArray(t.plugins) ? {
              plugins: t.plugins
            } : {
              plugins: []
            };
          } catch {
            return {
              plugins: []
            };
          }
        }
        async writeFile(e) {
          await this.ensureDir(), await (0, ve.writeFile)(this.filePath, JSON.stringify({
            version: 1,
            ...e
          }, null, 2), "utf-8");
        }
        async addPlugin(e) {
          const t = Mi(e);
          if (!t) throw new Error(`Invalid GitHub URL: "${e}". Expected format: https://github.com/owner/repo or .../owner/repo/tree/branch`);
          const r = `${t.owner}-${t.repo}`,
            n = t.repo,
            s = await this.readFile();
          if (s.plugins.some(e => e.id === r)) throw new Error(`Plugin "${r}" is already added.`);
          return s.plugins.push({
            id: r,
            url: `https://github.com/${t.owner}/${t.repo}`,
            branch: t.branch,
            owner: t.owner,
            repo: t.repo
          }), await this.writeFile(s), {
            id: r,
            name: n
          };
        }
        async removePlugin(e) {
          const t = await this.readFile(),
            r = t.plugins.length;
          t.plugins = t.plugins.filter(t => t.id !== e), t.plugins.length !== r && (await this.writeFile(t));
        }
        async listPlugins() {
          return (await this.readFile()).plugins.map(e => {
            const t = Mi(e.url);
            return {
              ...e,
              owner: e.owner ?? t?.owner ?? "unknown",
              repo: e.repo ?? t?.repo ?? "unknown"
            };
          });
        }
      }
      var Oi = r(48161);
      var Di = r(57975);
      function Ni(e, t) {
        const r = e.releaseTag ?? t;
        if (e.releaseRepo && e.releaseAsset && r) return {
          kind: "release",
          releaseRepo: e.releaseRepo,
          releaseAsset: e.releaseAsset,
          releaseTag: r
        };
      }
      var Ui = r(66058);
      function Fi() {
        const e = ["-c", "credential.interactive=false", "-c", "core.fsmonitor=false"];
        return "win32" === process.platform && e.push("-c", "core.longpaths=true"), e;
      }
      function $i(e) {
        return "function" == typeof e ? e() : e;
      }
      async function Li(e, t) {
        const r = function (e) {
          const t = {
            ...process.env,
            GIT_TERMINAL_PROMPT: "0",
            GIT_ASKPASS: void 0,
            VSCODE_GIT_ASKPASS_NODE: void 0,
            VSCODE_GIT_ASKPASS_MAIN: void 0,
            VSCODE_GIT_ASKPASS_EXTRA_ARGS: void 0,
            GCM_INTERACTIVE: "Never"
          };
          if (t.GIT_CONFIG_NOSYSTEM = void 0, !0 === e?.sshBatchMode) {
            const e = process.env.GIT_SSH_COMMAND?.trim() || "ssh";
            t.GIT_SSH_COMMAND = `${e} -oBatchMode=yes`;
          }
          if (void 0 !== e?.extraGitConfig) {
            const r = Object.entries(e.extraGitConfig).flatMap(([e, t]) => Array.isArray(t) ? t.map(t => [e, t]) : [[e, t]]);
            t.GIT_CONFIG_COUNT = String(r.length);
            for (const [e, [n, s]] of r.entries()) t[`GIT_CONFIG_KEY_${e}`] = n, t[`GIT_CONFIG_VALUE_${e}`] = s;
          }
          return {
            cwd: e?.cwd,
            env: t
          };
        }({
          cwd: t?.cwd,
          sshBatchMode: t?.sshBatchMode,
          extraGitConfig: t?.extraGitConfig
        });
        return (0, Ui.uM)("git", [...Fi(), ...e], {
          ...r,
          ...(void 0 !== t?.timeoutMs && {
            timeout: t.timeoutMs,
            killSignal: "SIGTERM"
          })
        });
      }
      const ji = /^[0-9a-f]{7,40}$/i,
        Gi = /^[0-9a-f]{40}$/i;
      function zi(e) {
        for (const t of e.split(/\r?\n/)) {
          const [e, r] = t.split("\t");
          if (!e?.startsWith("ref: ") || "HEAD" !== r) continue;
          const n = e.slice(5).trim();
          return n.startsWith("refs/heads/") ? n.slice(11) : n;
        }
      }
      function Hi(e) {
        if (void 0 === e || "" === e) return;
        const t = e.split(/\r?\n/).map(e => {
          const [t, r] = e.split("\t");
          if (t && r && /^[0-9a-f]{40}$/i.test(t)) return {
            sha: t,
            refName: r
          };
        }).filter(e => void 0 !== e);
        return 0 !== t.length ? t.find(e => e.refName.endsWith("^{}"))?.sha ?? t[0].sha : void 0;
      }
      async function Wi(e, t, r) {
        const n = t.trim();
        if (Gi.test(n)) return {
          fullSha: n.toLowerCase()
        };
        if (ji.test(n)) {
          try {
            const t = await async function (e, t, r) {
              const {
                stdout: n
              } = await Li(["ls-remote", e, `refs/heads/${t}`, `refs/tags/${t}`, `refs/tags/${t}^{}`], {
                sshBatchMode: r?.sshBatchMode,
                extraGitConfig: r?.extraGitConfig,
                timeoutMs: r?.timeoutMs
              });
              return Hi(n)?.toLowerCase();
            }(e, n, r);
            if (t) return {
              fullSha: t
            };
          } catch {}
          return {
            fullSha: n.toLowerCase()
          };
        }
        let s;
        try {
          if ("HEAD" === n.toUpperCase()) {
            const t = await Li(["ls-remote", "--symref", e, "HEAD"], {
                sshBatchMode: r?.sshBatchMode,
                extraGitConfig: r?.extraGitConfig,
                timeoutMs: r?.timeoutMs
              }),
              n = Hi(t.stdout);
            if (!n) throw new Error(`git ls-remote did not return a resolvable commit for HEAD (${e})`);
            return {
              fullSha: n.toLowerCase(),
              headSymrefStdout: t.stdout
            };
          }
          s = (await Li(["ls-remote", e, n], {
            sshBatchMode: r?.sshBatchMode,
            extraGitConfig: r?.extraGitConfig,
            timeoutMs: r?.timeoutMs
          })).stdout;
        } catch (t) {
          const r = t instanceof Error ? t.message : String(t),
            s = new Error(`Failed to resolve git ref "${n}" for ${e}: ${r}`);
          throw s.cause = t, s;
        }
        const o = Hi(s);
        if (!o) throw new Error(`git ls-remote did not return a resolvable commit for ref "${n}" (${e})`);
        return {
          fullSha: o.toLowerCase()
        };
      }
      const Ki = D.map(e => e.split("/")[0]);
      const Vi = 2,
        Yi = 28;
      let Zi;
      function Qi() {
        return process.env.CURSOR_DISABLE_SPARSE_PLUGIN_CLONES ? Promise.resolve(!1) : (Zi ??= (async () => {
          try {
            const {
                stdout: e
              } = await Li(["--version"]),
              t = function (e) {
                const t = /git version (\d+)\.(\d+)/.exec(e);
                return t ? {
                  major: Number(t[1]),
                  minor: Number(t[2])
                } : null;
              }(e);
            return null !== t && (t.major > Vi || t.major === Vi && t.minor >= Yi);
          } catch {
            return !1;
          }
        })(), Zi);
      }
      function Xi(e) {
        let t = e.trim().replaceAll("\\", "/");
        for (; t.startsWith("./");) t = t.slice(2);
        if (t = t.replace(/\/+$/, ""), "" === t || "." === t) return null;
        if (t.startsWith("/") || /^[a-zA-Z]:/.test(t)) return null;
        return t.split("/").some(e => "" === e || "." === e || ".." === e) ? null : t;
      }
      function ea(e) {
        const t = [];
        for (const r of e) {
          const e = Xi(r);
          if (null === e) return "all";
          t.push(e);
        }
        return t;
      }
      async function ta(e, t) {
        const r = "all" === e ? "all" : ea(e),
          n = t && "all" !== r && (await Qi());
        return {
          materialize: r,
          sparse: n,
          sparseDirs: n ? (s = r, [...new Set([...Ki, ...s])]) : []
        };
        var s;
      }
      function ra(e) {
        return e.toLowerCase().includes("filtering not recognized by server");
      }
      async function na(e, t, r) {
        await Li(["sparse-checkout", "set", "--cone", "--", ...t], {
          ...r,
          cwd: e
        });
      }
      async function sa(e) {
        try {
          await (0, ve.access)((0, E.join)(e, ".git", "info", "sparse-checkout"));
        } catch {
          return !1;
        }
        try {
          const {
            stdout: t
          } = await Li(["config", "--bool", "--get", "core.sparseCheckout"], {
            cwd: e
          });
          return "true" === t.trim();
        } catch {
          return !1;
        }
      }
      async function oa(e, t, r) {
        if ("all" !== t && 0 === t.length) return;
        if (!(await sa(e))) return;
        const n = {
          ...r,
          cwd: e,
          sshBatchMode: !0
        };
        if ("all" === t) return void (await Li(["sparse-checkout", "disable"], n));
        const s = ea(t);
        "all" !== s ? await Li(["sparse-checkout", "add", "--", ...s], n) : await Li(["sparse-checkout", "disable"], n);
      }
      const ia = /\.git$/i,
        aa = new Set(["account", "dashboard"]);
      function ca(e) {
        return e.replace(ia, "");
      }
      function la(e) {
        let t;
        try {
          t = decodeURIComponent(e);
        } catch {
          return;
        }
        return t.length > 0 && !t.includes("/") ? t : void 0;
      }
      function ua(e) {
        const t = e.toLowerCase();
        return "github.com" === t || t.endsWith(".github.com");
      }
      function da(e) {
        return e.toLowerCase().split(".").includes("gitlab");
      }
      function pa(e) {
        const t = e.toLowerCase();
        return "bitbucket.org" === t || "www.bitbucket.org" === t;
      }
      var ma = r(15071);
      function ha(e) {
        const t = e.toLowerCase();
        return da(e) ? "GitLab" : t.includes("bitbucket") ? "Bitbucket" : t.includes("gitea") || t.includes("codeberg") ? "Gitea/Codeberg" : t.includes("azure") && t.includes("dev") ? "Azure DevOps" : null;
      }
      function fa(e) {
        return ua(e) ? "github" : da(e) ? "gitlab" : pa(e) ? "bitbucket" : function (e) {
          const t = e.toLowerCase();
          return "dev.azure.com" === t || "www.dev.azure.com" === t;
        }(e) ? "azure_devops" : "generic";
      }
      function ga(e) {
        let t;
        try {
          const r = e.startsWith("git@") ? `ssh://${e.replace(":", "/")}` : e;
          t = new URL(r.includes("://") ? r : `https://${r}`);
        } catch {
          return null;
        }
        const r = t.hostname;
        let n = t.pathname.split("/").filter(Boolean);
        (0, ma.ve)(r) && "git" === n[0]?.toLowerCase() && (n = n.slice(1)), n.length >= 3 && "scm" === n[0].toLowerCase() && (n = n.slice(1));
        const s = function (e) {
          const t = e[0],
            r = e[1];
          if (!t || !r) return;
          const n = ca(r);
          return n ? {
            owner: t,
            repo: n,
            hasSubpath: e.length > 2
          } : void 0;
        }(n);
        return void 0 === s ? null : {
          provider: fa(r),
          owner: s.owner,
          repo: s.repo,
          host: r
        };
      }
      function ya(e) {
        const t = va(e);
        if (null === t) return !1;
        const r = t.pathname.split("/").filter(Boolean);
        return r.length >= 3 && "scm" === r[0].toLowerCase();
      }
      function wa(e) {
        const t = e.trim();
        if ("" === t) return {
          error: "URL cannot be empty"
        };
        const r = ga(t);
        if (null === r) return {
          error: "Invalid URL format. Expected: github.com/owner/repo or https://github.example.com/owner/repo"
        };
        const n = ha(r.host);
        if (null !== n) return {
          error: `Only GitHub URLs are currently supported. ${n} is not supported yet.`
        };
        const s = xa(r.host.replace(/^www\./i, ""));
        return {
          url: `https://${s}/${ya(t) ? "scm/" : ""}${r.owner}/${r.repo}`,
          owner: r.owner,
          repo: r.repo,
          host: s
        };
      }
      function va(e) {
        try {
          const t = e.startsWith("git@") ? `ssh://${e.replace(":", "/")}` : e;
          return new URL(t.includes("://") ? t : `https://${t}`);
        } catch {
          return null;
        }
      }
      function _a(e) {
        const t = va(e.trim());
        if (null !== t && pa(t.hostname)) return function (e) {
          const t = e[0],
            r = e[1];
          if (void 0 === t || void 0 === r) return;
          const n = la(t),
            s = la(r);
          if (void 0 === n || void 0 === s || aa.has(n.toLowerCase())) return;
          const o = ca(s);
          return o ? {
            workspace: encodeURIComponent(n),
            repo: encodeURIComponent(o),
            hasSubpath: e.length > 2
          } : void 0;
        }(function (e) {
          const t = e.pathname.split("/");
          return "" === t[0] && t.shift(), "" === t[t.length - 1] && t.pop(), t;
        }(t));
      }
      function ba(e) {
        const t = e.trim();
        if ("" === t) return {
          error: "URL cannot be empty"
        };
        const r = ga(t);
        if (null === r) return {
          error: "Invalid URL format. Expected: github.com/owner/repo or gitlab.com/namespace/repo"
        };
        if (da(r.host)) {
          const e = va(t),
            r = null === e ? void 0 : function (e) {
              const t = e.indexOf("-"),
                r = -1 !== t,
                n = r ? e.slice(0, t) : [...e];
              if (n.length < 2 || n.some(e => 0 === e.length)) return;
              const s = ca(n[n.length - 1]);
              return s ? (n[n.length - 1] = s, {
                repositorySegments: n,
                hasSpecialRouteSeparator: r
              }) : void 0;
            }(e.pathname.split("/").filter(Boolean));
          if (null === e || void 0 === r) return {
            error: "Invalid GitLab repository URL format. Expected: https://gitlab.com/namespace/repo"
          };
          const n = e.host.replace(/^www\./i, "");
          return {
            url: `https://${n}/${r.repositorySegments.join("/")}`,
            owner: r.repositorySegments[0],
            repo: r.repositorySegments[r.repositorySegments.length - 1],
            host: n,
            provider: "gitlab"
          };
        }
        if ("bitbucket" === r.provider) {
          const e = _a(t);
          if (void 0 === e) return {
            error: "Invalid Bitbucket repository URL format. Expected: https://bitbucket.org/{workspace}/{repo}"
          };
          const n = r.host.replace(/^www\./i, "");
          return {
            url: `https://${n}/${e.workspace}/${e.repo}`,
            owner: e.workspace,
            repo: e.repo,
            host: n,
            provider: "bitbucket"
          };
        }
        if ("azure_devops" === r.provider) {
          const e = va(t),
            n = null === e ? void 0 : function (e) {
              const t = e.findIndex(e => "_git" === e.toLowerCase());
              if (t < 1 || t > 2) return;
              const r = e[0],
                n = e[t + 1];
              if (!r || !n) return;
              const s = ca(n);
              if (!s) return;
              const o = 2 === t ? e[1] : s;
              return o ? {
                organization: r,
                project: o,
                repo: s,
                hasSubpath: e.length > t + 2
              } : void 0;
            }(e.pathname.split("/").filter(Boolean));
          if (null === e || void 0 === n) return {
            error: "Invalid Azure DevOps repository URL format. Expected: https://dev.azure.com/{organization}/{project}/_git/{repo}"
          };
          const s = r.host.replace(/^www\./i, "");
          return {
            url: `https://${s}/${n.organization}/${n.project}/_git/${n.repo}`,
            owner: n.organization,
            repo: n.repo,
            host: s,
            provider: "azure_devops",
            project: n.project
          };
        }
        if (Sa(r)) {
          const e = xa(r.host.replace(/^www\./i, ""));
          return {
            url: `https://${e}/${ya(t) ? "scm/" : ""}${r.owner}/${r.repo}`,
            owner: r.owner,
            repo: r.repo,
            host: e,
            provider: "github"
          };
        }
        const n = ha(r.host);
        return {
          error: "Only GitHub, GitLab, Bitbucket, and Azure DevOps URLs are currently supported." + (null !== n ? ` ${n} is not supported yet.` : "")
        };
      }
      function Sa(e) {
        switch (e.provider) {
          case "github":
            return !0;
          case "generic":
            return !(0, ma.ve)(e.host) && null === ha(e.host);
          case "gitlab":
          case "bitbucket":
          case "azure_devops":
            return !1;
          default:
            e.provider;
            return !1;
        }
      }
      function ka(e) {
        const t = ba(e);
        if ("error" in t) return null;
        switch (t.provider) {
          case "github":
            return `git@${t.host}:${t.owner}/${t.repo}.git`;
          case "gitlab":
            return function (e) {
              let t;
              try {
                t = new URL(e.url).pathname.replace(/^\//, "").replace(/\.git$/i, "");
              } catch {
                return null;
              }
              if (0 === t.length) return null;
              const r = e.host.replace(/:\d+$/, "");
              return `git@${r}:${t}.git`;
            }(t);
          case "bitbucket":
          case "azure_devops":
            return null;
          default:
            t.provider;
            return null;
        }
      }
      function Ia(e) {
        return null != e && e.trim().toLowerCase().startsWith("file://");
      }
      function xa(e) {
        return ua(e) ? "github.com" : e;
      }
      function Ea(e) {
        return !e.operatingSystems || 0 === e.operatingSystems.length || e.operatingSystems.includes(function () {
          const e = (0, Oi.platform)();
          return "win32" === e ? "Windows" : "darwin" === e ? "Macintosh" : "Linux";
        }());
      }
      function Ca(e) {
        return /[\n\r:#[\]{}&*!|>'"%@`]/.test(e) || e.startsWith(" ") || e.endsWith(" ") ? `"${e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"` : e;
      }
      var Ta = r(65716);
      function Pa(e, t) {
        const r = (0, E.resolve)(e),
          n = (0, E.resolve)(e, t),
          s = (0, E.relative)(r, n);
        if (s.startsWith("..") || (0, E.isAbsolute)(s)) throw new Error(`Invalid subPath: path traversal not allowed (${JSON.stringify(t)})`);
        return n;
      }
      const Aa = new Set(["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"]);
      function Ja(e) {
        const t = (0, Ue.Nz)(e).replace(/[. ]+$/g, "");
        return "" === t || "." === t || ".." === t ? "_" : Aa.has(t.toLowerCase()) ? `_${t}` : t;
      }
      const Ra = 18e5,
        Ba = {
          recursive: !0,
          force: !0,
          maxRetries: 3
        },
        Ma = ["terminal prompts disabled", "could not read username", "host key verification failed", "could not read from remote repository", "permission denied", "repository not found", "user cancelled dialog", "spawn git enoent", "authentication failed", "unable to get password from user"],
        qa = ["enotempty: directory not empty, rename", "/_staging/"],
        Oa = ["upload-pack: not our ref", "server does not allow request for unadvertised object"];
      function Da(e) {
        const t = String(e).toLowerCase().replaceAll("\\", "/");
        return Ma.some(e => t.includes(e)) ? "user_git_access" : qa.every(e => t.includes(e)) ? "local_cache_race" : Oa.some(e => t.includes(e)) ? "stale_pinned_ref" : "infrastructure";
      }
      function Na(e) {
        return "object" == typeof e && null !== e && (!0 === e.killed || Na(e.cause));
      }
      function Ua(e) {
        return Na(e) ? "killed_by_budget" : Da(e);
      }
      function Fa(e) {
        const t = ba(e);
        if (!("error" in t) && "gitlab" === t.provider) {
          let r;
          try {
            r = new URL(t.url).pathname.replace(/^\//, "");
          } catch {
            throw new Error(`Invalid git URL: ${e}`);
          }
          const n = r.split("/").filter(Boolean).map(e => e.toLowerCase());
          if (n.length < 2) throw new Error(`Invalid git URL: ${e}`);
          return {
            host: t.host.toLowerCase(),
            pathSegments: n
          };
        }
        const r = ga(e);
        if (null === r) throw new Error(`Invalid git URL: ${e}`);
        return {
          host: xa(r.host.replace(/^www\./i, "")).toLowerCase(),
          pathSegments: [r.owner.toLowerCase(), r.repo.toLowerCase()]
        };
      }
      const $a = new Map();