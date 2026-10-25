const Ku = async (e, t) => {
          if (Fu(e)) return (async (e, t) => {
            const r = Lu(e);
            if (!0 === t?.preserveWebpDimensions && void 0 !== r) return {
              data: ju(e),
              mimeType: "image/webp"
            };
            const n = void 0 !== r && $u.some(e => e.width === r.width && e.height === r.height);
            if (void 0 !== r && (n || !Ju(r.width, r.height, 1280).needsResize) && e.length <= qu) return {
              data: ju(e),
              mimeType: "image/webp"
            };
            if ("passthrough" === t?.webpWithoutCodec && !Du()) return {
              data: ju(e),
              mimeType: "image/webp"
            };
            Gu(r);
            const o = await Uu(e),
              s = (await cu()).fromBitmap({
                data: Buffer.from(o.data),
                width: o.width,
                height: o.height
              });
            let {
              width: i,
              height: a,
              needsResize: l
            } = n ? {
              width: s.bitmap.width,
              height: s.bitmap.height,
              needsResize: !1
            } : Ju(s.bitmap.width, s.bitmap.height, 1280);
            l && zu(s, i, a);
            let c = await Bu({
              data: s.bitmap.data,
              width: s.bitmap.width,
              height: s.bitmap.height
            });
            for (; c.length > qu && i > 8 && a > 8;) i = Math.max(8, Math.round(.8 * i)), a = Math.max(8, Math.round(.8 * a)), zu(s, i, a), c = await Bu({
              data: s.bitmap.data,
              width: s.bitmap.width,
              height: s.bitmap.height
            });
            return {
              data: ju(c),
              mimeType: "image/webp"
            };
          })(e, t);
          const r = fu(e);
          if (void 0 !== r && e.length <= qu && !Ju(r.width, r.height).needsResize) return {
            data: ju(e),
            mimeType: r.mimeType
          };
          if (void 0 !== r && void 0 !== Vu) return (async ({
            codec: e,
            imageData: t,
            mimeType: r
          }) => {
            const n = await e.readOrientedDimensions(t);
            if (void 0 === n) throw new Error(`Could not read ${r} dimensions`);
            let {
                width: o,
                height: s
              } = Ju(n.width, n.height),
              i = await e.resize({
                data: t,
                mimeType: r,
                width: o,
                height: s
              });
            for (; i.length > qu && o > 8 && s > 8;) o = Math.max(8, Math.round(.8 * o)), s = Math.max(8, Math.round(.8 * s)), i = await e.resize({
              data: t,
              mimeType: r,
              width: o,
              height: s
            });
            return {
              data: ju(i),
              mimeType: r
            };
          })({
            codec: Vu,
            imageData: e,
            mimeType: r.mimeType
          });
          const n = vu(e);
          void 0 !== n && Yu(e, n), "png" === n && (await Pu(e));
          const o = await cu(),
            s = void 0 === r ? void 0 : Ju(r.width, r.height),
            i = "image/png" === r?.mimeType && !0 === s?.needsResize ? await (async ({
              data: e,
              width: t,
              height: r
            }) => {
              const n = xu(e);
              if (void 0 === n || t > n.width || r > n.height) return;
              const o = n.width * n.channels,
                s = new Uint32Array(n.width);
              for (let e = 0; e < n.width; e++) s[e] = Math.floor(e * t / n.width);
              const i = new Float64Array(4 * t),
                a = new Uint32Array(t),
                l = Buffer.alloc(t * r * 4);
              let c = new Uint8Array(o),
                u = new Uint8Array(o),
                d = -1,
                p = 0,
                h = 0;
              const m = bu.Readable.from(n.idat).pipe((0, _u.createInflate)());
              for await (const e of m) {
                let m = 0;
                for (; m < e.length && h < n.height;) {
                  if (d < 0) {
                    d = e[m++];
                    continue;
                  }
                  const f = Math.min(o - p, e.length - m);
                  if (u.set(e.subarray(m, m + f), p), p += f, m += f, p < o) continue;
                  ku({
                    filter: d,
                    row: u,
                    previous: c,
                    bytesPerPixel: n.channels
                  }), Tu({
                    row: u,
                    channels: n.channels,
                    columnOf: s,
                    sums: i,
                    counts: a
                  });
                  const g = Math.floor(h * r / n.height);
                  h++, h !== n.height && Math.floor(h * r / n.height) === g || Eu({
                    out: l,
                    outY: g,
                    width: t,
                    sums: i,
                    counts: a
                  }), [c, u] = [u, c], d = -1, p = 0;
                }
                if (h === n.height) break;
              }
              return h === n.height ? {
                data: l,
                width: t,
                height: r
              } : void 0;
            })({
              data: e,
              width: s.width,
              height: s.height
            }).catch(() => {}) : void 0,
            a = void 0 === i ? await o.read(e) : o.fromBitmap(i),
            l = (e => {
              switch (e.mime) {
                case "image/png":
                default:
                  return "image/png";
                case "image/bmp":
                  return "image/bmp";
                case "image/tiff":
                  return "image/tiff";
                case "image/x-ms-bmp":
                  return "image/x-ms-bmp";
                case "image/gif":
                  return "image/gif";
                case "image/jpeg":
                  return "image/jpeg";
              }
            })(a),
            c = !0 === t?.convertUnsupportedModelFormatsToPng && "image/png" !== l && "image/jpeg" !== l ? "image/png" : l,
            {
              width: u,
              height: d,
              needsResize: p
            } = Ju(a.width, a.height);
          if (void 0 === i && !p && e.length <= qu && c === l) return {
            data: ju(e),
            mimeType: l
          };
          let h = u,
            m = d;
          p && zu(a, h, m);
          let f = await a.getBuffer(c);
          for (; f.length > qu && h > 8 && m > 8;) h = Math.max(8, Math.round(.8 * h)), m = Math.max(8, Math.round(.8 * m)), zu(a, h, m), f = await a.getBuffer(c);
          return {
            data: ju(f),
            mimeType: c
          };
        },
        Zu = "File is not a valid image:",
        Xu = (0, dt.h)("@anysphere/chat-inference/image-resizing-middleware");
      function Qu(e) {
        const t = new URL(e);
        if ("data:" !== t.protocol) throw new Error("Expected an image data URL");
        const r = t.pathname.indexOf(",");
        if (-1 === r) throw new Error("Image data URL is missing its data separator");
        const n = t.pathname.slice(0, r),
          [o, ...s] = n.split(";"),
          i = o.toLowerCase();
        if (!i.startsWith("image/") || !s.some(e => "base64" === e.toLowerCase())) throw new Error("Image data URL must contain base64-encoded image data");
        const a = t.pathname.slice(r + 1),
          l = Buffer.from(a, "base64");
        if (0 === l.length) throw new Error("Image data URL contains no image data");
        return {
          data: l,
          mimeType: i
        };
      }
      const ed = e => ({
        ...e,
        convertUnsupportedModelFormatsToPng: !0
      });
      async function td(e) {
        const t = await crypto.subtle.digest("SHA-256", new Uint8Array(e));
        return Buffer.from(t).toString("hex");
      }
      async function rd(e, t) {
        const r = e.providerOptions?.cursor;
        return "string" == typeof r?.imageContentSha256 || "string" == typeof r?.imageDescription && r.imageDescription.length > 0 ? e : {
          ...e,
          providerOptions: {
            ...e.providerOptions,
            cursor: {
              ...r,
              imageContentSha256: await td(t)
            }
          }
        };
      }
      const nd = ({
        checkedImageParts: e,
        part: t,
        payload: r
      }) => e.has(t) && e.get(t) === r;
      async function od({
        ctx: e,
        messages: t,
        resizeOptions: r,
        checkedImageParts: n
      }) {
        return t.some(e => function (e, t) {
          if ("user" === e.role && Array.isArray(e.content)) return e.content.some(e => "image" === e.type && !nd({
            checkedImageParts: t,
            part: e,
            payload: e.image
          }));
          if ("tool" === e.role && Array.isArray(e.content)) return e.content.some(e => "tool-result" === e.type && Array.isArray(e.experimental_content) && e.experimental_content.some(e => "image" === e.type && !nd({
            checkedImageParts: t,
            part: e,
            payload: e.data
          })));
          return !1;
        }(e, n)) ? (0, au.PH)(t, t => async function ({
          ctx: e,
          message: t,
          resizeOptions: r,
          checkedImageParts: n
        }) {
          if ("user" === t.role) {
            if ("string" == typeof t.content || !Array.isArray(t.content)) return t;
            let o = !1;
            const s = [];
            for (const i of t.content) if ("image" === i.type) {
              if (nd({
                checkedImageParts: n,
                part: i,
                payload: i.image
              })) {
                s.push(i);
                continue;
              }
              let t,
                a,
                l = i.mimeType,
                c = "string" == typeof i.image ? Buffer.byteLength(i.image) : i.image instanceof Uint8Array ? i.image.length : 0;
              try {
                if (i.image instanceof Uint8Array) t = Buffer.from(i.image), c = i.image.length, a = "bytes";else {
                  if ("string" != typeof i.image || "data:image/" !== i.image.slice(0, 11).toLowerCase()) {
                    s.push(i);
                    continue;
                  }
                  {
                    const e = Qu(i.image);
                    t = e.data, l = e.mimeType, c = e.data.length, a = "data-url";
                  }
                }
                const u = !0 === r?.stampUserImageContentSha256 ? await rd(i, t) : i,
                  d = await Ku(t, ed(r));
                if (d.data.length !== t.length || d.mimeType !== l) {
                  o = !0, Xu.info(e, "Resized image in user message", {
                    originalSize: c,
                    newSize: d.data.length,
                    newMimeType: d.mimeType
                  });
                  const t = {
                    ...u,
                    image: "data-url" === a ? `data:${d.mimeType};base64,${Buffer.from(d.data).toString("base64")}` : d.data,
                    mimeType: d.mimeType
                  };
                  n.set(t, t.image), s.push(t);
                } else u !== i && (o = !0), n.set(u, u.image), s.push(u);
              } catch (t) {
                o = !0, Xu.error(e, "Failed to resize image, dropping it", t, {
                  originalSize: c
                }), s.push({
                  type: "text",
                  text: `[image omitted: failed to process ${c} bytes (${i.mimeType ?? "unknown"})]`
                });
              }
            } else s.push(i);
            return o ? {
              ...t,
              content: s
            } : t;
          }
          if ("tool" === t.role) {
            if (!Array.isArray(t.content)) return t;
            let o = !1;
            const s = [...t.content];
            for (let i = 0; i < t.content.length; i++) {
              const a = t.content[i];
              if ("tool-result" === a.type) {
                const t = a.experimental_content;
                if (!Array.isArray(t)) continue;
                let l = !1;
                const c = [...t];
                for (let s = 0; s < t.length; s++) {
                  const u = t[s];
                  if ("image" === u.type) {
                    if (nd({
                      checkedImageParts: n,
                      part: u,
                      payload: u.data
                    })) continue;
                    let t;
                    if ("string" != typeof u.data) continue;
                    try {
                      t = Buffer.from(u.data, "base64");
                    } catch (t) {
                      Xu.error(e, "Failed to decode base64 image in tool result", t, {
                        partIndex: i,
                        expContentIndex: s
                      });
                      continue;
                    }
                    try {
                      const d = r?.toolResultWebpOverrides?.[a.toolName],
                        p = await Ku(t, ed(void 0 === d ? r : {
                          ...r,
                          ...d
                        }));
                      if (p.data.length !== t.length || p.mimeType !== u.mimeType) {
                        l = !0, o = !0, Xu.info(e, "Resized image in tool result", {
                          partIndex: i,
                          expContentIndex: s,
                          originalSize: t.length,
                          newSize: p.data.length,
                          newMimeType: p.mimeType
                        });
                        const r = Buffer.from(p.data).toString("base64"),
                          a = {
                            ...u,
                            data: r,
                            mimeType: p.mimeType
                          };
                        n.set(a, a.data), c[s] = a;
                      } else n.set(u, u.data);
                    } catch (r) {
                      l = !0, o = !0, Xu.error(e, "Failed to resize image in tool result, dropping it", r, {
                        partIndex: i,
                        expContentIndex: s,
                        originalSize: t.length
                      }), c[s] = {
                        type: "text",
                        text: `[image omitted: failed to process ${t.length} bytes (${u.mimeType ?? "unknown"})]`
                      };
                    }
                  }
                }
                l && (s[i] = {
                  ...a,
                  experimental_content: c
                });
              }
            }
            if (o) return {
              ...t,
              content: s
            };
          }
          return t;
        }({
          ctx: e,
          message: t,
          resizeOptions: r,
          checkedImageParts: n
        }), {
          max: 4
        }) : [...t];
      }
      class sd extends Bc {
        constructor({
          innerExecutor: e,
          resizeOptions: t,
          checkedImageParts: r
        }) {
          super(e), this.resizeOptions = t, this.checkedImageParts = r;
        }
        stream(e, t, r, n) {
          const o = this.innerExecutor.getMessages(),
            s = (async () => {
              const s = await od({
                ctx: e,
                messages: o,
                resizeOptions: this.resizeOptions,
                checkedImageParts: this.checkedImageParts
              });
              return this.innerExecutor.clearMessages(), this.innerExecutor.appendMessages(s), this.innerExecutor.stream(e, t, r, n);
            })(),
            i = e => {
              const t = s.then(e);
              return t.catch(() => {}), t;
            };
          return {
            fullStream: async function* () {
              const e = await s;
              yield* e.fullStream;
            }(),
            response: i(e => e.response),
            usage: i(e => e.usage),
            providerMetadata: i(e => e.providerMetadata),
            extendedUsage: i(e => e.extendedUsage),
            invocationId: i(e => e.invocationId)
          };
        }
      }
      function id(e) {
        const t = new WeakMap();
        return r => new sd({
          innerExecutor: r,
          resizeOptions: e,
          checkedImageParts: t
        });
      }
      id(), id({
        stampUserImageContentSha256: !0
      });
      (0, et.v5)("agent.ttft.middlewareChainMs", {
        description: "Total synchronous time inside the middleware chain from tracing middleware entry to inner stream() returning (may exclude async preprocessing done by middleware wrappers)"
      }), (0, et.v5)("chat_inference.ttft_ms", {
        description: "Time to first token in milliseconds",
        labelNames: ["outcome"]
      }), (0, et.v5)("chat_inference.ttf_toolcall_ms", {
        description: "Time to first tool call in milliseconds",
        labelNames: ["outcome"]
      }), (0, et.v5)("chat_inference.e2e_latency_ms", {
        description: "End-to-end latency in milliseconds",
        labelNames: ["outcome"]
      }), (0, et.v5)("chat_inference.input_messages", {
        description: "Distribution of input message counts per request",
        labelNames: ["message_type"]
      }), (0, et.v5)("chat_inference.input_characters", {
        description: "Distribution of input character counts per request",
        labelNames: ["message_type"]
      }), (0, et.Pu)("chat_inference.request_outcome", {
        description: "Count of request outcomes",
        labelNames: ["outcome"]
      });
      const ad = (0, dt.h)("@anysphere/chat-inference/trailing-empty-assistant-removal-middleware");
      class ld extends Bc {
        stream(e, t, r, n) {
          const o = this.innerExecutor.getMessages(),
            {
              cleanedMessages: s,
              removedMessageCount: i
            } = function (e) {
              const t = [...e];
              let r = 0;
              for (; t.length > 0 && "assistant" === (n = t[t.length - 1]).role && (n.content, 0 === n.content.length);) t.pop(), r++;
              var n;
              return {
                cleanedMessages: t,
                removedMessageCount: r
              };
            }(o);
          return i > 0 && (ad.info(e, "[trailing-empty-assistant-removal] removing empty assistant message(s) before stream", {
            messageCount: o.length,
            removedMessageCount: i
          }), this.innerExecutor.clearMessages(), s.length > 0 && this.innerExecutor.appendMessages(s)), this.innerExecutor.stream(e, t, r, n);
        }
      }
      const cd = () => e => new ld(e);
      cd();
      class ud extends Fc {}
      class dd extends Lc {
        constructor(e, t, r, n, o = {}) {
          super(e), this.model = t, this.thinkingDetails = r, this.providerOptions = n, this.callOptions = o;
        }
        stream(e, t, r, n) {
          const o = Wl({
            model: this.model,
            messages: this.requestMessages(),
            tools: Vc(r),
            toolChoice: n.toolChoice,
            temperature: 1,
            providerOptions: this.providerOptions,
            abortSignal: e.signal,
            maxRetries: this.callOptions.maxRetries
          });
          return {
            fullStream: o.fullStream,
            response: o.response,
            providerMetadata: o.providerMetadata,
            usage: o.usage,
            extendedUsage: (async () => {
              const e = await o.usage;
              return {
                inputTokens: e.promptTokens,
                outputTokens: e.completionTokens,
                cacheReadTokens: 0,
                cacheWriteTokens: 0,
                maxTokens: 0
              };
            })(),
            invocationId: Promise.resolve(t ?? crypto.randomUUID())
          };
        }
      }
      class pd {
        constructor(e, t, r, n, o = {}) {
          this.model = e, this.middleware = t, this.thinkingDetails = r, this.providerOptions = n, this.callOptions = o;
        }
        getExecutor(e) {
          const t = new ud(e),
            r = new dd(t, this.model, this.thinkingDetails, this.providerOptions, this.callOptions);
          return this.middleware ? this.middleware(r) : r;
        }
        getModelId() {
          return this.model.modelId;
        }
      }
      class hd {
        constructor(e, t, r, n = {}) {
          this.model = e, this.thinkingDetails = t, this.providerOptions = r, this.callOptions = n;
        }
        getSession(e) {
          return new pd(this.model, e, this.thinkingDetails, this.providerOptions, this.callOptions);
        }
        getProviderName() {
          return "openai";
        }
        getModelId() {
          return this.model.modelId;
        }
        getThinkingDetails() {
          return this.thinkingDetails;
        }
      }
      function md(e) {
        if (void 0 !== e) return e.length <= 64 ? e : e.slice(0, 64);
      }
      function fd(e) {
        return md(e) ?? "";
      }
      function gd(e) {
        const t = new Set();
        let r = e;
        for (; "object" == typeof r && null !== r && !t.has(r);) {
          t.add(r);
          const e = r;
          if ("function" == typeof e.metadata?.get && "PROVIDER_DECODE_ERROR" === e.metadata.get("x-cursor-inference-request-error-type")) return !0;
          r = e.cause;
        }
        return !1;
      }
      function yd(e, t) {
        return t.every(t => e.includes(t));
      }
      function vd(e) {
        return function (e) {
          return yd(e, ["input tokens exceed the configured limit", "your messages resulted in", "tokens"]);
        }(e) || function (e) {
          return e.includes("input token count") && e.includes("exceeds the maximum number of tokens allowed");
        }(e) || function (e) {
          return yd(e, ["input token count", "exceeds", "maximum context length"]);
        }(e) || function (e) {
          return yd(e, ["maximum prompt length", "request contains", "tokens"]);
        }(e) || function (e) {
          return e.includes("prompt is too long");
        }(e) || function (e) {
          return yd(e, ["input", "token", "longer than", "context length"]);
        }(e) || function (e) {
          return yd(e, ["input token count", "plus", "requested output count", "exceeds", "maximum context length"]);
        }(e) || function (e) {
          return yd(e, ["input exceeds", "context window"]);
        }(e) || function (e) {
          return e.includes("input is too long for requested model");
        }(e) || function (e) {
          return yd(e, ["input length", "exceeds the maximum allowed input length"]);
        }(e) || function (e) {
          return yd(e, ["request size cannot exceed", "bytes", "please shorten the request"]);
        }(e) || function (e) {
          return yd(e, ["input length", "max_tokens", "exceed context limit"]);
        }(e) || function (e) {
          return e.includes("input is too long");
        }(e) || function (e) {
          return e.includes("request size exceeds model context window");
        }(e) || function (e) {
          return yd(e, ["message size", "bytes", "exceeds", "mb limit"]);
        }(e) || function (e) {
          return e.includes("context_length_exceeded");
        }(e) || function (e) {
          return e.includes("payload too large");
        }(e) || function (e) {
          return /max tokens of \d+ exceeded/.test(e);
        }(e);
      }
      function wd(e) {
        return vd(e.toLowerCase());
      }
      var bd = (0, H.QT)(M.proto3, "aiserver.v1.", "PrivacyMode", [[0, "UNSPECIFIED"], [1, "NO_STORAGE"], [2, "NO_TRAINING"], [3, "USAGE_DATA_TRAINING_ALLOWED"], [4, "USAGE_CODEBASE_TRAINING_ALLOWED"]], 1),
        _d = r(68503);
      (() => {
        const e = globalThis.Intl?.Segmenter;
        e && new e(void 0, {
          granularity: "grapheme"
        });
      })();
      var Sd;
      function xd(e) {
        const t = (0, _d.sh)(e.conversationId);
        if ("subagent" === e.kind && e.parentConversationId) {
          const r = (0, _d.sh)(e.parentConversationId);
          return `${_d.O2}/${r}/subagents/${t}.${e.ext}`;
        }
        return `${_d.O2}/${t}/${t}.${e.ext}`;
      }
      !function (e) {
        e.INTERNAL = "INTERNAL", e.EXTERNAL = "EXTERNAL", e.NO_PREAMBLE = "NO_PREAMBLE";
      }(Sd || (Sd = {}));
      "function" == typeof SuppressedError && SuppressedError;
      const kd = _d.O2,
        Td = _d.sh;
      function Ed(e, t) {
        return t instanceof Uint8Array ? {
          __type: "Uint8Array",
          hex: (r = t, Array.from(r).map(e => e.toString(16).padStart(2, "0")).join(""))
        } : "bigint" == typeof t ? t.toString() : t;
        var r;
      }
      function Cd(e, t) {
        if (t && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex) {
          return function (e) {
            return `[Binary data omitted from transcript: ${e} bytes]`;
          }(t.hex.length / 2);
        }
        return t;
      }
      const Id = new TextEncoder(),
        Ad = new TextDecoder();
      new class {
        serialize(e) {
          const t = JSON.stringify(e, Ed);
          return Id.encode(t);
        }
        deserialize(e) {
          const t = Ad.decode(e);
          return t.includes('"__type":"Uint8Array"') ? JSON.parse(t, Cd) : JSON.parse(t);
        }
      }();
      function Pd(e, t) {
        const r = t?.conversationId,
          n = !0 === t?.useXml,
          o = function (e, t) {
            if (t) {
              const r = xd({
                  conversationId: t,
                  ext: "jsonl",
                  kind: "primary"
                }),
                n = (0, xn.join)(e, function (e) {
                  const t = `${kd}/`;
                  return e.startsWith(t) ? e.slice(t.length) : e;
                }(r));
              return `\n\n### Transcript location:\n  This is the full JSONL transcript of your past conversation with the user (pre- and post-summary): ${n}\n\n  If anything about the task or current state is unclear (missing context, ambiguous requirements, uncertain decisions, exact wording, IDs/paths, errors/logs), you should consult this transcript.\n\n  How to use it:\n  - Search first for relevant keywords (task name, filenames, IDs, errors, tool names).\n  - Then read a small window around the matching lines to reconstruct intent and state.\n  - Avoid reading linearly end-to-end; the file can be very large and some single lines can be huge.\n  - Files contain one structured json event per line including user/assistant messages. Currently tool calls and results are excluded.\n  `;
            }
            return `\n\n### Transcript location:\n  - This folder contains full transcripts of past conversations with the user (pre- and post-summary): ${e}\n  - Each conversation is stored as a <convoId>/<convoId>.jsonl.`;
          }(e, r);
        if (!n) return o;
        return `\n\n<transcript_location>\n${o.replace("\n\n### Transcript location:\n", "").replace(/^ {2}/gm, "").trimEnd()}\n</transcript_location>`;
      }
      const Md = {
          external: {
            leading: [],
            trailing: ["plan", "transcript", "mode-prompt", "custom-mode", "project-root", "automation-trigger", "todos", "active-subscriptions", "skills"]
          },
          "self-summary": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
          },
          "openai-compaction": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
          },
          "anthropic-compaction": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
          },
          "xai-compaction": {
            leading: [],
            trailing: ["plan", "mode-prompt", "custom-mode", "project-root", "todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
          }
        },
        Rd = "\n\n";
      function Od(e) {
        return `<todo_update>\n${e}\n</todo_update>`;
      }
      function Dd(e) {
        const t = e.content.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
        return t && t.trim().length > 0 ? t : void 0;
      }
      function Nd(e, t, r) {
        const n = Pd(e, {
          conversationId: t,
          useXml: r
        });
        return n.startsWith(Rd) ? n.slice(2) : n;
      }
      const Fd = {
        "mode-prompt": {
          render: e => e.modePrompt
        },
        "custom-mode": {
          render: e => e.customModeSkillBlock
        },
        "project-root": {
          render: e => e.projectRootPrompt
        },
        plan: {
          render: e => {
            if (!e.currentPlan) return;
            const t = Dd(e.currentPlan);
            if (void 0 === t) return;
            return `10. Current plan mode progress:\n   The below plan was previously created in this session. If you are still in plan mode, continue to iterate on the plan with the user given the rest of your context on the current conversation. Otherwise, if there are remaining relevant todos, you should continue to implement them according to the plan.\n\n<file_contents path="${function (e) {
              const t = e.name || "plan",
                r = t.endsWith(".plan.md") ? t : `${t}.plan.md`;
              return e.composerId ? `cursor-plan://${e.composerId}/${r}` : `cursor-plan:///${r}`;
            }(e.currentPlan)}" isFullFile="true">\n${t}\n</file_contents>`;
          },
          overrides: {
            "xai-compaction": e => {
              if (!e.currentPlan) return;
              const t = Dd(e.currentPlan);
              return void 0 === t ? void 0 : `<current_plan>\n${t}\n</current_plan>`;
            }
          }
        },
        transcript: {
          render: (e, t) => !1 !== t.includeTranscript && e.agentTranscriptsFolder ? Nd(e.agentTranscriptsFolder, e.conversationId, !0) : void 0,
          overrides: {
            external: (e, t) => !1 !== t.includeTranscript && e.agentTranscriptsFolder ? Nd(e.agentTranscriptsFolder, e.conversationId, !1) : void 0
          }
        },
        "automation-trigger": {
          render: e => e.automationTriggerContext ? `NOTE: This is an automation run. The original trigger info that started this session:\n${e.automationTriggerContext}` : void 0,
          overrides: {
            external: e => e.automationTriggerContext ? `12. Automation trigger info (this is the original trigger that started this agent):\n\n${e.automationTriggerContext}` : void 0,
            "xai-compaction": e => e.automationTriggerContext
          }
        },
        todos: {
          render: e => e.todoContent ? `NOTE: There was an active todo list in the conversation. Here is the latest update before summarization:\n${Od(e.todoContent)}` : void 0,
          overrides: {
            "xai-compaction": e => e.todoContent ? Od(e.todoContent) : void 0
          }
        },
        "active-subscriptions": {
          render: e => e.activeSubscriptionsContext
        },
        skills: {
          render: e => e.skillBlocks.length > 0 ? e.skillBlocks.join(Rd) : void 0
        }
      };
      function Ld(e, t, r = {}) {
        const n = new Map();
        for (const o of function (e) {
          const {
            leading: t,
            trailing: r
          } = Md[e];
          return [...new Set([...t, ...r])];
        }(e)) {
          const s = Fd[o],
            i = (s.overrides?.[e] ?? s.render)(t, r);
          void 0 !== i && i.length > 0 && n.set(o, i);
        }
        return n;
      }
      function Ud(e, t) {
        const r = new Set(),
          n = [];
        for (const o of t) {
          if (r.has(o)) continue;
          r.add(o);
          const t = e.get(o);
          void 0 !== t && n.push(t);
        }
        return n;
      }
      function Bd(e, t) {
        return Ud(t, Md[e].trailing).map(e => `${Rd}${e}`).join("");
      }
      function $d(e, t) {
        return Ud(t, Md[e].leading).map(e => `${e}${Rd}`).join("");
      }
      class qd extends Error {
        constructor() {
          super("No assistant response received"), this.name = "NoSummaryResponseError", Object.setPrototypeOf(this, qd.prototype);
        }
      }
      class jd extends Error {
        constructor(e) {
          super(`Context summarization on ${e.summarizerModelId} failed (${e.errorKind}); the previous context was kept`, void 0 === e.cause ? void 0 : {
            cause: e.cause
          }), this.name = "SummaryPlaceholderRejectedError", Object.setPrototypeOf(this, new.target.prototype), this.errorKind = e.errorKind, this.summarizerModelId = e.summarizerModelId;
        }
      }
      const Jd = 3,
        zd = 5,
        Hd = 8,
        Wd = 10,
        Gd = 14,
        Yd = 16;
      function* Vd(e) {
        let t = e;
        const r = new Set();
        for (; null != t && !r.has(t) && (r.add(t), yield t, t instanceof Error);) t = t.cause;
      }
      function Kd(e, t) {
        for (const r of Vd(e)) if (r instanceof Error && r.name === t) return !0;
        return !1;
      }
      function Zd(e, t) {
        const r = t.toLowerCase();
        for (const t of Vd(e)) if (t instanceof Error && t.message.toLowerCase().includes(r)) return !0;
        return !1;
      }
      function Xd(e, t) {
        for (const r of Vd(e)) if ("object" == typeof r && null !== r && "code" in r && r.code === t) return !0;
        return !1;
      }
      const Qd = ["request contained too many images or documents", "too many images or documents error", "too many images and documents", "too much media"];
      function ep(e) {
        return Qd.some(t => Zd(e, t));
      }
      class tp extends Error {
        constructor(e, t) {
          super(e), this.name = "CannotTruncatePromptError", Object.setPrototypeOf(this, new.target.prototype), this.totalMessages = t.totalMessages, this.originalChars = t.originalChars, this.budgetChars = t.budgetChars;
        }
      }