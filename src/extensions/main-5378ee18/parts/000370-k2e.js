function k2e(e) {
        const t = new Uint8Array(e);
        let r = "";
        for (let e = 0; e < t.length; e++) {
          const n = t[e];
          r += x2e[n >>> 4 & 15], r += x2e[15 & n];
        }
        return r;
      }
      function T2e(e) {
        return e.replace(/[!'()*]/g, e => "%" + e.charCodeAt(0).toString(16).toUpperCase());
      }
      var E2e = {
          cachePoint: {
            type: "default"
          }
        },
        C2e = ys.Ik({
          message: ys.Yj(),
          type: ys.Yj().nullish()
        });
      var I2e = zo({
        prefix: "file",
        size: 16
      });
      function A2e(e) {
        var t;
        return null == (t = null == e ? void 0 : e.bedrock) ? void 0 : t.cachePoint;
      }
      function P2e(e) {
        var t, r, n, o, s;
        const i = function (e) {
          const t = [];
          let r;
          for (const n of e) {
            const {
              role: e
            } = n;
            switch (e) {
              case "system":
                "system" !== (null == r ? void 0 : r.type) && (r = {
                  type: "system",
                  messages: []
                }, t.push(r)), r.messages.push(n);
                break;
              case "assistant":
                "assistant" !== (null == r ? void 0 : r.type) && (r = {
                  type: "assistant",
                  messages: []
                }, t.push(r)), r.messages.push(n);
                break;
              case "user":
              case "tool":
                "user" !== (null == r ? void 0 : r.type) && (r = {
                  type: "user",
                  messages: []
                }, t.push(r)), r.messages.push(n);
                break;
              default:
                throw new Error(`Unsupported role: ${e}`);
            }
          }
          return t;
        }(e);
        let a = [];
        const l = [];
        for (let e = 0; e < i.length; e++) {
          const c = i[e],
            u = e === i.length - 1,
            d = c.type;
          switch (d) {
            case "system":
              if (l.length > 0) throw new Uo({
                functionality: "Multiple system messages that are separated by user/assistant messages"
              });
              for (const e of c.messages) a.push({
                text: e.content
              }), A2e(e.providerMetadata) && a.push(E2e);
              break;
            case "user":
              {
                const e = [];
                for (const i of c.messages) {
                  const {
                    role: a,
                    content: l,
                    providerMetadata: c
                  } = i;
                  switch (a) {
                    case "user":
                      for (let i = 0; i < l.length; i++) {
                        const a = l[i];
                        switch (a.type) {
                          case "text":
                            e.push({
                              text: a.text
                            });
                            break;
                          case "image":
                            if (a.image instanceof URL) throw new Uo({
                              functionality: "Image URLs in user messages"
                            });
                            e.push({
                              image: {
                                format: null == (r = null == (t = a.mimeType) ? void 0 : t.split("/")) ? void 0 : r[1],
                                source: {
                                  bytes: ms(null != (n = a.image) ? n : a.image)
                                }
                              }
                            });
                            break;
                          case "file":
                            if (a.data instanceof URL) throw new Uo({
                              functionality: "File URLs in user messages"
                            });
                            e.push({
                              document: {
                                format: null == (s = null == (o = a.mimeType) ? void 0 : o.split("/")) ? void 0 : s[1],
                                name: I2e(),
                                source: {
                                  bytes: a.data
                                }
                              }
                            });
                        }
                      }
                      break;
                    case "tool":
                      for (let t = 0; t < l.length; t++) {
                        const r = l[t],
                          n = null != r.content ? r.content.map(e => {
                            switch (e.type) {
                              case "text":
                                return {
                                  text: e.text
                                };
                              case "image":
                                if (!e.mimeType) throw new Error("Image mime type is required in tool result part content");
                                const t = e.mimeType.split("/")[1];
                                if (!M2e(t)) throw new Error(`Unsupported image format: ${t}`);
                                return {
                                  image: {
                                    format: t,
                                    source: {
                                      bytes: e.data
                                    }
                                  }
                                };
                            }
                          }) : [{
                            text: JSON.stringify(r.result)
                          }];
                        e.push({
                          toolResult: {
                            toolUseId: r.toolCallId,
                            content: n
                          }
                        });
                      }
                      break;
                    default:
                      throw new Error(`Unsupported role: ${a}`);
                  }
                  A2e(c) && e.push(E2e);
                }
                l.push({
                  role: "user",
                  content: e
                });
                break;
              }
            case "assistant":
              {
                const e = [];
                for (let t = 0; t < c.messages.length; t++) {
                  const r = c.messages[t],
                    n = t === c.messages.length - 1,
                    {
                      content: o
                    } = r;
                  for (let t = 0; t < o.length; t++) {
                    const r = o[t],
                      s = t === o.length - 1;
                    switch (r.type) {
                      case "text":
                        e.push({
                          text: R2e(u, n, s, r.text)
                        });
                        break;
                      case "reasoning":
                        e.push({
                          reasoningContent: {
                            reasoningText: {
                              text: R2e(u, n, s, r.text),
                              signature: r.signature
                            }
                          }
                        });
                        break;
                      case "redacted-reasoning":
                        e.push({
                          reasoningContent: {
                            redactedReasoning: {
                              data: r.data
                            }
                          }
                        });
                        break;
                      case "tool-call":
                        e.push({
                          toolUse: {
                            toolUseId: r.toolCallId,
                            name: r.toolName,
                            input: r.args
                          }
                        });
                    }
                  }
                  A2e(r.providerMetadata) && e.push(E2e);
                }
                l.push({
                  role: "assistant",
                  content: e
                });
                break;
              }
            default:
              throw new Error(`Unsupported type: ${d}`);
          }
        }
        return {
          system: a,
          messages: l
        };
      }
      function M2e(e) {
        return ["jpeg", "png", "gif"].includes(e);
      }
      function R2e(e, t, r, n) {
        return e && t && r ? n.trim() : n;
      }
      function O2e(e) {
        switch (e) {
          case "stop_sequence":
          case "end_turn":
            return "stop";
          case "max_tokens":
            return "length";
          case "content_filtered":
          case "guardrail_intervened":
            return "content-filter";
          case "tool_use":
            return "tool-calls";
          default:
            return "unknown";
        }
      }