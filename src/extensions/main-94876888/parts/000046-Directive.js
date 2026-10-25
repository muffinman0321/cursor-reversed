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
        SandboxUnsupportedError: () => Wt,
        J: () => l,
        St: () => Yt,
        getLastSandboxFailureReason: () => Kt,
        K3: () => Gt,
        resolveSandboxPolicyForWorkspace: () => ct,
        spawnInSandbox: () => Zt
      });
      const s = ["SSH_AUTH_SOCK", "DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "WAYLAND_DISPLAY"];
      function o(e) {
        const t = {
          ...e
        };
        for (const e of s) delete t[e];
        return t;
      }
      require("node:perf_hooks");
      var i, a;
      !function (e) {
        e[e.EventLoopDelayP95Ms = 50] = "EventLoopDelayP95Ms", e[e.EventLoopUtilization = .7] = "EventLoopUtilization";
      }(i || (i = {})), function (e) {
        e[e.SampleIntervalMs = 250] = "SampleIntervalMs", e[e.EventLoopResolutionMs = 20] = "EventLoopResolutionMs";
      }(a || (a = {}));
      var c = r(6760);
      let u;
      function l(e) {
        if (!e) throw new Error("configureRipgrepPath: path must not be empty");
        u = e;
      }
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
      function f() {
        if (!u) throw new Error("Ripgrep path not configured. Call configureRipgrepPath() at startup.");
        return u;
      }
      process.platform;
      var h = r(7598),
        m = r(3024),
        g = r(8161);
      function y(e) {
        return e.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
      }
      let _;
      function v() {
        return _ || (_ = (0, h.randomBytes)(16).toString("hex")), _;
      }
      function w(e, t) {
        const r = (0, m.lstatSync)(e);
        return r.isDirectory() && r.uid === t && !(18 & r.mode);
      }
      function b(e) {
        try {
          (0, m.mkdirSync)(e, {
            mode: 448
          });
        } catch (e) {
          if ("EEXIST" !== e.code) throw e;
        }
      }
      function S(e, {
        create: t
      }) {
        const r = process.getuid?.();
        if (void 0 === r) return;
        const n = (0, c.join)((0, g.tmpdir)(), `cursor-sandbox-${y((0, c.resolve)(e))}`);
        try {
          for (const e of [n, (0, c.join)(n, "tmp")]) if (t && b(e), !w(e, r)) return;
          return n;
        } catch {
          return;
        }
      }
      function k(e = (0, c.join)((0, g.tmpdir)(), "cursor-sandbox-cache", v())) {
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
      var E = r(1455);
      r(6613);
      const x = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"],
        T = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"],
        I = (e, t) => t.flatMap(t => T.map(r => ({
          platform: e,
          scope: "global",
          path: `${t}/${r}`
        }))),
        P = {
          linux: [".cache/node", ".cache/yarn"],
          darwin: [".cache/node", "Library/Caches/Yarn"]
        },
        O = e => [...x, ...P[e]].map(t => ({
          platform: e,
          scope: "home-dir",
          path: t
        })),
        C = [{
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
        }, ...O("linux"), ...I("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), {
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
        }, ...O("darwin"), ...I("darwin", ["/opt/homebrew", "/usr/local"]), {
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
      const A = [{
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
      A.filter(e => "git" === e.type).map(e => e.pattern), A.filter(e => "workspace" === e.type && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, ""));
      function R(e) {
        const t = A.filter(e => "workspace" === e.type).map(e => e.pattern);
        return {
          [e]: t
        };
      }
      function $(e) {
        const t = A.filter(e => "worktree" === e.type).map(e => e.pattern);
        return {
          [e]: t
        };
      }
      const N = [];
      function M(e) {
        const t = function () {
            if (0 !== N.length) return {
              version: 1,
              deny: [...N]
            };
          }(),
          r = g.homedir(),
          n = [];
        for (const e of A) switch (e.type) {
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
          writeProtectionMapping: R(e),
          ...(t && {
            networkPolicy: t
          }),
          networkPolicyStrict: !0
        };
      }
      new Map();
      "win32" === process.platform || process.platform;
      var J,
        j,
        D,
        F,
        q,
        U,
        B,
        z,
        L,
        V,
        K,
        W,
        H,
        Y,
        Z,
        G,
        X,
        Q,
        ee,
        te,
        re,
        ne,
        se,
        oe,
        ie,
        ae,
        ce,
        ue,
        le,
        de,
        pe,
        fe,
        he,
        me,
        ge,
        ye,
        _e,
        ve,
        we,
        be,
        Se,
        ke,
        Ee,
        xe,
        Te,
        Ie,
        Pe,
        Oe,
        Ce,
        Ae = r(3228),
        Re = r(1421),
        $e = r(7357),
        Ne = r(91),
        Me = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        },
        Je = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      const je = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date,
        De = new Set(),
        Fe = "object" == typeof process && process ? process : {},
        qe = (e, t, r, n) => {
          "function" == typeof Fe.emitWarning ? Fe.emitWarning(e, t, r, n) : console.error(`[${r}] ${t}: ${e}`);
        };
      let Ue = globalThis.AbortController,
        Be = globalThis.AbortSignal;
      if (void 0 === Ue) {
        Be = class {
          constructor() {
            this._onabort = [], this.aborted = !1;
          }
          addEventListener(e, t) {
            this._onabort.push(t);
          }
        }, Ue = class {
          constructor() {
            this.signal = new Be(), t();
          }
          abort(e) {
            if (!this.signal.aborted) {
              this.signal.reason = e, this.signal.aborted = !0;
              for (const t of this.signal._onabort) t(e);
              this.signal.onabort?.(e);
            }
          }
        };
        let e = "1" !== Fe.env?.LRU_CACHE_IGNORE_AC_WARNING;
        const t = () => {
          e && (e = !1, qe("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", t));
        };
      }
      Symbol("type");
      const ze = e => e && e === Math.floor(e) && e > 0 && Number.isFinite(e),
        Le = e => ze(e) ? e <= 256 ? Uint8Array : e <= 65536 ? Uint16Array : e <= 2 ** 32 ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? Ve : null : null;
      class Ve extends Array {
        constructor(e) {
          super(e), this.fill(0);
        }
      }
      class Ke {
        static create(e) {
          const t = Le(e);
          if (!t) return [];
          Me(J, J, !0, "f", j);
          const r = new J(e, t);
          return Me(J, J, !1, "f", j), r;
        }
        constructor(e, t) {
          if (!Je(J, J, "f", j)) throw new TypeError("instantiate Stack using Stack.create(n)");
          this.heap = new t(e), this.length = 0;
        }
        push(e) {
          this.heap[this.length++] = e;
        }
        pop() {
          return this.heap[--this.length];
        }
      }
      J = Ke, j = {
        value: !1
      };