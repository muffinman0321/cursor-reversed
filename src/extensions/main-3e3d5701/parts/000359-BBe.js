function BBe(e) {
        const t = new Uint8Array(e);
        let r = "";
        for (let e = 0; e < t.length; e++) {
          const n = t[e];
          r += OBe[n >>> 4 & 15], r += OBe[15 & n];
        }
        return r;
      }
      function DBe(e) {
        return e.replace(/[!'()*]/g, e => "%" + e.charCodeAt(0).toString(16).toUpperCase());
      }
      var qBe = {
          cachePoint: {
            type: "default"
          }
        },
        NBe = ys.Ik({
          message: ys.Yj(),
          type: ys.Yj().nullish()
        });
      var FBe = Gn({
        prefix: "file",
        size: 16
      });
      function UBe(e) {
        var t;
        return null == (t = null == e ? void 0 : e.bedrock) ? void 0 : t.cachePoint;
      }
      function LBe(e) {
        var t, r, n, s, o;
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
        const c = [];
        for (let e = 0; e < i.length; e++) {
          const l = i[e],
            u = e === i.length - 1,
            d = l.type;
          switch (d) {
            case "system":
              if (c.length > 0) throw new Nn({
                functionality: "Multiple system messages that are separated by user/assistant messages"
              });
              for (const e of l.messages) a.push({
                text: e.content
              }), UBe(e.providerMetadata) && a.push(qBe);
              break;
            case "user":
              {
                const e = [];
                for (const i of l.messages) {
                  const {
                    role: a,
                    content: c,
                    providerMetadata: l
                  } = i;
                  switch (a) {
                    case "user":
                      for (let i = 0; i < c.length; i++) {
                        const a = c[i];
                        switch (a.type) {
                          case "text":
                            e.push({
                              text: a.text
                            });
                            break;
                          case "image":
                            if (a.image instanceof URL) throw new Nn({
                              functionality: "Image URLs in user messages"
                            });
                            e.push({
                              image: {
                                format: null == (r = null == (t = a.mimeType) ? void 0 : t.split("/")) ? void 0 : r[1],
                                source: {
                                  bytes: hs(null != (n = a.image) ? n : a.image)
                                }
                              }
                            });
                            break;
                          case "file":
                            if (a.data instanceof URL) throw new Nn({
                              functionality: "File URLs in user messages"
                            });
                            e.push({
                              document: {
                                format: null == (o = null == (s = a.mimeType) ? void 0 : s.split("/")) ? void 0 : o[1],
                                name: FBe(),
                                source: {
                                  bytes: a.data
                                }
                              }
                            });
                        }
                      }
                      break;
                    case "tool":
                      for (let t = 0; t < c.length; t++) {
                        const r = c[t],
                          n = null != r.content ? r.content.map(e => {
                            switch (e.type) {
                              case "text":
                                return {
                                  text: e.text
                                };
                              case "image":
                                if (!e.mimeType) throw new Error("Image mime type is required in tool result part content");
                                const t = e.mimeType.split("/")[1];
                                if (!$Be(t)) throw new Error(`Unsupported image format: ${t}`);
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
                  UBe(l) && e.push(qBe);
                }
                c.push({
                  role: "user",
                  content: e
                });
                break;
              }
            case "assistant":
              {
                const e = [];
                for (let t = 0; t < l.messages.length; t++) {
                  const r = l.messages[t],
                    n = t === l.messages.length - 1,
                    {
                      content: s
                    } = r;
                  for (let t = 0; t < s.length; t++) {
                    const r = s[t],
                      o = t === s.length - 1;
                    switch (r.type) {
                      case "text":
                        e.push({
                          text: jBe(u, n, o, r.text)
                        });
                        break;
                      case "reasoning":
                        e.push({
                          reasoningContent: {
                            reasoningText: {
                              text: jBe(u, n, o, r.text),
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
                  UBe(r.providerMetadata) && e.push(qBe);
                }
                c.push({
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
          messages: c
        };
      }
      function $Be(e) {
        return ["jpeg", "png", "gif"].includes(e);
      }
      function jBe(e, t, r, n) {
        return e && t && r ? n.trim() : n;
      }
      function GBe(e) {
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