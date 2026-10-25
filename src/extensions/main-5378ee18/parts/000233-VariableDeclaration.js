const Qie = [["safe.bareRepository", "explicit"]],
        eae = [["core.fsmonitor", "false"], ["core.hooksPath", Sn.devNull], ["core.attributesFile", Sn.devNull]];
      function tae(e, t) {
        const r = function (e) {
            const t = e.GIT_CONFIG_COUNT;
            if (void 0 === t || "" === t) return 0;
            const r = Number.parseInt(String(t), 10);
            return !Number.isFinite(r) || r < 0 ? 0 : r;
          }(e),
          n = {
            ...e
          },
          o = new Set();
        for (let e = 0; e < r; e++) {
          const r = n[`GIT_CONFIG_KEY_${e}`];
          for (const [s, i] of t) r === s && (n[`GIT_CONFIG_VALUE_${e}`] = i, o.add(s));
        }
        let s = r;
        for (const [e, r] of t) o.has(e) || (n[`GIT_CONFIG_KEY_${s}`] = e, n[`GIT_CONFIG_VALUE_${s}`] = r, s++);
        return s !== r && (n.GIT_CONFIG_COUNT = String(s)), n;
      }
      function rae(e) {
        const t = {
          ...process.env,
          ...e.spawnerEnv,
          LC_ALL: "en_US.UTF-8",
          LANG: "en_US.UTF-8",
          GIT_PAGER: "cat",
          ...e.optionsEnv
        };
        return void 0 !== e.command ? t.VSCODE_GIT_COMMAND = e.command : delete t.VSCODE_GIT_COMMAND, tae(t, function (e) {
          const t = "allow-hooks" === e ? eae.filter(([e]) => "core.hooksPath" !== e) : eae;
          return [...Qie, ...t];
        }(e.repoConfigExecution ?? "block"));
      }
      const nae = (0, U8.promisify)(p.execFile),
        oae = new Set(["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--super-prefix", "--config-env", "--attr-source"]),
        sae = new Set(["diff", "show", "blame", "log", "whatchanged"]);
      function iae(e) {
        for (let t = 0; t < e.length; t++) {
          const r = e[t];
          if (oae.has(r)) t++;else if (!r.startsWith("-")) return t;
        }
        return -1;
      }
      function aae(e) {
        const t = iae(e);
        return -1 === t ? void 0 : e[t];
      }
      function lae(e) {
        const t = iae(e);
        if (-1 === t || !sae.has(e[t])) return e.slice();
        const r = [...e.slice(0, t + 1), "--no-ext-diff", "--no-textconv"];
        for (let n = t + 1; n < e.length; n++) {
          const t = e[n];
          "--ext-diff" !== t && "--no-ext-diff" !== t && "--textconv" !== t && "--no-textconv" !== t && r.push(t);
        }
        return r;
      }
      function cae(e, t) {
        return rae({
          command: aae(e),
          optionsEnv: t
        });
      }
      function uae() {
        const e = ["-c", "credential.interactive=false", "-c", "core.fsmonitor=false"];
        return "win32" === process.platform && e.push("-c", "core.longpaths=true"), e;
      }
      function dae(e) {
        return "function" == typeof e ? e() : e;
      }
      async function pae(e, t) {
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
            for (const [e, [n, o]] of r.entries()) t[`GIT_CONFIG_KEY_${e}`] = n, t[`GIT_CONFIG_VALUE_${e}`] = o;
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
        return async function (e, t, r) {
          const {
              env: n,
              encoding: o = "utf8",
              ...s
            } = r ?? {},
            i = lae(t),
            a = await nae(e, i, {
              ...s,
              encoding: o,
              env: cae(i, n)
            });
          return {
            stdout: String(a.stdout),
            stderr: String(a.stderr)
          };
        }("git", [...uae(), ...e], {
          ...r,
          ...(void 0 !== t?.timeoutMs && {
            timeout: t.timeoutMs,
            killSignal: "SIGTERM"
          })
        });
      }
      const hae = Iee.map(e => e.split("/")[0]);
      const mae = 2,
        fae = 28;
      let gae;
      function yae() {
        return process.env.CURSOR_DISABLE_SPARSE_PLUGIN_CLONES ? Promise.resolve(!1) : (gae ??= (async () => {
          try {
            const {
                stdout: e
              } = await pae(["--version"]),
              t = function (e) {
                const t = /git version (\d+)\.(\d+)/.exec(e);
                return t ? {
                  major: Number(t[1]),
                  minor: Number(t[2])
                } : null;
              }(e);
            return null !== t && (t.major > mae || t.major === mae && t.minor >= fae);
          } catch {
            return !1;
          }
        })(), gae);
      }
      function vae(e) {
        let t = e.trim().replaceAll("\\", "/");
        for (; t.startsWith("./");) t = t.slice(2);
        if (t = t.replace(/\/+$/, ""), "" === t || "." === t) return null;
        if (t.startsWith("/") || /^[a-zA-Z]:/.test(t)) return null;
        return t.split("/").some(e => "" === e || "." === e || ".." === e) ? null : t;
      }
      function wae(e) {
        const t = [];
        for (const r of e) {
          const e = vae(r);
          if (null === e) return "all";
          t.push(e);
        }
        return t;
      }
      async function bae(e) {
        try {
          await (0, ZW.access)((0, xn.join)(e, ".git", "info", "sparse-checkout"));
        } catch {
          return !1;
        }
        try {
          const {
            stdout: t
          } = await pae(["config", "--bool", "--get", "core.sparseCheckout"], {
            cwd: e
          });
          return "true" === t.trim();
        } catch {
          return !1;
        }
      }
      async function _ae(e, t, r) {
        if ("all" !== t && 0 === t.length) return;
        if (!(await bae(e))) return;
        const n = {
          ...r,
          cwd: e,
          sshBatchMode: !0
        };
        if ("all" === t) return void (await pae(["sparse-checkout", "disable"], n));
        const o = wae(t);
        "all" !== o ? await pae(["sparse-checkout", "add", "--", ...o], n) : await pae(["sparse-checkout", "disable"], n);
      }
      const Sae = /^[0-9a-f]{7,40}$/i,
        xae = /^[0-9a-f]{40}$/i;
      function kae(e) {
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
      async function Tae(e, t, r) {
        const n = t.trim();
        if (xae.test(n)) return {
          fullSha: n.toLowerCase()
        };
        if (Sae.test(n)) {
          try {
            const t = await async function (e, t, r) {
              const {
                stdout: n
              } = await pae(["ls-remote", e, `refs/heads/${t}`, `refs/tags/${t}`, `refs/tags/${t}^{}`], {
                sshBatchMode: r?.sshBatchMode,
                extraGitConfig: r?.extraGitConfig,
                timeoutMs: r?.timeoutMs
              });
              return kae(n)?.toLowerCase();
            }(e, n, r);
            if (t) return {
              fullSha: t
            };
          } catch {}
          return {
            fullSha: n.toLowerCase()
          };
        }
        let o;
        try {
          if ("HEAD" === n.toUpperCase()) {
            const t = await pae(["ls-remote", "--symref", e, "HEAD"], {
                sshBatchMode: r?.sshBatchMode,
                extraGitConfig: r?.extraGitConfig,
                timeoutMs: r?.timeoutMs
              }),
              n = kae(t.stdout);
            if (!n) throw new Error(`git ls-remote did not return a resolvable commit for HEAD (${e})`);
            return {
              fullSha: n.toLowerCase(),
              headSymrefStdout: t.stdout
            };
          }
          o = (await pae(["ls-remote", e, n], {
            sshBatchMode: r?.sshBatchMode,
            extraGitConfig: r?.extraGitConfig,
            timeoutMs: r?.timeoutMs
          })).stdout;
        } catch (t) {
          const r = t instanceof Error ? t.message : String(t),
            o = new Error(`Failed to resolve git ref "${n}" for ${e}: ${r}`);
          throw o.cause = t, o;
        }
        const s = kae(o);
        if (!s) throw new Error(`git ls-remote did not return a resolvable commit for ref "${n}" (${e})`);
        return {
          fullSha: s.toLowerCase()
        };
      }
      const Eae = /\.git$/i,
        Cae = new Set(["account", "dashboard"]);
      function Iae(e) {
        return e.replace(Eae, "");
      }
      function Aae(e) {
        let t;
        try {
          t = decodeURIComponent(e);
        } catch {
          return;
        }
        return t.length > 0 && !t.includes("/") ? t : void 0;
      }
      function Pae(e) {
        const t = e.toLowerCase();
        return "github.com" === t || t.endsWith(".github.com");
      }
      function Mae(e) {
        return e.toLowerCase().split(".").includes("gitlab");
      }
      function Rae(e) {
        const t = e.toLowerCase();
        return "bitbucket.org" === t || "www.bitbucket.org" === t;
      }
      function Oae(e) {
        const t = e.toLowerCase();
        return Mae(e) ? "GitLab" : t.includes("bitbucket") ? "Bitbucket" : t.includes("gitea") || t.includes("codeberg") ? "Gitea/Codeberg" : t.includes("azure") && t.includes("dev") ? "Azure DevOps" : null;
      }
      function Dae(e) {
        return Pae(e) ? "github" : Mae(e) ? "gitlab" : Rae(e) ? "bitbucket" : function (e) {
          const t = e.toLowerCase();
          return "dev.azure.com" === t || "www.dev.azure.com" === t;
        }(e) ? "azure_devops" : "generic";
      }
      function Nae(e) {
        let t;
        try {
          const r = e.startsWith("git@") ? `ssh://${e.replace(":", "/")}` : e;
          t = new URL(r.includes("://") ? r : `https://${r}`);
        } catch {
          return null;
        }
        const r = t.hostname;
        let n = t.pathname.split("/").filter(Boolean);
        A7(r) && "git" === n[0]?.toLowerCase() && (n = n.slice(1)), n.length >= 3 && "scm" === n[0].toLowerCase() && (n = n.slice(1));
        const o = function (e) {
          const t = e[0],
            r = e[1];
          if (!t || !r) return;
          const n = Iae(r);
          return n ? {
            owner: t,
            repo: n,
            hasSubpath: e.length > 2
          } : void 0;
        }(n);
        return void 0 === o ? null : {
          provider: Dae(r),
          owner: o.owner,
          repo: o.repo,
          host: r
        };
      }
      function Fae(e) {
        const t = Lae(e);
        if (null === t) return !1;
        const r = t.pathname.split("/").filter(Boolean);
        return r.length >= 3 && "scm" === r[0].toLowerCase();
      }
      function Lae(e) {
        try {
          const t = e.startsWith("git@") ? `ssh://${e.replace(":", "/")}` : e;
          return new URL(t.includes("://") ? t : `https://${t}`);
        } catch {
          return null;
        }
      }
      function Uae(e) {
        const t = Lae(e.trim());
        if (null !== t && Rae(t.hostname)) return function (e) {
          const t = e[0],
            r = e[1];
          if (void 0 === t || void 0 === r) return;
          const n = Aae(t),
            o = Aae(r);
          if (void 0 === n || void 0 === o || Cae.has(n.toLowerCase())) return;
          const s = Iae(o);
          return s ? {
            workspace: encodeURIComponent(n),
            repo: encodeURIComponent(s),
            hasSubpath: e.length > 2
          } : void 0;
        }(function (e) {
          const t = e.pathname.split("/");
          return "" === t[0] && t.shift(), "" === t[t.length - 1] && t.pop(), t;
        }(t));
      }
      function Bae(e) {
        const t = e.trim();
        if ("" === t) return {
          error: "URL cannot be empty"
        };
        const r = Nae(t);
        if (null === r) return {
          error: "Invalid URL format. Expected: github.com/owner/repo or gitlab.com/namespace/repo"
        };
        if (Mae(r.host)) {
          const e = Lae(t),
            r = null === e ? void 0 : function (e) {
              const t = e.indexOf("-"),
                r = -1 !== t,
                n = r ? e.slice(0, t) : [...e];
              if (n.length < 2 || n.some(e => 0 === e.length)) return;
              const o = Iae(n[n.length - 1]);
              return o ? (n[n.length - 1] = o, {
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
          const e = Uae(t);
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
          const e = Lae(t),
            n = null === e ? void 0 : function (e) {
              const t = e.findIndex(e => "_git" === e.toLowerCase());
              if (t < 1 || t > 2) return;
              const r = e[0],
                n = e[t + 1];
              if (!r || !n) return;
              const o = Iae(n);
              if (!o) return;
              const s = 2 === t ? e[1] : o;
              return s ? {
                organization: r,
                project: s,
                repo: o,
                hasSubpath: e.length > t + 2
              } : void 0;
            }(e.pathname.split("/").filter(Boolean));
          if (null === e || void 0 === n) return {
            error: "Invalid Azure DevOps repository URL format. Expected: https://dev.azure.com/{organization}/{project}/_git/{repo}"
          };
          const o = r.host.replace(/^www\./i, "");
          return {
            url: `https://${o}/${n.organization}/${n.project}/_git/${n.repo}`,
            owner: n.organization,
            repo: n.repo,
            host: o,
            provider: "azure_devops",
            project: n.project
          };
        }
        if ($ae(r)) {
          const e = jae(r.host.replace(/^www\./i, ""));
          return {
            url: `https://${e}/${Fae(t) ? "scm/" : ""}${r.owner}/${r.repo}`,
            owner: r.owner,
            repo: r.repo,
            host: e,
            provider: "github"
          };
        }
        const n = Oae(r.host);
        return {
          error: "Only GitHub, GitLab, Bitbucket, and Azure DevOps URLs are currently supported." + (null !== n ? ` ${n} is not supported yet.` : "")
        };
      }
      function $ae(e) {
        switch (e.provider) {
          case "github":
            return !0;
          case "generic":
            return !A7(e.host) && null === Oae(e.host);
          case "gitlab":
          case "bitbucket":
          case "azure_devops":
            return !1;
          default:
            e.provider;
            return !1;
        }
      }
      function qae(e) {
        const t = Bae(e);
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
      function jae(e) {
        return Pae(e) ? "github.com" : e;
      }
      const Jae = new Set(["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"]);
      function zae(e) {
        const t = (0, _K.Nz)(e).replace(/[. ]+$/g, "");
        return "" === t || "." === t || ".." === t ? "_" : Jae.has(t.toLowerCase()) ? `_${t}` : t;
      }
      const Hae = {
          recursive: !0,
          force: !0,
          maxRetries: 3
        },
        Wae = ["terminal prompts disabled", "could not read username", "host key verification failed", "could not read from remote repository", "permission denied", "repository not found", "user cancelled dialog", "spawn git enoent", "authentication failed", "unable to get password from user"],
        Gae = ["enotempty: directory not empty, rename", "/_staging/"],
        Yae = ["upload-pack: not our ref", "server does not allow request for unadvertised object"];
      function Vae(e) {
        const t = String(e).toLowerCase().replaceAll("\\", "/");
        return Wae.some(e => t.includes(e)) ? "user_git_access" : Gae.every(e => t.includes(e)) ? "local_cache_race" : Yae.some(e => t.includes(e)) ? "stale_pinned_ref" : "infrastructure";
      }
      function Kae(e) {
        return "object" == typeof e && null !== e && (!0 === e.killed || Kae(e.cause));
      }
      function Zae(e) {
        return Kae(e) ? "killed_by_budget" : Vae(e);
      }
      function Xae(e) {
        const t = Bae(e);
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
        const r = Nae(e);
        if (null === r) throw new Error(`Invalid git URL: ${e}`);
        return {
          host: jae(r.host.replace(/^www\./i, "")).toLowerCase(),
          pathSegments: [r.owner.toLowerCase(), r.repo.toLowerCase()]
        };
      }
      const Qae = new Map();