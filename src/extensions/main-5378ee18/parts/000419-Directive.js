"use strict";

      function n(e) {
        const t = e || process.env,
          {
            ELECTRON_RUN_AS_NODE: r,
            ...n
          } = t;
        return n;
      }
      r.d(t, {
        BM: () => hr,
        Ls: () => l,
        SandboxUnsupportedError: () => tt,
        Fn: () => pr,
        Ko: () => m,
        CG: () => le,
        G6: () => dr,
        $b: () => j,
        T6: () => z,
        Po: () => J,
        $6: () => G,
        l7: () => Y,
        resolveSandboxPolicyForWorkspace: () => me,
        spawnInSandbox: () => nt,
        Xw: () => h
      });
      const o = ["SSH_AUTH_SOCK", "DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "WAYLAND_DISPLAY"];
      function s(e) {
        const t = {
          ...e
        };
        for (const e of o) delete t[e];
        return t;
      }
      var i, a;
      r(643);
      !function (e) {
        e[e.EventLoopDelayP95Ms = 50] = "EventLoopDelayP95Ms", e[e.EventLoopUtilization = .7] = "EventLoopUtilization";
      }(i || (i = {})), function (e) {
        e[e.SampleIntervalMs = 250] = "SampleIntervalMs", e[e.EventLoopResolutionMs = 20] = "EventLoopResolutionMs";
      }(a || (a = {}));
      const l = "\n[This shell is producing too much output to stream. The command will still run.]\n";
      var c = r(76760);
      let u;
      function d(e) {
        const t = Object.keys(e).filter(e => "path" === e.toLowerCase());
        if (0 !== t.length) return "win32" === process.platform ? t.find(e => "Path" === e) ?? t[0] : t.find(e => "PATH" === e) ?? t[0];
      }
      function p(e, t) {
        const r = (0, c.dirname)(t);
        if (!r || "." === r) return e;
        const n = function (e) {
          const t = d(e);
          return void 0 !== t ? e[t] ?? "" : "";
        }(e).split(c.delimiter).filter(Boolean);
        return function (e, t) {
          const r = d(e) ?? ("win32" === process.platform ? "Path" : "PATH"),
            n = {
              ...e
            };
          for (const e of Object.keys(n)) e !== r && "path" === e.toLowerCase() && delete n[e];
          return n[r] = t, n;
        }(e, [r, ...n.filter(e => e !== r)].join(c.delimiter));
      }
      function h(e) {
        return u && (0, c.isAbsolute)(u) ? {
          ...p(e, u),
          CURSOR_RIPGREP_PATH: u
        } : e;
      }
      function m() {
        if (!u) throw new Error("Ripgrep path not configured. Call configureRipgrepPath() at startup.");
        return u;
      }
      const f = "win32" === process.platform;
      function g(e) {
        return !f && !!e?.SUDO_ASKPASS;
      }
      function y(e) {
        return g(e) ? "alias sudo='sudo -A'; " : "";
      }
      function v(e) {
        const t = [];
        let r = 0;
        for (; r < e.length;) {
          const n = 0 === r || "&&" === e.slice(Math.max(0, r - 2), r) || "||" === e.slice(Math.max(0, r - 2), r) || "|" === e[r - 1] || ";" === e[r - 1],
            o = Math.max(0, r - 10),
            s = e.slice(o, r),
            i = /(?:&&|\|\||[|;])\s*$/.test(s) || 0 === r && /^\s*$/.test(s);
          if ((n || i) && "sudo" === e.slice(r, r + 4)) {
            const n = r + 4;
            if (n >= e.length || /\s/.test(e[n])) {
              let o = n;
              for (; o < e.length && /\s/.test(e[o]);) o++;
              let s = !1;
              if (o < e.length && "-" === e[o]) {
                let t = o + 1;
                for (; t < e.length && /[^\s]/.test(e[t]);) t++;
                const r = e.slice(o, t);
                s = /^-[a-zA-Z]*A[a-zA-Z]*$/.test(r);
              }
              s ? (t.push("sudo"), r = n) : (t.push("sudo -A"), r = n);
              continue;
            }
          }
          t.push(e[r]), r++;
        }
        return t.join("");
      }
      var w = r(77598),
        b = r(73024),
        _ = r(48161),
        S = r(68503);
      let x;
      function k() {
        return x || (x = (0, w.randomBytes)(16).toString("hex")), x;
      }
      function T(e, t) {
        const r = (0, b.lstatSync)(e);
        return r.isDirectory() && r.uid === t && !(18 & r.mode);
      }
      function E(e) {
        try {
          (0, b.mkdirSync)(e, {
            mode: 448
          });
        } catch (e) {
          if ("EEXIST" !== e.code) throw e;
        }
      }
      function C(e, {
        create: t
      }) {
        const r = process.getuid?.();
        if (void 0 === r) return;
        const n = (0, c.join)((0, _.tmpdir)(), `cursor-sandbox-${(0, S.r_)((0, c.resolve)(e))}`);
        try {
          for (const e of [n, (0, c.join)(n, "tmp")]) if (t && E(e), !T(e, r)) return;
          return n;
        } catch {
          return;
        }
      }
      const I = 'builtin eval "${__CURSOR_SANDBOX_TEMP_RESTORE:-}" 2>/dev/null; ';
      function A(e = (0, c.join)((0, _.tmpdir)(), "cursor-sandbox-cache", k())) {
        return {
          NPM_CONFIG_CACHE: (0, c.join)(e, "npm"),
          PNPM_STORE_PATH: (0, c.join)(e, "pnpm-store"),
          GOCACHE: (0, c.join)(e, "go-build"),
          GOMODCACHE: (0, c.join)(e, "go-mod"),
          CARGO_TARGET_DIR: (0, c.join)(e, "cargo-target"),
          PIP_CACHE_DIR: (0, c.join)(e, "pip"),
          UV_CACHE_DIR: (0, c.join)(e, "uv"),
          BUN_INSTALL_CACHE_DIR: (0, c.join)(e, "bun"),
          YARN_CACHE_FOLDER: (0, c.join)(e, "yarn"),
          npm_config_devdir: (0, c.join)(e, "node-gyp"),
          PLAYWRIGHT_BROWSERS_PATH: (0, c.join)(e, "playwright"),
          PUPPETEER_CACHE_DIR: (0, c.join)(e, "puppeteer"),
          TURBO_CACHE_DIR: (0, c.join)(e, "turbo"),
          GRADLE_USER_HOME: (0, c.join)(e, "gradle"),
          CONDA_PKGS_DIRS: (0, c.join)(e, "conda"),
          POETRY_CACHE_DIR: (0, c.join)(e, "poetry"),
          GEM_SPEC_CACHE: (0, c.join)(e, "gem-specs"),
          BUNDLE_PATH: (0, c.join)(e, "bundle"),
          COMPOSER_HOME: (0, c.join)(e, "composer"),
          HOMEBREW_CACHE: (0, c.join)(e, "homebrew"),
          CYPRESS_CACHE_FOLDER: (0, c.join)(e, "cypress"),
          NX_CACHE_DIRECTORY: (0, c.join)(e, "nx"),
          NUGET_PACKAGES: (0, c.join)(e, "nuget"),
          CCACHE_DIR: (0, c.join)(e, "ccache"),
          CP_HOME_DIR: (0, c.join)(e, "cocoapods")
        };
      }
      var P = r(51455);
      r(86613);
      const M = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"],
        R = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"],
        O = (e, t) => t.flatMap(t => R.map(r => ({
          platform: e,
          scope: "global",
          path: `${t}/${r}`
        }))),
        D = {
          linux: [".cache/node", ".cache/yarn"],
          darwin: [".cache/node", "Library/Caches/Yarn"]
        },
        N = e => [...M, ...D[e]].map(t => ({
          platform: e,
          scope: "home-dir",
          path: t
        })),
        F = [{
          platform: "linux",
          scope: "global",
          path: "/bin"
        }, {
          platform: "linux",
          scope: "global",
          path: "/sbin"
        }, {
          platform: "linux",
          scope: "global",
          path: "/usr/bin"
        }, {
          platform: "linux",
          scope: "global",
          path: "/usr/sbin"
        }, {
          platform: "linux",
          scope: "global",
          path: "/lib"
        }, {
          platform: "linux",
          scope: "global",
          path: "/lib64"
        }, {
          platform: "linux",
          scope: "global",
          path: "/usr/lib"
        }, {
          platform: "linux",
          scope: "global",
          path: "/usr/lib64"
        }, {
          platform: "linux",
          scope: "global",
          path: "/usr/libexec"
        }, {
          platform: "linux",
          scope: "global",
          path: "/usr/share"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ld.so.cache"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ld.so.conf"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ld.so.conf.d"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ssl/certs"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ssl/openssl.cnf"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ssl/cert.pem"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ssl/ca-bundle.pem"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/ssl/certs/ca-certificates.crt"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/pki/tls/certs"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/pki/tls/openssl.cnf"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/pki/ca-trust/extracted"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/resolv.conf"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/hosts"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/nsswitch.conf"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/gai.conf"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/alternatives"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/mime.types"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/profile"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/bash.bashrc"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/zsh/zshenv"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/zsh/zprofile"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/zsh/zshrc"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/zsh/zlogin"
        }, {
          platform: "linux",
          scope: "global",
          path: "/etc/gitconfig"
        }, {
          platform: "linux",
          scope: "home",
          path: ".bashrc"
        }, {
          platform: "linux",
          scope: "home",
          path: ".bash_profile"
        }, {
          platform: "linux",
          scope: "home",
          path: ".profile"
        }, {
          platform: "linux",
          scope: "home",
          path: ".zshenv"
        }, {
          platform: "linux",
          scope: "home",
          path: ".zprofile"
        }, {
          platform: "linux",
          scope: "home",
          path: ".zshrc"
        }, {
          platform: "linux",
          scope: "home",
          path: ".zlogin"
        }, {
          platform: "linux",
          scope: "home",
          path: ".gitconfig"
        }, {
          platform: "linux",
          scope: "home",
          path: ".ssh/known_hosts"
        }, {
          platform: "linux",
          scope: "home",
          path: ".config/mise/config.toml"
        }, {
          platform: "linux",
          scope: "home-dir",
          path: ".cache/dotslash"
        }, ...N("linux"), ...O("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), {
          platform: "linux",
          scope: "global",
          path: "/usr/local/go"
        }, {
          platform: "linux",
          scope: "global",
          path: "/nix/store"
        }, {
          platform: "linux",
          scope: "global",
          path: "/nix/var/nix/profiles"
        }, {
          platform: "linux",
          scope: "bundled",
          path: "ripgrep"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/bin"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/usr/bin"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/usr/lib"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/usr/libexec"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/usr/share"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/System/Library"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/System/Cryptexes"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/Library/Apple"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/Library/Developer/CommandLineTools"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/Applications/Xcode.app"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/Library/Preferences/com.apple.dt.Xcode.plist"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/private/etc/ssl/cert.pem"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/private/etc/ssl/certs"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/private/etc/ssl/openssl.cnf"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/private/etc/hosts"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/private/etc/resolv.conf"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/private/etc/apache2/mime.types"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/profile"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/bashrc"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/zshenv"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/zprofile"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/zshrc"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/zlogin"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/etc/gitconfig"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".bashrc"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".bash_profile"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".profile"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".zshenv"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".zprofile"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".zshrc"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".zlogin"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".gitconfig"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".ssh/known_hosts"
        }, {
          platform: "darwin",
          scope: "home",
          path: "Library/Preferences/.GlobalPreferences.plist"
        }, {
          platform: "darwin",
          scope: "home",
          path: ".config/mise/config.toml"
        }, {
          platform: "darwin",
          scope: "home-dir",
          path: "Library/Python"
        }, {
          platform: "darwin",
          scope: "home-dir",
          path: "Library/Caches/dotslash"
        }, ...N("darwin"), ...O("darwin", ["/opt/homebrew", "/usr/local"]), {
          platform: "darwin",
          scope: "global",
          path: "/nix/store"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/nix/var/nix/profiles"
        }, {
          platform: "darwin",
          scope: "bundled",
          path: "ripgrep"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/dev/null"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/dev/zero"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/dev/random"
        }, {
          platform: "darwin",
          scope: "global",
          path: "/dev/urandom"
        }];
      const L = [{
        type: "workspace",
        pattern: "**/.cursor/*.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/*.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/.workspace-trusted"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/rules"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/rules/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/commands"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/commands/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/worktrees"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/worktrees/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/skills"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/skills/**"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/agents"
      }, {
        type: "workspace",
        pattern: "!**/.cursor/agents/**"
      }, {
        type: "workspace",
        pattern: "**/.claude/*.json"
      }, {
        type: "workspace",
        pattern: "**/.claude/**/*.json"
      }, {
        type: "workspace",
        pattern: "**/.vscode/**"
      }, {
        type: "workspace",
        pattern: "**/.idea/**"
      }, {
        type: "workspace",
        pattern: "**/.venv/"
      }, {
        type: "workspace",
        pattern: "**/venv/"
      }, {
        type: "workspace",
        pattern: "**/*.code-workspace"
      }, {
        type: "workspace",
        pattern: "**/.cursorignore"
      }, {
        type: "workspace",
        pattern: "**/.workspace-trusted"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/cli.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/cli-config.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/mcp.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/mcp-approvals.json"
      }, {
        type: "workspace",
        pattern: "**/.cursor/**/permissions.json"
      }, {
        type: "git",
        pattern: "**/.git/hooks/**"
      }, {
        type: "git",
        pattern: "**/.git/config"
      }, {
        type: "git",
        pattern: "**/.git/config.worktree"
      }, {
        type: "git",
        pattern: "**/.git/info/attributes"
      }, {
        type: "git",
        pattern: "**/.git/commondir"
      }, {
        type: "git",
        pattern: "**/.git/worktrees/*/commondir"
      }, {
        type: "worktree",
        pattern: ".git"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/cert.pem"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/ca-bundle.pem"
      }, {
        type: "absolute",
        pattern: "/private/etc/ssl/cert.pem"
      }, {
        type: "absolute",
        pattern: "/etc/ssl/certs/ca-certificates.crt"
      }, {
        type: "absolute",
        pattern: "/etc/pki/tls/certs/ca-bundle.crt"
      }, {
        type: "absolute",
        pattern: "/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem"
      }, {
        type: "home",
        pattern: ".cursor/sandbox-policies"
      }];
      L.filter(e => "git" === e.type).map(e => e.pattern), L.filter(e => "workspace" === e.type && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, ""));
      function U(e) {
        const t = L.filter(e => "workspace" === e.type).map(e => e.pattern);
        return {
          [e]: t
        };
      }
      function B(e) {
        const t = L.filter(e => "worktree" === e.type).map(e => e.pattern);
        return {
          [e]: t
        };
      }
      const $ = [];
      function q(e) {
        const t = function () {
            if (0 !== $.length) return {
              version: 1,
              deny: [...$]
            };
          }(),
          r = _.homedir(),
          n = [];
        for (const e of L) switch (e.type) {
          case "workspace":
          case "git":
          case "worktree":
            break;
          case "absolute":
            n.push(e.pattern);
            break;
          case "home":
            r.length > 0 && n.push((0, c.join)(r, e.pattern));
            break;
          default:
            {
              const t = e.type;
              throw new Error(`Unknown entry type: ${t}`);
            }
        }
        return {
          type: "workspace_readwrite",
          additionalReadonlyPaths: n,
          writeProtectionMapping: U(e),
          ...(t && {
            networkPolicy: t
          }),
          networkPolicyStrict: !0
        };
      }
      new Map();
      "win32" === process.platform || process.platform;
      function j(e) {
        return void 0 !== e && ("allow" === e.default || void 0 !== e.allow && e.allow.length > 0);
      }
      function J() {
        return {
          version: 1,
          default: "deny"
        };
      }
      function z() {
        return {
          version: 1,
          default: "allow"
        };
      }
      var H = r(68388);
      function W(e) {
        if (!e) return;
        const t = {
          version: 1
        };
        if ("allow" !== e.default && "deny" !== e.default || (t.default = e.default), Array.isArray(e.allow) && e.allow.length > 0 && (t.allow = e.allow.filter(e => "string" == typeof e)), Array.isArray(e.deny) && e.deny.length > 0 && (t.deny = e.deny.filter(e => "string" == typeof e)), e.logging) {
          const r = {};
          "string" == typeof e.logging.decisionLogPath && (r.decisionLogPath = e.logging.decisionLogPath), "jsonl" === e.logging.logFormat && (r.logFormat = "jsonl"), Object.keys(r).length > 0 && (t.logging = r);
        }
        return t;
      }
      function G(e) {
        const t = e.type ?? "workspace_readwrite",
          r = {
            debugOutputDir: e.debugOutputDir,
            captureDenies: e.captureDenies,
            enableSharedBuildCache: e.enableSharedBuildCache
          };
        if ("insecure_none" === t) {
          return {
            type: "insecure_none",
            ...r
          };
        }
        let n;
        if (Array.isArray(e.additionalReadonlyPaths)) {
          const t = e.additionalReadonlyPaths;
          n = t.length > 0 ? t : void 0;
        }
        const o = {
          ...r,
          networkAccess: e.networkAccess,
          networkPolicy: W(e.networkPolicy),
          networkPolicyStrict: e.networkPolicyStrict,
          additionalReadonlyPaths: n,
          readBoundary: e.readBoundary,
          additionalReadPaths: Array.isArray(e.additionalReadPaths) ? e.additionalReadPaths : void 0,
          disableTmpWrite: e.disableTmpWrite
        };
        if ("workspace_readonly" === t) {
          return {
            type: "workspace_readonly",
            ...o
          };
        }
        return {
          type: "workspace_readwrite",
          ...o,
          additionalReadwritePaths: e.additionalReadwritePaths
        };
      }
      function Y(e, t) {
        if ("insecure_none" === e.type) return e;
        const r = e.additionalReadonlyPaths?.map(e => (0, H.o1)(e, t)),
          n = e.additionalReadPaths?.map(e => (0, H.o1)(e, t));
        if ("workspace_readonly" === e.type) return {
          ...e,
          additionalReadonlyPaths: r,
          additionalReadPaths: n
        };
        const o = e.additionalReadwritePaths?.map(e => (0, H.o1)(e, t));
        return {
          ...e,
          additionalReadonlyPaths: r,
          additionalReadPaths: n,
          additionalReadwritePaths: o
        };
      }
      var V = r(87199),
        K = r(31421),
        Z = r(97357),
        X = r(10091),
        Q = r(68505);
      const ee = "undefined" != typeof process && "win32" === process.platform,
        te = new Q.q({
          max: 512
        });
      function re(e) {
        try {
          return b.statSync(e);
        } catch {
          return null;
        }
      }
      function ne(e, t) {
        if (e.match(/[\\/]/)) return e;
        const r = t ? `${e}\0${t.source}\0${t.flags}` : e,
          n = te.get(r);
        if (void 0 !== n) return n;
        const o = c.join(".", e);
        if (re(o)) return te.set(r, o), o;
        const s = process.env.PATH.split(ee ? ";" : ":");
        for (const n of s) {
          const o = c.join(n, e);
          if (re(o) && (!t || t.test(o))) return te.set(r, o), o;
        }
        return te.set(r, e), e;
      }
      function oe(e, t, r) {
        if ("win32" !== process.platform) return {
          cmd: ne(e),
          args: t
        };
        if (!b.existsSync(e)) {
          const n = [".exe", ".bat", ".cmd", ".ps1"],
            o = e.toLowerCase();
          if (n.some(e => o.endsWith(e))) {
            const n = ne(e, r);
            if (b.existsSync(n)) return oe(n, t, r);
          }
          for (const o of n) {
            const n = ne(`${e}${o}`, r);
            if (b.existsSync(n)) return oe(n, t, r);
          }
        }
        if (e.match(/\.ps1$/i)) {
          return {
            cmd: c.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
            args: ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", e].concat(t)
          };
        }
        if (e.match(/\.(bat|cmd)$/i)) {
          return {
            cmd: c.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
            args: ["/C", e, ...t]
          };
        }
        if (e.match(/\.(js)$/i)) {
          return {
            cmd: process.execPath,
            args: [e].concat(t)
          };
        }
        return {
          cmd: e,
          args: t
        };
      }
      class se extends Error {
        constructor(e, t, r, n, o, s) {
          super(e), this.name = "SpawnError", this.exitCode = t, this.code = t, this.stdout = o, this.stderr = s, this.command = r, this.args = n, Error.captureStackTrace && Error.captureStackTrace(this, se);
        }
      }
      function ie(e, t, r) {
        r = r ?? {};
        let n = new Z.Observable(n => {
          const {
              encoding: o,
              timeout: s,
              ...i
            } = r,
            {
              cmd: a,
              args: l
            } = oe(e, t),
            c = i.stdin;
          c && (delete i.stdin, i.stdio ??= ["pipe", "pipe", "pipe"]), i.stdio ??= ["ignore", "pipe", "pipe"];
          const u = (0, K.spawn)(a, l, i);
          r.processInfo && void 0 !== u.pid && (r.processInfo.pid = u.pid);
          let d = null;
          s && s > 0 && (d = setTimeout(() => {
            u.killed || u.kill();
            const e = new se(`Process timed out after ${s}ms`, -1, a, l);
            n.error(e);
          }, s));
          const p = t => s => {
              if (s.length < 1) return;
              r.echoOutput && ("stdout" === t ? process.stdout : process.stderr).write(s);
              let i = "<< String sent back was too long >>";
              try {
                i = "string" == typeof s ? s.toString() : s.toString(o || "utf8");
              } catch {
                i = `<< Lost chunk of process output for ${e} - length was ${s.length}>>`;
              }
              n.next({
                source: t,
                text: i
              });
            },
            h = new Z.Subscription();
          if (c) if (u.stdin) {
            const e = u.stdin;
            h.add(c.subscribe({
              next: t => e.write(t),
              error: n.error.bind(n),
              complete: () => e.end()
            }));
          } else n.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
          let m = null,
            f = null,
            g = !1;
          return u.stdout ? (f = new Z.AsyncSubject(), u.stdout.on("data", p("stdout")), u.stdout.on("close", () => {
            f.next(!0), f.complete();
          })) : f = (0, Z.of)(!0), u.stderr ? (m = new Z.AsyncSubject(), u.stderr.on("data", p("stderr")), u.stderr.on("close", () => {
            m.next(!0), m.complete();
          })) : m = (0, Z.of)(!0), u.on("error", e => {
            g = !0, d && clearTimeout(d), n.error(e);
          }), u.on("close", e => {
            g = !0, d && clearTimeout(d);
            const t = (0, Z.merge)(f, m).pipe((0, X.TS)(e => !0, !0));
            0 === e ? t.subscribe(() => n.complete()) : t.subscribe(() => {
              const t = new se(`Process failed with exit code: ${e}`, e, a, l);
              n.error(t);
            });
          }), h.add(new Z.Subscription(() => {
            g || (d && clearTimeout(d), u.kill());
          })), h;
        });
        if (r.retries && r.retries > 0) {
          const e = r.retries,
            t = r.retryDelay ?? 1e3;
          n = n.pipe((0, X.L5)({
            count: e,
            delay: (e, r) => {
              if (e instanceof se && 0 !== e.exitCode) return (0, Z.timer)(t);
              throw e;
            }
          }));
        }
        return r.split ? n : n.pipe((0, X.Tj)(e => e?.text));
      }
      function ae(e, t, r) {
        return r?.split ? (n = ie(e, t, {
          ...(r ?? {}),
          split: !0
        }), new Promise((e, t) => {
          let r = "",
            o = "";
          n.subscribe({
            next: e => {
              "stdout" === e.source ? r += e.text : o += e.text;
            },
            error: e => {
              if (e instanceof se) {
                const n = new se(`${r}\n${e.message}`, e.exitCode, e.command, e.args, r, o);
                t(n);
              } else {
                const n = new Error(`${r}\n${e instanceof Error ? e.message : String(e)}`);
                t(n);
              }
            },
            complete: () => e([r, o])
          });
        })) : function (e) {
          return new Promise((t, r) => {
            let n = "";
            e.subscribe({
              next: e => {
                n += e;
              },
              error: e => {
                if (e instanceof se) {
                  const t = new se(`${n}\n${e.message}`, e.exitCode, e.command, e.args, n, e.stderr);
                  r(t);
                } else {
                  const t = new Error(`${n}\n${e instanceof Error ? e.message : String(e)}`);
                  r(t);
                }
              },
              complete: () => t(n)
            });
          });
        }(ie(e, t, {
          ...(r ?? {}),
          split: !1
        }));
        var n;
      }
      function le(e) {
        return e.teamAdmin?.type ?? e.perRepo?.type ?? e.perUser?.type ?? "insecure_none";
      }
      function ce(...e) {
        return e.some(e => !0 === e);
      }
      function ue(...e) {
        const t = new Set();
        for (const r of e) if (r) for (const e of r) t.add(de(e));
        return [...t];
      }
      function de(e) {
        const t = e.replace(/\\/g, "/").replace(/\/+$/, "");
        return "" === t ? "/" : /^[a-zA-Z]:$/.test(t) ? `${t}/` : t;
      }
      function pe(...e) {
        const t = e.filter(e => void 0 !== e);
        if (0 === t.length) return;
        const r = {};
        for (const e of t) for (const [t, n] of Object.entries(e)) {
          const e = r[t];
          if (e) {
            const o = new Set(e);
            for (const e of n) o.has(e) && o.delete(e), o.add(e);
            r[t] = [...o];
          } else r[t] = [...n];
        }
        return 0 !== Object.keys(r).length ? r : void 0;
      }
      function he(...e) {
        for (let t = e.length - 1; t >= 0; t--) if (void 0 !== e[t]) return e[t];
      }
      async function me(e, t, r = {}) {
        if (!t) return {
          policy: {
            type: "insecure_none"
          }
        };
        if ((0, V.$f)(e)) return fe(t, {
          workspaceDir: e
        });
        const n = r.stat ?? P.stat,
          o = r.spawnPromise ?? ae,
          s = await n((0, c.join)(e, ".git")).then(e => e, () => null),
          i = s?.isFile() ?? !1,
          a = null !== s;
        if ("workspace_readwrite" === le(t)) {
          let r = e;
          if (i) {
            const n = await o("git", ["rev-parse", "--git-common-dir"], {
              cwd: e
            }).then(t => (0, c.resolve)(e, t.trim()), () => null);
            if (n) {
              r = (0, c.dirname)(n);
              const o = t.perRepo,
                s = o?.ignoreMapping;
              t = {
                ...t,
                perRepo: {
                  ...o,
                  type: "workspace_readwrite",
                  additionalReadwritePaths: [...(o?.additionalReadwritePaths ?? []), n],
                  ignoreMapping: s,
                  writeProtectionMapping: pe(o?.writeProtectionMapping, B(e))
                }
              };
            }
          }
          if (a) return fe(t, {
            workspaceDir: e,
            gitDirParent: r
          });
        }
        return fe(t, {
          workspaceDir: e
        });
      }