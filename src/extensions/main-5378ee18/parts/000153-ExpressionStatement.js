Object.fromEntries(Object.entries(Lr).map(([e, t]) => [e, Object.fromEntries(Object.entries(t).map(([e, t]) => [e, Ur(t)]))]));
      function Ur(e) {
        return "string" == typeof e ? Br(e) : {
          key: e.key ? Br(e.key) : Vt.SAFE,
          value: e.value ? Br(e.value) : Vt.SAFE
        };
      }
      function Br(e) {
        switch (e.toUpperCase()) {
          case "SAFE":
            return Vt.SAFE;
          case "CODE":
          default:
            return Vt.CODE;
          case "PATH":
            return Vt.PATH;
          case "CREDENTIALS":
            return Vt.CREDENTIALS;
          case "PROVIDER_INFO":
            return Vt.PROVIDER_INFO;
        }
      }
      const $r = "compaction",
        qr = "INDEX.md",
        jr = "segment_",
        Jr = 5242880,
        zr = "\n\n[... TRUNCATED at {limit} bytes, {omitted} turns omitted ...]\n";
      function Hr(e) {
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
      function Wr(e) {
        if ("string" == typeof e) return {
          role: "Assistant",
          text: e,
          toolCalls: []
        };
        let t = "";
        const r = [];
        for (const n of e) "text" === n.type ? t += n.text : "tool-call" === n.type && r.push({
          name: n.toolName,
          args: Gr(n.args)
        });
        return {
          role: "Assistant",
          text: t,
          toolCalls: r
        };
      }
      function Gr(e) {
        let t = e;
        if ("string" == typeof t) try {
          t = JSON.parse(t);
        } catch {
          return {};
        }
        return "object" != typeof t || null === t || Array.isArray(t) ? {} : t;
      }
      function Yr(e) {
        return "string" == typeof e ? e : void 0 === e ? "" : JSON.stringify(e) ?? "";
      }
      function Vr(e) {
        return String(e).padStart(3, "0");
      }
      function Kr(e) {
        return `${jr}${Vr(e)}.md`;
      }
      function Zr(e) {
        if (!e.startsWith(jr) || !e.endsWith(".md")) return;
        const t = e.slice(8, -3);
        return /^\+?\d+$/.test(t) ? Number(t) : void 0;
      }
      function Xr(e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          const n = e.charCodeAt(r);
          n < 128 ? t += 1 : n < 2048 ? t += 2 : n >= 55296 && n <= 56319 && r + 1 < e.length && Qr(e.charCodeAt(r + 1)) ? (t += 4, r++) : t += 3;
        }
        return t;
      }
      function Qr(e) {
        return e >= 56320 && e <= 57343;
      }
      function en(e, t, r) {
        let n = 0;
        for (let o = 0; o < e.length; n++) {
          if (n === t) return e.slice(0, o) + r;
          o += e.codePointAt(o) > 65535 ? 2 : 1;
        }
        return e;
      }
      function tn(e, t) {
        let r = e.length;
        for (let n = 0; r > 0 && n < t; n++) r -= r >= 2 && Qr(e.charCodeAt(r - 1)) && e.charCodeAt(r - 2) >= 55296 && e.charCodeAt(r - 2) <= 56319 ? 2 : 1;
        return e.slice(r);
      }
      function rn(e, t) {
        return e < t ? -1 : e > t ? 1 : 0;
      }
      function nn(e) {
        return "string" == typeof e ? e : JSON.stringify(e) ?? "null";
      }
      const on = ["target_file", "file_path", "path", "target_directory"],
        sn = [...on, "command", "pattern"];
      function an(e) {
        const t = e.roleCounts.map(([e, t]) => `${e}=${t}`).join(", "),
          r = 0 === e.toolCounts.length ? "(none)" : e.toolCounts.map(([e, t]) => `${e} (${t})`).join(", "),
          n = e.uniqueFiles,
          o = 0 === n.length ? "(none)" : n.length <= 8 ? n.join(", ") : `${n.slice(0, 5).join(", ")}, ... and ${n.length - 5} more`;
        let s = "## Turn statistics\n\n";
        var i;
        if (s += `- Turns: ${e.turnCount} (${t})\n`, s += `- Tools used: ${r}\n`, s += `- Unique target files (${n.length}): ${o}\n`, s += `- Tool errors: ${e.toolErrorCount}\n`, s += `- Verbose-render size estimate: ${i = e.verboseByteEstimate, String(i).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} B\n`, e.lastAssistantExcerpt.length > 0) {
          s += `- Last assistant response excerpt: "${en(e.lastAssistantExcerpt.replaceAll("\n", " "), 300, "")}"\n`;
        }
        return `${s}\n`;
      }
      function ln(e, t, r) {
        const n = [`### Turn ${t} (${e.role})`];
        switch (e.role) {
          case "Assistant":
            e.text.length > 0 && n.push(r(e.text, "text"));
            for (const t of e.toolCalls) {
              n.push(`[tool_request: ${t.name}]`);
              for (const [e, o] of Object.entries(t.args)) n.push(`- ${e}: ${r(nn(o), "arg")}`);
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
      const cn = {
        minimal: {
          header: "## Turn signatures\n\n",
          render: function (e, t) {
            switch (e.role) {
              case "Assistant":
                {
                  const r = e.toolCalls.map(e => {
                      const t = sn.find(t => {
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
                        }(en(e.args[t], 80, "..."))}`;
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
            return ln(e, t, (e, t) => en(e, "text" === t ? 2e3 : 500, "... [truncated]"));
          }
        },
        verbose: {
          header: "## Verbatim turns\n\n",
          render: function (e, t) {
            return ln(e, t, e => e);
          }
        }
      };
      function un(e) {
        const t = Vr(e.index),
          r = `# HISTORICAL -- DO NOT EDIT\n# Record of compaction segment ${t} (detail=${e.detail}) from this same task.\n# Use read_file or grep to look up details, but do not modify.\n\n`,
          n = `## Segment metadata\n- Index: ${t}\n- Turn count: ${e.turns.length}\n- Timestamp: ${e.timestamp}\n\n`,
          o = `${an(function (e) {
            const t = new Map(),
              r = new Map(),
              n = new Set();
            let o = 0,
              s = "",
              i = 0;
            for (const a of e) if (t.set(a.role, (t.get(a.role) ?? 0) + 1), i += 64 + Xr(a.text), "Assistant" === a.role) {
              a.text.length > 0 && (s = a.text);
              for (const e of a.toolCalls) {
                r.set(e.name, (r.get(e.name) ?? 0) + 1);
                const t = on.find(t => {
                  const r = e.args[t];
                  return "string" == typeof r && r.length > 0;
                });
                void 0 !== t && n.add(e.args[t]);
                for (const [t, r] of Object.entries(e.args)) i += 32 + Xr(t) + Xr(nn(r));
              }
            } else "Function" === a.role && (a.text.startsWith("Error") || a.text.includes("Failed tool validation")) && (o += 1);
            return {
              turnCount: e.length,
              roleCounts: [...t].sort(([e], [t]) => rn(e, t)),
              toolCounts: [...r].sort(([e, t], [r, n]) => n - t || rn(e, r)),
              uniqueFiles: [...n].sort(rn),
              toolErrorCount: o,
              verboseByteEstimate: i,
              lastAssistantExcerpt: tn(s, 500).trim()
            };
          }(e.turns))}\n`,
          s = e.summary.trim(),
          i = `${r}${n}${o}${`## Summary (curated by compaction step)\n\n${0 === s.length ? "(empty)" : s}\n\n`}`;
        if ("none" === e.detail) return i;
        const a = cn[e.detail],
          l = `${i}${a.header}`,
          c = Math.max(0, Jr - (Xr(l) + 64 + 64)),
          u = [];
        let d,
          p = 0;
        for (const [t, r] of e.turns.entries()) {
          const e = a.render(r, t),
            n = Xr(e);
          if (p + n > c) {
            d = t;
            break;
          }
          p += n, u.push(e);
        }
        let h = u.join("\n");
        return void 0 !== d && (h += zr.replace("{limit}", String(Jr)).replace("{omitted}", String(e.turns.length - d))), `${l}${h}`;
      }
      function dn(e) {
        return Xr(e);
      }
      const pn = new Set(["section", "summary", "current", "work", "errors", "analysis", "primary", "request", "intent", "technical", "concepts", "pending", "problem", "solving", "include", "outline", "describe", "specific", "messages", "feedback", "snippet", "snippets", "session", "explicit", "thorough", "language", "important", "convention"]);
      function hn(e) {
        const t = /^#{0,6}\s*8\.\s+Current Work/m.exec(e);
        let r = e;
        if (null !== t) {
          const n = /^#{0,6}\s*\d+\.\s+[A-Z]/gm;
          n.lastIndex = t.index + t[0].length;
          const o = n.exec(e);
          r = e.slice(t.index, null === o ? e.length : o.index);
        }
        const n = [];
        for (const e of r.matchAll(/[A-Z][A-Za-z0-9_]{3,}|[a-z][a-z0-9_]{5,}/g)) {
          const t = e[0];
          if (!pn.has(t.toLowerCase()) && !n.includes(t) && (n.push(t), n.length >= 8)) break;
        }
        return n;
      }
      const mn = 32e5,
        fn = (0, et.v5)("agent.summarization.compute_maxmin_fair_allocations_duration_ms", {
          description: "Wall time to compute max-min fair character allocations during prompt truncation"
        }),
        gn = 200;
      function yn(e) {
        return `[${e} message(s) omitted due to size limits; omitted content may appear anywhere in the conversation. See transcript file for full history.]\n\n`;
      }
      function vn(e, t) {
        const r = /<user_query>[\s\S]*?<\/user_query>/g,
          n = [...e.matchAll(r)];
        if (0 === n.length) return e.slice(0, t);
        const o = n.map(e => e[0]).join("\n");
        if (o.length >= t) return o.slice(0, t);
        const s = e.replace(r, "").replace(/\n{3,}/g, "\n\n").trim();
        if (0 === s.length) return o;
        const i = t - o.length - 1;
        return i <= 0 ? o : s.slice(0, i) + "\n" + o;
      }
      function wn(e) {
        const {
            ctx: t,
            serialized: r,
            roles: n,
            suffix: o,
            charBudget: s,
            minUsefulChars: i = gn
          } = e,
          a = r.length > 1 ? 2 * (r.length - 1) : 0,
          l = yn(r.length),
          c = Math.max(0, s - o.length - a - l.length),
          u = r.map(e => e.length),
          d = performance.now(),
          p = function (e, t) {
            const r = e.length;
            if (0 === r) return [];
            const n = new Array(r).fill(0),
              o = Array.from({
                length: r
              }, (e, t) => t);
            o.sort((t, r) => e[t] - e[r]);
            let s = t,
              i = r;
            for (const t of o) {
              const r = Math.floor(s / i),
                o = e[t];
              o <= r ? (n[t] = o, s -= o) : (n[t] = r, s -= r), i--;
            }
            return n;
          }(u, c);
        fn.histogram(t, performance.now() - d);
        const h = [];
        let m = 0,
          f = 0,
          g = 0;
        for (let e = 0; e < r.length; e++) {
          const t = p[e],
            o = u[e];
          if (t >= o) h.push(r[e]), g++;else if (t < i) m++, h.push(`[omitted ${n[e]} message, ${o} chars]`);else {
            const o = r[e],
              s = `\n[... truncated, ${o.length} chars]`,
              i = Math.max(0, t - s.length),
              a = "user" === n[e] ? vn(o, i) : o.slice(0, i);
            h.push(a + s), f++;
          }
        }
        return g + f === 0 ? null : {
          resultParts: h,
          droppedCount: m,
          truncatedCount: f,
          fullCount: g
        };
      }
      var bn,
        _n = r(73024),
        Sn = r(48161),
        xn = r(76760),
        kn = "vercel.ai.error",
        Tn = Symbol.for(kn),
        En = class e extends Error {
          constructor({
            name: e,
            message: t,
            cause: r
          }) {
            super(t), this[bn] = !0, this.name = e, this.cause = r;
          }
          static isInstance(t) {
            return e.hasMarker(t, kn);
          }
          static hasMarker(e, t) {
            const r = Symbol.for(t);
            return null != e && "object" == typeof e && r in e && "boolean" == typeof e[r] && !0 === e[r];
          }
        };
      bn = Tn;
      var Cn,
        In = En,
        An = "AI_APICallError",
        Pn = `vercel.ai.error.${An}`,
        Mn = Symbol.for(Pn),
        Rn = class extends In {
          constructor({
            message: e,
            url: t,
            requestBodyValues: r,
            statusCode: n,
            responseHeaders: o,
            responseBody: s,
            cause: i,
            isRetryable: a = null != n && (408 === n || 409 === n || 429 === n || n >= 500),
            data: l
          }) {
            super({
              name: An,
              message: e,
              cause: i
            }), this[Cn] = !0, this.url = t, this.requestBodyValues = r, this.statusCode = n, this.responseHeaders = o, this.responseBody = s, this.isRetryable = a, this.data = l;
          }
          static isInstance(e) {
            return In.hasMarker(e, Pn);
          }
        };
      Cn = Mn;
      var On,
        Dn = "AI_EmptyResponseBodyError",
        Nn = `vercel.ai.error.${Dn}`,
        Fn = Symbol.for(Nn),
        Ln = class extends In {
          constructor({
            message: e = "Empty response body"
          } = {}) {
            super({
              name: Dn,
              message: e
            }), this[On] = !0;
          }
          static isInstance(e) {
            return In.hasMarker(e, Nn);
          }
        };
      function Un(e) {
        return null == e ? "unknown error" : "string" == typeof e ? e : e instanceof Error ? e.message : JSON.stringify(e);
      }
      On = Fn;
      var Bn,
        $n = "AI_InvalidArgumentError",
        qn = `vercel.ai.error.${$n}`,
        jn = Symbol.for(qn),
        Jn = class extends In {
          constructor({
            message: e,
            cause: t,
            argument: r
          }) {
            super({
              name: $n,
              message: e,
              cause: t
            }), this[Bn] = !0, this.argument = r;
          }
          static isInstance(e) {
            return In.hasMarker(e, qn);
          }
        };
      Bn = jn;
      var zn,
        Hn = "AI_InvalidPromptError",
        Wn = `vercel.ai.error.${Hn}`,
        Gn = Symbol.for(Wn),
        Yn = class extends In {
          constructor({
            prompt: e,
            message: t,
            cause: r
          }) {
            super({
              name: Hn,
              message: `Invalid prompt: ${t}`,
              cause: r
            }), this[zn] = !0, this.prompt = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, Wn);
          }
        };
      zn = Gn;
      var Vn,
        Kn = "AI_InvalidResponseDataError",
        Zn = `vercel.ai.error.${Kn}`,
        Xn = Symbol.for(Zn),
        Qn = class extends In {
          constructor({
            data: e,
            message: t = `Invalid response data: ${JSON.stringify(e)}.`
          }) {
            super({
              name: Kn,
              message: t
            }), this[Vn] = !0, this.data = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, Zn);
          }
        };
      Vn = Xn;
      var eo,
        to = "AI_JSONParseError",
        ro = `vercel.ai.error.${to}`,
        no = Symbol.for(ro),
        oo = class extends In {
          constructor({
            text: e,
            cause: t
          }) {
            super({
              name: to,
              message: `JSON parsing failed: Text: ${e}.\nError message: ${Un(t)}`,
              cause: t
            }), this[eo] = !0, this.text = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, ro);
          }
        };
      eo = no;
      var so,
        io = "AI_LoadAPIKeyError",
        ao = `vercel.ai.error.${io}`,
        lo = Symbol.for(ao),
        co = class extends In {
          constructor({
            message: e
          }) {
            super({
              name: io,
              message: e
            }), this[so] = !0;
          }
          static isInstance(e) {
            return In.hasMarker(e, ao);
          }
        };
      so = lo;
      var uo,
        po = "AI_LoadSettingError",
        ho = `vercel.ai.error.${po}`,
        mo = Symbol.for(ho),
        fo = class extends In {
          constructor({
            message: e
          }) {
            super({
              name: po,
              message: e
            }), this[uo] = !0;
          }
          static isInstance(e) {
            return In.hasMarker(e, ho);
          }
        };
      uo = mo;
      var go = "AI_NoContentGeneratedError",
        yo = `vercel.ai.error.${go}`,
        vo = Symbol.for(yo);
      var wo,
        bo = "AI_NoSuchModelError",
        _o = `vercel.ai.error.${bo}`,
        So = Symbol.for(_o),
        xo = class extends In {
          constructor({
            errorName: e = bo,
            modelId: t,
            modelType: r,
            message: n = `No such ${r}: ${t}`
          }) {
            super({
              name: e,
              message: n
            }), this[wo] = !0, this.modelId = t, this.modelType = r;
          }
          static isInstance(e) {
            return In.hasMarker(e, _o);
          }
        };
      wo = So;
      var ko,
        To = "AI_TooManyEmbeddingValuesForCallError",
        Eo = `vercel.ai.error.${To}`,
        Co = Symbol.for(Eo),
        Io = class extends In {
          constructor(e) {
            super({
              name: To,
              message: `Too many values for a single embedding call. The ${e.provider} model "${e.modelId}" can only embed up to ${e.maxEmbeddingsPerCall} values per call, but ${e.values.length} values were provided.`
            }), this[ko] = !0, this.provider = e.provider, this.modelId = e.modelId, this.maxEmbeddingsPerCall = e.maxEmbeddingsPerCall, this.values = e.values;
          }
          static isInstance(e) {
            return In.hasMarker(e, Eo);
          }
        };
      ko = Co;
      var Ao,
        Po = "AI_TypeValidationError",
        Mo = `vercel.ai.error.${Po}`,
        Ro = Symbol.for(Mo);
      Ao = Ro;
      var Oo,
        Do = class e extends In {
          constructor({
            value: e,
            cause: t
          }) {
            super({
              name: Po,
              message: `Type validation failed: Value: ${JSON.stringify(e)}.\nError message: ${Un(t)}`,
              cause: t
            }), this[Ao] = !0, this.value = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, Mo);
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
        No = "AI_UnsupportedFunctionalityError",
        Fo = `vercel.ai.error.${No}`,
        Lo = Symbol.for(Fo),
        Uo = class extends In {
          constructor({
            functionality: e,
            message: t = `'${e}' functionality not supported.`
          }) {
            super({
              name: No,
              message: t
            }), this[Oo] = !0, this.functionality = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, Fo);
          }
        };
      Oo = Lo;
      var Bo = r(34230),
        $o = r.cjs((function (e, t) {
          const r = "undefined" != typeof Buffer,
            n = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/,
            o = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
          function s(e, t, s) {
            null == s && null !== t && "object" == typeof t && (s = t, t = void 0), r && Buffer.isBuffer(e) && (e = e.toString()), e && 65279 === e.charCodeAt(0) && (e = e.slice(1));
            const a = JSON.parse(e, t);
            if (null === a || "object" != typeof a) return a;
            const l = s && s.protoAction || "error",
              c = s && s.constructorAction || "error";
            if ("ignore" === l && "ignore" === c) return a;
            if ("ignore" !== l && "ignore" !== c) {
              if (!1 === n.test(e) && !1 === o.test(e)) return a;
            } else if ("ignore" !== l && "ignore" === c) {
              if (!1 === n.test(e)) return a;
            } else if (!1 === o.test(e)) return a;
            return i(a, {
              protoAction: l,
              constructorAction: c,
              safe: s && s.safe
            });
          }
          function i(e, {
            protoAction: t = "error",
            constructorAction: r = "error",
            safe: n
          } = {}) {
            let o = [e];
            for (; o.length;) {
              const e = o;
              o = [];
              for (const s of e) {
                if ("ignore" !== t && Object.prototype.hasOwnProperty.call(s, "__proto__")) {
                  if (!0 === n) return null;
                  if ("error" === t) throw new SyntaxError("Object contains forbidden prototype property");
                  delete s.__proto__;
                }
                if ("ignore" !== r && Object.prototype.hasOwnProperty.call(s, "constructor") && Object.prototype.hasOwnProperty.call(s.constructor, "prototype")) {
                  if (!0 === n) return null;
                  if ("error" === r) throw new SyntaxError("Object contains forbidden prototype property");
                  delete s.constructor;
                }
                for (const e in s) {
                  const t = s[e];
                  t && "object" == typeof t && o.push(t);
                }
              }
            }
            return e;
          }
          function a(e, t, r) {
            const n = Error.stackTraceLimit;
            Error.stackTraceLimit = 0;
            try {
              return s(e, t, r);
            } finally {
              Error.stackTraceLimit = n;
            }
          }
          e.exports = a, e.exports.default = a, e.exports.parse = a, e.exports.safeParse = function (e, t) {
            const r = Error.stackTraceLimit;
            Error.stackTraceLimit = 0;
            try {
              return s(e, t, {
                safe: !0
              });
            } catch (e) {
              return null;
            } finally {
              Error.stackTraceLimit = r;
            }
          }, e.exports.scan = i;
        }));
      function qo(...e) {
        return e.reduce((e, t) => ({
          ...e,
          ...(null != t ? t : {})
        }), {});
      }
      function jo() {
        let e,
          t,
          r,
          n = "",
          o = [];
        function s(e, t) {
          if ("" === e) return void i(t);
          if (e.startsWith(":")) return;
          const r = e.indexOf(":");
          if (-1 === r) return void a(e, "");
          const n = r + 1;
          a(e.slice(0, r), n < e.length && " " === e[n] ? e.slice(n + 1) : e.slice(n));
        }
        function i(n) {
          o.length > 0 && (n.enqueue({
            event: e,
            data: o.join("\n"),
            id: t,
            retry: r
          }), o = [], e = void 0, r = void 0);
        }
        function a(n, s) {
          switch (n) {
            case "event":
              e = s;
              break;
            case "data":
              o.push(s);
              break;
            case "id":
              t = s;
              break;
            case "retry":
              const n = parseInt(s, 10);
              isNaN(n) || (r = n);
          }
        }
        return new TransformStream({
          transform(e, t) {
            const {
              lines: r,
              incompleteLine: o
            } = function (e, t) {
              const r = [];
              let n = e;
              for (let e = 0; e < t.length;) {
                const o = t[e++];
                "\n" === o ? (r.push(n), n = "") : "\r" === o ? (r.push(n), n = "", "\n" === t[e] && e++) : n += o;
              }
              return {
                lines: r,
                incompleteLine: n
              };
            }(n, e);
            n = o;
            for (let e = 0; e < r.length; e++) s(r[e], t);
          },
          flush(e) {
            s(n, e), i(e);
          }
        });
      }
      function Jo(e) {
        const t = {};
        return e.headers.forEach((e, r) => {
          t[r] = e;
        }), t;
      }
      var zo = ({
          prefix: e,
          size: t = 16,
          alphabet: r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
          separator: n = "-"
        } = {}) => {
          const o = (0, Bo.customAlphabet)(r, t);
          if (null == e) return o;
          if (r.includes(n)) throw new Jn({
            argument: "separator",
            message: `The separator "${n}" must not be part of the alphabet "${r}".`
          });
          return t => `${e}${n}${o(t)}`;
        },
        Ho = zo();
      function Wo(e) {
        return Object.fromEntries(Object.entries(e).filter(([e, t]) => null != t));
      }
      function Go(e) {
        return e instanceof Error && ("AbortError" === e.name || "TimeoutError" === e.name);
      }
      function Yo({
        apiKey: e,
        environmentVariableName: t,
        apiKeyParameterName: r = "apiKey",
        description: n
      }) {
        if ("string" == typeof e) return e;
        if (null != e) throw new co({
          message: `${n} API key must be a string.`
        });
        if ("undefined" == typeof process) throw new co({
          message: `${n} API key is missing. Pass it using the '${r}' parameter. Environment variables is not supported in this environment.`
        });
        if (null == (e = process.env[t])) throw new co({
          message: `${n} API key is missing. Pass it using the '${r}' parameter or the ${t} environment variable.`
        });
        if ("string" != typeof e) throw new co({
          message: `${n} API key must be a string. The value of the ${t} environment variable is not a string.`
        });
        return e;
      }
      function Vo({
        settingValue: e,
        environmentVariableName: t
      }) {
        return "string" == typeof e || null == e && "undefined" != typeof process && null != (e = process.env[t]) && "string" == typeof e ? e : void 0;
      }
      function Ko({
        settingValue: e,
        environmentVariableName: t,
        settingName: r,
        description: n
      }) {
        if ("string" == typeof e) return e;
        if (null != e) throw new fo({
          message: `${n} setting must be a string.`
        });
        if ("undefined" == typeof process) throw new fo({
          message: `${n} setting is missing. Pass it using the '${r}' parameter. Environment variables is not supported in this environment.`
        });
        if (null == (e = process.env[t])) throw new fo({
          message: `${n} setting is missing. Pass it using the '${r}' parameter or the ${t} environment variable.`
        });
        if ("string" != typeof e) throw new fo({
          message: `${n} setting must be a string. The value of the ${t} environment variable is not a string.`
        });
        return e;
      }
      var Zo = Symbol.for("vercel.ai.validator");
      function Xo(e) {
        return function (e) {
          return "object" == typeof e && null !== e && Zo in e && !0 === e[Zo] && "validate" in e;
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
            [Zo]: !0,
            validate: t
          };
          var t;
        }(e);
      }
      function Qo({
        value: e,
        schema: t
      }) {
        const r = Xo(t);
        try {
          if (null == r.validate) return {
            success: !0,
            value: e
          };
          const t = r.validate(e);
          return t.success ? t : {
            success: !1,
            error: Do.wrap({
              value: e,
              cause: t.error
            })
          };
        } catch (t) {
          return {
            success: !1,
            error: Do.wrap({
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
          const r = $o.parse(e);
          return null == t ? r : function ({
            value: e,
            schema: t
          }) {
            const r = Qo({
              value: e,
              schema: t
            });
            if (!r.success) throw Do.wrap({
              value: e,
              cause: r.error
            });
            return r.value;
          }({
            value: r,
            schema: t
          });
        } catch (t) {
          if (oo.isInstance(t) || Do.isInstance(t)) throw t;
          throw new oo({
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
          const r = $o.parse(e);
          if (null == t) return {
            success: !0,
            value: r,
            rawValue: r
          };
          const n = Qo({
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
            error: oo.isInstance(t) ? t : new oo({
              text: e,
              cause: t
            })
          };
        }
      }
      function rs(e) {
        try {
          return $o.parse(e), !0;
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
        const n = Qo({
          value: t[e],
          schema: r
        });
        if (!n.success) throw new Jn({
          argument: "providerOptions",
          message: `invalid ${e} provider options`,
          cause: n.error
        });
        return n.value;
      }
      var os = () => globalThis.fetch,
        ss = async ({
          url: e,
          headers: t,
          body: r,
          failedResponseHandler: n,
          successfulResponseHandler: o,
          abortSignal: s,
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
          successfulResponseHandler: o,
          abortSignal: s,
          fetch: i
        }),
        is = async ({
          url: e,
          headers: t = {},
          body: r,
          successfulResponseHandler: n,
          failedResponseHandler: o,
          abortSignal: s,
          fetch: i = os()
        }) => {
          try {
            const a = await i(e, {
                method: "POST",
                headers: Wo(t),
                body: r.content,
                signal: s
              }),
              l = Jo(a);
            if (!a.ok) {
              let t;
              try {
                t = await o({
                  response: a,
                  url: e,
                  requestBodyValues: r.values
                });
              } catch (t) {
                if (Go(t) || Rn.isInstance(t)) throw t;
                throw new Rn({
                  message: "Failed to process error response",
                  cause: t,
                  statusCode: a.status,
                  url: e,
                  responseHeaders: l,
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
              if (t instanceof Error && (Go(t) || Rn.isInstance(t))) throw t;
              throw new Rn({
                message: "Failed to process successful response",
                cause: t,
                statusCode: a.status,
                url: e,
                responseHeaders: l,
                requestBodyValues: r.values
              });
            }
          } catch (t) {
            if (Go(t)) throw t;
            if (t instanceof TypeError && "fetch failed" === t.message) {
              const n = t.cause;
              if (null != n) throw new Rn({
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