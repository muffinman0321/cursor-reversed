async function ba({
        prompt: e,
        modelSupportsImageUrls: t = !0,
        modelSupportsUrl: r = () => !1,
        downloadImplementation: n = sa
      }) {
        const o = await async function (e, t, r, n) {
          const o = e.filter(e => "user" === e.role).map(e => e.content).filter(e => Array.isArray(e)).flat().filter(e => "image" === e.type || "file" === e.type).filter(e => !("image" === e.type && !0 === r)).map(e => "image" === e.type ? e.image : e.data).map(e => "string" == typeof e && (e.startsWith("http:") || e.startsWith("https:")) ? new URL(e) : e).filter(e => e instanceof URL).filter(e => !n(e)),
            s = await Promise.all(o.map(async e => ({
              url: e,
              data: await t({
                url: e
              })
            })));
          return Object.fromEntries(s.map(({
            url: e,
            data: t
          }) => [e.toString(), t]));
        }(e.messages, n, t, r);
        return [...(null != e.system ? [{
          role: "system",
          content: e.system
        }] : []), ...e.messages.map(e => function (e, t) {
          var r, n, o, s, i, a;
          const l = e.role;
          switch (l) {
            case "system":
              return {
                role: "system",
                content: e.content,
                providerMetadata: null != (r = e.providerOptions) ? r : e.experimental_providerMetadata
              };
            case "user":
              return "string" == typeof e.content ? {
                role: "user",
                content: [{
                  type: "text",
                  text: e.content
                }],
                providerMetadata: null != (n = e.providerOptions) ? n : e.experimental_providerMetadata
              } : {
                role: "user",
                content: e.content.map(e => function (e, t) {
                  var r, n, o, s;
                  if ("text" === e.type) return {
                    type: "text",
                    text: e.text,
                    providerMetadata: null != (r = e.providerOptions) ? r : e.experimental_providerMetadata
                  };
                  let i,
                    a,
                    l,
                    c = e.mimeType;
                  const u = e.type;
                  switch (u) {
                    case "image":
                      i = e.image;
                      break;
                    case "file":
                      i = e.data;
                      break;
                    default:
                      throw new Error(`Unsupported part type: ${u}`);
                  }
                  try {
                    a = "string" == typeof i ? new URL(i) : i;
                  } catch (e) {
                    a = i;
                  }
                  if (a instanceof URL) {
                    if ("data:" === a.protocol) {
                      const {
                        mimeType: e,
                        base64Content: t
                      } = function (e) {
                        try {
                          const [t, r] = e.split(",");
                          return {
                            mimeType: t.split(";")[0].split(":")[1],
                            base64Content: r
                          };
                        } catch (e) {
                          return {
                            mimeType: void 0,
                            base64Content: void 0
                          };
                        }
                      }(a.toString());
                      if (null == e || null == t) throw new Error(`Invalid data URL format in part ${u}`);
                      c = e, l = ha(t);
                    } else {
                      const e = t[a.toString()];
                      e ? (l = e.data, null != c || (c = e.mimeType)) : l = a;
                    }
                  } else l = ha(a);
                  switch (u) {
                    case "image":
                      return l instanceof Uint8Array && (c = null != (n = Yi({
                        data: l,
                        signatures: Wi
                      })) ? n : c), {
                        type: "image",
                        image: l,
                        mimeType: c,
                        providerMetadata: null != (o = e.providerOptions) ? o : e.experimental_providerMetadata
                      };
                    case "file":
                      if (null == c) throw new Error("Mime type is missing for file part");
                      return {
                        type: "file",
                        data: l instanceof Uint8Array ? pa(l) : l,
                        filename: e.filename,
                        mimeType: c,
                        providerMetadata: null != (s = e.providerOptions) ? s : e.experimental_providerMetadata
                      };
                  }
                }(e, t)).filter(e => "text" !== e.type || "" !== e.text),
                providerMetadata: null != (o = e.providerOptions) ? o : e.experimental_providerMetadata
              };
            case "assistant":
              return "string" == typeof e.content ? {
                role: "assistant",
                content: [{
                  type: "text",
                  text: e.content
                }],
                providerMetadata: null != (s = e.providerOptions) ? s : e.experimental_providerMetadata
              } : {
                role: "assistant",
                content: e.content.filter(e => "text" !== e.type || "" !== e.text).map(e => {
                  var t;
                  const r = null != (t = e.providerOptions) ? t : e.experimental_providerMetadata;
                  switch (e.type) {
                    case "file":
                      return {
                        type: "file",
                        data: e.data instanceof URL ? e.data : pa(e.data),
                        filename: e.filename,
                        mimeType: e.mimeType,
                        providerMetadata: r
                      };
                    case "reasoning":
                      return {
                        type: "reasoning",
                        text: e.text,
                        signature: e.signature,
                        providerMetadata: r
                      };
                    case "redacted-reasoning":
                      return {
                        type: "redacted-reasoning",
                        data: e.data,
                        providerMetadata: r
                      };
                    case "text":
                      return {
                        type: "text",
                        text: e.text,
                        providerMetadata: r
                      };
                    case "tool-call":
                      return {
                        type: "tool-call",
                        toolCallId: e.toolCallId,
                        toolName: e.toolName,
                        args: e.args,
                        providerMetadata: r
                      };
                  }
                }),
                providerMetadata: null != (i = e.providerOptions) ? i : e.experimental_providerMetadata
              };
            case "tool":
              return {
                role: "tool",
                content: e.content.map(e => {
                  var t;
                  return {
                    type: "tool-result",
                    toolCallId: e.toolCallId,
                    toolName: e.toolName,
                    result: e.result,
                    content: e.experimental_content,
                    isError: e.isError,
                    providerMetadata: null != (t = e.providerOptions) ? t : e.experimental_providerMetadata
                  };
                }),
                providerMetadata: null != (a = e.providerOptions) ? a : e.experimental_providerMetadata
              };
            default:
              throw new wa({
                role: l
              });
          }
        }(e, o))];
      }
      function _a({
        maxTokens: e,
        temperature: t,
        topP: r,
        topK: n,
        presencePenalty: o,
        frequencyPenalty: s,
        stopSequences: i,
        seed: a
      }) {
        if (null != e) {
          if (!Number.isInteger(e)) throw new ki({
            parameter: "maxTokens",
            value: e,
            message: "maxTokens must be an integer"
          });
          if (e < 1) throw new ki({
            parameter: "maxTokens",
            value: e,
            message: "maxTokens must be >= 1"
          });
        }
        if (null != t && "number" != typeof t) throw new ki({
          parameter: "temperature",
          value: t,
          message: "temperature must be a number"
        });
        if (null != r && "number" != typeof r) throw new ki({
          parameter: "topP",
          value: r,
          message: "topP must be a number"
        });
        if (null != n && "number" != typeof n) throw new ki({
          parameter: "topK",
          value: n,
          message: "topK must be a number"
        });
        if (null != o && "number" != typeof o) throw new ki({
          parameter: "presencePenalty",
          value: o,
          message: "presencePenalty must be a number"
        });
        if (null != s && "number" != typeof s) throw new ki({
          parameter: "frequencyPenalty",
          value: s,
          message: "frequencyPenalty must be a number"
        });
        if (null != a && !Number.isInteger(a)) throw new ki({
          parameter: "seed",
          value: a,
          message: "seed must be an integer"
        });
        return {
          maxTokens: e,
          temperature: null != t ? t : 0,
          topP: r,
          topK: n,
          presencePenalty: o,
          frequencyPenalty: s,
          stopSequences: null != i && i.length > 0 ? i : void 0,
          seed: a
        };
      }
      function Sa(e) {
        var t, r, n;
        const o = [];
        for (const s of e) {
          let e;
          try {
            e = new URL(s.url);
          } catch (e) {
            throw new Error(`Invalid URL: ${s.url}`);
          }
          switch (e.protocol) {
            case "http:":
            case "https:":
              if (null == (t = s.contentType) ? void 0 : t.startsWith("image/")) o.push({
                type: "image",
                image: e
              });else {
                if (!s.contentType) throw new Error("If the attachment is not an image, it must specify a content type");
                o.push({
                  type: "file",
                  data: e,
                  mimeType: s.contentType
                });
              }
              break;
            case "data:":
              {
                let e, t, i;
                try {
                  [e, t] = s.url.split(","), i = e.split(";")[0].split(":")[1];
                } catch (e) {
                  throw new Error(`Error processing data URL: ${s.url}`);
                }
                if (null == i || null == t) throw new Error(`Invalid data URL format: ${s.url}`);
                if (null == (r = s.contentType) ? void 0 : r.startsWith("image/")) o.push({
                  type: "image",
                  image: ha(t)
                });else if (null == (n = s.contentType) ? void 0 : n.startsWith("text/")) o.push({
                  type: "text",
                  text: ma(ha(t))
                });else {
                  if (!s.contentType) throw new Error("If the attachment is not an image or text, it must specify a content type");
                  o.push({
                    type: "file",
                    data: t,
                    mimeType: s.contentType
                  });
                }
                break;
              }
            default:
              throw new Error(`Unsupported URL protocol: ${e.protocol}`);
          }
        }
        return o;
      }
      fa = va;
      var xa,
        ka = "AI_MessageConversionError",
        Ta = `vercel.ai.error.${ka}`,
        Ea = Symbol.for(Ta),
        Ca = class extends In {
          constructor({
            originalMessage: e,
            message: t
          }) {
            super({
              name: ka,
              message: t
            }), this[xa] = !0, this.originalMessage = e;
          }
          static isInstance(e) {
            return In.hasMarker(e, Ta);
          }
        };
      xa = Ea;
      var Ia = ys.RZ(() => ys.KC([ys.ch(), ys.Yj(), ys.ai(), ys.zM(), ys.g1(ys.Yj(), Ia), ys.YO(Ia)])),
        Aa = ys.g1(ys.Yj(), ys.g1(ys.Yj(), Ia)),
        Pa = ys.YO(ys.KC([ys.Ik({
          type: ys.eu("text"),
          text: ys.Yj()
        }), ys.Ik({
          type: ys.eu("image"),
          data: ys.Yj(),
          mimeType: ys.Yj().optional()
        })])),
        Ma = ys.Ik({
          type: ys.eu("text"),
          text: ys.Yj(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Ra = ys.Ik({
          type: ys.eu("image"),
          image: ys.KC([da, ys.Nl(URL)]),
          mimeType: ys.Yj().optional(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Oa = ys.Ik({
          type: ys.eu("file"),
          data: ys.KC([da, ys.Nl(URL)]),
          filename: ys.Yj().optional(),
          mimeType: ys.Yj(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Da = ys.Ik({
          type: ys.eu("reasoning"),
          text: ys.Yj(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Na = ys.Ik({
          type: ys.eu("redacted-reasoning"),
          data: ys.Yj(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Fa = ys.Ik({
          type: ys.eu("tool-call"),
          toolCallId: ys.Yj(),
          toolName: ys.Yj(),
          args: ys.L5(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        La = ys.Ik({
          type: ys.eu("tool-result"),
          toolCallId: ys.Yj(),
          toolName: ys.Yj(),
          result: ys.L5(),
          content: Pa.optional(),
          isError: ys.zM().optional(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Ua = ys.Ik({
          role: ys.eu("system"),
          content: ys.Yj(),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        Ba = ys.Ik({
          role: ys.eu("user"),
          content: ys.KC([ys.Yj(), ys.YO(ys.KC([Ma, Ra, Oa]))]),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        $a = ys.Ik({
          role: ys.eu("assistant"),
          content: ys.KC([ys.Yj(), ys.YO(ys.KC([Ma, Oa, Da, Na, Fa]))]),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        qa = ys.Ik({
          role: ys.eu("tool"),
          content: ys.YO(La),
          providerOptions: Aa.optional(),
          experimental_providerMetadata: Aa.optional()
        }),
        ja = ys.KC([Ua, Ba, $a, qa]);
      function Ja({
        prompt: e,
        tools: t
      }) {
        if (null == e.prompt && null == e.messages) throw new Yn({
          prompt: e,
          message: "prompt or messages must be defined"
        });
        if (null != e.prompt && null != e.messages) throw new Yn({
          prompt: e,
          message: "prompt and messages cannot be defined at the same time"
        });
        if (null != e.system && "string" != typeof e.system) throw new Yn({
          prompt: e,
          message: "system must be a string"
        });
        if (null != e.prompt) {
          if ("string" != typeof e.prompt) throw new Yn({
            prompt: e,
            message: "prompt must be a string"
          });
          return {
            type: "prompt",
            system: e.system,
            messages: [{
              role: "user",
              content: e.prompt
            }]
          };
        }
        if (null != e.messages) {
          const r = function (e) {
              if (!Array.isArray(e)) throw new Yn({
                prompt: e,
                message: ["messages must be an array of CoreMessage or UIMessage", `Received non-array value: ${JSON.stringify(e)}`].join("\n"),
                cause: e
              });
              if (0 === e.length) return "messages";
              const t = e.map(za);
              if (t.some(e => "has-ui-specific-parts" === e)) return "ui-messages";
              const r = t.findIndex(e => "has-core-specific-parts" !== e && "message" !== e);
              if (-1 === r) return "messages";
              throw new Yn({
                prompt: e,
                message: ["messages must be an array of CoreMessage or UIMessage", `Received message of type: "${t[r]}" at index ${r}`, `messages[${r}]: ${JSON.stringify(e[r])}`].join("\n"),
                cause: e
              });
            }(e.messages),
            n = "ui-messages" === r ? function (e, t) {
              var r, n;
              const o = null != (r = null == t ? void 0 : t.tools) ? r : {},
                s = [];
              for (let t = 0; t < e.length; t++) {
                const r = e[t],
                  i = t === e.length - 1,
                  {
                    role: a,
                    content: l,
                    experimental_attachments: c
                  } = r;
                switch (a) {
                  case "system":
                    s.push({
                      role: "system",
                      content: l
                    });
                    break;
                  case "user":
                    if (null == r.parts) s.push({
                      role: "user",
                      content: c ? [{
                        type: "text",
                        text: l
                      }, ...Sa(c)] : l
                    });else {
                      const e = r.parts.filter(e => "text" === e.type).map(e => ({
                        type: "text",
                        text: e.text
                      }));
                      s.push({
                        role: "user",
                        content: c ? [...e, ...Sa(c)] : e
                      });
                    }
                    break;
                  case "assistant":
                    {
                      if (null != r.parts) {
                        let e = function () {
                            const e = [];
                            for (const t of a) switch (t.type) {
                              case "file":
                              case "text":
                                e.push(t);
                                break;
                              case "reasoning":
                                for (const r of t.details) switch (r.type) {
                                  case "text":
                                    e.push({
                                      type: "reasoning",
                                      text: r.text,
                                      signature: r.signature
                                    });
                                    break;
                                  case "redacted":
                                    e.push({
                                      type: "redacted-reasoning",
                                      data: r.data
                                    });
                                }
                                break;
                              case "tool-invocation":
                                e.push({
                                  type: "tool-call",
                                  toolCallId: t.toolInvocation.toolCallId,
                                  toolName: t.toolInvocation.toolName,
                                  args: t.toolInvocation.args
                                });
                                break;
                              default:
                                throw new Error(`Unsupported part: ${t}`);
                            }
                            s.push({
                              role: "assistant",
                              content: e
                            });
                            const n = a.filter(e => "tool-invocation" === e.type).map(e => e.toolInvocation);
                            n.length > 0 && s.push({
                              role: "tool",
                              content: n.map(e => {
                                if (!("result" in e)) throw new Ca({
                                  originalMessage: r,
                                  message: "ToolInvocation must have a result: " + JSON.stringify(e)
                                });
                                const {
                                    toolCallId: t,
                                    toolName: n,
                                    result: s
                                  } = e,
                                  i = o[n];
                                return null != (null == i ? void 0 : i.experimental_toToolResultContent) ? {
                                  type: "tool-result",
                                  toolCallId: t,
                                  toolName: n,
                                  result: i.experimental_toToolResultContent(s),
                                  experimental_content: i.experimental_toToolResultContent(s)
                                } : {
                                  type: "tool-result",
                                  toolCallId: t,
                                  toolName: n,
                                  result: s
                                };
                              })
                            }), a = [], i = !1, t++;
                          },
                          t = 0,
                          i = !1,
                          a = [];
                        for (const o of r.parts) switch (o.type) {
                          case "text":
                            i && e(), a.push(o);
                            break;
                          case "file":
                          case "reasoning":
                            a.push(o);
                            break;
                          case "tool-invocation":
                            (null != (n = o.toolInvocation.step) ? n : 0) !== t && e(), a.push(o), i = !0;
                        }
                        e();
                        break;
                      }
                      const e = r.toolInvocations;
                      if (null == e || 0 === e.length) {
                        s.push({
                          role: "assistant",
                          content: l
                        });
                        break;
                      }
                      const t = e.reduce((e, t) => {
                        var r;
                        return Math.max(e, null != (r = t.step) ? r : 0);
                      }, 0);
                      for (let n = 0; n <= t; n++) {
                        const t = e.filter(e => {
                          var t;
                          return (null != (t = e.step) ? t : 0) === n;
                        });
                        0 !== t.length && (s.push({
                          role: "assistant",
                          content: [...(i && l && 0 === n ? [{
                            type: "text",
                            text: l
                          }] : []), ...t.map(({
                            toolCallId: e,
                            toolName: t,
                            args: r
                          }) => ({
                            type: "tool-call",
                            toolCallId: e,
                            toolName: t,
                            args: r
                          }))]
                        }), s.push({
                          role: "tool",
                          content: t.map(e => {
                            if (!("result" in e)) throw new Ca({
                              originalMessage: r,
                              message: "ToolInvocation must have a result: " + JSON.stringify(e)
                            });
                            const {
                                toolCallId: t,
                                toolName: n,
                                result: s
                              } = e,
                              i = o[n];
                            return null != (null == i ? void 0 : i.experimental_toToolResultContent) ? {
                              type: "tool-result",
                              toolCallId: t,
                              toolName: n,
                              result: i.experimental_toToolResultContent(s),
                              experimental_content: i.experimental_toToolResultContent(s)
                            } : {
                              type: "tool-result",
                              toolCallId: t,
                              toolName: n,
                              result: s
                            };
                          })
                        }));
                      }
                      l && !i && s.push({
                        role: "assistant",
                        content: l
                      });
                      break;
                    }
                  case "data":
                    break;
                  default:
                    throw new Ca({
                      originalMessage: r,
                      message: `Unsupported role: ${a}`
                    });
                }
              }
              return s;
            }(e.messages, {
              tools: t
            }) : e.messages;
          if (0 === n.length) throw new Yn({
            prompt: e,
            message: "messages must not be empty"
          });
          const o = Qo({
            value: n,
            schema: ys.YO(ja)
          });
          if (!o.success) throw new Yn({
            prompt: e,
            message: ["message must be a CoreMessage or a UI message", `Validation error: ${o.error.message}`].join("\n"),
            cause: o.error
          });
          return {
            type: "messages",
            messages: n,
            system: e.system
          };
        }
        throw new Error("unreachable");
      }
      function za(e) {
        return "object" == typeof e && null !== e && ("function" === e.role || "data" === e.role || "toolInvocations" in e || "parts" in e || "experimental_attachments" in e) ? "has-ui-specific-parts" : "object" == typeof e && null !== e && "content" in e && (Array.isArray(e.content) || "experimental_providerMetadata" in e || "providerOptions" in e) ? "has-core-specific-parts" : "object" == typeof e && null !== e && "role" in e && "content" in e && "string" == typeof e.content && ["system", "user", "assistant", "tool"].includes(e.role) ? "message" : "other";
      }
      function Ha({
        promptTokens: e,
        completionTokens: t
      }) {
        return {
          promptTokens: e,
          completionTokens: t,
          totalTokens: e + t
        };
      }
      function Wa(e, t) {
        return {
          promptTokens: e.promptTokens + t.promptTokens,
          completionTokens: e.completionTokens + t.completionTokens,
          totalTokens: e.totalTokens + t.totalTokens
        };
      }
      function Ga({
        prompt: e,
        schema: t,
        schemaPrefix: r = null != t ? "JSON schema:" : void 0,
        schemaSuffix: n = null != t ? "You MUST answer with a JSON object that matches the JSON schema above." : "You MUST answer with JSON."
      }) {
        return [null != e && e.length > 0 ? e : void 0, null != e && e.length > 0 ? "" : void 0, r, null != t ? JSON.stringify(t) : void 0, n].filter(e => null != e).join("\n");
      }
      function Ya(e) {
        const t = e.pipeThrough(new TransformStream());
        return t[Symbol.asyncIterator] = () => {
          const e = t.getReader();
          return {
            async next() {
              const {
                done: t,
                value: r
              } = await e.read();
              return t ? {
                done: !0,
                value: void 0
              } : {
                done: !1,
                value: r
              };
            }
          };
        }, t;
      }
      function Va(e) {
        const t = e.map(e => ({
          ...e,
          content: "string" == typeof e.content ? e.content : e.content.map(Ka)
        }));
        return JSON.stringify(t);
      }
      function Ka(e) {
        return "image" === e.type ? {
          ...e,
          image: e.image instanceof Uint8Array ? pa(e.image) : e.image
        } : e;
      }
      zo({
        prefix: "aiobj",
        size: 24
      });
      var Za = class {
        constructor() {
          this.status = {
            type: "pending"
          }, this._resolve = void 0, this._reject = void 0;
        }
        get value() {
          return this.promise || (this.promise = new Promise((e, t) => {
            "resolved" === this.status.type ? e(this.status.value) : "rejected" === this.status.type && t(this.status.error), this._resolve = e, this._reject = t;
          })), this.promise;
        }
        resolve(e) {
          var t;
          this.status = {
            type: "resolved",
            value: e
          }, this.promise && (null == (t = this._resolve) || t.call(this, e));
        }
        reject(e) {
          var t;
          this.status = {
            type: "rejected",
            error: e
          }, this.promise && (null == (t = this._reject) || t.call(this, e));
        }
      };
      function Xa() {
        let e, t;
        return {
          promise: new Promise((r, n) => {
            e = r, t = n;
          }),
          resolve: e,
          reject: t
        };
      }
      function Qa() {
        let e = [],
          t = null,
          r = !1,
          n = Xa();
        const o = async () => {
          if (r && 0 === e.length) null == t || t.close();else {
            if (0 === e.length) return n = Xa(), await n.promise, o();
            try {
              const {
                value: n,
                done: s
              } = await e[0].read();
              s ? (e.shift(), e.length > 0 ? await o() : r && (null == t || t.close())) : null == t || t.enqueue(n);
            } catch (n) {
              null == t || t.error(n), e.shift(), r && 0 === e.length && (null == t || t.close());
            }
          }
        };
        return {
          stream: new ReadableStream({
            start(e) {
              t = e;
            },
            pull: o,
            async cancel() {
              for (const t of e) await t.cancel();
              e = [], r = !0;
            }
          }),
          addStream: t => {
            if (r) throw new Error("Cannot add inner stream: outer stream is closed");
            e.push(t.getReader()), n.resolve();
          },
          close: () => {
            r = !0, n.resolve(), 0 === e.length && (null == t || t.close());
          },
          terminate: () => {
            r = !0, n.resolve(), e.forEach(e => e.cancel()), e = [], null == t || t.close();
          }
        };
      }
      function el() {
        var e, t;
        return null != (t = null == (e = null == globalThis ? void 0 : globalThis.performance) ? void 0 : e.now()) ? t : Date.now();
      }
      zo({
        prefix: "aiobj",
        size: 24
      });
      var tl,
        rl = "AI_NoOutputSpecifiedError",
        nl = `vercel.ai.error.${rl}`,
        ol = Symbol.for(nl),
        sl = class extends In {
          constructor({
            message: e = "No output specified."
          } = {}) {
            super({
              name: rl,
              message: e
            }), this[tl] = !0;
          }
          static isInstance(e) {
            return In.hasMarker(e, nl);
          }
        };
      tl = ol;
      var il,
        al = "AI_ToolExecutionError",
        ll = `vercel.ai.error.${al}`,
        cl = Symbol.for(ll),
        ul = class extends In {
          constructor({
            toolArgs: e,
            toolName: t,
            toolCallId: r,
            cause: n,
            message: o = `Error executing tool ${t}: ${Un(n)}`
          }) {
            super({
              name: al,
              message: o,
              cause: n
            }), this[il] = !0, this.toolArgs = e, this.toolName = t, this.toolCallId = r;
          }
          static isInstance(e) {
            return In.hasMarker(e, ll);
          }
        };
      function dl({
        tools: e,
        toolChoice: t,
        activeTools: r
      }) {
        if (!(null != (n = e) && Object.keys(n).length > 0)) return {
          tools: void 0,
          toolChoice: void 0
        };
        var n;
        return {
          tools: (null != r ? Object.entries(e).filter(([e]) => r.includes(e)) : Object.entries(e)).map(([e, t]) => {
            const r = t.type;
            switch (r) {
              case void 0:
              case "function":
                return {
                  type: "function",
                  name: e,
                  description: t.description,
                  parameters: mi(t.parameters).jsonSchema
                };
              case "provider-defined":
                return {
                  type: "provider-defined",
                  name: e,
                  id: t.id,
                  args: t.args
                };
              default:
                throw new Error(`Unsupported tool type: ${r}`);
            }
          }),
          toolChoice: null == t ? {
            type: "auto"
          } : "string" == typeof t ? {
            type: t
          } : {
            type: "tool",
            toolName: t.toolName
          }
        };
      }
      il = cl;
      var pl = /^([\s\S]*?)(\s+)(\S*)$/;
      function hl(e) {
        const t = e.match(pl);
        return t ? {
          prefix: t[1],
          whitespace: t[2],
          suffix: t[3]
        } : void 0;
      }
      var ml,
        fl = "AI_InvalidToolArgumentsError",
        gl = `vercel.ai.error.${fl}`,
        yl = Symbol.for(gl),
        vl = class extends In {
          constructor({
            toolArgs: e,
            toolName: t,
            cause: r,
            message: n = `Invalid arguments for tool ${t}: ${Un(r)}`
          }) {
            super({
              name: fl,
              message: n,
              cause: r
            }), this[ml] = !0, this.toolArgs = e, this.toolName = t;
          }
          static isInstance(e) {
            return In.hasMarker(e, gl);
          }
        };
      ml = yl;
      var wl,
        bl = "AI_NoSuchToolError",
        _l = `vercel.ai.error.${bl}`,
        Sl = Symbol.for(_l),
        xl = class extends In {
          constructor({
            toolName: e,
            availableTools: t,
            message: r = `Model tried to call unavailable tool '${e}'. ${void 0 === t ? "No tools are available." : `Available tools: ${t.join(", ")}.`}`
          }) {
            super({
              name: bl,
              message: r
            }), this[wl] = !0, this.toolName = e, this.availableTools = t;
          }
          static isInstance(e) {
            return In.hasMarker(e, _l);
          }
        };
      wl = Sl;
      var kl,
        Tl = "AI_ToolCallRepairError",
        El = `vercel.ai.error.${Tl}`,
        Cl = Symbol.for(El),
        Il = class extends In {
          constructor({
            cause: e,
            originalError: t,
            message: r = `Error repairing tool call: ${Un(e)}`
          }) {
            super({
              name: Tl,
              message: r,
              cause: e
            }), this[kl] = !0, this.originalError = t;
          }
          static isInstance(e) {
            return In.hasMarker(e, El);
          }
        };