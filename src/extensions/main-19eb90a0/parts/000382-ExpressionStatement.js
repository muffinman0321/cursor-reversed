n.bD;
      n.bD;
      var jt,
        Gt = "AI_NoSuchProviderError",
        zt = `vercel.ai.error.${Gt}`,
        Ht = Symbol.for(zt);
      n.eM;
      jt = Ht;
      var Wt = i.Ik({
          name: i.Yj(),
          version: i.Yj()
        }).passthrough(),
        Kt = i.Ik({
          _meta: i.lq(i.Ik({}).passthrough())
        }).passthrough(),
        Vt = Kt,
        Yt = i.Ik({
          method: i.Yj(),
          params: i.lq(Kt)
        }),
        Zt = i.Ik({
          experimental: i.lq(i.Ik({}).passthrough()),
          logging: i.lq(i.Ik({}).passthrough()),
          prompts: i.lq(i.Ik({
            listChanged: i.lq(i.zM())
          }).passthrough()),
          resources: i.lq(i.Ik({
            subscribe: i.lq(i.zM()),
            listChanged: i.lq(i.zM())
          }).passthrough()),
          tools: i.lq(i.Ik({
            listChanged: i.lq(i.zM())
          }).passthrough())
        }).passthrough(),
        Qt = (Vt.extend({
          protocolVersion: i.Yj(),
          capabilities: Zt,
          serverInfo: Wt,
          instructions: i.lq(i.Yj())
        }), Vt.extend({
          nextCursor: i.lq(i.Yj())
        })),
        Xt = i.Ik({
          name: i.Yj(),
          description: i.lq(i.Yj()),
          inputSchema: i.Ik({
            type: i.eu("object"),
            properties: i.lq(i.Ik({}).passthrough())
          }).passthrough()
        }).passthrough(),
        er = (Qt.extend({
          tools: i.YO(Xt)
        }), i.Ik({
          type: i.eu("text"),
          text: i.Yj()
        }).passthrough()),
        tr = i.Ik({
          type: i.eu("image"),
          data: i.Yj().base64(),
          mimeType: i.Yj()
        }).passthrough(),
        rr = i.Ik({
          uri: i.Yj(),
          mimeType: i.lq(i.Yj())
        }).passthrough(),
        nr = rr.extend({
          text: i.Yj()
        }),
        sr = rr.extend({
          blob: i.Yj().base64()
        }),
        or = i.Ik({
          type: i.eu("resource"),
          resource: i.KC([nr, sr])
        }).passthrough(),
        ir = (Vt.extend({
          content: i.YO(i.KC([er, tr, or])),
          isError: i.zM().default(!1).optional()
        }).or(Vt.extend({
          toolResult: i.L5()
        })), "2.0"),
        ar = i.Ik({
          jsonrpc: i.eu(ir),
          id: i.KC([i.Yj(), i.ai().int()])
        }).merge(Yt).strict(),
        cr = i.Ik({
          jsonrpc: i.eu(ir),
          id: i.KC([i.Yj(), i.ai().int()]),
          result: Vt
        }).strict(),
        lr = i.Ik({
          jsonrpc: i.eu(ir),
          id: i.KC([i.Yj(), i.ai().int()]),
          error: i.Ik({
            code: i.ai().int(),
            message: i.Yj(),
            data: i.lq(i.L5())
          })
        }).strict(),
        ur = i.Ik({
          jsonrpc: i.eu(ir)
        }).merge(i.Ik({
          method: i.Yj(),
          params: i.lq(Kt)
        })).strict();
      i.KC([ar, ur, cr, lr]);
      function dr(e = {}) {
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
      function pr(e, t) {
        return e.pipeThrough(new TransformStream({
          transform: async (e, t) => {
            var r;
            "string" != typeof e ? "event" in e ? "on_chat_model_stream" === e.event && gr(null == (r = e.data) ? void 0 : r.chunk, t) : gr(e, t) : t.enqueue(e);
          }
        })).pipeThrough(dr(t)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
          transform: async (e, t) => {
            t.enqueue((0, a.H4)("text", e));
          }
        }));
      }
      function mr(e, t) {
        return pr(e, t).pipeThrough(new TextEncoderStream());
      }
      function hr(e, t) {
        var r;
        const n = pr(e, null == t ? void 0 : t.callbacks).pipeThrough(new TextEncoderStream()),
          s = null == t ? void 0 : t.data,
          o = null == t ? void 0 : t.init,
          i = s ? Nt(s.stream, n) : n;
        return new Response(i, {
          status: null != (r = null == o ? void 0 : o.status) ? r : 200,
          statusText: null == o ? void 0 : o.statusText,
          headers: u(null == o ? void 0 : o.headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      function fr(e, t) {
        t.dataStream.merge(pr(e, t.callbacks));
      }
      function gr(e, t) {
        if ("string" == typeof e.content) t.enqueue(e.content);else {
          const r = e.content;
          for (const e of r) "text" === e.type && t.enqueue(e.text);
        }
      }
      l({}, {
        mergeIntoDataStream: () => fr,
        toDataStream: () => mr,
        toDataStreamResponse: () => hr
      });
      function yr(e, t) {
        const r = function () {
          let e = !0;
          return t => (e && (t = t.trimStart()) && (e = !1), t);
        }();
        return (0, s.NR)(e[Symbol.asyncIterator]()).pipeThrough(new TransformStream({
          async transform(e, t) {
            t.enqueue(r(e.delta));
          }
        })).pipeThrough(dr(t)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
          transform: async (e, t) => {
            t.enqueue((0, a.H4)("text", e));
          }
        }));
      }
      function wr(e, t) {
        return yr(e, t).pipeThrough(new TextEncoderStream());
      }
      function vr(e, t = {}) {
        var r;
        const {
            init: n,
            data: s,
            callbacks: o
          } = t,
          i = yr(e, o).pipeThrough(new TextEncoderStream()),
          a = s ? Nt(s.stream, i) : i;
        return new Response(a, {
          status: null != (r = null == n ? void 0 : n.status) ? r : 200,
          statusText: null == n ? void 0 : n.statusText,
          headers: u(null == n ? void 0 : n.headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      function _r(e, t) {
        t.dataStream.merge(yr(e, t.callbacks));
      }
      l({}, {
        mergeIntoDataStream: () => _r,
        toDataStream: () => wr,
        toDataStreamResponse: () => vr
      });
      function br(e) {
        return !0 === e.providerOptions?.cursor?.isSummary;
      }
      function Sr(e, t, r) {
        return e.map((e, n) => n === t ? r : e);
      }
      function kr(e, t, r) {
        const n = e.lastIndexOf(t);
        return -1 === n ? void 0 : `${e.slice(0, n)}${r}\n${e.slice(n)}`;
      }
      function Ir(e, t, r) {
        if (void 0 !== r) for (let n = e.length - 1; n >= 0; n--) {
          const s = e[n];
          if ("user" !== s.role || br(s)) return;
          const o = xr(s.content, r, t);
          if (void 0 !== o) return Sr(e, n, {
            ...s,
            content: o
          });
        }
      }
      function xr(e, t, r) {
        if ("string" == typeof e) return kr(e, t, r);
        for (let n = e.length - 1; n >= 0; n--) {
          const s = e[n];
          if ("text" !== s.type) continue;
          const o = kr(s.text, t, r);
          if (void 0 !== o) return Sr(e, n, {
            ...s,
            text: o
          });
        }
      }
      function Er(e, t) {
        const r = {
            type: "text",
            text: t
          },
          n = e.at(-1);
        if ("user" !== n?.role || br(n)) return [...e, {
          role: "user",
          content: [r]
        }];
        const s = "string" == typeof n.content ? [{
          type: "text",
          text: n.content
        }, r] : [...n.content, r];
        return Sr(e, e.length - 1, {
          ...n,
          content: s
        });
      }
      const Cr = "next_user_message";
      function Tr(e) {
        return "system" === e.role && e.providerOptions?.cursor?.clearAt === Cr;
      }
      function Pr(e) {
        const t = e.providerOptions?.cursor?.fallbackInsertBefore;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      function Ar(e) {
        return "user" === e.role || "tool" === e.role;
      }
      function Jr(e) {
        if (!e.some(Tr)) return e;
        const t = e.findLastIndex(Ar),
          r = [],
          n = [];
        return e.forEach((e, s) => {
          "system" === e.role && Tr(e) ? s > t && e.content.length > 0 && n.push({
            text: e.content,
            insertBefore: Pr(e)
          }) : r.push(e);
        }), function (e, t) {
          if (0 === t.length) return e;
          let r = e;
          for (const {
            text: e,
            insertBefore: n
          } of t) r = Ir(r, e, n) ?? Er(r, e);
          return r;
        }(r, n);
      }
      class Rr {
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
      class Br {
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
            return t ? e : Jr(e);
          }(this.builder.getMessages(), {
            native: e
          }).map(Mr);
        }
      }
      function Mr(e) {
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
      class qr {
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
      var Or = r(33002);
      function Dr(e, t = !1) {
        return {
          content: [{
            type: "text",
            text: e
          }],
          isError: t
        };
      }
      function Nr(e, t) {
        return {
          ...e,
          systemReminders: [...(e.systemReminders ?? []), t]
        };
      }
      function Ur(e, t, r, n = !1) {
        const s = [];
        return r && s.push({
          type: "text",
          text: r
        }), s.push({
          type: "image",
          data: e,
          mimeType: t
        }), {
          content: s,
          isError: n
        };
      }
      class Fr extends Error {
        constructor(e = "Provider exceeded max output tokens") {
          super(e), this.name = "OutputTokensLimitExceededError";
        }
      }
      class $r extends Error {
        constructor(e = "Input token limit exceeded") {
          super(e), this.name = "InputTokenLimitError";
        }
      }
      class Lr extends Error {
        constructor(e = "Configured summarization threshold reached") {
          super(e), this.name = "ProactiveSummarizationThresholdError";
        }
      }
      const jr = (0, Or.cF)(Symbol("compactionEpoch"), void 0),
        Gr = (0, Or.cF)(Symbol("summarizedMessageCount"), void 0),
        zr = (0, Or.cF)(Symbol("currentUserMessageSimulatedFields"), void 0),
        Hr = (0, Or.cF)(Symbol("constrainedDecodingRetry"), !1);
      function Wr(e) {
        const t = {};
        for (const r of e ?? []) t[r.name] = r;
        return t;
      }
      var Kr = r(37949);
      const Vr = (0, Kr.h)("@anysphere/chat-inference/continuation-injector-middleware");
      class Yr extends qr {
        stream(e, t, r, n) {
          const s = this.innerExecutor.getMessages();
          return function (e) {
            if (0 === e.length) return !1;
            const t = e[e.length - 1];
            return "assistant" === t.role && !("assistant" === (r = t).role && (r.content, 0 === r.content.length));
            var r;
          }(s) && (Vr.info(e, "[continuation-injector] last message is assistant; injecting continuation prompt", {
            messageCount: s.length
          }), this.innerExecutor.appendMessages({
            role: "user",
            content: "Your previous response was interrupted. Continue from where you left off."
          })), this.innerExecutor.stream(e, t, r, n);
        }
      }
      const Zr = () => e => new Yr(e),
        Qr = (Zr(), (0, Kr.h)("@anysphere/chat-inference/effort-level-middleware")),
        Xr = {
          low: 11,
          medium: 13,
          high: 15,
          xhigh: 17
        };
      function en(e) {
        return `<system_reminder>Apply effort level ${function (e) {
          return e in Xr ? Xr[e] : /^\d+$/.test(e) ? Number(e) : void 0;
        }(e) ?? e} when carrying out the user's request.</system_reminder>`;
      }
      const tn = /\n(?:<system_reminder>)?Apply effort level \S+ when carrying out the user's request\.(?:<\/system_reminder>)?$/;
      function rn(e) {
        return e.replace(tn, "");
      }
      function nn(e, t) {
        const r = `\n${en(t)}`;
        return tn.test(e) ? e.replace(tn, r) : e + r;
      }
      class sn extends qr {
        constructor(e, t) {
          super(e), this.options = t;
        }
        stream(e, t, r, n) {
          const s = this.innerExecutor.getMessages();
          const o = function (e, t) {
            let r = -1;
            for (let t = e.length - 1; t >= 0; t--) if ("user" === e[t].role) {
              r = t;
              break;
            }
            if (-1 === r) return e;
            const n = [...e],
              s = n[r];
            if (br(s)) return e;
            if ("string" == typeof s.content) n[r] = {
              ...s,
              content: nn(s.content, t)
            };else if (Array.isArray(s.content)) {
              const e = [...s.content];
              let o = -1;
              for (let t = e.length - 1; t >= 0; t--) if ("text" === e[t].type) {
                o = t;
                break;
              }
              if (-1 !== o) {
                const i = e[o];
                e[o] = {
                  ...i,
                  text: nn(i.text, t)
                }, n[r] = {
                  ...s,
                  content: e
                };
              }
            }
            return n;
          }(this.options.persistEffortInstruction ? s : s.map(e => {
            if ("user" !== e.role) return e;
            const t = e;
            if ("string" == typeof t.content) {
              const r = rn(t.content);
              return r === t.content ? e : {
                ...t,
                content: r
              };
            }
            if (Array.isArray(t.content)) {
              let r = !1;
              const n = t.content.map(e => {
                if ("text" !== e.type) return e;
                const t = rn(e.text);
                return t !== e.text ? (r = !0, {
                  ...e,
                  text: t
                }) : e;
              });
              return r ? {
                ...t,
                content: n
              } : e;
            }
            return e;
          }), this.options.effortLevel);
          Qr.info(e, "[effort-level-middleware] applying effort level to stream", {
            effortLevel: this.options.effortLevel,
            messageCount: s.length,
            persistInstruction: this.options.persistEffortInstruction
          }), this.innerExecutor.clearMessages(), this.innerExecutor.appendMessages(o);
          return this.innerExecutor.stream(e, t, r, n);
        }
      }
      const on = e => t => new sn(t, e);
      var an = r(65716),
        cn = r(48570);
      const ln = (0, Kr.h)("@anysphere/chat-inference/image-resizing-middleware");
      function un(e) {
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
      const dn = e => ({
        ...e,
        convertUnsupportedModelFormatsToPng: !0
      });
      async function pn(e) {
        const t = await crypto.subtle.digest("SHA-256", new Uint8Array(e));
        return Buffer.from(t).toString("hex");
      }
      async function mn(e, t) {
        const r = e.providerOptions?.cursor;
        return "string" == typeof r?.imageContentSha256 || "string" == typeof r?.imageDescription && r.imageDescription.length > 0 ? e : {
          ...e,
          providerOptions: {
            ...e.providerOptions,
            cursor: {
              ...r,
              imageContentSha256: await pn(t)
            }
          }
        };
      }
      const hn = ({
        checkedImageParts: e,
        part: t,
        payload: r
      }) => e.has(t) && e.get(t) === r;
      async function fn({
        ctx: e,
        messages: t,
        resizeOptions: r,
        checkedImageParts: n
      }) {
        return t.some(e => function (e, t) {
          if ("user" === e.role && Array.isArray(e.content)) return e.content.some(e => "image" === e.type && !hn({
            checkedImageParts: t,
            part: e,
            payload: e.image
          }));
          if ("tool" === e.role && Array.isArray(e.content)) return e.content.some(e => "tool-result" === e.type && Array.isArray(e.experimental_content) && e.experimental_content.some(e => "image" === e.type && !hn({
            checkedImageParts: t,
            part: e,
            payload: e.data
          })));
          return !1;
        }(e, n)) ? (0, an.PH)(t, t => async function ({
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
              if (hn({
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
                    const e = un(i.image);
                    t = e.data, c = e.mimeType, l = e.data.length, a = "data-url";
                  }
                }
                const u = !0 === r?.stampUserImageContentSha256 ? await mn(i, t) : i,
                  d = await (0, cn.O5)(t, dn(r));
                if (d.data.length !== t.length || d.mimeType !== c) {
                  s = !0, ln.info(e, "Resized image in user message", {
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
                s = !0, ln.error(e, "Failed to resize image, dropping it", t, {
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
                    if (hn({
                      checkedImageParts: n,
                      part: u,
                      payload: u.data
                    })) continue;
                    let t;
                    if ("string" != typeof u.data) continue;
                    try {
                      t = Buffer.from(u.data, "base64");
                    } catch (t) {
                      ln.error(e, "Failed to decode base64 image in tool result", t, {
                        partIndex: i,
                        expContentIndex: o
                      });
                      continue;
                    }
                    try {
                      const d = r?.toolResultWebpOverrides?.[a.toolName],
                        p = await (0, cn.O5)(t, dn(void 0 === d ? r : {
                          ...r,
                          ...d
                        }));
                      if (p.data.length !== t.length || p.mimeType !== u.mimeType) {
                        c = !0, s = !0, ln.info(e, "Resized image in tool result", {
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
                      c = !0, s = !0, ln.error(e, "Failed to resize image in tool result, dropping it", r, {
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
      class gn extends qr {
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
              const o = await fn({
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
      function yn(e) {
        const t = new WeakMap();
        return r => new gn({
          innerExecutor: r,
          resizeOptions: e,
          checkedImageParts: t
        });
      }
      yn(), yn({
        stampUserImageContentSha256: !0
      });
      var wn = r(46144);
      const vn = (0, wn.v5)("agent.ttft.middlewareChainMs", {
          description: "Total synchronous time inside the middleware chain from tracing middleware entry to inner stream() returning (may exclude async preprocessing done by middleware wrappers)"
        }),
        _n = (0, wn.v5)("chat_inference.ttft_ms", {
          description: "Time to first token in milliseconds",
          labelNames: ["outcome"]
        }),
        bn = (0, wn.v5)("chat_inference.ttf_toolcall_ms", {
          description: "Time to first tool call in milliseconds",
          labelNames: ["outcome"]
        }),
        Sn = (0, wn.v5)("chat_inference.e2e_latency_ms", {
          description: "End-to-end latency in milliseconds",
          labelNames: ["outcome"]
        }),
        kn = (0, wn.v5)("chat_inference.input_messages", {
          description: "Distribution of input message counts per request",
          labelNames: ["message_type"]
        }),
        In = (0, wn.v5)("chat_inference.input_characters", {
          description: "Distribution of input character counts per request",
          labelNames: ["message_type"]
        }),
        xn = (0, wn.Pu)("chat_inference.request_outcome", {
          description: "Count of request outcomes",
          labelNames: ["outcome"]
        });
      function En(e) {
        if ("user" === e.role || "assistant" === e.role) {
          if ("string" == typeof e.content) return e.content;
          if (Array.isArray(e.content)) return e.content.map(e => "text" === e.type && "text" in e ? e.text : "").join("");
        }
        if ("tool" === e.role) {
          if ("string" == typeof e.content) return e.content;
          if (Array.isArray(e.content)) return e.content.map(e => "tool-result" === e.type && "result" in e ? "string" == typeof e.result ? e.result : JSON.stringify(e.result) : "").join("");
        }
        return "";
      }
      class Cn extends qr {
        stream(e, t, r, n) {
          const s = performance.now();
          let o = null,
            i = !1,
            a = null,
            c = !1;
          const l = function (e) {
            const t = {
              userCount: 0,
              assistantCount: 0,
              toolCount: 0,
              userChars: 0,
              assistantChars: 0,
              toolChars: 0
            };
            for (const r of e) {
              const e = En(r).length;
              switch (r.role) {
                case "user":
                  t.userCount++, t.userChars += e;
                  break;
                case "assistant":
                  t.assistantCount++, t.assistantChars += e;
                  break;
                case "tool":
                  t.toolCount++, t.toolChars += e;
              }
            }
            return t;
          }(this.innerExecutor.getMessages());
          kn.histogram(e, l.userCount, {
            message_type: "user"
          }), kn.histogram(e, l.assistantCount, {
            message_type: "assistant"
          }), kn.histogram(e, l.toolCount, {
            message_type: "tool"
          }), In.histogram(e, l.userChars, {
            message_type: "user"
          }), In.histogram(e, l.assistantChars, {
            message_type: "assistant"
          }), In.histogram(e, l.toolChars, {
            message_type: "tool"
          });
          const u = this.innerExecutor.stream(e, t, r, n);
          vn.histogram(e, performance.now() - s);
          const d = u.response.then(t => {
            const r = performance.now() - s;
            return Sn.histogram(e, r, {
              outcome: "success"
            }), t.error ? xn.increment(e, 1, {
              outcome: "failure"
            }) : xn.increment(e, 1, {
              outcome: "success"
            }), t;
          }).catch(t => {
            const r = performance.now() - s;
            throw Sn.histogram(e, r, {
              outcome: "failure"
            }), xn.increment(e, 1, {
              outcome: "failure"
            }), t;
          });
          return d.catch(() => {}), {
            fullStream: async function* () {
              try {
                for await (const t of u.fullStream) {
                  if (!i) {
                    o = performance.now(), i = !0;
                    const t = o - s;
                    _n.histogram(e, t, {
                      outcome: "success"
                    });
                  }
                  if (!c && ("tool-call" === t.type || "tool-call-delta" === t.type)) {
                    a = performance.now(), c = !0;
                    const t = a - s;
                    bn.histogram(e, t, {
                      outcome: "success"
                    });
                  }
                  yield t;
                }
              } catch (t) {
                throw i || _n.histogram(e, performance.now() - s, {
                  outcome: "failure"
                }), t;
              }
            }(),
            response: d,
            usage: u.usage,
            providerMetadata: u.providerMetadata,
            extendedUsage: u.extendedUsage,
            invocationId: u.invocationId
          };
        }
      }
      const Tn = e => new Cn(e),
        Pn = (0, Kr.h)("@anysphere/chat-inference/trailing-empty-assistant-removal-middleware");
      class An extends qr {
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
          return i > 0 && (Pn.info(e, "[trailing-empty-assistant-removal] removing empty assistant message(s) before stream", {
            messageCount: s.length,
            removedMessageCount: i
          }), this.innerExecutor.clearMessages(), o.length > 0 && this.innerExecutor.appendMessages(o)), this.innerExecutor.stream(e, t, r, n);
        }
      }
      const Jn = () => e => new An(e);
      Jn();
      class Rn extends Rr {}
      class Bn extends Br {
        constructor(e, t, r, n, s = {}) {
          super(e), this.model = t, this.thinkingDetails = r, this.providerOptions = n, this.callOptions = s;
        }
        stream(e, t, r, n) {
          const s = $t({
            model: this.model,
            messages: this.requestMessages(),
            tools: Wr(r),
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
      class Mn {
        constructor(e, t, r, n, s = {}) {
          this.model = e, this.middleware = t, this.thinkingDetails = r, this.providerOptions = n, this.callOptions = s;
        }
        getExecutor(e) {
          const t = new Rn(e),
            r = new Bn(t, this.model, this.thinkingDetails, this.providerOptions, this.callOptions);
          return this.middleware ? this.middleware(r) : r;
        }
        getModelId() {
          return this.model.modelId;
        }
      }
      class qn {
        constructor(e, t, r, n = {}) {
          this.model = e, this.thinkingDetails = t, this.providerOptions = r, this.callOptions = n;
        }
        getSession(e) {
          return new Mn(this.model, e, this.thinkingDetails, this.providerOptions, this.callOptions);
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
      function On(e) {
        if (void 0 !== e) return e.length <= 64 ? e : e.slice(0, 64);
      }
      function Dn(e) {
        return On(e) ?? "";
      }
      function Nn(e) {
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
      function Un(e, t) {
        return t.every(t => e.includes(t));
      }