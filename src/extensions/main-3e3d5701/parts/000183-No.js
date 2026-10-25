async function No({
        prompt: e,
        modelSupportsImageUrls: t = !0,
        modelSupportsUrl: r = () => !1,
        downloadImplementation: n = ko
      }) {
        const s = await async function (e, t, r, n) {
          const s = e.filter(e => "user" === e.role).map(e => e.content).filter(e => Array.isArray(e)).flat().filter(e => "image" === e.type || "file" === e.type).filter(e => !("image" === e.type && !0 === r)).map(e => "image" === e.type ? e.image : e.data).map(e => "string" == typeof e && (e.startsWith("http:") || e.startsWith("https:")) ? new URL(e) : e).filter(e => e instanceof URL).filter(e => !n(e)),
            o = await Promise.all(s.map(async e => ({
              url: e,
              data: await t({
                url: e
              })
            })));
          return Object.fromEntries(o.map(({
            url: e,
            data: t
          }) => [e.toString(), t]));
        }(e.messages, n, t, r);
        return [...(null != e.system ? [{
          role: "system",
          content: e.system
        }] : []), ...e.messages.map(e => function (e, t) {
          var r, n, s, o, i, a;
          const c = e.role;
          switch (c) {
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
                  var r, n, s, o;
                  if ("text" === e.type) return {
                    type: "text",
                    text: e.text,
                    providerMetadata: null != (r = e.providerOptions) ? r : e.experimental_providerMetadata
                  };
                  let i,
                    a,
                    c,
                    l = e.mimeType;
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
                      l = e, c = Ro(t);
                    } else {
                      const e = t[a.toString()];
                      e ? (c = e.data, null != l || (l = e.mimeType)) : c = a;
                    }
                  } else c = Ro(a);
                  switch (u) {
                    case "image":
                      return c instanceof Uint8Array && (l = null != (n = po({
                        data: c,
                        signatures: lo
                      })) ? n : l), {
                        type: "image",
                        image: c,
                        mimeType: l,
                        providerMetadata: null != (s = e.providerOptions) ? s : e.experimental_providerMetadata
                      };
                    case "file":
                      if (null == l) throw new Error("Mime type is missing for file part");
                      return {
                        type: "file",
                        data: c instanceof Uint8Array ? Ao(c) : c,
                        filename: e.filename,
                        mimeType: l,
                        providerMetadata: null != (o = e.providerOptions) ? o : e.experimental_providerMetadata
                      };
                  }
                }(e, t)).filter(e => "text" !== e.type || "" !== e.text),
                providerMetadata: null != (s = e.providerOptions) ? s : e.experimental_providerMetadata
              };
            case "assistant":
              return "string" == typeof e.content ? {
                role: "assistant",
                content: [{
                  type: "text",
                  text: e.content
                }],
                providerMetadata: null != (o = e.providerOptions) ? o : e.experimental_providerMetadata
              } : {
                role: "assistant",
                content: e.content.filter(e => "text" !== e.type || "" !== e.text).map(e => {
                  var t;
                  const r = null != (t = e.providerOptions) ? t : e.experimental_providerMetadata;
                  switch (e.type) {
                    case "file":
                      return {
                        type: "file",
                        data: e.data instanceof URL ? e.data : Ao(e.data),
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
              throw new qo({
                role: c
              });
          }
        }(e, s))];
      }
      function Fo({
        maxTokens: e,
        temperature: t,
        topP: r,
        topK: n,
        presencePenalty: s,
        frequencyPenalty: o,
        stopSequences: i,
        seed: a
      }) {
        if (null != e) {
          if (!Number.isInteger(e)) throw new Ls({
            parameter: "maxTokens",
            value: e,
            message: "maxTokens must be an integer"
          });
          if (e < 1) throw new Ls({
            parameter: "maxTokens",
            value: e,
            message: "maxTokens must be >= 1"
          });
        }
        if (null != t && "number" != typeof t) throw new Ls({
          parameter: "temperature",
          value: t,
          message: "temperature must be a number"
        });
        if (null != r && "number" != typeof r) throw new Ls({
          parameter: "topP",
          value: r,
          message: "topP must be a number"
        });
        if (null != n && "number" != typeof n) throw new Ls({
          parameter: "topK",
          value: n,
          message: "topK must be a number"
        });
        if (null != s && "number" != typeof s) throw new Ls({
          parameter: "presencePenalty",
          value: s,
          message: "presencePenalty must be a number"
        });
        if (null != o && "number" != typeof o) throw new Ls({
          parameter: "frequencyPenalty",
          value: o,
          message: "frequencyPenalty must be a number"
        });
        if (null != a && !Number.isInteger(a)) throw new Ls({
          parameter: "seed",
          value: a,
          message: "seed must be an integer"
        });
        return {
          maxTokens: e,
          temperature: null != t ? t : 0,
          topP: r,
          topK: n,
          presencePenalty: s,
          frequencyPenalty: o,
          stopSequences: null != i && i.length > 0 ? i : void 0,
          seed: a
        };
      }
      function Uo(e) {
        var t, r, n;
        const s = [];
        for (const o of e) {
          let e;
          try {
            e = new URL(o.url);
          } catch (e) {
            throw new Error(`Invalid URL: ${o.url}`);
          }
          switch (e.protocol) {
            case "http:":
            case "https:":
              if (null == (t = o.contentType) ? void 0 : t.startsWith("image/")) s.push({
                type: "image",
                image: e
              });else {
                if (!o.contentType) throw new Error("If the attachment is not an image, it must specify a content type");
                s.push({
                  type: "file",
                  data: e,
                  mimeType: o.contentType
                });
              }
              break;
            case "data:":
              {
                let e, t, i;
                try {
                  [e, t] = o.url.split(","), i = e.split(";")[0].split(":")[1];
                } catch (e) {
                  throw new Error(`Error processing data URL: ${o.url}`);
                }
                if (null == i || null == t) throw new Error(`Invalid data URL format: ${o.url}`);
                if (null == (r = o.contentType) ? void 0 : r.startsWith("image/")) s.push({
                  type: "image",
                  image: Ro(t)
                });else if (null == (n = o.contentType) ? void 0 : n.startsWith("text/")) s.push({
                  type: "text",
                  text: Mo(Ro(t))
                });else {
                  if (!o.contentType) throw new Error("If the attachment is not an image or text, it must specify a content type");
                  s.push({
                    type: "file",
                    data: t,
                    mimeType: o.contentType
                  });
                }
                break;
              }
            default:
              throw new Error(`Unsupported URL protocol: ${e.protocol}`);
          }
        }
        return s;
      }
      Jo = Do;
      var Lo,
        $o = "AI_MessageConversionError",
        jo = `vercel.ai.error.${$o}`,
        Go = Symbol.for(jo),
        zo = class extends Cr {
          constructor({
            originalMessage: e,
            message: t
          }) {
            super({
              name: $o,
              message: t
            }), this[Lo] = !0, this.originalMessage = e;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, jo);
          }
        };
      Lo = Go;
      var Wo = ys.RZ(() => ys.KC([ys.ch(), ys.Yj(), ys.ai(), ys.zM(), ys.g1(ys.Yj(), Wo), ys.YO(Wo)])),
        Ho = ys.g1(ys.Yj(), ys.g1(ys.Yj(), Wo)),
        Ko = ys.YO(ys.KC([ys.Ik({
          type: ys.eu("text"),
          text: ys.Yj()
        }), ys.Ik({
          type: ys.eu("image"),
          data: ys.Yj(),
          mimeType: ys.Yj().optional()
        })])),
        Vo = ys.Ik({
          type: ys.eu("text"),
          text: ys.Yj(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        Yo = ys.Ik({
          type: ys.eu("image"),
          image: ys.KC([Po, ys.Nl(URL)]),
          mimeType: ys.Yj().optional(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        Qo = ys.Ik({
          type: ys.eu("file"),
          data: ys.KC([Po, ys.Nl(URL)]),
          filename: ys.Yj().optional(),
          mimeType: ys.Yj(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        Xo = ys.Ik({
          type: ys.eu("reasoning"),
          text: ys.Yj(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        Zo = ys.Ik({
          type: ys.eu("redacted-reasoning"),
          data: ys.Yj(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        ei = ys.Ik({
          type: ys.eu("tool-call"),
          toolCallId: ys.Yj(),
          toolName: ys.Yj(),
          args: ys.L5(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        ti = ys.Ik({
          type: ys.eu("tool-result"),
          toolCallId: ys.Yj(),
          toolName: ys.Yj(),
          result: ys.L5(),
          content: Ko.optional(),
          isError: ys.zM().optional(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        ri = ys.Ik({
          role: ys.eu("system"),
          content: ys.Yj(),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        ni = ys.Ik({
          role: ys.eu("user"),
          content: ys.KC([ys.Yj(), ys.YO(ys.KC([Vo, Yo, Qo]))]),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        si = ys.Ik({
          role: ys.eu("assistant"),
          content: ys.KC([ys.Yj(), ys.YO(ys.KC([Vo, Qo, Xo, Zo, ei]))]),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        oi = ys.Ik({
          role: ys.eu("tool"),
          content: ys.YO(ti),
          providerOptions: Ho.optional(),
          experimental_providerMetadata: Ho.optional()
        }),
        ii = ys.KC([ri, ni, si, oi]);
      function ai({
        prompt: e,
        tools: t
      }) {
        if (null == e.prompt && null == e.messages) throw new Kr({
          prompt: e,
          message: "prompt or messages must be defined"
        });
        if (null != e.prompt && null != e.messages) throw new Kr({
          prompt: e,
          message: "prompt and messages cannot be defined at the same time"
        });
        if (null != e.system && "string" != typeof e.system) throw new Kr({
          prompt: e,
          message: "system must be a string"
        });
        if (null != e.prompt) {
          if ("string" != typeof e.prompt) throw new Kr({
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
              if (!Array.isArray(e)) throw new Kr({
                prompt: e,
                message: ["messages must be an array of CoreMessage or UIMessage", `Received non-array value: ${JSON.stringify(e)}`].join("\n"),
                cause: e
              });
              if (0 === e.length) return "messages";
              const t = e.map(ci);
              if (t.some(e => "has-ui-specific-parts" === e)) return "ui-messages";
              const r = t.findIndex(e => "has-core-specific-parts" !== e && "message" !== e);
              if (-1 === r) return "messages";
              throw new Kr({
                prompt: e,
                message: ["messages must be an array of CoreMessage or UIMessage", `Received message of type: "${t[r]}" at index ${r}`, `messages[${r}]: ${JSON.stringify(e[r])}`].join("\n"),
                cause: e
              });
            }(e.messages),
            n = "ui-messages" === r ? function (e, t) {
              var r, n;
              const s = null != (r = null == t ? void 0 : t.tools) ? r : {},
                o = [];
              for (let t = 0; t < e.length; t++) {
                const r = e[t],
                  i = t === e.length - 1,
                  {
                    role: a,
                    content: c,
                    experimental_attachments: l
                  } = r;
                switch (a) {
                  case "system":
                    o.push({
                      role: "system",
                      content: c
                    });
                    break;
                  case "user":
                    if (null == r.parts) o.push({
                      role: "user",
                      content: l ? [{
                        type: "text",
                        text: c
                      }, ...Uo(l)] : c
                    });else {
                      const e = r.parts.filter(e => "text" === e.type).map(e => ({
                        type: "text",
                        text: e.text
                      }));
                      o.push({
                        role: "user",
                        content: l ? [...e, ...Uo(l)] : e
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
                            o.push({
                              role: "assistant",
                              content: e
                            });
                            const n = a.filter(e => "tool-invocation" === e.type).map(e => e.toolInvocation);
                            n.length > 0 && o.push({
                              role: "tool",
                              content: n.map(e => {
                                if (!("result" in e)) throw new zo({
                                  originalMessage: r,
                                  message: "ToolInvocation must have a result: " + JSON.stringify(e)
                                });
                                const {
                                    toolCallId: t,
                                    toolName: n,
                                    result: o
                                  } = e,
                                  i = s[n];
                                return null != (null == i ? void 0 : i.experimental_toToolResultContent) ? {
                                  type: "tool-result",
                                  toolCallId: t,
                                  toolName: n,
                                  result: i.experimental_toToolResultContent(o),
                                  experimental_content: i.experimental_toToolResultContent(o)
                                } : {
                                  type: "tool-result",
                                  toolCallId: t,
                                  toolName: n,
                                  result: o
                                };
                              })
                            }), a = [], i = !1, t++;
                          },
                          t = 0,
                          i = !1,
                          a = [];
                        for (const s of r.parts) switch (s.type) {
                          case "text":
                            i && e(), a.push(s);
                            break;
                          case "file":
                          case "reasoning":
                            a.push(s);
                            break;
                          case "tool-invocation":
                            (null != (n = s.toolInvocation.step) ? n : 0) !== t && e(), a.push(s), i = !0;
                        }
                        e();
                        break;
                      }
                      const e = r.toolInvocations;
                      if (null == e || 0 === e.length) {
                        o.push({
                          role: "assistant",
                          content: c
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
                        0 !== t.length && (o.push({
                          role: "assistant",
                          content: [...(i && c && 0 === n ? [{
                            type: "text",
                            text: c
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
                        }), o.push({
                          role: "tool",
                          content: t.map(e => {
                            if (!("result" in e)) throw new zo({
                              originalMessage: r,
                              message: "ToolInvocation must have a result: " + JSON.stringify(e)
                            });
                            const {
                                toolCallId: t,
                                toolName: n,
                                result: o
                              } = e,
                              i = s[n];
                            return null != (null == i ? void 0 : i.experimental_toToolResultContent) ? {
                              type: "tool-result",
                              toolCallId: t,
                              toolName: n,
                              result: i.experimental_toToolResultContent(o),
                              experimental_content: i.experimental_toToolResultContent(o)
                            } : {
                              type: "tool-result",
                              toolCallId: t,
                              toolName: n,
                              result: o
                            };
                          })
                        }));
                      }
                      c && !i && o.push({
                        role: "assistant",
                        content: c
                      });
                      break;
                    }
                  case "data":
                    break;
                  default:
                    throw new zo({
                      originalMessage: r,
                      message: `Unsupported role: ${a}`
                    });
                }
              }
              return o;
            }(e.messages, {
              tools: t
            }) : e.messages;
          if (0 === n.length) throw new Kr({
            prompt: e,
            message: "messages must not be empty"
          });
          const s = Zn({
            value: n,
            schema: ys.YO(ii)
          });
          if (!s.success) throw new Kr({
            prompt: e,
            message: ["message must be a CoreMessage or a UI message", `Validation error: ${s.error.message}`].join("\n"),
            cause: s.error
          });
          return {
            type: "messages",
            messages: n,
            system: e.system
          };
        }
        throw new Error("unreachable");
      }
      function ci(e) {
        return "object" == typeof e && null !== e && ("function" === e.role || "data" === e.role || "toolInvocations" in e || "parts" in e || "experimental_attachments" in e) ? "has-ui-specific-parts" : "object" == typeof e && null !== e && "content" in e && (Array.isArray(e.content) || "experimental_providerMetadata" in e || "providerOptions" in e) ? "has-core-specific-parts" : "object" == typeof e && null !== e && "role" in e && "content" in e && "string" == typeof e.content && ["system", "user", "assistant", "tool"].includes(e.role) ? "message" : "other";
      }
      function li({
        promptTokens: e,
        completionTokens: t
      }) {
        return {
          promptTokens: e,
          completionTokens: t,
          totalTokens: e + t
        };
      }
      function ui(e, t) {
        return {
          promptTokens: e.promptTokens + t.promptTokens,
          completionTokens: e.completionTokens + t.completionTokens,
          totalTokens: e.totalTokens + t.totalTokens
        };
      }
      function di({
        prompt: e,
        schema: t,
        schemaPrefix: r = null != t ? "JSON schema:" : void 0,
        schemaSuffix: n = null != t ? "You MUST answer with a JSON object that matches the JSON schema above." : "You MUST answer with JSON."
      }) {
        return [null != e && e.length > 0 ? e : void 0, null != e && e.length > 0 ? "" : void 0, r, null != t ? JSON.stringify(t) : void 0, n].filter(e => null != e).join("\n");
      }
      function pi(e) {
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
      function mi(e) {
        const t = e.map(e => ({
          ...e,
          content: "string" == typeof e.content ? e.content : e.content.map(hi)
        }));
        return JSON.stringify(t);
      }
      function hi(e) {
        return "image" === e.type ? {
          ...e,
          image: e.image instanceof Uint8Array ? Ao(e.image) : e.image
        } : e;
      }
      Gn({
        prefix: "aiobj",
        size: 24
      });
      var fi = class {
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
      function gi() {
        let e, t;
        return {
          promise: new Promise((r, n) => {
            e = r, t = n;
          }),
          resolve: e,
          reject: t
        };
      }
      function yi() {
        let e = [],
          t = null,
          r = !1,
          n = gi();
        const s = async () => {
          if (r && 0 === e.length) null == t || t.close();else {
            if (0 === e.length) return n = gi(), await n.promise, s();
            try {
              const {
                value: n,
                done: o
              } = await e[0].read();
              o ? (e.shift(), e.length > 0 ? await s() : r && (null == t || t.close())) : null == t || t.enqueue(n);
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
            pull: s,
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
      function wi() {
        var e, t;
        return null != (t = null == (e = null == globalThis ? void 0 : globalThis.performance) ? void 0 : e.now()) ? t : Date.now();
      }
      Gn({
        prefix: "aiobj",
        size: 24
      });
      var vi,
        _i = "AI_NoOutputSpecifiedError",
        bi = `vercel.ai.error.${_i}`,
        Si = Symbol.for(bi),
        ki = class extends Cr {
          constructor({
            message: e = "No output specified."
          } = {}) {
            super({
              name: _i,
              message: e
            }), this[vi] = !0;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, bi);
          }
        };
      vi = Si;
      var xi,
        Ei = "AI_ToolExecutionError",
        Ii = `vercel.ai.error.${Ei}`,
        Ti = Symbol.for(Ii),
        Ci = class extends Cr {
          constructor({
            toolArgs: e,
            toolName: t,
            toolCallId: r,
            cause: n,
            message: s = `Error executing tool ${t}: ${Nr(n)}`
          }) {
            super({
              name: Ei,
              message: s,
              cause: n
            }), this[xi] = !0, this.toolArgs = e, this.toolName = t, this.toolCallId = r;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Ii);
          }
        };
      function Pi({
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
                  parameters: Rs(t.parameters).jsonSchema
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
      xi = Ti;
      var Ai = /^([\s\S]*?)(\s+)(\S*)$/;
      function Ri(e) {
        const t = e.match(Ai);
        return t ? {
          prefix: t[1],
          whitespace: t[2],
          suffix: t[3]
        } : void 0;
      }
      var Mi,
        Ji = "AI_InvalidToolArgumentsError",
        Oi = `vercel.ai.error.${Ji}`,
        Bi = Symbol.for(Oi),
        Di = class extends Cr {
          constructor({
            toolArgs: e,
            toolName: t,
            cause: r,
            message: n = `Invalid arguments for tool ${t}: ${Nr(r)}`
          }) {
            super({
              name: Ji,
              message: n,
              cause: r
            }), this[Mi] = !0, this.toolArgs = e, this.toolName = t;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Oi);
          }
        };
      Mi = Bi;
      var qi,
        Ni = "AI_NoSuchToolError",
        Fi = `vercel.ai.error.${Ni}`,
        Ui = Symbol.for(Fi),
        Li = class extends Cr {
          constructor({
            toolName: e,
            availableTools: t,
            message: r = `Model tried to call unavailable tool '${e}'. ${void 0 === t ? "No tools are available." : `Available tools: ${t.join(", ")}.`}`
          }) {
            super({
              name: Ni,
              message: r
            }), this[qi] = !0, this.toolName = e, this.availableTools = t;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Fi);
          }
        };
      qi = Ui;
      var $i,
        ji = "AI_ToolCallRepairError",
        Gi = `vercel.ai.error.${ji}`,
        zi = Symbol.for(Gi),
        Wi = class extends Cr {
          constructor({
            cause: e,
            originalError: t,
            message: r = `Error repairing tool call: ${Nr(e)}`
          }) {
            super({
              name: ji,
              message: r,
              cause: e
            }), this[$i] = !0, this.originalError = t;
          }
          static isInstance(e) {
            return Cr.hasMarker(e, Gi);
          }
        };