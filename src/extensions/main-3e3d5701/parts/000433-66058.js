66058(e, t, r) {
      "use strict";

      r.d(t, {
        dS: () => d,
        mv: () => h,
        s7: () => u,
        uM: () => m
      });
      var n = r(31421),
        s = r(57975),
        o = r(30913);
      const i = (0, s.promisify)(n.execFile),
        a = new Set(["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--super-prefix", "--config-env", "--attr-source"]),
        c = new Set(["diff", "show", "blame", "log", "whatchanged"]);
      function l(e) {
        for (let t = 0; t < e.length; t++) {
          const r = e[t];
          if (a.has(r)) t++;else if (!r.startsWith("-")) return t;
        }
        return -1;
      }
      function u(e) {
        const t = l(e);
        return -1 === t ? void 0 : e[t];
      }
      function d(e) {
        const t = l(e);
        if (-1 === t || !c.has(e[t])) return e.slice();
        const r = [...e.slice(0, t + 1), "--no-ext-diff", "--no-textconv"];
        for (let n = t + 1; n < e.length; n++) {
          const t = e[n];
          "--ext-diff" !== t && "--no-ext-diff" !== t && "--textconv" !== t && "--no-textconv" !== t && r.push(t);
        }
        return r;
      }
      function p(e, t) {
        return (0, o.J)({
          command: u(e),
          optionsEnv: t
        });
      }
      async function m(e, t, r) {
        const {
            env: n,
            encoding: s = "utf8",
            ...o
          } = r ?? {},
          a = d(t),
          c = await i(e, a, {
            ...o,
            encoding: s,
            env: p(a, n)
          });
        return {
          stdout: String(c.stdout),
          stderr: String(c.stderr)
        };
      }
      function h(e, t, r) {
        const {
            env: s,
            ...o
          } = r ?? {},
          i = d(t);
        return (0, n.spawn)(e, i, {
          ...o,
          env: p(i, s)
        });
      }
    },
    30913(e, t, r) {
      "use strict";

      r.d(t, {
        J: () => a
      });
      var n = r(48161);
      const s = [["safe.bareRepository", "explicit"]],
        o = [["core.fsmonitor", "false"], ["core.hooksPath", n.devNull], ["core.attributesFile", n.devNull]];
      function i(e, t) {
        const r = function (e) {
            const t = e.GIT_CONFIG_COUNT;
            if (void 0 === t || "" === t) return 0;
            const r = Number.parseInt(String(t), 10);
            return !Number.isFinite(r) || r < 0 ? 0 : r;
          }(e),
          n = {
            ...e
          },
          s = new Set();
        for (let e = 0; e < r; e++) {
          const r = n[`GIT_CONFIG_KEY_${e}`];
          for (const [o, i] of t) r === o && (n[`GIT_CONFIG_VALUE_${e}`] = i, s.add(o));
        }
        let o = r;
        for (const [e, r] of t) s.has(e) || (n[`GIT_CONFIG_KEY_${o}`] = e, n[`GIT_CONFIG_VALUE_${o}`] = r, o++);
        return o !== r && (n.GIT_CONFIG_COUNT = String(o)), n;
      }
      function a(e) {
        const t = {
          ...process.env,
          ...e.spawnerEnv,
          LC_ALL: "en_US.UTF-8",
          LANG: "en_US.UTF-8",
          GIT_PAGER: "cat",
          ...e.optionsEnv
        };
        return void 0 !== e.command ? t.VSCODE_GIT_COMMAND = e.command : delete t.VSCODE_GIT_COMMAND, i(t, function (e) {
          const t = "allow-hooks" === e ? o.filter(([e]) => "core.hooksPath" !== e) : o;
          return [...s, ...t];
        }(e.repoConfigExecution ?? "block"));
      }
    },
    95339(e, t, r) {
      "use strict";

      r.d(t, {
        Fh: () => a,
        ix: () => i
      });
      const n = /https?:\/\/\S+/gi,
        s = /[)"'<>,.;:\]}]$/;
      function o(e) {
        const {
            url: t,
            wrappers: r
          } = function (e) {
            let t = e.length;
            for (; t > 0 && s.test(e.slice(t - 1, t));) t -= 1;
            return {
              url: e.slice(0, t),
              wrappers: e.slice(t)
            };
          }(e),
          n = t.search(/[?#]/),
          o = -1 === n ? t : t.slice(0, n),
          i = o.indexOf("//") + 2,
          a = o.slice(i).search(/[/?#]/),
          c = -1 === a ? o.length : i + a,
          l = o.lastIndexOf("@", c - 1);
        return l < i ? o + r : o.slice(0, i) + o.slice(l + 1) + r;
      }
      function i(e) {
        return e.replace(n, o);
      }
      function a(e) {
        return `git ${e.map(i).join(" ")}`;
      }
    },
    44016(e, t, r) {
      "use strict";

      r.d(t, {
        AS: () => a,
        K9: () => l,
        ot: () => c,
        s: () => i,
        vn: () => s
      });
      var n = r(76760);
      function s(e) {
        return e.replace(/^([a-z]):\\/i, (e, t) => `${t.toUpperCase()}:\\`);
      }
      const o = "win32" === process.platform;
      process.platform;
      function i(e) {
        return {
          dispose: e
        };
      }
      function a(e) {
        for (const t of e) t.dispose();
      }
      function c(e) {
        return e.replace(/^git version /, "");
      }
      function l(e, t) {
        return o && (e = e.toLowerCase(), t = t.toLowerCase()), e === t || (e.charAt(e.length - 1) !== n.sep && (e += n.sep), t.startsWith(e));
      }
    },
    1017(e, t, r) {
      "use strict";

      function n(e, t) {
        void 0 !== e && t.length > 0 && e.push(...t);
      }
      r.d(t, {
        B1: () => s,
        Bv: () => n,
        nB: () => u,
        JJ: () => a,
        vV: () => c,
        Rp: () => l
      });
      class s extends Error {
        constructor(e) {
          super(`Hook additional_context for ${e.hookEventName} is ${e.actualLength} chars (max ${e.maxLength}).`), this.name = "HookAdditionalContextTooLargeError", this.hookEventName = e.hookEventName, this.actualLength = e.actualLength, this.maxLength = e.maxLength;
        }
      }
      var o = r(21180),
        i = r(91022);
      Object.fromEntries(Array.from(i.Qu).map(e => {
        if (!function (e) {
          return e === i._E.sessionStart || e === i._E.beforeSubmitPrompt || e === i._E.preToolUse || e === i._E.postToolUse || e === i._E.postToolUseFailure;
        }(e)) throw new Error(`HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT lists ${e} but HookStepAdditionalContextEventName does not include it. Extend the Extract<> union in spec.ts.`);
        return [e, {
          hookEventName: e
        }];
      }));
      function a({
        hookEventName: e,
        additionalContext: t
      }) {
        const r = function (e) {
          const t = e?.trim();
          return void 0 !== t && t.length > 0 ? t : void 0;
        }(t);
        if (void 0 === r) return [];
        if (r.length > 1e4) throw new s({
          hookEventName: e,
          actualLength: r.length,
          maxLength: 1e4
        });
        return [new o.C({
          hookEventName: e,
          content: r
        })];
      }
      function c(e, t) {
        const r = e?.trim();
        if (!r) return;
        if (r.length > 1e4) return void t?.(r.length, 1e4);
        return `<system_reminder>\n${(0, i.Mw)(r)}\n</system_reminder>`;
      }
      function l(e) {
        const t = e.trim();
        if (0 !== t.length) return `<system_reminder>\n${(0, i.Mw)(t)}\n</system_reminder>`;
      }
      function u(e, t, r) {
        const n = function (e) {
          return e.map(e => e.content.trim()).filter(e => e.length > 0);
        }(r).flatMap(e => {
          const t = l(e);
          return void 0 === t ? [] : [t];
        });
        for (const r of n) e.push(r), t.push({
          type: "text",
          text: r
        });
      }
    }