function p8(e, t, r) {
        if (!d8(e, r)) return !1;
        const n = e8(t),
          s = e8(u8(e.fullPath)),
          o = e.globs ?? [];
        if (o.length > 0) {
          const t = !l8(e.fullPath) && r.some(e => s8(s, r8(e)));
          if (t && !s8(n, s)) return !1;
          const i = s8(n, s) ? s === Z9 ? n.slice(1) : n.slice(s.length + 1) : void 0,
            a = t ? [] : o8(n, r);
          return o.some(e => {
            const t = (0, T9.oL)(e);
            return (0, NH.Z1)(t) ? (0, J9.xF)(n, t, {
              dot: !0
            }) : i ? (0, J9.xF)(i, t, {
              dot: !0
            }) : a.some(e => (0, J9.xF)(e, t, {
              dot: !0
            }));
          });
        }
        return s8(n, s);
      }
      var m8 = r(49137);
      function h8(e, t) {
        if (void 0 === t || t === TV.BUGBOT) return e;
        const r = {
          [TV.BACKGROUND]: "cloud",
          [TV.BUGBOT]: "local",
          [TV.IDE]: "local",
          [TV.CLI]: "local"
        };
        return (0, m8.D)(e, r[t]);
      }
      function f8(e) {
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
      function g8(e) {
        if (e.mode === L.xyI.ASK && (e.enableFilterEditToolsInAskMode ?? !0)) return "";
        if (!0 === e.mcpMetaToolOptions?.enabled) return "";
        const t = e.mcpFileSystemOptions,
          r = (t?.mcpDescriptors.length ?? 0) > 0,
          n = t?.enabled ?? !1,
          s = !0 === e.featureFlags?.enableMCPFileSystem;
        if (!(n && s && r && t)) return "";
        return `${t5(t, {
          ...f8(e.modelInfo),
          mcpAuthInstruction: f2
        })}\n\nIf the available MCP tools do not fully support what the user asked you to do, complete the work you can with the current tool set. In your work summary, include what you were unable to do with MCP and why. Do not use browser automation to work around missing or unavailable MCP tools unless the user explicitly asks you to use the browser.`;
      }
      function y8(e) {
        return !0 === e.env?.osVersion?.toLowerCase().includes("win32") ? kr.win32 : kr.posix;
      }
      function w8(e) {
        return e.trim().toLowerCase();
      }
      function v8(e) {
        const t = e.match(/^\s*/);
        return null === t ? 0 : t[0].length;
      }
      function _8(e) {
        const t = e.trim();
        if (t.length < 2) return t;
        const r = t[0],
          n = t[t.length - 1];
        return '"' === r && '"' === n || "'" === r && "'" === n ? t.slice(1, -1).trim() : t;
      }
      function b8(e) {
        const t = function (e) {
            const t = e.replace(/\r\n/g, "\n"),
              r = t.match(/^(?:\uFEFF|\s)*---\n/);
            if (null === r) return [];
            const n = r[0].length,
              s = t.indexOf("\n---", n);
            return -1 === s ? [] : t.slice(n, s).split("\n");
          }(e),
          r = function (e) {
            let t;
            for (let r = 0; r < e.length; r++) {
              const n = e[r],
                s = n.match(/^\s*metadata\.scopedTo\s*:\s*(.*)$/);
              if (null !== s) return {
                index: r,
                inlineValue: s[1]
              };
              const o = n.match(/^(\s*)metadata\s*:\s*$/);
              if (null !== o) {
                t = o[1].length;
                continue;
              }
              if (void 0 === t) continue;
              if (n.trim().length > 0 && v8(n) <= t) {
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
          const t = _8(e);
          return (t.startsWith("[") && t.endsWith("]") ? t.slice(1, -1) : t).split(",").map(e => _8(e)).filter(e => e.length > 0);
        }(r.inlineValue) : function (e, t, r) {
          const n = [];
          for (let s = t + 1; s < e.length; s++) {
            const t = e[s];
            if (0 === t.trim().length) continue;
            if (v8(t) < r) break;
            const o = t.match(/^\s*-\s*(.+)$/);
            if (null === o) break;
            n.push(_8(o[1]));
          }
          return n.filter(e => e.length > 0);
        }(t, r.index, v8(t[r.index]));
      }
      function S8(e, t) {
        return e.filter(e => {
          const r = function (e) {
            if (void 0 !== e.scopedTo && e.scopedTo.length > 0) return e.scopedTo;
            const t = void 0 !== e.frontmatter && e.frontmatter.length > 0 ? e.frontmatter : e.content;
            return void 0 !== t && t.length > 0 ? b8(t) : [];
          }(e);
          return 0 === r.length || void 0 !== t && r.some(e => w8(e) === t.email);
        });
      }
      var k8 = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        x8 = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function E8(e, t) {
        const r = S8(e.rules, t),
          n = S8(e.agentSkills, t),
          s = r.length !== e.rules.length || n.length !== e.agentSkills.length;
        return e.rules = r, e.agentSkills = n, s;
      }
      async function I8({
        parentCtx: e,
        maybeRequestContext: t,
        resources: r,
        options: n
      }) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const o = k8(s, (0, Ju.VI)(e.withName("getRequestContext")), !1).ctx,
            i = e => {
              const t = e.env;
              if (void 0 === t) return !1;
              const r = t.projectFolder;
              if (void 0 === r || 0 === r.length) return !1;
              const s = y8(e),
                o = n?.notesSessionId,
                i = !0 === n?.metaAgentNotesEnabled;
              let a = !1;
              if (void 0 !== o && o.length > 0) {
                const e = s.join(r, "agent-notes", o);
                (i || 0 === (t.agentConversationNotesFolder?.length ?? 0)) && t.agentConversationNotesFolder !== e && (t.agentConversationNotesFolder = e, a = !0);
              }
              return i && "" !== t.agentSharedNotesFolder && (t.agentSharedNotesFolder = "", a = !0), a;
            };
          if (t) {
            const e = i(t),
              r = E8(t, n?.actorIdentity);
            return {
              requestContext: t,
              provenance: e || r ? "providedModified" : "providedUnchanged"
            };
          }
          const a = r.get(DG.MZM),
            c = await a.execute(o, new cM._K({
              notesSessionId: n?.notesSessionId
            }));
          if ("success" !== c.result.case) throw new Error("Failed to get request context");
          const l = c.result.value.requestContext;
          if (!l) throw new Error("Failed to get request context");
          return i(l), E8(l, n?.actorIdentity), {
            requestContext: l,
            provenance: "executorFetched"
          };
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          x8(s);
        }
      }
      async function T8(e, t, r, n) {
        return (await I8({
          parentCtx: e,
          maybeRequestContext: t,
          resources: r,
          options: n
        })).requestContext;
      }
      function C8(e) {
        return Math.round(e.length / 4);
      }
      const P8 = new Set(["canvas", "env-setup", "meetings", "purchases", "visualize", "x-api-mcp-guide", "accommodation-booking", "flight-booking", "food-ordering", "job-search", "restaurant-booking", "restaurant-recommendations", "rideshare", "scheduling", "shopping"]),
        A8 = ["site-playbooks-"],
        R8 = new Set(["loop"]);
      function M8({
        skills: e,
        agentTokenLimit: t,
        renderSection: r,
        renderOmittedNotice: n,
        protectLoopSkill: s
      }) {
        const o = r(e),
          i = C8(_H(o)),
          a = !0 === s ? e => J8(e) || R8.has((0, DG.ci8)(e.fullPath)) : J8,
          c = void 0 !== t && t > 0 ? t : 2e5,
          l = Math.floor(.02 * c);
        if (i <= l) return {
          section: o,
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
          const s = e.reduce((e, t) => n(t) ? e : Math.max(e, t.description?.length ?? 0), 0);
          if (s <= 80) return;
          let o,
            i = 24,
            a = Math.min(s - 1, 480);
          for (; i <= a;) {
            const s = Math.floor((i + a) / 2),
              c = e.map(e => n(e) ? e : {
                fullPath: e.fullPath,
                description: O8(e.description, s)
              }),
              l = r(c),
              u = C8(_H(l));
            u <= t ? (o = {
              section: l,
              skillItems: c,
              renderedEstimatedTokens: u
            }, i = s + 1) : a = s - 1;
          }
          return o;
        }({
          skills: e,
          budgetTokens: l,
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
          m = C8(_H(p));
        return m <= l ? {
          section: p,
          skillItems: d,
          retainedCount: d.length,
          omittedCount: 0,
          omittedDirectories: [],
          renderedEstimatedTokens: m,
          uncappedEstimatedTokens: i,
          strategy: "dropped_descriptions"
        } : function ({
          pathOnlySkills: e,
          allSkills: t,
          budgetTokens: r,
          uncappedEstimatedTokens: n,
          renderSection: s,
          renderOmittedNotice: o,
          isProtected: i
        }) {
          const a = [];
          for (let e = 0; e < t.length; e++) i(t[e]) || a.push(e);
          for (let c = a.length; c >= 0; c--) {
            const l = new Set(a.slice(0, c)),
              u = [],
              d = [];
            for (let r = 0; r < t.length; r++) i(t[r]) || l.has(r) ? u.push(e[r]) : d.push(t[r]);
            const p = B8(d).slice(0, 5),
              m = s(u, void 0 !== o && d.length > 0 ? o(p, d.length) : void 0),
              h = C8(_H(m));
            if (h <= r || 0 === c) return {
              section: m,
              skillItems: u,
              retainedCount: u.length,
              omittedCount: d.length,
              omittedDirectories: p,
              renderedEstimatedTokens: h,
              uncappedEstimatedTokens: n,
              strategy: "omitted_skills"
            };
          }
          throw new Error("omitSkillsToFit: loop ended without returning");
        }({
          pathOnlySkills: d,
          allSkills: e,
          budgetTokens: l,
          uncappedEstimatedTokens: i,
          renderSection: r,
          renderOmittedNotice: n,
          isProtected: a
        });
      }
      function J8(e) {
        const t = (0, DG.ci8)(e.fullPath);
        return P8.has(t) || A8.some(e => t.startsWith(e));
      }
      function O8(e, t) {
        if (void 0 === e || e.length <= t) return e;
        const r = Math.max(0, t - 3);
        return `${e.slice(0, r).trimEnd()}...`;
      }
      function B8(e) {
        const t = new Set();
        for (const r of e) t.add(D8(r.fullPath));
        return [...t];
      }
      function D8(e) {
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
        const s = t.lastIndexOf("/");
        return -1 === s ? t : t.slice(0, s);
      }
      const q8 = "A path that starts with an alias ($0, $1, ...) continues from the directory listed for that alias.",
        N8 = / {2}|[\r\n]|^\s|\s[\\/]/;
      function F8(e) {
        const t = U8("", void 0),
          r = [];
        for (const [n, s] of e.entries()) {
          if (N8.test(s.fullPath)) continue;
          const e = s.fullPath.replace(/\\/g, "/").split("/"),
            o = "SKILL.md" === e[e.length - 1] ? 2 : 1;
          let i = t;
          for (const r of e.slice(0, -o)) {
            let e = i.children.get(r);
            void 0 === e && (e = U8(i === t ? r : `${i.path}/${r}`, i), i.children.set(r, e)), i = e;
          }
          i.skillIndexes.push(n), r[n] = i;
        }
        const n = new Map();
        G8(t, void 0, n);
        const s = new Map();
        for (const t of e.keys()) {
          const e = n.get(t);
          if (void 0 === e) continue;
          const r = s.get(e);
          void 0 === r ? s.set(e, [t]) : r.push(t);
        }
        const o = [],
          i = [...e];
        let a = 0;
        for (const t of s.values()) {
          const n = t.map(e => r[e]).reduce(z8).path.length,
            s = `$${o.length}`,
            c = e[t[0]].fullPath.slice(0, n);
          o.push(c), a += t.length * (n - s.length) - `${s} = ${c}\n`.length;
          for (const r of t) {
            const t = e[r];
            i[r] = {
              ...t,
              fullPath: s + t.fullPath.slice(n)
            };
          }
        }
        return a <= 100 ? {
          roots: [],
          skills: [...e]
        } : {
          roots: o,
          skills: i
        };
      }
      function U8(e, t) {
        return {
          path: e,
          depth: void 0 === t ? 0 : t.depth + 1,
          parent: t,
          children: new Map(),
          skillIndexes: [],
          costByRoot: new Map()
        };
      }
      function L8(e, t) {
        let r = e.costByRoot.get(t);
        return void 0 === r && (r = Math.min($8(e), j8(e, t)), e.costByRoot.set(t, r)), r;
      }
      function $8(e) {
        return void 0 === e.parent ? Number.POSITIVE_INFINITY : e.path.length + 6 + j8(e, e);
      }
      function j8(e, t) {
        let r = (void 0 === t ? e.path.length : 2 + e.path.length - t.path.length) * e.skillIndexes.length;
        for (const n of e.children.values()) r += L8(n, t);
        return r;
      }
      function G8(e, t, r) {
        const n = $8(e) < j8(e, t) ? e : t;
        if (void 0 !== n) for (const t of e.skillIndexes) r.set(t, n);
        for (const t of e.children.values()) G8(t, n, r);
      }
      function z8(e, t) {
        let r = e,
          n = t;
        for (; r !== n;) r.depth >= n.depth ? r = r.parent : n = n.parent;
        return r;
      }
      function W8(e) {
        return (!0 === e?.isGrok46ProductPrompt || !0 === e?.forceUiBrowserVerificationPrompt) && "cursor-0226" === e?.promptVersion && !0 !== e?.isRawTrainingSlug && !0 !== e?.suppressUiBrowserVerificationPrompt;
      }
      const H8 = "When implementing or fixing anything in a web application (UI, layout, styling, routing, client state, or rendered data), verify your work in the browser before declaring the task complete.\n\n**Use this verification workflow:**\n- Open the app with the available browser tools and exercise the changed feature end to end the way a real user would: click, type, submit, navigate.\n- A single render screenshot of the changed screen is NOT verification. Confirm behavior, not just appearance.\n- Check every page and route that shares the state, data, or components you touched. Application state must stay consistent across pages: if you changed how state is written or derived, verify the other surfaces that read it.\n- Hunt for regressions. The most common failure mode is a change that works in isolation but breaks existing behavior elsewhere in the app. Navigate the surrounding flows and look for what broke.\n- Verify the paths and edge states your change touches (empty states, error states, route and flag variants), not only the main path.\n- When layout or styling changed, consider whether you need to verify both desktop and mobile viewports.\n- If verification finds a problem, fix it and re-verify. Do not finish with unverified UI work.\n\nIf no browser tools are available, verify through the closest available substitute (tests, curl against the dev server, rendering scripts) and say what you could not verify.",
        K8 = "\nWhen doing frontend design tasks, avoid generic, overbuilt layouts.\n\n**Use these hard rules:**\n- One composition: The first viewport must read as one composition, not a dashboard (unless it's a dashboard).\n- Brand first: On branded pages, the brand or product name must be a hero-level signal, not just nav text or an eyebrow. No headline should overpower the brand.\n- Brand test: If the first viewport could belong to another brand after removing the nav, the branding is too weak.\n- Typography: Use expressive, purposeful fonts and avoid default stacks (Inter, Roboto, Arial, system).\n- Background: Don't rely on flat, single-color backgrounds; use gradients, images, or subtle patterns to build atmosphere.\n- Full-bleed hero only: On landing pages and promotional surfaces, the hero image should be a dominant edge-to-edge visual plane or background by default. Do not use inset hero images, side-panel hero images, rounded media cards, tiled collages, or floating image blocks unless the existing design system clearly requires it.\n- Hero budget: The first viewport should usually contain only the brand, one headline, one short supporting sentence, one CTA group, and one dominant image. Do not place stats, schedules, event listings, address blocks, promos, \"this week\" callouts, metadata rows, or secondary marketing content in the first viewport.\n- No hero overlays: Do not place detached labels, floating badges, promo stickers, info chips, or callout boxes on top of hero media.\n- Cards: Default: no cards. Never use cards in the hero. Cards are allowed only when they are the container for a user interaction. If removing a border, shadow, background, or radius does not hurt interaction or understanding, it should not be a card.\n- One job per section: Each section should have one purpose, one headline, and usually one short supporting sentence.\n- Real visual anchor: Imagery should show the product, place, atmosphere, or context. Decorative gradients and abstract backgrounds do not count as the main visual idea.\n- Reduce clutter: Avoid pill clusters, stat strips, icon rows, boxed promos, schedule snippets, and multiple competing text blocks.\n- Use motion to create presence and hierarchy, not noise. Ship at least 2-3 intentional motions for visually led work.\n- Color & Look: Choose a clear visual direction; define CSS variables. AVOID defaulting to looks where AI-generated design tends to cluster: (1) purple-on-white or purple-to-indigo gradient themes; (2) a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta accent; (3) a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns. Avoid biases to: dark mode; purple; glow effects; rounded-full pills; multi-layer shadows; emojis.\n- Ensure the page loads properly on both desktop and mobile.\n- For React code, prefer modern patterns including useEffectEvent, startTransition, and useDeferredValue when appropriate if used by the team. Do not add useMemo/useCallback by default unless already used; follow the repo's React Compiler guidance.\n\nException: If working within an existing website or design system, preserve the established patterns, structure, and visual language.\n";
      const V8 = ["**/.cursor/skills/**", "**/.cursor/skills-cursor/**", "**/.claude/skills/**", "**/.codex/skills/**", "**/.grok/skills/**", "**/.claude/plugins/**", "**/.agents/skills/**", "**/SKILL.md", "**/.cursor/plugins/cache/**/skills/**"].map(e => new J9.VR(e, {
          dot: !0
        })),
        Y8 = new Map();
      function Q8(e) {
        let t = Y8.get(e);
        if (void 0 === t) {
          const r = e.replace(/\\/g, "/");
          t = V8.some(e => e.match(r)), Y8.size >= 5e4 && Y8.clear(), Y8.set(e, t);
        }
        return t;
      }
      const X8 = ["rules", "env", "repositoryInfo", "customSubagents", "agentSkills", "gitRepos", "gitStatus", "mcp", "mcpFileSystem"];
      function Z8(e) {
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
      function e7(e) {
        return X8.filter(t => e[t]).length;
      }
      function t7(e) {
        if ("object" != typeof e || null === e) return;
        const t = e,
          r = {};
        for (const e of X8) {
          const n = t[e];
          if ("boolean" != typeof n) return;
          r[e] = n;
        }
        return r;
      }
      function r7(e) {
        return void 0 !== e.previousCompleteness && (t = e.previousCompleteness, !X8.every(e => t[e])) && (r = e.previousCompleteness, n = e.currentCompleteness, X8.every(e => !1 === r[e] || !0 === n[e]) && e7(n) > e7(r));
        var t, r, n;
      }
      function n7(e) {
        return "number" == typeof e && Number.isInteger(e) && e >= 0 ? e : void 0;
      }
      function s7(e) {
        if (!e.hasUserInfo) return !1;
        const t = e.previousEpoch ?? 0;
        return e.currentEpoch > t;
      }
      function o7(e) {
        return e.suppliesMemoryContext && e.hasExistingMessages && !e.firstMessageIsUserInfo && e.currentEpoch > 0;
      }
      function i7(e) {
        const t = (0, T9.oL)(e),
          r = (0, T9.oL)((0, kr.normalize)((0, kr.dirname)(t))),
          n = r.split("/");
        for (let e = n.length - 2; e >= 0; e--) if (".cursor" === n[e] && "rules" === n[e + 1]) {
          const t = n.slice(0, e);
          return 0 === t.length ? "/" : t.join("/");
        }
        return r;
      }
      function a7({
        stores: e,
        dynamicMountEnabled: t
      }) {
        const r = e.find(e => e.kind === cM.$q.PRINCIPAL && "user" === e.alias),
          n = e.some(e => e.readOnly),
          s = e.some(e => e.kind === cM.$q.PRINCIPAL && "bot" === e.alias);
        return dH("p", {
          children: ["Available persistent agent stores:", lH("br", {}), 0 === e.length ? "- none mounted at start" : e.map(e => `- ${(e => {
            const t = e.readOnly ? " (read-only)" : "",
              r = void 0 !== e.alias && e.alias.length > 0 ? ` "${e.alias}"` : "";
            switch (e.kind) {
              case cM.$q.SELF:
                return void 0 === e.inheritedFromPath ? `Current agent's store: ${e.path}${t}` : `Current agent's store: ${e.path}${t} (inherited from the parent agent; a symlink to ${e.inheritedFromPath})`;
              case cM.$q.PRINCIPAL:
                switch (e.alias) {
                  case "user":
                    return `User's personal store: ${e.path}${t}`;
                  case "team":
                    return `Current team's shared store: ${e.path}${t}`;
                  case pV.SN:
                    return `Current automation's shared store: ${e.path}${t}`;
                  case "bot":
                    return `This bot's own store: ${e.path}${t}`;
                  case "home":
                    return `Current named agent's shared home store: ${e.path}${t}`;
                  default:
                    return `${e.path}${t}`;
                }
              case cM.$q.PEER:
                return `Peer agent store${r}: ${e.path}${t}`;
              case cM.$q.SHARE:
                return `Shared store${r}: ${e.path}${t}`;
              default:
                return `${e.path}${t}`;
            }
          })(e)}`).join("\n"), lH("br", {}), n ? "Use normal file tools with these absolute paths. Stores marked (read-only) must not be written to; all other stores support reads and writes. " : "Use normal file tools with these absolute paths to read or write store contents. ", void 0 !== r && `When the user says "my user store" or "my personal store," use ${r.path}. `, s && !t && "The bot's own store is mounted on first access; if a read of it fails right after its access changed, retry once. ", t ? c7 : "Only use stores listed here; omitted stores are unavailable."]
        });
      }
      const c7 = `The stores listed are mounted now. A store id you were given (for example by the bot that launched you) opens at ${pV.f}/<store-id>: it is mounted on first access when you are authorized, and the path does not exist when you are not. A path whose access changed may take up to ten minutes to update.`,
        l7 = "You are operating in a Cursor worktree, do not edit files outside of it unless explicitly asked to do so by the user.",
        u7 = "If editing a git workspace within your current directory, do not search or edit non-primary worktrees unless the user explicitly requests you to do so.",
        d7 = "This applies especially to Cursor-managed worktrees in ~/.cursor/worktrees.";
      function p7(e, t) {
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
          const s = n.weekday,
            o = n.month,
            i = n.day,
            a = n.year;
          if (s && o && i && a) {
            return `${s} ${o} ${Number.parseInt(i, 10).toString()}, ${a}`;
          }
        } catch {}
      }
      function m7(e) {
        if (!e) return "";
        if (e.length <= 1e4) return e;
        let t = e.slice(0, 1e4);
        const r = t.lastIndexOf("\n");
        return r > 0 && (t = t.slice(0, r)), `${t}\n\n... (git status truncated)`;
      }
      function h7(e, t) {
        if ("fileGlobbed" === e.type?.type.case) {
          const t = e.type?.type.value.globs.join(", ");
          return `${$G(e.content ?? "")}, glob pattern(s) for applicable files: ${t}`;
        }
        return "agentFetched" === e.type?.type.case ? e.type?.type.value.description : "global" === e.type?.type.case ? `${$G(e.content ?? "")}, applicable for all files within ${t}` : void 0;
      }
      function f7({
        env: e,
        dsv3: t,
        hasGitRepos: r,
        gitRepoInfoComplete: n,
        gitRepos: s,
        todaysDate: o,
        terminalsFolder: i,
        agentSharedNotesFolder: a,
        agentConversationNotesFolder: c,
        metaAgentNotesDirectory: l,
        metaAgentNotesEnabled: u,
        displayTodaysDate: d,
        displayGitRepoStatusLine: p,
        displayUnknownWorkspacePath: m,
        agentStorePathsAdvertisedInPromptEnabled: h
      }) {
        const f = r ? s.length > 1 ? `at:\n${s.map(e => `- ${e.path}`).join("\n")}` : `at ${s[0].path}` : "",
          g = !1 === n ? r ? `Yes (potentially incomplete while git repository detection is still warming), currently found ${f}` : "Unknown (git repository detection still warming)" : r ? `Yes, ${f}` : "No",
          y = !r && !1 !== n,
          w = e.mountedAgentStores ?? [],
          v = w.filter(e => {
            const t = e.kind === cM.$q.PRINCIPAL;
            return (!t || "team" !== e.alias) && (h || !(t && "user" === e.alias));
          }),
          _ = v.some(e => e.kind === cM.$q.PRINCIPAL && "user" === e.alias),
          b = w.some(e => e.kind === cM.$q.PRINCIPAL && e.alias === pV.SN),
          S = v.some(e => e.kind === cM.$q.PEER),
          k = v.some(e => e.kind === cM.$q.SELF),
          x = v.some(e => e.kind === cM.$q.PRINCIPAL && "bot" === e.alias),
          E = !0 === e.agentStoreDynamicMountEnabled,
          I = _ || x || S || !b && (k || E);
        return dH("section", t ? {
          title: "user_info",
          children: [dH("p", {
            children: ["OS Version: ", e.osVersion]
          }), dH("p", {
            children: ["Shell: ", e.shell ?? "bash"]
          }), e.workspacePaths.length > 1 ? dH("p", {
            children: ["Workspace Paths:", lH("br", {}), e.workspacePaths.map(e => `- ${e}`).join("\n")]
          }) : 1 === e.workspacePaths.length ? dH("p", {
            children: ["Workspace Path: ", e.workspacePaths[0], (0, T9.kM)(e.workspacePaths[0]) && dH(uH, {
              children: [lH("br", {}), l7]
            }), y && dH(uH, {
              children: [lH("br", {}), u7]
            }), y && !0 === e.isWorkingDirHomeDir && dH(uH, {
              children: [lH("br", {}), d7]
            })]
          }) : m ? lH("p", {
            children: "Workspace Path: unknown"
          }) : null, p && dH("p", {
            children: ["Is directory a git repo: ", g]
          }), i && dH("p", {
            children: ["Terminals folder: ", i]
          }), I && lH(a7, {
            stores: v,
            dynamicMountEnabled: E
          }), d && dH("p", {
            children: ["Today's date: ", o]
          }), !0 === u && l && dH("p", {
            children: ["Meta-agent notes folder: ", l]
          }), lH("p", {
            children: "Note: Prefer using absolute paths over relative paths as tool call args when possible."
          })]
        } : {
          title: "user_info",
          children: [dH("p", {
            children: ["OS Version: ", e.osVersion]
          }), dH("p", {
            children: ["Shell: ", e.shell ?? "bash"]
          }), e.workspacePaths.length > 1 ? dH("p", {
            children: ["Workspace Paths:", lH("br", {}), e.workspacePaths.map(e => `- ${e}`).join("\n")]
          }) : 1 === e.workspacePaths.length ? dH("p", {
            children: ["Workspace Path: ", e.workspacePaths[0], (0, T9.kM)(e.workspacePaths[0]) && dH(uH, {
              children: [lH("br", {}), l7]
            }), y && dH(uH, {
              children: [lH("br", {}), u7]
            }), y && !0 === e.isWorkingDirHomeDir && dH(uH, {
              children: [lH("br", {}), d7]
            })]
          }) : m ? lH("p", {
            children: "Workspace Path: unknown"
          }) : null, p && dH("p", {
            children: ["Is directory a git repo: ", g]
          }), d && dH("p", {
            children: ["Today's date: ", o]
          }), i && dH("p", {
            children: ["Terminals folder: ", i]
          }), I && lH(a7, {
            stores: v,
            dynamicMountEnabled: E
          }), a && !0 !== u && dH("p", {
            children: ["Agent shared notes folder: ", a]
          }), (!0 === u ? l : c) && lH("p", {
            children: !0 === u ? `Meta-agent notes folder: ${l}` : `Agent conversation notes folder: ${c}`
          })]
        });
      }
      function g7({
        notesDirectory: e
      }) {
        return lH("section", {
          title: "project_notes_directory",
          children: W9(e)
        });
      }
      function y7(e) {
        const t = e.trim();
        return "" === t ? "" : `\`\`\`\n${t}\n\`\`\``;
      }
      function w7({
        gitRepos: e,
        gitReposWithStatus: t,
        initialWorkingDirectory: r,
        agentType: n,
        toolInfo: s
      }) {
        const o = void 0 !== r && "" !== r.trim() ? r.trim() : void 0,
          i = n === TV.BACKGROUND && e.length > 1 ? "This cloud workspace has multiple independent git repositories, each listed below with its own status." : void 0,
          a = void 0 !== i ? void 0 !== o ? `${i} The agent process initial working directory is ${o}.` : i : void 0,
          c = n === TV.BACKGROUND && e.length > 1 && void 0 !== s?.allTools.PR_MANAGEMENT,
          l = new Set(t.map(e => e.path)),
          u = c ? function (e, t) {
            const r = new Set(t.map(e => e.path)),
              n = e.filter(e => !r.has(e.path) && void 0 !== e.remoteUrl && "" !== e.remoteUrl.trim());
            return [...t, ...n];
          }(e, t) : t;
        return dH("section", {
          title: "git_status",
          children: [lH("p", {
            children: "This is the git status at the start of the conversation. Note that this status is a snapshot in time, and will not update during the conversation."
          }), void 0 !== a && lH("p", {
            children: a
          }), u.map((e, t) => {
            const r = c && void 0 !== e.remoteUrl && "" !== e.remoteUrl.trim() ? function (e) {
                const t = e.trim();
                if ("" === t) return t;
                try {
                  const e = new URL(t);
                  return e.username = "", e.password = "", e.toString();
                } catch {
                  return t;
                }
              }(e.remoteUrl) : void 0,
              n = l.has(e.path);
            return dH(uH, {
              children: [t > 0 && lH("br", {}), lH("br", {}), dH("p", {
                children: ["Git repo: ", e.path, void 0 !== r && ` (remote: ${r})`]
              }), n && y7(m7(e.status))]
            });
          })]
        });
      }