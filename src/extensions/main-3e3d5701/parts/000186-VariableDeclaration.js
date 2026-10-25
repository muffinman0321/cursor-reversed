var pa = "AI_NoSuchProviderError",
        ma = `vercel.ai.error.${pa}`,
        ha = Symbol.for(ma);
      var fa = ys.Ik({
          name: ys.Yj(),
          version: ys.Yj()
        }).passthrough(),
        ga = ys.Ik({
          _meta: ys.lq(ys.Ik({}).passthrough())
        }).passthrough(),
        ya = ga,
        wa = ys.Ik({
          method: ys.Yj(),
          params: ys.lq(ga)
        }),
        va = ys.Ik({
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
        _a = (ya.extend({
          protocolVersion: ys.Yj(),
          capabilities: va,
          serverInfo: fa,
          instructions: ys.lq(ys.Yj())
        }), ya.extend({
          nextCursor: ys.lq(ys.Yj())
        })),
        ba = ys.Ik({
          name: ys.Yj(),
          description: ys.lq(ys.Yj()),
          inputSchema: ys.Ik({
            type: ys.eu("object"),
            properties: ys.lq(ys.Ik({}).passthrough())
          }).passthrough()
        }).passthrough(),
        Sa = (_a.extend({
          tools: ys.YO(ba)
        }), ys.Ik({
          type: ys.eu("text"),
          text: ys.Yj()
        }).passthrough()),
        ka = ys.Ik({
          type: ys.eu("image"),
          data: ys.Yj().base64(),
          mimeType: ys.Yj()
        }).passthrough(),
        xa = ys.Ik({
          uri: ys.Yj(),
          mimeType: ys.lq(ys.Yj())
        }).passthrough(),
        Ea = xa.extend({
          text: ys.Yj()
        }),
        Ia = xa.extend({
          blob: ys.Yj().base64()
        }),
        Ta = ys.Ik({
          type: ys.eu("resource"),
          resource: ys.KC([Ea, Ia])
        }).passthrough(),
        Ca = (ya.extend({
          content: ys.YO(ys.KC([Sa, ka, Ta])),
          isError: ys.zM().default(!1).optional()
        }).or(ya.extend({
          toolResult: ys.L5()
        })), "2.0"),
        Pa = ys.Ik({
          jsonrpc: ys.eu(Ca),
          id: ys.KC([ys.Yj(), ys.ai().int()])
        }).merge(wa).strict(),
        Aa = ys.Ik({
          jsonrpc: ys.eu(Ca),
          id: ys.KC([ys.Yj(), ys.ai().int()]),
          result: ya
        }).strict(),
        Ra = ys.Ik({
          jsonrpc: ys.eu(Ca),
          id: ys.KC([ys.Yj(), ys.ai().int()]),
          error: ys.Ik({
            code: ys.ai().int(),
            message: ys.Yj(),
            data: ys.lq(ys.L5())
          })
        }).strict(),
        Ma = ys.Ik({
          jsonrpc: ys.eu(Ca)
        }).merge(ys.Ik({
          method: ys.Yj(),
          params: ys.lq(ga)
        })).strict();
      ys.KC([Pa, Ma, Aa, Ra]);
      function Ja(e = {}) {
        const t = new TextEncoder();
        let r = "";
        return new TransformStream({
          async start() {
            e.onStart && (await e.onStart());
          },
          async transform(n, s) {
            s.enqueue(t.encode(n)), r += n, e.onToken && (await e.onToken(n)), e.onText && "string" == typeof n && (await e.onText(n));
          },
          async flush() {
            e.onCompletion && (await e.onCompletion(r)), e.onFinal && (await e.onFinal(r));
          }
        });
      }
      function Oa(e, t) {
        return e.pipeThrough(new TransformStream({
          transform: async (e, t) => {
            var r;
            "string" != typeof e ? "event" in e ? "on_chat_model_stream" === e.event && Na(null == (r = e.data) ? void 0 : r.chunk, t) : Na(e, t) : t.enqueue(e);
          }
        })).pipeThrough(Ja(t)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
          transform: async (e, t) => {
            t.enqueue(Cs("text", e));
          }
        }));
      }
      function Ba(e, t) {
        return Oa(e, t).pipeThrough(new TextEncoderStream());
      }
      function Da(e, t) {
        var r;
        const n = Oa(e, null == t ? void 0 : t.callbacks).pipeThrough(new TextEncoderStream()),
          s = null == t ? void 0 : t.data,
          o = null == t ? void 0 : t.init,
          i = s ? aa(s.stream, n) : n;
        return new Response(i, {
          status: null != (r = null == o ? void 0 : o.status) ? r : 200,
          statusText: null == o ? void 0 : o.statusText,
          headers: Os(null == o ? void 0 : o.headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      function qa(e, t) {
        t.dataStream.merge(Oa(e, t.callbacks));
      }
      function Na(e, t) {
        if ("string" == typeof e.content) t.enqueue(e.content);else {
          const r = e.content;
          for (const e of r) "text" === e.type && t.enqueue(e.text);
        }
      }
      Js({}, {
        mergeIntoDataStream: () => qa,
        toDataStream: () => Ba,
        toDataStreamResponse: () => Da
      });
      function Fa(e, t) {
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
        })).pipeThrough(Ja(t)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
          transform: async (e, t) => {
            t.enqueue(Cs("text", e));
          }
        }));
        var n;
      }
      function Ua(e, t) {
        return Fa(e, t).pipeThrough(new TextEncoderStream());
      }
      function La(e, t = {}) {
        var r;
        const {
            init: n,
            data: s,
            callbacks: o
          } = t,
          i = Fa(e, o).pipeThrough(new TextEncoderStream()),
          a = s ? aa(s.stream, i) : i;
        return new Response(a, {
          status: null != (r = null == n ? void 0 : n.status) ? r : 200,
          statusText: null == n ? void 0 : n.statusText,
          headers: Os(null == n ? void 0 : n.headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      function $a(e, t) {
        t.dataStream.merge(Fa(e, t.callbacks));
      }
      Js({}, {
        mergeIntoDataStream: () => $a,
        toDataStream: () => Ua,
        toDataStreamResponse: () => La
      });
      function ja(e) {
        return !0 === e.providerOptions?.cursor?.isSummary;
      }
      function Ga(e, t, r) {
        return e.map((e, n) => n === t ? r : e);
      }
      function za(e, t, r) {
        const n = e.lastIndexOf(t);
        return -1 === n ? void 0 : `${e.slice(0, n)}${r}\n${e.slice(n)}`;
      }
      function Wa(e, t, r) {
        if (void 0 !== r) for (let n = e.length - 1; n >= 0; n--) {
          const s = e[n];
          if ("user" !== s.role || ja(s)) return;
          const o = Ha(s.content, r, t);
          if (void 0 !== o) return Ga(e, n, {
            ...s,
            content: o
          });
        }
      }
      function Ha(e, t, r) {
        if ("string" == typeof e) return za(e, t, r);
        for (let n = e.length - 1; n >= 0; n--) {
          const s = e[n];
          if ("text" !== s.type) continue;
          const o = za(s.text, t, r);
          if (void 0 !== o) return Ga(e, n, {
            ...s,
            text: o
          });
        }
      }
      function Ka(e, t) {
        const r = {
            type: "text",
            text: t
          },
          n = e.at(-1);
        if ("user" !== n?.role || ja(n)) return [...e, {
          role: "user",
          content: [r]
        }];
        const s = "string" == typeof n.content ? [{
          type: "text",
          text: n.content
        }, r] : [...n.content, r];
        return Ga(e, e.length - 1, {
          ...n,
          content: s
        });
      }
      const Va = "next_user_message";
      function Ya(e) {
        return "system" === e.role && e.providerOptions?.cursor?.clearAt === Va;
      }
      function Qa(e) {
        const t = e.providerOptions?.cursor?.fallbackInsertBefore;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      function Xa(e) {
        return "user" === e.role || "tool" === e.role;
      }
      function Za(e) {
        if (!e.some(Ya)) return e;
        const t = e.findLastIndex(Xa),
          r = [],
          n = [];
        return e.forEach((e, s) => {
          "system" === e.role && Ya(e) ? s > t && e.content.length > 0 && n.push({
            text: e.content,
            insertBefore: Qa(e)
          }) : r.push(e);
        }), function (e, t) {
          if (0 === t.length) return e;
          let r = e;
          for (const {
            text: e,
            insertBefore: n
          } of t) r = Wa(r, e, n) ?? Ka(r, e);
          return r;
        }(r, n);
      }
      class ec {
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
      class tc {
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
            return t ? e : Za(e);
          }(this.builder.getMessages(), {
            native: e
          }).map(rc);
        }
      }
      function rc(e) {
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
      class nc {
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
      function sc(e, t = !1) {
        return {
          content: [{
            type: "text",
            text: e
          }],
          isError: t
        };
      }
      function oc(e, t) {
        return {
          ...e,
          systemReminders: [...(e.systemReminders ?? []), t]
        };
      }
      class ic extends Error {
        constructor(e = "Provider exceeded max output tokens") {
          super(e), this.name = "OutputTokensLimitExceededError";
        }
      }
      class ac extends Error {
        constructor(e = "Input token limit exceeded") {
          super(e), this.name = "InputTokenLimitError";
        }
      }
      class cc extends Error {
        constructor(e = "Configured summarization threshold reached") {
          super(e), this.name = "ProactiveSummarizationThresholdError";
        }
      }
      const lc = (0, we.cF)(Symbol("compactionEpoch"), void 0),
        uc = (0, we.cF)(Symbol("summarizedMessageCount"), void 0),
        dc = (0, we.cF)(Symbol("currentUserMessageSimulatedFields"), void 0),
        pc = (0, we.cF)(Symbol("constrainedDecodingRetry"), !1);
      function mc(e) {
        const t = {};
        for (const r of e ?? []) t[r.name] = r;
        return t;
      }
      function hc(e) {
        return "number" == typeof e && Number.isFinite(e) ? e : 0;
      }
      function fc(e) {
        return !!e.content && ("string" == typeof e.content ? e.content.trim().length > 0 : !!Array.isArray(e.content) && e.content.some(e => "text" !== e.type || e.text && e.text.trim().length > 0));
      }
      function gc(e) {
        return Boolean(e.providerOptions?.anthropic?.cacheControl);
      }
      function yc(e, t = 3) {
        const r = [];
        if (e.forEach((e, t) => {
          gc(e) && r.push(t);
        }), r.length <= t) return e;
        const n = new Set(r.slice(-t));
        return e.map((e, t) => gc(e) && !n.has(t) ? function (e) {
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
      class wc extends ec {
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
          }(this.messages[e]), this.messages = yc(this.messages, this.maxCacheBlocks);
        }
        appendMessages(e) {
          const t = Array.isArray(e) ? e : [e];
          return 0 === t.length || (this.messages.push(...t), this.applyCacheControlToLast()), this;
        }
        getMessageCount() {
          return this.messages.length;
        }
        getCacheControlCount() {
          return this.messages.filter(gc).length;
        }
      }
      class vc extends tc {
        constructor(e, t, r, n, s = {}) {
          super(e), this.model = t, this.thinkingDetails = r, this.enableComputerUse = n, this.callOptions = s;
        }
        stream(e, t, r, n) {
          const s = void 0 !== this.thinkingDetails,
            o = this.enableComputerUse ? "computer-use-2025-01-24" : void 0,
            i = ua({
              model: this.model,
              messages: this.requestMessages().filter(fc),
              tools: mc(r),
              toolChoice: n.toolChoice,
              providerOptions: {
                anthropic: {
                  ...(s ? {
                    thinking: {
                      type: "enabled",
                      budgetTokens: 12e3
                    }
                  } : {}),
                  ...(o ? {
                    experimental_betaFeatures: [o]
                  } : {})
                }
              },
              abortSignal: e.signal,
              maxRetries: this.callOptions.maxRetries
            }),
            a = Promise.all([i.usage, i.providerMetadata]).then(([e, t]) => {
              const r = t?.anthropic,
                n = hc(r?.cacheReadInputTokens),
                s = hc(r?.cacheCreationInputTokens);
              return {
                inputTokens: e.promptTokens + n + s,
                outputTokens: e.completionTokens,
                cacheReadTokens: n,
                cacheWriteTokens: s,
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
      class _c {
        constructor(e, t, r = 4, n, s, o = {}) {
          this.model = e, this.middleware = t, this.maxCacheBlocks = r, this.thinkingDetails = n, this.enableComputerUse = s, this.callOptions = o;
        }
        getExecutor(e) {
          const t = new wc(void 0 !== e ? e : [], this.maxCacheBlocks),
            r = new vc(t, this.model, this.thinkingDetails, this.enableComputerUse, this.callOptions);
          return this.middleware ? this.middleware(r) : r;
        }
        getModelId() {
          return this.model.modelId;
        }
      }
      class bc {
        constructor(e, t, r = 4, n, s = {}) {
          this.model = e, this.thinkingDetails = t, this.maxCacheBlocks = r, this.enableComputerUse = n, this.callOptions = s;
        }
        getSession(e) {
          return new _c(this.model, e, this.maxCacheBlocks, this.thinkingDetails, this.enableComputerUse, this.callOptions);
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
      const Sc = (0, pe.h)("@anysphere/chat-inference/continuation-injector-middleware");
      class kc extends nc {
        stream(e, t, r, n) {
          const s = this.innerExecutor.getMessages();
          return function (e) {
            if (0 === e.length) return !1;
            const t = e[e.length - 1];
            return "assistant" === t.role && !("assistant" === (r = t).role && (r.content, 0 === r.content.length));
            var r;
          }(s) && (Sc.info(e, "[continuation-injector] last message is assistant; injecting continuation prompt", {
            messageCount: s.length
          }), this.innerExecutor.appendMessages({
            role: "user",
            content: "Your previous response was interrupted. Continue from where you left off."
          })), this.innerExecutor.stream(e, t, r, n);
        }
      }
      const xc = () => e => new kc(e);
      xc(), (0, pe.h)("@anysphere/chat-inference/effort-level-middleware");
      var Ec = r(65716),
        Ic = r(48570);
      const Tc = (0, pe.h)("@anysphere/chat-inference/image-resizing-middleware");
      function Cc(e) {
        const t = new URL(e);
        if ("data:" !== t.protocol) throw new Error("Expected an image data URL");
        const r = t.pathname.indexOf(",");
        if (-1 === r) throw new Error("Image data URL is missing its data separator");
        const n = t.pathname.slice(0, r),
          [s, ...o] = n.split(";"),
          i = s.toLowerCase();
        if (!i.startsWith("image/") || !o.some(e => "base64" === e.toLowerCase())) throw new Error("Image data URL must contain base64-encoded image data");
        const a = t.pathname.slice(r + 1),
          c = Buffer.from(a, "base64");
        if (0 === c.length) throw new Error("Image data URL contains no image data");
        return {
          data: c,
          mimeType: i
        };
      }
      const Pc = e => ({
        ...e,
        convertUnsupportedModelFormatsToPng: !0
      });
      async function Ac(e) {
        const t = await crypto.subtle.digest("SHA-256", new Uint8Array(e));
        return Buffer.from(t).toString("hex");
      }
      async function Rc(e, t) {
        const r = e.providerOptions?.cursor;
        return "string" == typeof r?.imageContentSha256 || "string" == typeof r?.imageDescription && r.imageDescription.length > 0 ? e : {
          ...e,
          providerOptions: {
            ...e.providerOptions,
            cursor: {
              ...r,
              imageContentSha256: await Ac(t)
            }
          }
        };
      }
      const Mc = ({
        checkedImageParts: e,
        part: t,
        payload: r
      }) => e.has(t) && e.get(t) === r;
      async function Jc({
        ctx: e,
        messages: t,
        resizeOptions: r,
        checkedImageParts: n
      }) {
        return t.some(e => function (e, t) {
          if ("user" === e.role && Array.isArray(e.content)) return e.content.some(e => "image" === e.type && !Mc({
            checkedImageParts: t,
            part: e,
            payload: e.image
          }));
          if ("tool" === e.role && Array.isArray(e.content)) return e.content.some(e => "tool-result" === e.type && Array.isArray(e.experimental_content) && e.experimental_content.some(e => "image" === e.type && !Mc({
            checkedImageParts: t,
            part: e,
            payload: e.data
          })));
          return !1;
        }(e, n)) ? (0, Ec.PH)(t, t => async function ({
          ctx: e,
          message: t,
          resizeOptions: r,
          checkedImageParts: n
        }) {
          if ("user" === t.role) {
            if ("string" == typeof t.content || !Array.isArray(t.content)) return t;
            let s = !1;
            const o = [];
            for (const i of t.content) if ("image" === i.type) {
              if (Mc({
                checkedImageParts: n,
                part: i,
                payload: i.image
              })) {
                o.push(i);
                continue;
              }
              let t,
                a,
                c = i.mimeType,
                l = "string" == typeof i.image ? Buffer.byteLength(i.image) : i.image instanceof Uint8Array ? i.image.length : 0;
              try {
                if (i.image instanceof Uint8Array) t = Buffer.from(i.image), l = i.image.length, a = "bytes";else {
                  if ("string" != typeof i.image || "data:image/" !== i.image.slice(0, 11).toLowerCase()) {
                    o.push(i);
                    continue;
                  }
                  {
                    const e = Cc(i.image);
                    t = e.data, c = e.mimeType, l = e.data.length, a = "data-url";
                  }
                }
                const u = !0 === r?.stampUserImageContentSha256 ? await Rc(i, t) : i,
                  d = await (0, Ic.O5)(t, Pc(r));
                if (d.data.length !== t.length || d.mimeType !== c) {
                  s = !0, Tc.info(e, "Resized image in user message", {
                    originalSize: l,
                    newSize: d.data.length,
                    newMimeType: d.mimeType
                  });
                  const t = {
                    ...u,
                    image: "data-url" === a ? `data:${d.mimeType};base64,${Buffer.from(d.data).toString("base64")}` : d.data,
                    mimeType: d.mimeType
                  };
                  n.set(t, t.image), o.push(t);
                } else u !== i && (s = !0), n.set(u, u.image), o.push(u);
              } catch (t) {
                s = !0, Tc.error(e, "Failed to resize image, dropping it", t, {
                  originalSize: l
                }), o.push({
                  type: "text",
                  text: `[image omitted: failed to process ${l} bytes (${i.mimeType ?? "unknown"})]`
                });
              }
            } else o.push(i);
            return s ? {
              ...t,
              content: o
            } : t;
          }
          if ("tool" === t.role) {
            if (!Array.isArray(t.content)) return t;
            let s = !1;
            const o = [...t.content];
            for (let i = 0; i < t.content.length; i++) {
              const a = t.content[i];
              if ("tool-result" === a.type) {
                const t = a.experimental_content;
                if (!Array.isArray(t)) continue;
                let c = !1;
                const l = [...t];
                for (let o = 0; o < t.length; o++) {
                  const u = t[o];
                  if ("image" === u.type) {
                    if (Mc({
                      checkedImageParts: n,
                      part: u,
                      payload: u.data
                    })) continue;
                    let t;
                    if ("string" != typeof u.data) continue;
                    try {
                      t = Buffer.from(u.data, "base64");
                    } catch (t) {
                      Tc.error(e, "Failed to decode base64 image in tool result", t, {
                        partIndex: i,
                        expContentIndex: o
                      });
                      continue;
                    }
                    try {
                      const d = r?.toolResultWebpOverrides?.[a.toolName],
                        p = await (0, Ic.O5)(t, Pc(void 0 === d ? r : {
                          ...r,
                          ...d
                        }));
                      if (p.data.length !== t.length || p.mimeType !== u.mimeType) {
                        c = !0, s = !0, Tc.info(e, "Resized image in tool result", {
                          partIndex: i,
                          expContentIndex: o,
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
                        n.set(a, a.data), l[o] = a;
                      } else n.set(u, u.data);
                    } catch (r) {
                      c = !0, s = !0, Tc.error(e, "Failed to resize image in tool result, dropping it", r, {
                        partIndex: i,
                        expContentIndex: o,
                        originalSize: t.length
                      }), l[o] = {
                        type: "text",
                        text: `[image omitted: failed to process ${t.length} bytes (${u.mimeType ?? "unknown"})]`
                      };
                    }
                  }
                }
                c && (o[i] = {
                  ...a,
                  experimental_content: l
                });
              }
            }
            if (s) return {
              ...t,
              content: o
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
      class Oc extends nc {
        constructor({
          innerExecutor: e,
          resizeOptions: t,
          checkedImageParts: r
        }) {
          super(e), this.resizeOptions = t, this.checkedImageParts = r;
        }
        stream(e, t, r, n) {
          const s = this.innerExecutor.getMessages(),
            o = (async () => {
              const o = await Jc({
                ctx: e,
                messages: s,
                resizeOptions: this.resizeOptions,
                checkedImageParts: this.checkedImageParts
              });
              return this.innerExecutor.clearMessages(), this.innerExecutor.appendMessages(o), this.innerExecutor.stream(e, t, r, n);
            })(),
            i = e => {
              const t = o.then(e);
              return t.catch(() => {}), t;
            };
          return {
            fullStream: async function* () {
              const e = await o;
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
      function Bc(e) {
        const t = new WeakMap();
        return r => new Oc({
          innerExecutor: r,
          resizeOptions: e,
          checkedImageParts: t
        });
      }
      Bc(), Bc({
        stampUserImageContentSha256: !0
      });
      (0, te.v5)("agent.ttft.middlewareChainMs", {
        description: "Total synchronous time inside the middleware chain from tracing middleware entry to inner stream() returning (may exclude async preprocessing done by middleware wrappers)"
      }), (0, te.v5)("chat_inference.ttft_ms", {
        description: "Time to first token in milliseconds",
        labelNames: ["outcome"]
      }), (0, te.v5)("chat_inference.ttf_toolcall_ms", {
        description: "Time to first tool call in milliseconds",
        labelNames: ["outcome"]
      }), (0, te.v5)("chat_inference.e2e_latency_ms", {
        description: "End-to-end latency in milliseconds",
        labelNames: ["outcome"]
      }), (0, te.v5)("chat_inference.input_messages", {
        description: "Distribution of input message counts per request",
        labelNames: ["message_type"]
      }), (0, te.v5)("chat_inference.input_characters", {
        description: "Distribution of input character counts per request",
        labelNames: ["message_type"]
      }), (0, te.Pu)("chat_inference.request_outcome", {
        description: "Count of request outcomes",
        labelNames: ["outcome"]
      });
      const Dc = (0, pe.h)("@anysphere/chat-inference/trailing-empty-assistant-removal-middleware");
      class qc extends nc {
        stream(e, t, r, n) {
          const s = this.innerExecutor.getMessages(),
            {
              cleanedMessages: o,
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
            }(s);
          return i > 0 && (Dc.info(e, "[trailing-empty-assistant-removal] removing empty assistant message(s) before stream", {
            messageCount: s.length,
            removedMessageCount: i
          }), this.innerExecutor.clearMessages(), o.length > 0 && this.innerExecutor.appendMessages(o)), this.innerExecutor.stream(e, t, r, n);
        }
      }
      const Nc = () => e => new qc(e);
      Nc();
      class Fc extends ec {}
      class Uc extends tc {
        constructor(e, t, r, n, s = {}) {
          super(e), this.model = t, this.thinkingDetails = r, this.providerOptions = n, this.callOptions = s;
        }
        stream(e, t, r, n) {
          const s = ua({
            model: this.model,
            messages: this.requestMessages(),
            tools: mc(r),
            toolChoice: n.toolChoice,
            temperature: 1,
            providerOptions: this.providerOptions,
            abortSignal: e.signal,
            maxRetries: this.callOptions.maxRetries
          });
          return {
            fullStream: s.fullStream,
            response: s.response,
            providerMetadata: s.providerMetadata,
            usage: s.usage,
            extendedUsage: (async () => {
              const e = await s.usage;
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
      class Lc {
        constructor(e, t, r, n, s = {}) {
          this.model = e, this.middleware = t, this.thinkingDetails = r, this.providerOptions = n, this.callOptions = s;
        }
        getExecutor(e) {
          const t = new Fc(e),
            r = new Uc(t, this.model, this.thinkingDetails, this.providerOptions, this.callOptions);
          return this.middleware ? this.middleware(r) : r;
        }
        getModelId() {
          return this.model.modelId;
        }
      }
      class $c {
        constructor(e, t, r, n = {}) {
          this.model = e, this.thinkingDetails = t, this.providerOptions = r, this.callOptions = n;
        }
        getSession(e) {
          return new Lc(this.model, e, this.thinkingDetails, this.providerOptions, this.callOptions);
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
      function jc(e) {
        if (void 0 !== e) return e.length <= 64 ? e : e.slice(0, 64);
      }
      function Gc(e) {
        return jc(e) ?? "";
      }
      function zc(e) {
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
      function Wc(e, t) {
        return t.every(t => e.includes(t));
      }
      function Hc(e) {
        return function (e) {
          return Wc(e, ["input tokens exceed the configured limit", "your messages resulted in", "tokens"]);
        }(e) || function (e) {
          return e.includes("input token count") && e.includes("exceeds the maximum number of tokens allowed");
        }(e) || function (e) {
          return Wc(e, ["input token count", "exceeds", "maximum context length"]);
        }(e) || function (e) {
          return Wc(e, ["maximum prompt length", "request contains", "tokens"]);
        }(e) || function (e) {
          return e.includes("prompt is too long");
        }(e) || function (e) {
          return Wc(e, ["input", "token", "longer than", "context length"]);
        }(e) || function (e) {
          return Wc(e, ["input token count", "plus", "requested output count", "exceeds", "maximum context length"]);
        }(e) || function (e) {
          return Wc(e, ["input exceeds", "context window"]);
        }(e) || function (e) {
          return e.includes("input is too long for requested model");
        }(e) || function (e) {
          return Wc(e, ["input length", "exceeds the maximum allowed input length"]);
        }(e) || function (e) {
          return Wc(e, ["request size cannot exceed", "bytes", "please shorten the request"]);
        }(e) || function (e) {
          return Wc(e, ["input length", "max_tokens", "exceed context limit"]);
        }(e) || function (e) {
          return e.includes("input is too long");
        }(e) || function (e) {
          return e.includes("request size exceeds model context window");
        }(e) || function (e) {
          return Wc(e, ["message size", "bytes", "exceeds", "mb limit"]);
        }(e) || function (e) {
          return e.includes("context_length_exceeded");
        }(e) || function (e) {
          return e.includes("payload too large");
        }(e) || function (e) {
          return /max tokens of \d+ exceeded/.test(e);
        }(e);
      }
      function Kc(e) {
        return Hc(e.toLowerCase());
      }
      var Vc = r(5289),
        Yc = r(71831);