function lK(e, t, r) {
        if (0 === e.length) return "";
        const n = e.slice(0, Math.max(0, t)),
          s = new Set(n.map(e => e.relativeWorkspacePath)),
          o = e.slice(t).filter(e => !s.has(e.relativeWorkspacePath)),
          i = n.length > 0 ? `${function (e, t) {
            const r = {};
            for (const t of e) {
              const e = t.relativeWorkspacePath ?? "";
              r[e] || (r[e] = []), r[e].push(t);
            }
            let n = "";
            for (const [e, s] of Object.entries(r)) n += `${cK(e, s, t)}\n`;
            return n;
          }(n, r).trim()}\n\n` : "",
          a = o.map(e => function (e) {
            const t = e.relativeWorkspacePath ?? "",
              r = e.range?.startPosition?.line ?? 0,
              n = e.range?.endPosition?.line ?? 0,
              s = e.detailedLines ?? [],
              o = [];
            for (const e of s.slice(0, 10)) {
              if (!e.isSignature) break;
              {
                const t = e.text.trim();
                if ("" === t || "..." === t) continue;
                Number.isInteger(e.lineNumber) ? o.push(`${String(e.lineNumber).padStart(5, " ")}|${e.text}`) : o.push(e.text);
              }
            }
            const i = [`path="${t}"`];
            o.length > 0 && i.push('showSignaturesOnly="true"');
            r > 0 && i.push(`startLine="${r}"`);
            n > 0 && n !== r && i.push(`endLine="${n}"`);
            const a = `<search_result ${i.join(" ")}>`,
              c = "</search_result>";
            return o.length > 0 ? `${a}\n${o.join("\n")}\n${c}` : `${a}${c}`;
          }(e)).join("\n");
        return `${i}${a}`.trim();
      }
      const uK = "One sentence explanation as to why this tool is being used, and how it contributes to the goal.",
        dK = e => {
          const t = nt.Ik({
            explanation: e.explanationRequired ? nt.Yj().describe(uK) : nt.Yj().optional().describe(uK),
            query: nt.Yj().describe("A complete question about what you want to understand. Ask as if talking to a colleague: 'How does X work?', 'What happens when Y?', 'Where is Z handled?'"),
            target_directories: nt.YO(nt.Yj()).describe("Prefix directory paths to limit search scope (single directory only, no glob patterns)"),
            search_only_prs: nt.zM().optional().describe("If true, only search pull requests and return no code results.")
          });
          if (e.numResultsConfig?.enabled) {
            const r = e.numResultsConfig.topK,
              n = nt.ai().int().min(1).max(r).describe(e.numResultsConfig.required ? `The number of results to return. Must be between 1 and ${r}.` : `The number of results to return. Defaults to ${r}. Do not specify a value larger than ${r}.`);
            return t.extend({
              num_results: e.numResultsConfig.required ? n : n.optional()
            });
          }
          return t;
        },
        pK = e => dK({
          explanationRequired: !0,
          numResultsConfig: e
        }),
        mK = e => dK({
          explanationRequired: !1,
          numResultsConfig: e
        });
      pK(), mK();
      const hK = e => {
        const t = nt.Ik({
          query: nt.Yj().describe("A complete question about what you want to understand. Ask as if talking to a colleague: 'How does X work?', 'What happens when Y?', 'Where is Z handled?'"),
          target_directories: nt.YO(nt.Yj()).describe("Prefix directory paths to limit search scope (single directory only, no glob patterns)")
        });
        if (e?.enabled) {
          const r = e.topK,
            n = nt.ai().int().min(1).max(r).describe(e.required ? `The number of results to return. Must be between 1 and ${r}.` : `The number of results to return. Defaults to ${r}. Do not specify a value larger than ${r}.`);
          return t.extend({
            num_results: e.required ? n : n.optional()
          });
        }
        return t;
      };
      hK();
      var fK = function (e, t, r) {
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
        gK = function (e) {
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
      function yK(e, t) {
        switch (e) {
          case "cursor-0226":
            return "`SemanticSearch`: semantic search that finds code by meaning, not exact text";
          case "dsv3-1018":
            return "Find snippets of code from the codebase most relevant to the search query.\nThis is a semantic search tool, so the query should ask for something semantically matching what is needed.\nAsk a complete question about what you want to understand. Ask as if talking to a colleague: 'How does X work?', 'What happens when Y?', 'Where is Z handled?\nIf it makes sense to only search in particular directories, please specify them in the target_directories field (single directory only, no glob patterns).";
          case "dsv3-1205":
          case "latest":
          case "gpt5-codex":
          case "codex-cloud":
          case "haiku":
            return function (e) {
              const t = tr(e, "SEMANTIC_SEARCH"),
                r = tr(e, "GREP"),
                n = tr(e, "READ");
              return `\n\`${t}\`: semantic search that finds code by meaning, not exact text\n\n### When to Use This Tool\n\nUse \`${t}\` when you need to:\n- Explore unfamiliar codebases\n- Ask "how / where / what" questions to understand behavior\n- Find code by meaning rather than exact text\n\n### When NOT to Use\n\nSkip \`${t}\` for:\n1. Exact text matches (use \`${r}\`)\n2. Reading known files (use \`${n}\`)\n3. Simple symbol lookups (use \`${r}\`)\n4. Find file by name (use \`${tr(e, "GLOB")}\`)\n\n### Examples\n\n<example>\n  Query: "Where is interface MyInterface implemented in the frontend?"\n<reasoning>\n  Good: Complete question asking about implementation location with specific context (frontend).\n</reasoning>\n</example>\n\n<example>\n  Query: "Where do we encrypt user passwords before saving?"\n<reasoning>\n  Good: Clear question about a specific process with context about when it happens.\n</reasoning>\n</example>\n\n<example>\n  Query: "MyInterface frontend"\n<reasoning>\n  BAD: Too vague; use a specific question instead. This would be better as "Where is MyInterface used in the frontend?"\n</reasoning>\n</example>\n\n<example>\n  Query: "AuthService"\n<reasoning>\n  BAD: Single word searches should use \`${r}\` for exact text matching instead.\n</reasoning>\n</example>\n\n<example>\n  Query: "What is AuthService? How does AuthService work?"\n<reasoning>\n  BAD: Combines two separate queries. A single semantic search is not good at looking for multiple things in parallel. Split into separate parallel searches: like "What is AuthService?" and "How does AuthService work?"\n</reasoning>\n</example>\n\n### Target Directories\n\n- Provide ONE directory or file path; [] searches the whole repo. No globs or wildcards.\n  Good:\n  - ["backend/api/"]   - focus directory\n  - ["src/components/Button.tsx"] - single file\n  - [] - search everywhere when unsure\n  BAD:\n  - ["frontend/", "backend/"] - multiple paths\n  - ["src/**/utils/**"] - globs\n  - ["*.ts"] or ["**/*"] - wildcard paths\n\n### Search Strategy\n\n1. Start with exploratory queries - semantic search is powerful and often finds relevant context in one go. Begin broad with [] if you're not sure where relevant code is.\n2. Review results; if a directory or file stands out, rerun with that as the target.\n3. Break large questions into smaller ones (e.g. auth roles vs session storage).\n4. For big files (>1K lines) run \`${t}\`, or \`${r}\` if you know the exact symbols you're looking for, scoped to that file instead of reading the entire file.\n\n<example>\n  Step 1: { "query": "How does user authentication work?", "target_directories": [], "explanation": "Find auth flow" }\n  Step 2: Suppose results point to backend/auth/ → rerun:\n          { "query": "Where are user roles checked?", "target_directories": ["backend/auth/"], "explanation": "Find role logic" }\n<reasoning>\n  Good strategy: Start broad to understand overall system, then narrow down to specific areas based on initial results.\n</reasoning>\n</example>\n\n<example>\n  Query: "How are websocket connections handled?"\n  Target: ["backend/services/realtime.ts"]\n<reasoning>\n  Good: We know the answer is in this specific file, but the file is too large to read entirely, so we use semantic search to find the relevant parts.\n</reasoning>\n</example>\n\n### Usage\n- When full chunk contents are provided, avoid re-reading the exact same chunk contents using the ${n} tool.\n- Sometimes, just the chunk signatures and not the full chunks will be shown. Chunk signatures are usually Class or Function signatures that chunks are contained in. Use the ${n} or ${r} tools to explore these chunks or files if you think they might be relevant.\n- When reading chunks that weren't provided as full chunks (e.g. only as line ranges or signatures), you'll sometimes want to expand the chunk ranges to include the start of the file to see imports, expand the range to include lines from the signature, or expand the range to read multiple chunks from a file at once.\n`.trim();
            }(t);
          default:
            throw new Error(`Unhandled version: ${e}`);
        }
      }
      function wK(e) {
        return new ts.Dm_({
          tool: {
            case: "semSearchToolCall",
            value: e
          }
        });
      }
      const vK = (e, t, r, n, s, o) => {
        const i = o?.preferRedactedRead ? e.get(gt.Mfc) : e.get(gt._As);
        let a;
        n = n ?? {
          shouldUseFormatCodeblock: !0,
          gpt5StyleLineNumbers: !1,
          gpt5CodexCatN: !1
        };
        const c = "dsv3-1018" === (r = r ?? "latest") ? "codebase_search" : "SemanticSearch",
          u = function (e, t) {
            switch (e) {
              case "dsv3-1018":
                return mK(t);
              case "cursor-0226":
              case "dsv3-1205":
              case "latest":
              case "gpt5-codex":
              case "codex-cloud":
              case "haiku":
                return hK(t);
              default:
                throw new Error(`Unhandled version: ${e}`);
            }
          }(r, s),
          p = "dsv3-1018" === r ? pK(s) : u;
        return Ar("SEMANTIC_SEARCH", {
          name: c,
          descriptionGenerator: e => (a = e.allTools, yK(r, e.allTools)),
          parameters: p,
          execute: $r(u, async (e, r, s, o) => {
            const l = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const u = fK(l, (0, d.VI)(e.withName("semanticSearchExecute")), !1);
              u.ctx;
              if (!o.repositoryInfos || 0 === o.repositoryInfos.length) throw new Or("No codebase index found. Use other search tools.");
              const p = o.repositoryInfos[0];
              if (!p?.pathEncryptionKey) throw new Or("Index invalid. Use other search tools.");
              const m = function (e, t) {
                  return "aes-256-ctr" === e ? new iK(t) : new aK();
                }("aes-256-ctr", p.pathEncryptionKey),
                h = (s.target_directories ?? []).map(e => function (e, t) {
                  if (!e) return e;
                  const r = (0, Iw.oL)(e);
                  if (!(0, Is.Z1)(e)) return r.replace(/^\/+/, "");
                  const n = /^[a-zA-Z]:\//.test(r);
                  if (t && t.length > 0) for (const e of t) {
                    const t = (0, Iw.oL)(e).replace(/\/+$/, ""),
                      s = n ? r.toLowerCase() : r,
                      o = n ? t.toLowerCase() : t;
                    if (s === o || s.startsWith(`${o}/`)) return r.substring(t.length).replace(/^\/+/, "") || ".";
                  }
                  return r.replace(/^[a-zA-Z]:/, "").replace(/^\/+/, "");
                }(e, o.workspacePaths)),
                f = h.map(e => {
                  return t = m, e.split(oK).map(e => oK.test(e) || "" === e ? e : "**" === e ? "**" : e.includes("*") ? "*" : t.encrypt(e)).join("");
                  var t;
                }),
                g = new VW.X_({
                  query: s.query,
                  targetDirectories: s.target_directories ?? []
                }),
                y = new VW.ks({
                  args: g,
                  result: void 0
                }),
                {
                  result: w
                } = await r.executeToolCall(u.ctx, wK(y), o.toolCallId, async e => {
                  let l;
                  await r.emitPartialToolCall(u.ctx, o.toolCallId, wK(new VW.ks({
                    args: new VW.X_({
                      query: g.query,
                      targetDirectories: g.targetDirectories,
                      explanation: "Searching..."
                    }),
                    result: void 0
                  })));
                  try {
                    l = await t(e, s.query, o.repositoryInfos, {
                      targetDirectories: f,
                      shouldQueryProd: o.shouldQueryProd,
                      shouldQueryStaging: o.shouldQueryStaging,
                      topK: "num_results" in s ? s.num_results : void 0
                    });
                  } catch (e) {
                    if (function (e) {
                      const t = ft(e);
                      return (t === M.C.InvalidArgument || t === M.C.NotFound) && mt(e).some(e => /codebase not found|no codebase found/i.test(e));
                    }(e)) throw function (e, t, r) {
                      const n = new Or(`Codebase search is unavailable for this conversation because the codebase index could not be found. Do not retry ${e}. Use ${t?.GREP?.name ?? "Grep"}, ${t?.GLOB?.name ?? "Glob"}, and ${t?.READ?.name ?? "Read"} instead.`);
                      return void 0 !== r && (n.cause = r), n;
                    }(c, a, e);
                    throw e;
                  }
                  await r.emitPartialToolCall(u.ctx, o.toolCallId, wK(new VW.ks({
                    args: new VW.X_({
                      query: g.query,
                      targetDirectories: g.targetDirectories,
                      explanation: "Reading..."
                    }),
                    result: void 0
                  })));
                  const d = [...new Set(l.codeResults.map(e => e.codeBlock?.relativeWorkspacePath ?? ""))].filter(e => e.length > 0),
                    p = await Promise.all(d.map(async (t, r) => {
                      const n = function (e, t) {
                          const r = /([./\\])/;
                          return e.split(r).map(e => r.test(e) || "" === e ? e : t.decrypt(e)).join("");
                        }(t, m),
                        s = wr(`${o.toolCallId}-${n}`);
                      return {
                        encryptedPath: t,
                        decryptedPath: n,
                        result: await i.execute(e, new oE.a2({
                          path: n,
                          toolCallId: `${o.toolCallId}-${(0, J.createHash)("sha256").update(n).digest("hex").substring(0, 8)}`
                        }), {
                          execId: s
                        })
                      };
                    })),
                    h = [],
                    y = new Map();
                  for (const {
                    encryptedPath: e,
                    decryptedPath: t,
                    result: r
                  } of p) y.set(e, t), "success" === r.result.case && "content" === r.result.value.output.case && h.push({
                    relativeWorkspacePath: t,
                    contents: r.result.value.output.value
                  });
                  const w = new Set(h.map(e => e.relativeWorkspacePath)),
                    v = l.codeResults.map(e => {
                      const t = e.codeBlock?.relativeWorkspacePath;
                      if (!t || !e.codeBlock) return null;
                      const r = y.get(t);
                      return r && w.has(r) ? new YW.PT({
                        score: e.score,
                        codeBlock: {
                          ...e.codeBlock,
                          relativeWorkspacePath: r
                        }
                      }) : null;
                    }).filter(e => null !== e),
                    _ = await QW(h, v);
                  l = {
                    ...l,
                    codeResults: _
                  };
                  const b = function (e, t, r) {
                    const n = e.map(e => e.codeBlock).filter(e => void 0 !== e),
                      s = "The semantic search results are empty. Consider using a different search query or using grep search instead to find relevant results.";
                    if (0 === n.length) return s;
                    const o = new Set(),
                      i = [];
                    for (const e of n) {
                      const t = `${e.relativeWorkspacePath}:${e.range?.startPosition?.line}:${e.range?.endPosition?.line}`;
                      o.has(t) || (o.add(t), i.push(e));
                    }
                    const a = lK(i, 5, r).trim();
                    return "" === a ? s : `${a}`.trim();
                  }(l.codeResults ?? [], 0, n);
                  return new VW.h9({
                    result: {
                      case: "success",
                      value: new VW.nT({
                        results: b,
                        codeResults: l.codeResults
                      })
                    }
                  });
                }, e => wK(new VW.ks({
                  ...y,
                  result: e
                })));
              return new VW.h9({
                result: w
              });
            } catch (e) {
              l.error = e, l.hasError = !0;
            } finally {
              gK(l);
            }
          }, wK(new VW.ks())),
          render: async (e, {
            result: t
          }, r) => {
            switch (t.case) {
              case "success":
                return (0, l.hU)(t.value.results || "");
              case "error":
                return (0, l.hU)(`Error: ${t.value.errorMessage}`);
              default:
                return (0, l.hU)("Unknown error");
            }
          },
          serializeError: e => {
            const t = e instanceof Error ? e.message : String(e);
            return wK(new VW.ks({
              result: new VW.h9({
                result: {
                  case: "error",
                  value: new VW.Kw({
                    errorMessage: t
                  })
                }
              })
            }));
          }
        });
      };
      function _K(e, t) {
        const r = [],
          n = e => {
            r.push(e), t && e.startsWith("./") && r.push(e.slice(2));
          };
        for (const t of e) {
          let e = t.replace(/\\/g, "/");
          if ((e.startsWith("/") || /^[a-zA-Z]:/.test(e)) && (e = e.replace(/^[a-zA-Z]:/, ""), e = e.replace(/^\/+/, "")), "" === e || "." === e) {
            r.push("**");
            continue;
          }
          e.startsWith("./") || (e = `./${e}`);
          if (e.includes("*") || e.includes("?") || e.includes("[") || e.includes("{")) {
            if (/^\*\.\w+$/.test(e)) {
              n(`**/${e}`);
              continue;
            }
            if (e.endsWith("/")) {
              n(e + "**");
              continue;
            }
            n(e);
          } else e.endsWith("/") ? n(e + "**") : (n(e), n(`${e}/**`));
        }
        const s = [...new Set(r)].sort();
        return 1 === s.length ? s[0] : `{${s.join(",")}}`;
      }
      function bK(e) {
        return e ? "tmux" : "tmux -f /exec-daemon/tmux.portal.conf";
      }
      function SK(e) {
        return e ? "On this self-hosted machine, invoke tmux without `-f`. If `tmux` is not installed (`command -v tmux` prints nothing), run long-lived commands in the background with this tool instead." : "On the VM, invoke tmux with `-f /exec-daemon/tmux.portal.conf`. If that config path is unavailable, fall back to the same command without `-f`.";
      }
      function kK({
        sharedSessionName: e,
        selfHostedMachine: t = !1
      } = {}) {
        const r = e ?? "descriptive-task-name",
          n = bK(t);
        return `SESSION_NAME="${r}"; ${n} has-session -t "=$SESSION_NAME" 2>/dev/null || ${n} new-session -d -s "$SESSION_NAME" -c "$PWD" -- "\${SHELL:-zsh}" -l`;
      }
      function IK({
        sharedSessionName: e,
        selfHostedMachine: t = !1
      } = {}) {
        const r = bK(t);
        return Kn("li", {
          children: ["tmux is the required mechanism for shell work that may outlive a single command. If you need an interactive shell, any background command (such as starting dev servers), a long-running process, follow-up input, later inspection, or a shared session that you or the user may reconnect to later, you MUST use tmux. Do NOT launch those workflows as one-shot background processes. If you are planning to set block_until_ms to 0, you should ALWAYS back this session with tmux.", Kn("ul", {
            children: [Hn("li", {
              children: SK(t)
            }), e ? Kn("li", {
              children: ["There is one canonical shared tmux session for most recurring shell work — `", e, "`. Start or reuse that session before ordinary setup work, then use it for every install, build, migration, version check, and verification command. Only create a separate descriptively-named session (short kebab-case, e.g. `vite-dev-server`, `backend-tests`, `postgres`) for long-running side processes that must keep running after a single command finishes. Do NOT invent a new per-task session name for ordinary shell work — route it through `", e, "`."]
            }) : Hn("li", {
              children: "Use a descriptive tmux session name for the task or command instead of a single global shared name. Prefer short kebab-case names such as `vite-dev-server`, `backend-tests`, or `db-migration`."
            }), Kn("li", {
              children: ["Start or reuse the appropriate session by running", " ", `\`${kK({
                sharedSessionName: e,
                selfHostedMachine: t
              })}\``, "."]
            }), Kn("li", {
              children: ["Before creating a new session, list existing sessions with ", `\`${r} ls\``, " and reuse an existing one when appropriate."]
            }), Kn("li", {
              children: ["To inspect or continue work in an existing session, attach with", " ", `\`${r} attach-session -t "$SESSION_NAME"\``, "."]
            }), Kn("li", {
              children: ["To send input to a session without attaching, run", " ", `\`${r} send-keys -t "$SESSION_NAME:0.0" 'your command here' C-m\``, "."]
            })]
          })]
        });
      }
      function xK(e) {
        if (void 0 === e?.sandboxNetworkHasDefaults) return;
        return {
          hasDefaults: !0 === e?.sandboxNetworkHasDefaults,
          explicitEntries: e?.sandboxNetworkExplicitAllowlist ?? []
        };
      }
      function EK({
        isReadonly: e,
        strict: t = !1
      }) {
        return e ? MT(nt.YO(nt.k5(["full_network", "network"])), {
          field: "required_permissions",
          primitiveItems: !0
        }).optional().describe("Optional list of permissions to request if the command needs them (full_network).") : t ? MT(nt.YO(nt.k5(["full_network", "all"])).max(1), {
          field: "required_permissions",
          primitiveItems: !0
        }).optional().describe("Optional list of permissions to request if the command needs them (full_network, all).") : MT(nt.YO(nt.k5(["git_write", "full_network", "network", "all"])), {
          field: "required_permissions",
          primitiveItems: !0
        }).optional().describe("Optional list of permissions to request if the command needs them (full_network, all).");
      }
      function CK({
        sandboxNetworkInfo: e
      }) {
        return Kn(Wn, {
          children: [e.hasDefaults && Hn("p", {
            children: "The sandbox includes network access for common package managers and version control providers (e.g. npm, pypi, crates.io, Maven Central, GitHub, etc.). Standard operations like package installs and fetching dependencies will work without requesting additional permissions."
          }), e.explicitEntries.length > 0 && Kn("p", {
            children: [e.hasDefaults ? "Additionally, the" : "The", " sandbox includes network access for the following domains: ", e.explicitEntries.join(", "), ". You do not need to request 'full_network' permissions for these domains."]
          }), Hn("p", {
            children: "For broader network access beyond the allowed domains, you may still need to request 'full_network' permissions."
          })]
        });
      }
      function TK({
        isReadonly: e,
        sandboxNetworkInfo: t
      }) {
        const r = !!(n = t) && (n.hasDefaults || n.explicitEntries.length > 0);
        var n;
        return Kn(Wn, e ? {
          children: [Kn("p", {
            children: ["Your commands will run in a readonly sandbox. The sandbox allows reads to the filesystem but does not allow any writes.", r ? "" : " Network access is disallowed by default but can be requested with the full_network permission."]
          }), r && Hn(CK, {
            sandboxNetworkInfo: t
          }), Hn("p", {
            children: "The required_permissions argument is used to request additional permissions:"
          }), Hn("ul", {
            children: Hn("li", {
              children: r ? "full_network: Grants unrestricted network access beyond the allowed domains." : "full_network: Grants unrestricted network access."
            })
          })]
        } : {
          children: [Hn("p", {
            children: "By default, your commands will run in a sandbox. The sandbox allows most writes to the workspace and reads to the rest of the filesystem. Some other syscalls are also disallowed like access to USB devices. Syscalls that attempt forbidden operations will fail and not all programs will surface these errors in a useful way."
          }), r && Hn(CK, {
            sandboxNetworkInfo: t
          }), Hn("p", {
            children: 'Files that are ignored by .cursorignore are not accessible to the command. If you need to access a file that is ignored, you will need to request "all" permissions to disable sandboxing.'
          }), Hn("p", {
            children: "The required_permissions argument is used to request additional permissions. If you know you will need a permission, request it. Requesting permissions will slow down the command execution as it will ask the user for approval. Do not hesitate to request permissions if you are certain you need them. For commands you know will need unrestricted network access, request the full_network permission rather than waiting for the command to fail and asking for it later."
          }), Hn("p", {
            children: "The following permissions are supported:"
          }), Kn("ul", {
            children: [!r && Hn("li", {
              children: "full_network: Grants unrestricted network access to run a server or contact the internet. Needed for package installs, API calls, hosting servers and fetching dependencies."
            }), r && Hn("li", {
              children: "full_network: Grants unrestricted network access. This is useful for any commands that need to contact the outside internet, outside of the allowed domains."
            }), Hn("li", {
              children: "all: Disables the sandbox entirely. If all is requested the command will run outside of the sandbox."
            })]
          }), Hn("p", {
            children: "If you think a command failed due to sandbox restrictions, run the command again with the required_permissions argument to request what you need."
          })]
        });
      }
      function PK({
        isReadonly: e,
        sandboxNetworkInfo: t
      }) {
        return Hn("section", {
          title: "Sandboxing",
          children: Hn(TK, {
            isReadonly: e,
            sandboxNetworkInfo: t
          })
        });
      }
      const AK = 'Very short phrase naming what this command does; shown to the user after the word "Ran". Avoid leading with verbs or using trailing periods';