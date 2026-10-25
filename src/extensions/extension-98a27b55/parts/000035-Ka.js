async function Ka(e, n, a, t = {}) {
      const s = new Ja(e);
      let o;
      const r = new Promise((e, n) => {
        const t = setTimeout(() => {
          const e = s.requestDelivered;
          s.destroy(), n(new ja(`computer-use RPC timed out after ${a}ms`, e));
        }, a);
        o = () => clearTimeout(t);
      });
      r.catch(() => {});
      const i = async () => {
        void 0 !== t.openSession && (await t.openSession(s)), await s.writeLine(JSON.stringify(n)), s.requestDelivered = !0;
        const e = await s.readLine(a);
        return Va.parseResponse({
          line: e,
          expectedID: 1
        });
      };
      try {
        return await Promise.race([i(), r]);
      } finally {
        o?.(), s.destroy();
      }
    }
    function Wa(e) {
      return void 0 === e?.zoomId ? {} : {
        zoom_id: e.zoomId
      };
    }
    const Ha = class e {
      constructor(e, n) {
        this.mode = e, this.transport = n;
      }
      static typingCallTimeoutMs(n) {
        const a = e.typingTimeoutBaseMs + Math.ceil(Math.max(0, n) * e.typingTimeoutPerCharMs);
        return Math.max(e.defaultCallTimeoutMs, a);
      }
      static batchCallTimeoutMs(n) {
        let a = 0;
        for (const t of n.steps) {
          const n = t.arguments.value;
          a += "computer_use_typing" === t.name && "string" == typeof n ? e.typingCallTimeoutMs(n.length) : e.defaultCallTimeoutMs;
        }
        return Math.max(e.defaultCallTimeoutMs, a);
      }
      async dispose(e) {
        this.endpointDiscovery = void 0, this.activeSessionId = void 0, await this.transport.dispose?.(e);
      }
      async startControl(e) {
        const n = await this.sendLease(e, "control/start", {});
        if (void 0 !== n) {
          if (!0 !== n.ok || void 0 === n.sessionId) throw new ja("computer-use control start returned no session");
          this.activeSessionId = n.sessionId;
        }
      }
      async releaseControl(e) {
        const n = this.activeSessionId;
        void 0 !== n && (this.activeSessionId = void 0, await this.sendLease(e, "control/release", {
          sessionId: n
        }));
      }
      async sendLease(n, a, t) {
        const s = await this.exchange(n, a, () => ({
          id: 1,
          method: a,
          requestID: (0, f.randomUUID)(),
          mode: this.mode,
          ...t
        }), e.defaultCallTimeoutMs);
        if (void 0 === s.error) return s;
        if ("unsupported_request" !== s.errorCode) {
          if (void 0 !== s.errorCode) throw this.refuse(n, a, On(s.errorCode, s.error, s.escalation));
          throw new ja(s.error);
        }
        e.logger.info(n, "computer-use sidecar predates the remote-control lease; continuing without it", {
          method: a,
          transport: this.transport.id
        });
      }
      screenshot(e) {
        return this.callTool(e, "computer_use_screenshot", {});
      }
      screenshotAfterWait(e) {
        return this.callTool(e, "computer_use_screenshot", {
          compare_to_last_frame: !0
        });
      }
      zoom(e, n) {
        return this.callTool(e, "computer_use_zoom", {
          x1: n.x1,
          y1: n.y1,
          x2: n.x2,
          y2: n.y2
        });
      }
      click(e, n) {
        return this.callTool(e, "computer_use_click", {
          x: n.coordinate.x,
          y: n.coordinate.y,
          button: n.button,
          count: n.count,
          ...Wa(n)
        });
      }
      scroll(e, n) {
        return this.callTool(e, "computer_use_scroll", {
          x: n.coordinate.x,
          y: n.coordinate.y,
          direction: n.direction,
          amount: n.amount,
          ...Wa(n)
        });
      }
      move(e, n, a) {
        return this.callTool(e, "computer_use_mouse_move", {
          x: n.x,
          y: n.y,
          ...Wa(a)
        });
      }
      drag(e, n) {
        return this.callTool(e, "computer_use_drag", {
          button: n.button,
          path: n.path,
          ...Wa(n)
        });
      }
      typeText(n, a) {
        return this.callTool(n, "computer_use_typing", {
          value: a
        }, e.typingCallTimeoutMs(a.length));
      }
      pressKey(e, n) {
        return this.callTool(e, "computer_use_press_key", {
          key: n
        });
      }
      batch(n, a) {
        return this.callTool(n, "computer_use_batch", {
          steps: a.steps.map(e => ({
            name: e.name,
            arguments: e.arguments,
            ...(e.expectChange ? {
              expect_change: !0
            } : {})
          })),
          ...(a.allowDestructive ? {
            allow_destructive: !0
          } : {})
        }, e.batchCallTimeoutMs(a));
      }
      checkPermissions(e) {
        return this.callTool(e, "computer_use_check_permissions", {});
      }
      async callTool(n, a, t, s = e.defaultCallTimeoutMs) {
        const o = await this.exchange(n, a, () => {
          const e = Date.now() / 1e3;
          return {
            id: 1,
            method: "tools/call",
            requestID: (0, f.randomUUID)(),
            name: a,
            arguments: t,
            timeoutSeconds: s / 1e3,
            startedAtEpochSeconds: e,
            deadlineEpochSeconds: e + s / 1e3,
            mode: this.mode
          };
        }, s);
        if (void 0 !== o.error) {
          if (void 0 !== o.errorCode) throw this.refuse(n, a, On(o.errorCode, o.error, o.escalation));
          throw new ja(o.error);
        }
        const r = o.result;
        if (void 0 === r) throw this.refuse(n, a, On("outcome_unknown", `computer-use tool ${a} returned no result`, e.outcomeUnknownHint(a)));
        if (r.isError) {
          const e = r.message.trim(),
            t = e.length > 0 ? e : `computer-use tool ${a} reported an error`,
            s = r.structuredContent;
          if (void 0 !== s?.code) throw this.refuse(n, a, On(s.code, t, s.escalation));
          throw new ja(t);
        }
        return r;
      }
      async exchange(n, a, t, s) {
        let o;
        try {
          o = await this.ensureEndpoint(n);
        } catch (e) {
          throw this.refuseUnreachable(n, a, e);
        }
        const r = e => Ka(e, t(), s, {
          ...(void 0 !== this.transport.openSession && {
            openSession: e => this.transport.openSession(n, e)
          })
        });
        try {
          return await r(o);
        } catch (t) {
          const s = e.preDeliveryConnectionErrorCode(t);
          if (void 0 === s) throw this.refuseTransportFailure(n, a, t);
          e.logger.warn(n, "computer-use request failed; relaunching and retrying", {
            tool: a,
            transport: this.transport.id,
            errorCode: s
          });
          try {
            const e = await this.ensureEndpoint(n, !0);
            return await r(e);
          } catch (e) {
            throw this.refuseTransportFailure(n, a, e);
          }
        }
      }
      refuse(n, a, t, s) {
        return e.logger.warn(n, "computer-use tool refused", {
          tool: a,
          transport: this.transport.id,
          code: t.code,
          escalation: t.escalation.recommended
        }), new Ma(t, s);
      }
      refuseUnreachable(n, a, t) {
        return this.refuse(n, a, On("sidecar_unavailable", e.describe(t), {
          recommended: "ask_user",
          reason: 'The computer-use helper could not be started or reached, so nothing was actuated. Tell the user what the message says and ask them to check the "Cursor Computer Use" output channel; do not keep retrying on your own.'
        }), t);
      }
      refuseTransportFailure(n, a, t) {
        return t instanceof $a || t instanceof ja && t.requestDelivered ? this.refuse(n, a, On("outcome_unknown", e.describe(t), e.outcomeUnknownHint(a)), t) : this.refuseUnreachable(n, a, t);
      }
      static outcomeUnknownHint(e) {
        return "computer_use_typing" === e ? {
          recommended: "ask_user",
          reason: `The ${e} request reached the computer-use helper but no answer came back in time. Long text is entered in about 1–3 seconds and this call's deadline was scaled to its length, so the text has very likely already been typed in full — take a screenshot to confirm what is in the field, and do not retype it, which would duplicate it. If the field is unexpectedly empty the helper may be stuck; tell the user rather than retrying on your own.`
        } : {
          recommended: "use_different_tool",
          reason: `The ${e} request reached the computer-use helper but no well-formed answer came back, so the action may or may not have happened. Take a screenshot to see the current state before acting again; repeating the action blind could double a click or keystroke.`
        };
      }
      static describe(e) {
        return e instanceof Error && e.message.trim().length > 0 ? e.message : String(e);
      }
      async ensureEndpoint(e, n = !1) {
        const a = this.endpointDiscovery;
        if (void 0 !== a) return !n || a.forceLaunch ? a.promise : a.promise.then(() => this.ensureEndpoint(e, !0));
        const t = this.transport.resolveEndpoint(e, n).finally(() => {
          this.endpointDiscovery?.promise === t && (this.endpointDiscovery = void 0);
        });
        return this.endpointDiscovery = {
          forceLaunch: n,
          promise: t
        }, t;
      }
      static preDeliveryConnectionErrorCode(e) {
        if (e instanceof Error && "code" in e) return "ENOENT" === e.code || "ECONNREFUSED" === e.code ? e.code : void 0;
      }
    };
    Ha.logger = p("computer-use:rpc"), Ha.defaultCallTimeoutMs = 15e3, Ha.typingTimeoutPerCharMs = 13, Ha.typingTimeoutBaseMs = 8e3;
    let za = Ha;
    const Za = JSON.parse('{"id":"cursor","productName":"Cursor Computer Use","clientBrandName":"Cursor","companyName":"Anysphere, Inc.","executableName":"cursor-cua-sidecar.exe","pipeNamePrefix":"cursor-cua","launchTokenDirectory":["Cursor","ComputerUse"],"installRelativePath":".cursor/cursor-computer-use","pinnedSignerSubjects":["Anysphere, Inc."]}'),
      Xa = E.re({
        id: E.eu("cursor"),
        productName: E.Yj().min(1),
        clientBrandName: E.Yj().min(1),
        companyName: E.Yj().min(1),
        executableName: E.Yj().regex(/^[a-z0-9-]+\.exe$/),
        pipeNamePrefix: E.Yj().regex(/^[a-z0-9-]+$/),
        launchTokenDirectory: E.PV([E.Yj().min(1), E.Yj().min(1)]),
        installRelativePath: E.Yj().regex(/^\.cursor\/[a-z0-9-]+$/, "must be a single directory under .cursor"),
        pinnedSignerSubjects: E.YO(E.Yj().min(1)).min(1)
      });
    const Qa = function (e) {
      const n = Xa.safeParse(e);
      if (!n.success) throw new Error(`cursor-product-profile.json is not a usable Cursor product profile: ${n.error.issues.map(e => `${e.path.join(".") || "<root>"}: ${e.message}`).join("; ")}`);
      return n.data;
    }(Za);
    const et = Qa.installRelativePath.split("/"),
      nt = (0, y.promisify)(k.execFile),
      at = Qa.executableName,
      tt = _.join(".cursor", "computer-use-sidecar"),
      st = "installed.json",
      ot = _.join(...et, at),
      rt = /^[Ss]-[0-9A-Za-z-]*$/;
    function it(e) {
      return e.length >= 3 && e.length <= 256 && rt.test(e);
    }
    function mt(e = v.homedir()) {
      return _.join(e, tt);
    }
    function lt(e = v.homedir()) {
      return _.join(mt(e), at);
    }
    function ct(e) {
      const n = (e?.env ?? process.env).CUA_SERVICE_EXE;
      if (void 0 !== n && "" !== n) return {
        executablePath: _.resolve(n),
        source: "env-override"
      };
      const a = e?.homeDir ?? v.homedir();
      if (!0 !== e?.skipDownloadCache && function (e = v.homedir()) {
        const n = mt(e);
        if (!pa.existsSync(_.join(n, at))) return !1;
        try {
          const e = JSON.parse(pa.readFileSync(_.join(n, st), "utf8"));
          return "object" == typeof e && null !== e && "schemaVersion" in e && 1 === e.schemaVersion && "manifestUrl" in e && "string" == typeof e.manifestUrl && e.manifestUrl.length > 0;
        } catch {
          return !1;
        }
      }(a)) return {
        executablePath: lt(a),
        source: "download-cache"
      };
      const t = _.join(a, ot);
      return pa.existsSync(t) ? {
        executablePath: t,
        source: "dev-install"
      } : void 0;
    }
    function dt(e) {
      if (!it(e)) throw new Error(`refusing to build a pipe name from "${e}"`);
      return function (e) {
        return `\\\\.\\pipe\\${Qa.pipeNamePrefix}-${e}`;
      }(e);
    }
    async function ut() {
      const e = process.env.SystemRoot ?? String.raw`C:\Windows`,
        n = _.join(e, "System32", "whoami.exe"),
        {
          stdout: a
        } = await nt(n, ["/user", "/fo", "csv", "/nh"], {
          encoding: "utf8",
          windowsHide: !0,
          timeout: 1e4
        });
      return function (e) {
        const n = e.trim().split(",").pop()?.replace(/^"|"$/g, "") ?? "";
        if (!it(n)) throw new Error("could not determine the current user SID");
        return n;
      }(a);
    }
    const pt = require("node:perf_hooks");
    class Tt extends ja {
      constructor(e) {
        super(`computer-use sidecar refused the connection: ${e}`), this.name = "SidecarHandshakeDeniedError";
      }
    }
    const _t = Qa.launchTokenDirectory;
    function gt(e) {
      try {
        (0, pa.rmSync)(e, {
          force: !0
        });
      } catch {}
    }
    const kt = new Set(["offline", "proxy_blocked", "cdn_error", "download_corrupt", "signature_unverifiable", "install_locked", "install_failed"]);
    function ft(e) {
      return kt.has(e);
    }
    function ht(e, n, a) {
      return {
        code: e,
        message: n,
        ...(void 0 !== a && a.length > 0 ? {
          detail: a
        } : {}),
        retryable: ft(e)
      };
    }
    function vt(e) {
      const n = void 0 !== e.detail && e.detail.length > 0 ? ` (${e.detail})` : "";
      return `${Qa.productName} is unavailable [${e.code}]: ${e.message}${n}`;
    }
    class yt extends ja {
      constructor(e) {
        super(vt(e)), this.failure = e, this.name = "WindowsSidecarUnavailableError";
      }
    }
    class Et extends Error {
      constructor(e, n, a) {
        super(n), this.code = e, this.detail = a, this.name = "WindowsSidecarInstallError";
      }
      toFailure() {
        return ht(this.code, this.message, this.detail);
      }
    }
    function St(e) {
      if (!(e instanceof Error)) return String(e);
      const n = e.cause,
        a = n instanceof Error && n.message !== e.message ? `: ${n.message}` : "";
      return `${e.message}${a}`;
    }
    const Nt = p("computer-use:windows-identity");
    const It = "CURSOR_CUA_ALLOW_UNSIGNED_SIDECAR",
      Rt = new Set(["env-override", "dev-install"]);
    function wt(e) {
      return Rt.has(e);
    }
    function bt(e, n = process.env) {
      return "1" === n[It] && wt(e);
    }
    class Ct {
      constructor(e) {
        this.record = e;
      }
      verifyWelcome(e, n) {
        if (!this.record.isAlive()) throw new ja("computer-use sidecar exited; refusing to talk to whatever now holds the pipe");
        if (n !== this.record.pid) throw new ja(`computer-use sidecar identity mismatch: the pipe answered as pid ${n}, but the sidecar this client launched is pid ${this.record.pid}`);
        Nt.debug(e, "sidecar identity confirmed", {
          pid: n
        });
      }
    }
    const Ot = (0, y.promisify)(k.execFile),
      Mt = Qa.pinnedSignerSubjects;
    function Pt(e) {
      return e.trim().split(/\s+/).join(" ").toLowerCase();
    }
    function At(e) {
      const n = Pt(e);
      return 0 !== n.length && Mt.some(e => Pt(e) === n);
    }
    const Dt = /^[,;+]\s*[A-Za-z][A-Za-z0-9.-]*\s*=/,
      xt = /^[0-9A-Fa-f]{2}$/;
    function Ut(e, n) {
      let a = "",
        t = n;
      for (; t < e.length;) {
        const n = e[t];
        if ('"' === n) {
          if ('"' === e[t + 1]) {
            a += '"', t += 2;
            continue;
          }
          return {
            value: a,
            index: t + 1
          };
        }
        "\\" === n && t + 1 < e.length ? (a += e[t + 1], t += 2) : (a += n, t += 1);
      }
      return {
        value: a,
        index: t
      };
    }
    function Ft(e, n) {
      let a = "",
        t = n;
      for (; t < e.length;) {
        const n = e[t];
        if ("\\" !== n) {
          if (("," === n || ";" === n || "+" === n) && Dt.test(e.slice(t))) break;
          a += n, t += 1;
        } else {
          const {
            text: n,
            next: s
          } = Lt(e, t);
          a += n, t = s;
        }
      }
      return {
        value: a.trim(),
        index: t
      };
    }
    function Lt(e, n) {
      const a = [];
      let t = n;
      for (; "\\" === e[t] && xt.test(e.slice(t + 1, t + 3));) a.push(Number.parseInt(e.slice(t + 1, t + 3), 16)), t += 3;
      return a.length > 0 ? {
        text: Buffer.from(a).toString("utf8"),
        next: t
      } : t + 1 < e.length ? {
        text: e[t + 1],
        next: t + 2
      } : {
        text: "",
        next: t + 1
      };
    }
    function Bt(e) {
      const n = function (e) {
          const n = [],
            a = e.length;
          let t = 0;
          for (; t < a;) {
            for (; t < a && " " === e[t];) t += 1;
            const s = e.indexOf("=", t);
            if (s < 0) break;
            const o = e.slice(t, s).trim();
            for (t = s + 1; t < a && " " === e[t];) t += 1;
            let r;
            if ('"' === e[t]) for ({
              value: r,
              index: t
            } = Ut(e, t + 1); t < a && !Dt.test(e.slice(t));) t += 1;else ({
              value: r,
              index: t
            } = Ft(e, t));
            o.length > 0 && n.push({
              type: o,
              value: r
            }), t < a && (t += 1);
          }
          return n;
        }(e).find(e => "CN" === e.type.toUpperCase()),
        a = n?.value.trim();
      return void 0 === a || 0 === a.length ? void 0 : a;
    }
    const Gt = "CURSOR_CUA_SIGNER_TARGET";
    async function qt(e) {
      const {
        args: n,
        env: a
      } = function (e) {
        const n = ['$ErrorActionPreference = "Stop"', `$target = $env:${Gt}`, 'if ([string]::IsNullOrEmpty($target)) { throw "no signer target" }', "$signature = Get-AuthenticodeSignature -LiteralPath $target", '$subject = ""', '$commonName = ""', "if ($signature.SignerCertificate) {", "  $subject = $signature.SignerCertificate.Subject", "  $commonName = $signature.SignerCertificate.GetNameInfo([System.Security.Cryptography.X509Certificates.X509NameType]::SimpleName, $false)", "}", "[Console]::Out.Write((ConvertTo-Json -Compress ([ordered]@{", "  status = $signature.Status.ToString()", "  subject = $subject", "  commonName = $commonName", "  message = $signature.StatusMessage", "})))"].join("\n");
        return {
          args: ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", Buffer.from(n, "utf16le").toString("base64")],
          env: {
            ...process.env,
            [Gt]: e
          }
        };
      }(e);
      let t, s;
      try {
        ({
          stdout: t
        } = await Ot(function () {
          const e = process.env.SystemRoot ?? String.raw`C:\Windows`;
          return _.join(e, "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
        }(), [...n], {
          encoding: "utf8",
          windowsHide: !0,
          timeout: 1e4,
          env: a
        }));
      } catch (e) {
        return {
          kind: "unverifiable",
          detail: e instanceof Error ? e.message : String(e)
        };
      }
      try {
        s = JSON.parse(t);
      } catch {
        return {
          kind: "unverifiable",
          detail: "signature report was not JSON"
        };
      }
      return function (e) {
        const n = "string" == typeof e.status ? e.status : "",
          a = "string" == typeof e.subject ? e.subject : "",
          t = "string" == typeof e.commonName ? e.commonName.trim() : "",
          s = "string" == typeof e.message && e.message.length > 0 ? e.message : n || "no signature status";
        if ("Valid" !== n) return {
          kind: "unsigned",
          detail: s
        };
        const o = t.length > 0 ? t : Bt(a) ?? a;
        if (0 === o.length) return {
          kind: "unverifiable",
          detail: "valid signature with no subject"
        };
        return At(o) ? {
          kind: "trusted",
          subject: o
        } : {
          kind: "untrusted-signer",
          subject: o
        };
      }(s);
    }
    const jt = p("computer-use:windows-transport");
    function $t(e) {
      return (0, k.spawn)(e, [], {
        stdio: ["ignore", "ignore", "pipe"],
        windowsHide: !0
      });
    }
    class Yt {
      constructor(e = {}) {
        this.id = "named-pipe", this.lastSessionAt = 0, this.retiring = Promise.resolve(), this.disposed = !1, this.resolvePipeName = e.resolvePipeName ?? (async () => dt(await this.ensureUserSid())), this.resolveTokenPath = e.resolveTokenPath ?? (async () => function (e, n) {
          if (!it(e)) throw new Error(`refusing to build a token path from "${e}"`);
          return _.join(n, ..._t, `cua-launch-${e}.token`);
        }(await this.ensureUserSid(), function (e = process.env, n = v.homedir()) {
          const a = e.LOCALAPPDATA;
          return void 0 !== a && "" !== a ? a : _.join(n, "AppData", "Local");
        }())), this.resolveExecutable = e.resolveExecutable ?? ct, this.spawnSidecar = e.spawnSidecar ?? $t, this.verifySigner = e.verifySigner ?? qt, this.clientImagePath = e.clientImagePath ?? process.execPath, this.env = e.env ?? process.env, this.keepAliveIntervalMs = e.keepAliveIntervalMs ?? 45e3;
      }
      async resolveEndpoint(e, n) {
        this.throwIfDisposed();
        const a = this.active;
        if (!n && void 0 !== a && Ht(a.child)) return a.pipeName;
        this.retire(e);
        const t = this.launch(e);
        let s;
        this.launching = t;
        try {
          s = await t;
        } finally {
          this.launching === t && (this.launching = void 0);
        }
        if (this.disposed) throw await this.retireAndTrack(e, s), new ja("computer-use sidecar was shut down while it was starting");
        return this.active = s, this.scheduleKeepAlive(e, s), s.pipeName;
      }
      scheduleKeepAlive(e, n) {
        this.cancelKeepAlive(), this.keepAliveIntervalMs <= 0 || (this.keepAlive = setTimeout(() => {
          this.keepAlive = void 0, this.keepAliveTick(e, n);
        }, this.keepAliveIntervalMs), this.keepAlive.unref());
      }
      cancelKeepAlive() {
        void 0 !== this.keepAlive && (clearTimeout(this.keepAlive), this.keepAlive = void 0);
      }
      async keepAliveTick(e, n) {
        if (!this.disposed && this.active === n && Ht(n.child)) {
          if (Date.now() - this.lastSessionAt >= this.keepAliveIntervalMs) try {
            await Ka(n.pipeName, {
              id: 1,
              method: "ping"
            }, 5e3, {
              openSession: a => Jt(e, n, a)
            });
          } catch (a) {
            jt.debug(e, "computer-use sidecar keep-alive ping failed", {
              pid: n.child.pid,
              error: a instanceof Error ? a.message : String(a)
            });
          }
          this.disposed || this.active !== n || this.scheduleKeepAlive(e, n);
        }
      }
      async openSession(e, n) {
        const a = this.active;
        if (void 0 === a) throw new ja("computer-use sidecar has no launch binding; refusing to connect");
        this.lastSessionAt = Date.now();
        try {
          await Jt(e, a, n);
        } catch (n) {
          throw n instanceof Tt && (jt.warn(e, "computer-use sidecar denied the handshake; dropping this launch binding", {
            pid: a.child.pid
          }), this.retire(e, a)), n;
        }
      }
      async dispose(e) {
        var n, a;
        this.disposed = !0, this.cancelKeepAlive(), Wt(this.pendingChild), await (n = this.teardown(e), a = 2500, new Promise(e => {
          const t = setTimeout(e, a);
          n.then(() => {
            clearTimeout(t), e();
          }, () => {
            clearTimeout(t), e();
          });
        }));
      }
      async teardown(e) {
        const n = this.launching;
        void 0 !== n && (await n.then(n => this.retireAndTrack(e, n), () => {})), this.retire(e), await this.retiring;
      }
      async launch(e) {
        const n = new Vt();
        await this.retiring, this.throwIfPredecessorLingers();
        const a = await this.resolveExecutable();
        if (n.mark("executable"), this.throwIfDisposed(), void 0 === a) throw new ja("The Cursor Computer Use sidecar was not found. It is downloaded from the release CDN on Windows; set CUA_SERVICE_EXE to point at a custom build.");
        const t = await this.verifySigner(a.executablePath);
        n.mark("sidecarSigner");
        const s = "trusted" === (await this.resolveClientVerdict()).kind ? "enforce" : "audit";
        n.mark("clientSigner"), function (e, n) {
          if ("trusted" === n.verdict.kind) return;
          const a = function (e) {
              switch (e.kind) {
                case "trusted":
                  return `signed by ${e.subject}`;
                case "untrusted-signer":
                  return `signed by ${e.subject}, not "Anysphere, Inc."`;
                case "unsigned":
                  return `not validly signed (${e.detail})`;
                case "unverifiable":
                  return `could not be verified (${e.detail})`;
              }
            }(n.verdict),
            t = void 0 !== n.source && wt(n.source);
          if (void 0 !== n.source && bt(n.source, n.env)) Nt.warn(e, `DEVELOPER OVERRIDE: launching an unpinned computer-use sidecar because ${It}=1 is set; this never applies to a downloaded sidecar`, {
            imagePath: n.imagePath,
            source: n.source,
            verdict: a
          });else {
            if ("enforce" === n.policy) {
              const e = t ? `; for development only, start Cursor with ${It}=1 in its environment to launch it anyway (logged on every launch; never honoured for a downloaded release)` : "";
              throw new yt(ht("unsigned_sidecar", `refusing to launch the computer-use sidecar: ${n.imagePath} is ${a}${e}`));
            }
            Nt.warn(e, "AUDIT-ONLY: launching an unpinned computer-use sidecar because this client is not itself pinned-signed", {
              imagePath: n.imagePath,
              verdict: a
            });
          }
        }(e, {
          imagePath: a.executablePath,
          verdict: t,
          policy: s,
          source: a.source,
          env: this.env
        }), this.throwIfDisposed();
        const o = await this.resolvePipeNameOrThrow(),
          r = await this.resolveTokenPath();
        this.throwIfDisposed();
        const i = (0, f.randomBytes)(32).toString("hex");
        let m;
        !function (e, n) {
          if (!function (e) {
            return 64 === e.length && /^[0-9a-f]+$/.test(e);
          }(n)) throw new Error("refusing to write a malformed launch token");
          (0, pa.mkdirSync)(_.dirname(e), {
            recursive: !0
          }), (0, pa.rmSync)(e, {
            force: !0
          }), (0, pa.writeFileSync)(e, n, {
            encoding: "utf8",
            flag: "wx",
            mode: 384
          });
        }(r, i), n.mark("binding"), jt.info(e, "launching computer-use sidecar", {
          source: a.source,
          policy: s,
          ...("trusted" !== t.kind && bt(a.source, this.env) && {
            developerOverride: It
          })
        });
        try {
          const e = this.spawnSidecar(a.executablePath);
          this.pendingChild = e, m = {
            pipeName: o,
            token: i,
            tokenPath: r,
            child: e,
            verifier: new Ct({
              pid: zt(e),
              isAlive: () => Ht(e)
            })
          };
        } catch (e) {
          throw gt(r), Wt(this.pendingChild), this.pendingChild = void 0, e;
        }
        try {
          await this.waitForListening(e, m.child, o), n.mark("listening");
          const a = await Ka(o, {
            id: 1,
            method: "ping"
          }, 5e3, {
            openSession: n => Jt(e, m, n)
          });
          if (n.mark("handshakePing"), !("ok" in a)) throw new ja("computer-use sidecar did not answer a handshaken ping after launch");
          jt.info(e, "computer-use sidecar launched", {
            pid: m.child.pid,
            ...n.report()
          });
        } catch (n) {
          throw await this.retireAndTrack(e, m), n;
        } finally {
          this.pendingChild = void 0;
        }
        return m;
      }
      throwIfPredecessorLingers() {
        const e = this.lingering;
        if (void 0 !== e) {
          if (Ht(e)) throw new ja(`a previous computer-use sidecar (pid ${e.pid ?? "unknown"}) did not exit and may still hold the pipe; not starting another until it does`);
          this.lingering = void 0;
        }
      }
      throwIfDisposed() {
        if (this.disposed) throw new ja("computer-use sidecar transport has been shut down");
      }
      waitForListening(e, n, a) {
        return new Promise((t, s) => {
          let o = !1,
            r = "";
          const i = e => {
              o || (o = !0, clearTimeout(m), void 0 === e ? t() : s(e));
            },
            m = setTimeout(() => i(new ja("computer-use sidecar did not report that it was listening in time")), 15e3),
            l = n.stderr;
          null !== l ? (l.setEncoding("utf8"), l.on("data", n => {
            r += n;
            let t = r.indexOf("\n");
            for (; t >= 0;) {
              const n = r.slice(0, t).trimEnd();
              r = r.slice(t + 1), t = r.indexOf("\n"), 0 !== n.length && (jt.debug(e, "sidecar", {
                line: n
              }), o || (n.includes(`listening on ${a}`) ? i() : n.includes("possible squatter") ? i(new ja(`another process already owns ${a}; the computer-use sidecar refused to start. Sign out of other sessions or restart the machine rather than retrying.`)) : n.includes("refusing to listen without a launch binding") && i(new ja("the computer-use sidecar rejected its launch token file; check the permissions on %LOCALAPPDATA%\\Cursor\\ComputerUse"))));
            }
          }), n.once("error", e => i(function (e) {
            return new ja(`computer-use sidecar failed to start: ${e instanceof Error ? e.message : String(e)}`);
          }(e))), n.once("exit", e => i(new ja(`computer-use sidecar exited with code ${e ?? "unknown"} before it began listening`)))) : i(new ja("computer-use sidecar was spawned without a stderr pipe; its launch cannot be verified"));
        });
      }
      ensureUserSid() {
        return this.userSid ??= ut().catch(e => {
          throw this.userSid = void 0, e;
        });
      }
      resolveClientVerdict() {
        return this.clientVerdict ??= this.verifySigner(this.clientImagePath).catch(e => {
          throw this.clientVerdict = void 0, e;
        });
      }
      async resolvePipeNameOrThrow() {
        try {
          return await this.resolvePipeName();
        } catch (e) {
          throw new ja(`computer-use could not resolve the sidecar pipe name: ${e instanceof Error ? e.message : String(e)}`);
        }
      }
      retire(e, n) {
        const a = this.active;
        void 0 !== a && (void 0 === n || n === a ? (this.active = void 0, this.cancelKeepAlive(), this.retiring = this.retiring.catch(() => {}).then(() => this.retireAndTrack(e, a)).catch(n => {
          Kt(() => jt.error(e, "computer-use sidecar retirement failed; it may still hold the pipe", {
            pid: a.child.pid,
            error: n
          }));
        })) : jt.debug(e, "ignoring a retirement for a superseded binding", {
          pid: n.child.pid
        }));
      }
      async retireAndTrack(e, n) {
        gt(n.tokenPath), (await function (e) {
          if (!Ht(e)) return Promise.resolve(!0);
          return new Promise(n => {
            let a,
              t,
              s = !1;
            const o = e => {
              s || (s = !0, void 0 !== a && clearTimeout(a), void 0 !== t && clearTimeout(t), n(e));
            };
            e.once("exit", () => o(!0));
            try {
              e.kill();
            } catch {
              return void o(!1 === Ht(e));
            }
            a = setTimeout(() => {
              try {
                e.kill("SIGKILL");
              } catch {}
            }, 2e3), t = setTimeout(() => o(!1), 3e3);
          });
        }(n.child)) || (this.lingering = n.child, Kt(() => jt.warn(e, "computer-use sidecar did not exit within the retirement window", {
          pid: n.child.pid
        })));
      }
    }
    class Vt {
      constructor() {
        this.started = pt.performance.now(), this.last = this.started, this.phases = {};
      }
      mark(e) {
        const n = pt.performance.now();
        this.phases[e] = Math.round(n - this.last), this.last = n;
      }
      report() {
        return {
          totalMs: Math.round(pt.performance.now() - this.started),
          phasesMs: {
            ...this.phases
          }
        };
      }
    }
    async function Jt(e, n, a) {
      await a.writeLine(function (e) {
        const n = JSON.stringify({
          cua: "hello",
          version: 1,
          token: e
        });
        if (Buffer.byteLength(n, "utf8") > 512) throw new ja("computer-use handshake frame exceeded the size limit");
        return n;
      }(n.token));
      const t = await a.readLine(5e3);
      n.verifier.verifyWelcome(e, function (e) {
        let n;
        try {
          n = JSON.parse(e.toString("utf8"));
        } catch {
          throw new ja("computer-use handshake reply is not valid JSON");
        }
        const a = da.safeParse(n);
        if (!a.success) throw new ja("computer-use handshake reply is malformed");
        if ("denied" === a.data.cua) throw new Tt(a.data.reason);
        if (1 !== a.data.version) throw new ja(`computer-use sidecar speaks handshake version ${a.data.version}, expected 1`);
        return a.data.pid;
      }(t));
    }
    function Kt(e) {
      try {
        e();
      } catch {}
    }
    function Wt(e) {
      if (void 0 !== e && Ht(e)) try {
        e.kill();
      } catch {}
    }
    function Ht(e) {
      return null === e.exitCode && null === e.signalCode;
    }
    function zt(e) {
      if (void 0 === e.pid) throw new ja("computer-use sidecar could not be started (no process id)");
      return e.pid;
    }
    class Zt extends za {
      constructor(e, n) {
        super(e, new Yt(n));
      }
      static isInstalled() {
        return void 0 !== ct();
      }
    }
    const Xt = {
        platform: "darwin",
        isInstalled: () => qa.isInstalled(),
        create: e => new qa(e)
      },
      Qt = {
        platform: "win32",
        isInstalled: () => Zt.isInstalled(),
        create: e => new Zt(e)
      };
    const es = require("node:stream/promises"),
      ns = require("node:stream"),
      as = require("node:timers/promises");
    var ts = a(1641);