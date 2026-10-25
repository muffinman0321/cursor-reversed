63070(e, t, r) {
      "use strict";

      r.d(t, {
        Rz: () => n,
        xF: () => s
      });
      function n(e) {
        const t = e.longContextThresholdTokens;
        return void 0 === t || t >= e.contextWindowTokens ? {
          defaultTokens: e.contextWindowTokens
        } : {
          defaultTokens: t,
          longTokens: e.contextWindowTokens
        };
      }
      function s(e) {
        return e >= 1e6 ? Math.round(e / 1e6 * 10) / 10 + "M" : e >= 1e3 ? `${Math.round(e / 1e3)}K` : String(e);
      }
      r.d(t, ["Qt", 0, "context"]);
    },
    36672(e, t, r) {
      "use strict";

      r.d(t, {
        r: () => _,
        z: () => v
      });
      var n,
        s,
        o,
        i,
        a,
        c,
        l,
        u,
        d,
        p = r(95226),
        m = r(65716),
        h = r(17479),
        f = r(77095),
        g = r(36732),
        y = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        },
        w = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        };
      class v {
        constructor(e, t) {
          n.add(this), this.hydrate = t, s.set(this, Date.now() + 3e5), o.set(this, new AbortController()), i.set(this, new Set()), a.set(this, void 0), c.set(this, void 0), y(this, a, {
            kind: "waiting",
            baseUrl: e
          }, "f"), w(this, n, "m", l).call(this);
        }
        state() {
          return w(this, a, "f");
        }
        onDidSettle(e) {
          return w(this, i, "f").add(e), {
            dispose: () => {
              w(this, i, "f").delete(e);
            }
          };
        }
        async retryNow() {
          return "waiting" !== w(this, a, "f").kind || w(this, o, "f").signal.aborted || (y(this, c, w(this, c, "f") ?? w(this, n, "m", u).call(this).finally(() => {
            y(this, c, void 0, "f");
          }), "f"), await w(this, c, "f")), w(this, a, "f");
        }
        dispose() {
          w(this, o, "f").abort(), w(this, i, "f").clear();
        }
      }
      function _(e, t, r) {
        let n;
        return async s => {
          const o = await e.retryNow();
          switch (o.kind) {
            case "active":
              return n ??= (0, f.Ti)(o.sessionProvider, o.catalog, t, r), n(s);
            case "waiting":
              throw b(s.attemptRequestId, `Could not reach your private inference gateway at ${o.baseUrl}. Check your network or VPN, then try again.`, !0);
            case "gave-up":
              throw b(s.attemptRequestId, o.detail, !1);
            case "failed":
              return (0, f.q1)(o.detail)(s);
          }
        };
      }
      function b(e, t, r) {
        return new p.SK("Private inference gateway unreachable", {
          requestId: e,
          displayInfo: {
            title: "Private inference gateway unreachable",
            detail: t,
            isRetryable: r
          }
        });
      }
      s = new WeakMap(), o = new WeakMap(), i = new WeakMap(), a = new WeakMap(), c = new WeakMap(), n = new WeakSet(), l = async function () {
        let e = 5e3;
        for (; "waiting" === w(this, a, "f").kind && !w(this, o, "f").signal.aborted;) {
          const t = Math.min(e, Math.max(0, w(this, s, "f") - Date.now()));
          await (0, m.st)(t, w(this, o, "f").signal), await this.retryNow(), e = Math.min(2 * e, 6e4);
        }
      }, u = async function () {
        try {
          const e = await this.hydrate(1e4);
          w(this, o, "f").signal.aborted || w(this, n, "m", d).call(this, {
            kind: "active",
            ...e
          });
        } catch (e) {
          if (w(this, o, "f").signal.aborted) return;
          if (e instanceof g.ng) {
            if (Date.now() >= w(this, s, "f")) {
              const t = `${e.message} Reload the window to try again.`;
              w(this, n, "m", d).call(this, {
                kind: "gave-up",
                detail: t
              });
            } else y(this, a, {
              kind: "waiting",
              baseUrl: e.baseUrl
            }, "f");
          } else w(this, n, "m", d).call(this, {
            kind: "failed",
            detail: (0, h.g)(e)
          });
        }
      }, d = function (e) {
        y(this, a, e, "f");
        for (const e of [...w(this, i, "f")]) e();
        w(this, i, "f").clear();
      };
    },
    44829(e, t, r) {
      "use strict";

      r.d(t, {
        s: () => c
      });
      var n = r(58072),
        s = r(63070);
      const o = "Private inference model",
        i = "Served by your private inference gateway.",
        a = "reasoning";
      function c(e) {
        return void 0 === e ? {
          pickerModels: [],
          defaultModelId: ""
        } : {
          pickerModels: e.models.map(e => function (e) {
            const t = function (e) {
                return void 0 !== e && e.tiers.length > 0 ? e : void 0;
              }(e.effort),
              r = (0, s.Rz)(e),
              i = [...(void 0 !== t ? [l(t)] : []), u(r)];
            return new n.MSu({
              name: e.id,
              serverModelName: e.providerModelId,
              defaultOn: !0,
              clientDisplayName: e.displayName,
              inputboxShortModelName: e.displayName,
              supportsAgent: !0,
              supportsPlanMode: !0,
              supportsSandboxing: !0,
              supportsMaxMode: !1,
              supportsNonMaxMode: !0,
              supportsCmdK: !1,
              supportsSmartModeClassifier: !0,
              supportsThinking: void 0 !== t,
              supportsImages: e.vision,
              tagline: o,
              namedModelSectionIndex: 0,
              legacySlugs: [],
              idAliases: [],
              cloudAgentEffortModes: [],
              parameterDefinitions: i,
              variants: d(t, r, e.displayName),
              tooltipData: {
                markdownContent: h(e, t)
              }
            });
          }(e).toJson()),
          defaultModelId: e.defaultModelId
        };
      }
      function l(e) {
        return new n.UNk({
          id: a,
          name: "Reasoning",
          markdownTooltip: "Controls how much reasoning effort the model uses.",
          parameterType: {
            enumParameter: {
              values: e.tiers.map(e => ({
                value: e.id,
                displayName: m(e)
              }))
            }
          },
          isCycleableByHotkey: !0
        });
      }
      function u(e) {
        return new n.UNk({
          id: s.Qt,
          name: "Context",
          markdownTooltip: void 0 === e.longTokens ? "Context size the model has available." : "Context size the model has available. The larger window is billed at the provider's long-context rate.",
          parameterType: {
            enumParameter: {
              values: [{
                value: String(e.defaultTokens),
                displayName: (0, s.xF)(e.defaultTokens)
              }, ...(void 0 === e.longTokens ? [] : [{
                value: String(e.longTokens),
                displayName: (0, s.xF)(e.longTokens),
                increasesModelCost: !0
              }])]
            }
          }
        });
      }
      function d(e, t, r) {
        const n = e?.tiers ?? [void 0],
          o = void 0 === t.longTokens ? [t.defaultTokens] : [t.defaultTokens, t.longTokens];
        return n.flatMap(n => o.map(o => {
          const i = [r, ...(void 0 !== n ? [m(n)] : []), ...(void 0 !== t.longTokens && o === t.longTokens ? [(0, s.xF)(o)] : [])].join(" "),
            c = (void 0 === n || n.id === e?.default) && o === t.defaultTokens;
          return {
            parameterValues: [...(void 0 !== n ? [{
              id: a,
              value: n.id
            }] : []), {
              id: s.Qt,
              value: String(o)
            }],
            displayName: i,
            displayNameOutsidePicker: i,
            isMaxMode: !1,
            isDefaultNonMaxConfig: c,
            isDefaultMaxConfig: c
          };
        }));
      }
      const p = {
        none: "None",
        minimal: "Minimal",
        low: "Low",
        medium: "Medium",
        high: "High",
        xhigh: "Extra High",
        max: "Max"
      };
      function m(e) {
        return e.label ?? p[e.id] ?? e.id.charAt(0).toUpperCase() + e.id.slice(1);
      }
      function h(e, t) {
        return [i, `Context: ${e.contextWindowTokens.toLocaleString()} tokens.`, void 0 !== e.maxOutputTokens ? `Max output: ${e.maxOutputTokens.toLocaleString()} tokens.` : void 0, void 0 !== t ? "Reasoning: supported." : void 0, e.vision ? "Vision: supported." : void 0].filter(e => void 0 !== e).join("\n\n");
      }
      r.d(t, ["n", 0, a]);
    }