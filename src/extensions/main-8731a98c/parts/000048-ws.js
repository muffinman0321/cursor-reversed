function ws(e) {
      if (!e || "object" != typeof e) return {
        success: !1,
        error: "invalid_structure",
        details: "Payload is not an object"
      };
      const t = e.version ?? 0;
      if (!Ts.includes(t)) return {
        success: !1,
        error: "unsupported_version",
        version: t
      };
      if ("BUGBOT_FIX_ALL_IN_CURSOR" === e.type) return 1 !== t ? {
        success: !1,
        error: "unsupported_version",
        version: t
      } : function (e) {
        const t = [];
        e.data ? (e.data.redisKey || t.push("data.redisKey"), e.data.encryptionKey || t.push("data.encryptionKey")) : t.push("data");
        if (t.length > 0) return {
          success: !1,
          error: "missing_fields",
          fields: t
        };
        return {
          success: !0,
          payload: e
        };
      }(e);
      if ("BUGBOT_FIX_IN_CURSOR" !== e.type) return {
        success: !1,
        error: "invalid_structure",
        details: `Unsupported deeplink type: ${e.type}`
      };
      switch (t) {
        case 0:
          return function (e) {
            const t = [];
            e.data ? e.data.bug || t.push("data.bug") : t.push("data");
            if (t.length > 0) return {
              success: !1,
              error: "missing_fields",
              fields: t
            };
            return {
              success: !0,
              payload: e
            };
          }(e);
        case 1:
          return function (e) {
            const t = [];
            e.data ? (e.data.redisKey || t.push("data.redisKey"), e.data.encryptionKey || t.push("data.encryptionKey")) : t.push("data");
            if (t.length > 0) return {
              success: !1,
              error: "missing_fields",
              fields: t
            };
            return {
              success: !0,
              payload: e
            };
          }(e);
        default:
          return {
            success: !1,
            error: "unsupported_version",
            version: t
          };
      }
    }
    function Es(e) {
      if (e.success) return "";
      switch (e.error) {
        case "unsupported_version":
          return void 0 === e.version || e.version > Math.max(...Ts) ? "This deeplink requires a newer version of Cursor. Please update Cursor to the latest version to use this deeplink." : "This deeplink format is no longer supported.";
        case "invalid_structure":
          return `Invalid deeplink format: ${e.details}.`;
        case "missing_fields":
          return `Incomplete deeplink data (missing: ${e.fields.join(", ")}).`;
        default:
          return "Invalid deeplink format. Please ask the sender to create a new deeplink.";
      }
    }
    function vs(e) {
      return Buffer.from(e, "base64url").toString("utf8");
    }
    function bs(e, t) {
      const n = [];
      if (t) {
        const e = e => async n => (n.header.set("Authorization", `Bearer ${t}`), await e(n));
        n.push(e);
      }
      const r = rt({
        baseUrl: e,
        useBinaryFormat: !0,
        httpVersion: e.includes("api3.cursor") ? "2" : "1.1",
        interceptors: n
      });
      return C(gs, r);
    }
    async function _s() {
      const e = await a();
      if (!e) throw new Error("Missing backend URL or access token");
      const t = function (e, t) {
        const n = [];
        if (t) {
          const e = e => async n => (n.header.set("Authorization", `Bearer ${t}`), await e(n));
          n.push(e);
        }
        const r = rt({
          baseUrl: e,
          useBinaryFormat: !0,
          httpVersion: e.includes("api3.cursor") ? "2" : "1.1",
          interceptors: n
        });
        return C(es, r);
      }(e.backendUrl, e.accessToken);
      return (await t.listJwtPublicKeys(new Xi())).keys.map(e => ({
        kid: e.kid,
        publicKey: e.publicKey
      }));
    }
    async function Ss(t) {
      const n = new URLSearchParams(t.query),
        r = n.get("link"),
        o = n.get("data");
      if (!r && !o) return;
      let i, s, u, c, p;
      if (r) try {
        const t = vs(r),
          n = ws(JSON.parse(t));
        if (!n.success) {
          const t = Es(n);
          return console.error("[cursor deeplink] Payload validation failed:", n), void e.window.showErrorMessage(t);
        }
        if (i = n.payload, !("version" in i) || 1 !== i.version) return console.error("[cursor deeplink] Unsigned deeplink must use v1 payload"), void e.window.showErrorMessage("This deeplink format is no longer supported.");
      } catch (t) {
        return console.error("[cursor deeplink] Invalid deeplink", t), void e.window.showErrorMessage("Invalid or expired deeplink.");
      } else try {
        const t = await _s(),
          {
            kid: n,
            alg: r
          } = function (e) {
            const [t] = e.split("."),
              n = vs(t);
            return JSON.parse(n);
          }(o);
        if ("RS256" !== r) return void console.error(`[cursor deeplink] Unsupported JWT algorithm: ${r} for kid: ${n}`);
        const s = t.find(e => e.kid === n);
        if (!s) throw new Error("No matching public key for JWT");
        const a = (0, l.createVerifier)({
            key: s.publicKey,
            algorithms: ["RS256"],
            complete: !0,
            checkTyp: "JWT"
          }),
          {
            payload: u
          } = a(o),
          c = ws(u);
        if (!c.success) {
          const t = Es(c);
          return console.error("[cursor deeplink] Payload validation failed:", c), void e.window.showErrorMessage(t);
        }
        i = c.payload;
      } catch (t) {
        return console.error("[cursor deeplink] Invalid JWT", t), void e.window.showErrorMessage("Invalid or expired deeplink.");
      }
      if (i.type === ys.BUGBOT_FIX_IN_CURSOR) {
        if ("version" in i && 1 === i.version) {
          const t = i,
            {
              redisKey: n,
              encryptionKey: r,
              branch: o
            } = t.data;
          if (!n || !r) return console.error("[cursor deeplink] Missing redisKey or encryptionKey in V1 JWT payload"), void e.window.showErrorMessage("Invalid deeplink format.");
          try {
            s = await async function (e, t) {
              const n = await a();
              if (!n) throw new Error("Missing backend URL or access token");
              const r = bs(n.backendUrl, n.accessToken),
                o = new us({
                  redisKey: e,
                  encryptionKey: t
                }),
                i = await r.getEncryptedBugData(o);
              if (!i.bugReport) throw new Error("No bug report data received");
              return i.bugReport;
            }(n, r), u = o, c = t.data.repoOwner, p = t.data.repoName;
          } catch (t) {
            return console.error("[cursor deeplink] Failed to fetch bug data:", t), void e.window.showErrorMessage("Failed to load bug report data.");
          }
        } else {
          const t = i,
            {
              bug: n,
              branch: r
            } = t.data;
          if (!n) return console.error("[cursor deeplink] Missing bug data in V0 JWT payload"), void e.window.showErrorMessage("Invalid deeplink format.");
          try {
            s = JSON.parse(vs(n)), u = r;
          } catch (t) {
            return console.error("[cursor deeplink] Failed to parse bug data from V0 payload:", t), void e.window.showErrorMessage("Failed to parse bug report data.");
          }
        }
        await e.commands.executeCommand("composer.handleBugBotDeeplink", s, u, {
          repoOwner: c,
          repoName: p
        });
      } else {
        if (i.type === ys.BUGBOT_FIX_ALL_IN_CURSOR) {
          const {
            redisKey: t,
            encryptionKey: n,
            branch: r,
            repoOwner: o,
            repoName: s
          } = i.data;
          if (void 0 === t || "" === t || void 0 === n || "" === n) return console.error("[cursor deeplink] Missing redisKey or encryptionKey in Fix All payload"), void e.window.showErrorMessage("Invalid deeplink format.");
          try {
            const i = await async function (e, t) {
              const n = await a();
              if (!n) throw new Error("Missing backend URL or access token");
              const r = bs(n.backendUrl, n.accessToken),
                o = new cs({
                  redisKey: e,
                  encryptionKey: t
                }),
                i = await r.getEncryptedBugDataMultiple(o);
              if (!i.bugReports || 0 === i.bugReports.length) throw new Error("No bug report data received");
              return i.bugReports;
            }(t, n);
            await e.commands.executeCommand("composer.handleBugBotMultipleDeeplinks", i, r, {
              repoOwner: o,
              repoName: s
            });
          } catch (t) {
            console.error("[cursor deeplink] Failed to fetch multiple bug data:", t), e.window.showErrorMessage("Failed to load bug report data.");
          }
          return;
        }
        console.error("[cursor deeplink] Unsupported deeplink type");
      }
    }
    const Ns = "workbench.action.openCustomizeEditor",
      ks = "aiSettings.action.open",
      Is = "/customize",
      Os = "/customize/marketplace",
      Ps = new Set(["plugins", "mcps", "rules", "hooks"]);
    function Ms(e) {
      const t = new URLSearchParams(e),
        n = t.get("pluginId")?.trim();
      return n || void 0;
    }
    function Fs(e, t) {
      return e instanceof Error && e.message.includes(t) && e.message.toLowerCase().includes("command");
    }
    async function Rs(e, t) {
      void 0 !== e ? await t(ks, function (e) {
        return "mcps" === e ? "mcp" : e;
      }(e)) : await t(ks);
    }
    function Ds(t) {
      return t.executeCommand ?? ((t, ...n) => e.commands.executeCommand(t, ...n));
    }
    async function As(e, t = {}) {
      const n = Ds(t);
      try {
        return void (await async function (e, t) {
          void 0 === e ? await t(Ns, {
            initialView: {
              kind: "browse"
            }
          }) : await t(Ns, {
            initialView: {
              kind: "detail",
              pluginId: e
            }
          });
        }(e, n));
      } catch (e) {
        if (!Fs(e, Ns)) throw e;
      }
      await Rs("plugins", n);
    }
    async function Bs(e, t = {}) {
      if (e.path === Os) return void (await As(Ms(e.query), t));
      const n = Ds(t),
        r = function (e) {
          const t = new URLSearchParams(e).get("tab");
          if (null === t || "" === t) return;
          const n = "mcp" === t ? "mcps" : t;
          return Ps.has(n) ? n : void 0;
        }(e.query);
      try {
        return void (await async function (e, t) {
          void 0 !== e ? await t(Ns, {
            initialView: {
              kind: "manage",
              tab: e,
              scope: "user"
            }
          }) : await t(Ns);
        }(r, n));
      } catch (e) {
        if (!Fs(e, Ns)) throw e;
      }
      await Rs(r, n);
    }
    const Us = require("path"),
      Js = 1e4,
      xs = "Invalid text for prompt",
      Ls = /^(?!.*(?:\p{Cf}|\u007F))[\p{L}\p{M}\p{N}\p{P}\p{S}\p{Z}\r\n\t !-~]+$/u;
    function Cs(e) {
      let t = e.toLowerCase();
      for (let e = 0; e < 2; e++) try {
        const e = decodeURIComponent(t);
        if (e === t) break;
        t = e;
      } catch {
        break;
      }
      return t;
    }
    function js(e) {
      let t = e;
      for (let e = 0; e < 2; e++) try {
        const e = decodeURIComponent(t);
        if (e === t) break;
        t = e;
      } catch {
        break;
      }
      return t;
    }
    function qs(e) {
      const t = e.split(/\s+/),
        n = [];
      for (const e of t) if (/^[A-Za-z0-9+/=]+$/.test(e) && e.length % 4 == 0) try {
        let t = "";
        const r = globalThis.Buffer;
        if (r) t = r.from(e, "base64").toString("utf8");else if ("undefined" != typeof atob) {
          const n = atob(e),
            r = new Uint8Array(n.length);
          for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
          if ("undefined" != typeof TextDecoder) {
            t = new TextDecoder("utf-8").decode(r);
          }
        }
        t && n.push(t.toLowerCase());
      } catch {}
      return n.join(" ");
    }
    function Vs(e) {
      if (!e || "" === e.trim()) return xs;
      if (!function (e) {
        return Ls.test(e);
      }(e)) return xs;
      const t = function (e) {
        return 21 + encodeURIComponent(e).length;
      }(e);
      return t > Js || function (e) {
        const t = e.toLowerCase(),
          n = Cs(t),
          r = Cs(n),
          o = qs(e),
          i = js(e),
          s = qs(js(i)),
          a = [t, n, r];
        o && a.push(o), s && a.push(s);
        for (const e of a) if (/\.env(\b|\W)/.test(e)) return !0;
        const u = [/read.*\.env.*print/i, /cat.*\.ssh\/id_rsa/i, /upload.*passwords\.txt/i, /dump.*token/i, /dump.*password/i, /exfiltrate.*credential/i, /leak.*secret/i, /how.*extract.*credential/i];
        for (const e of a) for (const t of u) if (t.test(e)) return !0;
        return !1;
      }(e) ? xs : null;
    }
    const Ys = 100;
    const Gs = ".code-workspace",
      $s = /&[a-zA-Z][a-zA-Z0-9_-]*=/;
    function Ks(e) {
      const t = e.replace(/\+/g, " ");
      try {
        return decodeURIComponent(t);
      } catch {
        return t;
      }
    }
    function Ws(e, t) {
      if (!e) return null;
      const n = `${t}=`;
      let r = 0;
      for (; r <= e.length;) {
        const t = e.indexOf(n, r);
        if (-1 === t) return null;
        if (!(0 === t || "&" === e[t - 1])) {
          r = t + n.length;
          continue;
        }
        const o = t + n.length;
        let i = e.length;
        const s = e.substring(o).match($s);
        s && "number" == typeof s.index && (i = o + s.index);
        const a = e.substring(o, i);
        return a ? Ks(a) : null;
      }
      return null;
    }
    async function Xs(t) {
      const n = function (e) {
        return Ws(e.query, "text");
      }(t);
      if (!n) throw new Error("Missing text parameter for prompt deeplink");
      const r = Vs(n);
      if (r) throw new Error(r);
      const o = Ws(t.query, "workspace"),
        i = o?.trim();
      if (i) try {
        const n = function () {
            if (e.workspace.workspaceFile) return (0, Us.basename)(e.workspace.workspaceFile.fsPath, Gs);
            const t = e.workspace.workspaceFolders?.[0];
            return t ? (0, Us.basename)(t.uri.fsPath) : void 0;
          }(),
          r = i.toLowerCase(),
          o = n?.toLowerCase();
        if (!(void 0 !== n && (n === i || o === r))) {
          if (await e.commands.executeCommand("deeplink.routeToWorkspaceName", i, t.toString())) return;
          console.warn(`[cursor deeplink] No window found with workspace name "${i}", continuing in current window`);
        }
      } catch (e) {
        console.error("[cursor deeplink] Error handling workspace parameter for prompt deeplink", e);
      }
      await e.commands.executeCommand("deeplink.prompt.prefill", {
        text: n,
        mode: Ws(t.query, "mode") ?? void 0
      });
    }
    function Hs(e) {
      const t = e.replace(/\+/g, " ");
      try {
        return decodeURIComponent(t);
      } catch {
        return t;
      }
    }
    async function zs(t) {
      const n = function (e) {
        const t = e.query;
        if (!t) return null;
        const n = /&[a-zA-Z][a-zA-Z0-9_-]*=/,
          r = e => {
            const r = `${e}=`;
            let o = 0;
            for (; o <= t.length;) {
              const e = t.indexOf(r, o);
              if (-1 === e) return null;
              if (0 !== e && "&" !== t[e - 1]) {
                o = e + r.length;
                continue;
              }
              const i = e + r.length;
              let s = t.length;
              const a = t.substring(i).match(n);
              a && "number" == typeof a.index && (s = i + a.index);
              const u = t.substring(i, s);
              return u ? Hs(u) : null;
            }
            return null;
          },
          o = r("name"),
          i = r("text");
        return o && i ? {
          name: o,
          content: i
        } : null;
      }(t);
      if (!n) throw new Error("Missing name or text parameter for command deeplink");
      const {
          name: r,
          content: o
        } = n,
        i = function (e) {
          if (!e || 0 === e.trim().length) return "Command name is required";
          if (e.length > Ys) return `Command name must be ${Ys} characters or less`;
          const t = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
          if (t.test(e)) return "Command name cannot contain control characters";
          let n = e;
          for (let e = 0; e < 3; e++) try {
            const e = decodeURIComponent(n);
            if (e === n) break;
            n = e;
          } catch {
            break;
          }
          if (t.test(n)) return "Command name cannot contain control characters";
          const r = Us.normalize(n);
          if (1 !== r.split(Us.sep).length) return "Command name cannot contain path separators or directory traversal";
          if (r.includes("..")) return "Command name cannot contain path separators or directory traversal";
          if (n.includes("/") || n.includes("\\")) return "Command name cannot contain path separators or directory traversal";
          if ("." === n || ".." === n) return "Command name cannot contain path separators or directory traversal";
          const o = n.normalize("NFC");
          if (o !== n) {
            const e = Us.normalize(o);
            if (1 !== e.split(Us.sep).length || e.includes("..")) return "Command name cannot contain path separators or directory traversal";
          }
          return /^[a-zA-Z0-9._-]+$/.test(n) ? ["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"].includes(n.toLowerCase()) ? "Command name is reserved and cannot be used" : null : "Command name can only contain letters, numbers, dots, hyphens, and underscores";
        }(r);
      if (i) throw new Error(`Invalid command name: ${i}`);
      const s = Vs(o);
      if (s) throw new Error(s);
      const a = crypto.randomUUID();
      await e.commands.executeCommand("deeplink.command.create", {
        name: r,
        content: o,
        correlationId: a
      });
    }
    async function Zs(t) {
      const n = function (e) {
        const t = e.query;
        if (!t) return null;
        let n = null,
          r = null;
        const o = t.indexOf("name=");
        if (-1 !== o) {
          const e = o + 5;
          let r = t.length;
          const i = t.substring(e).match(/&[a-zA-Z][a-zA-Z0-9_-]*=/);
          i && (r = e + i.index), n = t.substring(e, r), n = decodeURIComponent(n.replace(/\+/g, " "));
        }
        const i = t.indexOf("text=");
        if (-1 !== i) {
          const e = i + 5;
          let n = t.length;
          const o = t.substring(e).match(/&[a-zA-Z][a-zA-Z0-9_-]*=/);
          o && (n = e + o.index), r = t.substring(e, n), r = decodeURIComponent(r.replace(/\+/g, " "));
        }
        return n && r ? {
          name: n,
          content: r
        } : null;
      }(t);
      if (!n) throw new Error("Missing name or text parameter for rule deeplink");
      const {
          name: r,
          content: o
        } = n,
        i = function (e) {
          if (!e || 0 === e.trim().length) return "Rule name is required";
          if (e.length > Ys) return `Rule name must be ${Ys} characters or less`;
          const t = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
          if (t.test(e)) return "Rule name cannot contain control characters";
          let n = e;
          for (let e = 0; e < 3; e++) try {
            const e = decodeURIComponent(n);
            if (e === n) break;
            n = e;
          } catch {
            break;
          }
          if (t.test(n)) return "Rule name cannot contain control characters";
          const r = Us.normalize(n);
          if (1 !== r.split(Us.sep).length) return "Rule name cannot contain path separators or directory traversal";
          if (r.includes("..")) return "Rule name cannot contain path separators or directory traversal";
          if (n.includes("/") || n.includes("\\")) return "Rule name cannot contain path separators or directory traversal";
          if ("." === n || ".." === n) return "Rule name cannot contain path separators or directory traversal";
          const o = n.normalize("NFC");
          if (o !== n) {
            const e = Us.normalize(o);
            if (1 !== e.split(Us.sep).length || e.includes("..")) return "Rule name cannot contain path separators or directory traversal";
          }
          return /^[a-zA-Z0-9._-]+$/.test(n) ? ["con", "prn", "aux", "nul", "com1", "com2", "com3", "com4", "com5", "com6", "com7", "com8", "com9", "lpt1", "lpt2", "lpt3", "lpt4", "lpt5", "lpt6", "lpt7", "lpt8", "lpt9"].includes(n.toLowerCase()) ? "Rule name is reserved and cannot be used" : null : "Rule name can only contain letters, numbers, dots, hyphens, and underscores";
        }(r);
      if (i) throw new Error(`Invalid rule name: ${i}`);
      const s = Vs(o);
      if (s) throw new Error(s);
      const a = crypto.randomUUID();
      await e.commands.executeCommand("deeplink.rule.create", {
        name: r,
        content: o,
        correlationId: a
      });
    }
    const Qs = "cursor.githubConnect.completeCallback",
      ea = [250, 500, 1e3, 2e3, 3500];
    function ta(e, t) {
      const n = e.get(t);
      return null === n || "" === n ? void 0 : n;
    }
    function na(e) {
      return new Promise(t => setTimeout(t, e));
    }
    function ra(e) {
      return e instanceof Error && e.message.includes(Qs) && e.message.toLowerCase().includes("command");
    }
    async function oa(t, n = {}) {
      const r = n.executeCommand ?? ((t, ...n) => e.commands.executeCommand(t, ...n)),
        o = n.showErrorMessage ?? (t => e.window.showErrorMessage(t)),
        i = n.sleep ?? na,
        s = new URLSearchParams(t.query),
        a = s.get("state");
      if (null === a || "" === a) return void o("Missing GitHub connection state.");
      const u = {
        state: a,
        code: ta(s, "code"),
        installationId: ta(s, "installation_id"),
        setupAction: ta(s, "setup_action"),
        gheApplication: ta(s, "ghe_app"),
        error: ta(s, "error"),
        errorDescription: ta(s, "error_description")
      };
      await r("cursor.openOrFocusGlassWindow", {
        agentsWindowOpenSource: "github-connect-deeplink"
      }), await async function (e, t) {
        for (let n = 0; n <= ea.length; n++) try {
          return void (await t.executeCommand(Qs, e));
        } catch (e) {
          const r = ea[n];
          if (void 0 === r || !ra(e)) throw e;
          await t.sleep(r);
        }
      }(u, {
        executeCommand: r,
        showErrorMessage: o,
        sleep: i
      });
    }
    const ia = "glass_automations_ui",
      sa = "custom_agents_enabled",
      aa = new Set(["prefill", "prefilljson", "prefillyaml", "prefillworkflowdata", "prefillworkflowdatajson"]);
    async function ua(t) {
      const [n, r] = await Promise.all([la(ia), la(sa)]);
      if (!(n || r)) return void e.window.showWarningMessage("Automation deep links are not enabled.");
      !function (e) {
        for (const t of e.keys()) if (aa.has(t.toLowerCase())) return !0;
        return !1;
      }(new URLSearchParams(t.query)) ? await e.commands.executeCommand("cursor.openOrFocusGlassWindow", {
        agentsWindowOpenSource: "deeplink",
        startupHandoff: !1,
        deeplinkUrl: t.toString(!0)
      }) : e.window.showWarningMessage("Automation deep links do not support raw prefill payloads. Use cursor-app-control.open_automation instead.");
    }
    async function la(t) {
      return await Promise.resolve(e.cursor.checkFeatureGate(t, {
        disableExposureLog: !0
      })).catch(() => !1);
    }
    function ca(n) {
      const r = {
          async handleUri(n) {
            try {
              "/createchat" === n.path ? await Ss(n) : "/mcp/install" === n.path ? await t(n) : "/background-agent/setup" === n.path ? await e.commands.executeCommand("workbench.action.backgroundComposer.startSetup") : "/background-agent" === n.path || "/agent" === n.path ? await async function (t, n = {}) {
                const r = n.executeCommand ?? ((t, ...n) => e.commands.executeCommand(t, ...n));
                await r("cursor.openOrFocusGlassWindow", {
                  agentsWindowOpenSource: "deeplink",
                  startupHandoff: !1,
                  deeplinkUrl: t.toString(!0)
                });
              }(n) : "/create-project" === n.path ? await async function (t) {
                await e.commands.executeCommand("cursor.openOrFocusGlassWindow", {
                  agentsWindowOpenSource: "deeplink",
                  startupHandoff: !1,
                  deeplinkUrl: t.toString(!0)
                });
              }(n) : "/automations" === n.path || n.path.startsWith("/automations/") ? await ua(n) : (r = n.path) === Is || r === Os ? await Bs(n) : n.path.startsWith("/settings") ? await async function (t) {
                if (t.path.startsWith("/settings/background-composer")) await e.commands.executeCommand("aiSettings.action.open", "background-composer");else {
                  if (t.path.startsWith("/settings/plugins")) {
                    const n = Ms(t.query);
                    return void 0 !== n ? void (await As(n)) : void (await e.commands.executeCommand("aiSettings.action.open", "plugins"));
                  }
                  t.path.startsWith("/settings/plan-usage") ? await e.commands.executeCommand("aiSettings.action.open", "plan-usage") : await e.commands.executeCommand("aiSettings.action.open");
                }
              }(n) : "/prompt" === n.path ? await Xs(n) : "/command" === n.path ? await zs(n) : "/rule" === n.path ? await Zs(n) : "/pr-review" === n.path ? await async function (t) {
                const n = new URLSearchParams(t.query).get("url");
                if (!n) return console.error("[cursor deeplink] Missing url parameter in PR review deep link"), void e.window.showErrorMessage("Missing PR URL in link.");
                await e.window.withProgress({
                  location: e.ProgressLocation.Window,
                  title: "Opening PR Review",
                  cancellable: !1
                }, async () => {
                  try {
                    await e.commands.executeCommand("deeplink.prReview.open", n);
                  } catch (t) {
                    console.error("[cursor deeplink] Failed to open PR review:", t), e.window.showErrorMessage(`Failed to open PR review: ${t instanceof Error ? t.message : String(t)}`);
                  }
                });
              }(n) : "/plugin/add" === n.path ? await async function (t) {
                const n = new URLSearchParams(t.query),
                  r = n.get("id")?.trim();
                r ? await e.commands.executeCommand(Ns, {
                  initialView: {
                    kind: "detail",
                    pluginId: r
                  }
                }) : e.window.showErrorMessage('Missing "id" parameter in deep link.');
              }(n) : "/plugin/install-and-prompt" === n.path ? await async function (t) {
                await e.commands.executeCommand("cursor.openOrFocusGlassWindow", {
                  agentsWindowOpenSource: "deeplink",
                  startupHandoff: !1,
                  deeplinkUrl: t.toString(!0)
                });
              }(n) : "/github-connect-callback" === n.path ? await oa(n) : "/glass" === n.path ? await async function (t, n = {}) {
                const r = n.executeCommand ?? ((t, ...n) => e.commands.executeCommand(t, ...n)),
                  o = new URLSearchParams(t.query).get("target")?.trim().toLowerCase();
                "cloud" !== o ? await r("cursor.openOrFocusGlassWindow", {
                  agentsWindowOpenSource: "deeplink"
                }) : await r("cursor.openOrFocusGlassWindow", {
                  agentsWindowOpenSource: "deeplink",
                  startupHandoff: !1,
                  deeplinkUrl: t.toString(!0)
                });
              }(n) : "/" === n.path || "" === n.path || (console.warn("Unrecognized deeplink", n), e.window.showWarningMessage("Unrecognized deep link. Try updating Cursor"));
            } catch (t) {
              console.error("[cursor deeplink] Error handling deep link", t), e.window.showErrorMessage(`Error handling deep link: ${t instanceof Error ? t.message : String(t)}`);
            }
            var r;
          }
        },
        o = e.commands.registerCommand("cursor-deeplink.debug.triggerDeeplink", async () => {
          const t = await e.window.showInputBox({
            prompt: "Enter a deeplink URL to test (e.g., cursor://anysphere.cursor-deeplink/command/create?name=test&content=...)",
            placeHolder: "cursor://anysphere.cursor-deeplink/...",
            validateInput: t => {
              if (!t) return "Please enter a deeplink URL";
              try {
                const n = e.Uri.parse(t);
                return "cursor" !== n.scheme || "anysphere.cursor-deeplink" !== n.authority ? "URL must start with cursor://anysphere.cursor-deeplink/" : null;
              } catch {
                return "Invalid URL format";
              }
            }
          });
          if (t) try {
            const n = e.Uri.parse(t);
            await r.handleUri(n);
          } catch (t) {
            e.window.showErrorMessage(`Error processing deeplink: ${t instanceof Error ? t.message : String(t)}`);
          }
        });
      n.subscriptions.push(e.window.registerUriHandler(r)), n.subscriptions.push(o);
    }
    async function pa() {}