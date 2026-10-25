var Yl = "AI_NoSuchProviderError",
        Vl = `vercel.ai.error.${Yl}`,
        Kl = Symbol.for(Vl);
      var Zl = ys.Ik({
          name: ys.Yj(),
          version: ys.Yj()
        }).passthrough(),
        Xl = ys.Ik({
          _meta: ys.lq(ys.Ik({}).passthrough())
        }).passthrough(),
        Ql = Xl,
        ec = ys.Ik({
          method: ys.Yj(),
          params: ys.lq(Xl)
        }),
        tc = ys.Ik({
          experimental: ys.lq(ys.Ik({}).passthrough()),
          logging: ys.lq(ys.Ik({}).passthrough()),
          prompts: ys.lq(ys.Ik({
            listChanged: ys.lq(ys.zM())
          }).passthrough()),
          resources: ys.lq(ys.Ik({
            subscribe: ys.lq(ys.zM()),
            listChanged: ys.lq(ys.zM())
          }).passthrough()),
          tools: ys.lq(ys.Ik({
            listChanged: ys.lq(ys.zM())
          }).passthrough())
        }).passthrough(),
        rc = (Ql.extend({
          protocolVersion: ys.Yj(),
          capabilities: tc,
          serverInfo: Zl,
          instructions: ys.lq(ys.Yj())
        }), Ql.extend({
          nextCursor: ys.lq(ys.Yj())
        })),
        nc = ys.Ik({
          name: ys.Yj(),
          description: ys.lq(ys.Yj()),
          inputSchema: ys.Ik({
            type: ys.eu("object"),
            properties: ys.lq(ys.Ik({}).passthrough())
          }).passthrough()
        }).passthrough(),
        oc = (rc.extend({
          tools: ys.YO(nc)
        }), ys.Ik({
          type: ys.eu("text"),
          text: ys.Yj()
        }).passthrough()),
        sc = ys.Ik({
          type: ys.eu("image"),
          data: ys.Yj().base64(),
          mimeType: ys.Yj()
        }).passthrough(),
        ic = ys.Ik({
          uri: ys.Yj(),
          mimeType: ys.lq(ys.Yj())
        }).passthrough(),
        ac = ic.extend({
          text: ys.Yj()
        }),
        lc = ic.extend({
          blob: ys.Yj().base64()
        }),
        cc = ys.Ik({
          type: ys.eu("resource"),
          resource: ys.KC([ac, lc])
        }).passthrough(),
        uc = (Ql.extend({
          content: ys.YO(ys.KC([oc, sc, cc])),
          isError: ys.zM().default(!1).optional()
        }).or(Ql.extend({
          toolResult: ys.L5()
        })), "2.0"),
        dc = ys.Ik({
          jsonrpc: ys.eu(uc),
          id: ys.KC([ys.Yj(), ys.ai().int()])
        }).merge(ec).strict(),
        pc = ys.Ik({
          jsonrpc: ys.eu(uc),
          id: ys.KC([ys.Yj(), ys.ai().int()]),
          result: Ql
        }).strict(),
        hc = ys.Ik({
          jsonrpc: ys.eu(uc),
          id: ys.KC([ys.Yj(), ys.ai().int()]),
          error: ys.Ik({
            code: ys.ai().int(),
            message: ys.Yj(),
            data: ys.lq(ys.L5())
          })
        }).strict(),
        mc = ys.Ik({
          jsonrpc: ys.eu(uc)
        }).merge(ys.Ik({
          method: ys.Yj(),
          params: ys.lq(Xl)
        })).strict();
      ys.KC([dc, mc, pc, hc]);
      function fc(e = {}) {
        const t = new TextEncoder();
        let r = "";
        return new TransformStream({
          async start() {
            e.onStart && (await e.onStart());
          },
          async transform(n, o) {
            o.enqueue(t.encode(n)), r += n, e.onToken && (await e.onToken(n)), e.onText && "string" == typeof n && (await e.onText(n));
          },
          async flush() {
            e.onCompletion && (await e.onCompletion(r)), e.onFinal && (await e.onFinal(r));
          }
        });
      }
      function gc(e, t) {
        return e.pipeThrough(new TransformStream({
          transform: async (e, t) => {
            var r;
            "string" != typeof e ? "event" in e ? "on_chat_model_stream" === e.event && bc(null == (r = e.data) ? void 0 : r.chunk, t) : bc(e, t) : t.enqueue(e);
          }
        })).pipeThrough(fc(t)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
          transform: async (e, t) => {
            t.enqueue(di("text", e));
          }
        }));
      }
      function yc(e, t) {
        return gc(e, t).pipeThrough(new TextEncoderStream());
      }
      function vc(e, t) {
        var r;
        const n = gc(e, null == t ? void 0 : t.callbacks).pipeThrough(new TextEncoderStream()),
          o = null == t ? void 0 : t.data,
          s = null == t ? void 0 : t.init,
          i = o ? Jl(o.stream, n) : n;
        return new Response(i, {
          status: null != (r = null == s ? void 0 : s.status) ? r : 200,
          statusText: null == s ? void 0 : s.statusText,
          headers: yi(null == s ? void 0 : s.headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      function wc(e, t) {
        t.dataStream.merge(gc(e, t.callbacks));
      }
      function bc(e, t) {
        if ("string" == typeof e.content) t.enqueue(e.content);else {
          const r = e.content;
          for (const e of r) "text" === e.type && t.enqueue(e.text);
        }
      }
      gi({}, {
        mergeIntoDataStream: () => wc,
        toDataStream: () => yc,
        toDataStreamResponse: () => vc
      });
      function _c(e, t) {
        const r = function () {
          let e = !0;
          return t => (e && (t = t.trimStart()) && (e = !1), t);
        }();
        return (n = e[Symbol.asyncIterator](), new ReadableStream({
          async pull(e) {
            try {
              const {
                value: t,
                done: r
              } = await n.next();
              r ? e.close() : e.enqueue(t);
            } catch (t) {
              e.error(t);
            }
          },
          cancel() {}
        })).pipeThrough(new TransformStream({
          async transform(e, t) {
            t.enqueue(r(e.delta));
          }
        })).pipeThrough(fc(t)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
          transform: async (e, t) => {
            t.enqueue(di("text", e));
          }
        }));
        var n;
      }
      function Sc(e, t) {
        return _c(e, t).pipeThrough(new TextEncoderStream());
      }
      function xc(e, t = {}) {
        var r;
        const {
            init: n,
            data: o,
            callbacks: s
          } = t,
          i = _c(e, s).pipeThrough(new TextEncoderStream()),
          a = o ? Jl(o.stream, i) : i;
        return new Response(a, {
          status: null != (r = null == n ? void 0 : n.status) ? r : 200,
          statusText: null == n ? void 0 : n.statusText,
          headers: yi(null == n ? void 0 : n.headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      function kc(e, t) {
        t.dataStream.merge(_c(e, t.callbacks));
      }
      gi({}, {
        mergeIntoDataStream: () => kc,
        toDataStream: () => Sc,
        toDataStreamResponse: () => xc
      });
      function Tc(e) {
        return !0 === e.providerOptions?.cursor?.isSummary;
      }
      function Ec(e, t, r) {
        return e.map((e, n) => n === t ? r : e);
      }
      function Cc(e, t, r) {
        const n = e.lastIndexOf(t);
        return -1 === n ? void 0 : `${e.slice(0, n)}${r}\n${e.slice(n)}`;
      }
      function Ic(e, t, r) {
        if (void 0 !== r) for (let n = e.length - 1; n >= 0; n--) {
          const o = e[n];
          if ("user" !== o.role || Tc(o)) return;
          const s = Ac(o.content, r, t);
          if (void 0 !== s) return Ec(e, n, {
            ...o,
            content: s
          });
        }
      }
      function Ac(e, t, r) {
        if ("string" == typeof e) return Cc(e, t, r);
        for (let n = e.length - 1; n >= 0; n--) {
          const o = e[n];
          if ("text" !== o.type) continue;
          const s = Cc(o.text, t, r);
          if (void 0 !== s) return Ec(e, n, {
            ...o,
            text: s
          });
        }
      }
      function Pc(e, t) {
        const r = {
            type: "text",
            text: t
          },
          n = e.at(-1);
        if ("user" !== n?.role || Tc(n)) return [...e, {
          role: "user",
          content: [r]
        }];
        const o = "string" == typeof n.content ? [{
          type: "text",
          text: n.content
        }, r] : [...n.content, r];
        return Ec(e, e.length - 1, {
          ...n,
          content: o
        });
      }
      const Mc = "next_user_message";
      function Rc(e) {
        return "system" === e.role && e.providerOptions?.cursor?.clearAt === Mc;
      }
      function Oc(e) {
        const t = e.providerOptions?.cursor?.fallbackInsertBefore;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      function Dc(e) {
        return "user" === e.role || "tool" === e.role;
      }
      function Nc(e) {
        if (!e.some(Rc)) return e;
        const t = e.findLastIndex(Dc),
          r = [],
          n = [];
        return e.forEach((e, o) => {
          "system" === e.role && Rc(e) ? o > t && e.content.length > 0 && n.push({
            text: e.content,
            insertBefore: Oc(e)
          }) : r.push(e);
        }), function (e, t) {
          if (0 === t.length) return e;
          let r = e;
          for (const {
            text: e,
            insertBefore: n
          } of t) r = Ic(r, e, n) ?? Pc(r, e);
          return r;
        }(r, n);
      }
      class Fc {
        constructor(e) {
          this.messages = [], e && (Array.isArray(e) ? this.messages = [...e] : this.messages = [e]);
        }
        appendMessages(e) {
          const t = Array.isArray(e) ? e : [e];
          return this.messages.push(...t), this;
        }
        getState() {
          return [...this.messages];
        }
        getMessages() {
          return [...this.messages];
        }
        clearMessages() {
          this.messages = [];
        }
      }
      class Lc {
        constructor(e) {
          this.builder = e;
        }
        appendMessages(e) {
          return this.builder.appendMessages(e), this;
        }
        getState() {
          return this.builder.getState();
        }
        getMessages() {
          return this.builder.getMessages();
        }
        clearMessages() {
          this.builder.clearMessages();
        }
        requestMessages({
          nativeStepScopedSystemMessages: e = !1
        } = {}) {
          return function (e, {
            native: t
          }) {
            return t ? e : Nc(e);
          }(this.builder.getMessages(), {
            native: e
          }).map(Uc);
        }
      }
      function Uc(e) {
        const t = "tool" === e.role ? e.providerOptions?.cursor : void 0;
        if (void 0 === t || !("highLevelToolCallResult" in t)) return e;
        const {
          highLevelToolCallResult: r,
          ...n
        } = t;
        return {
          ...e,
          providerOptions: {
            ...e.providerOptions,
            cursor: n
          }
        };
      }
      class Bc {
        constructor(e) {
          this.innerExecutor = e;
        }
        appendMessages(e) {
          return this.innerExecutor.appendMessages(e), this;
        }
        getState() {
          return this.innerExecutor.getState();
        }
        getMessages() {
          return this.innerExecutor.getMessages();
        }
        clearMessages() {
          this.innerExecutor.clearMessages();
        }
        stream(e, t, r, n) {
          return this.innerExecutor.stream(e, t, r, n);
        }
      }
      function $c(e, t = !1) {
        return {
          content: [{
            type: "text",
            text: e
          }],
          isError: t
        };
      }
      function qc(e, t) {
        return {
          ...e,
          systemReminders: [...(e.systemReminders ?? []), t]
        };
      }
      class jc extends Error {
        constructor(e = "Provider exceeded max output tokens") {
          super(e), this.name = "OutputTokensLimitExceededError";
        }
      }
      class Jc extends Error {
        constructor(e = "Input token limit exceeded") {
          super(e), this.name = "InputTokenLimitError";
        }
      }
      class zc extends Error {
        constructor(e = "Configured summarization threshold reached") {
          super(e), this.name = "ProactiveSummarizationThresholdError";
        }
      }
      const Hc = (0, yt.cF)(Symbol("compactionEpoch"), void 0),
        Wc = (0, yt.cF)(Symbol("summarizedMessageCount"), void 0),
        Gc = (0, yt.cF)(Symbol("currentUserMessageSimulatedFields"), void 0),
        Yc = (0, yt.cF)(Symbol("constrainedDecodingRetry"), !1);
      function Vc(e) {
        const t = {};
        for (const r of e ?? []) t[r.name] = r;
        return t;
      }
      function Kc(e) {
        return "number" == typeof e && Number.isFinite(e) ? e : 0;
      }
      function Zc(e) {
        return !!e.content && ("string" == typeof e.content ? e.content.trim().length > 0 : !!Array.isArray(e.content) && e.content.some(e => "text" !== e.type || e.text && e.text.trim().length > 0));
      }
      function Xc(e) {
        return Boolean(e.providerOptions?.anthropic?.cacheControl);
      }
      function Qc(e, t = 3) {
        const r = [];
        if (e.forEach((e, t) => {
          Xc(e) && r.push(t);
        }), r.length <= t) return e;
        const n = new Set(r.slice(-t));
        return e.map((e, t) => Xc(e) && !n.has(t) ? function (e) {
          if (!e.providerOptions?.anthropic?.cacheControl) return e;
          const {
              anthropic: t,
              ...r
            } = e.providerOptions,
            n = Object.fromEntries(Object.entries(t).filter(([e]) => "cacheControl" !== e));
          return {
            ...e,
            providerOptions: {
              ...r,
              ...(Object.keys(n).length > 0 ? {
                anthropic: n
              } : {})
            }
          };
        }(e) : e);
      }
      class eu extends Fc {
        constructor(e, t = 4) {
          super(e), this.maxCacheBlocks = t, this.messages.length > 0 && this.applyCacheControlToLast();
        }
        applyCacheControlToLast() {
          const e = this.messages.length - 1;
          this.messages[e] = function (e, t = {
            type: "ephemeral"
          }) {
            return {
              ...e,
              providerOptions: {
                ...e.providerOptions,
                anthropic: {
                  ...e.providerOptions?.anthropic,
                  cacheControl: t
                }
              }
            };
          }(this.messages[e]), this.messages = Qc(this.messages, this.maxCacheBlocks);
        }
        appendMessages(e) {
          const t = Array.isArray(e) ? e : [e];
          return 0 === t.length || (this.messages.push(...t), this.applyCacheControlToLast()), this;
        }
        getMessageCount() {
          return this.messages.length;
        }
        getCacheControlCount() {
          return this.messages.filter(Xc).length;
        }
      }
      class tu extends Lc {
        constructor(e, t, r, n, o = {}) {
          super(e), this.model = t, this.thinkingDetails = r, this.enableComputerUse = n, this.callOptions = o;
        }
        stream(e, t, r, n) {
          const o = void 0 !== this.thinkingDetails,
            s = this.enableComputerUse ? "computer-use-2025-01-24" : void 0,
            i = Wl({
              model: this.model,
              messages: this.requestMessages().filter(Zc),
              tools: Vc(r),
              toolChoice: n.toolChoice,
              providerOptions: {
                anthropic: {
                  ...(o ? {
                    thinking: {
                      type: "enabled",
                      budgetTokens: 12e3
                    }
                  } : {}),
                  ...(s ? {
                    experimental_betaFeatures: [s]
                  } : {})
                }
              },
              abortSignal: e.signal,
              maxRetries: this.callOptions.maxRetries
            }),
            a = Promise.all([i.usage, i.providerMetadata]).then(([e, t]) => {
              const r = t?.anthropic,
                n = Kc(r?.cacheReadInputTokens),
                o = Kc(r?.cacheCreationInputTokens);
              return {
                inputTokens: e.promptTokens + n + o,
                outputTokens: e.completionTokens,
                cacheReadTokens: n,
                cacheWriteTokens: o,
                maxTokens: 0
              };
            });
          return {
            fullStream: i.fullStream,
            response: i.response,
            providerMetadata: i.providerMetadata,
            usage: a.then(e => ({
              promptTokens: e.inputTokens,
              completionTokens: e.outputTokens,
              totalTokens: e.inputTokens + e.outputTokens
            })),
            extendedUsage: a,
            invocationId: Promise.resolve(t ?? crypto.randomUUID())
          };
        }
      }
      class ru {
        constructor(e, t, r = 4, n, o, s = {}) {
          this.model = e, this.middleware = t, this.maxCacheBlocks = r, this.thinkingDetails = n, this.enableComputerUse = o, this.callOptions = s;
        }
        getExecutor(e) {
          const t = new eu(void 0 !== e ? e : [], this.maxCacheBlocks),
            r = new tu(t, this.model, this.thinkingDetails, this.enableComputerUse, this.callOptions);
          return this.middleware ? this.middleware(r) : r;
        }
        getModelId() {
          return this.model.modelId;
        }
      }
      class nu {
        constructor(e, t, r = 4, n, o = {}) {
          this.model = e, this.thinkingDetails = t, this.maxCacheBlocks = r, this.enableComputerUse = n, this.callOptions = o;
        }
        getSession(e) {
          return new ru(this.model, e, this.maxCacheBlocks, this.thinkingDetails, this.enableComputerUse, this.callOptions);
        }
        getProviderName() {
          return "anthropic";
        }
        getModelId() {
          return this.model.modelId;
        }
        getThinkingDetails() {
          return this.thinkingDetails;
        }
      }
      const ou = (0, dt.h)("@anysphere/chat-inference/continuation-injector-middleware");
      class su extends Bc {
        stream(e, t, r, n) {
          const o = this.innerExecutor.getMessages();
          return function (e) {
            if (0 === e.length) return !1;
            const t = e[e.length - 1];
            return "assistant" === t.role && !("assistant" === (r = t).role && (r.content, 0 === r.content.length));
            var r;
          }(o) && (ou.info(e, "[continuation-injector] last message is assistant; injecting continuation prompt", {
            messageCount: o.length
          }), this.innerExecutor.appendMessages({
            role: "user",
            content: "Your previous response was interrupted. Continue from where you left off."
          })), this.innerExecutor.stream(e, t, r, n);
        }
      }
      const iu = () => e => new su(e);
      iu(), (0, dt.h)("@anysphere/chat-inference/effort-level-middleware");
      var au = r(65716);
      let lu;
      function cu() {
        if (void 0 === lu) {
          const e = async function () {
            const [{
              createJimp: e
            }, {
              default: t
            }, {
              default: n
            }, {
              default: o,
              msBmp: s
            }, {
              default: i
            }, {
              default: a
            }, {
              methods: l
            }] = await Promise.all([Promise.all([r.e(716), r.e(273)]).then(r.bind(r, 95273)), r.e(621).then(r.bind(r, 37621)), r.e(502).then(r.bind(r, 86502)), Promise.all([r.e(716), r.e(691)]).then(r.bind(r, 63691)), r.e(46).then(r.bind(r, 93046)), r.e(928).then(r.bind(r, 69928)), r.e(853).then(r.bind(r, 65853))]);
            return e({
              formats: [t, n, o, s, i, a],
              plugins: [l]
            });
          }().catch(t => {
            throw lu === e && (lu = void 0), t;
          });
          lu = e;
        }
        return lu;
      }
      const uu = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
        du = Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]),
        pu = e => 1 === e || e >= 208 && e <= 216,
        hu = e => 192 === e || 193 === e || 194 === e,
        mu = e => e >= 195 && e <= 207 && 196 !== e && 200 !== e && 204 !== e,
        fu = e => (e => {
          if (e.length < uu.length + 25 + du.length || !e.subarray(0, uu.length).equals(uu) || 13 !== e.readUInt32BE(8) || "IHDR" !== e.toString("ascii", 12, 16) || !e.subarray(e.length - du.length).equals(du)) return;
          const t = e.readUInt32BE(16),
            r = e.readUInt32BE(20);
          return t < 1 || r < 1 ? void 0 : {
            mimeType: "image/png",
            width: t,
            height: r
          };
        })(e) ?? (e => {
          if (e.length < 4 || 255 !== e[0] || 216 !== e[1] || 255 !== e[e.length - 2] || 217 !== e[e.length - 1]) return;
          let t = 2;
          for (; t + 4 <= e.length;) {
            if (255 !== e[t]) return;
            const r = e[t + 1];
            if (255 === r) {
              t += 1;
              continue;
            }
            if (pu(r)) {
              t += 2;
              continue;
            }
            if (218 === r || 217 === r || mu(r)) return;
            const n = e.readUInt16BE(t + 2);
            if (n < 2) return;
            if (hu(r)) {
              if (n < 8 || t + 9 > e.length) return;
              const r = e.readUInt16BE(t + 5),
                o = e.readUInt16BE(t + 7);
              if (o < 1 || r < 1) return;
              return {
                mimeType: "image/jpeg",
                width: o,
                height: r
              };
            }
            t += 2 + n;
          }
        })(e),
        gu = (e, t) => ({
          width: Math.max(e?.width ?? 0, t.width),
          height: Math.max(e?.height ?? 0, t.height)
        }),
        yu = (e, t) => {
          for (; t < e.length && 0 !== e[t];) t += 1 + e[t];
          return t + 1;
        },
        vu = e => {
          const t = e.toString("latin1", 0, 6);
          return e.subarray(0, uu.length).equals(uu) ? "png" : t.startsWith("ÿØÿ") ? "jpeg" : "GIF87a" === t || "GIF89a" === t ? "gif" : t.startsWith("BM") ? "bmp" : t.startsWith("II*\0") || t.startsWith("MM\0*") ? "tiff" : t.startsWith("ID3") ? "id3" : void 0;
        },
        wu = (e, t) => {
          switch (t) {
            case "png":
              return (e => {
                let t,
                  r = uu.length;
                for (; r + 16 <= e.length;) "IHDR" === e.toString("ascii", r + 4, r + 8) && (t = gu(t, {
                  width: e.readUInt32BE(r + 8),
                  height: e.readUInt32BE(r + 12)
                })), r += 12 + e.readUInt32BE(r);
                return t;
              })(e);
            case "gif":
              return (e => {
                if (e.length < 13) return;
                const t = {
                  width: e.readUInt16LE(6),
                  height: e.readUInt16LE(8)
                };
                let r = 13 + (128 & (n = e[10]) ? 3 << 1 + (7 & n) : 0);
                for (var n; r < e.length;) {
                  const n = r;
                  if (44 === e[n] && n + 10 <= e.length) return gu(t, {
                    width: e.readUInt16LE(n + 5),
                    height: e.readUInt16LE(n + 7)
                  });
                  if (33 === e[n] && 249 === e[n + 1]) r = n + 8;else if (33 === e[n] && 254 === e[n + 1]) r = yu(e, n + 2);else {
                    if (33 !== e[n] || 255 !== e[n + 1]) break;
                    r = 11 === e[n + 2] ? yu(e, n + 14) : n + 19;
                  }
                }
                return t;
              })(e);
            case "bmp":
              return (e => e.length < 26 ? void 0 : {
                width: e.readUInt32LE(18),
                height: Math.abs(e.readInt32LE(22))
              })(e);
          }
        };
      var bu = r(57075),
        _u = r(38522);
      const Su = {
          0: 1,
          2: 3,
          4: 2,
          6: 4
        },
        xu = e => {
          let t;
          const r = [];
          let n = 8;
          for (; n + 12 <= e.length;) {
            const o = e.readUInt32BE(n),
              s = e.toString("ascii", n + 4, n + 8),
              i = e.subarray(n + 8, n + 8 + o);
            if (i.length !== o) return;
            if ("IHDR" === s) {
              const e = Su[i[9]];
              if (void 0 !== t || 13 !== o || 8 !== i[8] || 0 !== i[12] || void 0 === e) return;
              t = {
                width: i.readUInt32BE(0),
                height: i.readUInt32BE(4),
                channels: e
              };
            } else if ("IDAT" === s) r.push(i);else {
              if ("tRNS" === s) return;
              if ("IEND" === s) break;
            }
            n += o + 12;
          }
          return void 0 === t || 0 === r.length ? void 0 : {
            ...t,
            idat: r
          };
        },
        ku = ({
          filter: e,
          row: t,
          previous: r,
          bytesPerPixel: n
        }) => {
          if (0 !== e) for (let o = 0; o < t.length; o++) {
            const s = o >= n ? t[o - n] : 0,
              i = r[o];
            switch (e) {
              case 1:
                t[o] += s;
                break;
              case 2:
                t[o] += i;
                break;
              case 3:
                t[o] += s + i >> 1;
                break;
              case 4:
                {
                  const e = o >= n ? r[o - n] : 0,
                    a = s + i - e,
                    l = Math.abs(a - s),
                    c = Math.abs(a - i),
                    u = Math.abs(a - e);
                  t[o] += l <= c && l <= u ? s : c <= u ? i : e;
                  break;
                }
              default:
                throw new Error(`unknown PNG filter type ${e}`);
            }
          }
        },
        Tu = ({
          row: e,
          channels: t,
          columnOf: r,
          sums: n,
          counts: o
        }) => {
          const s = t < 3;
          for (let i = 0, a = 0; i < r.length; i++, a += t) {
            const l = e[a],
              c = s ? l : e[a + 1],
              u = s ? l : e[a + 2],
              d = 2 === t ? e[a + 1] : 4 === t ? e[a + 3] : 255,
              p = 4 * r[i];
            n[p] += l * d, n[p + 1] += c * d, n[p + 2] += u * d, n[p + 3] += d, o[r[i]]++;
          }
        },
        Eu = ({
          out: e,
          outY: t,
          width: r,
          sums: n,
          counts: o
        }) => {
          for (let s = 0; s < r; s++) {
            const i = 4 * s,
              a = n[i + 3],
              l = 4 * (t * r + s);
            a > 0 && (e[l] = Math.round(n[i] / a), e[l + 1] = Math.round(n[i + 1] / a), e[l + 2] = Math.round(n[i + 2] / a), e[l + 3] = Math.round(a / o[s]));
          }
          n.fill(0), o.fill(0);
        },
        Cu = {
          0: 1,
          2: 3,
          3: 1,
          4: 2,
          6: 4
        },
        Iu = [1, 2, 4, 8, 16],
        Au = [[0, 0, 8, 8], [4, 0, 8, 8], [0, 4, 4, 8], [2, 0, 4, 4], [0, 2, 2, 4], [1, 0, 2, 2], [0, 1, 1, 2]],
        Pu = async e => {
          const t = Mu(e);
          if (void 0 === t) return;
          const r = Ru(t);
          let n = 0;
          const o = bu.Readable.from(t.idat).pipe((0, _u.createInflate)());
          for await (const e of o) if (n += e.length, n >= r) return void o.destroy();
          throw new Error(`PNG pixel data ends after ${n} of ${r} bytes`);
        },
        Mu = e => {
          let t;
          const r = [];
          let n = 8;
          for (; n + 12 <= e.length;) {
            const o = e.readUInt32BE(n),
              s = e.toString("ascii", n + 4, n + 8),
              i = e.subarray(n + 8, n + 8 + o);
            if ("IHDR" === s && void 0 === t && 13 === i.length) {
              const e = Cu[i[9]];
              if (void 0 === e || !Iu.includes(i[8]) || i[12] > 1) return;
              t = {
                width: i.readUInt32BE(0),
                height: i.readUInt32BE(4),
                bitsPerPixel: e * i[8],
                interlaced: 1 === i[12]
              };
            } else if ("IDAT" === s) r.push(i);else if ("IEND" === s) break;
            n += o + 12;
          }
          return void 0 === t || 0 === r.length ? void 0 : {
            ...t,
            idat: r
          };
        },
        Ru = ({
          width: e,
          height: t,
          bitsPerPixel: r,
          interlaced: n
        }) => {
          const o = (e, t) => e <= 0 || t <= 0 ? 0 : t * (1 + Math.ceil(e * r / 8));
          return n ? Au.reduce((r, [n, s, i, a]) => r + o(Math.ceil((e - n) / i), Math.ceil((t - s) / a)), 0) : o(e, t);
        };
      let Ou;
      const Du = () => void 0 !== Ou,
        Nu = () => {
          if (void 0 === Ou) throw new Error("webp codec not registered: registerWebpCodec() must be called by a Node server before decoding/encoding webp");
          return Ou;
        },
        Fu = e => e.length >= 12 && "RIFF" === e.toString("ascii", 0, 4) && "WEBP" === e.toString("ascii", 8, 12),
        Lu = e => {
          if (!Fu(e) || e.length < 16) return;
          const t = e.toString("ascii", 12, 16);
          if ("VP8 " === t) {
            if (e.length < 30 || 157 !== e[23] || 1 !== e[24] || 42 !== e[25]) return;
            return {
              width: 16383 & (e[26] | e[27] << 8),
              height: 16383 & (e[28] | e[29] << 8)
            };
          }
          if ("VP8L" === t) {
            if (e.length < 25 || 47 !== e[20]) return;
            const t = (e[21] | e[22] << 8 | e[23] << 16 | e[24] << 24) >>> 0;
            return {
              width: 1 + (16383 & t),
              height: 1 + (t >> 14 & 16383)
            };
          }
          if ("VP8X" === t) {
            if (e.length < 30) return;
            return {
              width: 1 + (e[24] | e[25] << 8 | e[26] << 16),
              height: 1 + (e[27] | e[28] << 8 | e[29] << 16)
            };
          }
        },
        Uu = e => Nu().decode(e),
        Bu = e => Nu().encode(e),
        $u = [{
          width: 1280,
          height: 800
        }, {
          width: 1456,
          height: 840
        }],
        qu = 1048576,
        ju = e => new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
      const Ju = (e, t, r = 1024) => function (e, t, r = 1024) {
          if (e < 1 || t < 1) return {
            width: e,
            height: t,
            needsResize: !1
          };
          const n = Math.max(e, t);
          if (n <= r) return {
            width: e,
            height: t,
            needsResize: !1
          };
          const o = Math.min(e, t);
          if (o < 8) return {
            width: e,
            height: t,
            needsResize: !1
          };
          let s = r / n,
            i = Math.max(1, Math.round(e * s)),
            a = Math.max(1, Math.round(t * s));
          return (i < 8 || a < 8) && (s = 8 / o, i = Math.max(8, Math.round(e * s)), a = Math.max(8, Math.round(t * s))), {
            width: i,
            height: a,
            needsResize: i !== e || a !== t
          };
        }(e, t, r),
        zu = (e, t, r) => {
          e.resize({
            w: t,
            h: r
          });
        },
        Hu = 178956970,
        Wu = 1e6,
        Gu = e => {
          if (void 0 === e) throw new Error("image dimensions could not be read before decoding");
          const {
            width: t,
            height: r
          } = e;
          if (!(t * r <= Hu)) throw new Error(`image dimensions ${t}x${r} exceed the 178956970 pixel decode limit`);
          if (!(Math.max(t, r) <= Wu)) throw new Error(`image dimensions ${t}x${r} exceed the 1000000 pixel side limit`);
        },
        Yu = (e, t) => {
          switch (t) {
            case "tiff":
              throw new Error("TIFF images are not supported; convert the image to PNG or JPEG");
            case "id3":
              throw new Error("images that start with an ID3 tag are not supported");
            case "jpeg":
              return;
            default:
              Gu(wu(e, t));
          }
        };
      let Vu;