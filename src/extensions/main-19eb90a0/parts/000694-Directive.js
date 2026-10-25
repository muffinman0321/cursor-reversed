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
        BM: () => Qr,
        vu: () => y,
        Ls: () => g,
        SandboxUnsupportedError: () => Dt,
        J: () => T,
        St: () => Ut,
        Fn: () => Zr,
        fi: () => Ar,
        r5: () => le,
        Ko: () => R,
        CG: () => Ue,
        W1: () => z,
        WE: () => Wr,
        G6: () => Yr,
        _B: () => Pe,
        OK: () => Ce,
        $b: () => Te,
        yo: () => B,
        tv: () => Oe,
        wG: () => He,
        fZ: () => Ke,
        s9: () => Le,
        XX: () => ze,
        T6: () => Je,
        Po: () => Ae,
        $6: () => Me,
        l7: () => De,
        xS: () => C,
        resolveSandboxPolicyForWorkspace: () => Ze,
        spawnInSandbox: () => Ft,
        Xw: () => J
      });
      const s = ["SSH_AUTH_SOCK", "DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "WAYLAND_DISPLAY"];
      function o(e) {
        const t = {
          ...e
        };
        for (const e of s) delete t[e];
        return t;
      }
      var i,
        a,
        c = r(643);
      !function (e) {
        e[e.EventLoopDelayP95Ms = 50] = "EventLoopDelayP95Ms", e[e.EventLoopUtilization = .7] = "EventLoopUtilization";
      }(i || (i = {})), function (e) {
        e[e.SampleIntervalMs = 250] = "SampleIntervalMs", e[e.EventLoopResolutionMs = 20] = "EventLoopResolutionMs";
      }(a || (a = {}));
      const l = {
          eventLoopDelayP95Ms: 0,
          eventLoopUtilization: 0
        },
        u = {
          monitorEventLoopDelay: c.monitorEventLoopDelay,
          eventLoopUtilization: () => c.performance.eventLoopUtilization(),
          now: () => Date.now()
        };
      let d,
        p = 0;
      class m {
        deps;
        eventLoopMonitor;
        sampleTimer;
        lastEventLoopUtilization;
        latestSnapshot = l;
        constructor(e = u) {
          this.deps = e, this.lastEventLoopUtilization = this.deps.eventLoopUtilization(), this.eventLoopMonitor = this.deps.monitorEventLoopDelay({
            resolution: a.EventLoopResolutionMs
          }), this.lastEventLoopUtilization = this.deps.eventLoopUtilization(), this.eventLoopMonitor.enable(), this.sample(), this.sampleTimer = setInterval(() => {
            this.sample();
          }, a.SampleIntervalMs), this.sampleTimer.unref?.();
        }
        dispose() {
          void 0 !== this.sampleTimer && (clearInterval(this.sampleTimer), this.sampleTimer = void 0, this.eventLoopMonitor.disable(), this.latestSnapshot = l, this.lastEventLoopUtilization = this.deps.eventLoopUtilization());
        }
        isUnderPressure() {
          return this.latestSnapshot.eventLoopDelayP95Ms >= i.EventLoopDelayP95Ms || this.latestSnapshot.eventLoopUtilization >= i.EventLoopUtilization;
        }
        formatSuppressionSection() {
          const e = this.latestSnapshot,
            t = [`event loop delay p95 ${e.eventLoopDelayP95Ms.toFixed(1)}ms (threshold ${i.EventLoopDelayP95Ms}ms)`, `event loop utilization ${(100 * e.eventLoopUtilization).toFixed(1)}% (threshold ${(100 * i.EventLoopUtilization).toFixed(1)}%)`].join(", "),
            r = this.getPressureTriggerReasons(e);
          return `event loop pressure gate enabled; ${r.length > 0 ? `event loop under pressure (${r.join(", ")})` : "event loop not under pressure"}; event loop metrics: ${t}`;
        }
        getPressureTriggerReasons(e) {
          const t = [];
          return e.eventLoopDelayP95Ms >= i.EventLoopDelayP95Ms && t.push(`event loop delay p95 ${e.eventLoopDelayP95Ms.toFixed(1)}ms >= ${i.EventLoopDelayP95Ms}ms`), e.eventLoopUtilization >= i.EventLoopUtilization && t.push(`event loop utilization ${(100 * e.eventLoopUtilization).toFixed(1)}% >= ${(100 * i.EventLoopUtilization).toFixed(1)}%`), t;
        }
        sample() {
          const e = this.deps.now();
          Number.isFinite(e) ? this.latestSnapshot = {
            eventLoopDelayP95Ms: this.computeEventLoopDelayP95Ms(),
            eventLoopUtilization: this.computeEventLoopUtilization()
          } : this.latestSnapshot = l;
        }
        computeEventLoopDelayP95Ms() {
          const e = this.eventLoopMonitor.percentile(95);
          if (this.eventLoopMonitor.reset(), !Number.isFinite(e)) return 0;
          const t = e / 1e6;
          return Math.max(0, t - a.EventLoopResolutionMs);
        }
        computeEventLoopUtilization() {
          const e = this.deps.eventLoopUtilization(),
            t = e.active - this.lastEventLoopUtilization.active,
            r = t + (e.idle - this.lastEventLoopUtilization.idle);
          return this.lastEventLoopUtilization = e, r <= 0 || !Number.isFinite(r) ? 0 : t / r;
        }
      }
      const h = {
          windowMs: 6e4,
          minimumThresholdCharsPerSecond: 65536,
          thresholdCharsPerSecondWithoutPressure: 2097152,
          minChars: 262144
        },
        f = 1e3,
        g = "\n[This shell is producing too much output to stream. The command will still run.]\n";
      class y {
        bucketChars;
        bucketStarts;
        totalChars = 0;
        outputSuppressed = !1;
        noticeSent = !1;
        windowMs;
        minimumThresholdCharsPerSecond;
        thresholdCharsPerSecondWithoutPressure;
        minChars;
        eventLoopPressureTracker;
        disposed = !1;
        constructor(e) {
          this.windowMs = e?.windowMs ?? h.windowMs, this.minimumThresholdCharsPerSecond = e?.minimumThresholdCharsPerSecond ?? h.minimumThresholdCharsPerSecond, this.thresholdCharsPerSecondWithoutPressure = e?.thresholdCharsPerSecondWithoutPressure ?? h.thresholdCharsPerSecondWithoutPressure, this.minChars = e?.minChars ?? h.minChars, this.eventLoopPressureTracker = e?.eventLoopPressureTracker;
          const t = Math.ceil(this.windowMs / f) + 1;
          this.bucketChars = new Uint32Array(t), this.bucketStarts = new Float64Array(t);
        }
        record(e, t = Date.now()) {
          if (this.disposed) return {
            shouldForward: !this.outputSuppressed,
            noticeJustTriggered: !1,
            charsPerSecond: 0,
            thresholdCharsPerSecond: this.minimumThresholdCharsPerSecond
          };
          this.recordChars(e, t);
          const r = this.getEventLoopPressureTracker().isUnderPressure(),
            n = this.getCharsInWindow(t),
            s = this.getAverageCharsPerSecond(t),
            o = this.getPeakBucketCharsPerSecond(t),
            i = Math.max(s, o),
            a = n >= this.minChars,
            c = a && i >= this.thresholdCharsPerSecondWithoutPressure,
            l = a && r && s >= this.minimumThresholdCharsPerSecond,
            u = c ? this.thresholdCharsPerSecondWithoutPressure : r ? this.minimumThresholdCharsPerSecond : this.thresholdCharsPerSecondWithoutPressure,
            d = c ? i : s;
          this.outputSuppressed || !c && !l || (this.outputSuppressed = !0);
          const p = this.outputSuppressed && !this.noticeSent;
          return p && (this.noticeSent = !0, console.warn("[OutputSuppressionController] Suppressing shell output:", function (e) {
            const t = `volume thresholds met (${[`output volume ${e.charsInWindow} chars in window >= min ${e.minChars}`, `output rate ${Math.round(e.charsPerSecond)} chars/s >= threshold ${e.triggeredThresholdCharsPerSecond} chars/s`].join("; ")})`,
              r = e.suppressWithoutPressure ? "event loop pressure gate bypassed due to extreme output rate" : e.eventLoopPressureTracker.formatSuppressionSection();
            return `${t}; ${r}`;
          }({
            charsInWindow: n,
            charsPerSecond: d,
            minChars: this.minChars,
            triggeredThresholdCharsPerSecond: u,
            suppressWithoutPressure: c,
            eventLoopPressureTracker: this.getEventLoopPressureTracker()
          }))), {
            shouldForward: !this.outputSuppressed,
            noticeJustTriggered: p,
            charsPerSecond: d,
            thresholdCharsPerSecond: u
          };
        }
        reset() {
          this.disposed || (this.bucketChars.fill(0), this.bucketStarts.fill(0), this.totalChars = 0, this.outputSuppressed = !1, this.noticeSent = !1);
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.eventLoopPressureTracker?.dispose(), this.eventLoopPressureTracker = void 0);
        }
        getEventLoopPressureTracker() {
          return void 0 === this.eventLoopPressureTracker && (this.eventLoopPressureTracker = function () {
            p++, void 0 === d && (d = new m());
            const e = d;
            let t = !1;
            return {
              isUnderPressure: () => e.isUnderPressure(),
              formatSuppressionSection: () => e.formatSuppressionSection(),
              dispose: () => {
                t || (t = !0, p--, 0 === p && void 0 !== d && (d.dispose(), d = void 0));
              }
            };
          }()), this.eventLoopPressureTracker;
        }
        recordChars(e, t) {
          if (this.prune(t), e <= 0) return;
          const r = Math.floor(t / f) * f,
            n = Math.floor(r / f) % this.bucketChars.length;
          this.bucketStarts[n] !== r && (this.totalChars -= this.bucketChars[n], this.bucketStarts[n] = r, this.bucketChars[n] = 0), this.bucketChars[n] += e, this.totalChars += e;
        }
        getAverageCharsPerSecond(e) {
          if (this.prune(e), 0 === this.totalChars) return 0;
          const t = e - this.windowMs;
          let r = e;
          for (let e = 0; e < this.bucketStarts.length; e++) this.bucketChars[e] > 0 && this.bucketStarts[e] >= t && (r = Math.min(r, this.bucketStarts[e]));
          const n = Math.max(f, Math.min(this.windowMs, e - r + f));
          return this.totalChars / (n / 1e3);
        }
        getPeakBucketCharsPerSecond(e) {
          this.prune(e);
          const t = e - this.windowMs;
          let r = 0;
          for (let e = 0; e < this.bucketChars.length; e++) this.bucketStarts[e] >= t && (r = Math.max(r, this.bucketChars[e]));
          return r / 1;
        }
        getCharsInWindow(e) {
          return this.prune(e), this.totalChars;
        }
        prune(e) {
          const t = e - this.windowMs;
          for (let e = 0; e < this.bucketStarts.length; e++) 0 !== this.bucketStarts[e] && this.bucketStarts[e] < t && (this.totalChars -= this.bucketChars[e], this.bucketStarts[e] = 0, this.bucketChars[e] = 0);
        }
      }
      var w = r(76760),
        v = r(73024),
        _ = r(68505);
      const b = "undefined" != typeof process && "win32" === process.platform,
        S = new _.q({
          max: 512
        });
      function k(e) {
        try {
          return v.statSync(e);
        } catch {
          return null;
        }
      }
      function I(e, t) {
        if (e.match(/[\\/]/)) return e;
        const r = t ? `${e}\0${t.source}\0${t.flags}` : e,
          n = S.get(r);
        if (void 0 !== n) return n;
        const s = w.join(".", e);
        if (k(s)) return S.set(r, s), s;
        const o = process.env.PATH.split(b ? ";" : ":");
        for (const n of o) {
          const s = w.join(n, e);
          if (k(s) && (!t || t.test(s))) return S.set(r, s), s;
        }
        return S.set(r, e), e;
      }
      function x(e, t, r) {
        if ("win32" !== process.platform) return {
          cmd: I(e),
          args: t
        };
        if (!v.existsSync(e)) {
          const n = [".exe", ".bat", ".cmd", ".ps1"],
            s = e.toLowerCase();
          if (n.some(e => s.endsWith(e))) {
            const n = I(e, r);
            if (v.existsSync(n)) return x(n, t, r);
          }
          for (const s of n) {
            const n = I(`${e}${s}`, r);
            if (v.existsSync(n)) return x(n, t, r);
          }
        }
        if (e.match(/\.ps1$/i)) {
          return {
            cmd: w.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
            args: ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", e].concat(t)
          };
        }
        if (e.match(/\.(bat|cmd)$/i)) {
          return {
            cmd: w.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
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
      let E;
      function C() {
        const e = x("rg", []).cmd;
        return "rg" !== e ? e : void 0;
      }
      function T(e) {
        if (!e) throw new Error("configureRipgrepPath: path must not be empty");
        E = e;
      }
      function P(e) {
        const t = Object.keys(e).filter(e => "path" === e.toLowerCase());
        if (0 !== t.length) return "win32" === process.platform ? t.find(e => "Path" === e) ?? t[0] : t.find(e => "PATH" === e) ?? t[0];
      }
      function A(e, t) {
        const r = (0, w.dirname)(t);
        if (!r || "." === r) return e;
        const n = function (e) {
          const t = P(e);
          return void 0 !== t ? e[t] ?? "" : "";
        }(e).split(w.delimiter).filter(Boolean);
        return function (e, t) {
          const r = P(e) ?? ("win32" === process.platform ? "Path" : "PATH"),
            n = {
              ...e
            };
          for (const e of Object.keys(n)) e !== r && "path" === e.toLowerCase() && delete n[e];
          return n[r] = t, n;
        }(e, [r, ...n.filter(e => e !== r)].join(w.delimiter));
      }
      function J(e) {
        return E && (0, w.isAbsolute)(E) ? {
          ...A(e, E),
          CURSOR_RIPGREP_PATH: E
        } : e;
      }
      function R() {
        if (!E) throw new Error("Ripgrep path not configured. Call configureRipgrepPath() at startup.");
        return E;
      }
      function B() {
        return void 0 !== E;
      }
      const M = "win32" === process.platform;
      function q(e) {
        return !M && !!e?.SUDO_ASKPASS;
      }
      function O(e) {
        return q(e) ? "alias sudo='sudo -A'; " : "";
      }
      function D(e) {
        const t = [];
        let r = 0;
        for (; r < e.length;) {
          const n = 0 === r || "&&" === e.slice(Math.max(0, r - 2), r) || "||" === e.slice(Math.max(0, r - 2), r) || "|" === e[r - 1] || ";" === e[r - 1],
            s = Math.max(0, r - 10),
            o = e.slice(s, r),
            i = /(?:&&|\|\||[|;])\s*$/.test(o) || 0 === r && /^\s*$/.test(o);
          if ((n || i) && "sudo" === e.slice(r, r + 4)) {
            const n = r + 4;
            if (n >= e.length || /\s/.test(e[n])) {
              let s = n;
              for (; s < e.length && /\s/.test(e[s]);) s++;
              let o = !1;
              if (s < e.length && "-" === e[s]) {
                let t = s + 1;
                for (; t < e.length && /[^\s]/.test(e[t]);) t++;
                const r = e.slice(s, t);
                o = /^-[a-zA-Z]*A[a-zA-Z]*$/.test(r);
              }
              o ? (t.push("sudo"), r = n) : (t.push("sudo -A"), r = n);
              continue;
            }
          }
          t.push(e[r]), r++;
        }
        return t.join("");
      }
      var N = r(77598),
        U = r(48161),
        F = r(68503);
      let $;
      function L() {
        return $ || ($ = (0, N.randomBytes)(16).toString("hex")), $;
      }
      function j(e, t) {
        const r = (0, v.lstatSync)(e);
        return r.isDirectory() && r.uid === t && !(18 & r.mode);
      }
      function G(e) {
        try {
          (0, v.mkdirSync)(e, {
            mode: 448
          });
        } catch (e) {
          if ("EEXIST" !== e.code) throw e;
        }
      }
      function z(e) {
        return H(e, {
          create: !1
        });
      }
      function H(e, {
        create: t
      }) {
        const r = process.getuid?.();
        if (void 0 === r) return;
        const n = (0, w.join)((0, U.tmpdir)(), `cursor-sandbox-${(0, F.r_)((0, w.resolve)(e))}`);
        try {
          for (const e of [n, (0, w.join)(n, "tmp")]) if (t && G(e), !j(e, r)) return;
          return n;
        } catch {
          return;
        }
      }
      const W = 'builtin eval "${__CURSOR_SANDBOX_TEMP_RESTORE:-}" 2>/dev/null; ';
      function K(e = (0, w.join)((0, U.tmpdir)(), "cursor-sandbox-cache", L())) {
        return {
          NPM_CONFIG_CACHE: (0, w.join)(e, "npm"),
          PNPM_STORE_PATH: (0, w.join)(e, "pnpm-store"),
          GOCACHE: (0, w.join)(e, "go-build"),
          GOMODCACHE: (0, w.join)(e, "go-mod"),
          CARGO_TARGET_DIR: (0, w.join)(e, "cargo-target"),
          PIP_CACHE_DIR: (0, w.join)(e, "pip"),
          UV_CACHE_DIR: (0, w.join)(e, "uv"),
          BUN_INSTALL_CACHE_DIR: (0, w.join)(e, "bun"),
          YARN_CACHE_FOLDER: (0, w.join)(e, "yarn"),
          npm_config_devdir: (0, w.join)(e, "node-gyp"),
          PLAYWRIGHT_BROWSERS_PATH: (0, w.join)(e, "playwright"),
          PUPPETEER_CACHE_DIR: (0, w.join)(e, "puppeteer"),
          TURBO_CACHE_DIR: (0, w.join)(e, "turbo"),
          GRADLE_USER_HOME: (0, w.join)(e, "gradle"),
          CONDA_PKGS_DIRS: (0, w.join)(e, "conda"),
          POETRY_CACHE_DIR: (0, w.join)(e, "poetry"),
          GEM_SPEC_CACHE: (0, w.join)(e, "gem-specs"),
          BUNDLE_PATH: (0, w.join)(e, "bundle"),
          COMPOSER_HOME: (0, w.join)(e, "composer"),
          HOMEBREW_CACHE: (0, w.join)(e, "homebrew"),
          CYPRESS_CACHE_FOLDER: (0, w.join)(e, "cypress"),
          NX_CACHE_DIRECTORY: (0, w.join)(e, "nx"),
          NUGET_PACKAGES: (0, w.join)(e, "nuget"),
          CCACHE_DIR: (0, w.join)(e, "ccache"),
          CP_HOME_DIR: (0, w.join)(e, "cocoapods")
        };
      }
      var V = r(51455),
        Y = r(31421),
        Z = r(97357),
        Q = r(10091);
      class X extends Error {
        constructor(e, t, r, n, s, o) {
          super(e), this.name = "SpawnError", this.exitCode = t, this.code = t, this.stdout = s, this.stderr = o, this.command = r, this.args = n, Error.captureStackTrace && Error.captureStackTrace(this, X);
        }
      }
      function ee(e, t, r) {
        r = r ?? {};
        let n = new Z.Observable(n => {
          const {
              encoding: s,
              timeout: o,
              ...i
            } = r,
            {
              cmd: a,
              args: c
            } = x(e, t),
            l = i.stdin;
          l && (delete i.stdin, i.stdio ??= ["pipe", "pipe", "pipe"]), i.stdio ??= ["ignore", "pipe", "pipe"];
          const u = (0, Y.spawn)(a, c, i);
          r.processInfo && void 0 !== u.pid && (r.processInfo.pid = u.pid);
          let d = null;
          o && o > 0 && (d = setTimeout(() => {
            u.killed || u.kill();
            const e = new X(`Process timed out after ${o}ms`, -1, a, c);
            n.error(e);
          }, o));
          const p = t => o => {
              if (o.length < 1) return;
              r.echoOutput && ("stdout" === t ? process.stdout : process.stderr).write(o);
              let i = "<< String sent back was too long >>";
              try {
                i = "string" == typeof o ? o.toString() : o.toString(s || "utf8");
              } catch {
                i = `<< Lost chunk of process output for ${e} - length was ${o.length}>>`;
              }
              n.next({
                source: t,
                text: i
              });
            },
            m = new Z.Subscription();
          if (l) if (u.stdin) {
            const e = u.stdin;
            m.add(l.subscribe({
              next: t => e.write(t),
              error: n.error.bind(n),
              complete: () => e.end()
            }));
          } else n.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
          let h = null,
            f = null,
            g = !1;
          return u.stdout ? (f = new Z.AsyncSubject(), u.stdout.on("data", p("stdout")), u.stdout.on("close", () => {
            f.next(!0), f.complete();
          })) : f = (0, Z.of)(!0), u.stderr ? (h = new Z.AsyncSubject(), u.stderr.on("data", p("stderr")), u.stderr.on("close", () => {
            h.next(!0), h.complete();
          })) : h = (0, Z.of)(!0), u.on("error", e => {
            g = !0, d && clearTimeout(d), n.error(e);
          }), u.on("close", e => {
            g = !0, d && clearTimeout(d);
            const t = (0, Z.merge)(f, h).pipe((0, Q.TS)(e => !0, !0));
            0 === e ? t.subscribe(() => n.complete()) : t.subscribe(() => {
              const t = new X(`Process failed with exit code: ${e}`, e, a, c);
              n.error(t);
            });
          }), m.add(new Z.Subscription(() => {
            g || (d && clearTimeout(d), u.kill());
          })), m;
        });
        if (r.retries && r.retries > 0) {
          const e = r.retries,
            t = r.retryDelay ?? 1e3;
          n = n.pipe((0, Q.L5)({
            count: e,
            delay: (e, r) => {
              if (e instanceof X && 0 !== e.exitCode) return (0, Z.timer)(t);
              throw e;
            }
          }));
        }
        return r.split ? n : n.pipe((0, Q.Tj)(e => e?.text));
      }
      function te(e, t, r) {
        return r?.split ? (n = ee(e, t, {
          ...(r ?? {}),
          split: !0
        }), new Promise((e, t) => {
          let r = "",
            s = "";
          n.subscribe({
            next: e => {
              "stdout" === e.source ? r += e.text : s += e.text;
            },
            error: e => {
              if (e instanceof X) {
                const n = new X(`${r}\n${e.message}`, e.exitCode, e.command, e.args, r, s);
                t(n);
              } else {
                const n = new Error(`${r}\n${e instanceof Error ? e.message : String(e)}`);
                t(n);
              }
            },
            complete: () => e([r, s])
          });
        })) : function (e) {
          return new Promise((t, r) => {
            let n = "";
            e.subscribe({
              next: e => {
                n += e;
              },
              error: e => {
                if (e instanceof X) {
                  const t = new X(`${n}\n${e.message}`, e.exitCode, e.command, e.args, n, e.stderr);
                  r(t);
                } else {
                  const t = new Error(`${n}\n${e instanceof Error ? e.message : String(e)}`);
                  r(t);
                }
              },
              complete: () => t(n)
            });
          });
        }(ee(e, t, {
          ...(r ?? {}),
          split: !1
        }));
        var n;
      }
      var re = r(86613);
      const ne = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"],
        se = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"],
        oe = (e, t) => t.flatMap(t => se.map(r => ({
          platform: e,
          scope: "global",
          path: `${t}/${r}`
        }))),
        ie = {
          linux: [".cache/node", ".cache/yarn"],
          darwin: [".cache/node", "Library/Caches/Yarn"]
        },
        ae = e => [...ne, ...ie[e]].map(t => ({
          platform: e,
          scope: "home-dir",
          path: t
        })),
        ce = [{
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
        }, ...ae("linux"), ...oe("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), {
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
        }, ...ae("darwin"), ...oe("darwin", ["/opt/homebrew", "/usr/local"]), {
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
      function le(e = process.platform, t = U.homedir(), r = {}) {
        const n = [];
        for (const s of ce) {
          if (s.platform !== e) continue;
          if ("global" === s.scope) {
            n.push(s.path);
            continue;
          }
          const o = "bundled" === s.scope ? r[s.path] : (0, w.join)(t, s.path);
          if (o) try {
            let e;
            switch (s.scope) {
              case "home":
                e = (0, v.lstatSync)(o).isFile();
                break;
              case "home-dir":
                e = (0, v.lstatSync)(o).isDirectory();
                break;
              case "bundled":
                e = (0, v.statSync)(o).isFile();
            }
            e && n.push(o);
          } catch {}
        }
        return n;
      }