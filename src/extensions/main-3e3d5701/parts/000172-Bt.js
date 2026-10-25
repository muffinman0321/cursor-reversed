function Bt(e, t, r) {
        const n = e.role;
        switch (n) {
          case "user":
            return function (e, t, r) {
              if (_t(e.content)) return {
                role: "user",
                content: e.content.unwrap(t, r),
                providerOptions: e.providerOptions
              };
              const n = e.content.map(e => function (e, t, r) {
                const n = e.type;
                switch (n) {
                  case "text":
                    return {
                      type: "text",
                      text: e.text.unwrap(t, r),
                      providerOptions: e.providerOptions
                    };
                  case "image":
                    return {
                      type: "image",
                      image: e.image,
                      mimeType: e.mimeType,
                      providerOptions: e.providerOptions
                    };
                  case "file":
                    return {
                      type: "file",
                      data: e.data,
                      mimeType: e.mimeType,
                      providerOptions: e.providerOptions
                    };
                  default:
                    throw new Error(`Unhandled redacted user content part type: ${n}`);
                }
              }(e, t, r));
              return {
                role: "user",
                content: n,
                providerOptions: e.providerOptions
              };
            }(e, t, r);
          case "assistant":
            return function (e, t, r) {
              if (_t(e.content)) return {
                role: "assistant",
                content: e.content.unwrap(t, r),
                ...(void 0 !== e.id && {
                  id: e.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
              const n = e.content.map(e => function (e, t, r) {
                const n = e.type;
                switch (n) {
                  case "text":
                    return {
                      type: "text",
                      text: e.text.unwrap(t, r),
                      ...(void 0 !== e.providerOptions && {
                        providerOptions: e.providerOptions
                      })
                    };
                  case "tool-call":
                    {
                      const n = e.args.unwrap(t, r);
                      let s;
                      try {
                        s = JSON.parse(n);
                      } catch {
                        s = n;
                      }
                      return {
                        type: "tool-call",
                        toolCallId: e.toolCallId,
                        toolName: e.toolName,
                        args: s,
                        ...(void 0 !== e.providerOptions && {
                          providerOptions: e.providerOptions
                        })
                      };
                    }
                  case "unknown":
                    {
                      const n = e.data.unwrap(t, r);
                      try {
                        return JSON.parse(n);
                      } catch {
                        return n;
                      }
                    }
                  default:
                    throw new Error(`Unhandled redacted assistant content part type: ${n}`);
                }
              }(e, t, r));
              return {
                role: "assistant",
                content: n,
                ...(void 0 !== e.id && {
                  id: e.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, t, r);
          case "tool":
            return function (e, t, r) {
              const n = e.content.map(e => {
                const n = e.result.unwrap(t, r);
                let s = n;
                if (e.resultIsJson) try {
                  s = JSON.parse(n);
                } catch {}
                const o = e.experimental_content?.map(e => "text" === e.type && _t(e.text) ? {
                  type: "text",
                  text: e.text.unwrap(t, r)
                } : e);
                return {
                  type: "tool-result",
                  toolCallId: e.toolCallId,
                  toolName: e.toolName,
                  result: s,
                  ...(void 0 !== e.isError && {
                    isError: e.isError
                  }),
                  ...(void 0 !== e.providerOptions && {
                    providerOptions: e.providerOptions
                  }),
                  ...(void 0 !== o && {
                    experimental_content: o
                  })
                };
              });
              return {
                role: "tool",
                content: n,
                ...(void 0 !== e.id && {
                  id: e.id
                }),
                ...(void 0 !== e.providerOptions && {
                  providerOptions: e.providerOptions
                })
              };
            }(e, t, r);
          case "system":
            return function (e, t, r) {
              return {
                role: "system",
                content: e.content.unwrap(t, r),
                providerOptions: e.providerOptions
              };
            }(e, t, r);
          default:
            throw new Error(`Unhandled RedactedCoreMessage role: ${n}`);
        }
      }
      function Dt(e, t) {
        return e.map(e => Ot(e, t));
      }
      function qt(e, t, r) {
        return e.map(e => Bt(e, t, r));
      }
      Error;