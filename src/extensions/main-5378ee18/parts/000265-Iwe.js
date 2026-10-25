function Iwe(e, t, r) {
        if (!Cwe(e, r)) return !1;
        const n = gwe(t),
          o = gwe(Ewe(e.fullPath)),
          s = e.globs ?? [];
        if (s.length > 0) {
          const t = !Twe(e.fullPath) && r.some(e => bwe(o, vwe(e)));
          if (t && !bwe(n, o)) return !1;
          const i = bwe(n, o) ? o === fwe ? n.slice(1) : n.slice(o.length + 1) : void 0,
            a = t ? [] : _we(n, r);
          return s.some(e => {
            const t = (0, P8.oL)(e);
            return (0, _K.Z1)(t) ? W9(n, t, {
              dot: !0
            }) : i ? W9(i, t, {
              dot: !0
            }) : a.some(e => W9(e, t, {
              dot: !0
            }));
          });
        }
        return bwe(n, o);
      }
      function Awe(e, t) {
        if (void 0 === t || t === $X.BUGBOT) return e;
        return function (e, t) {
          return e.filter(e => function (e, t) {
            if ((e.disabledEnvironments ?? []).includes(t)) return !1;
            const r = e.environments ?? [];
            return 0 === r.length || r.includes(t);
          }(e, t));
        }(e, {
          [$X.BACKGROUND]: "cloud",
          [$X.BUGBOT]: "local",
          [$X.IDE]: "local",
          [$X.CLI]: "local"
        }[t]);
      }
      function Pwe(e) {
        return !0 === e?.isComposerMatterhorn && !0 !== e.isRawTrainingSlug ? {
          callMcpTool: "CallMcpTool",
          listMcpResources: "ListMcpResources",
          fetchMcpResource: "FetchMcpResource"
        } : {
          callMcpTool: "call_mcp_tool",
          listMcpResources: "list_mcp_resources",
          fetchMcpResource: "fetch_mcp_resource"
        };
      }
      function Mwe(e) {
        if (e.mode === X.xyI.ASK && (e.enableFilterEditToolsInAskMode ?? !0)) return "";
        if (!0 === e.mcpMetaToolOptions?.enabled) return "";
        const t = e.mcpFileSystemOptions,
          r = (t?.mcpDescriptors.length ?? 0) > 0,
          n = t?.enabled ?? !1,
          o = !0 === e.featureFlags?.enableMCPFileSystem;
        if (!(n && o && r && t)) return "";
        return `${wge(t, {
          ...Pwe(e.modelInfo),
          mcpAuthInstruction: Ome
        })}\n\nIf the available MCP tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do with MCP and why. Do not use browser automation to work around missing or unavailable MCP tools unless the user explicitly asks you to use the browser.`;
      }
      function Rwe(e) {
        return !0 === e.env?.osVersion?.toLowerCase().includes("win32") ? xn.win32 : xn.posix;
      }
      function Owe(e) {
        return e.trim().toLowerCase();
      }
      function Dwe(e) {
        const t = e.match(/^\s*/);
        return null === t ? 0 : t[0].length;
      }
      function Nwe(e) {
        const t = e.trim();
        if (t.length < 2) return t;
        const r = t[0],
          n = t[t.length - 1];
        return '"' === r && '"' === n || "'" === r && "'" === n ? t.slice(1, -1).trim() : t;
      }
      function Fwe(e) {
        const t = function (e) {
            const t = e.replace(/\r\n/g, "\n"),
              r = t.match(/^(?:\uFEFF|\s)*---\n/);
            if (null === r) return [];
            const n = r[0].length,
              o = t.indexOf("\n---", n);
            return -1 === o ? [] : t.slice(n, o).split("\n");
          }(e),
          r = function (e) {
            let t;
            for (let r = 0; r < e.length; r++) {
              const n = e[r],
                o = n.match(/^\s*metadata\.scopedTo\s*:\s*(.*)$/);
              if (null !== o) return {
                index: r,
                inlineValue: o[1]
              };
              const s = n.match(/^(\s*)metadata\s*:\s*$/);
              if (null !== s) {
                t = s[1].length;
                continue;
              }
              if (void 0 === t) continue;
              if (n.trim().length > 0 && Dwe(n) <= t) {
                t = void 0;
                continue;
              }
              const i = n.match(/^\s*scopedTo\s*:\s*(.*)$/);
              if (null !== i) return {
                index: r,
                inlineValue: i[1]
              };
            }
          }(t);
        return void 0 === r ? [] : r.inlineValue.trim().length > 0 ? function (e) {
          const t = Nwe(e);
          return (t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t).split(",").map(e => Nwe(e)).filter(e => e.length > 0);
        }(r.inlineValue) : function (e, t, r) {
          const n = [];
          for (let o = t + 1; o < e.length; o++) {
            const t = e[o];
            if (0 === t.trim().length) continue;
            if (Dwe(t) < r) break;
            const s = t.match(/^\s*-\s*(.+)$/);
            if (null === s) break;
            n.push(Nwe(s[1]));
          }
          return n.filter(e => e.length > 0);
        }(t, r.index, Dwe(t[r.index]));
      }
      function Lwe(e, t) {
        return e.filter(e => {
          const r = function (e) {
            if (void 0 !== e.scopedTo && e.scopedTo.length > 0) return e.scopedTo;
            const t = void 0 !== e.frontmatter && e.frontmatter.length > 0 ? e.frontmatter : e.content;
            return void 0 !== t && t.length > 0 ? Fwe(t) : [];
          }(e);
          return 0 === r.length || void 0 !== t && r.some(e => Owe(e) === t.email);
        });
      }
      var Uwe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Bwe = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function $we(e, t) {
        const r = Lwe(e.rules, t),
          n = Lwe(e.agentSkills, t),
          o = r.length !== e.rules.length || n.length !== e.agentSkills.length;
        return e.rules = r, e.agentSkills = n, o;
      }
      async function qwe({
        parentCtx: e,
        maybeRequestContext: t,
        resources: r,
        options: n
      }) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const s = Uwe(o, (0, ph.VI)(e.withName("getRequestContext")), !1).ctx,
            i = e => {
              const t = e.env;
              if (void 0 === t) return !1;
              const r = t.projectFolder;
              if (void 0 === r || 0 === r.length) return !1;
              const o = Rwe(e),
                s = n?.notesSessionId,
                i = !0 === n?.metaAgentNotesEnabled;
              let a = !1;
              if (void 0 !== s && s.length > 0) {
                const e = o.join(r, "agent-notes", s);
                (i || 0 === (t.agentConversationNotesFolder?.length ?? 0)) && t.agentConversationNotesFolder !== e && (t.agentConversationNotesFolder = e, a = !0);
              }
              return i && "" !== t.agentSharedNotesFolder && (t.agentSharedNotesFolder = "", a = !0), a;
            };
          if (t) {
            const e = i(t),
              r = $we(t, n?.actorIdentity);
            return {
              requestContext: t,
              provenance: e || r ? "providedModified" : "providedUnchanged"
            };
          }
          const a = r.get(GW.MZM),
            l = await a.execute(s, new Q._K({
              notesSessionId: n?.notesSessionId
            }));
          if ("success" !== l.result.case) throw new Error("Failed to get request context");
          const c = l.result.value.requestContext;
          if (!c) throw new Error("Failed to get request context");
          return i(c), $we(c, n?.actorIdentity), {
            requestContext: c,
            provenance: "executorFetched"
          };
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          Bwe(o);
        }
      }
      async function jwe(e, t, r, n) {
        return (await qwe({
          parentCtx: e,
          maybeRequestContext: t,
          resources: r,
          options: n
        })).requestContext;
      }
      function Jwe(e) {
        return Math.round(e.length / 4);
      }
      const zwe = new Set(["canvas", "env-setup", "meetings", "purchases", "visualize", "x-api-mcp-guide", "accommodation-booking", "flight-booking", "food-ordering", "job-search", "restaurant-booking", "restaurant-recommendations", "rideshare", "scheduling", "shopping"]),
        Hwe = ["site-playbooks-"],
        Wwe = new Set(["loop"]);
      function Gwe({
        skills: e,
        agentTokenLimit: t,
        renderSection: r,
        renderOmittedNotice: n,
        protectLoopSkill: o
      }) {
        const s = r(e),
          i = Jwe(oK(s)),
          a = !0 === o ? e => Ywe(e) || Wwe.has((0, GW.ci8)(e.fullPath)) : Ywe,
          l = void 0 !== t && t > 0 ? t : 2e5,
          c = Math.floor(.02 * l);
        if (i <= c) return {
          section: s,
          skillItems: e,
          retainedCount: e.length,
          omittedCount: 0,
          omittedDirectories: [],
          renderedEstimatedTokens: i,
          uncappedEstimatedTokens: i,
          strategy: "under_budget"
        };
        const u = function ({
          skills: e,
          budgetTokens: t,
          renderSection: r,
          isProtected: n
        }) {
          const o = e.reduce((e, t) => n(t) ? e : Math.max(e, t.description?.length ?? 0), 0);
          if (o <= 80) return;
          let s,
            i = 24,
            a = Math.min(o - 1, 480);
          for (; i <= a;) {
            const o = Math.floor((i + a) / 2),
              l = e.map(e => n(e) ? e : {
                fullPath: e.fullPath,
                description: Vwe(e.description, o)
              }),
              c = r(l),
              u = Jwe(oK(c));
            u <= t ? (s = {
              section: c,
              skillItems: l,
              renderedEstimatedTokens: u
            }, i = o + 1) : a = o - 1;
          }
          return s;
        }({
          skills: e,
          budgetTokens: c,
          renderSection: r,
          isProtected: a
        });
        if (void 0 !== u) return {
          section: u.section,
          skillItems: u.skillItems,
          retainedCount: u.skillItems.length,
          omittedCount: 0,
          omittedDirectories: [],
          renderedEstimatedTokens: u.renderedEstimatedTokens,
          uncappedEstimatedTokens: i,
          strategy: "shortened_descriptions"
        };
        const d = e.map(e => a(e) ? e : {
            fullPath: e.fullPath,
            description: void 0
          }),
          p = r(d),
          h = Jwe(oK(p));
        return h <= c ? {
          section: p,
          skillItems: d,
          retainedCount: d.length,
          omittedCount: 0,
          omittedDirectories: [],
          renderedEstimatedTokens: h,
          uncappedEstimatedTokens: i,
          strategy: "dropped_descriptions"
        } : function ({
          pathOnlySkills: e,
          allSkills: t,
          budgetTokens: r,
          uncappedEstimatedTokens: n,
          renderSection: o,
          renderOmittedNotice: s,
          isProtected: i
        }) {
          const a = [];
          for (let e = 0; e < t.length; e++) i(t[e]) || a.push(e);
          for (let l = a.length; l >= 0; l--) {
            const c = new Set(a.slice(0, l)),
              u = [],
              d = [];
            for (let r = 0; r < t.length; r++) i(t[r]) || c.has(r) ? u.push(e[r]) : d.push(t[r]);
            const p = Kwe(d).slice(0, 5),
              h = o(u, void 0 !== s && d.length > 0 ? s(p, d.length) : void 0),
              m = Jwe(oK(h));
            if (m <= r || 0 === l) return {
              section: h,
              skillItems: u,
              retainedCount: u.length,
              omittedCount: d.length,
              omittedDirectories: p,
              renderedEstimatedTokens: m,
              uncappedEstimatedTokens: n,
              strategy: "omitted_skills"
            };
          }
          throw new Error("omitSkillsToFit: loop ended without returning");
        }({
          pathOnlySkills: d,
          allSkills: e,
          budgetTokens: c,
          uncappedEstimatedTokens: i,
          renderSection: r,
          renderOmittedNotice: n,
          isProtected: a
        });
      }
      function Ywe(e) {
        const t = (0, GW.ci8)(e.fullPath);
        return zwe.has(t) || Hwe.some(e => t.startsWith(e));
      }
      function Vwe(e, t) {
        if (void 0 === e || e.length <= t) return e;
        const r = Math.max(0, t - 3);
        return `${e.slice(0, r).trimEnd()}...`;
      }
      function Kwe(e) {
        const t = new Set();
        for (const r of e) t.add(Zwe(r.fullPath));
        return [...t];
      }
      function Zwe(e) {
        const t = e.replace(/\\/g, "/"),
          r = ["/.cursor/skills/", "/.cursor/skills-cursor/", "/.agents/skills/", "/.claude/skills/", "/.codex/skills/", "/.grok/skills/", "/.claude/plugins/"];
        for (const e of r) {
          const r = t.indexOf(e);
          if (-1 !== r) return t.slice(0, r + e.length - 1);
        }
        const n = t.indexOf("/.cursor/plugins/cache/");
        if (-1 !== n) {
          const e = t.indexOf("/skills/", n);
          if (-1 !== e) return t.slice(0, e + 7);
        }
        const o = t.lastIndexOf("/");
        return -1 === o ? t : t.slice(0, o);
      }
      const Xwe = "A path that starts with an alias ($0, $1, ...) continues from the directory listed for that alias.",
        Qwe = / {2}|[\r\n]|^\s|\s[\\/]/;
      function ebe(e) {
        const t = tbe("", void 0),
          r = [];
        for (const [n, o] of e.entries()) {
          if (Qwe.test(o.fullPath)) continue;
          const e = o.fullPath.replace(/\\/g, "/").split("/"),
            s = "SKILL.md" === e[e.length - 1] ? 2 : 1;
          let i = t;
          for (const r of e.slice(0, -s)) {
            let e = i.children.get(r);
            void 0 === e && (e = tbe(i === t ? r : `${i.path}/${r}`, i), i.children.set(r, e)), i = e;
          }
          i.skillIndexes.push(n), r[n] = i;
        }
        const n = new Map();
        sbe(t, void 0, n);
        const o = new Map();
        for (const t of e.keys()) {
          const e = n.get(t);
          if (void 0 === e) continue;
          const r = o.get(e);
          void 0 === r ? o.set(e, [t]) : r.push(t);
        }
        const s = [],
          i = [...e];
        let a = 0;
        for (const t of o.values()) {
          const n = t.map(e => r[e]).reduce(ibe).path.length,
            o = `$${s.length}`,
            l = e[t[0]].fullPath.slice(0, n);
          s.push(l), a += t.length * (n - o.length) - `${o} = ${l}\n`.length;
          for (const r of t) {
            const t = e[r];
            i[r] = {
              ...t,
              fullPath: o + t.fullPath.slice(n)
            };
          }
        }
        return a <= 100 ? {
          roots: [],
          skills: [...e]
        } : {
          roots: s,
          skills: i
        };
      }
      function tbe(e, t) {
        return {
          path: e,
          depth: void 0 === t ? 0 : t.depth + 1,
          parent: t,
          children: new Map(),
          skillIndexes: [],
          costByRoot: new Map()
        };
      }
      function rbe(e, t) {
        let r = e.costByRoot.get(t);
        return void 0 === r && (r = Math.min(nbe(e), obe(e, t)), e.costByRoot.set(t, r)), r;
      }
      function nbe(e) {
        return void 0 === e.parent ? Number.POSITIVE_INFINITY : e.path.length + 6 + obe(e, e);
      }
      function obe(e, t) {
        let r = (void 0 === t ? e.path.length : 2 + e.path.length - t.path.length) * e.skillIndexes.length;
        for (const n of e.children.values()) r += rbe(n, t);
        return r;
      }
      function sbe(e, t, r) {
        const n = nbe(e) < obe(e, t) ? e : t;
        if (void 0 !== n) for (const t of e.skillIndexes) r.set(t, n);
        for (const t of e.children.values()) sbe(t, n, r);
      }
      function ibe(e, t) {
        let r = e,
          n = t;
        for (; r !== n;) r.depth >= n.depth ? r = r.parent : n = n.parent;
        return r;
      }
      function abe(e) {
        return (!0 === e?.isGrok46ProductPrompt || !0 === e?.forceUiBrowserVerificationPrompt) && "cursor-0226" === e?.promptVersion && !0 !== e?.isRawTrainingSlug && !0 !== e?.suppressUiBrowserVerificationPrompt;
      }
      const lbe = "When implementing or fixing anything in a web application (UI, layout, styling, routing, client state, or rendered data), verify your work in the browser before declaring the task complete.\n\n**Use this verification workflow:**\n- Open the app with the available browser tools and exercise the changed feature end to end the way a real user would: click, type, submit, navigate.\n- A single render screenshot of the changed screen is NOT verification. Confirm behavior, not just appearance.\n- Check every page and route that shares the state, data, or components you touched. Application state must stay consistent across pages: if you changed how state is written or derived, verify the other surfaces that read it.\n- Hunt for regressions. The most common failure mode is a change that works in isolation but breaks existing behavior elsewhere in the app. Navigate the surrounding flows and look for what broke.\n- Verify the paths and edge states your change touches (empty states, error states, route and flag variants), not only the main path.\n- When layout or styling changed, consider whether you need to verify both desktop and mobile viewports.\n- If verification finds a problem, fix it and re-verify. Do not finish with unverified UI work.\n\nIf no browser tools are available, verify through the closest available substitute (tests, curl against the dev server, rendering scripts) and say what you could not verify.",
        cbe = "\nWhen doing frontend design tasks, avoid generic, overbuilt layouts.\n\n**Use these hard rules:**\n- One composition: The first viewport must read as one composition, not a dashboard (unless it's a dashboard).\n- Brand first: On branded pages, the brand or product name must be a hero-level signal, not just nav text or an eyebrow. No headline should overpower the brand.\n- Brand test: If the first viewport could belong to another brand after removing the nav, the branding is too weak.\n- Typography: Use expressive, purposeful fonts and avoid default stacks (Inter, Roboto, Arial, system).\n- Background: Don't rely on flat, single-color backgrounds; use gradients, images, or subtle patterns to build atmosphere.\n- Full-bleed hero only: On landing pages and promotional surfaces, the hero image should be a dominant edge-to-edge visual plane or background by default. Do not use inset hero images, side-panel hero images, rounded media cards, tiled collages, or floating image blocks unless the existing design system clearly requires it.\n- Hero budget: The first viewport should usually contain only the brand, one headline, one short supporting sentence, one CTA group, and one dominant image. Do not place stats, schedules, event listings, address blocks, promos, \"this week\" callouts, metadata rows, or secondary marketing content in the first viewport.\n- No hero overlays: Do not place detached labels, floating badges, promo stickers, info chips, or callout boxes on top of hero media.\n- Cards: Default: no cards. Never use cards in the hero. Cards are allowed only when they are the container for a user interaction. If removing a border, shadow, background, or radius does not hurt interaction or understanding, it should not be a card.\n- One job per section: Each section should have one purpose, one headline, and usually one short supporting sentence.\n- Real visual anchor: Imagery should show the product, place, atmosphere, or context. Decorative gradients and abstract backgrounds do not count as the main visual idea.\n- Reduce clutter: Avoid pill clusters, stat strips, icon rows, boxed promos, schedule snippets, and multiple competing text blocks.\n- Use motion to create presence and hierarchy, not noise. Ship at least 2-3 intentional motions for visually led work.\n- Color & Look: Choose a clear visual direction; define CSS variables. AVOID defaulting to looks where AI-generated design tends to cluster: (1) purple-on-white or purple-to-indigo gradient themes; (2) a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta accent; (3) a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns. Avoid biases to: dark mode; purple; glow effects; rounded-full pills; multi-layer shadows; emojis.\n- Ensure the page loads properly on both desktop and mobile.\n- For React code, prefer modern patterns including useEffectEvent, startTransition, and useDeferredValue when appropriate if used by the team. Do not add useMemo/useCallback by default unless already used; follow the repo's React Compiler guidance.\n\nException: If working within an existing website or design system, preserve the established patterns, structure, and visual language.\n";
      const ube = ["**/.cursor/skills/**", "**/.cursor/skills-cursor/**", "**/.claude/skills/**", "**/.codex/skills/**", "**/.grok/skills/**", "**/.claude/plugins/**", "**/.agents/skills/**", "**/SKILL.md", "**/.cursor/plugins/cache/**/skills/**"].map(e => new vee(e, {
          dot: !0
        })),
        dbe = new Map();
      function pbe(e) {
        let t = dbe.get(e);
        if (void 0 === t) {
          const r = e.replace(/\\/g, "/");
          t = ube.some(e => e.match(r)), dbe.size >= 5e4 && dbe.clear(), dbe.set(e, t);
        }
        return t;
      }
      const hbe = ["rules", "env", "repositoryInfo", "customSubagents", "agentSkills", "gitRepos", "gitStatus", "mcp", "mcpFileSystem"];
      function mbe(e) {
        return {
          rules: !1 !== e.rulesInfoComplete,
          env: !1 !== e.envInfoComplete,
          repositoryInfo: !1 !== e.repositoryInfoComplete,
          customSubagents: !1 !== e.customSubagentsInfoComplete,
          agentSkills: !1 !== e.agentSkillsInfoComplete,
          gitRepos: !1 !== e.gitRepoInfoComplete,
          gitStatus: !1 !== e.gitStatusInfoComplete,
          mcp: !1 !== e.mcpInfoComplete,
          mcpFileSystem: !1 !== e.mcpFileSystemInfoComplete
        };
      }
      function fbe(e) {
        return hbe.filter(t => e[t]).length;
      }
      function gbe(e) {
        if ("object" != typeof e || null === e) return;
        const t = e,
          r = {};
        for (const e of hbe) {
          const n = t[e];
          if ("boolean" != typeof n) return;
          r[e] = n;
        }
        return r;
      }
      function ybe(e) {
        return void 0 !== e.previousCompleteness && (t = e.previousCompleteness, !hbe.every(e => t[e])) && (r = e.previousCompleteness, n = e.currentCompleteness, hbe.every(e => !1 === r[e] || !0 === n[e]) && fbe(n) > fbe(r));
        var t, r, n;
      }
      function vbe(e) {
        return "number" == typeof e && Number.isInteger(e) && e >= 0 ? e : void 0;
      }
      function wbe(e) {
        if (!e.hasUserInfo) return !1;
        const t = e.previousEpoch ?? 0;
        return e.currentEpoch > t;
      }
      function bbe(e) {
        return e.suppliesMemoryContext && e.hasExistingMessages && !e.firstMessageIsUserInfo && e.currentEpoch > 0;
      }
      function _be(e) {
        const t = (0, P8.oL)(e),
          r = (0, P8.oL)((0, xn.normalize)((0, xn.dirname)(t))),
          n = r.split("/");
        for (let e = n.length - 2; e >= 0; e--) if (".cursor" === n[e] && "rules" === n[e + 1]) {
          const t = n.slice(0, e);
          return 0 === t.length ? "/" : t.join("/");
        }
        return r;
      }
      function Sbe({
        stores: e,
        dynamicMountEnabled: t
      }) {
        const r = e.find(e => e.kind === Q.$q.PRINCIPAL && "user" === e.alias),
          n = e.some(e => e.readOnly),
          o = e.some(e => e.kind === Q.$q.PRINCIPAL && "bot" === e.alias);
        return VV("p", {
          children: ["Available persistent agent stores:", GV("br", {}), 0 === e.length ? "- none mounted at start" : e.map(e => `- ${(e => {
            const t = e.readOnly ? " (read-only)" : "",
              r = void 0 !== e.alias && e.alias.length > 0 ? ` "${e.alias}"` : "";
            switch (e.kind) {
              case Q.$q.SELF:
                return void 0 === e.inheritedFromPath ? `Current agent's store: ${e.path}${t}` : `Current agent's store: ${e.path}${t} (inherited from the parent agent; a symlink to ${e.inheritedFromPath})`;
              case Q.$q.PRINCIPAL:
                switch (e.alias) {
                  case "user":
                    return `User's personal store: ${e.path}${t}`;
                  case "team":
                    return `Current team's shared store: ${e.path}${t}`;
                  case fX:
                    return `Current automation's shared store: ${e.path}${t}`;
                  case "bot":
                    return `This bot's own store: ${e.path}${t}`;
                  case "home":
                    return `Current named agent's shared home store: ${e.path}${t}`;
                  default:
                    return `${e.path}${t}`;
                }
              case Q.$q.PEER:
                return `Peer agent store${r}: ${e.path}${t}`;
              case Q.$q.SHARE:
                return `Shared store${r}: ${e.path}${t}`;
              default:
                return `${e.path}${t}`;
            }
          })(e)}`).join("\n"), GV("br", {}), n ? "Use normal file tools with these absolute paths. Stores marked (read-only) must not be written to; all other stores support reads and writes. " : "Use normal file tools with these absolute paths to read or write store contents. ", void 0 !== r && `When the user says "my user store" or "my personal store," use ${r.path}. `, o && !t && "The bot's own store is mounted on first access; if a read of it fails right after its access changed, retry once. ", t ? xbe : "Only use stores listed here; omitted stores are unavailable."]
        });
      }
      const xbe = `The stores listed are mounted now. A store id you were given (for example by the bot that launched you) opens at ${_X}/<store-id>: it is mounted on first access when you are authorized, and the path does not exist when you are not. A path whose access changed may take up to ten minutes to update.`,
        kbe = "You are operating in a Cursor worktree, do not edit files outside of it unless explicitly asked to do so by the user.",
        Tbe = "If editing a git workspace within your current directory, do not search or edit non-primary worktrees unless the user explicitly requests you to do so.",
        Ebe = "This applies especially to Cursor-managed worktrees in ~/.cursor/worktrees.";
      function Cbe(e, t) {
        try {
          const r = new Intl.DateTimeFormat("en-US", {
              timeZone: t,
              weekday: "long",
              month: "short",
              day: "2-digit",
              year: "numeric"
            }).formatToParts(e),
            n = {};
          for (const e of r) "literal" !== e.type && (n[e.type] = e.value);
          const o = n.weekday,
            s = n.month,
            i = n.day,
            a = n.year;
          if (o && s && i && a) {
            return `${o} ${s} ${Number.parseInt(i, 10).toString()}, ${a}`;
          }
        } catch {}
      }
      function Ibe(e) {
        if (!e) return "";
        if (e.length <= 1e4) return e;
        let t = e.slice(0, 1e4);
        const r = t.lastIndexOf("\n");
        return r > 0 && (t = t.slice(0, r)), `${t}\n\n... (git status truncated)`;
      }
      function Abe(e, t) {
        if ("fileGlobbed" === e.type?.type.case) {
          const t = e.type?.type.value.globs.join(", ");
          return `${EG(e.content ?? "")}, glob pattern(s) for applicable files: ${t}`;
        }
        return "agentFetched" === e.type?.type.case ? e.type?.type.value.description : "global" === e.type?.type.case ? `${EG(e.content ?? "")}, applicable for all files within ${t}` : void 0;
      }
      function Pbe({
        env: e,
        dsv3: t,
        hasGitRepos: r,
        gitRepoInfoComplete: n,
        gitRepos: o,
        todaysDate: s,
        terminalsFolder: i,
        agentSharedNotesFolder: a,
        agentConversationNotesFolder: l,
        metaAgentNotesDirectory: c,
        metaAgentNotesEnabled: u,
        displayTodaysDate: d,
        displayGitRepoStatusLine: p,
        displayUnknownWorkspacePath: h,
        agentStorePathsAdvertisedInPromptEnabled: m
      }) {
        const f = r ? o.length > 1 ? `at:\n${o.map(e => `- ${e.path}`).join("\n")}` : `at ${o[0].path}` : "",
          g = !1 === n ? r ? `Yes (potentially incomplete while git repository detection is still warming), currently found ${f}` : "Unknown (git repository detection still warming)" : r ? `Yes, ${f}` : "No",
          y = !r && !1 !== n,
          v = e.mountedAgentStores ?? [],
          w = v.filter(e => {
            const t = e.kind === Q.$q.PRINCIPAL;
            return (!t || "team" !== e.alias) && (m || !(t && "user" === e.alias));
          }),
          b = w.some(e => e.kind === Q.$q.PRINCIPAL && "user" === e.alias),
          _ = v.some(e => e.kind === Q.$q.PRINCIPAL && e.alias === fX),
          S = w.some(e => e.kind === Q.$q.PEER),
          x = w.some(e => e.kind === Q.$q.SELF),
          k = w.some(e => e.kind === Q.$q.PRINCIPAL && "bot" === e.alias),
          T = !0 === e.agentStoreDynamicMountEnabled,
          E = b || k || S || !_ && (x || T);
        return VV("section", t ? {
          title: "user_info",
          children: [VV("p", {
            children: ["OS Version: ", e.osVersion]
          }), VV("p", {
            children: ["Shell: ", e.shell ?? "bash"]
          }), e.workspacePaths.length > 1 ? VV("p", {
            children: ["Workspace Paths:", GV("br", {}), e.workspacePaths.map(e => `- ${e}`).join("\n")]
          }) : 1 === e.workspacePaths.length ? VV("p", {
            children: ["Workspace Path: ", e.workspacePaths[0], (0, P8.kM)(e.workspacePaths[0]) && VV(YV, {
              children: [GV("br", {}), kbe]
            }), y && VV(YV, {
              children: [GV("br", {}), Tbe]
            }), y && !0 === e.isWorkingDirHomeDir && VV(YV, {
              children: [GV("br", {}), Ebe]
            })]
          }) : h ? GV("p", {
            children: "Workspace Path: unknown"
          }) : null, p && VV("p", {
            children: ["Is directory a git repo: ", g]
          }), i && VV("p", {
            children: ["Terminals folder: ", i]
          }), E && GV(Sbe, {
            stores: w,
            dynamicMountEnabled: T
          }), d && VV("p", {
            children: ["Today's date: ", s]
          }), !0 === u && c && VV("p", {
            children: ["Meta-agent notes folder: ", c]
          }), GV("p", {
            children: "Note: Prefer using absolute paths over relative paths as tool call args when possible."
          })]
        } : {
          title: "user_info",
          children: [VV("p", {
            children: ["OS Version: ", e.osVersion]
          }), VV("p", {
            children: ["Shell: ", e.shell ?? "bash"]
          }), e.workspacePaths.length > 1 ? VV("p", {
            children: ["Workspace Paths:", GV("br", {}), e.workspacePaths.map(e => `- ${e}`).join("\n")]
          }) : 1 === e.workspacePaths.length ? VV("p", {
            children: ["Workspace Path: ", e.workspacePaths[0], (0, P8.kM)(e.workspacePaths[0]) && VV(YV, {
              children: [GV("br", {}), kbe]
            }), y && VV(YV, {
              children: [GV("br", {}), Tbe]
            }), y && !0 === e.isWorkingDirHomeDir && VV(YV, {
              children: [GV("br", {}), Ebe]
            })]
          }) : h ? GV("p", {
            children: "Workspace Path: unknown"
          }) : null, p && VV("p", {
            children: ["Is directory a git repo: ", g]
          }), d && VV("p", {
            children: ["Today's date: ", s]
          }), i && VV("p", {
            children: ["Terminals folder: ", i]
          }), E && GV(Sbe, {
            stores: w,
            dynamicMountEnabled: T
          }), a && !0 !== u && VV("p", {
            children: ["Agent shared notes folder: ", a]
          }), (!0 === u ? c : l) && GV("p", {
            children: !0 === u ? `Meta-agent notes folder: ${c}` : `Agent conversation notes folder: ${l}`
          })]
        });
      }
      function Mbe({
        notesDirectory: e
      }) {
        return GV("section", {
          title: "project_notes_directory",
          children: lwe(e)
        });
      }
      function Rbe(e) {
        const t = e.trim();
        return "" === t ? "" : `\`\`\`\n${t}\n\`\`\``;
      }
      function Obe({
        gitRepos: e,
        gitReposWithStatus: t,
        initialWorkingDirectory: r,
        agentType: n,
        toolInfo: o
      }) {
        const s = void 0 !== r && "" !== r.trim() ? r.trim() : void 0,
          i = n === $X.BACKGROUND && e.length > 1 ? "This cloud workspace has multiple independent git repositories, each listed below with its own status." : void 0,
          a = void 0 !== i ? void 0 !== s ? `${i} The agent process initial working directory is ${s}.` : i : void 0,
          l = n === $X.BACKGROUND && e.length > 1 && void 0 !== o?.allTools.PR_MANAGEMENT,
          c = new Set(t.map(e => e.path)),
          u = l ? function (e, t) {
            const r = new Set(t.map(e => e.path)),
              n = e.filter(e => !r.has(e.path) && void 0 !== e.remoteUrl && "" !== e.remoteUrl.trim());
            return [...t, ...n];
          }(e, t) : t;
        return VV("section", {
          title: "git_status",
          children: [GV("p", {
            children: "This is the git status at the start of the conversation. Note that this status is a snapshot in time, and will not update during the conversation."
          }), void 0 !== a && GV("p", {
            children: a
          }), u.map((e, t) => {
            const r = l && void 0 !== e.remoteUrl && "" !== e.remoteUrl.trim() ? function (e) {
                const t = e.trim();
                if ("" === t) return t;
                try {
                  const e = new URL(t);
                  return e.username = "", e.password = "", e.toString();
                } catch {
                  return t;
                }
              }(e.remoteUrl) : void 0,
              n = c.has(e.path);
            return VV(YV, {
              children: [t > 0 && GV("br", {}), GV("br", {}), VV("p", {
                children: ["Git repo: ", e.path, void 0 !== r && ` (remote: ${r})`]
              }), n && Rbe(Ibe(e.status))]
            });
          })]
        });
      }