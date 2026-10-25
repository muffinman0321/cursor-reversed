Object.fromEntries(Object.entries(Nt).map(([e, t]) => [e, Object.fromEntries(Object.entries(t).map(([e, t]) => [e, Ft(t)]))]));
      function Ft(e) {
        return "string" == typeof e ? Ut(e) : {
          key: e.key ? Ut(e.key) : Ye.SAFE,
          value: e.value ? Ut(e.value) : Ye.SAFE
        };
      }
      function Ut(e) {
        switch (e.toUpperCase()) {
          case "SAFE":
            return Ye.SAFE;
          case "CODE":
          default:
            return Ye.CODE;
          case "PATH":
            return Ye.PATH;
          case "CREDENTIALS":
            return Ye.CREDENTIALS;
          case "PROVIDER_INFO":
            return Ye.PROVIDER_INFO;
        }
      }
      const Lt = "compaction",
        $t = "INDEX.md",
        jt = "segment_",
        Gt = 5242880,
        zt = "\n\n[... TRUNCATED at {limit} bytes, {omitted} turns omitted ...]\n";
      function Wt(e) {
        return "string" == typeof e ? e : e.map(e => {
          switch (e.type) {
            case "text":
              return e.text;
            case "image":
              return "[image]";
            case "file":
              return e.mimeType.startsWith("image/") ? "[image]" : "[file]";
          }
        }).join("\n");
      }
      function Ht(e) {
        if ("string" == typeof e) return {
          role: "Assistant",
          text: e,
          toolCalls: []
        };
        let t = "";
        const r = [];
        for (const n of e) "text" === n.type ? t += n.text : "tool-call" === n.type && r.push({
          name: n.toolName,
          args: Kt(n.args)
        });
        return {
          role: "Assistant",
          text: t,
          toolCalls: r
        };
      }
      function Kt(e) {
        let t = e;
        if ("string" == typeof t) try {
          t = JSON.parse(t);
        } catch {
          return {};
        }
        return "object" != typeof t || null === t || Array.isArray(t) ? {} : t;
      }
      function Vt(e) {
        return "string" == typeof e ? e : void 0 === e ? "" : JSON.stringify(e) ?? "";
      }
      function Yt(e) {
        return String(e).padStart(3, "0");
      }
      function Qt(e) {
        return `${jt}${Yt(e)}.md`;
      }
      function Xt(e) {
        if (!e.startsWith(jt) || !e.endsWith(".md")) return;
        const t = e.slice(8, -3);
        return /^\+?\d+$/.test(t) ? Number(t) : void 0;
      }
      function Zt(e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          const n = e.charCodeAt(r);
          n < 128 ? t += 1 : n < 2048 ? t += 2 : n >= 55296 && n <= 56319 && r + 1 < e.length && er(e.charCodeAt(r + 1)) ? (t += 4, r++) : t += 3;
        }
        return t;
      }
      function er(e) {
        return e >= 56320 && e <= 57343;
      }
      function tr(e, t, r) {
        let n = 0;
        for (let s = 0; s < e.length; n++) {
          if (n === t) return e.slice(0, s) + r;
          s += e.codePointAt(s) > 65535 ? 2 : 1;
        }
        return e;
      }
      function rr(e, t) {
        let r = e.length;
        for (let n = 0; r > 0 && n < t; n++) r -= r >= 2 && er(e.charCodeAt(r - 1)) && e.charCodeAt(r - 2) >= 55296 && e.charCodeAt(r - 2) <= 56319 ? 2 : 1;
        return e.slice(r);
      }
      function nr(e, t) {
        return e < t ? -1 : e > t ? 1 : 0;
      }
      function sr(e) {
        return "string" == typeof e ? e : JSON.stringify(e) ?? "null";
      }
      const or = ["target_file", "file_path", "path", "target_directory"],
        ir = [...or, "command", "pattern"];
      function ar(e) {
        const t = e.roleCounts.map(([e, t]) => `${e}=${t}`).join(", "),
          r = 0 === e.toolCounts.length ? "(none)" : e.toolCounts.map(([e, t]) => `${e} (${t})`).join(", "),
          n = e.uniqueFiles,
          s = 0 === n.length ? "(none)" : n.length <= 8 ? n.join(", ") : `${n.slice(0, 5).join(", ")}, ... and ${n.length - 5} more`;
        let o = "## Turn statistics\n\n";
        var i;
        if (o += `- Turns: ${e.turnCount} (${t})\n`, o += `- Tools used: ${r}\n`, o += `- Unique target files (${n.length}): ${s}\n`, o += `- Tool errors: ${e.toolErrorCount}\n`, o += `- Verbose-render size estimate: ${i = e.verboseByteEstimate, String(i).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} B\n`, e.lastAssistantExcerpt.length > 0) {
          o += `- Last assistant response excerpt: "${tr(e.lastAssistantExcerpt.replaceAll("\n", " "), 300, "")}"\n`;
        }
        return `${o}\n`;
      }
      function cr(e, t, r) {
        const n = [`### Turn ${t} (${e.role})`];
        switch (e.role) {
          case "Assistant":
            e.text.length > 0 && n.push(r(e.text, "text"));
            for (const t of e.toolCalls) {
              n.push(`[tool_request: ${t.name}]`);
              for (const [e, s] of Object.entries(t.args)) n.push(`- ${e}: ${r(sr(s), "arg")}`);
            }
            break;
          case "Function":
            n.push("[tool_response]"), e.text.length > 0 && n.push(r(e.text, "response"));
            break;
          case "System":
          case "Human":
            e.text.length > 0 && n.push(e.text);
        }
        return `${n.join("\n")}\n`;
      }
      const lr = {
        minimal: {
          header: "## Turn signatures\n\n",
          render: function (e, t) {
            switch (e.role) {
              case "Assistant":
                {
                  const r = e.toolCalls.map(e => {
                      const t = ir.find(t => {
                          const r = e.args[t];
                          return "string" == typeof r && r.length > 0;
                        }),
                        r = void 0 === t ? "" : `${t}=${function (e) {
                          let t = '"';
                          for (const r of e) switch (r) {
                            case '"':
                              t += '\\"';
                              break;
                            case "\\":
                              t += "\\\\";
                              break;
                            case "\n":
                              t += "\\n";
                              break;
                            case "\r":
                              t += "\\r";
                              break;
                            case "\t":
                              t += "\\t";
                              break;
                            case "\0":
                              t += "\\0";
                              break;
                            default:
                              {
                                const e = r.codePointAt(0);
                                t += e < 32 || 127 === e ? `\\u{${e.toString(16)}}` : r;
                              }
                          }
                          return `${t}"`;
                        }(tr(e.args[t], 80, "..."))}`;
                      return `${e.name}(${r})`;
                    }),
                    n = 0 === r.length ? "(text only)" : r.join("  ");
                  return `### Turn ${t} (${e.role})  ${n}\n`;
                }
              case "Function":
                return `### Turn ${t} (${e.role})  [tool_response]\n`;
              case "System":
              case "Human":
                return `### Turn ${t} (${e.role})\n`;
            }
          }
        },
        balanced: {
          header: "## Turns (balanced detail)\n\n",
          render: function (e, t) {
            return cr(e, t, (e, t) => tr(e, "text" === t ? 2e3 : 500, "... [truncated]"));
          }
        },
        verbose: {
          header: "## Verbatim turns\n\n",
          render: function (e, t) {
            return cr(e, t, e => e);
          }
        }
      };
      function ur(e) {
        const t = Yt(e.index),
          r = `# HISTORICAL -- DO NOT EDIT\n# Record of compaction segment ${t} (detail=${e.detail}) from this same task.\n# Use read_file or grep to look up details, but do not modify.\n\n`,
          n = `## Segment metadata\n- Index: ${t}\n- Turn count: ${e.turns.length}\n- Timestamp: ${e.timestamp}\n\n`,
          s = `${ar(function (e) {
            const t = new Map(),
              r = new Map(),
              n = new Set();
            let s = 0,
              o = "",
              i = 0;
            for (const a of e) if (t.set(a.role, (t.get(a.role) ?? 0) + 1), i += 64 + Zt(a.text), "Assistant" === a.role) {
              a.text.length > 0 && (o = a.text);
              for (const e of a.toolCalls) {
                r.set(e.name, (r.get(e.name) ?? 0) + 1);
                const t = or.find(t => {
                  const r = e.args[t];
                  return "string" == typeof r && r.length > 0;
                });
                void 0 !== t && n.add(e.args[t]);
                for (const [t, r] of Object.entries(e.args)) i += 32 + Zt(t) + Zt(sr(r));
              }
            } else "Function" === a.role && (a.text.startsWith("Error") || a.text.includes("Failed tool validation")) && (s += 1);
            return {
              turnCount: e.length,
              roleCounts: [...t].sort(([e], [t]) => nr(e, t)),
              toolCounts: [...r].sort(([e, t], [r, n]) => n - t || nr(e, r)),
              uniqueFiles: [...n].sort(nr),
              toolErrorCount: s,
              verboseByteEstimate: i,
              lastAssistantExcerpt: rr(o, 500).trim()
            };
          }(e.turns))}\n`,
          o = e.summary.trim(),
          i = `${r}${n}${s}${`## Summary (curated by compaction step)\n\n${0 === o.length ? "(empty)" : o}\n\n`}`;
        if ("none" === e.detail) return i;
        const a = lr[e.detail],
          c = `${i}${a.header}`,
          l = Math.max(0, Gt - (Zt(c) + 64 + 64)),
          u = [];
        let d,
          p = 0;
        for (const [t, r] of e.turns.entries()) {
          const e = a.render(r, t),
            n = Zt(e);
          if (p + n > l) {
            d = t;
            break;
          }
          p += n, u.push(e);
        }
        let m = u.join("\n");
        return void 0 !== d && (m += zt.replace("{limit}", String(Gt)).replace("{omitted}", String(e.turns.length - d))), `${c}${m}`;
      }
      function dr(e) {
        return Zt(e);
      }
      const pr = new Set(["section", "summary", "current", "work", "errors", "analysis", "primary", "request", "intent", "technical", "concepts", "pending", "problem", "solving", "include", "outline", "describe", "specific", "messages", "feedback", "snippet", "snippets", "session", "explicit", "thorough", "language", "important", "convention"]);
      function mr(e) {
        const t = /^#{0,6}\s*8\.\s+Current Work/m.exec(e);
        let r = e;
        if (null !== t) {
          const n = /^#{0,6}\s*\d+\.\s+[A-Z]/gm;
          n.lastIndex = t.index + t[0].length;
          const s = n.exec(e);
          r = e.slice(t.index, null === s ? e.length : s.index);
        }
        const n = [];
        for (const e of r.matchAll(/[A-Z][A-Za-z0-9_]{3,}|[a-z][a-z0-9_]{5,}/g)) {
          const t = e[0];
          if (!pr.has(t.toLowerCase()) && !n.includes(t) && (n.push(t), n.length >= 8)) break;
        }
        return n;
      }
      const hr = 32e5,
        fr = (0, te.v5)("agent.summarization.compute_maxmin_fair_allocations_duration_ms", {
          description: "Wall time to compute max-min fair character allocations during prompt truncation"
        }),
        gr = 200;
      function yr(e) {
        return `[${e} message(s) omitted due to size limits; omitted content may appear anywhere in the conversation. See transcript file for full history.]\n\n`;
      }
      function wr(e, t) {
        const r = /<user_query>[\s\S]*?<\/user_query>/g,
          n = [...e.matchAll(r)];
        if (0 === n.length) return e.slice(0, t);
        const s = n.map(e => e[0]).join("\n");
        if (s.length >= t) return s.slice(0, t);
        const o = e.replace(r, "").replace(/\n{3,}/g, "\n\n").trim();
        if (0 === o.length) return s;
        const i = t - s.length - 1;
        return i <= 0 ? s : o.slice(0, i) + "\n" + s;
      }
      function vr(e) {
        const {
            ctx: t,
            serialized: r,
            roles: n,
            suffix: s,
            charBudget: o,
            minUsefulChars: i = gr
          } = e,
          a = r.length > 1 ? 2 * (r.length - 1) : 0,
          c = yr(r.length),
          l = Math.max(0, o - s.length - a - c.length),
          u = r.map(e => e.length),
          d = performance.now(),
          p = function (e, t) {
            const r = e.length;
            if (0 === r) return [];
            const n = new Array(r).fill(0),
              s = Array.from({
                length: r
              }, (e, t) => t);
            s.sort((t, r) => e[t] - e[r]);
            let o = t,
              i = r;
            for (const t of s) {
              const r = Math.floor(o / i),
                s = e[t];
              s <= r ? (n[t] = s, o -= s) : (n[t] = r, o -= r), i--;
            }
            return n;
          }(u, l);
        fr.histogram(t, performance.now() - d);
        const m = [];
        let h = 0,
          f = 0,
          g = 0;
        for (let e = 0; e < r.length; e++) {
          const t = p[e],
            s = u[e];
          if (t >= s) m.push(r[e]), g++;else if (t < i) h++, m.push(`[omitted ${n[e]} message, ${s} chars]`);else {
            const s = r[e],
              o = `\n[... truncated, ${s.length} chars]`,
              i = Math.max(0, t - o.length),
              a = "user" === n[e] ? wr(s, i) : s.slice(0, i);
            m.push(a + o), f++;
          }
        }
        return g + f === 0 ? null : {
          resultParts: m,
          droppedCount: h,
          truncatedCount: f,
          fullCount: g
        };
      }
      var _r,
        br = r(73024),
        Sr = r(48161),
        kr = r(76760),
        xr = "vercel.ai.error",
        Er = Symbol.for(xr),
        Ir = class e extends Error {
          constructor({
            name: e,
            message: t,
            cause: r
          }) {
            super(t), this[_r] = !0, this.name = e, this.cause = r;
          }
          static isInstance(t) {
            return e.hasMarker(t, xr);
          }
          static hasMarker(e, t) {
            const r = Symbol.for(t);
            return null != e && "object" == typeof e && r in e && "boolean" == typeof e[r] && !0 === e[r];
          }
        };
      _r = Er;
      var Tr,
        Cr = Ir,
        Pr = "AI_APICallError",
        Ar = `vercel.ai.error.${Pr}`,
        Rr = Symbol.for(Ar),
        Mr = class extends Cr {
          constructor({
            message: e,
            url: t,
            requestBodyValues: r,
            statusCode: n,
            responseHeaders: s,
            responseBody: o,
            cause: i,
            isRetryable: a = null != n && (408 === n || 409 === n || 429 === n || n >= 500),
            data: c
          }) {
            super({
              name: Pr,
              message: e,
              cause: i
            }), this[Tr] = !0, this.url = t, this.requestBodyValues = r, this.statusCode = n, this.responseHeaders = s, this.responseBody = o, this.isRetryable = a, this.data = c;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Ar);
          }
        };
      Tr = Rr;
      var Jr,
        Or = "AI_EmptyResponseBodyError",
        Br = `vercel.ai.error.${Or}`,
        Dr = Symbol.for(Br),
        qr = class extends Cr {
          constructor({
            message: e = "Empty response body"
          } = {}) {
            super({
              name: Or,
              message: e
            }), this[Jr] = !0;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Br);
          }
        };
      function Nr(e) {
        return null == e ? "unknown error" : "string" == typeof e ? e : e instanceof Error ? e.message : JSON.stringify(e);
      }
      Jr = Dr;
      var Fr,
        Ur = "AI_InvalidArgumentError",
        Lr = `vercel.ai.error.${Ur}`,
        $r = Symbol.for(Lr),
        jr = class extends Cr {
          constructor({
            message: e,
            cause: t,
            argument: r
          }) {
            super({
              name: Ur,
              message: e,
              cause: t
            }), this[Fr] = !0, this.argument = r;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Lr);
          }
        };
      Fr = $r;
      var Gr,
        zr = "AI_InvalidPromptError",
        Wr = `vercel.ai.error.${zr}`,
        Hr = Symbol.for(Wr),
        Kr = class extends Cr {
          constructor({
            prompt: e,
            message: t,
            cause: r
          }) {
            super({
              name: zr,
              message: `Invalid prompt: ${t}`,
              cause: r
            }), this[Gr] = !0, this.prompt = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Wr);
          }
        };
      Gr = Hr;
      var Vr,
        Yr = "AI_InvalidResponseDataError",
        Qr = `vercel.ai.error.${Yr}`,
        Xr = Symbol.for(Qr),
        Zr = class extends Cr {
          constructor({
            data: e,
            message: t = `Invalid response data: ${JSON.stringify(e)}.`
          }) {
            super({
              name: Yr,
              message: t
            }), this[Vr] = !0, this.data = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Qr);
          }
        };
      Vr = Xr;
      var en,
        tn = "AI_JSONParseError",
        rn = `vercel.ai.error.${tn}`,
        nn = Symbol.for(rn),
        sn = class extends Cr {
          constructor({
            text: e,
            cause: t
          }) {
            super({
              name: tn,
              message: `JSON parsing failed: Text: ${e}.\nError message: ${Nr(t)}`,
              cause: t
            }), this[en] = !0, this.text = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, rn);
          }
        };
      en = nn;
      var on,
        an = "AI_LoadAPIKeyError",
        cn = `vercel.ai.error.${an}`,
        ln = Symbol.for(cn),
        un = class extends Cr {
          constructor({
            message: e
          }) {
            super({
              name: an,
              message: e
            }), this[on] = !0;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, cn);
          }
        };
      on = ln;
      var dn,
        pn = "AI_LoadSettingError",
        mn = `vercel.ai.error.${pn}`,
        hn = Symbol.for(mn),
        fn = class extends Cr {
          constructor({
            message: e
          }) {
            super({
              name: pn,
              message: e
            }), this[dn] = !0;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, mn);
          }
        };
      dn = hn;
      var gn = "AI_NoContentGeneratedError",
        yn = `vercel.ai.error.${gn}`,
        wn = Symbol.for(yn);
      var vn,
        _n = "AI_NoSuchModelError",
        bn = `vercel.ai.error.${_n}`,
        Sn = Symbol.for(bn),
        kn = class extends Cr {
          constructor({
            errorName: e = _n,
            modelId: t,
            modelType: r,
            message: n = `No such ${r}: ${t}`
          }) {
            super({
              name: e,
              message: n
            }), this[vn] = !0, this.modelId = t, this.modelType = r;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, bn);
          }
        };
      vn = Sn;
      var xn,
        En = "AI_TooManyEmbeddingValuesForCallError",
        In = `vercel.ai.error.${En}`,
        Tn = Symbol.for(In),
        Cn = class extends Cr {
          constructor(e) {
            super({
              name: En,
              message: `Too many values for a single embedding call. The ${e.provider} model "${e.modelId}" can only embed up to ${e.maxEmbeddingsPerCall} values per call, but ${e.values.length} values were provided.`
            }), this[xn] = !0, this.provider = e.provider, this.modelId = e.modelId, this.maxEmbeddingsPerCall = e.maxEmbeddingsPerCall, this.values = e.values;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, In);
          }
        };
      xn = Tn;
      var Pn,
        An = "AI_TypeValidationError",
        Rn = `vercel.ai.error.${An}`,
        Mn = Symbol.for(Rn);
      Pn = Mn;
      var Jn,
        On = class e extends Cr {
          constructor({
            value: e,
            cause: t
          }) {
            super({
              name: An,
              message: `Type validation failed: Value: ${JSON.stringify(e)}.\nError message: ${Nr(t)}`,
              cause: t
            }), this[Pn] = !0, this.value = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Rn);
          }
          static wrap({
            value: t,
            cause: r
          }) {
            return e.isInstance(r) && r.value === t ? r : new e({
              value: t,
              cause: r
            });
          }
        },
        Bn = "AI_UnsupportedFunctionalityError",
        Dn = `vercel.ai.error.${Bn}`,
        qn = Symbol.for(Dn),
        Nn = class extends Cr {
          constructor({
            functionality: e,
            message: t = `'${e}' functionality not supported.`
          }) {
            super({
              name: Bn,
              message: t
            }), this[Jn] = !0, this.functionality = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Dn);
          }
        };
      Jn = qn;
      var Fn = r(34230),
        Un = r.cjs((function (e, t) {
          const r = "undefined" != typeof Buffer,
            n = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/,
            s = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
          function o(e, t, o) {
            null == o && null !== t && "object" == typeof t && (o = t, t = void 0), r && Buffer.isBuffer(e) && (e = e.toString()), e && 65279 === e.charCodeAt(0) && (e = e.slice(1));
            const a = JSON.parse(e, t);
            if (null === a || "object" != typeof a) return a;
            const c = o && o.protoAction || "error",
              l = o && o.constructorAction || "error";
            if ("ignore" === c && "ignore" === l) return a;
            if ("ignore" !== c && "ignore" !== l) {
              if (!1 === n.test(e) && !1 === s.test(e)) return a;
            } else if ("ignore" !== c && "ignore" === l) {
              if (!1 === n.test(e)) return a;
            } else if (!1 === s.test(e)) return a;
            return i(a, {
              protoAction: c,
              constructorAction: l,
              safe: o && o.safe
            });
          }
          function i(e, {
            protoAction: t = "error",
            constructorAction: r = "error",
            safe: n
          } = {}) {
            let s = [e];
            for (; s.length;) {
              const e = s;
              s = [];
              for (const o of e) {
                if ("ignore" !== t && Object.prototype.hasOwnProperty.call(o, "__proto__")) {
                  if (!0 === n) return null;
                  if ("error" === t) throw new SyntaxError("Object contains forbidden prototype property");
                  delete o.__proto__;
                }
                if ("ignore" !== r && Object.prototype.hasOwnProperty.call(o, "constructor") && Object.prototype.hasOwnProperty.call(o.constructor, "prototype")) {
                  if (!0 === n) return null;
                  if ("error" === r) throw new SyntaxError("Object contains forbidden prototype property");
                  delete o.constructor;
                }
                for (const e in o) {
                  const t = o[e];
                  t && "object" == typeof t && s.push(t);
                }
              }
            }
            return e;
          }
          function a(e, t, r) {
            const n = Error.stackTraceLimit;
            Error.stackTraceLimit = 0;
            try {
              return o(e, t, r);
            } finally {
              Error.stackTraceLimit = n;
            }
          }
          e.exports = a, e.exports.default = a, e.exports.parse = a, e.exports.safeParse = function (e, t) {
            const r = Error.stackTraceLimit;
            Error.stackTraceLimit = 0;
            try {
              return o(e, t, {
                safe: !0
              });
            } catch (e) {
              return null;
            } finally {
              Error.stackTraceLimit = r;
            }
          }, e.exports.scan = i;
        }));
      function Ln(...e) {
        return e.reduce((e, t) => ({
          ...e,
          ...(null != t ? t : {})
        }), {});
      }
      function $n() {
        let e,
          t,
          r,
          n = "",
          s = [];
        function o(e, t) {
          if ("" === e) return void i(t);
          if (e.startsWith(":")) return;
          const r = e.indexOf(":");
          if (-1 === r) return void a(e, "");
          const n = r + 1;
          a(e.slice(0, r), n < e.length && " " === e[n] ? e.slice(n + 1) : e.slice(n));
        }
        function i(n) {
          s.length > 0 && (n.enqueue({
            event: e,
            data: s.join("\n"),
            id: t,
            retry: r
          }), s = [], e = void 0, r = void 0);
        }
        function a(n, o) {
          switch (n) {
            case "event":
              e = o;
              break;
            case "data":
              s.push(o);
              break;
            case "id":
              t = o;
              break;
            case "retry":
              const n = parseInt(o, 10);
              isNaN(n) || (r = n);
          }
        }
        return new TransformStream({
          transform(e, t) {
            const {
              lines: r,
              incompleteLine: s
            } = function (e, t) {
              const r = [];
              let n = e;
              for (let e = 0; e < t.length;) {
                const s = t[e++];
                "\n" === s ? (r.push(n), n = "") : "\r" === s ? (r.push(n), n = "", "\n" === t[e] && e++) : n += s;
              }
              return {
                lines: r,
                incompleteLine: n
              };
            }(n, e);
            n = s;
            for (let e = 0; e < r.length; e++) o(r[e], t);
          },
          flush(e) {
            o(n, e), i(e);
          }
        });
      }
      function jn(e) {
        const t = {};
        return e.headers.forEach((e, r) => {
          t[r] = e;
        }), t;
      }
      var Gn = ({
          prefix: e,
          size: t = 16,
          alphabet: r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
          separator: n = "-"
        } = {}) => {
          const s = (0, Fn.customAlphabet)(r, t);
          if (null == e) return s;
          if (r.includes(n)) throw new jr({
            argument: "separator",
            message: `The separator "${n}" must not be part of the alphabet "${r}".`
          });
          return t => `${e}${n}${s(t)}`;
        },
        zn = Gn();
      function Wn(e) {
        return Object.fromEntries(Object.entries(e).filter(([e, t]) => null != t));
      }
      function Hn(e) {
        return e instanceof Error && ("AbortError" === e.name || "TimeoutError" === e.name);
      }
      function Kn({
        apiKey: e,
        environmentVariableName: t,
        apiKeyParameterName: r = "apiKey",
        description: n
      }) {
        if ("string" == typeof e) return e;
        if (null != e) throw new un({
          message: `${n} API key must be a string.`
        });
        if ("undefined" == typeof process) throw new un({
          message: `${n} API key is missing. Pass it using the '${r}' parameter. Environment variables is not supported in this environment.`
        });
        if (null == (e = process.env[t])) throw new un({
          message: `${n} API key is missing. Pass it using the '${r}' parameter or the ${t} environment variable.`
        });
        if ("string" != typeof e) throw new un({
          message: `${n} API key must be a string. The value of the ${t} environment variable is not a string.`
        });
        return e;
      }
      function Vn({
        settingValue: e,
        environmentVariableName: t
      }) {
        return "string" == typeof e || null == e && "undefined" != typeof process && null != (e = process.env[t]) && "string" == typeof e ? e : void 0;
      }
      function Yn({
        settingValue: e,
        environmentVariableName: t,
        settingName: r,
        description: n
      }) {
        if ("string" == typeof e) return e;
        if (null != e) throw new fn({
          message: `${n} setting must be a string.`
        });
        if ("undefined" == typeof process) throw new fn({
          message: `${n} setting is missing. Pass it using the '${r}' parameter. Environment variables is not supported in this environment.`
        });
        if (null == (e = process.env[t])) throw new fn({
          message: `${n} setting is missing. Pass it using the '${r}' parameter or the ${t} environment variable.`
        });
        if ("string" != typeof e) throw new fn({
          message: `${n} setting must be a string. The value of the ${t} environment variable is not a string.`
        });
        return e;
      }
      var Qn = Symbol.for("vercel.ai.validator");
      function Xn(e) {
        return function (e) {
          return "object" == typeof e && null !== e && Qn in e && !0 === e[Qn] && "validate" in e;
        }(e) ? e : function (e) {
          return t = t => {
            const r = e.safeParse(t);
            return r.success ? {
              success: !0,
              value: r.data
            } : {
              success: !1,
              error: r.error
            };
          }, {
            [Qn]: !0,
            validate: t
          };
          var t;
        }(e);
      }
      function Zn({
        value: e,
        schema: t
      }) {
        const r = Xn(t);
        try {
          if (null == r.validate) return {
            success: !0,
            value: e
          };
          const t = r.validate(e);
          return t.success ? t : {
            success: !1,
            error: On.wrap({
              value: e,
              cause: t.error
            })
          };
        } catch (t) {
          return {
            success: !1,
            error: On.wrap({
              value: e,
              cause: t
            })
          };
        }
      }
      function es({
        text: e,
        schema: t
      }) {
        try {
          const r = Un.parse(e);
          return null == t ? r : function ({
            value: e,
            schema: t
          }) {
            const r = Zn({
              value: e,
              schema: t
            });
            if (!r.success) throw On.wrap({
              value: e,
              cause: r.error
            });
            return r.value;
          }({
            value: r,
            schema: t
          });
        } catch (t) {
          if (sn.isInstance(t) || On.isInstance(t)) throw t;
          throw new sn({
            text: e,
            cause: t
          });
        }
      }
      function ts({
        text: e,
        schema: t
      }) {
        try {
          const r = Un.parse(e);
          if (null == t) return {
            success: !0,
            value: r,
            rawValue: r
          };
          const n = Zn({
            value: r,
            schema: t
          });
          return n.success ? {
            ...n,
            rawValue: r
          } : n;
        } catch (t) {
          return {
            success: !1,
            error: sn.isInstance(t) ? t : new sn({
              text: e,
              cause: t
            })
          };
        }
      }
      function rs(e) {
        try {
          return Un.parse(e), !0;
        } catch (e) {
          return !1;
        }
      }
      function ns({
        provider: e,
        providerOptions: t,
        schema: r
      }) {
        if (null == (null == t ? void 0 : t[e])) return;
        const n = Zn({
          value: t[e],
          schema: r
        });
        if (!n.success) throw new jr({
          argument: "providerOptions",
          message: `invalid ${e} provider options`,
          cause: n.error
        });
        return n.value;
      }
      var ss = () => globalThis.fetch,
        os = async ({
          url: e,
          headers: t,
          body: r,
          failedResponseHandler: n,
          successfulResponseHandler: s,
          abortSignal: o,
          fetch: i
        }) => is({
          url: e,
          headers: {
            "Content-Type": "application/json",
            ...t
          },
          body: {
            content: JSON.stringify(r),
            values: r
          },
          failedResponseHandler: n,
          successfulResponseHandler: s,
          abortSignal: o,
          fetch: i
        }),
        is = async ({
          url: e,
          headers: t = {},
          body: r,
          successfulResponseHandler: n,
          failedResponseHandler: s,
          abortSignal: o,
          fetch: i = ss()
        }) => {
          try {
            const a = await i(e, {
                method: "POST",
                headers: Wn(t),
                body: r.content,
                signal: o
              }),
              c = jn(a);
            if (!a.ok) {
              let t;
              try {
                t = await s({
                  response: a,
                  url: e,
                  requestBodyValues: r.values
                });
              } catch (t) {
                if (Hn(t) || Mr.isInstance(t)) throw t;
                throw new Mr({
                  message: "Failed to process error response",
                  cause: t,
                  statusCode: a.status,
                  url: e,
                  responseHeaders: c,
                  requestBodyValues: r.values
                });
              }
              throw t.value;
            }
            try {
              return await n({
                response: a,
                url: e,
                requestBodyValues: r.values
              });
            } catch (t) {
              if (t instanceof Error && (Hn(t) || Mr.isInstance(t))) throw t;
              throw new Mr({
                message: "Failed to process successful response",
                cause: t,
                statusCode: a.status,
                url: e,
                responseHeaders: c,
                requestBodyValues: r.values
              });
            }
          } catch (t) {
            if (Hn(t)) throw t;
            if (t instanceof TypeError && "fetch failed" === t.message) {
              const n = t.cause;
              if (null != n) throw new Mr({
                message: `Cannot connect to API: ${n.message}`,
                cause: n,
                url: e,
                requestBodyValues: r.values,
                isRetryable: !0
              });
            }
            throw t;
          }
        };
      async function as(e) {
        return "function" == typeof e && (e = e()), Promise.resolve(e);
      }